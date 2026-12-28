import os, json, hmac, secrets, smtplib, ssl, re, time
from http.server import BaseHTTPRequestHandler
from email.message import EmailMessage
from email.utils import parseaddr

TEAM='hey@brikito.com'
def digest(value):
    return hmac.digest(os.environ['NOTIFY_SECRET'].encode(),value.encode(),'sha256').hex()

def send(to,subject,body,reply=TEAM):
    env=os.environ
    msg=EmailMessage()
    msg['To']=to
    msg['From']=env['EMAIL_FROM']
    msg['Subject']=subject
    msg['Reply-To']=reply
    msg.set_content(body)
    context=ssl.create_default_context()
    host,port=env['SMTP_HOST'],int(env['SMTP_PORT'])
    if env['SMTP_TLS']=='ssl':
        server=smtplib.SMTP_SSL(host,port,timeout=6,context=context)
    else:
        server=smtplib.SMTP(host,port,timeout=6)
    with server as client:
        if env['SMTP_TLS']=='starttls':
            client.starttls(context=context)
        client.login(env['SMTP_USERNAME'],env['SMTP_PASSWORD'])
        if client.send_message(msg):
            raise RuntimeError('Recipient rejected')

def limits(db,token,limit,now):
    hits=db.execute("""INSERT INTO launch_limits(token,started,hits) VALUES(%s,%s,1)
        ON CONFLICT(token) DO UPDATE SET hits=launch_limits.hits+1
        RETURNING hits""",(token,now)).fetchone()[0]
    return hits>limit

def process(db,form,ip):
    if not isinstance(form,dict) or not isinstance(form.get('email'),str):
        return 'invalid'
    email=form['email'].strip().lower()
    action=form.get('action')
    if (len(email)>254 or not re.fullmatch(r'[a-z0-9][a-z0-9._%+-]{0,63}@[a-z0-9-]+(?:\.[a-z0-9-]+)+',email)
        or '..' in email or '.@' in email or action not in ('send','verify')):
        return 'invalid'
    now=int(time.time())
    key=digest('address:'+email)
    # Serialise concurrent sends and retries for one mailbox.
    db.execute('SELECT pg_advisory_xact_lock(%s)',(int(key[:15],16),))
    db.execute('DELETE FROM launch_codes WHERE issued<=%s',(now-600,))
    db.execute('DELETE FROM launch_limits WHERE started<=%s',(now-3600,))
    row=db.execute('SELECT digest,issued,attempts FROM launch_codes WHERE token=%s',(key,)).fetchone()
    if action=='send':
        if row and now-row[1]<60:
            return 'limited'
        if limits(db,digest('ip:'+ip),15,now) or limits(db,key,5,now) or limits(db,'total',150,now):
            return 'limited'
        code=str(secrets.randbelow(900000)+100000)
        db.execute("""INSERT INTO launch_codes VALUES(%s,%s,%s,0) ON CONFLICT(token)
        DO UPDATE SET digest=excluded.digest, issued=excluded.issued, attempts=0""",(key,digest(key+code),now))
        send(email,'Your Brikito verification code',f'Your code is {code}. It expires in 10 minutes.\n\nIf you didn’t request a Brikito launch notification, you can ignore this message.')
        return 'sent'
    code=form.get('code')
    if not row or row[2]>=5 or not isinstance(code,str) or not re.fullmatch('[0-9]{6}',code):
        return 'expired'
    if not hmac.compare_digest(row[0],digest(key+code)):
        db.execute('UPDATE launch_codes SET attempts=attempts+1 WHERE token=%s',(key,))
        return 'expired'
    db.execute('INSERT INTO launch_signups(email) VALUES(%s) ON CONFLICT(email) DO NOTHING',(email,))
    team,welcome=db.execute('SELECT team_sent,welcome_sent FROM launch_signups WHERE email=%s FOR UPDATE',(email,)).fetchone()
    try:
        if not team:
            send(TEAM,'New verified Brikito launch signup','Verified email: '+email+'\nRequested a launch notification at brikito.com.',email)
            db.execute('UPDATE launch_signups SET team_sent=true WHERE email=%s',(email,))
        if not welcome:
            send(email,'You’re on the Brikito launch list','Thanks for signing up for Brikito!\n\nWe’ll email you as soon as Brikito launches. Once you’re in, put it to the test with a real site update. If anything breaks, reply and tell us what happened.\n\nThe Brikito team\n\nTo leave the list, reply to this email.')
            db.execute('UPDATE launch_signups SET welcome_sent=true WHERE email=%s',(email,))
    except (OSError,smtplib.SMTPException):
        return 'partial'
    db.execute('DELETE FROM launch_codes WHERE token=%s',(key,))
    return 'verified'

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        result='unavailable'
        try:
            if self.headers.get('Origin','') not in {'https://www.brikito.com','https://brikito.com',os.getenv('NOTIFY_PREVIEW_ORIGIN') }:
                result='denied'
            elif self.headers.get_content_type()!='application/json' or not 0<int(self.headers.get('Content-Length','0'))<=2048:
                result='invalid'
            elif (all(os.getenv(x) for x in ['NOTIFY_DATABASE_URL','SMTP_USERNAME','SMTP_PASSWORD','SMTP_PORT','SMTP_HOST','EMAIL_FROM'])
                and len(os.getenv('NOTIFY_SECRET',''))>=32 and os.getenv('SMTP_TLS') in ('ssl','starttls')
                and parseaddr(os.environ['EMAIL_FROM'])[1].lower().endswith('@brikito.com')):
                import psycopg
                data=json.loads(self.rfile.read(int(self.headers['Content-Length'])))
                ip=(self.headers.get('x-vercel-forwarded-for') or self.headers.get('x-forwarded-for') or self.client_address[0]).split(',')[0].strip()
                with psycopg.connect(os.environ['NOTIFY_DATABASE_URL'],connect_timeout=5,sslmode='require') as db:
                    result=process(db,data,ip)
        except Exception:
            result='unavailable'
        self.send_response(dict(sent=200,verified=200,limited=429,expired=400,invalid=400,denied=403).get(result,503))
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Type','application/json')
        self.end_headers()
        self.wfile.write(json.dumps({'status':result}).encode())

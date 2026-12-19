;(()=>{
const job=document.querySelector('.job'),pause=job.querySelector('.sitepause'),tip=job.querySelector('.phoneTip'),headline=job.querySelector('h1')
const messages=[
['Stores','How many cement bags arrived?','100 bags received today.'],
['Planning','How’s the pour going?','90 of 100 m³ complete.'],
['Site team','How many workers are here?','22 workers checked in.'],
['Daily progress','Update DPR · 90 m³ poured.','Progress report updated.'],
['Labour','Update DLR · 22 workers.','Labour report updated.'],
['Survey','Log 90 m³ in the measurement book.','Entry saved for review.']]
const titles=['AI that manages<br>your construction.','Powerful AI agents<br>built for construction.','Every crew. Every site.<br>One connected team.']
let current=-1,title=-1,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function sync(){job.classList.toggle('paused',paused);pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play site activity':'Pause site activity')}
pause.onclick=()=>{paused=!paused;sync()};sync()
job.updateTip=(t,x,y)=>{
let i=Math.floor(t/5)%6,n=Math.floor(t/10)%3
if(title!==n){headline.innerHTML=titles[n];if(title!==-1)headline.animate([{opacity:.15,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:600});title=n}
if(current!==i){current=i;let [role,msg,reply]=messages[i];tip.innerHTML='<small>'+role+' · Site engineer</small>'+msg+'<strong>Brik · '+reply+'</strong>';if(!paused)tip.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],380)}
let w=tip.offsetWidth,left=Math.max(8,Math.min(job.clientWidth-w-8,x-(x<job.clientWidth/2?w*.74:w*.26)))
tip.style.left=left+'px';tip.style.top=(y-tip.offsetHeight-16)+'px';tip.style.setProperty('--pin',(x-left)+'px')
tip.lastChild.style.opacity=paused||t%5>1.7?1:0
}
})()
;(()=>{
const el=document.querySelector('#siteModel'),base=document.createElement('canvas'),job=el.closest('.job')
let c,seed=2345,t=0,last=0,visible=true,W,H,d
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const frost='#b9e6ff',blue='#639eff',hot='#ffbc70'
function path(pts,color,w=1,fill=false){c.beginPath();for(let p of pts)c.lineTo(...p);if(fill){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=w;c.stroke()}}
function line(x,y,u,v,col=blue,w=1){path([[x,y],[u,v]],col,w)}
function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function box(x,y,a,b,h,col=blue,grain=0){
const p=[[x,y],[x+a,y+.34*a],[x+a-b,y+.34*(a+b)],[x-b,y+.34*b]],q=p.map(([X,Y])=>[X,Y-h])
for(let i of [1,2,3]){
let f=i===3?q:[p[i],p[i+1],q[i+1],q[i]]
path(f,['','#081329','#0c2248','#142d59'][i],0,true)
path([...f,f[0]],col,.72)
if(grain){c.fillStyle=i===3?'#94d5ff9c':'#699eff82'
for(let j=0;j<grain;j++){let u=rand(),v=rand();c.fillRect(f[0][0]+u*(f[1][0]-f[0][0])+v*(f[3][0]-f[0][0]),f[0][1]+u*(f[1][1]-f[0][1])+v*(f[3][1]-f[0][1]),1.15,1.15)}}
}
}
function frame(x,y,a,b,n){
for(let i=0;i<n;i++){
let Y=y-36*i
box(x,Y,a,b,5,blue,630)
for(let j=0;j<=5;j++)for(let k=0;k<=4;k++){
let u=x+a*j/5-b*k/4,v=Y+(a*j/5+b*k/4)*.34-5
if(i<n-1)box(u,v,3,3,31,'#79aeff')
else for(let l=-2;l<=2;l+=2)line(u+l,v,u+l,v-14,blue,.65)
}
for(let dir of [-1,1]){let X=x+(dir===1?-b:a),B=dir===1?a:b,V=Y+.34*(dir===1?b:a)-5
for(let j=0;j<B;j+=6)line(X+j*dir,V+j*.34,X+j*dir,V+j*.34-10,'#83b8ff',.45)
line(X,V-10,X+B*dir,V+B*.34-10,frost,.65)}
}}
function crane(x,y,h,dir){
c.save();c.translate(x,y);c.scale(dir,1)
for(let i=0;i<3;i++)line(i*9,0,i*9,-h,frost,1)
for(let i=0;i<h;i+=18){line(0,-i,18,-i-18);line(18,-i,0,-i-18);line(0,-i,18,-i)}
c.translate(0,-h)
for(let i=-64;i<240;i+=16){line(i,0,i+8,-13,frost);line(i+8,-13,i+16,0,blue)}
for(let i of [0,-13,-17])line(-64,i,240,i,frost,.9)
path([[-61,-15],[7,-58],[232,-16]],blue);path([[0,-13],[7,-58],[19,-14]],frost,2);line(7,-58,130,-15)
box(-53,8,31,9,20);box(21,12,17,9,17,frost)
glow(7,-58,14,'#ff9050');dot(7,-58,2,hot)
c.restore()}
function project(canvas){c=canvas.getContext('2d');c.setTransform(d,0,0,d,0,0);c.translate(W/2,H*.49);let z=Math.min(W/1280,(H-75)/430);c.scale(z,z)}
function build(){
W=el.clientWidth;H=el.clientHeight;d=Math.min(2,devicePixelRatio||1.5)
for(let a of [el,base]){a.width=W*d;a.height=H*d}
project(base);seed=1337
c.scale(1,.52);glow(0,120,730,'#123c94');glow(-465,180,490,'#175195');glow(430,60,445,'#1546a8');c.scale(1,1/.52)
for(let i=-55;i<=55;i++)for(let j of [-1,1])line(-850,i*12-289*j,850,i*12+289*j,'#679cff27',.7)
for(let i=0;i<17500;i++){let x=rand()*1600-800,y=rand()*390-125;c.fillStyle='rgba(114,178,255,'+rand()*.64+')';c.fillRect(x,y,1,1)}
c.globalAlpha=.43
for(let i=-8;i<=8;i++)if(Math.abs(i)>2)box(i*100,-93+rand()*45,60,60,rand()*74,blue,420)
c.globalAlpha=1
frame(-555,-15,174,135,5);frame(478,-44,186,135,4)
crane(-391,36,216,1);crane(367,-4,180,-1)
frame(564,111,165,130,3)
for(let j=0;j<4;j++)for(let i=0;i<5;i++)box(-530+i*23-j*15,144+i*8+j*5,20,13,12+5*j,frost,12)
for(let i=0;i<24;i++)line(305+i*2,154+i*.68,419+i*2,115+i*.68,frost,1)
}
function person(x,y,phase,task){
const eng=task==='phone',f=Math.sin(t*5+phase),stride=task==='carry'||task==='walk'?f:.45
c.save();c.translate(x,y);c.scale(eng?1.55:1.26,eng?1.55:1.26);c.lineCap='round'
line(-3,1,8,2,'#0009',3)
for(let j of [-1,1]){
let leg=j*(2+stride*3)
path([[j,-11],[j*(2+stride*1.4)+1,-6],[leg,0]],eng?'#91cfff':'#9cafd1',2.4)
line(leg,0,leg+2,0,'#dcdeed',1.8)}
c.translate(0,-10)
if(task==='tie')c.rotate(.76+.15*f)
if(task==='hammer')c.rotate(.22+.14*f)
let color=eng?'#7adaff':'#ff922d'
path([[-3,-9],[3,-9],[2.6,0],[-2.6,0]],color,1,true)
for(let j of [-1,1])line(j*2,-8,j,-4,'#fffbce',.85)
line(-2.7,-3,2.7,-3,'#fffbd8',1.2)
dot(0,-11,2.2,'#eac4a1');dot(0,-13,2.8,eng?'#fff':'#ffb342');line(-3,-12,3.6,-12,eng?'#fff':'#ffd269',1.25)
let hand=eng?[5,-11+f]:task==='hammer'?[7,-7+5*f]:task==='carry'?[6,-8]:task==='tie'?[5+f,2]:[3+3*f,0]
path([[2,-8],[5,-4],hand],eng?frost:hot,1.8)
path([[-2,-8],[-4,-4],task==='carry'?[2,-7]:task==='tie'?[3,2]:[-4-2*f,-2]],eng?frost:hot,1.8)
if(eng){if(phase%2===0){line(-3,-7,-7,-4+f,frost,1.7);line(-7,-4+f,-11,-7+f,frost,1.6);line(-12,-9+f,-10,-6+f,blue,2)}glow(...hand,8,'#3ab8ff');line(hand[0],hand[1]-1,hand[0]+.6,hand[1]+2,'#f1ffff',2)}
if(task==='hammer'){let a=hand[0]+3,b=hand[1]+f*4;line(...hand,a,b,frost,1.2);line(a-1,b+1,a+1,b-1,frost,2)}
if(task==='carry'){for(let j=0;j<3;j++)line(-13,-13+j,15,-5+j,'#cedcff',.75)}
c.restore()}
function truck(x,y){
box(x,y,103,41,11,frost)
for(let j=0;j<4;j++){box(x+j*19,y+j*6.46-11,18,38,24,'#9dcfff')
for(let i=0;i<5;i++)line(x+j*19-38,y+j*6.46+i*4-18,x+j*19-20,y+j*6.46+i*4-12,blue)}
box(x+81,y+16,24,42,37,frost);box(x+85,y-3,20,42,10,'#b3eaff')
for(let i of [12,29,73,92]){dot(x-41+i,y+14+i*.34,7,'#071122');dot(x-41+i,y+14+i*.34,4,blue)}
for(let i of [71,100])glow(x+i,y+28+(100-i)*.34,17,'#affaff')
}
const mark=new Path2D('M25 0L37.24 0A91.35 91.35 0 0 1 100 25L100 75L75 75L75 25L25 25Z M75 100L62.76 100A91.35 91.35 0 0 1 0 75L0 25L25 25L25 75L75 75Z')
function paint(ms){
requestAnimationFrame(paint)
if(!visible||ms-last<32)return
if(!job.classList.contains('paused'))t+=Math.min(.055,(ms-last)/1000)
last=ms
project(el);c.save();c.resetTransform();c.clearRect(0,0,el.width,el.height);c.drawImage(base,0,0);c.restore()
for(let [x,y] of [[-212,-180],[207,-184]]){
let a=y+109+Math.sin(t*.73+x)*37
for(let i of [-4,4])line(x+i,y,x+i,a,frost,.8)
path([[x-27,a+21],[x,a],[x+27,a+21]],hot);box(x,a+20,28,28,11,hot)}
let tx=-316+22*Math.sin(t*.5);truck(tx,83+.34*(tx+316))
for(let j=0;j<4;j++){
let x=130+j*36,y=76+j*12
box(x,y,32,17,7,blue)
person(x+12,y-3,j,'hammer')
person(294+j*28,165-j*10,j,'tie')
}
for(let j=0;j<5;j++){
let u=(t*.078+j*.2)%1,x=-290+175*Math.sin(u*Math.PI)**2
person(x,149+j*6,j,u<.5?'carry':'walk')}
for(let j=0;j<3;j++){
let x=174+j*54
box(x,-15,34,23,10,blue)
person(x-13,-1,j,'tie');person(-352+j*59,12+j*4,j,'hammer')
person(-191+j*44+25*Math.sin(t*.8+j),60+j*10,j,'walk')}
const engineers=[[-251,59],[234,52],[-134,122],[299,119],[-165,9],[137,144]]
const active=Math.floor(t/5)%6
engineers.forEach(([x,y],j)=>{
let shift=Math.sin(t*.62+j*4)*14
x+=shift;y+=shift*.34
person(x,y,j,'phone')
if(j===active){
let z=Math.min(W/1280,(H-75)/430)
job.updateTip(t,job.clientWidth/2+(x+8)*z,H*.49+(y-33)*z)
glow(x+8,y-33,22,'#82faff');dot(x+8,y-33,2,'white')
}})
for(let [j,[x,y]] of [[tx,66],[253,62],[344,-42],[-342,-32],engineers[active]].entries()){
if(j===4){x+=Math.sin(t*.62+active*4)*14+8;y+=Math.sin(t*.62+active*4)*4.76-33}
let pts=[],p=j===4?Math.min(1,t%5/1.7):(t*.45+j*.26)%1
for(let i=0;i<=80;i++){let a=i/80;pts.push([x*(1-a),y*(1-a)-Math.sin(Math.PI*a)*60])}
path(pts,'#8edaff99',1.2);let n=Math.floor(p*80);path(pts.slice(Math.max(0,n-12),n+1),'#abedff',2)
let [X,Y]=pts[n];glow(X,Y,15,'#69caff');dot(X,Y,2.5,'white');dot(x,y,3,'white')}
glow(0,0,108,'#337aff');glow(0,0,51,'#65cfff')
for(let i=0;i<3;i++){let p=(t*.36+i/3)%1;c.beginPath();c.ellipse(0,32,42+p*76,13+p*24,0,0,7);c.strokeStyle='rgba(148,216,255,'+(1-p)+')';c.lineWidth=1.5;c.stroke()}
c.translate(-22,-30);c.scale(.44,.44);c.fillStyle='white';c.fill(mark)
}
new ResizeObserver(build).observe(el);new IntersectionObserver(([v])=>visible=v.isIntersecting).observe(el);build();requestAnimationFrame(paint)
})()
;(()=>{
const cases=[
['Create record','@Brik, raise an indent for 50 bags of OPC 53 cement for Tower B tomorrow.','I created IND-2248 and sent it to the project manager for approval. No order has been placed.','Material indent · IND-2248','50 bags of cement',[['Grade','OPC 53'],['Required','Day 19 · Tower B'],['Status','Awaiting approval']],'Site chat · Request saved to Records'],
['Project summary','How is Tower B doing today?','The crew poured 90 m³ of the planned 100 m³. There are 22 workers on site. The cement request still needs approval.','Daily report · Day 18','90% of today’s plan',[['Crew on site','22 workers'],['Concrete remaining','10 m³'],['Pending','IND-2248']],'Daily report, attendance and indents'],
['Cement usage','How much cement did we use today?','The crew used 560 bags. We have 40 bags left. The 50 bags requested for tomorrow are still awaiting approval.','Material register · Day 18','560 bags used',[['Opening stock','500 bags'],['Received today','100 bags'],['Closing stock','40 bags']],'Stock register · 500 + 100 − 560 = 40 bags'],
['Plan vs actual','How far behind plan are we?','Today’s pour was 10 m³ short. That’s 10% below plan. The site report doesn’t say whether this affects the handover date.','Concrete pour · Day 18','10 m³ behind plan',[['Planned','100 m³'],['Completed','90 m³'],['Completion','90%']],'Daily report compared with the work plan'],
['Cost & waste','How much did the extra cement cost? Was it wasted?','We used 20 bags above the allowance for the work completed. At ₹400 a bag, that’s ₹8,000 over budget. Check the issue slips before treating it as waste.','Cement variance · Day 18','₹8,000 over allowance',[['Allowed for 90 m³','540 bags'],['Actual usage','560 bags'],['Excess','20 bags']],'Sample allowance · 6 bags per m³ × 90 m³']
]
const q=s=>document.querySelector('.ask'+s),tabs=q('tabs'),rec=q('record'),ans=q('answer'),still=matchMedia('(prefers-reduced-motion: reduce)').matches
let active=0,timeout,seen=false
function run(i,instant=false){
seen=true;clearTimeout(timeout);active=i;let [label,msg,reply,type,title,rows,source]=cases[i]
Array.from(tabs.children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
q('question').textContent=msg
ans.textContent=i?'Checking project records…':'Creating the material indent…'
rec.style.visibility='hidden';q('foot span').textContent='Skyline Residency · Sample data'
rec.innerHTML='<small>'+type+'</small><strong>'+title+'</strong>'+rows.map(([a,b])=>'<div>'+a+'<b>'+b+'</b></div>').join('')
function finish(){ans.textContent=reply;rec.style.visibility='visible';q('foot span').textContent=source
if(!still&&!instant)for(let [el,delay] of [[ans,0],[rec,230]])el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:450,delay,fill:'backwards'})}
if(still||instant)finish();else timeout=setTimeout(finish,850)
}
cases.forEach(([name],i)=>{let button=document.createElement('button');button.textContent=name;button.onclick=()=>run(i);tabs.append(button)})
q('foot button').onclick=()=>run(active)
run(0,true);seen=false
new IntersectionObserver(([v],o)=>{if(v.isIntersecting&&!seen){run(0);o.disconnect()}},{threshold:.32}).observe(q('box'))
})()

;document.querySelector('.job .k3ask').addEventListener('click',()=>{
 const chat=document.querySelector('.bc-launch');
 if(chat)chat.click();else location.href='/brik-agents';
});

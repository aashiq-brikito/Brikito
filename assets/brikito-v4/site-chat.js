/* Brikito website: design + interactions. Built by tools/patch-redesign.py */
(function () {
// ---------------- helpers ----------------
const BACK = 'M25 0L37.24 0A91.35 91.35 0 0 1 100 25L100 75L75 75L75 25L25 25Z';
const FRONT = 'M75 100L62.76 100A91.35 91.35 0 0 1 0 75L0 25L25 25L25 75L75 75Z';
let gid = 0;
const U = r => r === 'home' ? '/' : r === 'journal' ? '/blog' : '/' + r;
const logo = (s = 24, mode = 'grad') => {
  if (mode === 'black') return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="${BACK} ${FRONT}" fill="#0B0B0F"/></svg>`;
  if (mode === 'white') return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="${BACK} ${FRONT}" fill="#fff"/></svg>`;
  const id = 'liveLogo' + (++gid);
  return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7B2FE0"/><stop offset=".5" stop-color="#5462F0"/><stop offset="1" stop-color="#3A8EF6"/></linearGradient></defs><path d="${BACK} ${FRONT}" fill="url(#${id})"/></svg>`;
};
const IC = {
  chat: 'M4 5h16v11H8l-4 4z', ai: 'M12 3l1.8 4.6L18 9.4l-4.2 1.8L12 16l-1.8-4.8L6 9.4l4.2-1.8z M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z',
  att: 'M8 11a4 4 0 1 0 8 0 4 4 0 0 0-8 0M4 21a8 8 0 0 1 16 0', draw: 'M4 4h11l5 5v11H4zM15 4v5h5M8 13h8M8 17h5',
  dash: 'M4 20V10M10 20V4M16 20v-7M22 20H2', doc: 'M7 3h7l5 5v13H7zM14 3v5h5', meet: 'M3 6h12v12H3zM15 10l6-3v10l-6-3',
  mail: 'M3 6h18v12H3zM3 6l9 7 9-7', eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  box: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  flag: 'M5 21V4h11l-2 4 2 4H5', mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3',
  lang: 'M4 5h8M8 3v2M6 5c0 4 2 7 6 9M10 5c0 3-2 6-6 8M13 21l4-10 4 10M14.5 17h5', check: 'm5 12 5 5 9-10',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M21 21l-5-5', users: 'M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  truck: 'M2 6h12v10H2zM14 10h4l4 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4', hat: 'M3 18h18M5 18v-3a7 7 0 0 1 14 0v3M10 8V5h4v3',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l3 3', lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  rupee: 'M6 4h12M6 9h12M9 4c6 0 6 10 0 10H6l8 7', link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
  cam: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8', agent: 'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 4.5A3 3 0 0 0 6 16a3 3 0 0 0 6 1V5a3 3 0 0 0-3-1M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 4.5 3 3 0 0 1-2 4.5 3 3 0 0 1-6 1', robot: 'M5 8h14v11H5zM12 4v4M9 12.5h.01M15 12.5h.01M9.5 16h5M2 12v3M22 12v3', monitor: 'M3 4h18v12H3zM8 20h8M12 16v4', mobile: 'M7 2h10v20H7zM11 18h2', send: 'M4 12l16-8-6 16-3-7z', bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
};
const ic = (n, s = 22, c = 'currentColor', w = 1.7) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const area=document.querySelector("#demo .wrap");area.insertAdjacentHTML("beforeend",`<div class="ld ra" id="liveSite">
<div class="ra-wrap">
<aside class="ra-side"><div class="ra-logo">${logo(22)}Brikito</div>
<div class="ra-proj"><span>SKY</span><div><b>Skyline Residency</b><small>Aranya Developers</small></div><i>⇅</i></div>
<nav>${[['brik','Brik'],['dash','Insights'],['doc','Internal'],['chat','Chat','',1],['check','Records','4'],['bolt','Activity'],['cam','Media'],['draw','Drawings'],['doc','Documents'],['mail','Mail']].map(n => `<span class="${n[3] ? 'on' : ''}">${n[0] === 'brik' ? '<img src="img/brik-head-v2.webp" alt="">' : ic(n[0], 15)}${n[1]}${n[2] ? `<em>${n[2]}</em>` : ''}</span>`).join('')}</nav>
<div class="ra-user"><span>P</span><div><b>Priya S</b><small>Project Manager</small></div></div></aside>
<div class="ra-main">
<div class="ra-top"><span class="ra-crumb">Skyline Residency <i>›</i> Chat <i>›</i> <b>Site Group</b></span><span class="ra-ask"><img src="img/brik-head-v2.webp" alt="">Ask Brik</span></div>
<div class="ra-cols">
<div class="ra-rec"><h4>Records</h4><p class="ra-sub">Every record on this project, in one place.</p>
<div class="ra-tbl"><div class="ra-th"><span>Record</span><span>Reference</span><span>Waiting on</span><span>Status</span></div>
<div class="ra-day">TODAY</div>
<div class="ra-tr ghost" data-ghost><span class="ra-rc"><i class="tb ind">IND</i><span><b data-gname></b><small data-gqty></small></span></span><span class="ra-ref" data-gdate></span><span class="ra-wo"><i class="o"></i>Project Manager</span><span><em class="sp raised">Raised</em></span></div>
<div class="ra-tr"><span class="ra-rc"><i class="tb dpr">DPR</i><span><b>Plinth beam concreting, M25</b><small>Created by Arun Kumar</small></span></span><span class="ra-ref">DPR-003</span><span class="ra-wo"><i class="g"></i>Nobody</span><span><em class="sp sub">Submitted</em></span></div>
<div class="ra-tr"><span class="ra-rc"><i class="tb po">PO</i><span><b>Demo Cement Traders</b><small>Created by John</small></span></span><span class="ra-ref">PO-1</span><span class="ra-wo"><i class="o"></i>Project Manager</span><span><em class="sp pend">Pending approval</em></span></div>
<div class="ra-day">YESTERDAY</div>
<div class="ra-tr"><span class="ra-rc"><i class="tb lb">LB</i><span><b>Bar Bending Crew, 1 line</b><small>Created by Demo Crew</small></span></span><span class="ra-ref">View</span><span class="ra-wo"><i class="g"></i>Nobody</span><span><em class="sp draft">Draft</em></span></div>
<span hidden data-cnt></span></div></div>
<div class="ra-chat"><div class="ra-ch"><span class="ra-gi">${ic('hat', 16)}</span><div><b>Site Group</b><small>24 members</small></div></div>
<div class="ra-tabs"><span class="on">Chat</span><span>Records</span><span>Media</span><span>Files</span></div>
<div class="ld-msgs" data-msgs></div>
<div class="ra-comp"><span class="ra-plus">+</span><span class="ld-in" data-in>Message Site Group · tag @BrikAI</span><span class="ra-tag"><img src="img/brik-head-v2.webp" alt="">@BrikAI</span><span class="ra-send">${ic('send', 13, '#fff', 2)}</span></div></div>
</div></div></div>
<div class="ld-cursor" data-cursor><svg width="18" height="18" viewBox="0 0 24 24"><path d="M3 2l17 9-7.5 2L9 21z" fill="#5B4CF0" stroke="#fff" stroke-width="1.5"/></svg><span>Brik</span></div>
</div>`);
const ld=area.querySelector(".ld");
    const msgs = ld.querySelector('[data-msgs]'), inp = ld.querySelector('[data-in]'), cur = ld.querySelector('[data-cursor]'), ghost = ld.querySelector('[data-ghost]'), cnt = ld.querySelector('[data-cnt]');
    const face = '<img src="img/brik-head-v2.webp" alt="">';
    const m = (who, av, col, t, time) => `<div class="ld-m"><span class="ld-av" style="background:${col}">${av}</span><div><small><b>${who}</b> ${time}</small><p>${t}</p></div></div>`;
    const bm = (t, time) => `<div class="ld-m brik"><span class="ld-av face">${face}</span><div><small><b>Brik AI</b> ${time}</small><p>${t}</p></div></div>`;
const q=s=>ld.querySelector(s),tabs=[...area.querySelectorAll('.switcher button')],low=matchMedia('(prefers-reduced-motion: reduce)').matches
const roles=[
['Site Group','24 members','Project records',[
['Ramesh K','We have 40 bags left for tomorrow’s pour.','Priya S','@BrikAI raise an indent for 50 bags of OPC 53 cement.','IND','OPC 53 cement, 50 bags','IND-2248','Project Manager','Raised','Indent raised for 50 bags. Priya, please review it.'],
['Brik','Arun, what did the team finish today?','Arun Kumar','Level 4 slab, 90 m³ poured. Uploading the DPR now.','DPR','Level 4 slab · 90 m³','DPR-004','Site lead','Submitted','Daily progress report submitted for review.'],
['Brik','How many workers were on the slab?','Ramesh K','14 masons and 8 helpers. Please update the DLR.','DLR','22 workers · Level 4','DLR-018','Site lead','Submitted','Recorded 14 masons and 8 helpers in today’s labour report.'],
['Brik','Is the next section ready for inspection?','Arun Kumar','Yes. Request a rebar inspection for Bay B at 8 am tomorrow.','IR','Bay B · Rebar inspection','IR-024','QA engineer','Requested','Inspection requested for tomorrow at 8 am. Awaiting QA confirmation.']]],
['Formwork crew','Contractor chat','Contractor records',[
['Brik','How many of your crew are on site today?','Dev Patel','Eight carpenters and four helpers at Tower B.','DLR','12 workers · Tower B','DLR-021','Site lead','Submitted','Logged 12 workers for Tower B.'],
['Brik','How far along is Level 4 formwork?','Dev Patel','We finished 160 of 200 m². The east bay is left.','DPR','Formwork · 160 of 200 m²','DPR-006','Site lead','Submitted','Recorded 80% complete. The east bay accounts for the remaining 40 m².'],
['Brik','What work permit do you need for tomorrow?','Dev Patel','Work at height, east bay, 8 am to noon.','PTW','East bay · Work at height','PTW-012','Safety officer','Requested','Permit requested for 8 am to noon. Wait for safety approval before starting.']]],
['Client updates','Approved updates only','Shared records',[
['Brik','Today’s approved summary for Tower B is ready.',null,'22 people worked on Level 4 today. The crew poured 90 of the planned 100 m³.','DPR','Daily summary · 22 workers','DPR-004','Nobody','Shared','I’ve saved the daily summary in your shared records.'],
['Brik','Here’s what’s planned for tomorrow.',null,'The team plans to pour the remaining 10 m³ after inspection. I’ll share the result once it’s approved.','WP','Tomorrow · Level 4 pour','WP-019','Nobody','Shared','Tomorrow’s work plan is now in your project updates.'],
['Brik','One finish selection needs your confirmation.','Anita Rao','Please use sample B, matte grey, in the main lobby only.','DEC','Lobby · Matte grey tile','DEC-007','Nobody','Recorded','Recorded sample B for the main lobby. The lift lobby stays unchanged.']]]]
let role=0,index=0,elapsed=0,prev=0,last=-1,paused=low,entry,reply
const table=q('.ra-tbl'),day=q('.ra-day'),badge=q('.ra-side em'),hold=document.querySelector('#hold')
ghost.remove()
const sampleRows=[
 ['IR','Rebar check · Bay A','QA team','IR-023','Approved'],
 ['DLR','Formwork · 12 workers','Dev Patel','DLR-017','Submitted'],
 ['GRN','Cement delivery · 100 bags','Stores','GRN-019','Received'],
 ['WP','Tower B · Weekly plan','Priya S','WP-018','Approved']]
for(const [code,item,by,ref,status] of sampleRows){
 const row=table.querySelector('.ra-tr').cloneNode(true)
 row.querySelector('.tb').textContent=code
 row.querySelector('b').textContent=item
 row.querySelector('small').textContent=by
 row.querySelector('.ra-ref').textContent=ref
 row.querySelector('.sp').textContent=status
 table.append(row)
}
const base=table.innerHTML
function add(h){
 msgs.insertAdjacentHTML('beforeend',h)
 let el=msgs.lastElementChild
 requestAnimationFrame(()=>el.classList.add('in'))
 while(msgs.children.length>4)msgs.firstElementChild.remove()
 return el
}
const send=(name,t,time)=>add(!name||name==='Brik'?bm(t,time):m(name,name.split(' ').map(w=>w[0]).join(''),'#3658b6',t,time))
function begin(i){
 role=i;index=0;elapsed=0;last=-1;cur.classList.remove('on');msgs.replaceChildren()
 let [name,desc,title]=roles[i]
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 q('.ra-crumb b').textContent=q('.ra-ch b').textContent=name
 q('.ra-ch small').textContent=desc
 q('.ra-sub').textContent=title+' · Skyline Residency'
 table.innerHTML=base
 if(i){
 table.querySelectorAll('.ra-tr').forEach(row=>row.remove())
 table.querySelectorAll('.ra-day')[1].remove()
 table.insertAdjacentHTML('beforeend','<div class="ra-ev in">New records will appear here</div>')
 }
 badge.textContent=i?'0':'7'
 inp.classList.remove('typing');inp.textContent='Message '+name
 if(paused&&low){elapsed=7800;render()}
}
function fly(target,x,y,ms){
 const a=ld.getBoundingClientRect(),b=target.getBoundingClientRect()
 cur.style.transition='transform '+ms+'ms cubic-bezier(.65,0,.35,1)'
 cur.style.transform='translate('+(b.left-a.left+x)+'px,'+(b.top-a.top+y)+'px)'
}
function render(){
 const [who,prompt,user,text,kind,name,id,owner,state,answer]=roles[role][3][index],t=elapsed
 const time=role===2?'5:0'+index+' pm':'9:0'+(index+2)+' am'
 function at(n,fn){if(last<n&&t>=n)fn()}
 at(0,()=>send(who,prompt,time))
 if(t>1100&&t<3100&&user){inp.classList.add('typing');inp.textContent=text.slice(0,Math.ceil((t-1100)/2000*text.length));inp.scrollLeft=inp.scrollWidth}
 at(3100,()=>{inp.classList.remove('typing');inp.textContent='Message '+roles[role][0];send(user,text,time)})
 at(3800,()=>{
 reply=add(bm('<span class="ld-think">Creating '+kind+'<i></i><i></i><i></i></span>',time))
 fly(reply,32,24,0);cur.classList.add('on')
 entry=ghost.cloneNode(true)
 table.querySelector('.ra-ev')?.remove()
 table.querySelector('.ra-day').after(entry)
 entry.querySelector('.tb').textContent=kind
 entry.querySelector('.ra-wo').innerHTML='<i class="'+(owner==='Nobody'?'g':'o')+'"></i>'+owner
 entry.querySelector('.sp').textContent=state
 entry.querySelector('.sp').className='sp '+(owner==='Nobody'?'sub':'raised')
 })
 at(4050,()=>{entry.classList.add('show');fly(entry,65,9,900)})
 if(t>=4950){
 const type=(s,str,start,duration)=>{if(t>=start)entry.querySelector(s).textContent=str.slice(0,Math.ceil((t-start)/duration*str.length))}
 type('[data-gname]',name,4950,780)
 at(5700,()=>fly(entry,66,29,250))
 type('[data-gqty]','Created by Brik',5850,390)
 at(6240,()=>fly(entry.children[1],5,8,290))
 type('[data-gdate]',id,6400,400)
 at(6850,()=>{entry.classList.add('done');badge.textContent=+badge.textContent+1;fly(reply,30,20,730)})
 at(7600,()=>{cur.classList.remove('on');reply.querySelector('p').innerHTML='<span class="ld-ref">'+id+'</span> '+answer})
 }
 last=t
}
function controls(){hold.textContent=paused?'Play':'Pause'}
hold.onclick=()=>{paused=!paused;controls()}
area.querySelector('#replay').onclick=()=>{paused=false;begin(role);controls()}
tabs.forEach((b,i)=>b.onclick=()=>{paused=low;begin(i);controls()})
begin(0);controls()
function tick(now){
 let dt=Math.min(160,now-prev);prev=now
 if(!paused&&!document.hidden){
 const r=ld.getBoundingClientRect()
 if(r.top<innerHeight-80&&r.bottom>60){
 elapsed+=dt
 if(elapsed>10400){
 if(index+1<roles[role][3].length){index++;elapsed=0;last=-1;msgs.replaceChildren()}
 else begin((role+1)%3)
 }
 render()
 }
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
const files=[
['Progress','Daily progress · DPR-004','90 m³ poured','Level 4 slab · Tower B',['Planned','100 m³','Complete','90%','Remaining','10 m³'],['Work plan|100 m³ target','Pour card|Bay B · Level 4','Batch ticket|M25 concrete','Site diary|9 truckloads','Pump log|07:30 – 16:10','Delivery slips|10 m³ each','Site photos|East bay','Shift report|90 m³ poured']],
['Billing','Labour bill · LB-012','₹36,000 gross','Carpentry · Week 12',['Worker shifts','8 × 5 = 40','Rate per shift','₹900','Status','For review'],['Work order|Tower B','Daily register|5 days','Attendance|8 carpenters','Wage sheet|₹900 / shift','Time card|Day crew','Muster roll|Week 12','Contract note|Formwork','Labour bill|40 shifts']],
['Safety','Permit request · PTW-012','Work at height','East bay · Tower B',['Requested for','Tomorrow','Time','8 am – noon','Safety review','Pending'],['Permit form|East bay','Risk register|Work at height','Crew list|12 workers','Briefing log|Fall protection','PPE register|Harnesses','Access plan|Level 4','Work order|Formwork','Permit request|8 am – noon']],
['Quality','Inspection · IR-024','Rebar inspection','Level 4 · Bay B',['Requested','Tomorrow, 8 am','Attachments','6 photos','QA review','Pending'],['Drawing S–04|Rebar layout','Test report|Steel batch 14','Bar schedule|Bay B','Checklist|Cover blocks','Photo log|6 photos','Site note|Tying complete','QA register|Tower B','Inspection slip|8 am tomorrow']],
['Materials','Material receipt · GRN-019','100 bags of cement','OPC 53 · Tower B',['Purchase order','PO 284','Stock register','+100 bags','Delivery','Received'],['Purchase order|100 bags','Gate pass|Gate 02','Supplier invoice|OPC 53','Weigh slip|5,000 kg','Stock card|Tower B','Store register|9:42 am','Vehicle log|Truck 04','Delivery challan|100 bags · OPC 53']]]
const ledger=document.querySelector('.ledger'),strip=document.createElement('div')
strip.className='paperTabs';ledger.before(strip)
let pick=0,age=0
let swap
function showFile(i){
 clearTimeout(swap)
 if(!ledger.dataset.started||low){ledger.dataset.started='1';paint(i);return}
 ledger.classList.add('switching')
 age=0
 swap=setTimeout(()=>{paint(i);ledger.classList.remove('switching')},320)
}
function paint(i){
 pick=i;age=0
 Array.from(strip.children).forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
 const [,a,b,c,rows,slips]=files[i]
 const slots=[[4,6],[33,3],[58,13],[1,35],[30,27],[57,46],[8,58],[36,60]]
 const order=slots.slice(0,7)
 for(let j=6;j>0;j--){const k=Math.floor(Math.random()*(j+1));[order[k],order[j]]=[order[j],order[k]]}
 order.push(slots[7])
 const jitter=n=>(Math.random()-.5)*n
 ledger.querySelector('.docs').innerHTML=slips.map((slip,j)=>{
 const [key,val]=slip.split('|')
 const [x,y]=order[j],angle=(j%2?1:-1)*(10+jitter(15))*(i%2?1:-1)
 return `<article style="--j:${j};--px:${x+jitter(9)}%;--py:${y+jitter(8)}%;--spin:${angle}deg;width:${38+jitter(6)}%"><header>SKYLINE &nbsp; / &nbsp; B <span>№ ${120+i*10+j}</span></header><small>${key}</small><b>${val}</b><div class="ruled"></div><div class="stamp"><svg viewBox="0 0 58 20"><path d="M1 16Q38 -8 21 11T30 8Q32 15 39 9L35 14 52 7M8 18 56 12" stroke="#31538a" fill="none"/></svg><em>${j%3===0?'COPY':'SITE'}</em></div></article>`
 }).join('')
 ledger.querySelector('.receipt').outerHTML='<div class="receipt"><small>'+a+'</small><b>'+b+'</b><p>'+c+'</p>'+[0,2,4].map(j=>'<div>'+rows[j]+'<strong>'+rows[j+1]+'</strong></div>').join('')+'</div>'
}
files.forEach(([name],i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>showFile(i);strip.append(b)})
showFile(0)
setInterval(()=>{if(low||document.hidden)return;let r=ledger.getBoundingClientRect();if(r.top<innerHeight-120&&r.bottom>100&&++age>=8)showFile((pick+1)%5)},500)
const art=document.querySelector('.bm-art'),fig=art.querySelector('.brikFigure')
art.insertAdjacentHTML('beforeend','<svg class="brikLinks" aria-hidden="true"><defs><marker id="tipB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10 3 5Z" fill="#a4ceff"/></marker></defs><g></g></svg>')
function links(){
 const a=art.getBoundingClientRect(),f=fig.getBoundingClientRect(),x=f.left-a.left+f.width/2,y=f.top-a.top+f.height*.48
 art.querySelector('.brikLinks g').innerHTML=Array.from(art.querySelectorAll('.activity'),(el,k)=>{
 const r=el.getBoundingClientRect(),tx=r.left-a.left+r.width/2,ty=r.top-a.top+r.height/2
 const side=tx<x?-1:1,up=ty<y?-1:1
 const v=ty-up*(r.height/2+7),u=tx-side*r.width*.18
 return `<path d="M${x} ${y} Q${u+side*28} ${y+up*22} ${u} ${v}" marker-end="url(#tipB)" style="animation-delay:-${k*.3}s"/>`
 }).join('')
}
new ResizeObserver(links).observe(art);document.fonts.ready.then(links)

})();
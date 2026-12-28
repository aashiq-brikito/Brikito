(()=>{
const data=[
['Daily progress report','Level 04 · Slab pour',[['Site engineer','We poured 90 m³ on Level 4 today.'],['Brik','How many workers were on the pour?'],['Site engineer','22 workers. We’ll finish the last 10 m³ tomorrow.'],['Brik','I’ve drafted today’s report for review.']],[['Concrete poured','90 m³',0],['Crew','22 workers',2],['Remaining','10 m³',2],['Status','Draft for review',3]]],
['Labour commitment','Level 04 · Formwork',[['Brik','How many carpenters can you send to Level 4 tomorrow?'],['Contractor','Eight carpenters, from 8 am.'],['Brik','The plan calls for ten. Can two more join later?'],['Contractor','Yes, the other two will join at noon.']],[['Trade','Carpentry',0],['8 am','8 workers',1],['Noon','2 more workers',3],['Total committed','10 workers',3]]],
['Client decision','Lobby · Floor finish',[['Brik','Which lobby tile should the team use, sample A or B?'],['Client','Sample B, the matte grey finish.'],['Brik','Should that apply to the lift lobby too?'],['Client','Main lobby only. Please keep the lift lobby unchanged.']],[['Location','Main lobby',0],['Sample','B',1],['Finish','Matte grey',1],['Lift lobby','No change',3]]]]
const q=s=>document.querySelector(s),tabs=[...document.querySelectorAll('.switcher button')],hold=q('#hold'),low=matchMedia('(prefers-reduced-motion: reduce)').matches
let active=0,elapsed=0,paused=low,visible=false,last=0,prior=-1
function reset(i){
active=i;elapsed=low&&paused?13000:0;prior=-1
tabs.forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
let [kind,name,msgs,fields]=data[i]
q('.record').innerHTML='<div class="label">'+kind+'</div><h3>'+name+'</h3>'+fields.map(([a,b])=>'<div class="row">'+a+'<b>'+b+'</b></div>').join('')
q('#bubbles').innerHTML=msgs.map(([who,text])=>'<div class="bubble '+(who==='Brik'?'bot':'')+'">'+(who==='Brik'?'<img src="img/brik-head-v2.webp" alt="">':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>')+'<small>'+who+'</small><span></span></div>').join('')
render()
}
function render(){
let stage=Math.floor(elapsed/2500),part=elapsed%2500
q('.timer i').style.width=elapsed/140+'%'
data[active][2].forEach(([who,text],j)=>{
let b=q('#bubbles').children[j]
b.style.visibility=j<=stage?'visible':'hidden'
b.lastChild.textContent=stage===j?text.slice(0,Math.max(1,Math.ceil(part/21))):text
})
let phase=stage*2+(part>1550?1:0)
if(prior===phase)return
prior=phase
document.querySelectorAll('.record .row b').forEach((b,j)=>{
let [,value,k]=data[active][3][j],ready=phase>=2*k+1
b.parentNode.style.visibility=ready?'visible':'hidden';b.textContent=ready?value:'—';b.classList.toggle('filled',ready)
})
q('.beam').classList.toggle('lit',phase%2===1&&stage<4)
}
function label(){hold.textContent=paused?'Play':'Pause'}
hold.onclick=()=>{paused=!paused;if(!paused&&elapsed>=13000)reset(active);label()}
q('#replay').onclick=()=>{paused=false;label();reset(active)}
tabs.forEach((b,i)=>b.onclick=()=>{if(!low)paused=false;label();reset(i)})
reset(0);label()
const panel=q('.storybox')
function tick(now){
const dt=Math.min(150,now-last)
if(dt<30){requestAnimationFrame(tick);return}
last=now
const r=panel.getBoundingClientRect()
if(!paused && !document.hidden && r.top<innerHeight && r.bottom>0){
elapsed+=dt
if(elapsed>=14000)reset((active+1)%3)
else render()
}
requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
})()

(()=>{
const q=s=>document.querySelector(s),line=(a,b,c='currentColor')=>`<path d="M${a}L${b}" stroke="${c}" fill="none"/>`,label=(x,y,t,c='#243967')=>`<text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="16" fill="${c}">${t}</text>`
let html='',pt=(x,y,z)=>[267+56*x-46*y,352+23*x+22*y-z],edge=(x,y,z,w,d)=>[pt(x,y,z),pt(x+w,y,z),pt(x+w,y+d,z),pt(x,y+d,z)],poly=(pts,col,stroke='#87b4ff')=>`<polygon points="${pts.join(' ')}" fill="${col}" stroke="${stroke}"/>`
function box(x,y,z,w,d,h,c1,c2,c3){
let a=edge(x,y,z,w,d),b=edge(x,y,z+h,w,d)
return poly([a[1],a[2],b[2],b[1]],c2)+poly([a[2],a[3],b[3],b[2]],c3)+poly(b,c1)}
for(let i=0;i<5;i++)for(let j=0;j<4;j++)html+='<g stroke-dasharray="3 6" opacity=".4">'+line(pt(i,j,-10),pt(i,j,321),'#a2dfff')+'</g>'
for(let k=0;k<5;k++){
let z=[0,54,108,194,284][k],on=k===3
html+=`<g class="${on?'activeFloor':''}" stroke-width=".85">`
html+=box(-.18,-.18,z,4.36,3.36,6,on?'#387ffc':'#162f5b',on?'#70e9ff':'#2a538b',on?'#2575ec':'#1d3b74')
for(let i=0;i<=12;i++)html+=line(pt(i/3,0,z+6),pt(i/3,3,z+6),on?'#bcf7ff':'#4770a2')
for(let i=0;i<=9;i++)html+=line(pt(0,i/3,z+6),pt(4,i/3,z+6),on?'#bcf7ff':'#4770a2')
for(let i=0;i<5;i++)for(let j=0;j<4;j++){
if(i===2&&j===1){html+=box(1.65,.7,z+6,.72,.85,42,'#9abfff','#3961a1','#193366');continue}
if(k<4)html+=box(i-.05,j-.05,z+6,.1,.1,on?25:42,'#b6eeff','#508ad1','#22436d')
}
html+='</g>'
}
q('#tower').innerHTML=html+'<path d="M129 230 80 180H18M458 393l20 68h81" stroke="#a0dfff" fill="none"/><circle cx="129" cy="230" r="4" fill="white"/>'+label(18,168,'Level 04','#c5eeff')+label(471,483,'Grid  4 × 3','#bddaff')
let tools=[
['Drawing analysis','Brik Studio would read grid lines, dimensions and openings, then flag discrepancies across drawings for an engineer to check.'],
['Work schedules','Sequence formwork, reinforcement, inspection and the pour, with dependencies and milestones visible to the site team.'],
['Quantities & estimates','Measure the slab and apply a verified project rate. This example assumes a 150 mm slab with no deductions.'],
['Bar bending schedules','Prepare bar marks, bend details, cutting lengths and steel weights for engineering review.'],
['BOQ & BOM','Separate the work to be priced from the materials to procure, using the approved specification and mix design.'],
['Recovery planning','Compare a delayed pour with a revised sequence. Engineers can check the crew and equipment needed before changing the plan.'],
['Resource planning','Compare labour, materials and machinery against the work scheduled for each day to spot shortfalls early.']]
let rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/>`
function render(n){
let v=''
q('#workspace .file').firstChild.textContent=n?'Tower B · S–04':'Level 00 · Floor plan'
if(!n){v='<img src="/img/studio-example.svg" alt="Illustrative Level 00 architectural plan detail with entrance, lift core, stairs and dimensions" style="width:100%;display:block;border-radius:6px">'
}else if(n===1||n===5||n===6){
let rows=n===1?['Formwork','Steel fixing','Inspection','Concrete pour']:n===5?['Baseline','Delayed pour','Revised pour','Next activity']:['Carpenters','Steel fixers','Concrete crew','Pump truck']
for(let j=0;j<6;j++)v+=label(171+62*j,36,'D'+(j+1))
rows.forEach((r,j)=>{let [a,b]=[[[0,2],[2,2],[4,1],[5,1]],[[1,1],[4,1],[3,1],[4,2]],[[0,3],[2,2],[4,2],[5,1]]][n===1?0:n===5?1:2][j]
v+=label(20,85+51*j,r)+rect(164,67+51*j,365,22,'#e1eafa')+rect(164+a*62,67+51*j,b*62-6,22,n===5&&j===1?'#ef965b':['#3655c2','#6a86fa','#399edc','#199789'][j])})
}else{
let rows=n===2?[['Slab area','20 × 10 m','200 m²'],['Concrete','200 × 0.15 m','30 m³'],['Sample rate','per m³','₹6,000'],['Concrete cost','30 × ₹6,000','₹1,80,000']]:n===3?[['B01   Straight','Ø12   ×   20','4.00 m each'],['B02   L-bar','Ø10   ×   12','2.50 m each'],['Cut length','32 bars','110 m'],['Steel weight','Approx.','89.6 kg']]:[['BOQ','Slab concrete','30 m³'],['BOM','Cement','Mix design'],['BOM','Fine aggregate','Mix design'],['BOM','Coarse aggregate','Mix design']]
rows.forEach(([a,b,c],i)=>{let y=46+i*62;v+=rect(12,y-28,536,46,i===3?'#d9e9ff':'white')+label(26,y,a)+label(195,y,b)+label(388,y,c,'#3457be')})
}
q('#viz').innerHTML=!n?v:'<svg viewBox="0 0 '+(n?"560 280":"726 434")+'" role="img" aria-label="Sample '+tools[n][0]+'">'+v+'</svg>'
q('#caption').innerHTML='<h3>'+tools[n][0]+'</h3><p>'+tools[n][1]+'</p>'
Array.from(q('#options').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===n))}
tools.forEach(([name],i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>render(i);q('#options').append(b)});render(0)
q('.steps').innerHTML=[['Upload','Add drawings, specifications and project documents.','M12 16V3m-6 6 6-6 6 6M3 14v7h18v-7'],['Understand','Brik Studio will map the drawings to project requirements and flag gaps.','M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6M6 12h12'],['Generate','AI will draft quantities, schedules and estimates using verified inputs.','M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5'],['Review & approve','Engineers check the calculations, refine the outputs and approve the plan.','M4 12l6 6L21 6'],['Execute','Brik Agents will use the approved plan to coordinate day-to-day work.','M3 21V4l16-1v10H3M9 4v9'],['Adapt','Site progress will feed back into Studio so engineers can evaluate recovery options.','M4 11a8 8 0 1 1 1 6M4 4v7h7']].map(([a,b,d])=>`<article><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"><path d="${d}"/></svg><h3>${a}</h3><p>${b}</p></article>`).join('')
})()
;(()=>{
const buttons=[...document.querySelectorAll('.compare button')]
const plans=[[['Today','90 m³ poured before rain'],['Tomorrow','Review site readiness and rebook pump'],['Next slot','Pour remaining 10 m³ if cleared']], [['Today','Complete the 100 m³ pour'],['Tomorrow','Release crew and pump'],['Next slot','Move equipment to Level 5']]]
function change(i){
buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
document.querySelector('#schedule').innerHTML=plans[i].map(([a,b])=>'<div><b>'+a+'</b>'+b+'</div>').join('')+'<small>'+(i?'Baseline before the rain delay':'Draft revision · Awaiting engineer review')+'</small>'
}
buttons.forEach((b,i)=>b.onclick=()=>change(i));change(0)
})()

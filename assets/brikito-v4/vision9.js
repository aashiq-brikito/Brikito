(()=>{
const q=s=>document.querySelector(s)
const readings=[8,48,93,104,99,87,61,94,97,91,74,36,5]
let points=readings.map((v,i)=>[52+62*i,235-1.85*v])
const marks=[0,25,50,75,100].map(v=>`<path d="M52 ${235-1.85*v}H796" stroke="#dce5f1" stroke-dasharray="3 4"/><text x="35" y="${240-1.85*v}" text-anchor="end">${v}</text>`).join('')
const hours=['6 am','8 am','10 am','Noon','2 pm','4 pm','6 pm']
q('.occupancy').innerHTML=`<figcaption><b>People on site</b><span>Gate 01 &nbsp; · &nbsp; Sample day &nbsp; · &nbsp; Peak of 104 at 9 am</span></figcaption>
<svg viewBox="0 0 838 277" role="img" aria-label="Illustrative occupancy reaches 104 at 9 am, dips to 61 at noon and rises to 97 at 2 pm" fill="#48607b" font-size="15"><defs><linearGradient id="sky9" x2="0" y2="1"><stop stop-color="#3288ff" stop-opacity=".33"/><stop offset="1" stop-color="#559eff" stop-opacity=".02"/></linearGradient></defs>
${marks}<path d="M52 235 L${points.join(' ')}V235Z" fill="url(#sky9)"/><polyline points="${points.join(' ')}" fill="none" stroke="#226cda" stroke-linejoin="round" stroke-width="3.5"/>
${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===3?7:4}" fill="#226cda" stroke="white" stroke-width="2"/>`).join('')}
${hours.map((h,i)=>`<text x="${52+i*124}" y="264" text-anchor="middle">${h}</text>`).join('')}
<text x="238" y="23" text-anchor="middle" fill="#1555b7" font-weight="600">104</text></svg>`
const photo=(img,title)=>`<div class="visionPic"><img alt="" src="img/cam-real-${img}.webp"><span>${title}</span></div>`
q('#v2 .t1').innerHTML='<div class="zonePlan"><div>Level 5<b>18</b></div><div>Level 7<b>12</b></div><div>Material yard · 6 people</div></div>'
q('#v2 .t3').innerHTML=photo('activity','09:10 · Activity observed')
q('#vpro .t0').innerHTML='<div class="meter9"><b>46%</b><div>Observed progress<br>48% planned</div></div>'
q('#vpro .t1').innerHTML='<div class="activity9"><span>Observed activity by day</span>'+[...('MTWTFSS')].map(d=>'<b>'+d+'</b>').join('')+[4,3,5,2,4,1,1,5,5,4,3,5,3,1,3,4,4,5,3,2,1,4,5,5,5,4,2,1].map(a=>'<i style="opacity:'+a/5+'"></i>').join('')+'</div>'
})()

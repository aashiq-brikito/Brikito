;(()=>{
const q=id=>document.getElementById(id),f=q('field'),svg=q('circuit'),pause=q('freeze'),low=matchMedia('(prefers-reduced-motion: reduce)').matches;
const data=[
['BOQ','M5 3H19V21H5ZM8 8H16M8 12H16M8 16H13','12 concrete items measured'],
['Safety','M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6ZM8 12L11 15L16 9','Morning briefing complete'],
['Equipment','M2 16V8H13V16ZM13 10H18L22 15V17H13M8 18a2 2 0 1 1-4 0a2 2 0 1 1 4 0M20 18a2 2 0 1 1-4 0a2 2 0 1 1 4 0','2 mixers on site'],
['DLR','M10 8a3 3 0 1 1-6 0a3 3 0 1 1 6 0M1 20Q1 13 7 13T13 20M15 5Q22 8 15 11M16 14Q22 14 22 20','38 workers checked in'],
['M-book','M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20','90 m³ recorded for review'],
['BOM','M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17','100 bags of cement required'],
['Finance','M3 7L12 2L21 7ZM5 10V18M12 10V18M19 10V18M2 21H22','Invoice linked to PO 284'],
['Work schedule','M3 5H21V21H3ZM7 2V8M17 2V8M3 11H21M8 16L10 18L15 14','Slab pour scheduled for 9 am'],
['DPR','M4 3H15L20 8V21H4ZM8 17V14M12 17V10M16 17V12','90 of 100 m³ poured'],
['Costs','M4 3H20M4 8H20M5 3Q16 3 15 9Q14 14 5 14L15 22','₹36,000 in cement receipts'],
['Stock','M2 7L12 2L22 7V17L12 22L2 17ZM2 7L12 12L22 7M12 12V22M7 5L17 10','100 bags added to stores'],
['Approvals','M4 12L10 18L21 5M3 4H11M3 21H20','One measurement awaiting review'],
['Quality','M12 2A10 10 0 1 1 11.99 2M7 12L11 16L17 9','Cube samples logged'],
['Drawings','M2 5L8 2L16 5L22 2V19L16 22L8 19L2 22ZM8 2V19M16 5V22','Level 04 · revision 3'],
['Measurements','M2 16L16 2L22 8L8 22ZM6 12L9 15M10 8L13 11M14 4L17 7','Slab area · 600 m²'],
['Orders','M5 5H19V22H5ZM9 2H15V7H9ZM9 12H15M9 16H13','PO 284 · 100 bags']];
let hover=-1,run=!low,time=0,tx=0,ty=0,x=0,y=0,visible=false,last=0,prev=-1,word=-1;
function el(tag,props){let e=document.createElementNS(svg.namespaceURI,tag);for(let k in props)e.setAttribute(k,props[k]);svg.append(e);return e}
const points=[[-.64,-1],[-.21,-1],[.21,-1],[.64,-1],[1,-.44],[1,.44],[.64,1],[.21,1],[-.21,1],[-.64,1],[-1,.44],[-1,-.44],[-.44,-.36],[.44,-.36],[-.44,.36],[.44,.36]]
let rings=[1,.79,.56].map(()=>el('polygon',{fill:'none',stroke:'#3e4967','stroke-dasharray':'4 5'}))
const nodes=data.map(([name,path],i)=>{
let c=['#72b0ff','#b598ff','#60daca','#8c9eff'][i%4],b=document.createElement('button');
b.className='nd';b.style.setProperty('--c',c);b.innerHTML='<svg width="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg><span>'+name+'</span>';f.append(b)
b.onpointerenter=b.onfocus=b.onclick=()=>hover=i;b.onpointerleave=b.onblur=()=>hover=-1
return {b,c,l:el('line',{stroke:c,'stroke-dasharray':'2 6','stroke-linecap':'round','stroke-width':1.6}),p:el('circle',{r:3.4,fill:'white',stroke:c,'stroke-width':1.3,style:'filter:drop-shadow(0 0 3px '+c+') drop-shadow(0 0 5px '+c+')'})}
})
let w,h,m;
function layout(){w=f.clientWidth/2;h=f.clientHeight/2;m=w<392}
new ResizeObserver(layout).observe(f);layout();
f.onpointermove=e=>{let r=f.getBoundingClientRect();tx=(e.clientX-r.left-w)/w;ty=(e.clientY-r.top-h)/h};f.onpointerleave=()=>tx=ty=0
function label(){pause.textContent=run?'Ⅱ':'▶';pause.ariaLabel=run?'Pause animation':'Play animation'}label();pause.onclick=()=>{run=!run;label()}
function draw(t){
if(!visible)return
if(run){time+=Math.min(50,t-last);x+=(tx-x)*.08;y+=(ty-y)*.08}
last=t
let active=hover<0?[8,10,3,7,1,14,9,0,12,2,13,5,6,15,4,11][Math.floor(time/1650)%16]:hover,idx=Math.floor(time/3300)%3
if(prev!==active){prev=active;q('sample').textContent='Example  ·  '+data[active][0]+'   —   '+data[active][2]}
let a=w-(m?44:65),d=h-49,X=w+x*(m?4:10),Y=h-9+y*14;
q('core').style.cssText='left:'+X+'px;top:'+Y+'px'
rings.forEach((r,i)=>r.setAttribute('points',[0,3,4,5,6,9,10,11].map(j=>[w+points[j][0]*a*[1,.79,.56][i],h-9+points[j][1]*d*[1,.79,.56][i]].join(',')).join(' ')))
nodes.forEach(({b,c,l,p},i)=>{
let [cx,cy]=points[i],u=w+a*cx-x*(i<12?9:17),v=h-9+d*cy-y*(i<12?7:11),lit=i===active;
if(m){let col=i%3,row=Math.floor(i/3);u=w+([-1,0,1][col])*a;v=30+row*78;if(i>=6&&i<=9){u=w+(i%2?1:-1)*a;v=186+Math.floor((i-6)/2)*78}if(i>=10){u=w+((i-10)%3-1)*a;v=342+Math.floor((i-10)/3)*78}}
b.style.left=u+'px';b.style.top=v+'px';b.classList.toggle('lit',lit)
for(let [key,val] of Object.entries({x1:u,y1:v,x2:X,y2:Y,opacity:lit?.98:.47}))l.setAttribute(key,val)
let z=.08+.9*((time/2450+i*.381)%1);p.setAttribute('transform','translate('+(u+(X-u)*z)+' '+(v+(Y-v)*z)+') rotate('+Math.atan2(Y-v,X-u)*180/Math.PI+')');p.setAttribute('opacity',Math.min(1,(1-z)*6)*(lit?1:.85));p.setAttribute('r',lit?5:3)
})
requestAnimationFrame(draw)}
visible=true;draw(0);new IntersectionObserver(([e])=>{if(e.isIntersecting&&!visible){visible=true;requestAnimationFrame(draw)}else if(!e.isIntersecting)visible=false}).observe(f)
})()

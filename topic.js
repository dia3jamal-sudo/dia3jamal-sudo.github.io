{// Drehmaschine und Bohrmaschine
const $=i=>document.getElementById(i),kind=document.body.dataset.t,VC=kind==='drehen'?{st:200,al:400,va:120}:{st:30,al:80,va:12},MAX=3000;
const still=matchMedia('(prefers-reduced-motion:reduce)');let mat='st',run=!still.matches,a=0,pos=0,n=0,last=0;
const calc=()=>{const d=+$('d').value,raw=VC[mat]*1000/(Math.PI*d);n=Math.min(MAX,Math.round(raw/10)*10);$('dv').textContent=d+' mm';$('vc').textContent=VC[mat]+' m/min';$('n').textContent=n+' /min';$('cap').hidden=raw<=MAX;
 for(const m of['st','al','va'])$(m).setAttribute('aria-pressed',m===mat);draw()};
const drawL=d=>{const r=12+d*.55,q=r*.86,x=440-pos*250,cy=150,L=[];
 for(let k=0;k<7;k++){const p=a+k*Math.PI*2/7;if(Math.cos(p)>0){const s=Math.sin(p);L.push(`M178 ${cy+r*s}H${x}M${x} ${cy+q*s}H470`)}}
 $('w').innerHTML=`<path d="M178 ${cy-r}H${x}V${cy-q}H470V${cy+q}H${x}V${cy+r}H178z" fill="#c4c8d0"/><path d="M178 ${cy-r}H${x}V${cy-r*.55}H178z" fill="#fff" opacity=".45"/><path d="${L.join('')}" stroke="#80869a" stroke-width="2.5"/>`;
 $('jaw').innerHTML=[0,1,2].map(k=>{const p=a+k*Math.PI*2/3,c=Math.cos(p);return c>-.2?`<rect x="150" y="${cy+Math.sin(p)*74-13}" width="34" height="26" rx="3" fill="#50307f"/>`:''}).join('');
 $('tool').setAttribute('transform',`translate(${x} ${cy+q})`);$('chip').style.opacity=run?1:0};
const drawB=d=>{const w=6+d*1.5,y=pos*74,H=[];for(let k=-1;k<9;k++){const t=k*20+(a*20/Math.PI)%20;if(t>-4&&t<128)H.push(`M${-w} ${Math.max(0,t)}L${w} ${Math.min(132,t+13)}`)}
 $('bit').setAttribute('transform',`translate(290 ${88+y})`);$('bit').innerHTML=`<path d="M${-w} 0H${w}V132L0 ${132+w*.6}L${-w} 132z" fill="#c4c8d0"/><path d="${H.join('')}" stroke="#5a5f70" stroke-width="5"/>`;
 $('quill').setAttribute('transform',`translate(0 ${y})`);const g=Math.max(0,y-10);$('hole').innerHTML=g?`<path d="M${290-w-1} 236h${2*w+2}v${Math.min(g,58)}h${-2*w-2}z" fill="#17181a"/>`:'';$('chip').style.opacity=run&&g>0?1:0};
const draw=()=>(kind==='drehen'?drawL:drawB)(+$('d').value);
const tick=t=>{const d=Math.min(t-last,60)/1000;last=t;if(run){a+=d*(2+n/220);pos+=d*.16;if(pos>1.12)pos=0;const q=pos;pos=Math.min(1,pos);draw();pos=q}requestAnimationFrame(tick)};
$('d').oninput=calc;for(const m of['st','al','va'])$(m).onclick=()=>{mat=m;calc()};
$('go').onclick=()=>{run=true;draw()};$('halt').onclick=()=>{run=false;draw()};
if(still.matches)pos=.5;calc();requestAnimationFrame(tick)}

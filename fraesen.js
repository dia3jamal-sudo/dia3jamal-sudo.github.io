{// Fräsmaschine von oben
const $=i=>document.getElementById(i),q=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;let z=3,v=150,a=0,x=0,last=0,n=0,run=!still;
const calc=()=>{const d=+$('d').value,raw=v*1000/(Math.PI*d);n=Math.min(6000,Math.round(raw/10)*10);$('dv').textContent=d+' mm';$('n').textContent=n+' /min';$('vf').textContent=Math.round(n*z*.05)+' mm/min';$('cap').hidden=raw<=6000;q('[data-z]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.z===z));q('[data-v]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===v));draw()};
const draw=()=>{const r=14+(+$('d').value)*2.1,cx=60+x*330,cy=180,L=80;$('slot').setAttribute('d',cx>L-r?`M${L} ${cy-r}H${Math.max(L,cx)}V${cy+r}H${L}z`:'');let t='';for(let k=0;k<z;k++)t+=`<path transform="rotate(${k*360/z})" d="M0 0L${r} ${-r*.12}A${r} ${r} 0 0 1 ${r*.62} ${r*.78}z" fill="#fdf7ea" stroke="#2b1457" stroke-width="4" stroke-linejoin="round"/>`;
 $('cut').innerHTML=`<g transform="translate(${cx} ${cy}) rotate(${a*180/Math.PI})"><circle r="${r}" fill="#2b1457" opacity=".22"/>${t}<circle r="${r*.38}" fill="#17181a"/></g>`;
 const s=cx+r>L;$('sp').innerHTML=s?[0,1,2,3,4,5].map(k=>{const u=(a*.35+k/6)%1;return`<path transform="translate(${cx-r-u*70} ${cy+(k%2?1:-1)*(8+k*5+u*22)}) rotate(${u*400+k*50})" d="M0 0q8-8 14 0q-6 0-14 0z"/>`}).join(''):''};
q('[data-z]').forEach(b=>b.onclick=()=>{z=+b.dataset.z;calc()});q('[data-v]').forEach(b=>b.onclick=()=>{v=+b.dataset.v;calc()});$('d').oninput=calc;
if(still)x=.6;calc();
$('go').onclick=()=>{run=true};$('halt').onclick=()=>{run=false};
const tick=t=>{const d=Math.min(t-last,60)/1000;last=t;if(run){a+=d*(2+n/900);x+=d*(.07+n*z*.05/16000);if(x>1.08)x=-.05;draw()}requestAnimationFrame(tick)};requestAnimationFrame(tick)}

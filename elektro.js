{// Stromkreis: I = U / R
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,N=26,L=1160;let I=0,off=0,last=0,run=!still;
const at=s=>{s=(s%L+L)%L;if(s<360)return[80+s,60];s-=360;if(s<220)return[440,60+s];s-=220;if(s<360)return[440-s,280];return[80,280-(s-360)]};
$('dots').innerHTML='<circle r="6"/>'.repeat(N);const D=[...$('dots').children];
const put=()=>D.forEach((c,k)=>{const[x,y]=at(off+k*L/N);c.setAttribute('cx',x);c.setAttribute('cy',y)});
const fmt=(v,u)=>v<1?Math.round(v*1000)+' m'+u:v.toFixed(2).replace('.',(document.documentElement.lang==='en'?'.':','))+' '+u;
const calc=()=>{const U=+$('u').value,R=+$('r').value;I=U/R;$('uv').textContent=$('tu').textContent=U+' V';$('rv').textContent=$('tr').textContent=R+' Ω';$('iv').textContent=$('ti').textContent=fmt(I,'A');$('pv').textContent=fmt(U*I,'W');
 const g=Math.min(1,Math.sqrt(U*I/8));$('lit').setAttribute('opacity',g);$('glow').setAttribute('opacity',g*.4);$('dots').style.opacity=I?1:.3;put()};
$('u').oninput=$('r').oninput=()=>{run=true;calc()};addEventListener('sprache',calc);calc();
const tick=t=>{const d=Math.min(t-last,60)/1000;last=t;if(run){off+=d*Math.sqrt(I)*260;put()}requestAnimationFrame(tick)};requestAnimationFrame(tick)}

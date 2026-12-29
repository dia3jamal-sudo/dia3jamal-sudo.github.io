{// Toleranz prüfen
const $=i=>document.getElementById(i),U=[...document.querySelectorAll('[data-u]')];
const f=()=>{const m=+$('mm').value,k=m>2?'n':m<-2?'a':'g';$('mv').textContent=(20+m/100).toFixed(2).replace('.',(document.documentElement.lang==='en'?'.':','))+' mm';$('nee').setAttribute('transform',`translate(${280+m*50} 0)`);U.forEach(u=>u.hidden=u.dataset.u!==k)};
$('mm').oninput=f;addEventListener('sprache',f);f()}

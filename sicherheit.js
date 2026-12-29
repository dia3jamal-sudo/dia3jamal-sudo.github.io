{// Fünf Regeln in der richtigen Reihenfolge
const B=[...document.querySelectorAll('#game button')],M=[...document.querySelectorAll('[data-m]')];let n=0;
const say=k=>M.forEach(m=>m.hidden=+m.dataset.m!==k);
const reset=()=>{n=0;say(0);B.forEach(b=>{b.className='';b.disabled=false;b.firstChild.textContent=''})};
B.forEach(b=>b.onclick=()=>{if(+b.dataset.k===n){n++;b.className='ok';b.disabled=true;b.firstChild.textContent=n;say(n===5?3:1)}else{b.className='';void b.offsetWidth;b.className='bad';say(2)}});
document.getElementById('neu').onclick=reset}

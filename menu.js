{// Menü und Sprache, auf allen Seiten gleich
const R=document.documentElement,$=i=>document.getElementById(i),S=document.querySelector('.side'),b={de:$('de'),ckb:$('ku'),en:$('en')};
const go=l=>{R.lang=l;R.dir=l==='ckb'?'rtl':'ltr';for(const k in b)b[k].setAttribute('aria-pressed',k===l);dispatchEvent(new Event('sprache'))};
let l=R.lang;try{l=sessionStorage.getItem('lang')||l}catch{}
go(b[l]?l:'de');
for(const k in b)b[k].onclick=()=>{go(k);try{sessionStorage.setItem('lang',k)}catch{}};
const open=v=>{S.classList.toggle('open',v);$('mb').setAttribute('aria-expanded',v)};
$('mb').onclick=()=>open(!S.classList.contains('open'));
S.querySelector('.menu').addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&S.classList.contains('open')){open(false);$('mb').focus()}});
document.addEventListener('click',e=>{if(!S.contains(e.target))open(false)});
}

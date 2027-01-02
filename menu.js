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
{// Neue Version: beim Öffnen und beim Zurückkommen nachsehen, damit auch das Symbol am Startbildschirm aktuell bleibt
const hol=async c=>{const r=await fetch(location.pathname,{cache:c});if(!r.ok)return'';const t=await r.text();let h=7;for(let i=0;i<t.length;i++)h=Math.imul(h,31)+t.charCodeAt(i)|0;return t.length+'.'+h},T={de:['Es gibt eine neue Version dieser Seite.','Jetzt laden','Später'],ckb:['وەشانێکی نوێی ئەم لاپەڕەیە هەیە.','ئێستا باری بکە','دواتر'],en:['There is a new version of this page.','Load it now','Later']};
let benutzt=false,zuletzt=0,leiste=null,weg=0;
for(const e of['pointerdown','keydown'])addEventListener(e,()=>{benutzt=true},{capture:true});
const neu=z=>{try{sessionStorage.setItem('neuv',location.pathname+z)}catch{return}location.reload()};
const zeigen=z=>{if(leiste||weg===z)return;const t=T[document.documentElement.lang]||T.de;leiste=document.createElement('div');leiste.setAttribute('role','status');leiste.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;margin:auto;width:fit-content;max-width:calc(100% - 24px);box-sizing:border-box;z-index:10001;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:12px 16px;border-radius:8px;background:#2b1457;color:#fff;font:600 16px/1.4 Barlow,"Noto Sans Arabic",Arial,sans-serif;box-shadow:0 6px 24px #0007';
const p=document.createElement('span');p.textContent=t[0];leiste.append(p);for(const[i,f]of[[1,()=>neu(z)],[2,()=>{weg=z;leiste.remove();leiste=null}]]){const b=document.createElement('button');b.type='button';b.textContent=t[i];b.style.cssText=`all:unset;cursor:pointer;min-height:44px;padding:0 16px;border-radius:6px;box-sizing:border-box;${i===1?'background:#ff7ab8;color:#17181a':'border:1.5px solid #fff'}`;b.onclick=f;leiste.append(b)}(document.fullscreenElement||document.body).append(leiste)};
let alt='';
const sehen=async()=>{if(!/^http/.test(location.protocol)||Date.now()-zuletzt<20000)return;zuletzt=Date.now();try{alt=alt||await hol('force-cache');const z=await hol('no-cache');if(!alt||!z||z===alt)return;let schon;try{schon=sessionStorage.getItem('neuv')}catch{}if(schon===location.pathname+z)return;benutzt?zeigen(z):neu(z)}catch{}};
sehen();document.addEventListener('visibilitychange',()=>{if(!document.hidden)sehen()});addEventListener('pageshow',e=>{if(e.persisted)sehen()});
}

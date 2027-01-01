// Freies Labor Pneumatik/Hydraulik: Fenster größer und kleiner ziehen oder verstecken
(()=>{const g=i=>document.getElementById(i),F=g('fl'),R=g('f-raum'),P=g('f-pal'),M=g('f-feld'),U=g('f-unten');if(!R||!P||!M||!U)return;
const KEY='fluid-fenster-'+F.dataset.art,T=(d,k,e)=>{const l=document.documentElement.lang;return l==='ckb'?k:l==='en'?e:d};
let m={};try{const x=JSON.parse(localStorage[KEY]);if(x&&typeof x==='object')m=x}catch{}
const breit=()=>innerWidth>=900,ky=()=>breit()?'y':'h',sichern=()=>{try{localStorage[KEY]=JSON.stringify(m)}catch{}},
std=k=>{const r=R.getBoundingClientRect();return k==='x'?260/r.width:k==='y'?1-Math.min(240,r.height*.34)/r.height:.68},
klemm=(k,v)=>{const r=R.getBoundingClientRect(),n=k==='x'?r.width:r.height,a=Math.min(.45,(k==='x'?150:90)/n);return Math.max(a,Math.min(1-a,v))},
wert=k=>klemm(k,typeof m[k]==='number'&&m[k]>0&&m[k]<1?m[k]:std(k));
const V=document.createElement('div'),H=document.createElement('div');V.className='w-gr w-v';H.className='w-gr w-h';
for(const[G,o]of[[V,'vertical'],[H,'horizontal']]){G.innerHTML=`<i role="separator" tabindex="0" aria-orientation="${o}" aria-valuemin="0" aria-valuemax="100"></i><button type="button"></button>`;R.append(G)}
const legen=()=>{const r=R.getBoundingClientRect();if(!r.width||!r.height)return;const b=breit(),teile=!b&&F.dataset.b==='teile',zx=b&&!!m.zx,zy=!!m.zy,x=wert('x'),y=wert(ky());
F.classList.toggle('w-zx',zx);F.classList.toggle('w-zy',zy);V.hidden=!b;H.hidden=teile;
R.style.gridTemplate=teile?'':(zy?'minmax(0,1fr) 0px':`minmax(0,${y}fr) minmax(0,${1-y}fr)`)+'/'+(!b?'minmax(0,1fr)':zx?'0px minmax(0,1fr)':`minmax(0,${x}fr) minmax(0,${1-x}fr)`);if(teile)return;
const c=M.getBoundingClientRect();V.style.left=Math.max(0,c.left-r.left-12)+'px';H.style.left=c.left-r.left+'px';H.style.width=c.width+'px';H.style.top=Math.max(0,Math.min(r.height-(b?12:16),c.bottom-r.top))+'px';
const s=(G,w,t,zu,pf)=>{const i=G.firstChild,k=G.lastChild;i.setAttribute('aria-label',t);i.title=T('Ziehen: Größe ändern. Doppelklick: wie am Anfang.','ڕایبکێشە: قەبارە بگۆڕە. دوو کرتە: وەک سەرەتا.','Drag to resize. Double-click to reset.');i.setAttribute('aria-valuenow',Math.round(w*100));k.textContent=pf;k.setAttribute('aria-expanded',!zu);k.setAttribute('aria-label',k.title=zu?T('Fenster zeigen','پەنجەرە پیشان بدە','Show window'):T('Fenster verstecken','پەنجەرە بشارەوە','Hide window'))};
s(V,zx?0:x,T('Breite der Bauteile','پانی پارچەکان','Width of the parts list'),zx,zx?'▸':'◂');s(H,zy?1:y,T('Höhe vom Plan','بەرزی پلانەکە','Height of the drawing'),zy,zy?'▴':'▾');dispatchEvent(new Event('fluidfenster'))};
let z=null;const setz=(k,v)=>{m[k]=klemm(k,v);delete m[k==='x'?'zx':'zy'];legen()};
for(const G of[V,H]){const v=G===V,i=G.firstChild,key=()=>v?'x':ky();
i.onpointerdown=e=>{if(e.button)return;e.preventDefault();i.setPointerCapture(e.pointerId);const c=G.getBoundingClientRect();z={id:e.pointerId,k:key(),o:v?e.clientX-c.left:e.clientY-c.top,p:v?e.clientX:e.clientY,w:0};i.focus({preventScroll:true})};
i.onpointermove=e=>{if(!z||z.id!==e.pointerId)return;const q=v?e.clientX:e.clientY;if(!z.w){if(Math.abs(q-z.p)<3)return;z.w=1;F.classList.add('w-zieh')}const r=R.getBoundingClientRect(),l=breit()?12:16;setz(z.k,v?(q-z.o-r.left)/(r.width-l):(q-z.o-r.top)/(r.height-l))};
i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>{if(!z)return;if(z.w)sichern();z=null;F.classList.remove('w-zieh')};
i.ondblclick=()=>{delete m[key()];delete m[v?'zx':'zy'];legen();sichern()};
i.onkeydown=e=>{const d=(v?{ArrowLeft:-1,ArrowRight:1}:{ArrowUp:-1,ArrowDown:1})[e.key];if(!d)return;e.preventDefault();e.stopPropagation();setz(key(),wert(key())+d*.03);sichern()};
G.lastChild.onclick=()=>{const k=v?'zx':'zy';if(m[k])delete m[k];else m[k]=1;legen();sichern()}}
// Beim Simulieren das untere Fenster (Taster, Diagramm) wieder zeigen
let s0=F.dataset.sim,b0=F.dataset.b;new MutationObserver(()=>{const{sim,b}=F.dataset;if(sim===s0&&b===b0)return;if(sim==='1'&&s0!=='1')delete m.zy;s0=sim;b0=b;legen()}).observe(F,{attributes:true,attributeFilter:['data-sim','data-b']});
new ResizeObserver(legen).observe(R);addEventListener('sprache',()=>setTimeout(legen));legen()})();

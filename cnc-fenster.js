// CNC-Labor: Fenster mit der Maus, dem Finger oder den Pfeiltasten größer und kleiner ziehen
(()=>{const g=i=>document.getElementById(i),C=g('cn'),R=g('c-raum'),E=g('c-ed'),B=g('c-bild'),U=g('c-unten');if(!R||!E||!B||!U)return;
const ROB=!!g('b-gl'),KEY=ROB?'rob-fenster':g('h-gl')?'hand-fenster':'cnc-fenster',T=(d,k,e)=>{const l=document.documentElement.lang;return l==='ckb'?k:l==='en'?e:d};
let m={};try{const x=JSON.parse(localStorage[KEY]);if(x&&typeof x==='object')m=x}catch{}
const breit=()=>innerWidth>=900,
// Name der Aufteilung: x = Breite links, y = Höhe Bild; h, p, s = Handy mit Bausteinen, G-Code, Simulation
quer=()=>ROB&&!breit()&&innerHeight<=520,ky=()=>ROB?breit()?'y':C.dataset.b==='prog'?'rp':C.dataset.tab==='bau'?'rb':'rs':breit()?C.dataset.t==='zei'?'yz':'y':C.dataset.mo==='b'?'h':C.dataset.b==='sim'?'s':'p',
std=k=>{const r=R.getBoundingClientRect();return k==='rp'?.34:k==='rb'?1-Math.min(306,r.height*.56)/r.height:k==='rs'?1-190/r.height:k==='x'?Math.max(330,r.width*.38)/r.width:k==='y'?1-220/r.height:k==='yz'?1-Math.min(380,r.height*.46)/r.height:k==='h'?.36:C.dataset.t==='zei'?.54:.68},
klemm=(k,v)=>{const r=R.getBoundingClientRect(),n=k==='x'?r.width:r.height,a=Math.min(.45,(k==='x'?290:90)/n);return Math.max(a,Math.min(1-a,v))},
wert=k=>klemm(k,typeof m[k]==='number'&&m[k]>0&&m[k]<1?m[k]:std(k)),
sichern=()=>{try{localStorage[KEY]=JSON.stringify(m)}catch{}};
const V=document.createElement('div'),H=document.createElement('div');V.className='w-gr w-v';H.className='w-gr w-h';
for(const[G,o]of[[V,'vertical'],[H,'horizontal']]){G.innerHTML=`<i role="separator" tabindex="0" aria-orientation="${o}" aria-valuemin="0" aria-valuemax="100"></i><button type="button"></button>`;R.append(G)}
C.classList.add('w-an');
const legen=()=>{const r=R.getBoundingClientRect();if(!r.width||!r.height)return;if(quer()){R.style.removeProperty('grid-template');V.hidden=H.hidden=true;C.classList.remove('w-zx','w-zy');return}H.hidden=false;const b=breit(),zx=b&&!!m.zx,zy=!!m.zy,x=wert('x'),y=wert(ky());
C.classList.toggle('w-zx',zx);C.classList.toggle('w-zy',zy);
R.style.setProperty('grid-template',(zy?'minmax(0,1fr) 0px':`minmax(0,${y}fr) minmax(0,${1-y}fr)`)+'/'+(!b?'minmax(0,1fr)':zx?'0px minmax(0,1fr)':`minmax(0,${x}fr) minmax(0,${1-x}fr)`),'important');
// Griffe genau auf die Lücken legen
const oben=[E,B].map(e=>e.getBoundingClientRect()).filter(c=>c.width&&c.height).sort((a,b)=>a.top-b.top)[0],c=b?B.getBoundingClientRect():oben;if(!c)return;
V.hidden=!b;V.style.left=Math.max(0,c.left-r.left-12)+'px';H.style.left=c.left-r.left+'px';H.style.width=c.width+'px';H.style.top=Math.max(0,Math.min(r.height-(b?12:16),c.bottom-r.top))+'px';
const s=(G,w,t,zu,pf)=>{const i=G.firstChild,k=G.lastChild;i.setAttribute('aria-label',t);i.title=T('Ziehen: Größe ändern. Doppelklick: wie am Anfang.','ڕایبکێشە: قەبارە بگۆڕە. دوو کرتە: وەک سەرەتا.','Drag to resize. Double-click to reset.');i.setAttribute('aria-valuenow',Math.round(w*100));k.textContent=pf;k.setAttribute('aria-expanded',!zu);k.setAttribute('aria-label',k.title=zu?T('Fenster zeigen','پەنجەرە پیشان بدە','Show window'):T('Fenster verstecken','پەنجەرە بشارەوە','Hide window'))};
s(V,zx?0:x,T('Breite vom linken Fenster','پانی پەنجەرەی چەپ','Width of the left window'),zx,zx?'▸':'◂');s(H,zy?1:y,T('Höhe vom oberen Fenster','بەرزی پەنجەرەی سەرەوە','Height of the upper window'),zy,zy?'▴':'▾')};
let z=null;const setz=(k,v)=>{m[k]=klemm(k,v);delete m[k==='x'?'zx':'zy'];legen()};
for(const G of[V,H]){const v=G===V,i=G.firstChild,key=()=>v?'x':ky();
i.onpointerdown=e=>{if(e.button)return;e.preventDefault();i.setPointerCapture(e.pointerId);const c=G.getBoundingClientRect();z={id:e.pointerId,k:key(),o:v?e.clientX-c.left:e.clientY-c.top,p:v?e.clientX:e.clientY,w:0};i.focus({preventScroll:true})};
i.onpointermove=e=>{if(!z||z.id!==e.pointerId)return;const q=v?e.clientX:e.clientY;if(!z.w){if(Math.abs(q-z.p)<3)return;z.w=1;C.classList.add('w-zieh')}const r=R.getBoundingClientRect(),l=breit()?12:16;setz(z.k,v?(q-z.o-r.left)/(r.width-l):(q-z.o-r.top)/(r.height-l))};
i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>{if(!z)return;if(z.w)sichern();z=null;C.classList.remove('w-zieh')};
i.ondblclick=()=>{delete m[key()];delete m[v?'zx':'zy'];legen();sichern()};
i.onkeydown=e=>{const d=(v?{ArrowLeft:-1,ArrowRight:1}:{ArrowUp:-1,ArrowDown:1})[e.key];if(!d)return;e.preventDefault();e.stopPropagation();setz(key(),wert(key())+d*.03);sichern()};
G.lastChild.onclick=()=>{const k=v?'zx':'zy';if(m[k])delete m[k];else m[k]=1;legen();sichern()}}
// Ein verstecktes Fenster kommt wieder, wenn dort etwas Wichtiges erscheint
let a0=C.dataset.tab,t0=C.dataset.t,b0=C.dataset.b,m0=C.dataset.mo;
new MutationObserver(()=>{const{t,b,mo,tab}=C.dataset;if(tab!==a0&&a0)delete m.zy;a0=tab;if(t!==t0&&/^(mel|zei|wkz|sw|roh)$/.test(t)||!breit()&&(b!==b0||mo!==m0))delete m.zy;if(mo!==m0)delete m.zx;t0=t;b0=b;m0=mo;legen()}).observe(C,{attributes:true,attributeFilter:['data-tab','data-b','data-mo','data-t']});
new ResizeObserver(legen).observe(R);addEventListener('sprache',()=>setTimeout(legen));legen()})();

// 3D-Zeichner: Fenster mit der Maus, dem Finger oder den Pfeiltasten größer und kleiner ziehen
(()=>{const C=document.getElementById('cn'),R=document.getElementById('c-raum'),g=i=>document.getElementById(i);if(!C||!R)return;
const L=g('d-links'),B=g('c-bild'),U=g('c-unten'),KEY='zeichner-fenster',T=(d,k,e)=>{const l=document.documentElement.lang;return l==='ckb'?k:l==='en'?e:d};
let m={};try{const x=JSON.parse(localStorage[KEY]);if(x&&typeof x==='object')m=x}catch{}
const gut=(v,s)=>typeof v==='number'&&v>0&&v<1?v:s,breit=()=>innerWidth>=900,quer=()=>!breit()&&innerHeight<=520,rtl=()=>getComputedStyle(R).direction==='rtl',
kx=()=>C.dataset.g3==='1'?'x3':'x',STD={x:.57,x3:.3827,y:.535,h:.54},
V=document.createElement('div'),H=document.createElement('div');
V.className='z-gr z-v';H.className='z-gr z-h';
for(const[G,o]of[[V,'vertical'],[H,'horizontal']]){G.innerHTML=`<i role="separator" tabindex="0" aria-orientation="${o}"></i><button type="button"></button>`;R.append(G)}
const hk=()=>breit()?'y':'h',wert=k=>gut(m[k],STD[k]),
klemm=(k,v)=>{const r=R.getBoundingClientRect(),n=k[0]==='x'?r.width:r.height,a=Math.min(.45,(k[0]==='x'?330:130)/n);return Math.max(a,Math.min(1-a,v))},
sichern=()=>{try{localStorage[KEY]=JSON.stringify(m)}catch{}},
legen=()=>{const b=breit(),x=klemm(kx(),wert(kx())),y=klemm(hk(),wert(hk())),zx=b&&!!m.zx,zy=!!m.zy&&!quer();
C.classList.toggle('z-zx',zx);C.classList.toggle('z-zy',zy);
if(b)R.style.setProperty('grid-template',zy?`minmax(0,1fr) 0px/${zx?'0px minmax(0,1fr)':`minmax(0,${x}fr) minmax(0,${1-x}fr)`}`:`minmax(0,${y}fr) minmax(0,${1-y}fr)/${zx?'0px minmax(0,1fr)':`minmax(0,${x}fr) minmax(0,${1-x}fr)`}`,'important');else R.style.removeProperty('grid-template');
C.style.setProperty('--dh',zy?'calc(100% - 14px)':(y*100).toFixed(2)+'%');
const r=R.getBoundingClientRect(),c=B.getBoundingClientRect();
V.hidden=!b;H.hidden=quer()||!b&&C.dataset.b!=='drei';
if(b){const p=rtl()?c.right-r.left:c.left-r.left-12;V.style.left=Math.max(0,Math.min(r.width-12,p))+'px';H.style.left=c.left-r.left+'px';H.style.width=c.width+'px'}else{H.style.left='0';H.style.width='100%'}
H.style.top=Math.max(0,Math.min(r.height-14,c.bottom-r.top-(b?1:0)))+'px';
const s=(G,w,t,zu,pf)=>{const i=G.firstChild,k=G.lastChild;i.setAttribute('aria-label',t);i.title=T('Ziehen: Größe ändern. Doppelklick: wie am Anfang.','ڕایبکێشە: قەبارە بگۆڕە. دوو کرتە: وەک سەرەتا.','Drag to resize. Double-click to reset.');i.setAttribute('aria-valuenow',Math.round(w*100));k.textContent=pf;k.setAttribute('aria-expanded',!zu);k.setAttribute('aria-label',k.title=zu?T('Fenster zeigen','پەنجەرە پیشان بدە','Show window'):T('Fenster verstecken','پەنجەرە بشارەوە','Hide window'))};
s(V,zx?0:x,T('Breite von Zeichnung und 3D-Bild','پانی نەخشە و وێنەی 3D','Width of drawing and 3D view'),zx,zx!==rtl()?'▸':'◂');s(H,zy?1:y,T('Höhe vom 3D-Bild','بەرزی وێنەی 3D','Height of the 3D view'),zy,zy?'▴':'▾')};
let z=null;const setz=(k,v)=>{m[k]=klemm(k,v);delete m[k[0]==='x'?'zx':'zy'];legen()};
for(const G of[V,H]){const v=G===V,i=G.firstChild,key=()=>v?kx():hk();
i.onpointerdown=e=>{if(e.button)return;e.preventDefault();i.setPointerCapture(e.pointerId);const c=(v?V:H).getBoundingClientRect();z={id:e.pointerId,k:key(),o:v?e.clientX-c.left:e.clientY-c.top,p:v?e.clientX:e.clientY,w:0};i.focus({preventScroll:true})};
i.onpointermove=e=>{if(!z||z.id!==e.pointerId)return;const q=v?e.clientX:e.clientY;if(!z.w){if(Math.abs(q-z.p)<3)return;z.w=1;C.classList.add('z-zieh')}const r=R.getBoundingClientRect();const l=breit()?12:0;setz(z.k,v?(rtl()?r.right-(q-z.o)-12:q-z.o-r.left)/(r.width-l):(q-z.o-r.top+(l?1:0))/(r.height-l))};
i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>{if(!z)return;if(z.w)sichern();z=null;C.classList.remove('z-zieh')};
i.ondblclick=()=>{delete m[key()];delete m[v?'zx':'zy'];legen();sichern()};
i.onkeydown=e=>{let d=(v?{ArrowLeft:-1,ArrowRight:1}:{ArrowUp:-1,ArrowDown:1})[e.key];if(!d)return;e.preventDefault();e.stopPropagation();if(v&&rtl())d=-d;setz(key(),klemm(key(),wert(key()))+d*.03);sichern()};
G.lastChild.onclick=()=>{const k=v?'zx':'zy';if(m[k])delete m[k];else m[k]=1;legen();sichern()}}
// Werkzeuge über und Maße unter der Zeichnung mit einem Pfeil ein- und ausklappen
const W=g('d-wz'),E=g('d-ei'),O=document.createElement('button'),N=document.createElement('button');
O.className='z-kl z-klo';N.className='z-kl z-klu';O.type=N.type='button';g('d-zf').before(O);E.before(N);O.setAttribute('aria-controls','d-st d-sb d-wz');N.setAttribute('aria-controls','d-ei');
const klapp=()=>{const o=!!m.to,w=W.querySelector('[aria-pressed=true]'),foto=/^(foto|finde)$/.test(w?.dataset.w||''),u=!!m.un&&!foto;
C.classList.toggle('z-to',o);C.classList.toggle('z-un',u);N.hidden=!!m.un&&foto;
const t=(G,zu,pf,tx)=>{const h=`<b>${pf}</b><span></span>`;if(G.innerHTML.slice(0,10)!==h.slice(0,10))G.innerHTML=h;const p=G.lastChild;if(p.textContent!==tx)p.textContent=tx;G.setAttribute('aria-expanded',!zu);G.title=zu?T('Ausklappen','بیکەرەوە','Open'):T('Einklappen: mehr Platz für die Zeichnung','بیشارەوە: شوێنی زیاتر بۆ نەخشەکە','Fold in: more room for the drawing')};
t(O,o,o?'▾':'▴',T('Werkzeuge','ئامرازەکان','Tools')+(o&&w?': '+w.textContent.trim():''));t(N,u,u?'▴':'▾',T('Maße und Werte','پێوانە و نرخەکان','Sizes and values'))};
for(const[G,k]of[[O,'to'],[N,'un']])G.onclick=()=>{if(m[k])delete m[k];else m[k]=1;klapp();sichern()};
new MutationObserver(klapp).observe(W,{childList:true});addEventListener('sprache',()=>setTimeout(klapp));klapp();
// Löcher, Nuten und Aufgaben brauchen das untere Fenster: beim Antippen eines Reiters wieder zeigen
new MutationObserver(legen).observe(C,{attributes:true,attributeFilter:['data-b','data-g3']});new ResizeObserver(legen).observe(R);new ResizeObserver(()=>z||legen()).observe(B);addEventListener('sprache',()=>setTimeout(legen));legen()})();

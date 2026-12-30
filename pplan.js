// Schaltplan zeichnen: Schritte, Baukasten mit Übungen, Folgesteuerung
{const $=i=>document.getElementById(i),q=(s,r=document)=>[...r.querySelectorAll(s)];
// 1. Schritt für Schritt
const ZEIG=[[],['1A1'],['1V1','q0'],['1S1','1S3','q1S1','q1S3'],['1S2','q1S2'],['1V2'],['1V3']];let st=0,S;
const schritt=()=>{S=FL.plan($('sp'),{...FL.kette({z:'dw',s:'und',r:'auto',d:st===6?'aus':'-'}),fokus:st===6});const da=new Set(ZEIG.slice(0,st+1).flat()),neu=new Set(ZEIG[st]);q('[data-g]',$('sp')).forEach(g=>{g.style.display=da.has(g.dataset.g)?'':'none'});q('[data-n]',$('sp')).forEach(p=>{const L=S.def.L[+p.dataset.n];p.style.display=da.has(L[0].split('.')[0])&&da.has(L[1].split('.')[0])?'':'none'});
q('[data-mk]',$('sp')).forEach(e=>e.style.display=st<4?'none':'');if(!st)$('sp').insertAdjacentHTML('beforeend',FL.tx(300,270,'?',120));if(st===6)S.eins.luft=1;else S.eins.luft=0;
const N={1:[214,30,200,70],2:[196,188,176,136],3:[14,342,350,142],4:[384,342,196,142],5:[146,296,70,62],6:[266,100,110,68]}[st];if(N)$('sp').insertAdjacentHTML('afterbegin',`<rect x="${N[0]}" y="${N[1]}" width="${N[2]}" height="${N[3]}" rx="8" fill="#ffd3e6"/>`);
q('[data-st]').forEach(e=>e.hidden=+e.dataset.st!==st);$('sb').hidden=st!==6;$('sz').disabled=!st;$('sw').disabled=st===6};
$('sw').onclick=()=>{st=Math.min(6,st+1);schritt()};$('sz').onclick=()=>{st=Math.max(0,st-1);schritt()};q('[data-h]').forEach(b=>FL.halt(b,v=>S.eins[b.dataset.h]=v));FL.halt($('s13'),v=>S.eins['1S1']=S.eins['1S3']=v);schritt();
// 2. Baukasten
let c={z:'dw',s:'knopf',r:'los',d:'-'},auf=0,B,sp=FL.spur($('bw'),['1A1']);
const LOE=[{z:'ew',s:'knopf',r:'los',d:'-'},{z:'dw',s:'knopf',r:'taster',d:'-'},{z:'dw',s:'und',r:'auto',d:'-'},{z:'dw',s:'oder',r:'zeit',d:'-'},{z:'dw',s:'knopf',r:'auto',d:'aus'}];
const bau=()=>{B=FL.plan($('bp'),FL.kette(c,{auf:()=>.3,zu:()=>.3}));q('[data-b="1S3"]')[0].hidden=$('b13').hidden=c.s==='knopf';q('[data-b="1S2"]')[0].hidden=c.r!=='taster';q('[data-f]').forEach(s=>s.value=c[s.dataset.f])};
const erg=k=>q('[data-r]').forEach(e=>e.hidden=+e.dataset.r!==k);
q('select[data-f]').forEach(s=>s.onchange=()=>{c[s.dataset.f]=s.value;erg(0);bau()});q('[data-b]').forEach(b=>FL.halt(b,v=>B.eins[b.dataset.b]=v));FL.halt($('b13'),v=>B.eins['1S1']=B.eins['1S3']=v);
q('[data-a]').forEach(b=>b.onclick=()=>{auf=+b.dataset.a;q('[data-a]').forEach(x=>x.setAttribute('aria-pressed',x===b));q('.auf [data-t]').forEach(e=>e.hidden=+e.dataset.t!==auf);q('.ti').forEach(e=>e.hidden=true);erg(0)});
const falsch=(k,a)=>['z','s','r','d'].filter(f=>f==='d'&&a<4?false:k[f]!==LOE[a][f]);
$('pr').onclick=()=>{const F=falsch(c,auf);if(!F.length){erg(1);q('[data-a]')[auf].querySelector('.ok').textContent='✓ '}else{erg(2);$('wo').innerHTML=F.slice(0,1).map(f=>[...q(`select[data-f="${f}"]`)[0].parentNode.childNodes].filter(n=>n.nodeName!=='SELECT').map(n=>n.outerHTML||'').join('')).join('')}};
$('hi').onclick=()=>q('.ti').forEach(e=>e.hidden=!e.hidden);$('lo').onclick=()=>{c={...LOE[auf]};bau();erg(0)};
const spr=()=>q('option[data-de]').forEach(o=>o.textContent=o.dataset[document.documentElement.lang]);addEventListener('sprache',spr);spr();bau();
// 3. Folgesteuerung
const folge=m=>{const r=(id,x,y,w)=>({id,t:'v32',x,y,l:'rolle',r:'feder',wenn:w,nx:-34,ny:74}),leer=m===2;
const a1=b=>leer?b['1A1'].v>0&&b['1A1'].pos>.86&&b['1A1'].pos<.985:b['1A1'].pos>.985,b0=b=>leer?b['2A1'].v<0&&b['2A1'].pos<.14&&b['2A1'].pos>.015:b['2A1'].pos<.015;
const K=[{id:'1A1',t:'zyl',x:120,y:54,name:'1A1 (A)',mark:m===0?[[0,'1S3'],[1,'1S2']]:[[1,'1S2']]},{id:'2A1',t:'zyl',x:590,y:54,name:'2A1 (B)',mark:[[0,'2S1'],[1,'2S2']]},{id:'1V1',t:'v52',x:176,y:170,l:'pilot',r:'pilot',nx:-34,ny:74},{id:'2V1',t:'v52',x:646,y:170,l:'pilot',r:'pilot',nx:-34,ny:74},{id:'q1',t:'q',x:200,y:248},{id:'q2',t:'q',x:670,y:248},
{id:'1S1',t:'v32',x:86,y:320,l:'knopf',r:'feder',nx:-34,ny:74}],L=[['1V1.1','q1.1'],['2V1.1','q2.1'],['1V1.4','1A1.a',['y140']],['1V1.2','1A1.b',['y140']],['2V1.4','2A1.a',['y140']],['2V1.2','2A1.b',['y140']],['1S1.2','1V1.L']];
const Q=(v,x,y)=>{K.push({id:'q'+v,t:'q',x,y});L.push([v+'.1','q'+v+'.1'])},sen=(id,x,w,z)=>{K.push(r(id,x,320,w));Q(id,x+12,398);L.push([id+'.2',z])};
if(m===0){K.push(r('2S1',86,470,b0));L.push(['1S1.1','2S1.2']);Q('2S1',98,548);sen('2S2',330,b=>b['2A1'].pos>.985,'1V1.R');sen('1S2',556,a1,'2V1.L');sen('1S3',800,b=>b['1A1'].pos<.015,'2V1.R')}
else{Q('1S1',98,398);sen('2S1',330,b0,'1V1.R');sen('1S2',556,a1,'2V1.L');sen('2S2',800,b=>b['2A1'].pos>.985,'2V1.R')}
return FL.plan($('fp'),{w:920,h:m===0?580:430,K,L,ein:{}})};
let F=folge(0),fm=0,pu=0,FS=FL.spur($('fw'),['A','B'],10);const neu=m=>{fm=m;F=folge(m);pu=0;$('ko').hidden=true;q('[data-fo]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.fo===m));q('[data-ft]').forEach(e=>e.hidden=+e.dataset.ft!==m)};
q('[data-fo]').forEach(b=>b.onclick=()=>neu(+b.dataset.fo));$('fr').onclick=()=>neu(fm);$('fs').onclick=()=>pu=.6;
let KO=0;
FL.lauf(d=>{S.schritt(d);S.malen(d);B.schritt(d);B.malen(d);sp.neu(d,[B.K['1A1'].pos]);pu=Math.max(0,pu-d);F.eins['1S1']=pu>0;F.schritt(d);F.malen(d);if(F.K['1V1'].konf||F.K['2V1'].konf)KO=2.500;else KO=Math.max(0,KO-d);if($('ko').hidden!==!KO)$('ko').hidden=!KO;FS.neu(d,[F.K['1A1'].pos,F.K['2A1'].pos])});
window.planTest=()=>({folge:[0,1,2].map(m=>{const P=folge(m);let z='',v=[0,0];for(let t=0;t<14;t+=.02){P.eins['1S1']=t>.2&&t<.7;P.schritt(.02);const n=[P.K['1A1'],P.K['2A1']].map(k=>k.pos>.99?1:k.pos<.01?0:null);n.forEach((x,i)=>{if(x!==null&&x!==v[i]){v[i]=x;z+='AB'[i]+(x?'+':'-')}})}return z||'nichts'}).concat(neu(0)||''),ueb:LOE.map((l,i)=>falsch(l,i).length===0&&LOE.filter((x,k)=>k!==i&&falsch(x,i).length===0).length===0)})}

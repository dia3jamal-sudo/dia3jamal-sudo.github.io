// Bohrstation: Anlage und SPS-Programm getrennt, damit Fehler echt wirken
{const $=i=>document.getElementById(i),q=s=>[...document.querySelectorAll(s)],DK='#2b1457',ON='#19d26b',OFF='#8d8a83';
let E=[0,1,0,1,0,0,0,1],A=[0,0,0,0,0,0],sch=0,alt=0,zeit=0,betrieb=false,stoer=false,vorA=[],vorS=0,not=false,stk=0; // SPS
let T=[-50],bo=[0],k=0,z=0,w=0,br=0,fehler='',spiel=false; // Anlage: Teile, Bohrtiefe, Spanner, Bohrer
$('anl').innerHTML=`<path d="M210 26H350V46H210zM222 46V244M338 46V244" fill="#a9afc0" stroke="${DK}" stroke-width="5"/><rect x="12" y="246" width="536" height="26" rx="13" fill="#3d3e42"/><g id="ro">${Array.from({length:9},(_,i)=>`<g transform="translate(${28+i*63} 259)"><circle r="9" fill="#c9ccd3"/><path d="M0 -8V8" stroke="${DK}" stroke-width="3"/></g>`).join('')}</g><path d="M60 272V330M500 272V330" stroke="${DK}" stroke-width="8"/><g id="tl"></g>
<path d="M280 180V250" stroke="none"/><g id="bs"><path d="M306 200V300" stroke="#e8112d" stroke-width="3" stroke-dasharray="7 5" id="ls"/><rect x="295" y="288" width="22" height="26" rx="3" fill="#ffc928" stroke="${DK}" stroke-width="3"/><text x="326" y="310" style="fill:#17181a;font-size:18px">B1</text></g>
<g id="sp"><path d="M240 0h16v52h-16zM304 0h16v52h-16z" fill="#7a55d6" stroke="${DK}" stroke-width="3"/><path d="M234 46h28v10h-28zM298 46h28v10h-28z" fill="${DK}"/></g><path d="M232 100h32v52h-32zM296 100h32v52h-32z" fill="#c9ccd3" stroke="${DK}" stroke-width="3"/>
<g id="bh"><rect x="256" y="0" width="48" height="50" rx="5" fill="#50307f" stroke="${DK}" stroke-width="4"/><path d="M272 50h16v16h-16z" fill="#8a90a3" stroke="${DK}" stroke-width="3"/><path d="M274 66h12v44l-6 8-6-8z" fill="#dfe3ea" stroke="${DK}" stroke-width="2.500"/><g id="bz"></g></g>
<g id="sn" fill="none" stroke="#6d7286" stroke-width="4" stroke-linecap="round" stroke-dasharray=".1 9"></g>
<g transform="translate(404 44)"><rect width="120" height="92" rx="8" fill="#17181a"/><circle id="p1" cx="26" cy="28" r="11" fill="#3d3e42"/><circle id="p2" cx="26" cy="64" r="11" fill="#3d3e42"/><text x="50" y="35" style="fill:#fff;font-size:19px">P1</text><text x="50" y="71" style="fill:#fff;font-size:19px">P2</text><text id="zl" x="98" y="54" text-anchor="middle" style="fill:#5ff09f;font-size:28px">0</text></g><g id="nk" transform="translate(110 70)"><rect x="-34" y="-34" width="68" height="68" rx="7" fill="#ffc928" stroke="${DK}" stroke-width="4"/><circle id="nr" r="22" fill="#c4141f" stroke="${DK}" stroke-width="4"/></g><text x="410" y="164" style="fill:#17181a;font-size:18px">M2</text><text x="18" y="298" style="fill:#17181a;font-size:18px">M1</text><text x="190" y="132" style="fill:#17181a;font-size:18px">Y1</text>`;
const t0=q('#anl text').find(e=>e.textContent==='M2');t0.setAttribute('x',356);t0.setAttribute('y',84);
const sps=d=>{ // ein Zyklus, wie im ST-Programm
 zeit=sch>0&&sch===alt?zeit+d:0;alt=sch;if((!E[3]||zeit>6)&&!stoer){stoer=true;vorA=A;vorS=sch}
 if(stoer){sch=0;betrieb=false;if(E[2]&&E[3]){stoer=false;zeit=0}}
 if(!E[1])betrieb=false;
 if(!stoer)switch(sch){case 0:if(E[0]&&E[1]&&E[7]){betrieb=true;sch=1}break;case 1:if(E[4])sch=2;break;case 2:if(E[5])sch=3;break;case 3:if(E[6])sch=4;break;case 4:if(E[7])sch=5;break;case 5:if(!E[5])sch=6;break;case 6:if(!E[4]){stk++;sch=betrieb?1:0}}
 A=[sch===1||sch===6,(sch>=2&&sch<=4)||!E[7],sch===3,sch===3||sch===4,betrieb||sch>0,stoer].map(Number)};
const zu=(v,s,d)=>Math.max(0,Math.min(1,v+(s?d:-d)));
const anlage=d=>{if(A[0]&&fehler!=='m1'){T=T.map(x=>x+d*110);br+=d*110}while(T.length&&T[0]>610){T.shift();bo.shift()}if(!T.length||T[T.length-1]>(fehler==='b1'?230:330)){T.push(-50);bo.push(0)}
 k=zu(k,A[1]&&fehler!=='y1',d*1.300);z=zu(z,A[2],d*(A[2]?.62:1.100));if(A[3])w+=d;const u=T.findIndex(x=>Math.abs(x-280)<6);if(u>=0&&z>.42&&A[3])bo[u]=Math.max(bo[u],(z-.42)/.58);
 const da=T.some(x=>x-34<306&&x+34>306);E[4]=+(da&&fehler!=='b1');E[5]=+(k>.98);E[6]=+(z>.98&&fehler!=='b3');E[7]=+(z<.02);return da};
let da=false;const rund=d=>{sps(d);da=anlage(d)};
const mal=()=>{$('tl').innerHTML=T.map((x,i)=>`<g transform="translate(${x.toFixed(1)} 198)"><rect x="-34" width="68" height="48" rx="2" fill="#c26a2e" stroke="${DK}" stroke-width="4"/>${bo[i]>0?`<rect x="-6" y="0" width="12" height="${(bo[i]*46).toFixed(1)}" fill="#fffdf7" stroke="${DK}" stroke-width="2"/>`:''}</g>`).join('');q('#ro>g').forEach(g=>g.lastChild.setAttribute('transform',`rotate(${br*6%360})`));$('sp').setAttribute('transform',`translate(0 ${118+k*24})`);$('bh').setAttribute('transform',`translate(0 ${46+z*80})`);$('ls').setAttribute('d',`M306 ${da?250:176}V288`);let s='';for(let i=0;i<4;i++){const y=70+((i*12+w*60)%46);s+=`<path d="M275 ${y+4}L285 ${y-3}" stroke="#6d7286" stroke-width="2.500"/>`}$('bz').innerHTML=s;$('sn').innerHTML=A[3]&&z>.45&&T.some(x=>Math.abs(x-280)<6)?`<path d="M268 196Q250 178 236 194M292 196Q310 178 324 194" stroke-dashoffset="${(-w*60%9).toFixed(1)}"/>`:'';
 $('p1').setAttribute('fill',A[4]?ON:'#3d3e42');$('p2').setAttribute('fill',A[5]?'#f0323c':'#3d3e42');$('zl').textContent=stk;$('nr').setAttribute('r',not?18:22);q('[data-l]').forEach(e=>{const[a,n]=e.dataset.l;e.classList.toggle('on',!!(a==='E'?E:A)[+n]);e.classList.toggle('war',a==='A'&&spiel&&stoer&&!!vorA[+n])});q('#sk li').forEach((e,i)=>e.classList.toggle('an',i===sch&&!stoer));lage(not?'n':stoer?(spiel||zuletzt==='f'?'f':'q'):''+sch)};
let zuletzt='0',war=false;const lage=g=>q('[data-g]').forEach(e=>e.hidden=e.dataset.g!==g);
const puls=i=>()=>{E[i]=i===1?0:1;setTimeout(()=>{E[i]=i===1?1:0},250)};$('s1').onclick=puls(0);$('s2').onclick=puls(1);$('s3').onclick=puls(2);
$('nh').onclick=()=>{not=!not;E[3]=+!not;$('nh').setAttribute('aria-pressed',not);if(not)zuletzt='q'};
const hin=g=>q('[data-h]').forEach(e=>e.hidden=e.dataset.h!==g);let letzt='';
const zurueck=()=>{T=[-50];bo=[0];k=z=0;sch=alt=0;zeit=0;stoer=false;betrieb=false;not=false;E=[0,1,0,1,0,0,0,1];$('nh').setAttribute('aria-pressed',false)};
$('fb').onclick=()=>{const F=['m1','b1','y1','b3'].filter(f=>f!==letzt);fehler=letzt=F[Math.floor(Math.random()*F.length)];q('[data-f]').forEach(b=>b.className='tog');los()};
const los=()=>{zurueck();spiel=true;$('fw').hidden=true;hin('w');puls(0)();platz(true)};$('fn').onclick=()=>{if(spiel)los()};
q('[data-f]').forEach(b=>b.onclick=()=>{if(!spiel)return;if(b.dataset.f===fehler){b.className='tog gr';hin(fehler);fehler='';spiel=false;zurueck()}else{b.className='tog ro';hin('x')}});
// Im Fehlerspiel stehen Bild und Lämpchen direkt bei der Frage
const rig=$('anl').parentNode,io=document.querySelector('#signale .io'),pl=[rig.parentNode,io.nextSibling,io.parentNode];
const platz=v=>{if(v){$('anl2').append(rig,io)}else{pl[0].append(rig);pl[2].insertBefore(io,pl[1])}};
for(const b of['s1','s2','s3','nh'])$(b).addEventListener('click',()=>{if($('anl2').contains(rig)&&!spiel)platz(false)});
window.bohrTest=(f,sek,vor)=>{zurueck();stk=0;fehler=f;E[0]=1;const V=[];let a=-1;for(let i=0;i<sek*50;i++){rund(.02);if(i===5)E[0]=0;if(vor)vor(i/50,E);if(sch!==a){a=sch;V.push(sch)}}const r=[V.join(''),stk,stoer,[...E].join(''),A.join('')];fehler='';zurueck();return r};
let last=0;const tick=t=>{const d=Math.min(t-last,60)/1000;last=t;rund(d);if(stoer&&!not&&!war&&E[3])zuletzt=zuletzt==='q'?'q':'f';if(!stoer)zuletzt=not?'q':'0';war=stoer;if(spiel&&stoer&&$('fw').hidden){$('fw').hidden=false;hin('');$('fs').textContent=vorS}mal();requestAnimationFrame(tick)};requestAnimationFrame(tick)}

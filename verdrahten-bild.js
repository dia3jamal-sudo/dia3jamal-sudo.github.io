// Verdrahtungslabor: Zeichnungen (Platte, Schaltpläne, Anlagen)
const VB=(()=>{const{LEI,PEK,ge,kn,pin,ort}=VK;
const P={},B=1680,H=1340,TD=[636,696],MD=[884,944],BD=[1232,1292],LX=[62,112],RX=[1290,1346];
const set=(n,x,y,s)=>P[n]={x,y,s};
const KP=17,KX={XD0:[132,740],XD1:[402,740],XD2:[112,350],XD3:[742,350]};
for(const g in LEI)for(let i=1;i<=LEI[g];i++){const[x,y]=KX[g],q=x+(i-1)*KP+KP/2;set(`${g}:${i}/o`,q,y+13,'o');set(`${g}:${i}/u`,q,y+91,'u');set(`${g}:${i}/m`,q,y+39,'m')}
const reihe=(g,x,d,y,s,l)=>l.forEach((n,i)=>n!==''&&set(g+':'+n,x+i*d,y,s));
reihe('FC1',148,36,992,'o',[1,3,5]);reihe('FC1',148,36,1184,'u',[2,4,6]);
for(const[g,x]of[['FC2',300],['FC3',338]]){reihe(g,x,17,992,'o',['N1',1]);reihe(g,x,17,1184,'u',['N2',2])}
reihe('FC4',392,24,992,'o',[1,3,5]);reihe('FC4',388,22,1148,'u',[95,96,97,98]);reihe('FC4',392,24,1186,'u',[2,4,6]);
for(const[g,x]of[['QA1',486],['QA2',594]]){reihe(g,x,20,990,'o',[1,3,5,13,'A1']);reihe(g,x,20,1186,'u',[2,4,6,14,'A2'])}
for(const[g,x]of[['KF1',702],['KF2',810]]){reihe(g,x,20,990,'o',[13,21,31,43,'A1']);reihe(g,x,20,1186,'u',[14,22,32,44,'A2'])}
for(const[g,x]of[['QA1',490],['QA2',598],['KF1',706],['KF2',814]]){reihe(g,x,24,1028,'o',[53,61,71,83]);reihe(g,x,24,1148,'u',[54,62,72,84])}
set('KF3:15',936,984,'o');reihe('KF3',920,18,1008,'o',['A1','B1']);set('KF3:A2',938,1164,'u');reihe('KF3',920,18,1188,'u',[16,18]);
for(const[g,x]of[['KF4',972],['KF5',1070],['KF6',1168]]){reihe(g,x,22,988,'o',[44,34,24,14]);reihe(g,x+8,22,1014,'o',[42,32,22,12]);set(g+':A2',x+2,1160,'u');set(g+':A1',x+70,1160,'u');reihe(g,x+9,22,1186,'u',[41,31,21,11])}
set('XE:PE',1262,760,'u');
['U','V','W'].forEach((p,i)=>set(`MA1:${p}1`,118+i*50,158,'f'));[['W2',0],['U2',1],['V2',2]].forEach(([n,i])=>set('MA1:'+n,118+i*50,104,'f'));set('MA1:PE',238,212,'f');
for(const[g,x,y]of[['BG4',312,372],['BG5',492,232]]){set(g+':13',x,y,'f');set(g+':14',x,y+42,'f');set(g+':21',x+30,y,'f');set(g+':22',x+30,y+42,'f');set(g+':PE',x+58,y+70,'f')}
set('BG1:BN',626,330,'f');set('BG1:BU',652,330,'f');
set('BG2:BN',1216,178,'f');set('BG2:BU',1240,178,'f');set('BG3:BN',1436,178,'f');set('BG3:BU',1460,178,'f');
set('ZY:B',1206,62,'f');set('ZY:A',1496,62,'f');set('DR:1',1290,232,'f');set('DR:2',1380,232,'f');
set('V1:2',1290,306,'f');set('V1:4',1386,306,'f');set('V1:1',1338,420,'f');reihe('MB1',1128,24,414,'f',['XG1','XG2','PE']);reihe('MB2',1494,24,414,'f',['XG1','XG2','PE']);set('AZ:2',1606,520,'f');
const SY=i=>792+i*118;for(const i of[0,1,2,3]){const y=SY(i);set(`SF${i}:13`,1506,y,'f');set(`SF${i}:14`,1506,y+44,'f');set(`SF${i}:21`,1536,y,'f');set(`SF${i}:22`,1536,y+44,'f');set(`PF${i}:x1`,1566,y,'f');set(`PF${i}:x2`,1566,y+44,'f')}set('U2:PE',1572,752,'f');
// ---------- Kabel von den Verschraubungen zu den Geräten
const ziel=p=>/^MA1/.test(p)?'MA1':/^(XD2|BG1)/.test(p)?'XD2':/^BG4/.test(p)?'BG4':/^BG5/.test(p)?'BG5':ort(p)==='S'?'S':'XD3',ZP={MA1:[214,262],XD2:[146,540],BG4:[344,500],BG5:[524,360],XD3:[800,540],S:[1510,700]};
// teil: Übung mit mehr Kabeln an XD3 (WD5a, WD5b …), sonst genau wie im Prüfungsplan
let kab={};const kabel=(p,teil)=>{kab={};const l=VK.alle(p).filter(v=>v.c).map(v=>({...v,von:v.c}));if(teil){const xn=v=>+((/^XD3:(\d+)/.exec(v.a)||/^XD3:(\d+)/.exec(v.b)||[])[1]||0),b4=l.some(v=>xn(v)===4);for(const v of l){const x=xn(v);if(x>=9)v.c+=x===9||x===11?'a':'b';else if(x&&b4)v.c+=x<4?'a':'b'}}const o=['MA1','XD2','BG4','BG5','XD3','S'];const erst=c=>Math.min(...l.filter(v=>v.c===c).map(v=>P[/^XD3/.test(v.a)?v.a:v.b].x)),vt=c=>l.find(v=>v.c===c).von;const n=[...new Set(l.map(v=>v.c))].map(c=>({c,z:ziel(ort(l.find(v=>v.c===c).a)==='U'?l.find(v=>v.c===c).b:l.find(v=>v.c===c).a)})).sort((a,b)=>o.indexOf(a.z)-o.indexOf(b.z)||(a.z==='XD3'?erst(a.c)-erst(b.c):a.c<b.c?-1:1));
n.forEach((k,i)=>{const[fx,fy]=ZP[k.z],gx=k.z==='S'?1090:i===7?1014:170+i*128;const pl=k.z==='XD3'?teil?(/b$/.test(k.c)?1:0)+(erst(k.c)<860?0:2):erst(k.c)<840?0:2:0;kab[k.c]={...k,n:k.c,c:vt(k.c),gx,fx:fx+pl*52,fy,pl,ad:l.filter(v=>v.c===k.c).map(v=>[kn(v.a),kn(v.b)].sort().join())}});return kab},
kabelvon=(w,L)=>{const f=ort(w.a)==='U'?w.b:w.a,t=L.find(v=>v.c&&(kn(v.a)===kn(f)||kn(v.b)===kn(f)))||Object.values(kab).find(k=>k.z===ziel(f));if(!t)return;const c=t.von||t.c,kk=Object.values(kab).filter(k=>k.c===c);return kk.find(k=>k.ad.some(d=>d.split(',').includes(kn(f))))||kk[0]};
// ---------- Weg einer Leitung durch die Kanäle
const rund=q=>{let d=`M${q[0][0]} ${q[0][1]}`;for(let i=1;i<q.length-1;i++){const[a,b]=q[i],[c,e]=q[i-1],[g,h]=q[i+1],l=Math.hypot(a-c,b-e),m=Math.hypot(g-a,h-b),r=Math.min(7,l/2,m/2);if(!l||!m)continue;d+=`L${a-(a-c)/l*r} ${b-(b-e)/l*r}Q${a} ${b} ${a+(g-a)/m*r} ${b+(h-b)/m*r}`}const z=q[q.length-1];return d+`L${z[0]} ${z[1]}`};
const rang=(k,w)=>{const r=k.ad.indexOf([kn(w.a),kn(w.b)].sort().join());return r<0?null:(r-(k.ad.length-1)/2)*2.6};
const weg=(w,i,L)=>{const a=P[w.a],b=P[w.b],n=(i*7)%17*3+4;if(!a||!b)return'';
if(w.t==='bu'){const y=a.y;return`M${a.x} ${y}H${b.x}`}
const ua=ort(w.a)==='U',ub=ort(w.b)==='U',K=p=>{const q=P[p];if(p==='XE:PE')return'M';return q.y<850?q.s==='o'?'T':'M':q.s==='o'?'M':'B'},Y={T:TD[0],M:MD[0],B:BD[0]};
const durch=(p,zx,zd)=>{const q=P[p],d=K(p),y=Y[d]+n,l=[[q.x,q.y],[q.x,y]];if(d!==zd){const y2=Y[zd]+n,mb=(d==='M'&&zd==='B')||(d==='B'&&zd==='M'),x=mb&&(q.x+zx)/2<700?LX[0]+n*.8:RX[0]+n*.8;l.push([x,y],[x,y2])}return l};
if(ua&&ub){const d=K(w.b),l=durch(w.a,b.x,d);l.push([b.x,Y[d]+n],[b.x,b.y]);return rund(l)}
if(ua!==ub){const u=ua?w.a:w.b,f=ua?w.b:w.a,k=kabelvon(w,L);if(!k)return`M${a.x} ${a.y}L${b.x} ${b.y}`;const l=durch(u,k.gx,'T'),o=rang(k,w)??(i%7-3)*1.6,q=P[f];l.push([k.gx+o,TD[0]+n],[k.gx+o,606]);let z;
if(k.z==='S'){const x=1474+i%8*2.6;z=[[k.fx+o,k.fy],[k.fx+o,k.fy+22+i%6*2],[x,k.fy+22+i%6*2],[x,q.y+22],[q.x,q.y+22],[q.x,q.y]];if(f==='U2:PE')z=[[k.fx+o,k.fy],[k.fx+o,k.fy+34],[q.x,k.fy+34],[q.x,q.y]]}
else{const y=k.z==='MA1'?226:k.z==='XD2'?470+i%4*6:k.z==='XD3'?462+i%9*5:k.fy-14-i%4*3;z=[[k.fx+o,k.fy],[k.fx+o,y],[q.x,y],[q.x,q.y]];if(/^BG[45]:[12]3$|^BG[45]:21$/.test(f)){const x=q.x-13;z=[[k.fx+o,k.fy],[k.fx+o,y],[x,y],[x,q.y+12],[q.x,q.y]]}}
return rund(l)+rund(z)}
const dx=Math.abs(a.x-b.x),dy=Math.abs(a.y-b.y);if(w.t==='luft'){const s=p=>/V1:[24]|ZY:/.test(p)?-46:/V1:1|AZ/.test(p)?46:0,h=p=>p==='DR:1'?-50:p==='DR:2'?50:0;return`M${a.x} ${a.y}C${a.x+h(w.a)} ${a.y+s(w.a)} ${b.x+h(w.b)} ${b.y+s(w.b)} ${b.x} ${b.y}`}
if(ort(w.a)==='S')return`M${a.x} ${a.y}C${a.x+20} ${a.y+26} ${b.x+20} ${b.y-26} ${b.x} ${b.y}`;
const s=p=>/^(XD[23]).*\/o$/.test(p)?-60-i%5*7:/^(XD[23]).*\/u$/.test(p)?50:/BG[123]|MB/.test(p)?50+i%4*8:40;return`M${a.x} ${a.y}C${a.x} ${a.y+s(w.a)} ${b.x} ${b.y+s(w.b)} ${b.x} ${b.y}`};
const mantel=(k,o=0)=>{if(k.z==='S')return`M${k.gx+o} 606V${592+o}Q${k.gx+o} ${578+o} ${k.gx+14} ${578+o}H1494Q${1510-o} ${578+o} ${1510-o} 594V706`;const d=k.fx>k.gx+30?o:k.fx<k.gx-30?-o:0;return`M${k.gx+o} 606C${k.gx+o} ${556+d} ${k.fx+o} ${k.fy+56+d} ${k.fx+o} ${k.fy-4}`};
// ---------- feste Platte
let R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,T=(x,y,t,c='vt',e='')=>`<text x="${x}" y="${y}" class="${c}" ${e}>${t}</text>`,C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,sl=(x,y,t,w)=>{w=w||t.length*8+10;if(oben)return oben.push(sl0(x,y,t,w)),'';return sl0(x,y,t,w)},oben=null,sl0=(x,y,t,w)=>{return R(x-w/2,y-9,w,18,'#fff',1,'stroke="#c9c9c9"')+T(x,y+5,t,'vt vl')};
const schlitz=(x,y,w,h,v)=>{let s=R(x,y,w,h,'#8f8d88',2);if(v)for(let i=y+6;i<y+h-6;i+=9)s+=R(x-5,i,6,4,'#8f8d88')+R(x+w-1,i,6,4,'#8f8d88');else for(let i=x+6;i<x+w-6;i+=9)s+=R(i,y-5,4,6,'#8f8d88')+R(i,y+h-1,4,6,'#8f8d88');return s+R(x+4,y+4,w-8,h-8,'#5d5b57',2)},
schr=(x,y)=>C(x,y,7,'#b9bdc2','stroke="#6e747b"')+`<path d="M${x-4} ${y}h8M${x} ${y-4}v8" stroke="#5b6168" stroke-width="1.600"/>`,
vers=(x,y,d=1,c='#d9dadb')=>R(x-15,y-9*d-(d<0?0:9),30,18,c,4,'stroke="#9a9c9e"')+R(x-12,y-(d>0?-2:20),24,18,c,6,'stroke="#9a9c9e"'),
klemme=g=>{const[x,y]=KX[g],n=LEI[g];let s=R(x-44,y+34,n*KP+88,36,'#c3c8cd',1,'stroke="#8b9299"')+R(x-10,y-4,10,116,'#9b9c9d',2)+R(x+n*KP,y-4,10,116,'#9b9c9d',2);for(let i=1;i<=n;i++){const q=x+(i-1)*KP,pe=PEK[g].includes(i);s+=R(q,y,KP,106,pe?'#2e9a4b':'#cfc7bb',0,'stroke="#9a9287" stroke-width=".8"')+(pe?R(q+3,y+4,KP-6,24,'#d8df3a')+R(q+3,y+74,KP-6,26,'#d8df3a'):'')+R(q+4,y+26,KP-8,7,'#4a463f')+R(q+4,y+70,KP-8,7,'#4a463f')+R(q+1,y+48,KP-2,14,'#fff',0,'stroke="#aaa" stroke-width=".5"')+T(q+KP/2,y+59,i,'vt vn')}return s},
loch=(p,f='#17191b')=>{const q=P[p];return C(q.x,q.y,p.startsWith('XD')?5.6:6.400,f,'stroke="#000" stroke-opacity=".35"')},
pl=(p,dy,c='vt vp',dx=0)=>(oben.push(T(P[p].x+dx,P[p].y+dy,pin(p),c+' vho2')),'');
function platte(t){let s='';oben=[];
// Feldplatte und Grundplatte
s+=R(24,18,1632,512,'url(#vAlu)',4,'stroke="#8d9399" stroke-width="2"')+R(24,566,1632,756,'url(#vAlu)',4,'stroke="#8d9399" stroke-width="2"');for(const[x,y]of[[40,34],[1640,34],[40,514],[1640,514],[40,582],[1640,582],[40,1306],[1640,1306]])s+=schr(x,y);
s+=R(112,596,1042,22,'#55595d',2);for(let i=0;i<8;i++)s+=vers(170+i*(i<7?128:0)+(i===7?920:0),600,1,'#e4e5e6');
s+=schlitz(112,TD[0]-4,1236,64)+schlitz(62,MD[0]-4,1284,64)+schlitz(62,BD[0]-4,1284,64)+schlitz(RX[0],TD[0]+58,56,BD[0]-TD[0]-58,1)+schlitz(LX[0],MD[0]+58,52,BD[0]-MD[0]-58,1);
s+=klemme('XD0')+klemme('XD1')+sl(104,790,'-XD0',50)+sl(372,790,'-XD1',50)+R(124,1070,1160,36,'#c3c8cd',1,'stroke="#8b9299"');
// Sicherungen
s+=R(130,970,108,232,'#f1f1ee',4,'stroke="#b9b9b2"');for(let i=0;i<3;i++)s+=R(133+i*36,1016,32,142,'#fafaf8',3,'stroke="#cfcfc8"');s+=R(146,1024,76,18,'#fff',1,'stroke="#c9c9c9"')+T(184,1038,'-FC1','vt vl')+T(184,1174,'C16','vt vp');
for(const[g,x]of[['FC2',290],['FC3',328]])s+=R(x,970,36,232,'#f1f1ee',3,'stroke="#b9b9b2"')+R(x+2,1016,32,142,'#fafaf8',3,'stroke="#cfcfc8"')+sl(x+18,1034,'-'+g,34)+T(x+18,1170,'C10/1N','vt vk');
// Motorschutz
s+=R(372,968,98,236,'#3d4a52',3,'stroke="#20292e"')+R(376,1016,90,116,'#4a5962',3)+sl(440,1028,'-FC4',46)+T(392,1098,'STOP','vt vw vk')+T(420,1098,'RESET','vt vw vk')+T(450,1118,'4,5-6,3','vt vw vk');
// Schütze
for(const[g,x]of[['QA1',474],['QA2',582],['KF1',690],['KF2',798]])s+=R(x,968,106,236,'#47555e',3,'stroke="#232c31"')+R(x+4,1014,98,148,'#55656f',3,'stroke="#2b353b"')+sl(x+38,1088,'-'+g,54)+R(x+74,1080,22,16,'#222a2f',2);
// Zeitrelais und Relais
s+=R(908,968,48,236,'#a8c62e',3,'stroke="#7d951f"')+R(911,1024,42,126,'#1d1f20',2)+sl(932,1092,'-KF3',42);
for(const[g,x]of[['KF4',960],['KF5',1058],['KF6',1156]])s+=R(x,970,94,232,'#2b2826',2,'stroke="#111"')+R(x+8,1030,78,114,'#3b2c2a',3,'stroke="#111"')+R(x+30,1032,34,26,'#f0782a',3)+sl(x+47,1082,'-'+g,58)+T(x+47,1116,'24 V AC','vt vw vk');
s+=T(1262,742,'XE','vt')+C(1262,760,11,'#c9ccd0','stroke="#6e747b"');
// Tasterbox
s+=R(1408,716,196,540,'#dfe0e1',12,'stroke="#8f9194" stroke-width="2"')+R(1462,734,132,504,'#33363a',6)+vers(1510,700,1,'#26282b')+T(1446,738,'+U2','vt');
for(const i of[0,1,2,3]){const y=SY(i);s+=T(1436,y+58,'SF'+i,'vt')+T(1436,y+72,'PF'+i,'vt')+R(1492,y-16,58,76,i?'#4b5055':'#5a3a3a',4)+R(1554,y-16,24,76,'#6a6f58',4)+T(1521,y+26,i?'SF'+i:'SF0','vt vw')+T(1566,y+26,'PF'+i,'vt vw vk')}
// Feld: Motor
s+=R(78,46,196,196,'#c9ccce',8,'stroke="#8e9295" stroke-width="2"')+R(90,58,172,172,'#a9adb0',5)+R(98,86,142,92,'#d7cfc4',3,'stroke="#8f877c"')+vers(214,256,1,'#d9dadb')+sl(140,262,'-MA1',60);
s+=R(286,40,118,98,'#8fc0e6',3,'stroke="#5f93bd"')+[['3~ Motor',58],[VK.MOT.u,74],[VK.MOT.i,90],[VK.MOT.p+' · cosφ '+VK.MOT.cos,106],[VK.MOT.n+'/min · 50 Hz',122]].map(([x,y])=>T(345,y,x,'vt vp')).join('');
s+=klemme('XD2')+sl(146,330,'-XD2',60)+R(96,500,100,22,'#55595d',2)+vers(146,534,1,'#77797c')+klemme('XD3')+sl(902,330,'-XD3',60)+R(776,500,260,22,'#55595d',2);for(let i=0;i<5;i++)s+=vers(800+i*52,534,1,'#77797c');
// Endschalter: Deckel offen
s+=R(430,70,14,430,'#a9a49c',2,'stroke="#77736c"')+R(414,50,46,42,'#9b9ea1',3)+R(414,470,46,40,'#9b9ea1',3)+`<path d="M424 250l8-22h10l8 22v34l-8 22h-10l-8-22z" fill="#a9762d" stroke="#6b4a18"/>`;
for(const[g,x,y]of[['BG4',290,330],['BG5',470,190]])s+=R(x,y+22,106,140,'#d0cbb9',5,'stroke="#8e8a7a" stroke-width="2"')+R(x+8,y+30,90,124,'#4d4b45',4)+T(x+34,y+68,'13-14','vt vw vk')+T(x+68,y+68,'21-22','vt vw vk')+vers(x+54,y+176,1,'#8b8d8f')+sl(x+(g==='BG4'?-28:140),y+96,'-'+g,54);
// Sensor BG1, Zylinder, Drossel, Ventil, Wartungseinheit
s+=R(606,196,76,6,'#b6babe')+R(606,256,76,6,'#b6babe')+R(634,176,20,128,'#b9a88a',2,'stroke="#857659"')+R(632,300,24,18,'#ea6a25',4)+sl(700,232,'-BG1',54);
s+=R(1160,80,26,58,'#9fa5aa',3,'stroke="#6e747b"')+R(1516,80,26,58,'#9fa5aa',3,'stroke="#6e747b"')+R(1186,84,330,50,'url(#vRohr)',3,'stroke="#7b8187"')+sl(1350,110,'Z1',40)+R(1206,138,40,16,'#1f2225',3)+R(1426,138,40,16,'#1f2225',3)+sl(1228,206,'-BG2',46)+sl(1448,206,'-BG3',46)+T(1520,58,'A','vt')+T(1184,58,'B','vt');
s+=R(1296,218,78,30,'#b6babe',4,'stroke="#7b8187"')+`<path d="M1306 233h54m0 0l-7-5m7 5l-7 5" stroke="#1f5fb0" stroke-width="2" fill="none"/>`+T(1276,214,'1','vt')+T(1394,214,'2','vt');
s+=R(1210,320,256,84,'#b2b6ba',4,'stroke="#747a80" stroke-width="2"')+R(1252,328,172,66,'#c6cacd',3)+T(1338,354,'5/3','vt vl')+R(1114,338,92,58,'#232629',4)+R(1470,338,92,58,'#232629',4)+T(1290,330,'2','vt','dy="12"')+T(1386,330,'4','vt','dy="12"')+T(1338,390,'1','vt')+sl(1160,362,'-MB1',56)+sl(1516,362,'-MB2',56)+`<path d="M1278 404h22v20l-4 22h-14l-4-22zM1376 404h22v20l-4 22h-14l-4-22z" fill="#c08a3e" stroke="#7d5820"/>`;
s+=R(1560,440,84,52,'#c6cacd',4,'stroke="#747a80"')+R(1576,424,26,18,'#1f78c9',3)+C(1588,466,24,'#fff','stroke="#222" stroke-width="4"')+`<path d="M1588 466l12-14" stroke="#222" stroke-width="3"/>`+T(1588,484,'6 bar','vt vk')+T(1584,516,'2','vt');
// alle Klemmstellen
for(const p in P)if(!p.endsWith('/m'))s+=/^(ZY|DR|V1|AZ)/.test(p)?C(P[p].x,P[p].y,9,'#1f78c9','stroke="#fff" stroke-width="3"'):/^(U2|BG4|BG5):PE$/.test(p)?R(P[p].x-5,P[p].y-9,10,18,'#a9adb2',4,'stroke="#3a3d41" stroke-width="1.5"'):loch(p,p.startsWith('MA1')&&p!=='MA1:PE'?'#c9a24a':p.endsWith(':PE')?'#3fae49':'#17191b');
for(const p in P){if(/^(XD|ZY|DR|V1|AZ)/.test(p))continue;const q=P[p],g=ge(p);if(/^MA1/.test(p))s+=pl(p,p==='MA1:PE'?-11:/1$/.test(p)?5:-12,'vt vp',/1$/.test(p)?-18:0);else if(/^(BG[123])/.test(p))s+=pl(p,-10,'vt vk');else if(/^MB/.test(p))s+=pl(p,18,'vt vk');else if(/^(BG|SF|PF)/.test(p))s+=pl(p,/14$|22$|x2$|PE$/.test(p)?17:-9,'vt vw vk');else if(p==='U2:PE'||p==='XE:PE')s+=pl(p,18,'vt vk'+(p==='U2:PE'?' vw':''));else{const o=q.y<1100,d=g==='FC1'||g==='FC2'||g==='FC3';s+=pl(p,o?-9:16,'vt vk'+(d||g==='KF3'?'':' vw'))}}
const o2=oben.join('');oben=null;return[s,o2]}
// ---------- bewegliche Teile der Platte
function lebend(s,st){let o='';const an=s.an;
for(const[g,x,n,c]of[['FC1',148,3,'#e0b452'],['FC2',308,1,'#17191b'],['FC3',346,1,'#17191b']])o+=`<g data-k="${g}" class="vk">`+R(x-16,1050,n*36-4,60,'#fff',2,'fill-opacity=".01"')+R(x-12,an[g]?1054:1086,n>1?100:24,20,c,3,'stroke="#0005"')+T(x+(n>1?36:0),an[g]?1100:1070,an[g]?'I':'0','vt vl')+'</g>';
o+=`<g data-k="rst" class="vk">`+C(392,1076,9,s.fc4?'#ffb2a8':'#d22f27','stroke="#7c1611"')+C(420,1076,9,'#2f86d6','stroke="#14487a"')+`<path d="M416 1076h8M420 1072v8" stroke="#fff" stroke-width="2"/></g>`+(s.fc4?C(408,1052,6,'#ffb21f'):'')+T(450,1060,s.ia.toFixed(1).replace('.',',')+' A','vt vw')+`<g data-k="ia-" class="vk">`+R(430,1064,16,16,'#e7eaec',2)+T(438,1077,'−','vt')+`</g><g data-k="ia+" class="vk">`+R(452,1064,16,16,'#e7eaec',2)+T(460,1077,'+','vt')+'</g>';
for(const[g,x]of[['QA1',474],['QA2',582],['KF1',690],['KF2',798]])o+=R(x+78,s.sp[g]?1087:1082,14,6,s.sp[g]?'#19d26b':'#d9d2a8',1);
for(const[g,x]of[['KF4',960],['KF5',1058],['KF6',1156]])o+=R(x+10,1034,16,16,s.sp[g]?'#ff3b30':'#6d1d18',2)+R(x+68,1034,16,16,s.sp[g]?'#ff3b30':'#6d1d18',2);
o+=C(932,1040,5,s.zeit?'#ffd21f':s.lam.KF3?(s.t*2%1<.5?'#19d26b':'#2b5c2f'):'#2b2d2e')+T(932,1066,s.tz+' s','vt vw')+`<g data-k="tz-" class="vk">`+R(914,1112,16,16,'#cfe36a',2)+T(922,1125,'−','vt')+`</g><g data-k="tz+" class="vk">`+R(935,1112,16,16,'#cfe36a',2)+T(943,1125,'+','vt')+'</g>';
// Taster
for(const i of[0,1,2,3]){const y=SY(i)+22,d=s.ta['SF'+i],l=s.lam['PF'+i],f=[['#c9332c','#ff5a4f'],['#1e8f4a','#38f58a'],['#c9ccd0','#fffbe0'],['#c9ccd0','#fffbe0']][i][l?1:0];o+=`<g data-k="SF${i}" class="vk vta">`+C(1436,y,24,'#aeb2b6','stroke="#6e747b"')+(l?C(1436,y,30,f,'opacity=".35"'):'')+C(1436,y+(d?1:0),d?16:18,f,'stroke="#0006"')+'</g>'}
// Motorbrücken
const br=s.br;o+=`<g data-k="br" class="vk">`+R(98,86,142,92,'#fff',0,'fill-opacity=".01"')+(br==='Y'?R(112,99,112,10,'#d9b04a',3,'stroke="#8c6c1f"'):br==='D'?[118,168,218].map(x=>R(x-5,100,10,62,'#d9b04a',3,'stroke="#8c6c1f"')).join(''):'')+`</g>`;
if(s.mot||s.brumm)o+=T(176,80,s.mot?(s.mot>0?'↻':'↺')+' '+(s.iL||0).toFixed(1).replace('.',',')+' A':'⚠ '+(s.iL||0).toFixed(1).replace('.',',')+' A','vt vl'+(s.brumm?' vro':''));
// Endschalter, Sensoren, Zylinder, Ventil
for(const[g,x,y]of[['BG4',290,330],['BG5',470,190]]){const b=s.bg[g];o+=`<g data-k="${g}" class="vk">`+R(x+36,y+4,36,22,'#2c2e30',3)+(g==='BG4'?`<path d="M${x+54} ${y+14}L${x+(b?114:124)} ${y+(b?-10:10)}" stroke="#aeb0b2" stroke-width="10" stroke-linecap="round"/>`+C(x+(b?114:124),y+(b?-10:10),11,'#f4f4f2','stroke="#888"'):`<path d="M${x+54} ${y+14}L${x-(b?8:18)} ${y+(b?-10:10)}" stroke="#aeb0b2" stroke-width="10" stroke-linecap="round"/>`+C(x-(b?8:18),y+(b?-10:10),11,'#f4f4f2','stroke="#888"'))+(b?C(x+54,y+38,6,'#ffb21f'):'')+'</g>'}
o+=`<g data-k="BG1" class="vk">`+R(620,170,50,150,'#fff',0,'fill-opacity=".01"')+C(644,309,5,s.bg.BG1?'#ffd21f':'#6b3413')+'</g>';
const zx=1160-10-s.z*110;o+=R(zx,102,1186-zx,14,'#dfe3e6',2,'stroke="#7b8187"')+R(zx-22,98,24,22,'#8b9197',2)+R(1196+(1-s.z)*276,88,10,42,'#555b61',1,'opacity=".5"')+C(1238,146,4,s.bg.BG2?'#ffd21f':'#4a3a1a')+C(1458,146,4,s.bg.BG3?'#ffd21f':'#4a3a1a');
o+=C(1126,388,5,s.lam.MB1?'#19d26b':'#45494c')+C(1550,388,5,s.lam.MB2?'#19d26b':'#45494c')+`<g data-k="dr-" class="vk">`+R(1316,252,16,16,'#e7eaec',2)+T(1324,265,'−','vt')+`</g><g data-k="dr+" class="vk">`+R(1338,252,16,16,'#e7eaec',2)+T(1346,265,'+','vt')+'</g>'+T(1335,212,Math.round(s.dr*100)+' %','vt vp');return o}
// ---------- Stromlaufplan: Spalten mit Symbolen, Linien kennen ihre zwei Enden
function plan(){const pos={},li=[],el=[];const o={pos,li,el};
o.L=(a,b,y)=>li.push([a,b,y]);o.T=(x,y,t,c='pt')=>el.push(['t',x,y,t,c]);
o.S=(x,y,l)=>{let v=null;for(const q of l){if(typeof q==='number'){y=q;v=null;continue}if(q[0]==='@'){y=pos[q.slice(1)][1];v=null;continue}const t=q.split(' '),n=t.length===1?[q,q]:{FU:1,NO:1,NC:1,TH:1}[t[0]]?[`${t[1]}:${t[2]}`,`${t[1]}:${t[3]}`]:t[0]==='CO'?[t[1]+':A1',t[1]+':A2']:t[0]==='LA'?[t[1]+':x1',t[1]+':x2']:t[0]==='SE'?[t[1]+':BN',t[1]+':BU']:[t[1]+':XG1',t[1]+':XG2'],h=t.length===1?0:46;
pos[n[0]]=[x,y];pos[n[1]]=[x,y+h];el.push([t.length===1?'k':t[0],x,y,t[1]||q,t[2],t[3]]);if(v)li.push([v,n[0]]);v=n[1];y+=h+22}return y};return o}
const NULL=(o,l,y)=>{for(let i=1;i<l.length;i++)o.L(l[i-1],l[i],y)};
const haupt=(luft)=>{const o=plan();['XD0:1','XD0:2','XD0:3'].forEach((k,i)=>{const a=1+2*i,x=100+i*64;o.S(x,40,[k,`FU FC1 ${a} ${a+1}`,`NO QA1 ${a} ${a+1}`,235+0,`TH FC4 ${a} ${a+1}`,'XD0:'+(4+i),'MA1:'+'UVW'[i]+1])});for(const a of[2,4,6])o.L('QA1:'+a,'FC4:'+(a-1));
if(!luft){['1 2','3 4','5 6'].forEach((k,i)=>o.S(380+i*64,o.pos['QA1:1'][1],['NO QA2 '+k]));[1,3,5].forEach((a,i)=>o.L('QA1:'+a,'QA2:'+a,112-i*6));[[2,6],[4,4],[6,2]].forEach(([a,b],i)=>o.L('QA1:'+a,'QA2:'+b,194+i*9));}
o.S(40,o.pos['XD0:4'][1],['XD0:11','MA1:PE']);o.el.push(['mo',164,o.pos['MA1:V1'][1]+38]);o.T(100,22,'L1');o.T(164,22,'L2');o.T(228,22,'L3');o.w=560;o.h=o.pos['MA1:V1'][1]+80;return o};
const pneu=()=>{const o=plan();o.luft=1;o.pos={'AZ:2':[90,300],'V1:1':[300,272],'V1:4':[280,212],'V1:2':[320,212],'DR:1':[380,160],'DR:2':[380,110],'ZY:B':[300,62],'ZY:A':[420,62]};Object.assign(o.pos,{'ZY:A':[220,62],'ZY:B':[380,62]});o.L('AZ:2','V1:1',300);o.L('V1:4','ZY:A',120);o.L('V1:2','DR:1',188);o.L('DR:2','ZY:B');o.el.push(['zy',200,24],['dr',380,110],['v53',200,212],['az',60,300]);o.w=561;o.h=350;return o};
const PLAN={
band:()=>{const a=plan(),b=plan();let y;
a.S(60,30,['XD1:1','FU FC2 1 2','XD1:2','XD1:3','NC FC4 95 96','XD1:19','NC SF0 21 22','NO SF1 13 14','XD1:20','XD1:21','NC BG4 21 22','XD1:25','NC QA2 61 62','CO QA1','XD1:10']);
const s1=a.pos['SF1:13'][1];a.S(160,s1,['XD1:22','NO QA1 13 14']);a.L('SF2:13','XD1:22',s1-12);a.L('QA1:14','XD1:20',a.pos['XD1:20'][1]+11);a.S(260,s1,['NO SF2 13 14','XD1:23','XD1:24','NC BG5 21 22','XD1:26','NC QA1 61 62','CO QA2','XD1:11']);a.L('SF1:13','SF2:13',s1-12);
a.S(360,a.pos['FC4:95'][1],['NO FC4 97 98','XD1:27',a.pos['SF0:21'][1],'LA PF0']);a.L('XD1:27','PF0:x1');a.S(360,a.pos['XD1:10'][1],['XD1:15']);a.L('PF0:x2','XD1:15');a.L('FC4:95','FC4:97',a.pos['FC4:95'][1]-11);NULL(a,['XD1:10','XD1:11','XD1:15'],a.pos['XD1:10'][1]+14);a.w=430;a.h=a.pos['XD1:10'][1]+30;
b.S(60,30,['XD1:4','NO QA1 53 54','XD1:28','XD2:1','SE BG1','XD2:2','XD1:36','CO KF4','XD1:12']);const t=b.pos['XD1:28'][1];b.S(150,t,['NO KF4 14 11','NC KF5 22 21']);b.L('XD1:29','KF4:14',t-14);b.L('KF5:21','KF4:A1',b.pos['XD1:36'][1]+12);
b.S(250,t,['XD1:29','XD3:1','SE BG2','XD3:3','XD1:30','CO KF5','XD1:13']);b.L('XD1:28','XD1:29',t-14);b.S(340,t,['NO KF5 34 31','NC KF6 12 11']);b.L('KF5:14','KF5:34',t-14);b.L('KF6:11','KF5:A1',b.pos['XD1:30'][1]+12);b.S(430,b.pos['XD3:1'][1],['XD3:2','SE BG3','XD3:4','XD1:31','CO KF6','XD1:14']);b.L('XD3:1','XD3:2',b.pos['XD3:1'][1]-8);
b.S(530,t,['NO KF4 34 31','XD1:33','XD3:9','MV MB1','XD3:11',b.pos['XD1:12'][1],'XD1:11']);b.L('XD3:11','XD1:11');b.S(630,t,['NO KF5 14 11','XD1:34','XD3:10','MV MB2','XD3:12']);b.L('KF4:14','KF4:34',t-14);b.L('KF4:34','KF5:14',t-14);b.L('XD3:11','XD3:12',b.pos['XD3:11'][1]+10);y=b.pos['XD1:12'][1]+14;NULL(b,['XD1:12','XD1:13','XD1:14','XD1:11'],y);b.w=700;b.h=y+16;return[haupt(),a,b,pneu()]},
tisch:()=>{const a=plan(),b=plan();
a.S(60,30,['XD1:1','FU FC2 1 2','NC FC4 95 96','XD1:19','NC SF0 21 22','NO SF1 13 14','XD1:21','NO KF5 14 11','XD1:25','NC BG5 21 22','XD1:26','NC QA2 61 62','CO QA1','XD1:9']);const s1=a.pos['SF1:13'][1],k=a.pos['KF5:14'][1];
a.S(150,k,['NO QA1 13 14']);a.L('QA1:14','KF5:14',k-11);a.S(240,s1,['XD1:22',k,'XD1:23','NO BG5 13 14','XD1:24']);a.L('SF0:22','XD1:22',s1-12);a.L('XD1:22','QA1:13',k-20);a.L('XD1:22','XD1:23');a.S(240,a.pos['QA2:61'][1],['CO KF3','XD1:10']);a.L('XD1:24','KF3:A1');
a.S(340,k,['NO KF3 15 18','XD1:27','NC BG4 21 22','XD1:28','NC QA1 61 62','CO QA2','XD1:11']);a.L('XD1:22','KF3:15',k-20);a.S(430,k,['NO QA2 13 14']);a.L('KF3:15','QA2:13',k-20);a.L('QA2:14','KF3:18',a.pos['KF3:18'][1]+10);NULL(a,['XD1:9','XD1:10','XD1:11'],a.pos['XD1:9'][1]+14);
a.S(520,a.pos['FC4:95'][1],['NO FC4 97 98','XD1:20',s1,'LA PF0']);a.L('XD1:20','PF0:x1');a.L('PF0:x2','XD1:10',a.pos['XD1:9'][1]+14);a.L('FC4:95','FC4:97',a.pos['FC4:95'][1]-11);a.w=590;a.h=a.pos['XD1:9'][1]+30;
b.S(60,30,['FC4:97','XD1:2','XD2:1','SE BG1','XD2:2','XD1:34','CO KF4','XD1:14']);b.S(160,52,['XD1:3','XD3:1','SE BG2','XD3:2','XD1:35','CO KF5','XD1:15']);b.L('XD1:2','XD1:3',42);b.S(260,74,['NO KF2 43 44','XD1:36','XD3:9','MV MB1','XD3:11',b.pos['XD1:14'][1],'XD1:11']);b.L('XD3:11','XD1:11');b.L('XD1:3','KF2:43',62);b.S(360,74,['NO KF1 13 14','XD1:37','XD3:10','MV MB2','XD3:12']);b.L('KF2:43','KF1:13',62);b.L('XD3:11','XD3:12',b.pos['XD3:11'][1]+10);
b.S(460,40,['SF0:22','NO SF3 13 14','XD1:29','XD1:30','NO BG4 13 14','XD1:31','NO KF4 24 21','CO KF1']);b.S(580,62,['NO SF2 13 14','XD1:32','NO KF4 14 11','NC KF1 21 22','CO KF2']);b.S(670,62,['XD1:33','NO KF2 13 14']);b.L('SF0:22','SF2:13',50);b.L('SF3:13','XD1:33',50);b.L('KF2:14','KF4:14',b.pos['KF4:14'][1]-10);const y=b.pos['XD1:14'][1]+14;b.S(460,Math.max(y-14,b.pos['KF1:A2'][1]+22),['XD1:12']);b.S(580,b.pos['XD1:12'][1],['XD1:13']);b.L('KF1:A2','XD1:12');b.L('KF2:A2','XD1:13');NULL(b,['XD1:14','XD1:15','XD1:11','XD1:12','XD1:13'],b.pos['XD1:12'][1]+14);b.w=740;b.h=b.pos['XD1:12'][1]+32;return[haupt(),a,b,pneu()]},
luft:()=>{const a=plan(),b=plan();
a.S(60,30,['XD1:1','FU FC2 1 2','NC FC4 95 96','XD1:19','NC SF0 21 22','NO SF1 13 14','XD1:21','NC KF5 22 21','CO QA1','XD1:9']);const s1=a.pos['SF1:13'][1],q=a.pos['XD1:21'][1];a.S(160,s1,['XD1:22','NO QA1 13 14']);a.S(160,a.pos['KF5:22'][1],['NO KF4 34 31']);a.L('SF0:22','XD1:22',s1-12);a.L('QA1:14','XD1:21',a.pos['KF5:22'][1]-9);a.L('QA1:14','KF4:34');a.L('KF4:31','QA1:A1',a.pos['QA1:A1'][1]-10);
a.S(250,a.pos['QA1:13'][1],['NO QA1 53 54',a.pos['QA1:A1'][1],'CO KF3','XD1:10']);a.L('QA1:54','KF3:A1');a.L('XD1:22','QA1:53',a.pos['QA1:53'][1]-10);a.S(340,a.pos['QA1:53'][1],['NO KF3 15 18',a.pos['QA1:A1'][1],'CO KF5','XD1:11']);a.L('KF3:18','KF5:A1');a.L('QA1:53','KF3:15',a.pos['QA1:53'][1]-10);
a.S(440,a.pos['FC4:95'][1],['NO FC4 97 98','XD1:20',s1,'LA PF0']);a.L('XD1:20','PF0:x1');a.L('FC4:95','FC4:97',a.pos['FC4:95'][1]-11);a.S(530,a.pos['FC4:95'][1],['XD1:2','NO BG4 13 14','XD1:32','XD1:33',s1+12,'LA PF1']);a.L('XD1:33','PF1:x1');a.L('FC4:97','XD1:2',a.pos['FC4:95'][1]-11);a.S(530,a.pos['XD1:9'][1],['XD1:15']);a.L('PF1:x2','XD1:15');a.L('PF0:x2','PF1:x2',a.pos['PF1:x2'][1]+12);NULL(a,['XD1:9','XD1:10','XD1:11','XD1:15'],a.pos['XD1:9'][1]+14);a.w=600;a.h=a.pos['XD1:9'][1]+30;
b.S(50,40,['XD1:3','XD2:1','SE BG1','XD2:2','XD1:23','CO KF4','XD1:12']);b.S(230,40,['XD1:4','NO KF5 11 14','XD1:24','NO BG5 13 14','XD1:26','XD1:27','NC BG4 21 22','XD1:28','NC KF2 21 22','CO KF1','XD1:13']);b.S(140,b.pos['XD1:24'][1]+22,['NO KF1 13 14']);b.L('KF5:14','KF1:13',b.pos['XD1:24'][1]-10);b.L('KF1:14','XD1:26',b.pos['XD1:26'][1]-9);b.S(330,62,['NC KF5 11 12','XD1:25','NC BG5 21 22','XD1:29','NC KF1 21 22','CO KF2']);b.L('XD1:4','KF5:11',52);
b.pos['KF5:11']=[330,62];b.S(440,40,['XD1:5','NO KF1 43 44','NO KF4 14 11','XD1:30','XD3:9','MV MB1','XD3:11']);b.S(540,40,['XD1:6','NO KF2 13 14','XD1:31','XD3:10','MV MB2','XD3:12']);b.S(620,40,['XD1:7','NC KF4 22 21']);b.L('KF4:21','KF2:14',b.pos['KF4:21'][1]+10);NULL(b,['XD1:3','XD1:4','XD1:5','XD1:6','XD1:7'],26);b.L('XD3:11','XD3:12',b.pos['XD3:11'][1]+14);
const y=b.pos['XD1:13'][1];b.S(330,y,['XD1:14']);b.L('KF2:A2','XD1:14');b.S(440,y,['XD1:11']);b.L('XD3:11','XD1:11');NULL(b,['XD1:12','XD1:13','XD1:14','XD1:11'],y+14);b.w=690;b.h=y+32;return[haupt(1),a,b,pneu()]}};
// ---------- Plan zeichnen
function planbild(o,s,u,f){const e=s.e,live=!f.still&&(s.an.H||s.an.S)&&e&&e.v,vn=n=>{if(/:PE$|^XD0:1[012]/.test(n))return' ppe';if(!live)return'';const v=e.v(n);return v?Math.hypot(v[0],v[1])>12?' pw':e.fest(n)?' p0':'':''},zu=(a,b)=>u.g(a,b);let h='';
for(const[a,b,y]of o.li){const[x1,y1]=o.pos[a],[x2,y2]=o.pos[b],d=y===undefined?`M${x1} ${y1}${x1===x2?'':`V${(y1+y2)/2}H${x2}`}V${y2}`:`M${x1} ${y1}V${y}H${x2}V${y2}`,ok=zu(a,b)||f.frei;h+=`<path d="${d}" class="pl${zu(a,b)?' pok'+vn(a):f.frei?'':' poff'}"/>`}
const kt=id=>{const k=VK.KON.find(x=>x.id===id||x.id===id.replace(/:(\w+)-(\w+)$/,':$2-$1'));return k&&!f.still?k.f(s):undefined};
for(const q of o.el){const[t,x,y,g,a,b]=q,m=y+23,n=f.ak,hi=n&&(t==='k'?n===g:n.startsWith(g+':'));
if(t==='t'){h+=`<text x="${x}" y="${y}" class="${b||a||'pt'}" text-anchor="middle">${g}</text>`;continue}
if(t==='k'){h+=`<g data-n="${g}" class="pk${hi?' phi':''}"><circle cx="${x}" cy="${y}" r="13" fill="transparent"/><circle class="pc" cx="${x}" cy="${y}" r="4"/><text x="${x+8}" y="${y+4}" class="pt">${g}</text></g>`;continue}
if(t==='mo'){h+=`<path class="pl" d="M100 ${y-38}V${y-22}L146 ${y-14}M164 ${y-38}V${y-22}M228 ${y-38}V${y-22}L182 ${y-14}M40 ${y-38}V${y}H142"/><circle class="ps" cx="${x}" cy="${y}" r="22"/><text x="${x}" y="${y-1}" class="pt pb" text-anchor="middle">M</text><text x="${x}" y="${y+13}" class="pt" text-anchor="middle">3~</text><text x="${x+40}" y="${y+6}" class="pt pb">MA1</text>`;continue}
if(t==='zy'){const p=s.z*90;h+=`<path class="ps" d="M200 24h200v38H200z"/><path class="ps" d="M${262+p} 24v38h8V24zM${270+p} 40H${430+p}v6H${270+p}"/><text x="170" y="48" class="pt pb">Z1</text>`;continue}
if(t==='dr'){h+=`<path class="ps" d="M380 110h26v14M406 146v14H380M373 124q8 11 0 22M387 124q-8 11 0 22M366 148l28-28"/><circle class="ps" cx="406" cy="134" r="6"/><path class="ps" d="M398 142l8 8 8-8"/><text x="424" y="139" class="pt">${Math.round(s.dr*100)} %</text>`;continue}
if(t==='v53'){const k=s.lam.MB1?0:s.lam.MB2?2:1,X=300-30-k*60,bx=i=>X+i*60;h+=`<path class="ps" d="M${bx(0)} 212h180v60H${bx(0)}zM${bx(1)} 212v60M${bx(2)} 212v60M${bx(0)+30} 272L${bx(0)+10} 212M${bx(0)+50} 212V272M${bx(2)+30} 272L${bx(2)+50} 212M${bx(2)+10} 212V272M${bx(1)+4} 220h12M${bx(1)+44} 220h12M${bx(1)+24} 264h12M${bx(1)+10} 212v8M${bx(1)+50} 212v8M${bx(1)+30} 272v-8M${bx(1)+4} 264h12M${bx(1)+44} 264h12"/><path class="ps" d="M${bx(0)-34} 226h34v32h-34zM${bx(3)} 226h34v32h-34z"/><text x="${bx(0)-17}" y="246" class="pt" text-anchor="middle">MB1</text><text x="${bx(3)+17}" y="246" class="pt" text-anchor="middle">MB2</text><text x="266" y="206" class="pt">4</text><text x="326" y="206" class="pt">2</text><text x="306" y="290" class="pt">1</text>`;continue}
if(t==='az'){h+=`<path class="ps" d="M34 282h40v36H34zM74 300h16M40 300h28m-6-5l6 5-6 5"/><text x="34" y="338" class="pt">6 bar</text>`;continue}
const id=g+':'+a+'-'+b,c=kt(id),n1=`data-n="${g}:${a||(t==='LA'?'x1':t==='SE'?'BN':t==='MV'?'XG1':'A1')}"`;h+=`<g ${n1} class="pk${hi?' phi':''}"><rect x="${x-34}" y="${y}" width="66" height="46" fill="transparent"/>`;
if(t==='CO')h+=`<path class="pl" d="M${x} ${y}v12M${x} ${y+46}v-12"/><rect class="ps${s.lam[g]&&!f.still?' pan':''}" x="${x-14}" y="${y+12}" width="28" height="22"/><text x="${x+18}" y="${y+10}" class="pt ps2">A1</text><text x="${x+18}" y="${y+44}" class="pt ps2">A2</text>`;
else if(t==='MV')h+=`<path class="pl" d="M${x} ${y}v12M${x} ${y+46}v-12"/><rect class="ps${s.lam[g]&&!f.still?' pan':''}" x="${x-14}" y="${y+12}" width="28" height="22"/><path class="ps" d="M${x+14} ${y+23}h6l9 9h-18l18-18h-18l9 9"/>`;
else if(t==='LA')h+=`<path class="pl" d="M${x} ${y}v12M${x} ${y+46}v-12"/><circle class="ps${s.lam[g]&&!f.still?' pan':''}" cx="${x}" cy="${m}" r="11"/><path class="ps" d="M${x-8} ${m-8}l16 16M${x+8} ${m-8}l-16 16"/>`;
else if(t==='TH')h+=`<path class="pl" d="M${x} ${y}v46"/><rect class="ps" x="${x-22}" y="${y+10}" width="44" height="26"/><path class="ps" d="M${x} ${y+10}v6h8v14h-8v6" />`;
else if(t==='SE')h+=`<rect class="ps" x="${x-18}" y="${y+8}" width="36" height="30"/><path class="pl" d="M${x} ${y}v8M${x} ${y+46}v-8"/><path class="ps" d="M${x-9} ${m-7}l6 7-6 7-6-7zM${x+2} ${m+6}L${x+(s.bg[g]?14:12)} ${m+(s.bg[g]?6:-4)}"/>`;
else{const nc=t==='NC',zu=c===undefined?nc:!!c;h+=`<path class="pl" d="M${x} ${y}v12M${x} ${y+46}v-11"/><path class="ps${zu?' pan2':''}" d="M${x} ${y+35}L${x+(zu?(nc?4:0):-12)} ${y+(zu?11:13)}"/>`+(nc?`<path class="ps" d="M${x} ${y+12}h8"/>`:'')+(t==='FU'?`<path class="ps" d="M${x-20} ${y+20}h6v8h6"/>`:/^SF/.test(g)?`<path class="ps pda" d="M${x-20} ${m}H${x-6}"/><path class="ps" d="M${x-20} ${m-6}v12"/>`:/^BG/.test(g)?`<circle class="ps" cx="${x-20}" cy="${m}" r="4"/><path class="ps pda" d="M${x-16} ${m}H${x-5}"/>`:g==='KF3'?`<path class="ps" d="M${x-20} ${m-6}a6 6 0 0 0 0 12M${x-24} ${m}H${x-6}"/>`:'');if(a)h+=`<text x="${x+10}" y="${y+10}" class="pt ps2">${a}</text><text x="${x+10}" y="${y+44}" class="pt ps2">${b}</text>`}
if(!(o.w===560&&/^(FC1|FC4|QA[12])$/.test(g)&&+a>2))h+=`<text x="${x+(t==='CO'||t==='LA'||t==='SE'?-20:-24)}" y="${t==='FU'||/^(SF|BG)/.test(g)&&t!=='SE'||g==='KF3'&&t!=='CO'?y+10:t==='TH'?y+6:m+4}" class="pt pb" text-anchor="end">${g}</text>`;h+='</g>'}
if(f.nx){const[a,b]=f.nx,q=o.li.find(l=>l[0]===a&&l[1]===b||l[0]===b&&l[1]===a);for(const n of[a,b])if(o.pos[n])h+=`<circle cx="${o.pos[n][0]}" cy="${o.pos[n][1]}" r="6" class="pnx"/>`;if(q){const[x1,y1]=o.pos[q[0]],[x2,y2]=o.pos[q[1]];h+=`<path d="M${x1} ${y1}${q[2]===undefined?x1===x2?'':`V${(y1+y2)/2}H${x2}`:`V${q[2]}H${x2}`}V${y2}" class="pnx"/>`}}
return h}
// ---------- Anlagen
const A={band(s){const p=s.pl,Q=(u,v,h=0)=>[70+u*440+v*70,150+u*90-v*56-h],q=(...a)=>a.map(x=>x.join(' ')).join('L');let o='';
for(const[u,v]of[[.02,0],[.98,0],[.98,1]]){const[x,y]=Q(u,v);o+=R(x-5,y,10,90,'#8b9197',2,'stroke="#4d535a"')}
o+=`<path d="M${q(Q(0,0),Q(1,0),Q(1,0,-14),Q(0,0,-14))}z" fill="#5d646b"/><path d="M${q(Q(1,0),Q(1,1),Q(1,1,-14),Q(1,0,-14))}z" fill="#474d53"/><path d="M${q(Q(0,0),Q(1,0),Q(1,1),Q(0,1))}z" fill="#3b7f9f" stroke="#24414f"/>`;
for(let i=0;i<12;i++){const u=((i/12+p.x*1)%1+1)%1;o+=`<path d="M${q(Q(u,0),Q(u,1))}" stroke="#2f6882" stroke-width="2"/>`}
// Container
const[cx,cy]=Q(VK.BP+.04,-.9,-40);o+=`<path d="M${cx-34} ${cy}l60 12 24-20v46l-24 20-60-12z" fill="#aab0b5" stroke="#5b6168"/><path d="M${cx-34} ${cy}l60 12 24-20-58-11z" fill="#646b71"/>`;
// Motor
{const[x,y]=Q(0,1);o+=R(x-58,y-34,56,34,'#3f5f86',6,'stroke="#22374f"')+R(x-4,y-22,16,8,'#b9bdc2')+T(x-30,y-40,'MA1','at');const w=p.x*40;o+=`<path d="M${x-50} ${y-17}l${10*Math.cos(w)} ${10*Math.sin(w)}M${x-50} ${y-17}l${-10*Math.cos(w)} ${-10*Math.sin(w)}" stroke="#fff" stroke-width="3"/>`}
// Zylinder hinten
const zu=VK.BP+.02,[zx,zy]=Q(zu,1,12),e=s.z,[ex,ey]=Q(zu,1-e*.95,12);o+=`<path d="M${zx} ${zy}l46 -37" stroke="#8f969d" stroke-width="22" stroke-linecap="round"/><path d="M${zx+2} ${zy-2}L${ex} ${ey}" stroke="#dfe3e6" stroke-width="6"/>`+R(ex-9,ey-12,14,24,'#5b6168',2)+T(zx+66,zy-44,'Z1','at');
const fl=p.f.map(f=>{let v=.5,h=0,d=0;if(f.st==='r'){v=.5-Math.min(1,f.t*1.800)*1.400;h=f.t>.55?-60*(f.t-.55)*1.2:0;d=f.t*70}if(f.st==='g'){h=f.t*70}const[x,y]=Q(f.x+(f.st==='g'?f.t*.05:0),v,h);return[v,`<g transform="translate(${x} ${y}) rotate(${d})" opacity="${f.st==='g'?1-f.t/1.400:f.st==='r'&&f.t>1?Math.max(0,1-(f.t-1)*2.500):1}"><path d="M-7 0v-20q0-6 4-9v-9h6v9q4 3 4 9v20z" fill="${f.d?'#8a6a3a':'#9fe0c8'}" stroke="${f.d?'#4f3a1a':'#3d8f78'}" stroke-width="1.500"/>${f.d?'<circle cx="-1" cy="-9" r="3" fill="#3a2a12"/><circle cx="2" cy="-17" r="2" fill="#3a2a12"/>':'<path d="M-4 -16v12" stroke="#fff" stroke-width="2" opacity=".7"/>'}</g>`,f.x]}).sort((a,b)=>b[0]-a[0]||a[2]-b[2]);o+=fl.map(x=>x[1]).join('');
for(const[g,u,t]of[['BG1',VK.BP,'BG1'],['BG4',.97,'BG4'],['BG5',.02,'BG5']]){const[x,y]=Q(u,1,46);o+=`<path d="M${Q(u,1).join(' ')}L${x} ${y}" stroke="#6e747b" stroke-width="4"/>`+R(x-9,y-9,18,14,s.bg[g]?'#ffb21f':'#ffd84a',3,'stroke="#5b4a10"')+(s.bg[g]?C(x,y-2,13,'#ff7a1a','opacity=".4"'):'')+T(x+(g==='BG1'?-22:g==='BG4'?24:0),y-14,t,'at')}
return[o+T(30,300,`✓ ${p.gut}   ✗ ${p.weg}`,'at','text-anchor="start"'),620,370]},
tisch(s){const p=s.pl,y=226-p.h*84;let o=R(330,20,54,270,'#9aa1a8',4,'stroke="#5b6168"')+R(150,286,290,16,'#6e757c',3)+R(260,16,124,62,'#2f6f9f',8,'stroke="#1b4767"')+R(206,10,66,72,'#274f86',8,'stroke="#14304f"')+R(228,82,22,14,'#9aa1a8')+`<path d="M235 96h8v26l-4 7-4-7z" fill="#c9cdd1" stroke="#5b6168"/>`;
if(p.h>.97&&p.w&&s.z>.95&&p.bohr<1)for(let i=0;i<5;i++)o+=C(239+Math.sin(s.t*40+i)*18,y-26-i*3,2,'#c98');
o+=`<path d="M239 ${y+10}V286" stroke="#9c5a52" stroke-width="12" stroke-dasharray="4 3"/>`+R(160,262,66,26,'#3f5f86',5,'stroke="#22374f"')+T(150,258,'MA1','at')+R(226,266,26,20,'#8b9197',3)+R(150,y,186,12,'#b9bdc2',2,'stroke="#5b6168"')+R(196,y-30,18,30,'#d6b93a',2,'stroke="#7b681a"');const a=s.z;
if(p.w)o+=R(216,y-24,44,24,'#aab4be',1,'stroke="#4d5a66"')+(p.bohr?R(235,y-24,8,24*p.bohr,'#2b2f33'):'');o+=R(262+(1-a)*18,y-28,14,28,'#d6b93a',2,'stroke="#7b681a"')+R(276+(1-a)*18,y-18,26,8,'#dfe3e6')+R(300,y-26,44,24,'#8f969d',3,'stroke="#4d535a"')+T(322,y-32,'Z1','at');
for(const[g,x,v]of[['BG5',402,142],['BG4',402,226]])o+=R(x,v-6,24,14,s.bg[g]?'#ffb21f':'#ffd84a',3,'stroke="#5b4a10"')+T(x+44,v+6,g,'at')+`<path d="M384 ${v+1}h18" stroke="#6e747b" stroke-width="3"/>`;o+=R(332,y+1,62,6,'#6e757c');
o+=C(190,y-14,6,s.bg.BG1?'#ffb21f':'#8d8a83')+T(168,y-10,'BG1','at')+C(322,y-14,5,s.bg.BG2?'#ffb21f':'#3b3f43');if(s.lam.KF3)o+=T(478,60,`KF3: ${Math.min(s.tz,s.zt).toFixed(1)} / ${s.tz} s`,'at');return[o,620,310]},
luft(s){const p=s.pl,a=-90*s.z;let o=R(40,20,70,280,'#8b8f94',0)+R(40,110,70,86,'#26323c',0)+R(110,104,270,98,'#b2b7bc',0,'stroke="#5b6168" stroke-width="2"')+`<path d="M380 104h80a96 96 0 1 1-80 98z" fill="#a3a9af" stroke="#5b6168" stroke-width="2"/>`+C(470,186,66,'#3b4249')+`<g transform="translate(470 186) rotate(${p.w*57})">`;for(let i=0;i<10;i++)o+=`<path d="M0 -16Q16 -38 6 -60" transform="rotate(${i*36})" stroke="#c9ced3" stroke-width="8" fill="none"/>`;o+='</g>'+C(470,186,16,'#274f86','stroke="#14304f"')+T(470,290,'MA1','at');
if(p.dreh>.2&&!p.block&&s.z>.1)for(let i=0;i<7;i++){const x=370-((s.t*120*p.dreh+i*52)%340);o+=`<path d="M${x} ${128+i%3*22}h-22m0 0l7-5m-7 5l7 5" stroke="#4fb0ff" stroke-width="3" fill="none" opacity=".85"/>`}
o+=`<g transform="translate(108 110) rotate(${-a*.9})"><path d="M0 0v84" stroke="#e0a92f" stroke-width="9" stroke-linecap="round"/></g>`+R(56,24,20,58,'#d6b93a',4,'stroke="#7b681a"')+R(63,82,6,10+s.z*22,'#dfe3e6')+T(28,58,'Z1','at');
o+=`<g transform="translate(250 104) rotate(${Math.max(0,p.block?0:p.dreh*50)})"><path d="M0 0v52" stroke="#d8cf9a" stroke-width="7"/></g>`+R(240,82,20,18,s.bg.BG1?'#ffb21f':'#ffd84a',3,'stroke="#5b4a10"')+T(250,72,'BG1','at');for(const[g,y]of[['BG4',34],['BG5',66]])o+=C(88,y,6,s.bg[g]?'#ffb21f':'#8d8a83')+T(118,y+6,g,'at');
if(p.block)o+=R(300,106,14,94,'#6b5a45',0)+T(306,222,'Filter','at');if(s.lam.KF3&&!s.zeit)o+=T(300,60,`KF3: ${Math.min(s.tz,s.zt).toFixed(1)} / ${s.tz} s`,'at');return[o,620,310]}};
return{vers,P,B,H,weg,kabel,kabelvon,mantel,rang,platte,lebend,PLAN,planbild,A,kab:()=>kab,R,C,T}})();
if(typeof module!=='undefined')module.exports=VB;

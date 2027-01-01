// Schweißlabor, Teil 1: Rechenmodell (vereinfacht, zum Üben). Maße in mm, Zeit in s.
var SM=(()=>{const L=150,NX=301,NY=97,D=.5,B=24,cl=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot;
const ip=(T,x)=>{if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const[a,b]=T[i-1],[c,d]=T[i];return b+(d-b)*(x-a)/(c-a)}return T.at(-1)[1]};
// Werkstoffe: Schmelzpunkt, Einbrand-, Breitenfaktor, Temperaturleitzahl mm²/s, rho*c J/mm³K
const WS={s235:{Ts:1500,fp:1,fw:1,a:9,rc:.0052},crni:{Ts:1430,fp:1.06,fw:1.02,a:5,rc:.0046},al:{Ts:640,fp:.8,fw:1.12,a:55,rc:.0028}};
const VF={mag:{nr:135,k:.8,eta:.85},wig:{nr:141,k:.6,eta:.6},ele:{nr:111,k:.8,eta:.75},gas:{nr:311,k:1,eta:.3}};
const GASE={M21:{s235:1,crni:.6,al:0},C1:{s235:.9,crni:.3,al:0},M12:{s235:.95,crni:1,al:0},I1:{s235:.45,crni:.5,al:1}};
// MAG: Strom aus Drahtvorschub, Draht-Ø und freiem Drahtende
const stromMag=(vD,d,l)=>{const a=.03/d/d,k=8.3e-6*l/12*12/d**4;return(-a+Math.sqrt(a*a+4*k*vD))/(2*k)},vorschub=(I,d,l)=>.03/d/d*I+8.3e-6*l/d**4*I*I;
const Ug=(I,d,gas)=>ip([[40,15.5],[100,17.3],[130,18.5],[170,20.5],[200,23],[230,26],[260,28],[320,31]],I/d)+(gas==='C1'?2:gas==='I1'?-1:0);
const bogen=(I,d,gas)=>{const j=I/d;return gas==='C1'?j<170?'kurz':'lang':j<175?'kurz':j<228?'ueber':'sprueh'};
const EL={2.5:[60,95],3.2:[90,140],4:[130,185]},DU=[[.5,1,100],[1,2,160],[2,4,315],[4,6,500]];// Gaseinsatz: von, bis mm, l/h Acetylen
// Fugenform: Oberseite z0 und Unterseite; T-Stoß in der Winkelhalbierenden (z=|y|)
const fuge=c=>{const{j,t}=c,g=c.sp||0,st=c.st??1,w=Math.tan((c.win||60)*Math.PI/360);return{top:y=>{y=Math.abs(y);return j==='T'?y:j==='V'?-Math.max(0,Math.min(t-st,t-st-(y-g/2)/w)):0},leer:y=>j!=='T'&&Math.abs(y)<g/2-.01,b:j==='V'?g+2*(t-st)*w:j==='I'?g:0,A:j==='V'?g*t+(t-st)**2*w:j==='I'?g*t:0}};
class Naht{constructor(c){this.c=c;const n=NX*NY,F=()=>new Float32Array(n);for(const k of['h','hb','T','Tm','ti','fz','la'])this[k]=F();this.vo=new Uint8Array(n);this.f=fuge(c);for(let i=0;i<NX;i++)for(let j=0;j<NY;j++){const q=i*NY+j,y=j*D-B;this.h[q]=this.f.top(y);this.hb[q]=c.j==='T'?-99:-c.t;if(this.f.leer(y)){this.vo[q]=1;this.h[q]=-c.t}this.fz[q]=99;this.T[q]=this.Tm[q]=c.T0||20}this.z0=this.h.slice();this.T0=c.T0||20;
const G=()=>new Float32Array(NX);this.pe=G();this.re=G();this.wu=new Uint8Array(NX);this.lo=new Uint8Array(NX);this.ver=new Uint8Array(NX);this.uc=G();this.ucs=new Int8Array(NX);this.bi=G();this.sl=G();this.si=G();this.Q=G();this.da=new Uint8Array(NX);this.po=[];this.sp=[];this.lagen=[];this.krater=null;this.zeit=0;this.w=3;this.p=0;this.v=2;this.an=0;this.x=null;this.br=0;this.draht=0;this.I=this.U=0;this.ende=false}
ix(x){return cl(Math.round(x/D),0,NX-1)}
start(s){this.s=s;this.an=1;this.az=0;this.la_={s:{...s},Qs:0,Is:0,Us:0,vs:0,t:0,x0:null,x1:null,top:null,fz:new Float32Array(NX*NY).fill(99)};this.lagen.push(this.la_);this.w=2.5;this.p=.2;this.br=0;this.x=null;this.v=3;this.Tv=this.T0;if(this.lagen.length>1){const q=this.T;let m=0;for(let i=20;i<NX-20;i+=10)m=Math.max(m,q[i*NY+(NY>>1)]);this.la_.Tz=Math.round(m)}}
// Strom, Spannung, Abschmelzleistung mm³/s, Einbrand-Kennwerte
elek(e){const{c,s}=this,p=c.p;if(p==='mag'){const l=cl(e.d,3,40)*.85,I=stromMag(s.vD,s.dr,l),Us=Ug(I,s.dr,s.gas);return{I,U:s.U,Us,ar:bogen(I,s.dr,s.gas),A:Math.PI*s.dr*s.dr/4*s.vD*1000/60*.97,K:.0019*(s.gas==='C1'?1.1:1),lb:cl(3+(s.U-Us)*.9,0,14)}}
if(p==='wig'){const Us=10.5+.012*s.I+.0;return{I:s.I,U:9+.012*s.I+.75*e.d,Us,ar:'wig',A:0,K:.00195,lb:e.d}}
if(p==='ele'){return{I:s.I,U:19+.02*s.I+1.1*(e.d-s.e),Us:19+.02*s.I,ar:'ele',A:s.I*.335*(s.typ==='B'?1.04:1),K:.0021*(s.typ==='B'?1.06:1),lb:e.d}}
const du=DU[s.du];return{I:0,U:0,Us:1,ar:'gas',A:0,P:du[2]*15,lb:e.d}}
// Ein Zeitschritt: e = {x,y,d Abstand,al Anstellwinkel (+ stechend),be Arbeitswinkel,zu Zusatz mm³}
tick(dt,e){const ev=[],{c}=this,W=WS[c.ws];if(!this.an){this.waerme(dt,0);return ev}const{s}=this,T_=c.j==='T',el=this.elek(e),p=c.p;if(e.en){el.I*=e.en;el.A*=e.en}if(e.kr){const k=e.kr;if(p==='gas')el.P*=k;else{el.I*=k;el.A*=k;el.U=el.Us=el.U*(.75+.25*k)}}this.zeit+=dt;this.az+=dt;this.draht+=el.A*dt;
if(this.x===null){this.x=e.x;this.ys=e.y}const dx=e.x-this.x;this.v+=(Math.abs(dx)/dt-this.v)*Math.min(1,dt/.3);const v=Math.max(this.v,e.kr?1.6:.5);this.x=e.x;
if(p==='wig'&&e.d<.35){ev.push('wolf');const i=this.ix(e.x);if(!this.wo?.some(w=>Math.abs(w-i)<6))(this.wo||=[]).push(i)}if(p==='ele'&&e.d<.3){this.kl=(this.kl||0)+dt;if(this.kl>.25)ev.push('klebt')}else this.kl=0;if(p==='mag'&&e.d<4&&this.az>.3)ev.push('duese');
if(p==='wig'&&e.d>11||p==='ele'&&e.d>s.e*3.6)ev.push('aus');
const P=p==='gas'?el.P:el.I*el.U,eta=VF[p].eta,i=this.ix(e.x),vor=this.T[this.ix(e.x+Math.max(4,this.w*.8)*Math.sign(dx||1))*NY+(NY>>1)];this.Tv+=(Math.min(vor,900)-this.Tv)*Math.min(1,dt/.6);const Th=(this.Tv-20)/1500,uf=p==='gas'?1:el.U/el.Us,E_=eta*P/v;
const wg=p==='mag'?GASE[s.gas][c.ws]:p==='wig'?1:1,ac=p==='wig'&&c.ws==='al'?s.pol==='AC'?1:.15:p==='wig'&&s.pol==='AC'?.75:1,el_p=p==='ele'&&s.typ==='B'&&s.pol==='-'?.8:1;
const al=e.al||0,fa=1-al*.006,ws=.43*Math.sqrt(E_)*Math.pow(cl(uf,.6,1.6),.5)*W.fw*(1+.35*Th)*(1+al*.004)*(.6+.4*ac)*(p==='wig'||p==='gas'?1.02:1);
let ps;if(p==='gas')ps=.082*Math.sqrt(E_)*Math.pow(cl(3.5/Math.max(e.d,1),.4,1.15),.5)*(s.fl===2?.8:1);else ps=25.4*el.K*Math.cbrt(el.I**4/(v*60/25.4*Math.max(el.U,8)**2))*ac*el_p*(p==='mag'?.5+.5*wg:1);
ps*=W.fp*fa*(1+.55*Th);if(p==='wig')ps*=Math.pow(cl(2.5/Math.max(e.d,.8),.3,1.2),.35);
const ka=T_?.85:1;ps*=ka;if(c.j==='I'&&p!=='wig')ps*=1+cl((Math.min(ws,26)/c.t-1)*(p==='gas'?.1:.6),0,1.3);this.w+=(Math.min(ws,26)-this.w)*Math.min(1,dt/(p==='gas'?1.6:p==='wig'?.8:.4));this.p+=(ps-this.p)*Math.min(1,dt/(p==='gas'?1.9:p==='wig'?1:.45));const w=this.w;
Object.assign(this,{I:el.I,U:el.U,ar:el.ar,Us:el.Us,lb:el.lb,Qx:p==='gas'?E_/1000:VF[p].k*P/v/1000,uf});
const l=this.la_;l.t+=dt;if(this.az>.6){l.Is+=el.I*dt;l.Us+=el.U*dt;l.tt=(l.tt||0)+dt}l.x0=l.x0===null?e.x:Math.min(l.x0,e.x);l.x1=l.x1===null?e.x:Math.max(l.x1,e.x);
// Zusatz
let dV=el.A*dt;if(p==='wig'||p==='gas'){dV=e.zu||0;if(dV&&w<3){ev.push('kalt');dV=0}this.draht+=dV}
// Schwerkraft: Bad sackt nach unten
const be=e.be||0,sag=c.pos==='PB'?-.045*w*(w>12?1.3:1):c.pos==='PC'?-.06*w*(w>8?1.5:1):0,yb=e.y+Math.tan(be*Math.PI/180)*(p==='mag'?4:2.5)*(T_?1:.5)+sag;
const ff=.36*w,bb=.86*w,vz=this.vz=dx<-1e-6?-1:dx>1e-6?1:this.vz||1,zl=vz>0?i+Math.round(ff/D):i-Math.round(ff/D),iv=cl(zl,0,NX-1);
// Restdicke vor dem Bad
const jy=cl(Math.round((yb+B)/D),1,NY-2),qv=iv*NY+jy;let lig;const leer=this.vo[qv]||this.vo[qv-1]||this.vo[qv+1];if(T_)lig=c.t*1.25;else if(leer)lig=c.j==='V'?(c.st??1)*.9+.3:c.t*cl(1-.27*(c.sp||0),.35,1);else lig=Math.max(.6,this.h[qv]+c.t);if(!T_&&!leer&&c.j==='I'&&this.lagen.length<2)lig=c.t*.97;
const vl=dV/dt/v/Math.max(4,w*w),pol=vl>.3?cl(1-(vl-.3)*1.6,.35,1):1,pp=this.p*pol;this.lig=lig;this.pp=pp;
if(pp>lig*(T_?1.35:1.55)+(T_?.6:c.j==='V'?leer?2.2:p==='wig'?2.6:1.3:1.1))this.br+=dt*(pp/lig>2.4?1.7:1);else this.br=Math.max(0,this.br-dt*2);
// Spalt zu groß für das Bad
const sp=c.sp||0,faellt=leer&&!T_&&(sp>w*.62||sp>4.2);if(faellt&&Math.random()<dt*6)ev.push('faellt');
// Spalten füllen (Gleichgewichtsform mit Krümmung ka_)
const i0=cl(Math.round((e.x-(vz>0?bb*.55:ff*.6))/D),0,NX-1),i1=cl(Math.round((e.x+(vz>0?ff*.6:bb*.55))/D),0,NX-1);let sg=0;const gw=[];for(let k=i0;k<=i1;k++){const g=Math.max(.02,1-Math.abs(k*D-e.x+vz*.1*w)/(.62*w));gw.push(g);sg+=g}
const kalt=cl(1.5-pp/1.6,0,1),ka_=(.5+.65*kalt)/w*(T_?.55:1)*(c.pos==='PF'?1.25:1)*(p==='wig'||p==='gas'?.75:1)*(uf<.9?1.3:1);
for(let k=i0;k<=i1;k++){const xr=(k*D-e.x)*vz,u=xr>0?xr/ff:-xr/bb;if(u>=1)continue;const wl=Math.max(.6,w/2*Math.sqrt(1-u*u)),ja=cl(Math.ceil((yb-wl+B)/D),1,NY-2),jb=cl(Math.floor((yb+wl+B)/D),1,NY-2),o=k*NY;
// Aufschmelzen: Schmelzlinie
if(xr<ff*.7&&xr>-w*.35){const ppk=pp*(1-.35*u*u);for(let j=ja;j<=jb;j++){const y=j*D-B-yb,t=1-(y/wl)**2,q=o+j,zz=this.da[k]===this.lagen.length?l.top?.[q]??this.h[q]:this.h[q],z=zz-ppk*Math.pow(t,.8);if(z<this.fz[q])this.fz[q]=z;if(z<l.fz[q])l.fz[q]=z}
if(this.da[k]!==this.lagen.length){if(!l.top)l.top=this.h.slice();this.da[k]=this.lagen.length;this.ucn=0;l.neu=k;if(this.sl[k]&&p!=='gas'){this.si[k]=Math.max(this.si[k],this.sl[k]);this.sl[k]=0}this.bi[k]=Math.max(this.bi[k],0)}
this.pe[k]=Math.max(this.pe[k],ppk);this.Q[k]=this.Qx;
// Wurzel
if(!T_){const durch=pp>=lig*.95&&(leer||this.lagen.length===1||!this.wu[k]);if(durch&&!faellt&&!this.wu[k]||durch&&this.wu[k]&&leer){this.wu[k]=1}if(this.wu[k]&&durch){const re=cl((pp-lig)*.42,.1,4.5);if(re>this.re[k]){this.re[k]=re;const wr=Math.min(w*.7,sp+1.6+re*1.6)/2+.5;for(let j=ja;j<=jb;j++){const y=j*D-B-(leer?0:yb),t=1-(y/wr)**2;if(t>0)this.hb[o+j]=Math.min(this.hb[o+j],-c.t-re*t*.97)}}}}}
if(!faellt)for(let j=ja;j<=jb;j++)if(this.vo[o+j]){this.vo[o+j]=0;this.h[o+j]=-c.t}
// Füllen
const dA=dV*gw[k-i0]/sg/D;if(dA>1e-7&&!faellt){let a=-60,b=60;for(let r=0;r<18;r++){const m=(a+b)/2;let A=0;for(let j=ja;j<=jb;j++){const y=j*D-B-yb,z=m-ka_*y*y-this.h[o+j];if(z>0&&!this.vo[o+j])A+=z}A*=D;if(A<dA)a=m;else b=m}for(let j=ja;j<=jb;j++){const y=j*D-B-yb,z=b-ka_*y*y,q=o+j;if(z>this.h[q]&&!this.vo[q]){this.h[q]=z;this.la[q]=this.lagen.length}}}
// ruhiges Bad glättet sich
if(u<.8){let a=this.h[o+ja];for(let j=ja;j<=jb;j++){const q=o+j;if(this.vo[q])continue;const z=this.h[q],n=j<jb?this.h[q+1]:z;if(!this.vo[q+1]&&!this.vo[q-1]&&j>ja&&j<jb)this.h[q]=z+(a+n-2*z)*Math.min(.24,dt*3);a=z}}
for(let j=ja;j<=jb;j++){this.ti[o+j]=this.zeit;if(!this.la[o+j])this.la[o+j]=-1}}
// Fehler in der Nahtmitte
const vk=12.5*Math.sqrt(200/Math.max(80,el.I||100)),ucz=this.az<.6||p==='gas'?0:cl(Math.max(0,v/vk-1)*.9+Math.max(0,uf-(p==='ele'?1.25:1.13))*(p==='wig'?0:4.5)+Math.max(0,Math.abs(be-(0))-18)*.04+(c.pos==='PC'||c.pos==='PB'?Math.max(0,w-13)*.1:0)+(c.pos==='PF'?Math.max(0,w-15)*.1:0)+(p==='mag'&&s.gas==='I1'&&c.ws!=='al'?.5:0)+(p==='ele'?Math.max(0,s.I/EL[s.e][1]-1.02)*2.2:0),0,1.6);
{const k=cl(i-Math.round(vz*.3*w/D),0,NX-1);if(this.da[k]===this.lagen.length&&ucz>.04){const add=ucz-this.uc[k];if(add>.02){this.uc[k]=ucz;const o=k*NY;for(const S of T_||c.pos==='PC'?[1]:[-1,1]){const yk=yb+S*w/2;for(let j=1;j<NY-1;j++){const y=Math.abs(j*D-B-yk);if(y<1.1&&!this.vo[o+j])this.h[o+j]-=add*(1-(y/1.1)**2)}}}}
const bind=this.az>.25?(pp<Math.min(T_?.55+Math.max(0,c.t-4)*.07:.5,c.t*.28)||T_&&Math.abs(be)>24||ac<.3?1:0):pp<.35?1:0;if(this.da[i]===this.lagen.length){this.bi[i]=bind?this.lagen.length:this.bi[i]===this.lagen.length?0:this.bi[i]}}
if(this.br>.45){this.br=0;const r=w*.33;ev.push('loch');for(let k=this.ix(e.x-r);k<=this.ix(e.x+r);k++){this.lo[k]=1;if(!T_){const hh=Math.sqrt(Math.max(0,r*r-(k*D-e.x)**2));for(let j=0;j<NY;j++)if(Math.abs(j*D-B-yb)<hh*.9){this.vo[k*NY+j]=1;this.h[k*NY+j]=this.hb[k*NY+j]}}else{const hh=Math.sqrt(Math.max(0,r*r-(k*D-e.x)**2));for(let j=0;j<NY;j++)if(Math.abs(j*D-B-yb)<hh)this.h[k*NY+j]-=c.t*.8}}this.p*=.35;this.w*=.7}
// Schutzgas, Poren
let pr=0;if(p==='mag'||p==='wig'){const g=s.g,gs=p==='mag'?11*(s.dr>=1.2?1.25:s.dr<=.8?.85:1):7.5;pr=g<gs*.65?(gs*.65-g)/gs*9+1:g>gs*1.9?1.6:0;const dm=p==='mag'?22:7;if(e.d>dm)pr+=(e.d-dm)*.35;if(Math.abs(al)>28)pr+=(Math.abs(al)-28)*.15;if(p==='mag'&&!wg)pr+=7;if(p==='mag'&&wg<.5&&wg>0)pr+=1}else if(p==='ele'){if(e.d>s.e*1.9)pr+=(e.d/s.e-1.9)*3;if(s.typ==='B'&&e.d>s.e*1.25)pr+=1.2}else{if(s.fl===2)pr+=2;if(e.d<1.5)pr+=1.5}
if(Math.random()<pr*dt*.7*Math.min(1.5,v/5+.4)){const r=.25+Math.random()*.55,y=yb+(Math.random()-.5)*w*.6;this.po.push([e.x-vz*w*.3,y,r,Math.random()<.45?1:0,Math.random(),this.lagen.length]);}
// Spritzer
let sr=0;if(p==='mag'){const a=Math.abs(uf-1);sr=(el.ar==='ueber'?7:el.ar==='lang'?9:el.ar==='kurz'?1.6:.25)+Math.max(0,a-.05)*70+(s.gas==='C1'?4:0)+Math.max(0,e.d-20)*.5;sr*=c.ws==='al'?.4:1}else if(p==='ele')sr=(s.typ==='B'?4:2)+Math.max(0,e.d/s.e-1.3)*12+Math.max(0,s.I/EL[s.e][1]-1)*40;else if(p==='gas')sr=.15;this.sr=sr;if(Math.random()<sr*dt){ev.push('sprit');if(Math.random()<.34&&this.sp.length<260){const a=Math.random()*6.28,r=w*.6+Math.random()**2*18;this.sp.push([e.x+Math.cos(a)*r,yb+Math.sin(a)*r,.15+Math.random()*.4])}}
if(p==='ele')this.sl.fill(1,cl(i-Math.round(vz>0?(w/D):0),0,NX),cl(i+Math.round(vz>0?0:w/D),0,NX));
// Endkrater wird ruhig gefüllt, wenn man kurz stehen bleibt
this.krz=e.kr?(this.krz||0)+dt:0;this.ruhe=this.v<1.3?(this.ruhe||0)+dt:0;this.yb=yb;this.waerme(dt,eta*P,e.x,yb);return ev}
stop(kf){if(!this.an)return;this.an=0;const w=this.w,l=this.la_,k=kf||this.ruhe>.35||this.krz>.3,tief=cl(w*.13*(k?.12:1)*(this.c.p==='gas'||this.c.p==='wig'?.8:1),0,2.6),T_=this.c.j==='T';if(l.t<.15){return}for(let i=this.ix(this.x-w*.5);i<=this.ix(this.x+w*.4);i++)for(let j=1;j<NY-1;j++){const r=hyp(i*D-this.x,j*D-B-this.yb)/(w*.42);if(r<1&&!this.vo[i*NY+j])this.h[i*NY+j]-=tief*(1-r*r)}l.krater=[this.x,tief,k?0:+(tief>.9)];l.hn=this.h.slice();l.sl=0}
// Wärmeleitung in der Blechebene
waerme(dt,P,x,y){const W=WS[this.c.ws],T=this.T,n=Math.max(1,Math.ceil(dt*W.a*4/(D*D*4)/.8)),te=Math.min(this.c.t,8)*(this.c.j==='T'?1.5:1);
// grobes Gitter (1 mm) für das Tempo
const nx=(NX+1)>>1,ny=(NY+1)>>1;this.G||=new Float32Array(nx*ny).fill(this.T0);this.G2||=new Float32Array(nx*ny);let G=this.G,H=this.G2;if(P){const s=Math.max(1.6,this.w*.3),q=P*dt/(W.rc*te*Math.PI*s*s)*.62;for(let i=Math.max(0,Math.floor(x-3*s));i<=Math.min(nx-1,x+3*s);i++)for(let j=Math.max(0,Math.floor(y+B-3*s));j<=Math.min(ny-1,y+B+3*s);j++)G[i*ny+j]=Math.min(W.Ts*1.35,G[i*ny+j]+q*Math.exp(-((i-x)**2+(j-B-y)**2)/(s*s)))}
const f=dt/n*W.a,ver=Math.exp(-dt/n*(.012+.05/te));for(let r=0;r<n;r++){for(let i=0;i<nx;i++){const o=i*ny,a=i?-ny:0,b=i<nx-1?ny:0;for(let j=0;j<ny;j++){const q=o+j,t=G[q],l=j?G[q-1]:this.T0+(t-this.T0)*.9,m=j<ny-1?G[q+1]:this.T0+(t-this.T0)*.9;H[q]=this.T0+(t+f*(G[q+a]+G[q+b]+l+m-4*t)-this.T0)*ver}}[G,H]=[H,G]}this.G=G;this.G2=H;
for(let i=0;i<NX;i++){const a=i>>1,b=i&1?Math.min(nx-1,a+1):a;for(let j=0;j<NY;j++){const c=j>>1,d=j&1?Math.min(ny-1,c+1):c,q=i*NY+j;let t=(G[a*ny+c]+G[a*ny+d]+G[b*ny+c]+G[b*ny+d])/4;T[q]=t;if(t>this.Tm[q])this.Tm[q]=t}}
if(P){const w=this.w;for(let i=this.ix(x-w*2);i<=this.ix(x+w*1.2);i++)for(let j=0;j<NY;j++){const u=(i*D-x)*(this.vz||1),r=((u>0?u/.36:u/.86)/w)**2+((j*D-B-y)/(w/2))**2;if(r<7){const q=i*NY+j,t=W.Ts*(r<1?1.22-.2*r:1.02*Math.exp(-(Math.sqrt(r)-1)*1.35));if(T[q]<t){T[q]=t;if(t>this.Tm[q])this.Tm[q]=t}}}}
if(!P&&this.zeit&&!this.an&&this.w>2.5)this.w=Math.max(2.5,this.w-dt*6)}
// t8/5 nach EN 1011-2 (vereinfacht)
t85(Q){const d=this.c.t,T=this.T0,k=this.c.j==='T'?.67:.9,z3=(6700-5*T)*Q*(1/(500-T)-1/(800-T))*k,z2=(4300-4.3*T)*1e5*Q*Q/d/d*(1/(500-T)**2-1/(800-T)**2)*(this.c.j==='T'?.45:.9);return Math.max(z3,z2)}
// Messen an der Stelle i
mess(i){const{c}=this,o=i*NY,m=NY>>1,T_=c.j==='T',h=j=>this.h[o+j];let l=-1,r=-1;for(let j=0;j<NY;j++)if(this.la[o+j]>0){if(l<0)l=j;r=j}const q={i,da:l>=0&&!this.vo[o+m],lo:this.lo[i],uc:this.uc[i],bi:this.bi[i],si:this.si[i],re:this.re[i],wu:this.wu[i]};if(l<0)return q;q.b=(r-l)*D;if(T_){let a=0;for(let z=.1;z<20;z+=.1){let ok=1;for(let j=0;j<NY;j++)if(Math.abs(j*D-B)<=z&&h(j)<z-.02){ok=0;break}if(!ok)break;a=z}q.a=a;q.z1=Math.abs(l*D-B)*Math.SQRT2;q.z2=Math.abs(r*D-B)*Math.SQRT2;const yl=l*D-B,yr=r*D-B,zl=h(l),zr=h(r);let u=0;for(let j=l;j<=r;j++){const y=j*D-B,g=zl+(zr-zl)*(y-yl)/Math.max(.1,yr-yl);u=Math.max(u,h(j)-g)}q.ue=u}else{let u=-9,f=9;const hb=this.f.b/2;for(let j=l;j<=r;j++){u=Math.max(u,h(j));if(Math.abs(j*D-B)<=hb&&!this.vo[o+j])f=Math.min(f,h(j))}q.ue=Math.max(0,u);q.un=f<9&&!this.lo[i]?Math.max(0,-f):0}return q}
// Prüfung nach ISO 5817, vereinfacht. Rückgabe: Zeilen mit Messwert, Grenzen und Gruppe
pruef(){const{c}=this,T_=c.j==='T',t=c.t,a=c.a||0,A=20,E=NX-21,M=[];for(let i=A;i<=E;i++)M.push(this.mess(i));const mx=(f,F=()=>1)=>{let b=0,w=-1;for(const m of M)if(m.b!==undefined&&F(m)){const v=f(m);if(v>b){b=v;w=m.i}}return[b,w]},len=f=>{let n=0,w=-1;for(const m of M)if(f(m)){n++;if(w<0)w=m.i}return[n*D,w]},Z=[],grp=(v,L)=>v<=L[0]+.005?'B':v<=L[1]+.005?'C':v<=L[2]+.005?'D':'X',add=(k,nr,[v,w],L,e='mm')=>Z.push({k,nr,v,w,L,e,g:grp(v,L)}),mn=Math.min;
const fe=len(m=>!m.da&&!m.lo);if(fe[0]>1)add('fehlt','',fe,[0,0,0]);const n=M.length*D;
const lo=len(m=>m.lo);if(lo[0])add('loch',510,lo,[0,0,0]);
add('binde',401,len(m=>m.da&&m.bi>0),[0,0,c.t>=3?12:6]);
if(!T_)add('wurzel',402,len(m=>m.da&&!m.wu),[0,0,t>3?15:8]);
const bm=M.filter(m=>m.b).reduce((s,m)=>s+m.b,0)/Math.max(1,M.filter(m=>m.b).length);
if(T_){const g=M.filter(m=>m.a!==undefined).map(m=>m.a),am=g.reduce((s,v)=>s+v,0)/Math.max(1,g.length);this.am=am;if(a){let d=0,w=-1;const gl=(k)=>{let s=0,q=0;for(let j=-6;j<=6;j++){const m=M[k+j];if(m?.a!==undefined){s+=m.a;q++}}return q?s/q:0};M.forEach((m,k)=>{if(m.a===undefined)return;const v=a-gl(k);if(v>d){d=v;w=m.i}});add('amass',5213,[d,w],[.15,mn(1,.3+.1*a),mn(2,.3+.1*a)+.15])}add('uewoelb',503,mx(m=>m.ue),[mn(3,1+.1*bm),mn(4,1+.15*bm),mn(5,1+.25*bm)]);add('ungleich',512,mx(m=>Math.abs(m.z1-m.z2)),[1.5+.15*(a||4),2+.15*(a||4),2+.2*(a||4)])}
else{add('ueber',502,mx(m=>m.ue),[mn(5,1+.1*bm),mn(7,1+.15*bm),mn(10,1+.25*bm)]);add('unter',511,mx(m=>m.un||0),[mn(.5,.05*t),mn(1,.1*t),mn(2,.25*t)]);add('wurzue',504,mx(m=>m.re),[mn(3,1+.2*4),mn(4,1+.6*4),mn(5,1+4)])}
add('kerbe',5011,mx(m=>m.uc),t>3?[mn(.5,.05*t),mn(.5,.1*t),mn(1,.2*t)]:[0.05,.1*t,.2*t]);
const P=this.po.filter(p=>p[0]>A*D&&p[0]<E*D),po=P.reduce((b,p)=>p[2]*2>b[0]?[p[2]*2,this.ix(p[0])]:b,[0,-1]),pf=P.reduce((s,p)=>s+Math.PI*p[2]*p[2],0)/Math.max(1,n*bm)*100;this.pf=pf;if(P.length)add('poren',2011,po,[mn(3,.2*t)+.2,mn(4,.3*t)+.2,mn(5,.4*t)+.2]);if(P.length)add('porenfl',2012,[pf,po[1]],[1,1.5,2.5],'%');
if(this.si.some(v=>v)||c.p==='ele')add('schlacke',301,len(m=>m.si>0),[0,2,mn(t,8)]);
const k=this.lagen.at(-1)?.krater;if(k)add('krater',2025,[k[2]?k[1]:0,this.ix(k[0])],[0,mn(1,.1*t),mn(2,.2*t)]);
if(this.wo?.length)add('wolfram',3041,[this.wo.length,this.wo[0]],[0,0,0],'x');
const nl=this.lagen.filter(l=>l.t>.5),Ls=nl.map(l=>{const dxx=Math.max(1,l.x1-l.x0),v=dxx/l.t,I=l.Is/(l.tt||1),U=l.Us/(l.tt||1),Q=c.p==='gas'?0:VF[c.p].k*I*U/v/1000;return{I,U,v,Q,t85:this.t85(Q),Tz:l.Tz}});const o='BCDX';let g='B';for(const z of Z)if(o.indexOf(z.g)>o.indexOf(g))g=z.g;const sp=this.sp.length;return{Z,g,Ls,sp,bm,pf,am:this.am,win:this.biege(Z)}}
biege(Z){const o={B:0,C:0,D:.12,X:.4};let s=0;for(const z of Z){const f={binde:z.v>0?.35+z.v*.01:0,wurzel:z.v>0?.3+z.v*.01:0,loch:.9,fehlt:.9,schlacke:z.v>0?.2:0,poren:o[z.g],porenfl:o[z.g],kerbe:o[z.g],unter:o[z.g]}[z.k]||0;s=Math.max(s,f)}return s<.1?180:Math.round(cl(180*(1-s),15,150)/5)*5}}
// Richtwerte (Schweißanweisung) je Lage
const richt=c=>{const{p,j,t,ws,pos}=c,T_=j==='T',f=fuge(c),out=[];const a=c.a||Math.max(2,Math.round(t*.7*2)/2);
if(p==='mag'){const It=ip([[1.5,70],[2,92],[3,125],[4,155],[5,180],[6,205],[8,232],[10,245],[12,255]],t)*(ws==='al'?.85:ws==='crni'?.94:1),lim=pos==='PF'?140:pos==='PC'?185:400,dr=ws==='al'?1.2:t<=2?.8:t<=8?1:1.2,gas=ws==='al'?'I1':ws==='crni'?'M12':'M21';const mk=(I,A,pa={})=>{const sw=j=>j;I=sw(Math.min(I,lim));let jj=I/dr;if(jj>172&&jj<232&&!pa.egal)I=(jj<200?168:234)*dr;const d=I/dr<172?12:16,vD=Math.round(vorschub(I,dr,d*.85)*10)/10,Ir=stromMag(vD,dr,d*.85);const v=cl(Math.PI*dr*dr/4*vD*1000/A/60,1.6,14);return{vD,U:Math.round(Ug(Ir,dr,gas)*2)/2,dr,gas,g:dr>=1.2?14:dr<=.8?10:12,d,v:Math.round(v*6)/6,al:T_?8:5,be:0,y:0,pa:pos==='PF'?2:0,pf:1.2,...pa}};
if(T_){if(a<=5.4||pos==='PF')out.push(mk(It,a*a*1.13+1.2,pos==='PF'?{pa:a*.45,pf:1}:{}));else{const A=a*a*1.3/3;out.push(mk(It,A),mk(It,A,{y:-a*.42}),mk(It,A,{y:a*.42}))}}
else if(j==='I')out.push(mk(It*.86,t*(c.sp||0)+t*1.3+2.4));else{out.push(mk(ws==='al'?130:112,(c.sp||0)*3.2+7,{al:-3,pa:1,egal:1}));const R=Math.max(6,f.A+f.b*1.2-(c.sp||0)*3.2-7),n=Math.max(1,Math.ceil(R/(pos==='PF'?38:24)));for(let k=0;k<n;k++){const z=cl((k+1)/n,.3,1);out.push(mk(It,R/n,{pa:Math.max(.5,f.b*z*.5-4)*(1),pf:1.4}))}}return out}
if(p==='wig'){const pol=ws==='al'?'AC':'-',mk=(I,A,v,pa={})=>({I:Math.round(I/5)*5,pol,g:ws==='al'?9:8,d:2.5,v,zu:Math.round(A*v*10)/10,al:10,be:0,y:0,pa:0,pf:1.2,en:t>=3&&(j==='V'||ws==='al'&&T_)?.84:0,...pa}),k=ws==='al'?(T_&&t>2&&t<5?1.17:1.25):ws==='crni'?.88:1;if(T_)return[mk((36*t+26)*k*(pos==='PF'?.85:1),Math.min(a,4.5)**2*1.1,t<3?1.9:1.6)];if(j==='I')return[mk((35*t+(ws==='crni'&&t<2.5?19:14))*k*(1-.06*(c.sp||0)*t/2)*(pos==='PF'?.9:1),t*(c.sp||0)*1+2.4,t<3?1.9:1.5)];const R=f.A+f.b*1-9,n=Math.max(1,Math.ceil(R/14));return[mk(88*k,8.5,1.25),...Array.from({length:n},(_,i)=>mk(Math.min(150,88+t*5)*k,R/n,1.35,{pa:Math.max(.3,f.b*(i+1)/n*.5-3)}))]}
if(p==='ele'){const e=t<=3?2.5:t<=7?3.2:4,mk=(e,I,A,pa={})=>{const el=I*.335;return{e,I,typ:'R',pol:'-',d:e,v:cl(Math.round(el/A*10)/10,1.2,6),al:-10,be:0,y:0,pa:0,pf:1.1,...pa}},I0={2.5:80,3.2:120,4:165}[e]*(pos==='PF'?.85:1);if(T_){const n=a<=5?1:3,A=a*a*1.13/n;return Array.from({length:n},(_,i)=>mk(e,I0,A+(n<2?1:0),n>1?{y:[0,-a*.42,a*.42][i]}:{}))}if(j==='I')return[mk(e,I0,t*(c.sp||0)+t+2)];const R=Math.max(6,f.A+f.b*1.1-9),n=Math.max(1,Math.ceil(R/20));return[mk(2.5,75,(c.sp||0)*2+5.5),...Array.from({length:n},(_,i)=>mk(t<7?3.2:4,t<7?115:(ws==='crni'?146:155),R/n,{pa:Math.max(0,f.b*(i+1)/n*.5-3.5),pf:1.2}))]}
const du=t<=1?0:t<=2?1:t<=4?2:3;return[{du,fl:0,d:3.5,v:t<=1?2.3:t<=2?1.9:t<=3?1.9:1.5,zu:0,al:t<=3?20:-15,be:0,y:0,pa:0,pf:1,A:t*(c.sp||0)*.9+2+(T_?a*a*.9-2:0)}].map(r=>({...r,zu:Math.round(r.A*r.v*10)/10}))};
// Traktor: gleichmäßige Fahrt, liefert e für tick
const fahrt=(s,z,x0=4,x1=L-4)=>{const vz=Math.max(0,z-(s.vD?.22:.45)),x=Math.min(x1,x0+s.v*vz),w=s.pa?s.pa*Math.sin(2*Math.PI*(s.pf||1)*z):0;return{x,y:(s.y||0)+w,d:s.d,al:s.al,be:s.be,kr:x>=x1?.5:0,en:s.en&&x>x1-35?1-(1-s.en)*Math.min(1,(x-x1+35)/22):0,fertig:x>=x1&&vz>(x1-x0)/s.v+.8}};
return{L,NX,NY,D,B,WS,VF,GASE,EL,DU,Naht,fuge,richt,fahrt,stromMag,Ug,bogen,cl,ip}})();
if(typeof module!=='undefined')module.exports=SM;

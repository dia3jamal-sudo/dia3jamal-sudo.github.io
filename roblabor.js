/* three.js (MIT): 3d-lizenzen.txt */
(()=>{var Qt=Math.PI/180,_n=(i,t,e)=>Math.min(e,Math.max(t,i)),Ns=400,Us=25,Je=455,Ls=35,ts=420,gc=80,Ou=160,Oe=[[-170,170],[-190,45],[-120,156],[-185,185],[-120,120],[-350,350]],_c=[200,180,200,300,300,400],Gn=[0,-90,90,0,90,0],rn=(i,t)=>i.map((e,n)=>[0,1,2].map(s=>i[n][0]*t[0][s]+i[n][1]*t[1][s]+i[n][2]*t[2][s])),xc=i=>[0,1,2].map(t=>[0,1,2].map(e=>i[e][t])),Ps=(i,t)=>i.map(e=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]),ve=(i,t,e=1)=>i.map((n,s)=>n+t[s]*e),Pr=i=>Math.hypot(...i),Li=(i,t)=>Pr(ve(i,t,-1)),$a=i=>{let t=Math.cos(i),e=Math.sin(i);return[[1,0,0],[0,t,-e],[0,e,t]]},Is=i=>{let t=Math.cos(i),e=Math.sin(i);return[[t,0,e],[0,1,0],[-e,0,t]]},Ya=i=>{let t=Math.cos(i),e=Math.sin(i);return[[t,-e,0],[e,t,0],[0,0,1]]},Fu=[[0,0,1],[0,-1,0],[1,0,0]],vc=i=>{let t=Math.atan2(-i[2][0],Math.hypot(i[0][0],i[1][0]));return(Math.abs(Math.cos(t))<1e-6?[0,t,Math.atan2(-i[1][2],i[1][1])]:[Math.atan2(i[1][0],i[0][0]),t,Math.atan2(i[2][1],i[2][2])]).map(e=>e/Qt)},vp=(i,t,e)=>rn(rn(Ya(i*Qt),Is(t*Qt)),$a(e*Qt)),Os=vp(0,0,180),ne=i=>{let t=Ya(-i[0]*Qt),e=rn(t,Is(i[1]*Qt)),n=rn(t,Is((i[1]+i[2])*Qt)),s=Ps(t,[Us,0,Ns]),r=ve(s,Ps(e,[Je,0,0])),a=ve(r,Ps(n,[ts,0,Ls])),o=rn(rn(rn(n,$a(-i[3]*Qt)),Is(i[4]*Qt)),$a(-i[5]*Qt)),c=Ps(o,[1,0,0]);return{S:s,E:r,W:a,F:ve(a,c,gc),p:ve(a,c,gc+Ou),R:rn(o,Fu),z:c}},Cs=(i,t,e)=>(i+=360*Math.round((t-i)/360),i>e[1]&&(i-=360),i<e[0]&&(i+=360),i),es=(i,t,e)=>{let n=rn(t,xc(Fu)),s=Ps(n,[1,0,0]),r=ve(i,s,-(gc+Ou));if(Math.hypot(r[0],r[1])<30)return{f:"achse"};let a=Cs(-Math.atan2(r[1],r[0])/Qt,e[0],Oe[0]),o=Math.hypot(r[0],r[1])-Us,c=r[2]-Ns,l=Math.hypot(o,c),h=Math.hypot(ts,Ls),d=Math.atan2(Ls,ts),u=(Je*Je+l*l-h*h)/(2*Je*l);if(Math.abs(u)>1)return{f:"weit"};let f=Math.atan2(c,o)+Math.acos(u),_=Math.atan2(c-Je*Math.sin(f),o-Je*Math.cos(f))-d,y=Cs(-f/Qt,e[1],Oe[1]),m=Cs(-_/Qt-y,e[2],Oe[2]),p=rn(xc(rn(Ya(-a*Qt),Is((y+m)*Qt))),n),S=Math.hypot(p[1][0],p[2][0]),E;if(S<1e-4){let b=Math.atan2(p[2][1],p[1][1])/Qt;E=[[e[3],p[0][0]>0?0:180,Cs(-b-e[3],e[5],Oe[5])]]}else E=[1,-1].map(b=>[Cs(Math.atan2(-p[1][0]*b,-p[2][0]*b)/Qt,e[3],Oe[3]),Math.atan2(S*b,p[0][0])/Qt,Cs(Math.atan2(-p[0][1]*b,p[0][2]*b)/Qt,e[5],Oe[5])]);let w=E.map(b=>[a,y,m,...b]);w.sort((b,g)=>Cu(b,e)-Cu(g,e));let A=w.find(b=>b.every((g,T)=>g>=Oe[T][0]-1e-6&&g<=Oe[T][1]+1e-6));return A?{q:A,s:S}:{f:"grenze",a:w[0].findIndex((b,g)=>b<Oe[g][0]||b>Oe[g][1])}},Cu=(i,t)=>i.reduce((e,n,s)=>e+Math.abs(n-t[s]),0)+(i[4]*t[4]<0&&Math.abs(t[4])>3?40:0),yp=(i,t)=>{let e=rn(xc(i),t),n=Math.acos(_n((e[0][0]+e[1][1]+e[2][2]-1)/2,-1,1));if(n<1e-6)return{w:0,k:[0,0,1]};if(Math.PI-n<.001){let r=[0,1,2].map(o=>Math.sqrt(Math.max(0,(e[o][o]+1)/2))),a=r.indexOf(Math.max(...r));return{w:n,k:[0,1,2].map(o=>o===a?r[a]:(e[a][o]+e[o][a])/(4*r[a]))}}let s=2*Math.sin(n);return{w:n,k:[(e[2][1]-e[1][2])/s,(e[0][2]-e[2][0])/s,(e[1][0]-e[0][1])/s]}},Pu=(i,t)=>{let e=Math.cos(t),n=Math.sin(t),s=1-e,[r,a,o]=i;return[[e+r*r*s,r*a*s-o*n,r*o*s+a*n],[a*r*s+o*n,e+a*a*s,a*o*s-r*n],[o*r*s-a*n,o*a*s+r*n,e+o*o*s]]},Bu=(i,t,e)=>{if(i<=0)return 0;if(i>=t)return 1;let n=1/(t-e);return i<e?n*i*i/2/e:i>t-e?1-n*(t-i)*(t-i)/2/e:n*(i-e/2)},Mp=(i,t,e)=>{let n=ve(t,i,-1),s=ve(e,i,-1),r=[n[1]*s[2]-n[2]*s[1],n[2]*s[0]-n[0]*s[2],n[0]*s[1]-n[1]*s[0]],a=Pr(r);if(a<1)return null;let o=Pr(n)**2,c=Pr(s)**2,l=(E,w)=>[E[1]*w[2]-E[2]*w[1],E[2]*w[0]-E[0]*w[2],E[0]*w[1]-E[1]*w[0]],h=ve(l(s,r).map(E=>E*o*-1),l(n,r).map(E=>E*c),1).map(E=>-E/(2*a*a)),d=ve(i,h),u=ve(i,d,-1),f=Pr(u),_=u.map(E=>E/f),y=r.map(E=>E/a),m=l(y,_),p=E=>{let w=ve(E,d,-1),A=Math.atan2(w[0]*m[0]+w[1]*m[1]+w[2]*m[2],w[0]*_[0]+w[1]*_[1]+w[2]*_[2]);return A<0?A+2*Math.PI:A},S=p(e);return{L:S*f,p:E=>ve(ve(d,_,f*Math.cos(S*E)),m,f*Math.sin(S*E))}},Iu=(i,t,e,n)=>{let s=Math.max(...i.map((l,h)=>Math.abs(t[h]-l)/(_c[h]*e))),r=Math.min(.25,Math.max(s,.02)),a=s+r,o=l=>{let h=Bu(l,a,Math.min(r,a/2));return i.map((d,u)=>d+(t[u]-d)*h)},c=1;if(n){let l=0,h=ne(i).p;for(let d=1;d<=40;d++){let u=ne(o(a*d/40)).p;l=Math.max(l,Li(u,h)/(a/40)),h=u}c=Math.max(1,l/250)}return{T:a*c,q:l=>o(l/c),e:t}},Lu=(i,t,e,n,s)=>{let r=ne(i),a=yp(r.R,t.R),o,c;if(s){let _=Mp(r.p,s,t.p);if(!_)return{f:"kreis"};o=_.L,c=_.p}else o=Li(r.p,t.p),c=_=>ve(r.p,ve(t.p,r.p,-1),_);e=n?Math.min(e,250):e;let l=Math.max(o/e,a.w/Qt/120,.01),h=Math.min(.2,l),d=l+h,u=Math.max(12,Math.ceil(o/12),Math.ceil(a.w/Qt/3)),f=[i];for(let _=1;_<=u;_++){let y=_/u,m=es(c(y),rn(r.R,Pu(a.k,a.w*y)),f[_-1]);if(m.f)return{f:m.f,a:m.a};if(m.q.some((p,S)=>Math.abs(p-f[_-1][S])>28))return{f:"sing"};f.push(m.q)}return{T:d,e:f[u],q:_=>{let y=Bu(_,d,Math.min(h,d/2));if(y>=1)return f[u];let m=Math.min(u-1,Math.floor(y*u));return es(c(y),rn(r.R,Pu(a.k,a.w*y)),f[m]).q||f[m]}}},Cn=60,ni=25,gn=[550,-330],Ds=[600,0],We=[-50,650],Du=[430,285],Ir=90,yc=35,mc=[["band",470,630,-1150,-285,-60,100],["bandende",480,620,-285,-272,-60,140],["tisch",470,730,-120,120,-500,100],["palette",370,670,225,435,-500,100],["maschine",-330,-250,500,1e3,-500,900],["maschine",150,230,500,1e3,-500,900],["maschine",-330,230,500,1e3,800,980],["maschine",-330,230,960,1e3,-500,900],["maschine",-330,230,500,1e3,-500,60],["spannstock",-130,30,590,710,60,100],["spannstock",-120,-84,615,685,100,120],["spannstock",-16,20,615,685,100,120]],Nu=(i,t,e)=>{let n=i[0]-_n(i[0],e[1],e[2]),s=i[1]-_n(i[1],e[3],e[4]),r=i[2]-_n(i[2],e[5],e[6]);return n*n+s*s+r*r<t*t||n===0&&s===0&&r===0};var qa=class{constructor(){this.reset(0)}reset(t){this.q=[...Gn],this.out=[0,0,1,0,0],this.teile=[],this.gr=0,this.halt=null,this.m={z:"bereit",t:0,tuer:0,f:0},this.seg=[],this.lauf=null,this.zeit=0,this.mel=[],this.auf=t,this.max=t===2||t===3?1:t===4?6:t===6?3:t===0?99:t===1||t===5?0:1,this.gel=0,this.tb=.4,this.spur=[],this.crash=null,this.not=!1,this.pc=0,this.tacho=0,this.ziele=[0,0,0],this.fertig=null,this.lp=ne(this.q).p,this.fehlz=0}melde(t,e={},n="e"){this.mel[0]?.k===t&&!this.mel[0].ok&&JSON.stringify(this.mel[0].x)===JSON.stringify(e)||(this.mel.unshift({k:t,x:e,s:n,ok:n==="i",t:this.zeit}),this.mel.length>40&&this.mel.pop(),n==="e"&&(this.seg=[],this.lauf&&(this.fehlz++,this.lauf=null)))}get offen(){return this.mel.some(t=>!t.ok)}in(t){return[0,this.teile.some(e=>!e.h&&e.o==="band"&&e.y>=gn[1]-.5),!!this.halt,this.m.z==="bereit",this.m.z==="fertig",this.tuerzu!==!1][t]?1:0}stuetze(t,e,n,s){let r=[-500,"boden"];for(let a of mc)a[0]!=="bandende"&&t>a[1]-5&&t<a[2]+5&&e>a[3]-5&&e<a[4]+5&&a[6]<=n+1&&a[6]>r[0]&&a[6]<=100&&(r=[a[6],a[0]]);this.auf===5&&t>500&&t<720&&Math.abs(e)<90&&n>103&&(r=[104,"tisch"]);for(let a of this.teile)a!==s&&!a.h&&Math.hypot(a.x-t,a.y-e)<30&&a.z+Cn<=n+1&&a.z+Cn>r[0]&&(r=[a.z+Cn,a.o]);return r}setzOut(t,e){if(e=e?1:0,this.out[t]!==e){if(this.out[t]=e,t===1&&this.greif(e),t===3){let n=this.vise(1);n&&(n.spann=e,!e&&this.m.z==="fertig"&&(this.m.z="bereit"))}t===4&&e&&this.mstart()}}vise(t){return this.teile.find(e=>(t||!e.h)&&Math.hypot(e.x-We[0],e.y-We[1])<12&&Math.abs(e.z-100)<2)}imRaum(){let t=ne(this.q);return[t.p,t.F,t.W].some(e=>e[1]>470&&e[0]>-330&&e[0]<230&&e[2]<900)}mstart(){let t=this.vise();if(this.m.z!=="bereit")return this.melde("mbusy");if(!t||!t.spann)return this.melde("mleer");if(t.f)return this.melde("mfertig",{},"w");if(this.imRaum())return this.melde("mrobot");this.m.z="laeuft",this.m.t=0}greif(t){let e=ne(this.q);if(t){this.gz=0;let n=null;for(let s of this.teile){let r=Math.hypot(s.x-e.p[0],s.y-e.p[1]);!s.h&&r<14&&e.p[2]>s.z+8&&e.p[2]<s.z+Cn-4&&e.z[2]<-.99&&(n=s)}n?(n.h=!0,n.d=n.z-e.p[2],n.dx=n.x-e.p[0],n.dy=n.y-e.p[1],n.o="greifer",this.halt=n):this.leer=this.zeit}else if(this.halt){let n=this.halt,s=this.stuetze(n.x,n.y,n.z+3,n),r=n.z-s[0];n.h=!1,this.halt=null,n.z=s[0],n.o=s[1],s[1]==="boden"?(n.weg=1,this.melde("boden")):r>8&&this.melde("fall",{h:Math.round(r)},"w")}}koll(t){let e=ne(t),n=[e.R[0][1],e.R[1][1],e.R[2][1]],s=this.halt?27:this.out[1]?6:38,r=[[e.E,95,1],[ve(e.E,ve(e.W,e.E,-1),.5),62,1],[e.W,58,1],[e.F,40,1],[ve(e.F,e.z,55),46,1],...[-1,1].flatMap(a=>[[ve(ve(e.p,n,a*s),e.z,10),5],[ve(ve(e.p,n,a*s),e.z,-45),7]])];for(let[a,o]of r){if(a[2]<-500+o)return"boden";for(let c of mc)if(Nu(a,o,c))return c[0];if(this.m.tuer>.05&&a[1]+o>488&&a[1]<520&&a[0]>-250&&a[0]<150)return"mtuer"}for(let a of this.teile)if(!(a.h||a.weg)){for(let o=5;o<r.length;o+=2){let c=r[o][0];if(Math.hypot(c[0]-a.x,c[1]-a.y)<ni+4&&c[2]<a.z+Cn-1&&c[2]>a.z-5)return"teil"}if(Math.hypot(r[4][0][0]-a.x,r[4][0][1]-a.y)<62&&r[4][0][2]-40<a.z+Cn)return"teil"}if(this.halt){let a=this.halt,o=[e.p[0]+a.dx,e.p[1]+a.dy,e.p[2]+a.d];for(let[c,l]of[[0,0],[ni-2,0],[2-ni,0],[0,ni-2],[0,2-ni]])for(let h of[1.5,Cn-2])for(let d of mc)if(Nu([o[0]+c,o[1]+l,o[2]+h],.1,d))return d[0];for(let c of this.teile)if(!c.h&&!c.weg&&Math.hypot(c.x-o[0],c.y-o[1])<2*ni-2&&o[2]<c.z+Cn-1.5&&o[2]+Cn>c.z+1.5)return"teil"}return null}setQ(t,e){if(this.halt?.spann&&Li(ne(t).p,ne(this.q).p)>.2)return this.melde("gspann"),!1;let n=this.koll(t);if(n&&!this.koll(this.q))return this.crash=n,this.melde("koll",{o:n}),!1;if(n&&ne(t).p[2]<ne(this.q).p[2]-.001&&this.koll(this.q))return!1;this.q=t;let s=ne(t);if(this.halt){let r=this.halt;r.x=s.p[0]+r.dx,r.y=s.p[1]+r.dy,r.z=s.p[2]+r.d}return this.tacho=e>0?Li(s.p,this.lp)/e:0,this.lp=s.p,!0}jog(t,e,n,s,r,a){if(this.offen||this.not||this.lauf)return"gesperrt";let o;if(t==="a"){if(o=[...this.q],o[e]+=n*(a||_c[e]*.18*r*s),o[e]<Oe[e][0]||o[e]>Oe[e][1])return o[e]=_n(o[e],...Oe[e]),this.setQ(o,s),"grenze";let c=Li(ne(o).p,ne(this.q).p)/s;!a&&c>250&&(o=this.q.map((l,h)=>l+(o[h]-l)*250/c))}else{let c=ne(this.q),l=c.p,h=c.R;if(e<3){let f=[0,0,0];f[e]=n*(a||250*r*s),l=ve(l,t==="t"?Ps(h,f):f)}else{let f=n*(a||45*r*s)*Qt,_=[Ya,Is,$a][e-3](f);h=t==="t"?rn(h,_):rn(_,h)}let d=es(l,h,this.q);if(d.f)return d.f;if(Math.max(...d.q.map((f,_)=>Math.abs(f-this.q[_])/(a?1e9:_c[_]*s)))>1.6)return"sing";o=d.q}return this.setQ(o,s)?null:"koll"}hin(t,e,n=.3){if(this.offen||this.not||this.lauf)return"gesperrt";let s=e==="lin"?Lu(this.q,{p:t.p,R:t.R},250,1):Iu(this.q,t.q,n,1);return s.f?(this.melde(s.f,{a:s.a}),s.f):(s.t=0,this.seg=[s],null)}start(t,e,n){this.pg=t,this.pt=e,this.opt=n;let s=Sp(t,e);return s?(this.melde(s.k,{z:s.z+1,...s}),!1):(this.lauf={st:[],w:0,ein:n.einzel},(this.pc>=t.length||!this.weiter)&&(this.pc=0,this.stapel=[],this.t0=this.zeit,this.auf===5&&(this.spur=[])),this.lauf.st=this.stapel||[],this.weiter=!0,this.neu=!0,this.fertig=null,!0)}stopp(){this.lauf=null}rueck(){this.lauf=null,this.weiter=!1,this.pc=0,this.stapel=[],this.seg=[]}vers(t){let e=this.lauf.st.filter(r=>r.n!==void 0),n=e.at(-1)?.i||0,s=e.at(-2)?.i||0;return[0,1,2].map(r=>(t.vi?.[r]||0)*n+(t.vj?.[r]||0)*s)}plan(t,e){let n=this.pt[t.p],s=this.vers(t),r=this.opt.t1;if(t.k==="ptp"){let a=n.q;if(s.some(o=>o)){let o=es(ve(n.p,s),n.R,n.q);if(o.f)return o;a=o.q}return Iu(e,a,t.v/100,r)}return Lu(e,{p:ve(n.p,s),R:n.R},t.v,r,t.k==="circ"?ve(this.pt[t.h].p,s):null)}bew(t){return t&&(t.k==="ptp"||t.k==="lin"||t.k==="circ")}schalte(){let t=this.lauf,e=0;for(;this.lauf&&e++<400;){if(this.pc>=this.pg.length){this.lauf=null,this.weiter=!1,this.fertig={t:this.zeit-this.t0};return}let n=this.pg[this.pc];if(this.bew(n)){if(!this.neu){if(this.neu=!0,this.pc++,t.ein){this.lauf=null;return}continue}let s=this.plan(n,this.q);if(s.f)return this.melde(s.f,{a:s.a,z:this.pc+1});s.t=0,s.c=n,this.seg=[s],this.neu=!1;return}if(n.k==="wt"){if(t.w+=this.dt,t.w<n.t)return;t.w=0,this.pc++}else if(n.k==="in"){if(this.in(n.n)!==n.v){t.w+=this.dt;return}t.w=0,this.pc++}else if(n.k==="out"){if(!t.aus&&(t.aus=1,this.setzOut(n.n,n.v),!this.lauf)||(t.w+=this.dt,n.n===1&&t.w<.3))return;t.w=0,t.aus=0,this.pc++}else if(n.k==="loop")t.st.push({n:n.n,i:0,a:this.pc}),this.pc++;else if(n.k==="if")this.in(n.n)===n.v?(t.st.push({if:1}),this.pc++):this.pc=Mc(this.pg,this.pc)+1;else if(n.k==="end"){let s=t.st.at(-1);s&&s.n!==void 0&&++s.i<s.n?this.pc=s.a+1:(t.st.pop(),this.pc++)}if(this.stapel=t.st,t.ein){this.lauf=null;return}}}fahre(t){if(!this.seg.length)return;let e=this.seg[0];e.t+=t;let n=e.q(e.t),s=e.c;if(s?.z&&!this.seg[1]&&this.lauf&&!this.lauf.ein&&!e.pr){let r=this.pg[this.pc+1];if(this.bew(r)){if(Li(ne(n).p,ne(e.e).p)<s.z&&e.t>e.T*.5){let a=this.plan(r,e.e);a.f?e.pr=1:(a.t=0,a.c=r,this.seg.push(a),this.pc++)}}else e.pr=1}if(this.seg[1]){let r=this.seg[1];r.t+=t;let a=r.q(r.t);n=n.map((o,c)=>o+a[c]-e.e[c]),n.some((o,c)=>o<Oe[c][0]||o>Oe[c][1])&&(n=n.map((o,c)=>_n(o,...Oe[c])))}this.setQ(n,t)&&e.t>=e.T&&this.seg.shift()}takt(t,e=1){this.dt=t,this.zeit+=t;let n=this.m;if(n.z==="laeuft"&&(n.t+=t,n.tuer=_n(n.t<1?n.t:n.t>4.5?5.5-n.t:1,0,1),this.imRaum()&&n.tuer<.95&&n.t<1&&(n.z="bereit",n.tuer=0,this.melde("mrobot")),n.t>=5.5)){n.z="fertig",n.tuer=0;let r=this.vise();r&&(r.f=1)}if(this.out[2]){this.gel<this.max&&!this.teile.some(r=>r.o==="band"&&!r.h&&r.y<-560)&&(this.tb-=t)<=0&&(this.teile.push({x:gn[0],y:-1100,z:100,o:"band",id:this.gel++}),this.tb=.6);for(let r of this.teile)r.o==="band"&&!r.h&&Math.abs(r.x-gn[0])<60&&r.y<gn[1]&&!this.teile.some(a=>a!==r&&!a.h&&a.o==="band"&&a.y>r.y&&a.y-r.y<120)&&(r.y=Math.min(gn[1],r.y+t*260))}(this.not||this.offen)&&(this.seg=[],this.lauf=null);let s=this.lp;this.seg.length?this.fahre(t*e):this.tacho*=.6,this.lauf&&!this.seg.length&&this.schalte(),this.lauf&&this.auf===5&&Li(s,this.lp)>.01&&this.spur.push([...this.lp,this.tacho]),this.auf===1&&Lr.forEach((r,a)=>{!this.ziele[a]&&Li(r,this.lp)<4&&(this.ziele[a]=1)})}},Lr=[[540,-70,190],[600,0,160],[660,70,220]],ns={z:125,p:[[540,-60],[640,-60],[700,0],[640,60],[540,60]]},Mc=(i,t)=>{let e=0;for(let n=t;n<i.length;n++)if((i[n].k==="loop"||i[n].k==="if")&&e++,i[n].k==="end"&&--e===0)return n;return i.length},Sp=(i,t)=>{if(!i.length)return{k:"leer",z:0};let e=0;for(let n=0;n<i.length;n++){let s=i[n];if(["ptp","lin","circ"].includes(s.k)&&!t[s.p])return{k:"punkt",z:n,p:s.p};if(s.k==="circ"&&!t[s.h])return{k:"punkt",z:n,p:s.h};if((s.k==="loop"||s.k==="if")&&e++,s.k==="end"&&--e<0)return{k:"endzuviel",z:n}}return e?{k:"endfehlt",z:i.length-1}:null},bp=i=>{let t=ns.p,e=(s,r)=>{let a=[r[0]-s[0],r[1]-s[1]],o=_n(((i[0]-s[0])*a[0]+(i[1]-s[1])*a[1])/(a[0]**2+a[1]**2),0,1);return Math.hypot(i[0]-s[0]-a[0]*o,i[1]-s[1]-a[1]*o)},n=i[0]>=640?Math.abs(Math.hypot(i[0]-640,i[1])-60):1e9;return Math.min(e(t[0],t[1]),e(t[3],t[4]),e(t[4],t[0]),n)},ii=(i,t=0)=>[Du[0]+i%3*Ir,Du[1]+Math.floor(i/3)*Ir],Za=i=>{let t=i.teile,e=[0,1,2,3,4,5].map(ii),n=(s,r,a=8)=>!s.h&&Math.hypot(s.x-r[0],s.y-r[1])<=a;switch(i.auf){case 1:return i.ziele.every(s=>s);case 2:return t.some(s=>n(s,Ds,10)&&s.z===100);case 3:return t.some(s=>s.f&&n(s,e[0])&&s.z===100);case 4:return e.every(s=>t.some(r=>n(r,s)));case 6:return e.slice(0,3).every(s=>t.some(r=>r.f&&n(r,s)));case 5:{if(!i.fertig||i.spur.length<20)return!1;let s=i.spur.filter(a=>Math.abs(a[2]-ns.z)<6),r=[...ns.p];for(let a=1;a<4;a++)r.push([540+a*25,-60],[540+a*25,60]);for(let a of[-60,-30,30,60])r.push([640+60*Math.cos(a*Qt),60*Math.sin(a*Qt)]);return r.push([540,0]),r.every(a=>s.some(o=>Math.hypot(o[0]-a[0],o[1]-a[1])<4))&&!s.some(a=>bp(a)>4)}}return!1},Pn=(i,t=Gn,e=Os)=>{let n=es(i,e,t);if(n.f)throw Error("Punkt "+i+" "+n.f);return{p:[...i],R:e.map(s=>[...s]),q:n.q}},Uu=()=>{let i=ne(Gn);return{p:i.p,R:i.R,q:[...Gn]}},zu=i=>{let t={HOME:Uu()},e=100+yc,n=250,s=(u,f,_,y,m)=>(t[u]=Pn([f,_,y],m),u),r=(u,f=0,_=100,y={})=>({k:"ptp",p:u,v:_,z:f,...y}),a=(u,f=400,_=0,y={})=>({k:"lin",p:u,v:f,z:_,...y}),o=(u,f)=>({k:"out",n:u,v:f}),c=(u,f)=>({k:"in",n:u,v:f});s("BAND_OBEN",...gn,e+n-100),s("BAND",...gn,e);let l=[c(1,1),a("BAND",300),o(1,1),c(2,1),a("BAND_OBEN",800,40)];if(i===2)return s("TISCH_OBEN",...Ds,e+150),s("TISCH",...Ds,e),{pt:t,pg:[r("HOME"),r("BAND_OBEN"),...l,r("TISCH_OBEN",40),a("TISCH",300),o(1,0),a("TISCH_OBEN",800,40),r("HOME")]};let h=[-90,-90,90,0,90,0],d=()=>{s("MITTE",320,230,420),s("MASCH_VOR",-50,400,360,h),s("MASCH_OBEN",We[0],We[1],e+90,h),s("MASCH",We[0],We[1],e,h)};if(i===3||i===6){d(),s("PAL_OBEN",...ii(0),e+170),s("PAL",...ii(0),e);let u=i===6?{vi:[Ir,0,0]}:{},f=[r("BAND_OBEN",i===6?60:0),...l,c(3,1),r("MASCH_VOR",60),a("MASCH_OBEN",600,20),a("MASCH",250),o(3,1),o(1,0),a("MASCH_OBEN",600,20),a("MASCH_VOR",900),o(4,1),c(4,1),o(4,0),a("MASCH_OBEN",600,20),a("MASCH",250),o(1,1),o(3,0),a("MASCH_OBEN",600,20),a("MASCH_VOR",900),r("MITTE",80),r("PAL_OBEN",40,100,u),a("PAL",300,0,u),o(1,0),a("PAL_OBEN",800,40,u)];return{pt:t,pg:i===6?[r("HOME"),{k:"loop",n:3},...f,{k:"end"},r("HOME")]:[r("HOME"),...f,r("HOME")]}}if(i===4){s("PAL_OBEN",...ii(0),e+170),s("PAL",...ii(0),e);let u={vi:[Ir,0,0],vj:[0,Ir,0]};return{pt:t,pg:[r("HOME"),{k:"loop",n:2},{k:"loop",n:3},r("BAND_OBEN",60),...l,r("PAL_OBEN",40,100,u),a("PAL",300,0,u),o(1,0),a("PAL_OBEN",800,40,u),{k:"end"},{k:"end"},r("HOME")]}}if(i===5){delete t.BAND,delete t.BAND_OBEN;let u=ns.p;return s("START_OBEN",...u[0],220),u.forEach((f,_)=>s("B"+(_+1),...f,ns.z)),{pt:t,pg:[r("HOME"),o(1,1),r("START_OBEN"),a("B1",250),a("B2",150),{k:"circ",h:"B3",p:"B4",v:150,z:0},a("B5",150),a("B1",150),a("START_OBEN",400),r("HOME"),o(1,0)]}}return{pt:{HOME:Uu()},pg:[r("HOME")]}};var Vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sd=0,nh=1,bd=2;var ps=1,Td=2,hr=3,Xi=0,tn=1,On=2,ms=0,ur=1,ih=2,sh=3,rh=4,wd=5;var gs=100,Ed=101,Ad=102,Rd=103,Cd=104,Pd=200,Id=201,Ld=202,Dd=203,ah=204,oh=205,Nd=206,Ud=207,Od=208,Fd=209,Bd=210,zd=211,kd=212,Gd=213,Hd=214,Ao=0,Ro=1,Co=2,js=3,Po=4,Io=5,Lo=6,Do=7,hl=0,Vd=1,Wd=2,di=0,lh=1,ch=2,hh=3,xa=4,uh=5,dh=6,fh=7;var ph=300,Ri=301,$i=302,va=303,ya=304,ls=1e3,ai=1001,No=1002,De=1003,ul=1004;var mh=1005;var fn=1006,Xd=1007;var _s=1008;var yn=1009,gh=1010,_h=1011,dr=1012,dl=1013,Yn=1014,Rn=1015,Zn=1016,fl=1017,pl=1018,xs=1020,xh=35902,vh=35899,yh=1021,Mh=1022,Jn=1023,oi=1026,fi=1027,ml=1028,gl=1029,qi=1030,_l=1031;var xl=1033,Ma=33776,Sa=33777,ba=33778,Ta=33779,vl=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,Tl=37492,wl=37496,El=37488,Al=37489,wa=37490,Rl=37491,Cl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Ol=37815,Fl=37816,Bl=37817,zl=37818,kl=37819,Gl=37820,Hl=37821,Vl=36492,Wl=36494,Xl=36495,$l=36283,ql=36284,Ea=36285,Yl=36286;var Wr=2300,Uo=2301,wo=2302,Yc=2303,Zc=2400,Jc=2401,Kc=2402;var $d=3200;var Aa=0,qd=1,Ci="",Qe="srgb",Xr="srgb-linear",$r="linear",ae="srgb";var Eo=7680;var Yd=519,Zd=512,Jd=513,Kd=514,Sh=515,jd=516,Qd=517,bh=518,Th=519,tf=35044;var wh="300 es",Ln=2e3,Qs=2001;function Tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wp.Float16Array=Float16Array);function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=qr("canvas");return i.style.display="block",i}var ku={},tr=null;function Eh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=nf(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=nf(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in ku||(ku[t]=!0,Dt(...i))}function sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rf={[Ao]:Ao,[Co]:Lo,[Po]:Po,[js]:Io,[Ro]:Ro,[Lo]:Co,[Do]:Do,[Io]:js},$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gu=1234567,kr=Math.PI/180,er=180/Math.PI;function fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function Ah(i,t){return(i%t+t)%t}function Ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rp(i,t,e){return i!==t?(e-i)/(t-i):0}function Gr(i,t,e){return(1-e)*i+e*t}function Cp(i,t,e,n){return Gr(i,t,1-Math.exp(-e*n))}function Pp(i,t=1){return t-Math.abs(Ah(i,t*2)-t)}function Ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Np(i,t){return i+Math.random()*(t-i)}function Up(i){return i*(.5-Math.random())}function Op(i){i!==void 0&&(Gu=i);let t=Gu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fp(i){return i*kr}function Bp(i){return i*er}function zp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ra(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*f,o*h,o*l);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function of(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ch={DEG2RAD:kr,RAD2DEG:er,generateUUID:fr,clamp:Gt,euclideanModulo:Ah,mapLinear:Ap,inverseLerp:Rp,lerp:Gr,damp:Cp,pingpong:Pp,smoothstep:Ip,smootherstep:Lp,randInt:Dp,randFloat:Np,randFloatSpread:Up,seededRandom:Op,degToRad:Fp,radToDeg:Bp,isPowerOfTwo:zp,ceilPowerOfTwo:kp,floorPowerOfTwo:Ra,setQuaternionFromProperEuler:Gp,normalize:of,denormalize:af},Uh=class Uh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uh.prototype.isVector2=!0;var St=Uh,wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||c!==u||l!==f||h!==_){let m=c*u+l*f+h*_+d*y;m<0&&(u=-u,f=-f,_=-_,y=-y,m=-m);let p=1-o;if(m<.9995){let S=Math.acos(m),E=Math.sin(S);p=Math.sin(p*S)/E,o=Math.sin(o*S)/E,c=c*p+u*o,l=l*p+f*o,h=h*p+_*o,d=d*p+y*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+_*o,d=d*p+y*o;let S=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=S,l*=S,h*=S,d*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+c*f-l*u,t[e+1]=c*_+h*u+l*d-o*f,t[e+2]=l*_+h*f+o*u-c*d,t[e+3]=h*_-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d+u*f*_;break;case"YZX":this._x=u*h*d+l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d-u*f*_;break;case"XZY":this._x=u*h*d-l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d+u*f*_;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oh=class Oh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oh.prototype.isVector3=!0;var I=Oh,Sc=new I,Hu=new wn,Fh=class Fh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],y=s[0],m=s[3],p=s[6],S=s[1],E=s[4],w=s[7],A=s[2],b=s[5],g=s[8];return r[0]=a*y+o*S+c*A,r[3]=a*m+o*E+c*b,r[6]=a*p+o*w+c*g,r[1]=l*y+h*S+d*A,r[4]=l*m+h*E+d*b,r[7]=l*p+h*w+d*g,r[2]=u*y+f*S+_*A,r[5]=u*m+f*E+_*b,r[8]=u*p+f*w+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fh.prototype.isMatrix3=!0;var Bt=Fh,bc=new Bt,Vu=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let i={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xr]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:Vu,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Vu,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var jt=Hp();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=qr("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tc(s[a].image)):r.push(Tc(s[a]))}else r=Tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Wp=0,wc=new I,pn=class i extends $n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,s=ai,r=fn,a=_s,o=Jn,c=yn,l=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=fr(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=ph;pn.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Gt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],_=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,w=(f+1)/2,A=(p+1)/2,b=(h+u)/4,g=(d+y)/4,T=(_+m)/4;return E>w&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=g/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=T/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-_)*(m-_)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(d-y)/S,this.z=(u-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var be=Bh,Fo=class extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cl=class cl{constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,_,y,m)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,_,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+_*l,e[5]=u-y*l,e[9]=-o*c,e[2]=y-u*l,e[6]=_+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,_=l*h,y=l*d;e[0]=u+y*o,e[4]=_*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=y+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,_=l*h,y=l*d;e[0]=u-y*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=c*h,e[4]=_*l-f,e[8]=u*l+y,e[1]=c*d,e[5]=y*l+u,e[9]=f*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,_=o*c,y=o*l;e[0]=c*h,e[4]=y-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+_,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*c,f=a*l,_=o*c,y=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,$p)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Di.crossVectors(n,Sn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Di.crossVectors(n,Sn)),Di.normalize(),Ja.crossVectors(Sn,Di),s[0]=Di.x,s[4]=Ja.x,s[8]=Sn.x,s[1]=Di.y,s[5]=Ja.y,s[9]=Sn.y,s[2]=Di.z,s[6]=Ja.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],y=n[6],m=n[10],p=n[14],S=n[3],E=n[7],w=n[11],A=n[15],b=s[0],g=s[4],T=s[8],F=s[12],C=s[1],B=s[5],k=s[9],U=s[13],H=s[2],Z=s[6],tt=s[10],$=s[14],nt=s[3],j=s[7],it=s[11],ht=s[15];return r[0]=a*b+o*C+c*H+l*nt,r[4]=a*g+o*B+c*Z+l*j,r[8]=a*T+o*k+c*tt+l*it,r[12]=a*F+o*U+c*$+l*ht,r[1]=h*b+d*C+u*H+f*nt,r[5]=h*g+d*B+u*Z+f*j,r[9]=h*T+d*k+u*tt+f*it,r[13]=h*F+d*U+u*$+f*ht,r[2]=_*b+y*C+m*H+p*nt,r[6]=_*g+y*B+m*Z+p*j,r[10]=_*T+y*k+m*tt+p*it,r[14]=_*F+y*U+m*$+p*ht,r[3]=S*b+E*C+w*H+A*nt,r[7]=S*g+E*B+w*Z+A*j,r[11]=S*T+E*k+w*tt+A*it,r[15]=S*F+E*U+w*$+A*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],y=t[7],m=t[11],p=t[15],S=c*f-l*u,E=o*f-l*d,w=o*u-c*d,A=a*f-l*h,b=a*u-c*h,g=a*d-o*h;return e*(y*S-m*E+p*w)-n*(_*S-m*A+p*b)+s*(_*E-y*A+p*g)-r*(_*w-y*b+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],y=t[13],m=t[14],p=t[15],S=e*o-n*a,E=e*c-s*a,w=e*l-r*a,A=n*c-s*o,b=n*l-r*o,g=s*l-r*c,T=h*y-d*_,F=h*m-u*_,C=h*p-f*_,B=d*m-u*y,k=d*p-f*y,U=u*p-f*m,H=S*U-E*k+w*B+A*C-b*F+g*T;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/H;return t[0]=(o*U-c*k+l*B)*Z,t[1]=(s*k-n*U-r*B)*Z,t[2]=(y*g-m*b+p*A)*Z,t[3]=(u*b-d*g-f*A)*Z,t[4]=(c*C-a*U-l*F)*Z,t[5]=(e*U-s*C+r*F)*Z,t[6]=(m*w-_*g-p*E)*Z,t[7]=(h*g-u*w+f*E)*Z,t[8]=(a*k-o*C+l*T)*Z,t[9]=(n*C-e*k-r*T)*Z,t[10]=(_*b-y*w+p*S)*Z,t[11]=(d*w-h*b-f*S)*Z,t[12]=(o*F-a*B-c*T)*Z,t[13]=(e*B-n*F+s*T)*Z,t[14]=(y*E-_*A-m*S)*Z,t[15]=(h*A-d*E+u*S)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,_=r*d,y=a*h,m=a*d,p=o*d,S=c*l,E=c*h,w=c*d,A=n.x,b=n.y,g=n.z;return s[0]=(1-(y+p))*A,s[1]=(f+w)*A,s[2]=(_-E)*A,s[3]=0,s[4]=(f-w)*b,s[5]=(1-(u+p))*b,s[6]=(m+S)*b,s[7]=0,s[8]=(_+E)*g,s[9]=(m-S)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),c=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let l=1/a,h=1/o,d=1/c;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Ln,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,y;if(c)_=r/(a-r),y=a*r/(a-r);else if(o===Ln)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Qs)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,y;if(c)_=1/(a-r),y=a/(a-r);else if(o===Ln)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Qs)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cl.prototype.isMatrix4=!0;var te=cl,Bs=new I,Hn=new te,Xp=new I(0,0,0),$p=new I(1,1,1),Di=new I,Ja=new I,Sn=new I,Xu=new te,$u=new wn,li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $u.setFromEuler(this),this.setFromQuaternion($u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qp=0,qu=new I,zs=new wn,vi=new te,Ka=new I,Dr=new I,Yp=new I,Zp=new wn,Yu=new I(1,0,0),Zu=new I(0,1,0),Ju=new I(0,0,1),Ku={type:"added"},Jp={type:"removed"},ks={type:"childadded",child:null},Ec={type:"childremoved",child:null},Ac=!0,Rc=!0,cn=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new li,n=new wn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Bt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis(Ju,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis(Ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Dr,Ka,this.up):vi.lookAt(Ka,Dr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(vi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),ks.child=t,this.dispatchEvent(ks),ks.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=t}};cn.DEFAULT_UP=new I(0,1,0);var fe=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;l.inputState.pinching&&u>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},is={h:0,s:0,l:0};function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Ah(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Cc(a,r,t+1/3),this.g=Cc(a,r,t),this.b=Cc(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return jt.workingToColorSpace(on.copy(this),t),Math.round(Gt(on.r*255,0,255))*65536+Math.round(Gt(on.g*255,0,255))*256+Math.round(Gt(on.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Qe){jt.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(is),Vn.s===0&&(Vn.h=is.h),is.s===0&&(is.h=Vn.h);let n=Gr(Vn.h,is.h,e),s=Gr(Vn.s,is.s,e),r=Gr(Vn.l,is.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ht;Ht.NAMES=lf;var cs=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new I,yi=new I,Pc=new I,Mi=new I,Gs=new I,Hs=new I,ju=new I,Ic=new I,Lc=new I,Dc=new I,Nc=new be,Uc=new be,Oc=new be,Jr=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),yi.subVectors(n,e),Pc.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(yi),c=Wn.dot(Pc),l=yi.dot(yi),h=yi.dot(Pc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,_=(a*h-o*c)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(a,Mi.y),c.addScaledVector(o,Mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Nc.setScalar(0),Uc.setScalar(0),Oc.setScalar(0),Nc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,n),Oc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),yi.subVectors(t,e),Wn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Wn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Hs.subVectors(r,n),Ic.subVectors(t,n);let c=Gs.dot(Ic),l=Hs.dot(Ic);if(c<=0&&l<=0)return e.copy(n);Lc.subVectors(t,s);let h=Gs.dot(Lc),d=Hs.dot(Lc);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Gs,a);Dc.subVectors(t,r);let f=Gs.dot(Dc),_=Hs.dot(Dc);if(_>=0&&f<=_)return e.copy(r);let y=f*l-c*_;if(y<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(Hs,o);let m=h*_-f*d;if(m<=0&&d-h>=0&&f-_>=0)return ju.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(ju,o);let p=1/(m+y+u);return a=y*p,o=u*p,e.copy(n).addScaledVector(Gs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Nr),Qa.subVectors(this.max,Nr),Vs.subVectors(t.a,Nr),Ws.subVectors(t.b,Nr),Xs.subVectors(t.c,Nr),!Fc(jp,Vs,Ws,Xs,Qa)))return!1;Ni.subVectors(Ws,Vs),Ui.subVectors(Xs,Ws),ss.subVectors(Vs,Xs);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-ss.z,ss.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,ss.z,0,-ss.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-ss.y,ss.x,0];return Fc(e,Vs,Ws,Xs,Qa)?(to.crossVectors(Ni,Ui),e=[to.x,to.y,to.z],Fc(e,Vs,Ws,Xs,Qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new I,new I,new I,new I,new I,new I,new I,new I],Xn=new I,ja=new ci,Vs=new I,Ws=new I,Xs=new I,Ni=new I,Ui=new I,ss=new I,Nr=new I,Qa=new I,to=new I,rs=new I,jp=[1,0,0,0,1,0,0,0,1];function Fc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=t.dot(rs),l=e.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Be=new I,eo=new St,Qp=0,xn=class extends $n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tf,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}};var Kr=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},tm=new ci,Ur=new I,Bc=new I,wi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Bc)),this.expandByPoint(Ur.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},em=0,In=new te,zc=new cn,$s=new I,bn=new ci,Or=new ci,si=new I,no=new I,io=new I,Xe=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tp(t)?jr:Kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,bn.min),io.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(bn.min,Or.min),io.addVectors(bn.max,Or.max),bn.expandByPoint(no),bn.expandByPoint(io)):(bn.expandByPoint(Or.min),bn.expandByPoint(Or.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(si));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)si.fromBufferAttribute(o,l),c&&($s.fromBufferAttribute(t,l),si.add($s)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new I,c[F]=new I;let h=new I,d=new I,u=new I,f=new St,_=new St,y=new St,m=new I,p=new I;function S(F,C,B){l[F]=l[C]=l[B]=1,h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,B),f.fromBufferAttribute(r,F),_.fromBufferAttribute(r,C),y.fromBufferAttribute(r,B),d.sub(h),u.sub(h),_.sub(f),y.sub(f);let k=1/(_.x*y.y-y.x*_.y);isFinite(k)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(k),p.copy(u).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(k),o[F].add(m),o[C].add(m),o[B].add(m),c[F].add(p),c[C].add(p),c[B].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,C=E.length;F<C;++F){let B=E[F],k=B.start,U=B.count;for(let H=k,Z=Math.min(t.count,k+U);H<Z;H+=3)S(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let w=new I,A=new I,b=new I,g=new I;function T(F){b.fromBufferAttribute(s,F),g.copy(b);let C=o[F];w.copy(C),w.sub(b.multiplyScalar(b.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),A.crossVectors(g,C);let k=A.dot(c[F])<0?-1:1;a.setXYZW(F,w.x,w.y,w.z,k)}for(let F=0,C=n.count;F<C;++F)l[F]&&T(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,_=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let p=0;p<h;p++)u[_++]=l[f++]}return new xn(u,h,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kc=new I,nm=new I,im=new Bt,Tn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kc.subVectors(n,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||im.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sm=0,hi=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=ur,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=oh,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new I,Gc=new I,so=new I,ro=new I,hs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gc.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(Gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),c=-ro.dot(so),l=ro.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*c-o,u=a*o-c,_=r*h,d>=0)if(u>=-_)if(u<=_){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=_?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Gc).addScaledVector(so,u),f}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,S=n.y-a.y,E=n.z-a.z,w=Math.abs(c),A=Math.abs(l),b=Math.abs(h),g,T,F,C,B,k,U,H,Z,tt,$,nt;if(w>=A&&w>=b?(F=c,k=d,Z=_,nt=p,c>=0?(g=l,T=h,C=u,B=f,U=y,H=m,tt=S,$=E):(g=h,T=l,C=f,B=u,U=m,H=y,tt=E,$=S)):A>=b?(F=l,k=u,Z=y,nt=S,l>=0?(g=h,T=c,C=f,B=d,U=m,H=_,tt=E,$=p):(g=c,T=h,C=d,B=f,U=_,H=m,tt=p,$=E)):(F=h,k=f,Z=m,nt=E,h>=0?(g=c,T=l,C=d,B=u,U=_,H=y,tt=p,$=S):(g=l,T=c,C=u,B=d,U=y,H=_,tt=S,$=p)),F===0)return null;let j=g/F,it=T/F,ht=1/F,vt=C-j*k,qt=B-it*k,Q=U-j*Z,gt=H-it*Z,bt=tt-j*nt,It=$-it*nt,pt=bt*gt-It*Q,zt=vt*It-qt*bt,ge=Q*qt-gt*vt;if(s){if(pt<0||zt<0||ge<0)return null}else if((pt<0||zt<0||ge<0)&&(pt>0||zt>0||ge>0))return null;let Lt=pt+zt+ge;if(Lt===0)return null;let Zt=ht*(pt*k+zt*Z+ge*nt);return(Lt>0?Zt<0:Zt>0)?null:this.at(Zt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qu=new te,as=new hs,ao=new wi,td=new I,oo=new I,lo=new I,co=new I,ed=new I,nd=new I,id=new I,ho=new St,uo=new St,fo=new St,Hc=new be,po=new be,sd=new I,mo=new I,ye=class extends cn{constructor(t=new Xe,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){po.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(Hc.fromBufferAttribute(a[l],e),o?po.addScaledVector(Hc,d):po.addScaledVector(Hc.sub(n),d))}n.add(po)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(ao.containsPoint(as.origin)===!1&&(as.intersectSphere(ao,td)===null||as.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),as.copy(t.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],p=a[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,A=E;w<A;w+=3){let b=o.getX(w),g=o.getX(w+1),T=o.getX(w+2);s=go(this,p,t,n,l,h,d,b,g,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let S=o.getX(m),E=o.getX(m+1),w=o.getX(m+2);s=go(this,a,t,n,l,h,d,S,E,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],p=a[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,A=E;w<A;w+=3){let b=w,g=w+1,T=w+2;s=go(this,p,t,n,l,h,d,b,g,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let S=m,E=m+1,w=m+2;s=go(this,a,t,n,l,h,d,S,E,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function rm(i,t,e,n,s,r,a,o){let c;if(t.side===tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Xi,o),c===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(mo);return l<e.near||l>e.far?null:{distance:l,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,oo),i.getVertexAttribute("position",c,lo),i.getVertexAttribute("position",l,co);let h=rm(i,t,e,n,oo,lo,co,sd);if(h){let d=new I;Jr.getBarycoord(sd,oo,lo,co,d),s&&(i.getVertexAttribute("uv",o,ho),i.getVertexAttribute("uv",c,uo),i.getVertexAttribute("uv",l,fo),h.uv=new St().addScaledVector(ho,d.x).addScaledVector(uo,d.y).addScaledVector(fo,d.z)),r&&(i.getVertexAttribute("uv1",o,ho),i.getVertexAttribute("uv1",c,uo),i.getVertexAttribute("uv1",l,fo),h.uv1=new St().addScaledVector(ho,d.x).addScaledVector(uo,d.y).addScaledVector(fo,d.z)),a&&(i.getVertexAttribute("normal",o,ed),i.getVertexAttribute("normal",c,nd),i.getVertexAttribute("normal",l,id),h.normal=new I().addScaledVector(ed,d.x).addScaledVector(nd,d.y).addScaledVector(id,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};Jr.getNormal(oo,lo,co,u.normal),h.face=u,h.barycoord=d}return h}var Qr=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=De,h=De,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ta=class extends xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new te,rd=new te,_o=[],ad=new ci,am=new te,Fr=new ye,Br=new wi,ea=class extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,am)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),ad.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Br.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),rd.multiplyMatrices(n,qs),Fr.matrixWorld=rd,Fr.raycast(t,_o);for(let a=0,o=_o.length;a<o;a++){let c=_o[a];c.instanceId=r,c.object=this,e.push(c)}_o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,ml,Rn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new wi,om=new St(.5,.5),xo=new I,Fi=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],y=r[9],m=r[10],p=r[11],S=r[12],E=r[13],w=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,p-_,A-S).normalize(),s[1].setComponents(l+a,f+h,p+_,A+S).normalize(),s[2].setComponents(l+o,f+d,p+y,A+E).normalize(),s[3].setComponents(l-o,f-d,p-y,A-E).normalize(),n)s[4].setComponents(c,u,m,w).normalize(),s[5].setComponents(l-c,f-u,p-m,A-w).normalize();else if(s[4].setComponents(l-c,f-u,p-m,A-w).normalize(),e===Ln)s[5].setComponents(l+c,f+u,p+m,A+w).normalize();else if(e===Qs)s[5].setComponents(c,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=om.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},od=new te,zo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(od,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Bi=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ko=new I,Go=new I,ld=new te,zr=new hs,vo=new wi,Vc=new I,cd=new I,us=class extends cn{constructor(t=new Xe,e=new Bi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ko.fromBufferAttribute(e,s-1),Go.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ko.distanceTo(Go);t.setAttribute("lineDistance",new le(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;ld.copy(s).invert(),zr.copy(t.ray).applyMatrix4(ld);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let y=f,m=_-1;y<m;y+=l){let p=h.getX(y),S=h.getX(y+1),E=yo(this,t,zr,c,p,S,y);E&&e.push(E)}if(this.isLineLoop){let y=h.getX(_-1),m=h.getX(f),p=yo(this,t,zr,c,y,m,_-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let y=f,m=_-1;y<m;y+=l){let p=yo(this,t,zr,c,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=yo(this,t,zr,c,_-1,f,_-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ko.fromBufferAttribute(o,s),Go.fromBufferAttribute(o,r),e.distanceSqToSegment(ko,Go,Vc,cd)>n)return;Vc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Vc);if(!(l<t.near||l>t.far))return{distance:l,point:cd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hd=new I,ud=new I,na=class extends us{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)hd.fromBufferAttribute(e,s),ud.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hd.distanceTo(ud);t.setAttribute("lineDistance",new le(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ia=class extends pn{constructor(t=[],e=Ri,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ds=class extends pn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends pn{constructor(t,e,n=Yn,s,r,a,o=De,c=De,l,h=oi,d=1){if(h!==oi&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends Ei{constructor(t,e=Yn,n=Ri,s,r,a=De,o=De,c,l=oi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(d,2));function _(y,m,p,S,E,w,A,b,g,T,F){let C=w/g,B=A/T,k=w/2,U=A/2,H=b/2,Z=g+1,tt=T+1,$=0,nt=0,j=new I;for(let it=0;it<tt;it++){let ht=it*B-U;for(let vt=0;vt<Z;vt++){let qt=vt*C-k;j[y]=qt*S,j[m]=ht*E,j[p]=H,l.push(j.x,j.y,j.z),j[y]=0,j[m]=0,j[p]=b>0?1:-1,h.push(j.x,j.y,j.z),d.push(vt/g),d.push(1-it/T),$+=1}}for(let it=0;it<T;it++)for(let ht=0;ht<g;ht++){let vt=u+ht+Z*it,qt=u+ht+Z*(it+1),Q=u+(ht+1)+Z*(it+1),gt=u+(ht+1)+Z*it;c.push(vt,qt,gt),c.push(qt,Q,gt),nt+=6}o.addGroup(f,nt,F),f+=nt,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var aa=class i extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,y=[],m=n/2,p=0;S(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(f,2));function S(){let w=new I,A=new I,b=0,g=(e-t)/n;for(let T=0;T<=r;T++){let F=[],C=T/r,B=C*(e-t)+t;for(let k=0;k<=s;k++){let U=k/s,H=U*c+o,Z=Math.sin(H),tt=Math.cos(H);A.x=B*Z,A.y=-C*n+m,A.z=B*tt,d.push(A.x,A.y,A.z),w.set(Z,g,tt).normalize(),u.push(w.x,w.y,w.z),f.push(U,1-C),F.push(_++)}y.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let C=y[F][T],B=y[F+1][T],k=y[F+1][T+1],U=y[F][T+1];(t>0||F!==0)&&(h.push(C,B,U),b+=3),(e>0||F!==r-1)&&(h.push(B,k,U),b+=3)}l.addGroup(p,b,0),p+=b}function E(w){let A=_,b=new St,g=new I,T=0,F=w===!0?t:e,C=w===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),_++;let B=_;for(let k=0;k<=s;k++){let H=k/s*c+o,Z=Math.cos(H),tt=Math.sin(H);g.x=F*tt,g.y=m*C,g.z=F*Z,d.push(g.x,g.y,g.z),u.push(0,C,0),b.x=Z*.5+.5,b.y=tt*.5*C+.5,f.push(b.x,b.y),_++}for(let k=0;k<s;k++){let U=A+k,H=B+k;w===!0?h.push(H,H+1,U):h.push(H+1,H,U),T+=3}l.addGroup(p,T,w===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new St:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,c=new te;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Gt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oa=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ho=class extends oa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ph(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var dd=new I,fd=new I,Wc=new Ph,Xc=new Ph,$c=new Ph,fs=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(fd.subVectors(s[0],s[1]).add(s[0]),l=fd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Wc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,_,y,m),Xc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,_,y,m),$c.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,_,y,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Xc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),$c.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Wc.calc(c),Xc.calc(c),$c.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function lm(i,t){let e=1-i;return e*e*t}function cm(i,t){return 2*(1-i)*i*t}function hm(i,t){return i*i*t}function Hr(i,t,e,n){return lm(i,t)+cm(i,e)+hm(i,n)}function um(i,t){let e=1-i;return e*e*e*t}function dm(i,t){let e=1-i;return 3*e*e*i*t}function fm(i,t){return 3*(1-i)*i*i*t}function pm(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return um(i,t)+dm(i,e)+fm(i,n)+pm(i,s)}var Vo=class extends Nn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Nn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y),Vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends Nn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends Nn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Nn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hr(t,s.x,r.x,a.x),Hr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Nn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hr(t,s.x,r.x,a.x),Hr(t,s.y,r.y,a.y),Hr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(pd(o,c.x,l.x,h.x,d.x),pd(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},mm=Object.freeze({__proto__:null,ArcCurve:Ho,CatmullRomCurve3:fs,CubicBezierCurve:Vo,CubicBezierCurve3:Wo,EllipseCurve:oa,LineCurve:Xo,LineCurve3:$o,QuadraticBezierCurve:qo,QuadraticBezierCurve3:la,SplineCurve:Yo});var zi=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],_=[],y=[],m=[];for(let p=0;p<h;p++){let S=p*u-a;for(let E=0;E<l;E++){let w=E*d-r;_.push(w,-S,0),y.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let E=S+l*p,w=S+l*(p+1),A=S+1+l*(p+1),b=S+1+l*p;f.push(E,w,b),f.push(w,A,b)}this.setIndex(f),this.setAttribute("position",new le(_,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},sr=class i extends Xe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=t,u=(e-t)/s,f=new I,_=new St;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}d+=u}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let S=p+m,E=S,w=S+n+1,A=S+n+2,b=S+1;o.push(E,w,b),o.push(w,A,b)}}this.setIndex(o),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var rr=class i extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new I,u=new I,f=[],_=[],y=[],m=[];for(let p=0;p<=n;p++){let S=[],E=p/n,w=a+E*o,A=t*Math.cos(w),b=Math.sqrt(t*t-A*A),g=0;p===0&&a===0?g=.5/e:p===n&&c===Math.PI&&(g=-.5/e);for(let T=0;T<=e;T++){let F=T/e,C=s+F*r;d.x=-b*Math.cos(C),d.y=A,d.z=b*Math.sin(C),_.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(F+g,1-E),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let E=h[p][S+1],w=h[p][S],A=h[p+1][S],b=h[p+1][S+1];(p!==0||a>0)&&f.push(E,w,b),(p!==n-1||c<Math.PI)&&f.push(w,A,b)}this.setIndex(f),this.setAttribute("position",new le(_,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ca=class i extends Xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new I,f=new I,_=new I;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let S=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(S),f.y=(t+e*Math.cos(m))*Math.sin(S),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,S=(s+1)*(y-1)+m-1,E=(s+1)*(y-1)+m,w=(s+1)*y+m;c.push(p,S,w),c.push(S,E,w)}this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ar=class i extends Xe{constructor(t=new la(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new St,h=new I,d=[],u=[],f=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(f,2));function y(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),S(),p()}function m(E){h=t.getPointAt(E/e,h);let w=a.normals[E],A=a.binormals[E];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,T=Math.sin(g),F=-Math.cos(g);c.x=F*w.x+T*A.x,c.y=F*w.y+T*A.y,c.z=F*w.z+T*A.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=e;E++)for(let w=1;w<=s;w++){let A=(s+1)*(E-1)+(w-1),b=(s+1)*E+(w-1),g=(s+1)*E+w,T=(s+1)*(E-1)+w;_.push(A,b,T),_.push(b,g,T)}}function S(){for(let E=0;E<=e;E++)for(let w=0;w<=s;w++)l.x=E/e,l.y=w/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new mm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(md(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var cf={clone:vs,merge:hn},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zo=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Un=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ai=class extends Un{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ha=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jo=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=t,o=2*e-n;break;case Kc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jc:a=t,c=2*n-e;break;case Kc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,p=-u*m+2*u*y-u*_,S=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*_+1,E=(-1-f)*m+(1.5+f)*y+.5*_,w=f*m-f*y;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+S*a[l+A]+E*a[c+A]+w*a[d+A];return r}},Qo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},tl=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),y=1-_;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let y=a[l+_],m=a[c+_],p=f*u+_*2,S=d[p],E=d[p+1],w=t*u+_*2,A=h[w],b=h[w+1],g=ym(n,e,S,A,s);r[_]=hf(g,y,E,b,m)}return r}};function hf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function vm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ym(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=vm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mo(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break;case Yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mo(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mo(this.settings)&&(_d(this.settings.inTangents,t),_d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ot("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ot("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Ep(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ot("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let y=e[d+_];if(y!==e[u+_]||y!==e[f+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Uo;var Gi=class extends An{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Wr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)wn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ua=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends An{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Wr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],_=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new al,ol=class{constructor(t){this.manager=t!==void 0?t:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var qc=new te,xd=new I,vd=new I,fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(qc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},So=new I,bo=new wn,ri=new I,pa=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,bo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(So,bo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Oi=new I,yd=new St,Md=new St,ln=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,yd,Md),e.subVectors(Md,yd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var jc=class extends fa{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},ma=class extends da{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ga=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qc=class extends fa{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Qc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=-90,Js=1,lr=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new ln(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new ln(Zs,Js,t,e);a.layers=this.layers,this.add(a);let o=new ln(Zs,Js,t,e);o.layers=this.layers,this.add(o);let c=new ln(Zs,Js,t,e);c.layers=this.layers,this.add(c);let l=new ln(Zs,Js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ll=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",Mm=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",Sm="[^"+Lh.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Tm=/(WCOD+)?/.source.replace("WCOD",Sm),wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Am=new RegExp("^"+bm+Tm+wm+Em+"$"),Rm=["material","materials","bones","map"],To=["__proto__","constructor","prototype"],th=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(To.includes(n)||To.includes(e.objectIndex)||To.includes(s)||To.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=th;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $v=new Float32Array(1);var cr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Gt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zh=class zh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};zh.prototype.isMatrix2=!0;var eh=zh;var _a=class extends $n{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Nh(i,t,e,n){let s=Cm(n);switch(e){case yh:return i*t;case ml:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case _l:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case xl:return i*t*4/s.components*s.byteLength;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case vl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case bl:case Tl:case El:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case wa:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cm(i){switch(i){case yn:case gh:return{byteLength:1,components:1};case dr:case _h:case Zn:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case Yn:case dl:case Rn:return{byteLength:4,components:1};case xh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Df(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Im(i){let t=new WeakMap;function e(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let y=u[f],m=u[_];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,u[f]=m)}u.length=f+1;for(let _=0,y=u.length;_<y;_++){let m=u[_];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$m=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,n0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,b0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,C0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,P0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,G0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Eg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Bg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Jg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,jg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,n_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,a_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:Um,alphatest_fragment:Om,alphatest_pars_fragment:Fm,aomap_fragment:Bm,aomap_pars_fragment:zm,batching_pars_vertex:km,batching_vertex:Gm,begin_vertex:Hm,beginnormal_vertex:Vm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:$m,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:Km,color_pars_fragment:jm,color_pars_vertex:Qm,color_vertex:t0,common:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:a0,colorspace_fragment:o0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:b0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:_0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:v0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:M0,lights_pars_begin:S0,lights_toon_fragment:T0,lights_toon_pars_fragment:w0,lights_phong_fragment:E0,lights_phong_pars_fragment:A0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:P0,lights_fragment_maps:I0,lights_fragment_end:L0,lightprobes_pars_fragment:D0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:F0,map_fragment:B0,map_pars_fragment:z0,map_particle_fragment:k0,map_particle_pars_fragment:G0,metalnessmap_fragment:H0,metalnessmap_pars_fragment:V0,morphinstance_vertex:W0,morphcolor_vertex:X0,morphnormal_vertex:$0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:K0,normal_pars_vertex:j0,normal_vertex:Q0,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:_g,skinning_pars_vertex:xg,skinning_vertex:vg,skinnormal_vertex:yg,specularmap_fragment:Mg,specularmap_pars_fragment:Sg,tonemapping_fragment:bg,tonemapping_pars_fragment:Tg,transmission_fragment:wg,transmission_pars_fragment:Eg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ng,cube_vert:Ug,cube_frag:Og,depth_vert:Fg,depth_frag:Bg,distance_vert:zg,distance_frag:kg,equirect_vert:Gg,equirect_frag:Hg,linedashed_vert:Vg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:$g,meshlambert_vert:qg,meshlambert_frag:Yg,meshmatcap_vert:Zg,meshmatcap_frag:Jg,meshnormal_vert:Kg,meshnormal_frag:jg,meshphong_vert:Qg,meshphong_frag:t_,meshphysical_vert:e_,meshphysical_frag:n_,meshtoon_vert:i_,meshtoon_frag:s_,points_vert:r_,points_frag:a_,shadow_vert:o_,shadow_frag:l_,sprite_vert:c_,sprite_frag:h_},Ia=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new vn(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ms});r.uniforms.tEquirect.value=e;let a=new ye(s,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=fn),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new ye(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ri||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(i,t,e){return new Ia(i,{minFilter:_s,generateMipmaps:t,type:Zn,colorSpace:Xr,depthBuffer:e})}function gr(i,t,e){return new ui({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:tn,blending:ms,depthTest:!1,depthWrite:!1})}function df(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ff(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u_=256,pf=256,d_=512,Hh=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ra(6/r),16),u_),o=Math.min(2*a,pf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jl(a,!1,!1),n.texture.minFilter=fn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=f_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ri||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ra(s),pf),d_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function f_(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var yt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},mi={basic:{uniforms:hn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:hn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:hn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:hn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:hn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:hn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:hn([yt.points,yt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:hn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:hn([yt.common,yt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:hn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:hn([yt.sprite,yt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:hn([yt.common,yt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:hn([yt.lights,yt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};mi.physical={uniforms:hn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Zl={r:0,b:0,g:0},p_=new te,Nf=new Bt;Nf.set(-1,0,0,0,1,0,0,0,1);function m_(i,t,e,n,s,r){let a=new Ht(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,_=null;function y(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Ri||g===$i||g===va||g===ya)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,g=f.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(A,g));let T=A.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==T){let F=b.image;if(!(F&&(b.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;_===null&&(_=new Hh(i)),g.renderTarget=_.fromTexture(b,T,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function p(A){let b=!1,g=y(A);g===null?E(a,o):g&&g.isColor&&(E(g,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(A,b){let g=y(b);g&&g.isCubeTexture?(l===void 0&&(l=new ye(new vn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:vs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nf),l.material.toneMapped=jt.getTransfer(g.colorSpace)!==ae,(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new ye(new zi(2,2),new ui({name:"BackgroundMaterial",uniforms:vs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=jt.getTransfer(g.colorSpace)!==ae,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function E(A,b){A.getRGB(Zl,Ih(i)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,b,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:p,addToRenderList:S,dispose:w}}function g_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(B,k,U,H,Z){let tt=!1,$=d(B,H,U,k);r!==$&&(r=$,l(r.object)),tt=f(B,H,U,Z),tt&&_(B,H,U,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,w(B,k,U,H),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function d(B,k,U,H){let Z=H.wireframe===!0,tt=n[k.id];tt===void 0&&(tt={},n[k.id]=tt);let $=B.isInstancedMesh===!0?B.id:0,nt=tt[$];nt===void 0&&(nt={},tt[$]=nt);let j=nt[U.id];j===void 0&&(j={},nt[U.id]=j);let it=j[Z];return it===void 0&&(it=u(c()),j[Z]=it),it}function u(B){let k=[],U=[],H=[];for(let Z=0;Z<e;Z++)k[Z]=0,U[Z]=0,H[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:H,object:B,attributes:{},index:null}}function f(B,k,U,H){let Z=r.attributes,tt=k.attributes,$=0,nt=U.getAttributes();for(let j in nt)if(nt[j].location>=0){let ht=Z[j],vt=tt[j];if(vt===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(vt=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(vt=B.instanceColor)),ht===void 0||ht.attribute!==vt||vt&&ht.data!==vt.data)return!0;$++}return r.attributesNum!==$||r.index!==H}function _(B,k,U,H){let Z={},tt=k.attributes,$=0,nt=U.getAttributes();for(let j in nt)if(nt[j].location>=0){let ht=tt[j];ht===void 0&&(j==="instanceMatrix"&&B.instanceMatrix&&(ht=B.instanceMatrix),j==="instanceColor"&&B.instanceColor&&(ht=B.instanceColor));let vt={};vt.attribute=ht,ht&&ht.data&&(vt.data=ht.data),Z[j]=vt,$++}r.attributes=Z,r.attributesNum=$,r.index=H}function y(){let B=r.newAttributes;for(let k=0,U=B.length;k<U;k++)B[k]=0}function m(B){p(B,0)}function p(B,k){let U=r.newAttributes,H=r.enabledAttributes,Z=r.attributeDivisors;U[B]=1,H[B]===0&&(i.enableVertexAttribArray(B),H[B]=1),Z[B]!==k&&(i.vertexAttribDivisor(B,k),Z[B]=k)}function S(){let B=r.newAttributes,k=r.enabledAttributes;for(let U=0,H=k.length;U<H;U++)k[U]!==B[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function E(B,k,U,H,Z,tt,$){$===!0?i.vertexAttribIPointer(B,k,U,Z,tt):i.vertexAttribPointer(B,k,U,H,Z,tt)}function w(B,k,U,H){y();let Z=H.attributes,tt=U.getAttributes(),$=k.defaultAttributeValues;for(let nt in tt){let j=tt[nt];if(j.location>=0){let it=Z[nt];if(it===void 0&&(nt==="instanceMatrix"&&B.instanceMatrix&&(it=B.instanceMatrix),nt==="instanceColor"&&B.instanceColor&&(it=B.instanceColor)),it!==void 0){let ht=it.normalized,vt=it.itemSize,qt=t.get(it);if(qt===void 0)continue;let Q=qt.buffer,gt=qt.type,bt=qt.bytesPerElement,It=gt===i.INT||gt===i.UNSIGNED_INT||it.gpuType===dl;if(it.isInterleavedBufferAttribute){let pt=it.data,zt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ge=it.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Lt=0;Lt<j.locationSize;Lt++)p(j.location+Lt,pt.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Lt=0;Lt<j.locationSize;Lt++)m(j.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Lt=0;Lt<j.locationSize;Lt++)E(j.location+Lt,vt/j.locationSize,gt,ht,zt*bt,(ge+vt/j.locationSize*Lt)*bt,It)}else{if(it.isInstancedBufferAttribute){for(let pt=0;pt<j.locationSize;pt++)p(j.location+pt,it.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let pt=0;pt<j.locationSize;pt++)m(j.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let pt=0;pt<j.locationSize;pt++)E(j.location+pt,vt/j.locationSize,gt,ht,vt*bt,vt/j.locationSize*pt*bt,It)}}else if($!==void 0){let ht=$[nt];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(j.location,ht);break;case 3:i.vertexAttrib3fv(j.location,ht);break;case 4:i.vertexAttrib4fv(j.location,ht);break;default:i.vertexAttrib1fv(j.location,ht)}}}}S()}function A(){F();for(let B in n){let k=n[B];for(let U in k){let H=k[U];for(let Z in H){let tt=H[Z];for(let $ in tt)h(tt[$].object),delete tt[$];delete H[Z]}}delete n[B]}}function b(B){if(n[B.id]===void 0)return;let k=n[B.id];for(let U in k){let H=k[U];for(let Z in H){let tt=H[Z];for(let $ in tt)h(tt[$].object),delete tt[$];delete H[Z]}}delete n[B.id]}function g(B){for(let k in n){let U=n[k];for(let H in U){let Z=U[H];if(Z[B.id]===void 0)continue;let tt=Z[B.id];for(let $ in tt)h(tt[$].object),delete tt[$];delete Z[B.id]}}}function T(B){for(let k in n){let U=n[k],H=B.isInstancedMesh===!0?B.id:0,Z=U[H];if(Z!==void 0){for(let tt in Z){let $=Z[tt];for(let nt in $)h($[nt].object),delete $[nt];delete Z[tt]}delete U[H],Object.keys(U).length===0&&delete n[k]}}}function F(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function __(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Jn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let T=g===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==yn&&g!==Rn&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Dt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:w,maxSamples:A,samples:b}}function v_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,E=S*4,w=p.clippingState||null;c.value=w,w=h(_,u,E,f);for(let A=0;A!==E;++A)w[A]=e[A];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,_!==!0||m===null){let p=f+y*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,w=f;E!==y;++E,w+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var mf=256,y_=3,M_=20,Uf=256,Of=16,S_=3,b_=new I,T_=new Ht,mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=b_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,_=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(T_));let m=new lr(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mf,Ra(t))}_fromTexture(t,e){t.mapping===Ri||t.mapping===$i?this._setSize(t.image.length===0?mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),n=Math.log2(t)-y_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w_(),this._integrationMaterial=E_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Of);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-S_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Uf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function w_(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E_(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function A_(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function R_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===va||f===ya)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Ia(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===va||f===ya,y=f===Ri||f===$i;if(_||y){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new mr(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return _&&S&&S.height>0||y&&S&&c(S)?(n===null&&(n=new mr(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===va?u.mapping=Ri:f===ya&&(u.mapping=$i),u}function c(u){let f=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&f++;return f===_}function l(u){let f=u.target;f.removeEventListener("dispose",l);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function C_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function P_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function d(_){let y=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let S=y!==null?y.count:m.count-1,E=m.count>=65535?jr:Kr,w=new E(Math.ceil(S/3)*6,1),A=w.array;if(y!==null){let g=y.array;p=y.version;for(let T=0,F=0;T<S;T+=3){let C=g[T+0],B=g[T+1],k=g[T+2];A[F++]=C,A[F++]=B,A[F++]=B,A[F++]=k,A[F++]=k,A[F++]=C}}else{p=m.version;for(let g=0,T=0;g<S;g+=3){let F=g+0,C=g+1,B=g+2;A[T++]=F,A[T++]=C,A[T++]=C,A[T++]=B,A[T++]=B,A[T++]=F}}w.version=p;let b=r.get(_);b&&t.remove(b),r.set(_,w)}function u(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let y=s[_].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function I_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function L_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D_(i,t,e){let n=new WeakMap,s=new be;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let F=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;f===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let w=o.attributes.position.count*E,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let b=new Float32Array(w*A*4*d),g=new Yr(b,w,A,d);g.type=Rn,g.needsUpdate=!0;let T=E*4;for(let C=0;C<d;C++){let B=m[C],k=p[C],U=S[C],H=w*A*4*C;for(let Z=0;Z<B.count;Z++){let tt=Z*T;f===!0&&(s.fromBufferAttribute(B,Z),b[H+tt+0]=s.x,b[H+tt+1]=s.y,b[H+tt+2]=s.z,b[H+tt+3]=0),_===!0&&(s.fromBufferAttribute(k,Z),b[H+tt+4]=s.x,b[H+tt+5]=s.y,b[H+tt+6]=s.z,b[H+tt+7]=0),y===!0&&(s.fromBufferAttribute(U,Z),b[H+tt+8]=s.x,b[H+tt+9]=s.y,b[H+tt+10]=s.z,b[H+tt+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new St(w,A)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function N_(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var U_={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[xa]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function O_(i,t,e,n,s,r){let a=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Xe;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let d=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ye(h,d),f=new ga(-1,1,1,-1,0,1),_=null,y=null,m=!1,p,S=null,E=[],w=!1,A=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),c!==null&&c.setSize(b,g);for(let T=0;T<E.length;T++){let F=E[T];F.setSize&&F.setSize(b,g)}},this.setEffects=function(b){E=b,w=E.length>0&&E[0].isRenderPass===!0;let g=a.width,T=a.height;E.length>0&&o===null&&(o=new En(g,T,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),c=new En(g,T,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&E.some(C=>C.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&l===null&&(l=new Ei(g,T),r===!0&&(l.format=fi,l.type=xs)),a.dispose(),a.depthTexture=F?l:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let C=0;C<E.length;C++){let B=E[C];B.setSize&&B.setSize(g,T),F&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(b,g){if(m||b.toneMapping===di&&E.length===0)return!1;if(S=g,g!==null){let T=g.width,F=g.height;(a.width!==T||a.height!==F)&&this.setSize(T,F)}return w===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=di,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=p,m=!0;let g=performance.now(),T=(g-A)/1e3;A=g;let F=a,C=o;for(let B=0;B<E.length;B++){let k=E[B];k.enabled!==!1&&(k.render(b,C,F,T),k.needsSwap!==!1&&(F=C,C=C===o?c:o))}if(_!==b.outputColorSpace||y!==b.toneMapping){_=b.outputColorSpace,y=b.toneMapping,d.defines={},jt.getTransfer(_)===ae&&(d.defines.SRGB_TRANSFER="");let B=U_[y];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,b.setRenderTarget(S),b.render(u,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Ff=new pn,Bf=new Ei(1,1),zf=new sa(1),kf=new Yr,Gf=new Bo,Hf=new ia,gf=[],_f=[],xf=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),qe(e,n)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),qe(e,n)}}function V_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),qe(e,n)}}function W_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function ec(i){return i.version===0&&(i.compareFunction=Th,i.needsUpdate=!0),i}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(Bf):r=Ff,e.setTexture2D(t||r,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gf,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(zf):r=Hf,e.setTextureCube(t||r,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kf,s)}function nx(i){switch(i){case 5126:return F_;case 35664:return B_;case 35665:return z_;case 35666:return k_;case 35674:return G_;case 35675:return H_;case 35676:return V_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return $_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return J_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}function ix(i,t){i.uniform1fv(this.addr,t)}function sx(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function rx(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function ax(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function ox(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lx(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cx(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hx(i,t){i.uniform1iv(this.addr,t)}function ux(i,t){i.uniform2iv(this.addr,t)}function dx(i,t){i.uniform3iv(this.addr,t)}function fx(i,t){i.uniform4iv(this.addr,t)}function px(i,t){i.uniform1uiv(this.addr,t)}function mx(i,t){i.uniform2uiv(this.addr,t)}function gx(i,t){i.uniform3uiv(this.addr,t)}function _x(i,t){i.uniform4uiv(this.addr,t)}function xx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ec(Bf):a=Ff;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function vx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gf,r[a])}function yx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ec(zf):a=Hf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kf,r[a])}function Sx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Mx}}var Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nx(e.type)}},Wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}},Xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function bx(i,t,e){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),a=kh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Mf(e,l===void 0?new Vh(o,i,t):new Wh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Xh(o),Mf(e,d)),e=d}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);bx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tx=37297,wx=0;function Ex(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bf=new Bt;function Ax(i){jt._getMatrix(bf,jt.workingColorSpace,i);let t=`mat3( ${bf.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ex(i.getShaderSource(t),o)}else return r}function Rx(i,t){let e=Ax(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[xa]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function Px(i,t){let e=Cx[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new I;function Ix(){jt.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function Dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pa(i){return i!==""}function wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ef(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(Ux,Ox)}function Ox(i,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(Fx,Bx)}function Bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var zx={[ps]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function kx(i){return zx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gx={[$i]:"ENVMAP_MODE_REFRACTION"};function Hx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vx={[hl]:"ENVMAP_BLENDING_MULTIPLY",[Vd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};function Wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Xx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=kx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Hx(e),d=Wx(e),u=Lx(e),f=Dx(r),_=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),m.length>0&&(m+=`
`)):(y=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?$t.tonemapping_pars_fragment:"",e.toneMapping!==di?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=$h(a),a=wf(a,e),a=Ef(a,e),o=$h(o),o=wf(o,e),o=Ef(o,e),a=Af(a),o=Af(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+y+a,E=p+m+o,w=Sf(s,s.VERTEX_SHADER,S),A=Sf(s,s.FRAGMENT_SHADER,E);s.attachShader(_,w),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(A)||"",H=B.trim(),Z=k.trim(),tt=U.trim(),$=!0,nt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,A);else{let j=Tf(s,w,"vertex"),it=Tf(s,A,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+j+`
`+it)}else H!==""?Dt("WebGLProgram: Program Info Log:",H):(Z===""||tt==="")&&(nt=!1);nt&&(C.diagnostics={runnable:$,programLog:H,vertexShader:{log:Z,prefix:y},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(w),s.deleteShader(A),g=new pr(s,_),T=Nx(s,_)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(_,Tx)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var $x=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yh(t),e.set(t,n)),n}},Yh=class{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};function qx(i){return i===qi||i===wa||i===Ea}function Yx(i,t,e,n,s,r){let a=new Zr,o=new qh,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,T,F,C,B,k){let U=C.fog,H=B.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,tt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,$=t.get(g.envMap||Z,tt),nt=u[g.type],j=n.precision;g.precision!==null&&(j=n.getMaxPrecision(g.precision),j!==g.precision&&Dt("WebGLProgram.getParameters:",g.precision,"not supported, using",j,"instead."));let it=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=it!==void 0?it.length:0,vt=0;H.morphAttributes.position!==void 0&&(vt=1),H.morphAttributes.normal!==void 0&&(vt=2),H.morphAttributes.color!==void 0&&(vt=3);let qt,Q,gt,bt;if(nt){let xt=mi[nt];qt=xt.vertexShader,Q=xt.fragmentShader}else{qt=g.vertexShader,Q=g.fragmentShader;let xt=o.getVertexShaderStage(g),Xt=o.getFragmentShaderStage(g);o.update(g,xt,Xt),gt=xt.id,bt=Xt.id}let It=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),zt=B.isInstancedMesh===!0,ge=B.isBatchedMesh===!0,Lt=!!g.map,Zt=!!g.matcap,he=!!$,Vt=he&&$.isPMREMTexture===!0,Pe=!!g.aoMap,_e=!!g.lightMap,je=!!g.bumpMap&&g.wireframe===!1,Jt=!!g.normalMap,ue=!!g.displacementMap,Ie=!!g.emissiveMap,ke=!!g.metalnessMap,Ge=!!g.roughnessMap,He=g.anisotropy>0,O=g.clearcoat>0,mn=g.diffuseRoughness>0,de=g.dispersion>0,ie=g.retroreflectivity>0,ct=g.iridescence>0,Ne=g.sheen>0,Nt=g.transmission>0,P=He&&!!g.anisotropyMap,v=O&&!!g.clearcoatMap,x=O&&!!g.clearcoatNormalMap,L=O&&!!g.clearcoatRoughnessMap,J=mn&&!!g.diffuseRoughnessMap,G=ct&&!!g.iridescenceMap,et=ct&&!!g.iridescenceThicknessMap,rt=Ne&&!!g.sheenColorMap,Y=Ne&&!!g.sheenRoughnessMap,z=!!g.specularMap,st=!!g.specularColorMap,ut=!!g.specularIntensityMap,R=Nt&&!!g.transmissionMap,K=Nt&&!!g.thicknessMap,at=!!g.gradientMap,lt=!!g.alphaMap,mt=g.alphaTest>0,_t=!!g.alphaHash,Ut=!!g.extensions,ot=di;g.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Wt=Vt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,At={shaderID:nt,shaderType:g.type,shaderName:g.name,vertexShader:qt,fragmentShader:Q,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:j,batching:ge,batchingColor:ge&&B._colorsTexture!==null,instancing:zt,instancingColor:zt&&B.instanceColor!==null,instancingMorph:zt&&B.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Lt,matcap:Zt,envMap:he,envMapMode:he&&$.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Wt.length-1:null,envMapSize:Vt?Wt[0].width:null,aoMap:Pe,lightMap:_e,bumpMap:je,normalMap:Jt,displacementMap:ue,emissiveMap:Ie,normalMapObjectSpace:Jt&&g.normalMapType===qd,normalMapTangentSpace:Jt&&g.normalMapType===Aa,packedNormalMap:Jt&&g.normalMapType===Aa&&qx(g.normalMap.format),metalnessMap:ke,roughnessMap:Ge,anisotropy:He,anisotropyMap:P,clearcoat:O,clearcoatMap:v,clearcoatNormalMap:x,clearcoatRoughnessMap:L,diffuseRoughness:mn,diffuseRoughnessMap:J,dispersion:de,retroreflection:ie,iridescence:ct,iridescenceMap:G,iridescenceThicknessMap:et,sheen:Ne,sheenColorMap:rt,sheenRoughnessMap:Y,specularMap:z,specularColorMap:st,specularIntensityMap:ut,transmission:Nt,transmissionMap:R,thicknessMap:K,gradientMap:at,opaque:g.transparent===!1&&g.blending===ur&&g.alphaToCoverage===!1,alphaMap:lt,alphaTest:mt,alphaHash:_t,combine:g.combine,mapUv:Lt&&f(g.map.channel),aoMapUv:Pe&&f(g.aoMap.channel),lightMapUv:_e&&f(g.lightMap.channel),bumpMapUv:je&&f(g.bumpMap.channel),normalMapUv:Jt&&f(g.normalMap.channel),displacementMapUv:ue&&f(g.displacementMap.channel),emissiveMapUv:Ie&&f(g.emissiveMap.channel),metalnessMapUv:ke&&f(g.metalnessMap.channel),roughnessMapUv:Ge&&f(g.roughnessMap.channel),anisotropyMapUv:P&&f(g.anisotropyMap.channel),clearcoatMapUv:v&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:G&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:et&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(g.sheenRoughnessMap.channel),specularMapUv:z&&f(g.specularMap.channel),specularColorMapUv:st&&f(g.specularColorMap.channel),specularIntensityMapUv:ut&&f(g.specularIntensityMap.channel),transmissionMapUv:R&&f(g.transmissionMap.channel),thicknessMapUv:K&&f(g.thicknessMap.channel),alphaMapUv:lt&&f(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Jt||He),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(Lt||lt),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&Jt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:vt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Lt&&g.map.isVideoTexture===!0&&jt.getTransfer(g.map.colorSpace)===ae,decodeVideoTextureEmissive:Ie&&g.emissiveMap.isVideoTexture===!0&&jt.getTransfer(g.emissiveMap.colorSpace)===ae,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===On,flipSided:g.side===tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ut&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&g.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function y(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)T.push(F),T.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(m(T,g),p(T,g)),T.push(g.customProgramCacheKey),T.join()}function m(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function p(g,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let T=u[g.type],F;if(T){let C=mi[T];F=cf.clone(C.uniforms)}else F=g.uniforms;return F}function E(g,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new Xx(i,T,g,s),l.push(F),h.set(T,F)),F}function w(g){if(--g.usedTimes===0){let T=l.indexOf(g);l[T]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:b}}function Zx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,y,m,p){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=_,S.materialVariant=a(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=m,S.group=p),t++,S}function c(u,f,_,y,m,p,S){S.reversedDepth===!0&&(m=-m);let E=o(u,f,_,y,m,p);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function l(u,f,_,y,m,p){let S=o(u,f,_,y,m,p);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,f){e.length>1&&e.sort(u||Jx),n.length>1&&n.sort(f||Cf),s.length>1&&s.sort(f||Cf)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Kx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pf,i.set(n,[a])):s>=r.length?(a=new Pf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Ht};break;case"SpotLight":e={position:new I,direction:new I,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){let t=new jx,e=Qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new te,a=new te;function o(l){let h=0,d=0,u=0,f=0,_=0,y=0,m=0,p=0,S=0,E=0,w=0,A=0,b=0,g=0,T=0,F=0;l.sort(ev);for(let B=0,k=l.length;B<k;B++){let U=l[B],H=U.color,Z=U.intensity,tt=U.distance,$=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===qi?$=U.shadow.map.texture:$=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=H.r*Z,d+=H.g*Z,u+=H.b*Z;else if(U.isSunLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[_]=it,n.sunShadowMap[_]=$;let ht=j.getViewportCount();for(let vt=0;vt<ht;vt++)n.sunShadowMatrix[y+vt]=j.getMatrix(vt),n.sunShadowCascade[y+vt]=j._cascadeData[vt];y+=ht,_++}n.sun[f]=nt,f++}else if(U.isDirectionalLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=U.shadow.matrix,A++}n.directional[m]=nt,m++}else if(U.isSpotLight){let nt=t.get(U);nt.position.setFromMatrixPosition(U.matrixWorld),nt.color.copy(H).multiplyScalar(Z),nt.distance=tt,nt.coneCos=Math.cos(U.angle),nt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),nt.decay=U.decay,n.spot[S]=nt;let j=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,j.updateMatrices(U),U.castShadow&&F++),n.spotLightMatrix[S]=j.matrix,U.castShadow){let it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,n.spotShadow[S]=it,n.spotShadowMap[S]=$,g++}S++}else if(U.isRectAreaLight){let nt=t.get(U);nt.color.copy(H).multiplyScalar(Z),nt.halfWidth.set(U.width*.5,0,0),nt.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=nt,E++}else if(U.isPointLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),nt.distance=U.distance,nt.decay=U.decay,U.castShadow){let j=U.shadow,it=e.get(U);it.shadowIntensity=j.intensity,it.shadowBias=j.bias,it.shadowNormalBias=j.normalBias,it.shadowRadius=j.radius,it.shadowMapSize=j.mapSize,it.shadowCameraNear=j.camera.near,it.shadowCameraFar=j.camera.far,n.pointShadow[p]=it,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=U.shadow.matrix,b++}n.point[p]=nt,p++}else if(U.isHemisphereLight){let nt=t.get(U);nt.skyColor.copy(U.color).multiplyScalar(Z),nt.groundColor.copy(U.groundColor).multiplyScalar(Z),n.hemi[w]=nt,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==S||C.rectAreaLength!==E||C.hemiLength!==w||C.numSunShadows!==_||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=E,n.point.length=p,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-F,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=F,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=S,C.rectAreaLength=E,C.hemiLength=w,C.numSunShadows=_,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=T,n.version=tv++)}function c(l,h){let d=0,u=0,f=0,_=0,y=0,m=0,p=h.matrixWorldInverse;for(let S=0,E=l.length;S<E;S++){let w=l[S];if(w.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),d++}else if(w.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(w.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(w.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function If(i){let t=new nv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function iv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new If(i),t.set(s,[o])):r>=a.length?(o=new If(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,av=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ov=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Lf=new te,Ca=new I,Gh=new I;function lv(i,t,e){let n=new Fi,s=new St,r=new St,a=new be,o=new Jo,c=new Ko,l={},h=e.maxTextureSize,d={[Xi]:tn,[tn]:Xi,[On]:On},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Xe;_.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ye(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let p=this.type;this.render=function(b,g,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Td&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let F=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ms),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=p!==this.type;U&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Z=>Z.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Z=b.length;H<Z;H++){let tt=b[H],$=tt.shadow;if($===void 0){Dt("WebGLShadowMap:",tt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let nt=$.getFrameExtents();s.multiply(nt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,$.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=j,$.map===null||U===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===hr){if(tt.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new En(s.x,s.y,{format:qi,type:Zn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),$.map.texture.name=tt.name+".shadowMap",$.map.depthTexture=new Ei(s.x,s.y,Rn),$.map.depthTexture.name=tt.name+".shadowMapDepth",$.map.depthTexture.format=oi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=De,$.map.depthTexture.magFilter=De}else tt.isPointLight?($.map=new Ia(s.x),$.map.depthTexture=new sa(s.x,Yn)):($.map=new En(s.x,s.y),$.map.depthTexture=new Ei(s.x,s.y,Yn)),$.map.depthTexture.name=tt.name+".shadowMap",$.map.depthTexture.format=oi,this.type===ps?($.map.depthTexture.compareFunction=j?bh:Sh,$.map.depthTexture.minFilter=fn,$.map.depthTexture.magFilter=fn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=De,$.map.depthTexture.magFilter=De);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let it=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();tt.isPointLight!==!0&&$.updateMatrices(tt,T);let ht=($.camera.layers.mask&4294967294)!==0?$.camera.layers:T.layers;for(let vt=0;vt<it;vt++){let qt=$.getCamera(vt);if(tt.isPointLight){let Q=$.camera,gt=$.matrix,bt=tt.distance||Q.far;bt!==Q.far&&(Q.far=bt,Q.updateProjectionMatrix()),Ca.setFromMatrixPosition(tt.matrixWorld),Q.position.copy(Ca),Gh.copy(Q.position),Gh.add(av[vt]),Q.up.copy(ov[vt]),Q.lookAt(Gh),Q.updateMatrixWorld(),gt.makeTranslation(-Ca.x,-Ca.y,-Ca.z),Lf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Lf,Q.coordinateSystem,Q.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,vt),i.clear();else{vt===0&&(i.setRenderTarget($.map),i.clear());let Q=$.getViewport(vt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),k.viewport(a)}n=$.getFrustum(vt),w(g,T,qt,tt,ht,this.type)}$.isPointLightShadow!==!0&&this.type===hr&&S($,T),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(F,C,B)};function S(b,g){let T=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new En(s.x,s.y,{format:qi,type:Zn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,T,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,T,f,y,null)}function E(b,g,T,F){let C=null,B=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)C=B;else if(C=T.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=C.uuid,U=g.uuid,H=l[k];H===void 0&&(H={},l[k]=H);let Z=H[U];Z===void 0&&(Z=C.clone(),H[U]=Z,g.addEventListener("dispose",A)),C=Z}if(C.visible=g.visible,C.wireframe=g.wireframe,F===hr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:d[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=T}return C}function w(b,g,T,F,C,B){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&B===hr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let H=t.update(b),Z=b.material;if(Array.isArray(Z)){let tt=H.groups;for(let $=0,nt=tt.length;$<nt;$++){let j=tt[$],it=Z[j.materialIndex];if(it&&it.visible){let ht=E(b,it,F,B);b.onBeforeShadow(i,b,g,T,H,ht,j),i.renderBufferDirect(T,null,H,ht,b,j),b.onAfterShadow(i,b,g,T,H,ht,j)}}}else if(Z.visible){let tt=E(b,Z,F,B);b.onBeforeShadow(i,b,g,T,H,tt,null),i.renderBufferDirect(T,null,H,tt,b,null),b.onAfterShadow(i,b,g,T,H,tt,null)}}let U=b.children;for(let H=0,Z=U.length;H<Z;H++)w(U[H],g,T,F,C,B)}function A(b){b.target.removeEventListener("dispose",A);for(let T in l){let F=l[T],C=b.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function cv(i,t){function e(){let R=!1,K=new be,at=null,lt=new be(0,0,0,0);return{setMask:function(mt){at!==mt&&!R&&(i.colorMask(mt,mt,mt,mt),at=mt)},setLocked:function(mt){R=mt},setClear:function(mt,_t,Ut,ot,Wt){Wt===!0&&(mt*=ot,_t*=ot,Ut*=ot),K.set(mt,_t,Ut,ot),lt.equals(K)===!1&&(i.clearColor(mt,_t,Ut,ot),lt.copy(K))},reset:function(){R=!1,at=null,lt.set(-1,0,0,0)}}}function n(){let R=!1,K=!1,at=null,lt=null,mt=null;return{setReversed:function(_t){if(K!==_t){let Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),K=_t;let ot=mt;mt=null,this.setClear(ot)}},getReversed:function(){return K},setTest:function(_t){_t?pt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(_t){at!==_t&&!R&&(i.depthMask(_t),at=_t)},setFunc:function(_t){if(K&&(_t=rf[_t]),lt!==_t){switch(_t){case Ao:i.depthFunc(i.NEVER);break;case Ro:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Po:i.depthFunc(i.EQUAL);break;case Io:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=_t}},setLocked:function(_t){R=_t},setClear:function(_t){mt!==_t&&(mt=_t,K&&(_t=1-_t),i.clearDepth(_t))},reset:function(){R=!1,at=null,lt=null,mt=null,K=!1}}}function s(){let R=!1,K=null,at=null,lt=null,mt=null,_t=null,Ut=null,ot=null,Wt=null;return{setTest:function(At){R||(At?pt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(At){K!==At&&!R&&(i.stencilMask(At),K=At)},setFunc:function(At,xt,Xt){(at!==At||lt!==xt||mt!==Xt)&&(i.stencilFunc(At,xt,Xt),at=At,lt=xt,mt=Xt)},setOp:function(At,xt,Xt){(_t!==At||Ut!==xt||ot!==Xt)&&(i.stencilOp(At,xt,Xt),_t=At,Ut=xt,ot=Xt)},setLocked:function(At){R=At},setClear:function(At){Wt!==At&&(i.clearStencil(At),Wt=At)},reset:function(){R=!1,K=null,at=null,lt=null,mt=null,_t=null,Ut=null,ot=null,Wt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],y=null,m=!1,p=null,S=null,E=null,w=null,A=null,b=null,g=null,T=new Ht(0,0,0),F=0,C=!1,B=null,k=null,U=null,H=null,Z=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,nt=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=nt>=1):j.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=nt>=2);let it=null,ht={},vt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),Q=new be().fromArray(vt),gt=new be().fromArray(qt);function bt(R,K,at,lt){let mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(R,_t),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<at;Ut++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(K+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return _t}let It={};It[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(js),Jt(!1),ue(nh),pt(i.CULL_FACE),_e(ms);function pt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function zt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function ge(R,K){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[R]===K?!1:(i.bindFramebuffer(R,K),u[R]=K,!0)}function Lt(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function Zt(R,K){let at=_,lt=!1;if(R){at=f.get(K),at===void 0&&(at=[],f.set(K,at));let mt=R.textures;if(at.length!==mt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Ut=mt.length;_t<Ut;_t++)at[_t]=i.COLOR_ATTACHMENT0+_t;at.length=mt.length,lt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,lt=!0);lt&&i.drawBuffers(at)}function he(R){return y!==R?(i.useProgram(R),y=R,!0):!1}let Vt={[gs]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Ad]:i.FUNC_REVERSE_SUBTRACT};Vt[Rd]=i.MIN,Vt[Cd]=i.MAX;let Pe={[Pd]:i.ZERO,[Id]:i.ONE,[Ld]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[Bd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Nd]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[oh]:i.ONE_MINUS_SRC_ALPHA,[Fd]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Gd]:i.CONSTANT_ALPHA,[Hd]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(R,K,at,lt,mt,_t,Ut,ot,Wt,At){if(R===ms){m===!0&&(zt(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),R!==wd){if(R!==p||At!==C){if((S!==gs||A!==gs)&&(i.blendEquation(i.FUNC_ADD),S=gs,A=gs),At)switch(R){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",R);break}else switch(R){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",R);break}E=null,w=null,b=null,g=null,T.set(0,0,0),F=0,p=R,C=At}return}mt=mt||K,_t=_t||at,Ut=Ut||lt,(K!==S||mt!==A)&&(i.blendEquationSeparate(Vt[K],Vt[mt]),S=K,A=mt),(at!==E||lt!==w||_t!==b||Ut!==g)&&(i.blendFuncSeparate(Pe[at],Pe[lt],Pe[_t],Pe[Ut]),E=at,w=lt,b=_t,g=Ut),(ot.equals(T)===!1||Wt!==F)&&(i.blendColor(ot.r,ot.g,ot.b,Wt),T.copy(ot),F=Wt),p=R,C=!1}function je(R,K){R.side===On?zt(i.CULL_FACE):pt(i.CULL_FACE);let at=R.side===tn;K&&(at=!at),Jt(at),R.blending===ur&&R.transparent===!1?_e(ms):_e(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let lt=R.stencilWrite;o.setTest(lt),lt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ke(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(R){B!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),B=R)}function ue(R){R!==Sd?(pt(i.CULL_FACE),R!==k&&(R===nh?i.cullFace(i.BACK):R===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),k=R}function Ie(R){R!==U&&($&&i.lineWidth(R),U=R)}function ke(R,K,at){R?(pt(i.POLYGON_OFFSET_FILL),(H!==K||Z!==at)&&(H=K,Z=at,a.getReversed()&&(K=-K,at=-at),i.polygonOffset(K,at))):zt(i.POLYGON_OFFSET_FILL)}function Ge(R){R?pt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function He(R){R===void 0&&(R=i.TEXTURE0+tt-1),it!==R&&(i.activeTexture(R),it=R)}function O(R,K,at){at===void 0&&(it===null?at=i.TEXTURE0+tt-1:at=it);let lt=ht[at];lt===void 0&&(lt={type:void 0,texture:void 0},ht[at]=lt),(lt.type!==R||lt.texture!==K)&&(it!==at&&(i.activeTexture(at),it=at),i.bindTexture(R,K||It[R]),lt.type=R,lt.texture=K)}function mn(){let R=ht[it];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function ct(){try{i.texSubImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function P(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function v(){try{i.texStorage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function L(){try{i.texImage2D(...arguments)}catch(R){Ot("WebGLState:",R)}}function J(){try{i.texImage3D(...arguments)}catch(R){Ot("WebGLState:",R)}}function G(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function et(R,K){d[R]!==K&&(i.pixelStorei(R,K),d[R]=K)}function rt(R){Q.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Q.copy(R))}function Y(R){gt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),gt.copy(R))}function z(R,K){let at=l.get(K);at===void 0&&(at=new WeakMap,l.set(K,at));let lt=at.get(R);lt===void 0&&(lt=i.getUniformBlockIndex(K,R.name),i.uniformBlockBinding(K,lt,lt),at.set(R,lt))}function st(R,K,at){let mt=l.get(K).get(R);c[mt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,at),c[mt]=at)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},it=null,ht={},u={},c={},f=new WeakMap,_=[],y=null,m=!1,p=null,S=null,E=null,w=null,A=null,b=null,g=null,T=new Ht(0,0,0),F=0,C=!1,B=null,k=null,U=null,H=null,Z=null,Q.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:zt,bindFramebuffer:ge,getBoundFramebuffer:Lt,drawBuffers:Zt,useProgram:he,setBlending:_e,setMaterial:je,setFlipSided:Jt,setCullFace:ue,setLineWidth:Ie,setPolygonOffset:ke,setScissorTest:Ge,activeTexture:He,bindTexture:O,unbindTexture:mn,compressedTexImage2D:de,compressedTexImage3D:ie,texImage2D:L,texImage3D:J,pixelStorei:et,getParameter:G,updateUBOMapping:z,uniformBlockBinding:st,texStorage2D:v,texStorage3D:x,texSubImage2D:ct,texSubImage3D:Ne,compressedTexSubImage2D:Nt,compressedTexSubImage3D:P,scissor:rt,viewport:Y,reset:ut}}function hv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new St,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,y=new FinalizationRegistry(v=>_.delete(v)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(v,x){return m?new OffscreenCanvas(v,x):qr("canvas")}function S(v,x,L){let J=1,G=P(v);if((G.width>L||G.height>L)&&(J=L/Math.max(G.width,G.height)),J<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let et=Math.floor(J*G.width),rt=Math.floor(J*G.height);u===void 0&&(u=p(et,rt));let Y=x?p(et,rt):u;return Y.width=et,Y.height=rt,Y.getContext("2d").drawImage(v,0,0,et,rt),Dt("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+et+"x"+rt+")."),Y}else return"data"in v&&Dt("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),v;return v}function E(v){return v.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function w(v){i.generateMipmap(v)}function A(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(v,x,L,J,G,et=!1){if(v!==null){if(i[v]!==void 0)return i[v];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let rt;J&&(rt=t.get("EXT_texture_norm16"),rt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(L===i.FLOAT&&(Y=i.R32F),L===i.HALF_FLOAT&&(Y=i.R16F),L===i.UNSIGNED_BYTE&&(Y=i.R8),L===i.UNSIGNED_SHORT&&rt&&(Y=rt.R16_EXT),L===i.SHORT&&rt&&(Y=rt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.R8UI),L===i.UNSIGNED_SHORT&&(Y=i.R16UI),L===i.UNSIGNED_INT&&(Y=i.R32UI),L===i.BYTE&&(Y=i.R8I),L===i.SHORT&&(Y=i.R16I),L===i.INT&&(Y=i.R32I)),x===i.RG&&(L===i.FLOAT&&(Y=i.RG32F),L===i.HALF_FLOAT&&(Y=i.RG16F),L===i.UNSIGNED_BYTE&&(Y=i.RG8),L===i.UNSIGNED_SHORT&&rt&&(Y=rt.RG16_EXT),L===i.SHORT&&rt&&(Y=rt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RG8UI),L===i.UNSIGNED_SHORT&&(Y=i.RG16UI),L===i.UNSIGNED_INT&&(Y=i.RG32UI),L===i.BYTE&&(Y=i.RG8I),L===i.SHORT&&(Y=i.RG16I),L===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),L===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),L===i.UNSIGNED_INT&&(Y=i.RGB32UI),L===i.BYTE&&(Y=i.RGB8I),L===i.SHORT&&(Y=i.RGB16I),L===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),L===i.UNSIGNED_INT&&(Y=i.RGBA32UI),L===i.BYTE&&(Y=i.RGBA8I),L===i.SHORT&&(Y=i.RGBA16I),L===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(L===i.UNSIGNED_SHORT&&rt&&(Y=rt.RGB16_EXT),L===i.SHORT&&rt&&(Y=rt.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let z=et?$r:jt.getTransfer(G);L===i.FLOAT&&(Y=i.RGBA32F),L===i.HALF_FLOAT&&(Y=i.RGBA16F),L===i.UNSIGNED_BYTE&&(Y=z===ae?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&rt&&(Y=rt.RGBA16_EXT),L===i.SHORT&&rt&&(Y=rt.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(v,x){let L;return v?x===null||x===Yn||x===xs?L=i.DEPTH24_STENCIL8:x===Rn?L=i.DEPTH32F_STENCIL8:x===dr&&(L=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Yn||x===xs?L=i.DEPTH_COMPONENT24:x===Rn?L=i.DEPTH_COMPONENT32F:x===dr&&(L=i.DEPTH_COMPONENT16),L}function T(v,x){return E(v)===!0||v.isFramebufferTexture&&v.minFilter!==De&&v.minFilter!==fn?Math.log2(Math.max(x.width,x.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?x.mipmaps.length:1}function F(v){let x=new WeakRef(v);n.get(v).__ref=x,_.add(x),y.register(v,x,x)}function C(v){let x=n.get(v).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function B(v){U(v.target)}function k(v){H(v.target)}function U(v){v.removeEventListener("dispose",B),C(v),tt(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&d.delete(v)}function H(v){v.removeEventListener("dispose",k),C(v),nt(v)}function Z(){for(let v of _){let x=v.deref();x!==void 0&&(x.isRenderTarget===!0?H(x):U(x))}_.clear(),d.clear()}function tt(v){let x=n.get(v);if(x.__webglInit===void 0)return;let L=v.source,J=f.get(L);if(J){let G=J[x.__cacheKey];G.usedTimes--,G.usedTimes===0&&$(v),Object.keys(J).length===0&&f.delete(L)}n.remove(v)}function $(v){let x=n.get(v);i.deleteTexture(x.__webglTexture);let L=v.source,J=f.get(L);delete J[x.__cacheKey],a.memory.textures--}function nt(v){let x=n.get(v);x.__depthDisposeCallback&&x.__depthDisposeCallback();let L=v.depthTexture;if(L&&L.renderTarget===v&&U(L),v.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let et=0;et<x.__webglFramebuffer[G].length;et++)i.deleteFramebuffer(x.__webglFramebuffer[G][et]);else i.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)i.deleteFramebuffer(x.__webglFramebuffer[G]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let J=v.textures;for(let G=0,et=J.length;G<et;G++){let rt=n.get(J[G]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(J[G])}n.remove(v)}let j=0;function it(){j=0}function ht(){return j}function vt(v){j=v}function qt(){let v=j;return v>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,v}function Q(v){let x=[];return x.push(v.wrapS),x.push(v.wrapT),x.push(v.wrapR||0),x.push(v.magFilter),x.push(v.minFilter),x.push(v.anisotropy),x.push(v.internalFormat),x.push(v.format),x.push(v.type),x.push(v.generateMipmaps),x.push(v.mipmapsAutoUpdate),x.push(v.premultiplyAlpha),x.push(v.flipY),x.push(v.unpackAlignment),x.push(v.colorSpace),x.join()}function gt(v,x){let L=n.get(v);if(v.isVideoTexture&&Ne(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&L.__version!==v.version){let J=v.image;if(J===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(L,v,x);return}}else v.isExternalTexture&&(L.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+x)}function bt(v,x){let L=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&L.__version!==v.version){_e(L,v,x);return}else v.isExternalTexture&&(L.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+x)}function It(v,x){let L=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&L.__version!==v.version){_e(L,v,x);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+x)}function pt(v,x){let L=n.get(v);if(v.version>0&&L.__version!==v.version){je(L,v,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+x)}let zt={[ls]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},ge={[De]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[mh]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Xd]:i.LINEAR_MIPMAP_NEAREST,[_s]:i.LINEAR_MIPMAP_LINEAR},Lt={[Zd]:i.NEVER,[Th]:i.ALWAYS,[Jd]:i.LESS,[Sh]:i.LEQUAL,[Kd]:i.EQUAL,[bh]:i.GEQUAL,[jd]:i.GREATER,[Qd]:i.NOTEQUAL};function Zt(v,x){let L=x.magFilter,J=x.minFilter;if(x.type===Rn&&x.format!==oi&&x.format!==fi&&t.has("OES_texture_float_linear")===!1&&((L!==De||J!==De&&J!==ul)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=De,J=J!==De&&J!==fn&&x.mipmaps.length>0?ul:De),i.texParameteri(v,i.TEXTURE_WRAP_S,zt[x.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,zt[x.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,zt[x.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,ge[L]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,ge[J]),x.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Lt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===De||x.minFilter!==mh&&x.minFilter!==_s||x.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function he(v,x){let L=!1;v.__webglInit===void 0&&(v.__webglInit=!0,x.addEventListener("dispose",B),F(x));let J=x.source,G=f.get(J);G===void 0&&(G={},f.set(J,G));let et=Q(x);if(et!==v.__cacheKey){G[et]===void 0&&(G[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),G[et].usedTimes++;let rt=G[v.__cacheKey];rt!==void 0&&(G[v.__cacheKey].usedTimes--,rt.usedTimes===0&&$(x)),v.__cacheKey=et,v.__webglTexture=G[et].texture}return L}function Vt(v,x,L){return Math.floor(Math.floor(v/L)/x)}function Pe(v,x,L,J){let et=v.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,L,J,x.data);else{et.sort((ut,R)=>ut.start-R.start);let rt=0;for(let ut=1;ut<et.length;ut++){let R=et[rt],K=et[ut],at=R.start+R.count,lt=Vt(K.start,x.width,4),mt=Vt(R.start,x.width,4);K.start<=at+1&&lt===mt&&Vt(K.start+K.count-1,x.width,4)===lt?R.count=Math.max(R.count,K.start+K.count-R.start):(++rt,et[rt]=K)}et.length=rt+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),z=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ut=0,R=et.length;ut<R;ut++){let K=et[ut],at=Math.floor(K.start/4),lt=Math.ceil(K.count/4),mt=at%x.width,_t=Math.floor(at/x.width),Ut=lt,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,mt,_t,Ut,ot,L,J,x.data)}v.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,z),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function _e(v,x,L){let J=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=i.TEXTURE_3D);let G=he(v,x),et=x.source;e.bindTexture(J,v.__webglTexture,i.TEXTURE0+L);let rt=n.get(et);if(et.version!==rt.__version||G===!0){if(e.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ot=jt.getPrimaries(jt.workingColorSpace),Wt=x.colorSpace===Ci?null:jt.getPrimaries(x.colorSpace),At=x.colorSpace===Ci||ot===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let z=S(x.image,!1,s.maxTextureSize);z=Nt(x,z);let st=r.convert(x.format,x.colorSpace),ut=r.convert(x.type),R=b(x.internalFormat,st,ut,x.normalized,x.colorSpace,x.isVideoTexture);Zt(J,x);let K,at=x.mipmaps,lt=x.isVideoTexture!==!0,mt=rt.__version===void 0||G===!0,_t=et.dataReady,Ut=T(x,z);if(x.isDepthTexture)R=g(x.format===fi,x.type),mt&&(lt?e.texStorage2D(i.TEXTURE_2D,1,R,z.width,z.height):e.texImage2D(i.TEXTURE_2D,0,R,z.width,z.height,0,st,ut,null));else if(x.isDataTexture)if(at.length>0){lt&&mt&&e.texStorage2D(i.TEXTURE_2D,Ut,R,at[0].width,at[0].height);for(let ot=0,Wt=at.length;ot<Wt;ot++)K=at[ot],lt?_t&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,st,ut,K.data):e.texImage2D(i.TEXTURE_2D,ot,R,K.width,K.height,0,st,ut,K.data);x.generateMipmaps=!1}else lt?(mt&&e.texStorage2D(i.TEXTURE_2D,Ut,R,z.width,z.height),_t&&Pe(x,z,st,ut)):e.texImage2D(i.TEXTURE_2D,0,R,z.width,z.height,0,st,ut,z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){lt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,R,at[0].width,at[0].height,z.depth);for(let ot=0,Wt=at.length;ot<Wt;ot++)if(K=at[ot],x.format!==Jn)if(st!==null)if(lt){if(_t)if(x.layerUpdates.size>0){let At=Nh(K.width,K.height,x.format,x.type);for(let xt of x.layerUpdates){let Xt=K.data.subarray(xt*At/K.data.BYTES_PER_ELEMENT,(xt+1)*At/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,xt,K.width,K.height,1,st,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,z.depth,st,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,R,K.width,K.height,z.depth,0,K.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,z.depth,st,ut,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,R,K.width,K.height,z.depth,0,st,ut,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{lt&&mt&&e.texStorage2D(i.TEXTURE_2D,Ut,R,at[0].width,at[0].height);for(let ot=0,Wt=at.length;ot<Wt;ot++)K=at[ot],x.format!==Jn?st!==null?lt?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,st,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,R,K.width,K.height,0,K.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?_t&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,st,ut,K.data):e.texImage2D(i.TEXTURE_2D,ot,R,K.width,K.height,0,st,ut,K.data)}else if(x.isDataArrayTexture)if(lt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,R,z.width,z.height,z.depth),_t)if(x.layerUpdates.size>0){let ot=Nh(z.width,z.height,x.format,x.type);for(let Wt of x.layerUpdates){let At=z.data.subarray(Wt*ot/z.data.BYTES_PER_ELEMENT,(Wt+1)*ot/z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,z.width,z.height,1,st,ut,At)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,st,ut,z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,z.width,z.height,z.depth,0,st,ut,z.data);else if(x.isData3DTexture)lt?(mt&&e.texStorage3D(i.TEXTURE_3D,Ut,R,z.width,z.height,z.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,st,ut,z.data)):e.texImage3D(i.TEXTURE_3D,0,R,z.width,z.height,z.depth,0,st,ut,z.data);else if(x.isFramebufferTexture){if(mt)if(lt)e.texStorage2D(i.TEXTURE_2D,Ut,R,z.width,z.height);else{let ot=z.width,Wt=z.height;for(let At=0;At<Ut;At++)e.texImage2D(i.TEXTURE_2D,At,R,ot,Wt,0,st,ut,null),ot>>=1,Wt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==ot){ot.appendChild(z),d.add(x),ot.onpaint=Xt=>{let Fe=Xt.changedElements;for(let zn of d)Fe.includes(zn.image)&&(zn.needsUpdate=!0)},ot.requestPaint();return}let Wt;try{Wt=ot.getElementImageDefaultSize(z)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;ot.requestPaint();return}let At=Math.ceil(Wt.width),xt=Math.ceil(Wt.height);if(At===0||xt===0)return;(mt||v.__width!==At||v.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),v.__width=At,v.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,z,{width:At,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(lt&&mt){let ot=P(at[0]);e.texStorage2D(i.TEXTURE_2D,Ut,R,ot.width,ot.height)}for(let ot=0,Wt=at.length;ot<Wt;ot++)K=at[ot],lt?_t&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,st,ut,K):e.texImage2D(i.TEXTURE_2D,ot,R,st,ut,K);x.generateMipmaps=!1}else if(lt){if(mt){let ot=P(z);e.texStorage2D(i.TEXTURE_2D,Ut,R,ot.width,ot.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,ut,z)}else e.texImage2D(i.TEXTURE_2D,0,R,st,ut,z);E(x)&&x.mipmapsAutoUpdate===!0&&w(J),rt.__version=et.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function je(v,x,L){if(x.image.length!==6)return;let J=he(v,x),G=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+L);let et=n.get(G);if(G.version!==et.__version||J===!0){e.activeTexture(i.TEXTURE0+L);let rt=jt.getPrimaries(jt.workingColorSpace),Y=x.colorSpace===Ci?null:jt.getPrimaries(x.colorSpace),z=x.colorSpace===Ci||rt===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,ut=x.image[0]&&x.image[0].isDataTexture,R=[];for(let xt=0;xt<6;xt++)!st&&!ut?R[xt]=S(x.image[xt],!0,s.maxCubemapSize):R[xt]=ut?x.image[xt].image:x.image[xt],R[xt]=Nt(x,R[xt]);let K=R[0],at=r.convert(x.format,x.colorSpace),lt=r.convert(x.type),mt=b(x.internalFormat,at,lt,x.normalized,x.colorSpace),_t=x.isVideoTexture!==!0,Ut=et.__version===void 0||J===!0,ot=G.dataReady,Wt=T(x,K);Zt(i.TEXTURE_CUBE_MAP,x);let At;if(x.isDepthTexture){if(mt=g(x.format===fi,x.type),Ut)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,K.width,K.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,K.width,K.height,0,at,lt,null)}else if(st){_t&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,mt,K.width,K.height);for(let xt=0;xt<6;xt++){At=R[xt].mipmaps;for(let Xt=0;Xt<At.length;Xt++){let Fe=At[Xt];x.format!==Jn?at!==null?_t?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,0,0,Fe.width,Fe.height,at,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,mt,Fe.width,Fe.height,0,Fe.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,0,0,Fe.width,Fe.height,at,lt,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,mt,Fe.width,Fe.height,0,at,lt,Fe.data)}}}else{if(At=x.mipmaps,_t&&Ut){At.length>0&&Wt++;let xt=P(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(ut){_t?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,R[xt].width,R[xt].height,at,lt,R[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,R[xt].width,R[xt].height,0,at,lt,R[xt].data);for(let Xt=0;Xt<At.length;Xt++){let zn=At[Xt].image[xt].image;_t?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,0,0,zn.width,zn.height,at,lt,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,mt,zn.width,zn.height,0,at,lt,zn.data)}}else{_t?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,at,lt,R[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,at,lt,R[xt]);for(let Xt=0;Xt<At.length;Xt++){let Fe=At[Xt];_t?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,0,0,at,lt,Fe.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,mt,at,lt,Fe.image[xt])}}}E(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),et.__version=G.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function Jt(v,x,L,J,G,et){let rt=r.convert(L.format,L.colorSpace),Y=r.convert(L.type),z=b(L.internalFormat,rt,Y,L.normalized,L.colorSpace),st=n.get(x),ut=n.get(L);if(ut.__renderTarget=x,!st.__hasExternalTextures){let R=Math.max(1,x.width>>et),K=Math.max(1,x.height>>et);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?e.texImage3D(G,et,z,R,K,x.depth,0,rt,Y,null):e.texImage2D(G,et,z,R,K,0,rt,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,G,ut.__webglTexture,0,ie(x)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,G,ut.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(v,x,L){if(i.bindRenderbuffer(i.RENDERBUFFER,v),x.depthBuffer){let J=x.depthTexture,G=J&&J.isDepthTexture?J.type:null,et=g(x.stencilBuffer,G),rt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(x),et,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(x),et,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,et,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,v)}else{let J=x.textures;for(let G=0;G<J.length;G++){let et=J[G],rt=r.convert(et.format,et.colorSpace),Y=r.convert(et.type),z=b(et.internalFormat,rt,Y,et.normalized,et.colorSpace);ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(x),z,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(x),z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(v,x,L){let J=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=n.get(x.depthTexture);G.__renderTarget=x;let et=J?x.depthTexture.image[0]:x.depthTexture.image;(!G.__webglTexture||et.width!==x.width||et.height!==x.height)&&(et.width=x.width,et.height=x.height,x.depthTexture.needsUpdate=!0),J?pt(x.depthTexture,0):gt(x.depthTexture,0);let rt=G.__webglTexture,Y=ie(x),z=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,st=x.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===oi)ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,z,rt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,st,z,rt,0);else if(x.depthTexture.format===fi)ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,z,rt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,st,z,rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(v){let x=n.get(v),L=v.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==v.depthTexture){let J=v.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){let G=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",G)};J.addEventListener("dispose",G),x.__depthDisposeCallback=G}x.__boundDepthTexture=J}if(v.depthTexture&&!x.__autoAllocateDepthBuffer)if(L)for(let J=0;J<6;J++)Ie(x.__webglFramebuffer[J],v,J);else v.texture.mipmaps.length>0?Ie(x.__webglFramebuffer[0],v,0):Ie(x.__webglFramebuffer,v,0);else if(L){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=i.createRenderbuffer(),ue(x.__webglDepthbuffer[J],v,!1);else{let G=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,et)}}else if(v.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ue(x.__webglDepthbuffer,v,!1);else{let G=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(v,x,L){let J=n.get(v);x!==void 0&&Jt(J.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&ke(v)}function He(v){let x=v.texture,L=n.get(v),J=n.get(x);v.addEventListener("dispose",k),F(v);let G=v.textures,et=v.isWebGLCubeRenderTarget===!0,rt=G.length>1;if(rt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=x.version,a.memory.textures++),et){L.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){L.__webglFramebuffer[Y]=[];for(let z=0;z<x.mipmaps.length;z++)L.__webglFramebuffer[Y][z]=i.createFramebuffer()}else L.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){L.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)L.__webglFramebuffer[Y]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(rt)for(let Y=0,z=G.length;Y<z;Y++){let st=n.get(G[Y]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&ct(v)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let Y=0;Y<G.length;Y++){let z=G[Y];L.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[Y]);let st=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),R=b(z.internalFormat,st,ut,z.normalized,z.colorSpace,v.isXRRenderTarget===!0),K=ie(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,R,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,L.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(L.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let z=0;z<x.mipmaps.length;z++)Jt(L.__webglFramebuffer[Y][z],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,z);else Jt(L.__webglFramebuffer[Y],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(rt){for(let Y=0,z=G.length;Y<z;Y++){let st=G[Y],ut=n.get(st),R=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(R=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,ut.__webglTexture),Zt(R,st),Jt(L.__webglFramebuffer,v,st,i.COLOR_ATTACHMENT0+Y,R,0),E(st)&&w(R)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(Y=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,J.__webglTexture),Zt(Y,x),x.mipmaps.length>0)for(let z=0;z<x.mipmaps.length;z++)Jt(L.__webglFramebuffer[z],v,x,i.COLOR_ATTACHMENT0,Y,z);else Jt(L.__webglFramebuffer,v,x,i.COLOR_ATTACHMENT0,Y,0);E(x)?w(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}v.depthBuffer&&ke(v)}function O(v){let x=v.textures;for(let L=0,J=x.length;L<J;L++){let G=x[L];if(E(G)&&G.mipmapsAutoUpdate===!0){let et=A(v),rt=n.get(G).__webglTexture;e.bindTexture(et,rt),w(et),e.unbindTexture()}}}let mn=[];function de(v){if(v.samples>0){if(ct(v)===!1){let x=v.textures,L=v.width,J=v.height,G=i.COLOR_BUFFER_BIT,et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(v),Y=x.length>1;if(Y)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let st=0;st<x.length;st++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[st]);let ut=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,L,J,0,0,L,J,G,i.NEAREST),c===!0&&(mn.length=0,mn.push(i.COLOR_ATTACHMENT0+st),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&mn.push(et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,rt.__webglColorRenderbuffer[st]);let ut=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&c){let x=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ie(v){return Math.min(s.maxSamples,v.samples)}function ct(v){let x=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ne(v){let x=a.render.frame;h.get(v)!==x&&(h.set(v,x),v.update())}function Nt(v,x){let L=v.colorSpace,J=v.format,G=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||L!==Xr&&L!==Ci&&(jt.getTransfer(L)===ae?(J!==Jn||G!==yn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",L)),x}function P(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=qt,this.resetTextureUnits=it,this.getTextureUnits=ht,this.setTextureUnits=vt,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=It,this.setTextureCube=pt,this.rebindTextures=Ge,this.setupRenderTarget=He,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=ct,this.dispose=Z}function uv(i,t){function e(n,s=Ci){let r,a=jt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===_h)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===Jn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===Ma||n===Sa||n===ba||n===Ta)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===yl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Tl||n===wl||n===El||n===Al||n===wa||n===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===Tl)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Ol||n===Fl||n===Bl||n===zl||n===kl||n===Gl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===ql||n===Ea||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ui({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends $n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,_=null,y=typeof XRWebGLBinding<"u",m=new Zh,p={},S=e.getContextAttributes(),E=null,w=null,A=[],b=[],g=new St,T=null,F=null,C=new ln;C.viewport=new be;let B=new ln;B.viewport=new be;let k=[C,B],U=new ll,H=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let gt=A[Q];return gt===void 0&&(gt=new ir,A[Q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Q){let gt=A[Q];return gt===void 0&&(gt=new ir,A[Q]=gt),gt.getGripSpace()},this.getHand=function(Q){let gt=A[Q];return gt===void 0&&(gt=new ir,A[Q]=gt),gt.getHandSpace()};function tt(Q){let gt=b.indexOf(Q.inputSource);if(gt===-1)return;let bt=A[gt];bt!==void 0&&(bt.update(Q.inputSource,Q.frame,l||a),bt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",nt);for(let Q=0;Q<A.length;Q++){let gt=b[Q];gt!==null&&(b[Q]=null,A[Q].disconnect(gt))}H=null,Z=null,m.reset();for(let Q in p)delete p[Q];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,w=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(g.width,g.height,!1),F!==null){let Q=F.camera;Q.fov=F.fov,Q.zoom=F.zoom,Q.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",$),s.addEventListener("inputsourceschange",nt),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,It=null,pt=null;S.depth&&(pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=S.stencil?fi:oi,It=S.stencil?xs:Yn);let zt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new En(u.textureWidth,u.textureHeight,{format:Jn,type:yn,depthTexture:new Ei(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new En(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(Q){for(let gt=0;gt<Q.removed.length;gt++){let bt=Q.removed[gt],It=b.indexOf(bt);It>=0&&(b[It]=null,A[It].disconnect(bt))}for(let gt=0;gt<Q.added.length;gt++){let bt=Q.added[gt],It=b.indexOf(bt);if(It===-1){for(let zt=0;zt<A.length;zt++)if(zt>=b.length){b.push(bt),It=zt;break}else if(b[zt]===null){b[zt]=bt,It=zt;break}if(It===-1)break}let pt=A[It];pt&&pt.connect(bt)}}function j(Q,gt){gt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(gt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let gt=Q.near,bt=Q.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),U.near=B.near=C.near=gt,U.far=B.far=C.far=bt,(H!==U.near||Z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,Z=U.far),U.layers.mask=Q.layers.mask|6,C.layers.mask=U.layers.mask&-5,B.layers.mask=U.layers.mask&-3;let It=Q.parent,pt=U.cameras;j(U,It);for(let zt=0;zt<pt.length;zt++)j(pt[zt],It);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&Q.isPerspectiveCamera&&(F={camera:Q,fov:Q.fov,zoom:Q.zoom}),it(Q,U,It)};function it(Q,gt,bt){bt===null?Q.matrix.copy(gt.matrixWorld):(Q.matrix.copy(bt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(gt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(gt.projectionMatrix),Q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=er*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Q){return p[Q]};let ht=null;function vt(Q,gt){if(h=gt.getViewerPose(l||a),_=gt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let It=!1;bt.length!==U.cameras.length&&(U.cameras.length=0,It=!0);for(let Lt=0;Lt<bt.length;Lt++){let Zt=bt[Lt],he=null;if(f!==null)he=f.getViewport(Zt);else{let Pe=d.getViewSubImage(u,Zt);he=Pe.viewport,Lt===0&&(t.setRenderTargetTextures(w,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(w))}let Vt=k[Lt];Vt===void 0&&(Vt=new ln,Vt.layers.enable(Lt),Vt.viewport=new be,k[Lt]=Vt),Vt.matrix.fromArray(Zt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Zt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(he.x,he.y,he.width,he.height),Lt===0&&(U.matrix.copy(Vt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),It===!0&&U.cameras.push(Vt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Lt=d.getDepthInformation(bt[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(pt&&pt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Lt=0;Lt<bt.length;Lt++){let Zt=bt[Lt].camera;if(Zt){let he=p[Zt];he||(he=new ra,p[Zt]=he);let Vt=d.getCameraImage(Zt);he.sourceTexture=Vt}}}}for(let bt=0;bt<A.length;bt++){let It=b[bt],pt=A[bt];It!==null&&pt!==void 0&&pt.update(It,gt,l||a)}ht&&ht(Q,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let qt=new Df;qt.setAnimationLoop(vt),this.setAnimationLoop=function(Q){ht=Q},this.dispose=function(){}}},pv=new te,Vf=new Bt;Vf.set(-1,0,0,0,1,0,0,0,1);function mv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ih(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,E,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),E=S.envMap,w=S.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gv(i,t,e,n){let s={},r={};function a(S,E){let w=E.program;n.uniformBlockBinding(S,w,s[S.id])}function o(S,E){let w=s[S.id];w===void 0&&(_(S),w=c(S),s[S.id]=w,S.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(S,A);let b=t.render.frame;r[S.id]!==b&&(l(S),r[S.id]=b)}function c(S){let E=i.createBuffer(),w=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(S){let E=s[S.id],w=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,g=w.length;b<g;b++){let T=w[b];if(Array.isArray(T))for(let F=0,C=T.length;F<C;F++)h(T[F],b,F,A);else h(T,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,E,w,A){if(u(S,E,w,A)===!0){let b=S.__offset,g=S.value;if(Array.isArray(g)){let T=0;for(let F=0;F<g.length;F++){let C=g[F],B=y(C,!0);d(C,S.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,S.__data)}}function d(S,E,w){typeof S=="number"||typeof S=="boolean"?E[w]=S:S.isMatrix3?(E[w]=S.elements[0],E[w+1]=S.elements[1],E[w+2]=S.elements[2],E[w+3]=0,E[w+4]=S.elements[3],E[w+5]=S.elements[4],E[w+6]=S.elements[5],E[w+7]=0,E[w+8]=S.elements[6],E[w+9]=S.elements[7],E[w+10]=S.elements[8],E[w+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-w),w):S.toArray(E,w)}function u(S,E,w,A){let b=S.value,g=E+"_"+w;if(Array.isArray(b)){A[g]===void 0&&(A[g]=[]);let T=A[g],F=!1;for(let C=0;C<b.length;C++)f(b[C],T,C)===!0&&(F=!0);return F}return f(b,A,g)}function f(S,E,w){if(E[w]===void 0)return typeof S=="number"||typeof S=="boolean"?E[w]=S:ArrayBuffer.isView(S)?E[w]=S.slice():E[w]=S.clone(),!0;{let A=E[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function _(S){let E=S.uniforms,w=0,A=16;for(let g=0,T=E.length;g<T;g++){let F=Array.isArray(E[g])?E[g]:[E[g]];for(let C=0,B=F.length;C<B;C++){let k=F[C],U=Array.isArray(k.value)?k.value:[k.value],H=Array.isArray(E[g])||Array.isArray(k.value),Z=w;for(let $=0,nt=U.length;$<nt;$++){let j=U[$],it=y(j,H),ht=w%A,vt=ht%it.boundary,qt=ht+vt;w+=vt,qt!==0&&A-qt<it.storage&&(w+=A-qt),$===0&&(Z=w),w+=it.storage}let tt=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new tt((w-Z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=Z}}let b=w%A;return b>0&&(w+=A-b),S.__size=w,S.__cache={},this}function y(S,E){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(S){let E=S.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function xv(){return pi===null&&(pi=new Qr(_v,16,16,qi,Zn),pi.name="DFG_LUT",pi.minFilter=fn,pi.magFilter=fn,pi.wrapS=ai,pi.wrapT=ai,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Ql=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=yn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=f,m=new Set([xl,_l,gl]),p=new Set([yn,Yn,dr,xs,fl,pl]),S=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,g=[],T=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,k=null,U=null,H=null,Z=null;this._outputColorSpace=Qe;let tt=0,$=0,nt=null,j=-1,it=null,ht=new be,vt=new be,qt=null,Q=new Ht(0),gt=0,bt=e.width,It=e.height,pt=1,zt=null,ge=null,Lt=new be(0,0,bt,It),Zt=new be(0,0,bt,It),he=!1,Vt=new Fi,Pe=new zo,_e=!1,je=!1,Jt=new te,ue=new I,Ie=new be,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function He(){return nt===null?pt:1}let O=n;function mn(M,D){return e.getContext(M,D)}let de,ie,ct,Ne,Nt,P,v,x,L,J,G,et,rt,Y,z,st,ut,R,K,at,lt,mt,_t;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",xt,!1),O===null){let D="webgl2";if(O=mn(D,M),O===null)throw mn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(M){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ot("WebGLRenderer: "+M.message),M}function Ut(){de=new C_(O),de.init(),lt=new uv(O,de),ie=new x_(O,de,t,lt),ct=new cv(O,de),ie.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),U=O.createFramebuffer(),H=O.createFramebuffer(),Z=O.createFramebuffer(),Ne=new L_(O),Nt=new Zx,P=new hv(O,de,ct,Nt,ie,lt,Ne),v=new R_(C),x=new Im(O),mt=new g_(O,x),L=new P_(O,x,Ne,mt),J=new N_(O,L,x,mt,Ne),R=new D_(O,ie,P),z=new v_(Nt),G=new Yx(C,v,de,ie,mt,z),et=new mv(C,Nt),rt=new Kx,Y=new iv(de),ut=new m_(C,v,ct,J,_,c),st=new lv(C,J,ie),_t=new gv(O,Ne,ie,ct),K=new __(O,de,Ne),at=new I_(O,de,Ne),Ne.programs=G.programs,C.capabilities=ie,C.extensions=de,C.properties=Nt,C.renderLists=rt,C.shadowMap=st,C.state=ct,C.info=Ne}y!==yn&&(F=new O_(y,e.width,e.height,o,s,r));let ot=new Jh(C,O);this.xr=ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=de.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=de.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(M){M===void 0||M===pt||(pt=M,this.setSize(bt,It,!1))},this.getSize=function(M){return M.set(bt,It)},this.setSize=function(M,D,q=!0){if(ot.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=M,It=D,e.width=Math.floor(M*pt),e.height=Math.floor(D*pt),q===!0&&(e.style.width=M+"px",e.style.height=D+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(bt*pt,It*pt).floor()},this.setDrawingBufferSize=function(M,D,q){bt=M,It=D,pt=q,e.width=Math.floor(M*q),e.height=Math.floor(D*q),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(y===yn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ht)},this.getViewport=function(M){return M.copy(Lt)},this.setViewport=function(M,D,q,V){M.isVector4?Lt.set(M.x,M.y,M.z,M.w):Lt.set(M,D,q,V),ct.viewport(ht.copy(Lt).multiplyScalar(He()).round())},this.getScissor=function(M){return M.copy(Zt)},this.setScissor=function(M,D,q,V){M.isVector4?Zt.set(M.x,M.y,M.z,M.w):Zt.set(M,D,q,V),ct.scissor(vt.copy(Zt).multiplyScalar(He()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(M){ct.setScissorTest(he=M)},this.setOpaqueSort=function(M){zt=M},this.setTransparentSort=function(M){ge=M},this.getClearColor=function(M){return M.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,q=!0){let V=0;if(M){let W=!1;if(nt!==null){let dt=nt.texture.format;W=m.has(dt)}if(W){let dt=nt.texture.type,Tt=p.has(dt),ft=ut.getClearColor(),Mt=ut.getClearAlpha(),Pt=ft.r,Ft=ft.g,Kt=ft.b;Tt?(S[0]=Pt,S[1]=Ft,S[2]=Kt,S[3]=Mt,O.clearBufferuiv(O.COLOR,0,S)):(E[0]=Pt,E[1]=Ft,E[2]=Kt,E[3]=Mt,O.clearBufferiv(O.COLOR,0,E))}else V|=O.COLOR_BUFFER_BIT}D&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),F!==null&&F.dispose(),ut.dispose(),rt.dispose(),Y.dispose(),P.dispose(),Nt.dispose(),v.dispose(),J.dispose(),L.dispose(),mt.dispose(),_t.dispose(),G.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",vu),ot.removeEventListener("sessionend",yu),Ki.stop()};function Wt(M){M.preventDefault(),Eh("WebGLRenderer: Context Lost."),B=!0}function At(){Eh("WebGLRenderer: Context Restored."),B=!1;let M=Ne.autoReset,D=st.enabled,q=st.autoUpdate,V=st.needsUpdate,W=st.type;Ut(),Ne.autoReset=M,st.enabled=D,st.autoUpdate=q,st.needsUpdate=V,st.type=W}function xt(M){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Xt(M){let D=M.target;D.removeEventListener("dispose",Xt),Fe(D)}function Fe(M){zn(M),Nt.remove(M)}function zn(M){let D=Nt.get(M).programs;D!==void 0&&(D.forEach(function(q){G.releaseProgram(q)}),(M.isShaderMaterial||M.isNodeMaterial)&&G.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,q,V,W,dt){D===null&&(D=ke);let Tt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=gp(M,D,q,V,W);ct.setMaterial(V,Tt);let Mt=q.index,Pt=1;if(V.wireframe===!0){if(Mt=L.getWireframeAttribute(q),Mt===void 0)return;Pt=2}let Ft=q.drawRange,Kt=q.attributes.position,Et=Ft.start*Pt,Yt=(Ft.start+Ft.count)*Pt;dt!==null&&(Et=Math.max(Et,dt.start*Pt),Yt=Math.min(Yt,(dt.start+dt.count)*Pt)),Mt!==null?(Et=Math.max(Et,0),Yt=Math.min(Yt,Mt.count)):Kt!=null&&(Et=Math.max(Et,0),Yt=Math.min(Yt,Kt.count));let Ue=Yt-Et;if(Ue<0||Ue===1/0)return;mt.setup(W,V,ft,q,Mt);let Se,xe=K;if(Mt!==null&&(Se=x.get(Mt),xe=at,xe.setIndex(Se)),W.isMesh)V.wireframe===!0?(ct.setLineWidth(V.wireframeLinewidth*He()),xe.setMode(O.LINES)):xe.setMode(O.TRIANGLES);else if(W.isLine){let nn=V.linewidth;nn===void 0&&(nn=1),ct.setLineWidth(nn*He()),W.isLineSegments?xe.setMode(O.LINES):W.isLineLoop?xe.setMode(O.LINE_LOOP):xe.setMode(O.LINE_STRIP)}else W.isPoints?xe.setMode(O.POINTS):W.isSprite&&xe.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(de.get("WEBGL_multi_draw"))xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let nn=W._multiDrawStarts,wt=W._multiDrawCounts,dn=W._multiDrawCount,se=Mt?x.get(Mt).bytesPerElement:1,ji=Nt.get(V).currentProgram.getUniforms();for(let sn=0;sn<dn;sn++)ji.setValue(O,"_gl_DrawID",sn),xe.render(nn[sn]/se,wt[sn])}else if(W.isInstancedMesh)xe.renderInstances(Et,Ue,W.count);else if(q.isInstancedBufferGeometry){let nn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,wt=Math.min(q.instanceCount,nn);xe.renderInstances(Et,Ue,wt)}else xe.render(Et,Ue)};function xu(M,D,q,V){k!==null&&M.isNodeMaterial&&k.setObject(V,M),_e===!0&&z.setState(M,q,!1),M.transparent===!0&&M.side===On&&M.forceSinglePass===!1?(M.side=tn,M.needsUpdate=!0,Cr(M,D,V),M.side=Xi,M.needsUpdate=!0,Cr(M,D,V),M.side=On):Cr(M,D,V)}this.compile=function(M,D,q=null){q===null&&(q=M),k!==null&&k.renderStart(M,D,q),b=Y.get(q),b.init(D),T.push(b),q.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),M!==q&&M.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),je=this.localClippingEnabled,_e=z.init(this.clippingPlanes,je),_e===!0&&z.setGlobalState(this.clippingPlanes,D),k!==null&&st.render(b.state.shadowsArray,q,D);let V=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let ft=dt[Tt];xu(ft,q,D,W),V.add(ft)}else xu(dt,q,D,W),V.add(dt)}),b=T.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(M,D,q=null){let V=this.compile(M,D,q);return new Promise(W=>{function dt(){if(V.forEach(function(Tt){let Mt=Nt.get(Tt).currentProgram;(Mt===void 0||Mt.isReady())&&V.delete(Tt)}),V.size===0){W(M);return}setTimeout(dt,10)}de.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let fc=null;function pp(M){fc&&fc(M)}function vu(){Ki.stop()}function yu(){Ki.start()}let Ki=new Df;Ki.setAnimationLoop(pp),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(M){fc=M,ot.setAnimationLoop(M),M===null?Ki.stop():Ki.start()},ot.addEventListener("sessionstart",vu),ot.addEventListener("sessionend",yu),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(M,D);let q=ot.enabled===!0&&ot.isPresenting===!0,V=F!==null&&(nt===null||q)&&F.begin(C,nt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(D),D=ot.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,D,nt),b=Y.get(M,T.length),b.init(D),b.state.textureUnits=P.getTextureUnits(),T.push(b),Jt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Pe.setFromArrayCamera(D):Vt.setFromProjectionMatrix(Jt,Ln,D.reversedDepth),je=this.localClippingEnabled,_e=z.init(this.clippingPlanes,je),A=rt.get(M,g.length),A.init(),g.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Tt=C.xr.getDepthSensingMesh();Tt!==null&&pc(Tt,D,-1/0,C.sortObjects)}pc(M,D,0,C.sortObjects),A.finish(),k!==null&&k.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(zt,ge),Ge=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ge&&ut.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),_e===!0&&z.beginShadows();let W=b.state.shadowsArray;if(st.render(W,M,D),_e===!0&&z.endShadows(),(V&&F.hasRenderPass())===!1){let Tt=A.opaque,ft=A.transmissive;if(b.setupLights(),D.isArrayCamera){let Mt=D.cameras;if(ft.length>0)for(let Pt=0,Ft=Mt.length;Pt<Ft;Pt++){let Kt=Mt[Pt];Su(Tt,ft,M,Kt)}Ge&&ut.render(M);for(let Pt=0,Ft=Mt.length;Pt<Ft;Pt++){let Kt=Mt[Pt];Mu(A,M,Kt,Kt.viewport)}}else ft.length>0&&Su(Tt,ft,M,D),Ge&&ut.render(M),Mu(A,M,D)}nt!==null&&$===0&&(P.updateMultisampleRenderTarget(nt),P.updateRenderTargetMipmap(nt)),V&&F.end(C),M.isScene===!0&&M.onAfterRender(C,M,D),mt.resetDefaultState(),j=-1,it=null,T.pop(),T.length>0?(b=T[T.length-1],P.setTextureUnits(b.state.textureUnits),_e===!0&&z.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,k!==null&&k.renderEnd()};function pc(M,D,q,V){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Tt=D.isArrayCamera?Pe:Vt;if(!M.frustumCulled||M.intersectsFrustum(Tt)){V&&Ie.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Jt);let ft=J.update(M),Mt=M.material;Mt.visible&&A.push(M,ft,Mt,q,Ie.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Tt=D.isArrayCamera?Pe:Vt;if(!M.frustumCulled||M.intersectsFrustum(Tt)){let ft=J.update(M),Mt=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ie.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ie.copy(ft.boundingSphere.center)),Ie.applyMatrix4(M.matrixWorld).applyMatrix4(Jt)),Array.isArray(Mt)){let Pt=ft.groups;for(let Ft=0,Kt=Pt.length;Ft<Kt;Ft++){let Et=Pt[Ft],Yt=Mt[Et.materialIndex];Yt&&Yt.visible&&A.push(M,ft,Yt,q,Ie.z,Et,D)}}else Mt.visible&&A.push(M,ft,Mt,q,Ie.z,null,D)}}}let dt=M.children;for(let Tt=0,ft=dt.length;Tt<ft;Tt++)pc(dt[Tt],D,q,V)}function Mu(M,D,q,V){let{opaque:W,transmissive:dt,transparent:Tt}=M;b.setupLightsView(q),_e===!0&&z.setGlobalState(C.clippingPlanes,q),V&&ct.viewport(ht.copy(V)),W.length>0&&Wa(W,D,q),dt.length>0&&Wa(dt,D,q),Tt.length>0&&Wa(Tt,D,q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Su(M,D,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Et=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new En(1,1,{generateMipmaps:!0,type:Et?Zn:yn,minFilter:_s,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let dt=b.state.transmissionRenderTarget[V.id],Tt=V.viewport||ht;dt.setSize(Tt.z*C.transmissionResolutionScale,Tt.w*C.transmissionResolutionScale);let ft=C.getRenderTarget(),Mt=C.getActiveCubeFace(),Pt=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(Q),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),Ge&&ut.render(q);let Ft=C.toneMapping;C.toneMapping=di;let Kt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),_e===!0&&z.setGlobalState(C.clippingPlanes,V),Wa(M,q,V),P.updateMultisampleRenderTarget(dt),P.updateRenderTargetMipmap(dt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Yt=0,Ue=D.length;Yt<Ue;Yt++){let Se=D[Yt],{object:xe,geometry:nn,material:wt,group:dn}=Se;if(wt.side===On&&xe.layers.test(V.layers)){let se=wt.side;wt.side=tn,wt.needsUpdate=!0,bu(xe,q,V,nn,wt,dn),wt.side=se,wt.needsUpdate=!0,Et=!0}}Et===!0&&(P.updateMultisampleRenderTarget(dt),P.updateRenderTargetMipmap(dt))}C.setRenderTarget(ft,Mt,Pt),C.setClearColor(Q,gt),Kt!==void 0&&(V.viewport=Kt),C.toneMapping=Ft}function Wa(M,D,q){let V=D.isScene===!0?D.overrideMaterial:null;for(let W=0,dt=M.length;W<dt;W++){let Tt=M[W],{object:ft,geometry:Mt,group:Pt}=Tt,Ft=Tt.material;Ft.allowOverride===!0&&V!==null&&(Ft=V),ft.layers.test(q.layers)&&bu(ft,D,q,Mt,Ft,Pt)}}function bu(M,D,q,V,W,dt){k!==null&&W.isNodeMaterial&&k.setObject(M,W),M.onBeforeRender(C,D,q,V,W,dt),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(C,D,q,V,M,dt),W.transparent===!0&&W.side===On&&W.forceSinglePass===!1?(W.side=tn,W.needsUpdate=!0,C.renderBufferDirect(q,D,V,W,M,dt),W.side=Xi,W.needsUpdate=!0,C.renderBufferDirect(q,D,V,W,M,dt),W.side=On):C.renderBufferDirect(q,D,V,W,M,dt),M.onAfterRender(C,D,q,V,W,dt)}function Tu(M){let D=0;for(let q of M)q.texture!==null&&D++;return D}function Cr(M,D,q){D.isScene!==!0&&(D=ke);let V=Nt.get(M),W=b.state.lights,dt=b.state.shadowsArray,Tt=W.state.version,ft=G.getParameters(M,W.state,dt,D,q,b.state.lightProbeGridArray),Mt=G.getProgramCacheKey(ft),Pt=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let Ft=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=v.get(M.envMap||V.environment,Ft),V.envMapRotation=V.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Pt===void 0&&(M.addEventListener("dispose",Xt),Pt=new Map,V.programs=Pt,V.programVariants=new Map);let Kt=Pt.get(Mt);if(Kt!==void 0){if(V.currentProgram===Kt&&V.lightsStateVersion===Tt)return Eu(M,ft),Kt}else ft.uniforms=G.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,q,ft),M.onBeforeCompile(ft,C),Kt=G.acquireProgram(ft,Mt),Pt.set(Mt,Kt),V.uniforms=ft.uniforms;let Et=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Et.clippingPlanes=z.uniform),Eu(M,ft),V.needsLights=xp(M),V.lightsStateVersion=Tt,V.needsLights&&(Et.ambientLightColor.value=W.state.ambient,Et.sunLights.value=W.state.sun,Et.sunLightShadows.value=W.state.sunShadow,Et.directionalLights.value=W.state.directional,Et.directionalLightShadows.value=W.state.directionalShadow,Et.spotLights.value=W.state.spot,Et.spotLightShadows.value=W.state.spotShadow,Et.rectAreaLights.value=W.state.rectArea,Et.ltc_1.value=W.state.rectAreaLTC1,Et.ltc_2.value=W.state.rectAreaLTC2,Et.pointLights.value=W.state.point,Et.pointLightShadows.value=W.state.pointShadow,Et.hemisphereLights.value=W.state.hemi,Et.sunShadowMatrix.value=W.state.sunShadowMatrix,Et.sunShadowCascade.value=W.state.sunShadowCascade,Et.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Et.spotLightMatrix.value=W.state.spotLightMatrix,Et.spotLightMap.value=W.state.spotLightMap,Et.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Tu(b.state.lightProbeGridArray),V.currentProgram=Kt,V.uniformsList=null,Kt}function mp(M,D,q,V,W){let dt=Nt.get(M),Tt=dt.currentProgram.id+","+V+","+W,ft=dt.programVariants.get(Tt);return ft===void 0?(ft=Cr(M,D,q),dt.programVariants.set(Tt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=V,dt.toneMapping=W),ft}function wu(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=pr.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Eu(M,D){let q=Nt.get(M);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function gp(M,D,q,V,W){D.isScene!==!0&&(D=ke),P.resetTextureUnits();let dt=D.fog,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,ft=nt===null?C.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:jt.workingColorSpace,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pt=v.get(V.envMap||Tt,Mt),Ft=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Kt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!q.morphAttributes.position,Yt=!!q.morphAttributes.normal,Ue=!!q.morphAttributes.color,Se=di;V.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Se=C.toneMapping);let xe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,nn=xe!==void 0?xe.length:0,wt=Nt.get(V),dn=b.state.lights;if(_e===!0&&(je===!0||M!==it)){let Ae=M===it&&V.id===j;z.setState(V,M,Ae)}let se=!1,ji=!1;V.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==dn.state.version||W.isBatchedMesh&&wt.batching===!1||!W.isBatchedMesh&&wt.batching===!0||W.isBatchedMesh&&wt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&wt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&wt.instancing===!1||!W.isInstancedMesh&&wt.instancing===!0||W.isSkinnedMesh&&wt.skinning===!1||!W.isSkinnedMesh&&wt.skinning===!0||W.isInstancedMesh&&wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&wt.instancingMorph===!1&&W.morphTexture!==null||wt.envMap!==Pt||V.fog===!0&&wt.fog!==dt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==z.numPlanes||wt.numIntersection!==z.numIntersection)||wt.vertexAlphas!==Ft||wt.vertexTangents!==Kt||wt.morphTargets!==Et||wt.morphNormals!==Yt||wt.morphColors!==Ue||wt.morphTargetsCount!==nn||wt.numLightProbeGrids!==Tu(b.state.lightProbeGridArray)?se=!0:(wt.outputColorSpace!==ft||wt.toneMapping!==Se)&&(ji=!0):(se=!0,wt.__version=V.version);let sn=wt.currentProgram;(se===!0||ji===!0)&&(sn=ji===!0?mp(V,D,W,ft,Se):Cr(V,D,W),k&&V.isNodeMaterial&&k.onUpdateProgram(V,sn,wt));let Xa=!1,Ii=!1,Qi=!1,ee=sn.getUniforms(),Ze=wt.uniforms;if(ct.useProgram(sn.program)&&(Xa=!0,Ii=!0,Qi=!0),V.id!==j&&(j=V.id,Ii=!0),Xa||it!==M){ct.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ee.setValue(O,"projectionMatrix",M.projectionMatrix),ee.setValue(O,"viewMatrix",M.matrixWorldInverse);let Ve=ee.map.cameraPosition;Ve!==void 0&&Ve.setValue(O,ue.setFromMatrixPosition(M.matrixWorld)),ie.logarithmicDepthBuffer&&ee.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ee.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),it!==M&&(it=M,Ii=!0,Qi=!0)}if(wt.needsLights&&(dn.state.sunShadowMap.length>0&&ee.setValue(O,"sunShadowMap",dn.state.sunShadowMap,P),dn.state.directionalShadowMap.length>0&&ee.setValue(O,"directionalShadowMap",dn.state.directionalShadowMap,P),dn.state.spotShadowMap.length>0&&ee.setValue(O,"spotShadowMap",dn.state.spotShadowMap,P),dn.state.pointShadowMap.length>0&&ee.setValue(O,"pointShadowMap",dn.state.pointShadowMap,P)),W.isSkinnedMesh){ee.setOptional(O,W,"bindMatrix"),ee.setOptional(O,W,"bindMatrixInverse");let Ae=W.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ee.setValue(O,"boneTexture",Ae.boneTexture,P))}W.isBatchedMesh&&(ee.setOptional(O,W,"batchingTexture"),ee.setValue(O,"batchingTexture",W._matricesTexture,P),ee.setOptional(O,W,"batchingIdTexture"),ee.setValue(O,"batchingIdTexture",W._indirectTexture,P),ee.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ee.setValue(O,"batchingColorTexture",W._colorsTexture,P));let kn=q.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&R.update(W,q,sn),(Ii||wt.receiveShadow!==W.receiveShadow)&&(wt.receiveShadow=W.receiveShadow,ee.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(Ze.envMapIntensity.value=D.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=xv()),Ii){if(ee.setValue(O,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&_p(Ze,Qi),dt&&V.fog===!0&&et.refreshFogUniforms(Ze,dt),et.refreshMaterialUniforms(Ze,V,pt,It,b.state.transmissionRenderTarget[M.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Ae=w,Ve=0;for(let ei of b.state.lightProbeGridArray)ei.texture!==null&&(Ae.textures[Ve]=ei.texture,Ae.min[Ve]=ei.boundingBox.min,Ae.max[Ve]=ei.boundingBox.max,Ae.resolution[Ve]=ei.resolution,Ae.intensity[Ve]=ei.intensity,Ve++);for(let ei in Ae)Ae[ei].length=Ve;Ze.probesSH.value=Ae.textures,Ze.probesMin.value=Ae.min,Ze.probesMax.value=Ae.max,Ze.probesResolution.value=Ae.resolution,Ze.probesIntensity.value=Ae.intensity}pr.upload(O,wu(wt),Ze,P)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(pr.upload(O,wu(wt),Ze,P),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ee.setValue(O,"center",W.center),ee.setValue(O,"modelViewMatrix",W.modelViewMatrix),ee.setValue(O,"normalMatrix",W.normalMatrix),ee.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ae=V.uniformsGroups;for(let Ve=0,ei=Ae.length;Ve<ei;Ve++){let Ru=Ae[Ve];_t.update(Ru,sn),_t.bind(Ru,sn)}}return sn}function _p(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function xp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(M,D,q){let V=Nt.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Nt.get(M.texture).__webglTexture=D,Nt.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let q=Nt.get(M);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,q=0){nt=M,tt=D,$=q;let V=null,W=!1,dt=!1;if(M){let ft=Nt.get(M);if(ft.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(O.FRAMEBUFFER,ft.__webglFramebuffer),ht.copy(M.viewport),vt.copy(M.scissor),qt=M.scissorTest,ct.viewport(ht),ct.scissor(vt),ct.setScissorTest(qt),j=-1;return}else if(ft.__webglFramebuffer===void 0)P.setupRenderTarget(M);else if(ft.__hasExternalTextures)P.rebindTextures(M,Nt.get(M.texture).__webglTexture,Nt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ft=M.depthTexture;if(ft.__boundDepthTexture!==Ft){if(Ft!==null&&Nt.has(Ft)&&(M.width!==Ft.image.width||M.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(M)}}let Mt=M.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let Pt=Nt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pt[D])?V=Pt[D][q]:V=Pt[D],W=!0):M.samples>0&&P.useMultisampledRTT(M)===!1?V=Nt.get(M).__webglMultisampledFramebuffer:Array.isArray(Pt)?V=Pt[q]:V=Pt,ht.copy(M.viewport),vt.copy(M.scissor),qt=M.scissorTest}else ht.copy(Lt).multiplyScalar(pt).round(),vt.copy(Zt).multiplyScalar(pt).round(),qt=he;if(q!==0&&(V=U),ct.bindFramebuffer(O.FRAMEBUFFER,V)&&ct.drawBuffers(M,V),ct.viewport(ht),ct.scissor(vt),ct.setScissorTest(qt),W){let ft=Nt.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,q)}else if(dt){let ft=D;for(let Mt=0;Mt<M.textures.length;Mt++){let Pt=Nt.get(M.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,q,ft)}}else if(M!==null&&q!==0){let ft=Nt.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,q)}j=-1};function Au(M){let D=Nt.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=ie.textureFormatReadable(M.format),D.__typeReadable=ie.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,q,V,W,dt,Tt,ft=0){if(!(M&&M.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Nt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Pt=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Mt);try{let Ft=M.textures[ft],Kt=Ft.format,Et=Ft.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let Yt=Au(Ft);if(Yt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-V&&q>=0&&q<=M.height-W&&O.readPixels(D,q,V,W,lt.convert(Kt),lt.convert(Et),dt)}finally{ct.bindFramebuffer(O.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(M,D,q,V,W,dt,Tt,ft=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Nt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(D>=0&&D<=M.width-V&&q>=0&&q<=M.height-W){let Pt=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Mt);let Ft=M.textures[ft],Kt=Ft.format,Et=Ft.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let Yt=Au(Ft);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.bufferData(O.PIXEL_PACK_BUFFER,dt.byteLength,O.STREAM_READ),O.readPixels(D,q,V,W,lt.convert(Kt),lt.convert(Et),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);let Se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await sf(O,Se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,dt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ue),O.deleteSync(Se),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,q=0){let V=Math.pow(2,-q),W=Math.floor(M.image.width*V),dt=Math.floor(M.image.height*V),Tt=D!==null?D.x:0,ft=D!==null?D.y:0;P.setTexture2D(M,0),ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Tt,ft,W,dt),ct.unbindTexture()},this.copyTextureToTexture=function(M,D,q=null,V=null,W=0,dt=0){let Tt,ft,Mt,Pt,Ft,Kt,Et,Yt,Ue,Se=M.isCompressedTexture?M.mipmaps[dt]:M.image;if(q!==null)Tt=q.max.x-q.min.x,ft=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,Ft=q.min.y,Kt=q.isBox3?q.min.z:0;else{let ee=Math.pow(2,-W);Tt=Math.floor(M.width*ee),ft=Math.floor(M.height*ee),M.isDataArrayTexture?Mt=Se.depth:M.isData3DTexture?Mt=Math.floor(Se.depth*ee):Mt=1,Pt=0,Ft=0,Kt=0}V!==null?(Et=V.x,Yt=V.y,Ue=V.z):(Et=0,Yt=0,Ue=0);let xe=lt.convert(D.format),nn=lt.convert(D.type),wt;D.isData3DTexture?(P.setTexture3D(D,0),wt=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(P.setTexture2DArray(D,0),wt=O.TEXTURE_2D_ARRAY):(P.setTexture2D(D,0),wt=O.TEXTURE_2D),ct.activeTexture(O.TEXTURE0),ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ct.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let dn=ct.getParameter(O.UNPACK_ROW_LENGTH),se=ct.getParameter(O.UNPACK_IMAGE_HEIGHT),ji=ct.getParameter(O.UNPACK_SKIP_PIXELS),sn=ct.getParameter(O.UNPACK_SKIP_ROWS),Xa=ct.getParameter(O.UNPACK_SKIP_IMAGES);ct.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Kt);let Ii=M.isDataArrayTexture||M.isData3DTexture,Qi=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let ee=Nt.get(M),Ze=Nt.get(D),kn=Nt.get(ee.__renderTarget),Ae=Nt.get(Ze.__renderTarget);ct.bindFramebuffer(O.READ_FRAMEBUFFER,kn.__webglFramebuffer),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ve=0;Ve<Mt;Ve++)Ii&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(M).__webglTexture,W,Kt+Ve),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(D).__webglTexture,dt,Ue+Ve)),O.blitFramebuffer(Pt,Ft,Pt+Tt,Ft+ft,Et,Yt,Et+Tt,Yt+ft,O.DEPTH_BUFFER_BIT,O.NEAREST);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Nt.has(M)){let ee=Nt.get(M),Ze=Nt.get(D);ct.bindFramebuffer(O.READ_FRAMEBUFFER,H),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,Z);for(let kn=0;kn<Mt;kn++)Ii?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ee.__webglTexture,W,Kt+kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ee.__webglTexture,W),Qi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ze.__webglTexture,dt,Ue+kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ze.__webglTexture,dt),W!==0?O.blitFramebuffer(Pt,Ft,Pt+Tt,Ft+ft,Et,Yt,Et+Tt,Yt+ft,O.COLOR_BUFFER_BIT,O.NEAREST):Qi?O.copyTexSubImage3D(wt,dt,Et,Yt,Ue+kn,Pt,Ft,Tt,ft):O.copyTexSubImage2D(wt,dt,Et,Yt,Pt,Ft,Tt,ft);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Qi?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(wt,dt,Et,Yt,Ue,Tt,ft,Mt,xe,nn,Se.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,dt,Et,Yt,Ue,Se.width,Se.height,Mt,xe,Se.data):O.texSubImage3D(wt,dt,Et,Yt,Ue,Tt,ft,Mt,xe,nn,Se):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,dt,Et,Yt,Tt,ft,xe,nn,Se.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,dt,Et,Yt,Se.width,Se.height,xe,Se.data):O.texSubImage2D(O.TEXTURE_2D,dt,Et,Yt,Tt,ft,xe,nn,Se);ct.pixelStorei(O.UNPACK_ROW_LENGTH,dn),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,se),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,ji),ct.pixelStorei(O.UNPACK_SKIP_ROWS,sn),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Xa),dt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(wt),ct.unbindTexture()},this.initRenderTarget=function(M){Nt.get(M).__webglFramebuffer===void 0&&P.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?P.setTextureCube(M,0):M.isData3DTexture?P.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?P.setTexture2DArray(M,0):P.setTexture2D(M,0),ct.unbindTexture()},this.resetState=function(){tt=0,$=0,nt=null,ct.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var La=new I;function Fn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;La.copy(t),La[n]=0,La.normalize();let l=.5*a/(a+o),h=1-La.angleTo(i)/c;return Math.sign(La[e])===1?h*l:o/(a+o)+l+l*(1-h)}var nc=class i extends vn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new I,l=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,_=d.length/6,y=new I,m=.5/a;for(let p=0,S=0;p<d.length;p+=3,S+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/_)){case 0:y.set(1,0,0),f[S+0]=Fn(y,l,"z","y",r,n),f[S+1]=1-Fn(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),f[S+0]=1-Fn(y,l,"z","y",r,n),f[S+1]=1-Fn(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),f[S+0]=1-Fn(y,l,"x","z",r,t),f[S+1]=Fn(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),f[S+0]=1-Fn(y,l,"x","z",r,t),f[S+1]=1-Fn(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),f[S+0]=1-Fn(y,l,"x","y",r,t),f[S+1]=1-Fn(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),f[S+0]=Fn(y,l,"x","y",r,t),f[S+1]=1-Fn(y,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ic=class extends cs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new vn;t.deleteAttribute("uv");let e=new Un({side:tn}),n=new Un,s=new ma(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ye(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ea(t,n,6),o=new cn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new ye(t,xr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ye(t,xr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ye(t,xr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ye(t,xr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new ye(t,xr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new ye(t,xr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function xr(i){return new ha({color:0,emissive:16777215,emissiveIntensity:i})}var Wf={type:"change"},jh={type:"start"},$f={type:"end"},sc=new hs,Xf=new Tn,vv=Math.cos(70*Ch.DEG2RAD),Ye=new I,Mn=2*Math.PI,re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kh=1e-6,rc=class extends _a{constructor(t,e=null){super(t,e),this.state=re.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new wn,this._lastTargetPosition=new I,this._quat=new wn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cr,this._sphericalDelta=new cr,this._scale=1,this._panOffset=new I,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new I,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mv.bind(this),this._onPointerDown=yv.bind(this),this._onPointerUp=Sv.bind(this),this._onContextMenu=Cv.bind(this),this._onMouseWheel=wv.bind(this),this._onKeyDown=Ev.bind(this),this._onTouchStart=Av.bind(this),this._onTouchMove=Rv.bind(this),this._onMouseDown=bv.bind(this),this._onMouseMove=Tv.bind(this),this._interceptControlDown=Pv.bind(this),this._interceptControlUp=Iv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Wf),this.update(),this.state=re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ye.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(sc.origin.copy(this.object.position),sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sc.direction))<vv?this.object.lookAt(this.target):(Xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),sc.intersectPlane(Xf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kh||this._lastTargetPosition.distanceToSquared(this.target)>Kh?(this.dispatchEvent(Wf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mn/60*this.autoRotateSpeed*t:Mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ye.copy(s).sub(this.target);let r=Ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function yv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Mv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Sv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($f),this.state=re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function bv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=re.DOLLY;break;case Vi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}break;case Vi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(jh)}function Tv(i){switch(this.state){case re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function wv(i){this.enabled===!1||this.enableZoom===!1||this.state!==re.NONE||(i.preventDefault(),this.dispatchEvent(jh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent($f))}function Ev(i){this.enabled!==!1&&this._handleKeyDown(i)}function Av(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wi.ROTATE:if(this.enableRotate===!1){this.state=re.NONE;break}this._handleTouchStartRotate(i),this.state=re.TOUCH_ROTATE;break;case Wi.PAN:if(this.enablePan===!1){this.state=re.NONE;break}this._handleTouchStartPan(i),this.state=re.TOUCH_PAN;break;default:this.state=re.NONE}break;case 2:switch(this.touches.TWO){case Wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=re.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=re.TOUCH_DOLLY_ROTATE;break;default:this.state=re.NONE}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(jh)}function Rv(i){switch(this._trackPointer(i),this.state){case re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=re.NONE}}function Cv(i){this.enabled!==!1&&i.preventDefault()}function Pv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Iv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qf(i){let t=new Ql({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=ps,t.toneMapping=xa,t.toneMappingExposure=1;let e=new cs,n=new mr(t);e.environment=n.fromScene(new ic,.03).texture,e.environmentIntensity=.55;let s=new or("#fff6ec",2.6);s.position.set(900,2300,1300),s.target.position.set(150,0,-100),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-1300,right:1300,top:1300,bottom:-1300,near:300,far:5e3}),s.shadow.bias=-5e-4,s.shadow.normalBias=3,s.shadow.radius=4,e.add(s,s.target);let r=new or("#c9b6ff",.8);r.position.set(-1500,900,-900),e.add(r);let a=(P,v,x=0,L={})=>new Un({color:P,roughness:v,metalness:x,...L}),o={weiss:new Ai({color:"#eceef3",roughness:.38,metalness:.04,clearcoat:.5,clearcoatRoughness:.3}),grau:a("#5d6270",.5,.35),dunkel:new Ai({color:"#23252e",roughness:.5,metalness:.2,clearcoat:.2}),gummi:a("#17181d",.9),stahl:a("#c7ccd6",.25,1),alu:a("#aeb4c0",.42,.85),violett:new Ai({color:"#6b46d9",roughness:.3,metalness:.5,clearcoat:.5}),gelb:a("#f2b705",.55),rohteil:a("#8d929c",.5,.8),fertig:a("#e3e7ee",.16,1),masch:new Ai({color:"#dfe3ea",roughness:.5,metalness:.1,clearcoat:.3}),blau:a("#3a4568",.5,.2),glas:new Ai({color:"#aebfd6",roughness:.08,transparent:!0,opacity:.28,metalness:.1}),holz:a("#2f5fb3",.6),schwarz:a("#0d0e12",.35,.3)},c=new fe;c.matrixAutoUpdate=!1,c.matrix.set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),e.add(c);let l=(P,v,x,L=c,J=!0)=>{let G=new ye(P,v);return x&&G.position.set(...x),G.castShadow=J,G.receiveShadow=!0,L.add(G),G},h=(P,v,x,L=8)=>new nc(P,v,x,3,Math.min(L,P/2.05,v/2.05,x/2.05)),d=(P,v,x="z",L=40,J=P)=>{let G=new aa(J,P,v,L);return x==="z"?G.rotateX(Math.PI/2):x==="x"?G.rotateZ(-Math.PI/2):G},u=(P,v,x)=>{let L=new ca(P,v,8,60);return x==="x"?L.rotateY(Math.PI/2):x==="y"?L.rotateX(Math.PI/2):L},f=(P,v,x,L,J)=>{let G=document.createElement("canvas");G.width=512,G.height=Math.round(512*x/v);let et=G.getContext("2d");J&&(et.fillStyle=J,et.fillRect(0,0,G.width,G.height)),et.fillStyle=L,et.textAlign="center",et.textBaseline="middle",et.font=`700 ${G.height*.66}px Barlow,Arial,sans-serif`,et.fillText(P,256,G.height*.54);let rt=new ds(G);return rt.colorSpace=Qe,rt.anisotropy=8,new ye(new zi(v,x),new Un({map:rt,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2}))},_=(P,v,x,L)=>{let J=new I().crossVectors(new I(...x),new I(...L));return P.quaternion.setFromRotationMatrix(new te().makeBasis(new I(...x),new I(...L),J)),P.position.set(...v),P};{let P=document.createElement("canvas");P.width=P.height=512;let v=P.getContext("2d");v.fillStyle="#b9bcc6",v.fillRect(0,0,512,512);for(let G=0;G<5200;G++){v.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"60,60,80"},${Math.random()*.06})`;let et=1+Math.random()*3;v.fillRect(Math.random()*512,Math.random()*512,et,et)}v.strokeStyle="#8f93a0",v.lineWidth=2,v.strokeRect(0,0,512,512);let x=new ds(P);x.colorSpace=Qe,x.wrapS=x.wrapT=ls,x.repeat.set(4,4),x.anisotropy=8;let L=l(new vn(2500,2700,24),a("#ffffff",.75,0,{map:x}),[130,-60,-512],c,!1);L.receiveShadow=!0;let J=(G,et,rt,Y)=>l(new vn(rt,Y,2),o.gelb,[G,et,-499],c,!1);J(130,-1290,2200,26),J(130,1170,2200,26),J(-957,-60,26,2434),J(1217,-60,26,2434)}let y=(P,v)=>{l(d(22,1300,"z",20),o.gelb,[P,v,150]),l(h(110,110,12,4),o.dunkel,[P,v,-494])},m=(P,v,x,L)=>{let J=[],G=Math.round(Math.hypot(x-P,L-v)/46);for(let rt=0;rt<=G;rt++){let Y=P+(x-P)*rt/G,z=v+(L-v)*rt/G;J.push(Y,z,-380,Y,z,780)}for(let rt=-380;rt<=780;rt+=58)J.push(P,v,rt,x,L,rt);let et=new Xe;et.setAttribute("position",new xn(new Float32Array(J),3)),c.add(new na(et,new Bi({color:"#4b5063",transparent:!0,opacity:.5})))};for(let[P,v]of[[[-957,1170],[-957,390]],[[-957,390],[-957,-390]],[[-957,-390],[-957,-1290]],[[-957,1170],[-330,1170]],[[-330,1170],[450,1170]],[[450,1170],[1217,1170]]])m(...P,...v);for(let P of[[-957,1170],[-957,390],[-957,-390],[-957,-1290],[-330,1170],[450,1170],[1217,1170]])y(...P);l(h(360,360,470,18),o.blau,[0,0,-265]),l(h(460,460,28,10),o.dunkel,[0,0,-486]),l(h(330,330,26,8),o.grau,[0,0,-16]);for(let P of[-1,1])for(let v of[-1,1])l(d(16,14),o.stahl,[P*195,v*195,-468]);let p=new fe;c.add(p);let S=(P,v,x,L,J,G="z",et=P)=>l(d(P,v,G,48,et),x,L,J);S(150,40,o.dunkel,[0,0,16],p),S(135,110,o.weiss,[0,0,88],p,"z",118),l(h(150,130,90,14),o.weiss,[-120,0,75],p),l(h(20,90,50,4),o.dunkel,[-198,0,75],p),l(u(121,4),o.violett,[0,0,146],p);let E=new fe;c.add(E),S(118,60,o.weiss,[0,0,182],E,"z",112),l(h(190,170,200,34),o.weiss,[-6,0,285],E),S(96,206,o.weiss,[Us,0,Ns],E,"y"),S(80,214,o.dunkel,[Us,0,Ns],E,"y"),l(h(110,120,130,22),o.dunkel,[-95,0,330],E);{let P=_(f("DIA R6",130,40,"#2b1457"),[-8,-86.5,262],[1,0,0],[0,0,1]);E.add(P)}let w=new fe;w.position.set(Us,0,Ns),E.add(w);for(let P of[-1,1]){l(h(Je+70,34,128,17),o.weiss,[Je/2,P*92,0],w),l(h(Je-130,8,46,4),o.violett,[Je/2,P*109,0],w),S(60,10,o.dunkel,[0,P*112,0],w,"y"),S(48,10,o.dunkel,[Je,P*112,0],w,"y");for(let v=0;v<6;v++)l(d(5,6,"y",12),o.stahl,[Je+34*Math.cos(v*Math.PI/3),P*118,34*Math.sin(v*Math.PI/3)],w)}l(h(Je-190,150,90,20),o.weiss,[Je/2,0,0],w);{let P=_(f("R6-900",150,44,"#2b1457"),[Je/2,-113.5,34],[1,0,0],[0,0,1])}let A=new fe;A.position.set(Je,0,0),w.add(A),S(66,148,o.weiss,[0,0,0],A,"y"),l(h(190,136,150,36),o.weiss,[10,0,30],A),l(h(90,120,110,20),o.dunkel,[-95,0,36],A),S(60,60,o.weiss,[125,0,Ls],A,"x",54);let b=new fe;b.position.set(0,0,Ls),A.add(b),l(u(54,3.5,"x"),o.violett,[158,0,0],b),S(53,170,o.weiss,[245,0,0],b,"x",46);for(let P of[-1,1])l(h(120,20,84,10),o.weiss,[ts-22,P*44,0],b);l(h(40,96,84,12),o.weiss,[342,0,0],b);for(let P of[-1,1])S(32,8,o.dunkel,[ts,P*55,0],b,"y");let g=new fe;g.position.set(ts,0,0),b.add(g),S(38,66,o.weiss,[0,0,0],g,"y"),S(36,46,o.weiss,[38,0,0],g,"x"),l(u(36,2.5,"x"),o.violett,[56,0,0],g);let T=new fe;g.add(T),S(33,18,o.stahl,[70,0,0],T,"x"),S(38,12,o.dunkel,[86,0,0],T,"x"),l(h(62,104,58,8),o.dunkel,[122,0,0],T),l(h(6,60,30,2),o.violett,[122,0,30],T),l(h(12,126,40,3),o.alu,[158,0,0],T);let F=[-1,1].map(P=>{let v=new fe;return T.add(v),l(h(18,20,34,3),o.alu,[172,0,0],v),l(h(74,10,28,2.5),o.stahl,[212,P*5,0],v),l(h(34,4,26,1),o.gummi,[232,-P*1.5,0],v),v});for(let P of[-1,1])l(d(6,14,"z",16),o.stahl,[112,P*30,34],T);let C=new ye(new Xe,o.gummi);C.castShadow=!0,c.add(C);let B=0,k=gn[0];l(h(170,870,60,6),o.alu,[k,-715,42]),l(new vn(136,850,4),o.gummi,[k,-712,98]);let U=document.createElement("canvas");U.width=64,U.height=64;{let P=U.getContext("2d");P.fillStyle="#24262e",P.fillRect(0,0,64,64),P.fillStyle="#343742",P.fillRect(0,0,64,6)}let H=new ds(U);H.colorSpace=Qe,H.wrapS=H.wrapT=ls,H.repeat.set(1,14);let Z=l(new zi(132,846),a("#fff",.85,0,{map:H}),[k,-712,100.4]);for(let P of[-1,1])l(h(12,870,34,4),o.weiss,[k+P*78,-715,100]);for(let P of[-1080,-400])for(let v of[-1,1])l(h(40,40,500,4),o.grau,[k+v*60,P,-250]);S(34,150,o.stahl,[k,-288,66],c,"x"),l(h(140,12,40,3),o.gelb,[k,-278,120]);for(let P of[-1,1])l(h(22,30,60,4),o.dunkel,[k+P*88,gn[1],130]);let tt=l(d(1.6,150,"x",8),new qn({color:"#ff2b2b"}),[k,gn[1],130],c,!1);l(h(110,170,130,10),o.blau,[k+140,-900,20]),l(h(260,240,24,5),o.alu,[600,0,88]);for(let P of[490,710])for(let v of[-95,95])l(h(34,34,580,4),o.grau,[P,v,-212]);l(h(230,210,10,3),o.grau,[600,0,-300]);let $=l(new sr(26,31,48),new qn({color:"#b3246e",side:On}),[600,0,100.6],c,!1),nt=new fe;c.add(nt),l(h(220,176,4,1.5),o.stahl,[612,0,102],nt);let j=(P,v,x=1)=>{let L=new Xe().setFromPoints(P.map(J=>new I(...J)));return new us(L,new Bi({color:v,linewidth:x}))};{let[P,v,x,L,J]=ns.p,G=[[...P,104.8],[...v,104.8]];for(let et=-90;et<=90;et+=6)G.push([640+60*Math.cos(et*Qt),60*Math.sin(et*Qt),104.8]);G.push([...J,104.8],[...P,104.8]),l(new ar(new fs(G.map(et=>new I(...et)),!1,"catmullrom",.01),220,1.6,6),new qn({color:"#b3246e"}),null,nt,!1)}let it=Lr.map(P=>{let v=new fe;c.add(v),l(d(3,P[2]-100-12),o.stahl,[P[0],P[1],100+(P[2]-112)/2],v),l(d(6,12,"z",20,.6),o.stahl,[P[0],P[1],P[2]-6],v);let x=l(new rr(5,20,14),new Un({color:"#e02237",emissive:"#e02237",emissiveIntensity:.5}),[P[0],P[1],P[2]-13],v);return v.k=x,v});l(h(300,210,26,4),o.holz,[520,330,87]);for(let P=0;P<6;P++){let v=ii(P);l(new sr(25,28,40),new qn({color:"#ffffff"}),[v[0],v[1],100.5],c,!1);let x=f(""+(P+1),24,24,"#ffffff");x.position.set(v[0],v[1],100.7),c.add(x)}l(h(330,240,30,4),o.grau,[520,330,58]);for(let P of[385,655])for(let v of[240,420])l(h(36,36,540,4),o.grau,[P,v,-228]);let ht=(P,v,x,L,J,G,et,rt=6)=>l(h(v-P,L-x,G-J,rt),et,[(P+v)/2,(x+L)/2,(J+G)/2]);ht(-330,-250,500,1e3,-500,900,o.masch,10),ht(150,230,500,1e3,-500,900,o.masch,10),ht(-330,230,500,1e3,800,980,o.masch,14),ht(-330,230,960,1e3,-500,900,o.masch),ht(-330,230,502,1e3,-500,60,o.masch,10),ht(-250,150,498,506,-470,20,o.blau,3),ht(-250,150,944,962,60,800,o.grau,3),ht(-334,-246,494,502,500,760,o.dunkel,3);{let P=f("CNC 500",260,56,"#ffffff");_(P,[-50,497,890],[1,0,0],[0,0,1]),c.add(P),ht(-250,150,494,502,850,930,o.violett,3)}let vt=new fe;vt.position.set(We[0],We[1]+90,0),c.add(vt),S(46,220,o.alu,[0,0,690],vt),S(34,60,o.stahl,[0,0,552],vt,"z",22),S(7,70,o.stahl,[0,0,490],vt),l(h(200,170,40,6),o.grau,[We[0],We[1]+90,790]),ht(-130,30,590,710,60,100,o.dunkel,5);let qt=[-1,1].map(P=>{let v=new fe;return v.position.set(We[0],We[1],110),c.add(v),l(h(34,70,20,3),o.stahl,[P*46,0,0],v),v}),Q=new fe;c.add(Q),l(h(400,10,740,4),o.glas,[-50,484,430],Q,!1);for(let P of[-246,146])l(h(18,18,740,4),o.weiss,[P,484,430],Q);for(let P of[64,796])l(h(410,18,18,4),o.weiss,[-50,484,P],Q);l(h(14,22,150,5),o.dunkel,[120,472,430],Q);let gt=["#e02237","#f2b705","#19c463"].map((P,v)=>l(d(20,34,"z",24),new Un({color:P,emissive:P,emissiveIntensity:.05,roughness:.35}),[190,700,1090-v*36]));S(9,30,o.stahl,[190,700,996]);let bt=d(ni,Cn,"z",48),It=new fe,pt=new Map,zt=()=>{let P=new fe;return c.add(P),P.roh=l(bt,o.rohteil,[0,0,Cn/2],P),P.fe=new fe,P.add(P.fe),l(d(ni,26,"z",48),o.fertig,[0,0,13],P.fe),l(d(ni-1.6,20,"z",48),o.fertig,[0,0,35],P.fe),l(d(17,14,"z",48,15.5),o.fertig,[0,0,52],P.fe),l(d(7,1,"z",30),o.schwarz,[0,0,59.3],P.fe),P},ge=new fe;ge.matrixAutoUpdate=!1,c.add(ge),[["#ff3040","x"],["#19c463","y"],["#3b82ff","z"]].forEach(([P,v])=>{let x=new qn({color:P,depthTest:!1,transparent:!0}),L=v==="x"?[35,0,0]:v==="y"?[0,35,0]:[0,0,35],J=L.map(rt=>rt*2.2),G=new ye(d(2,70,v==="y"?"yy":v,8),x),et=new ye(d(6,16,v==="y"?"yy":v,12,.5),x);G.position.set(...L),et.position.set(...J),G.renderOrder=et.renderOrder=9,ge.add(G,et)});let Lt=700,Zt=new Xe,he=new Float32Array(Lt*3);Zt.setAttribute("position",new xn(he,3)),Zt.setDrawRange(0,0);let Vt=new us(Zt,new Bi({color:"#e0247f",depthTest:!1,transparent:!0,opacity:.9}));Vt.frustumCulled=!1,Vt.renderOrder=8,c.add(Vt);let Pe=0,_e=null,je=new fe;c.add(je);let Jt=new ln(32,1,30,12e3),ue=new rc(Jt,i);ue.enableDamping=!0,ue.dampingFactor=.1,ue.enablePan=!1,ue.enableZoom=!1,ue.minDistance=350,ue.maxDistance=4600,ue.maxPolarAngle=1.62;let Ie=1,ke=1,Ge=Math.min(2,devicePixelRatio||1),He=[0,0],O="zelle",mn={zelle:[[2150,1420,2050],[190,130,-90]],greifer:null,maschine:[[720,900,350],[-50,150,-620]],oben:[[320,2700,60],[319,0,0]],palette:[[1150,650,350],[480,120,-250]]},de=(P="zelle")=>{if(O=P,P==="greifer")return Ne(1);let[v,x]=mn[P],L=P==="zelle"||P==="oben"?Math.max(1,1.15/(Ie/ke)):1;ue.target.set(...x),Jt.position.set(...v.map((J,G)=>x[G]+(J-x[G])*L)),ue.update()},ie=new I,ct=[445,0,650],Ne=P=>{if(ie.set(ct[0],ct[2]+30,-ct[1]),P){ue.target.copy(ie),Jt.position.set(ie.x+430,ie.y+190,ie.z+400),ue.update();return}let v=ie.clone().sub(ue.target);ue.target.add(v),Jt.position.add(v)};de();let Nt=0;return{ansicht:de,schirm(P){let v=new I(P[0],P[2],-P[1]).project(Jt);return v.z<1?[(v.x+1)/2*Ie,(1-v.y)/2*ke]:null},get art(){return O},mass(P,v){let x=!(Ie>1);Ie=P,ke=v,t.setPixelRatio(Ge),t.setSize(P,v,!1),Jt.aspect=P/v,Jt.updateProjectionMatrix(),x&&de(O)},versatz(P){Nt=P,P?Jt.setViewOffset(Ie,ke,P/2,0,Ie,ke):Jt.clearViewOffset()},zoom(P){let v=Jt.position.clone().sub(ue.target);v.setLength(Math.min(4600,Math.max(350,v.length()/P))),Jt.position.copy(ue.target).add(v)},spurweg(){Pe=0,_e=null,Zt.setDrawRange(0,0)},zeige(P){Vt.visible=P.spur,ge.visible=P.tcp,je.visible=P.punkte},punkte(P){je.clear();for(let[v,x,L]of P){let J=new fe;J.position.set(...x);let G=new ye(new rr(L?9:6,16,12),new qn({color:L?"#e0247f":"#2b1457",depthTest:!1,transparent:!0}));G.renderOrder=7,J.add(G),je.add(J)}},bild(P,v){let x=P.q,L=ne(x);E.rotation.z=-x[0]*Qt,w.rotation.y=x[1]*Qt,A.rotation.y=x[2]*Qt,b.rotation.x=-x[3]*Qt,g.rotation.y=x[4]*Qt,T.rotation.x=-x[5]*Qt;let J=P.halt?25:P.out[1]?4:36;F.forEach((z,st)=>{let ut=(st?1:-1)*J;z.position.y+=(ut-z.position.y)*Math.min(1,v*14)});for(let[z,st]of pt)P.teile.includes(z)||(c.remove(st),pt.delete(z));for(let z of P.teile){let st=pt.get(z);if(st||pt.set(z,st=zt()),st.position.set(z.x,z.y,z.z),st.fe.visible=!!z.f,st.roh.visible=!z.f,z.h){let ut=L.R,R=new te().set(ut[0][0],-ut[0][1],-ut[0][2],0,ut[1][0],-ut[1][1],-ut[1][2],0,ut[2][0],-ut[2][1],-ut[2][2],0,0,0,0,1);st.quaternion.setFromRotationMatrix(R);let K=new I(0,0,z.d).applyQuaternion(st.quaternion);st.position.set(L.p[0]+K.x+(z.dx||0),L.p[1]+K.y+(z.dy||0),L.p[2]+K.z)}else z.kipp||st.quaternion.identity();st.visible=!z.weg||z.z>-501}P.out[2]&&(H.offset.y-=v*260/60.4*0+v*260/846*14),tt.visible=!0,tt.material.color.set(P.in(1)?"#19c463":"#ff2b2b");let G=P.out[3]&&P.vise(1)?-4:P.out[3]?-6:10;qt.forEach((z,st)=>{let ut=We[0]+(st?1:-1)*(G+(P.out[3]&&P.vise(1),0));z.position.x+=(ut-z.position.x)*Math.min(1,v*12)}),Q.position.x=(P.m.tuer-1)*395*-1*-1,Q.position.x=-395*(1-P.m.tuer);let et=P.m.z==="laeuft"&&P.m.t>.9&&P.m.t<4.6;vt.position.y=We[1]+(et?18*Math.sin(P.m.t*5):90),vt.position.x=We[0]+(et?18*Math.cos(P.m.t*5):0),vt.position.z+=((et?-290:0)-vt.position.z)*Math.min(1,v*7),et&&(vt.children[2].rotation.z+=v*40);let rt=P.not||P.offen;[rt,!rt&&P.m.z==="laeuft",!rt&&P.m.z!=="laeuft"].forEach((z,st)=>gt[st].material.emissiveIntensity=z?1.6:.04),it.forEach((z,st)=>{z.visible=P.auf===1;let ut=P.ziele[st]?"#19c463":"#e02237";z.k.material.color.set(ut),z.k.material.emissive.set(ut)}),nt.visible=P.auf===5,$.visible=P.auf===2;let Y=L.R;if(ge.matrix.set(Y[0][0],Y[0][1],Y[0][2],L.p[0],Y[1][0],Y[1][1],Y[1][2],L.p[1],Y[2][0],Y[2][1],Y[2][2],L.p[2],0,0,0,1),ge.matrixWorldNeedsUpdate=!0,(!_e||Math.hypot(...L.p.map((z,st)=>z-_e[st]))>4)&&(_e=L.p,Pe===Lt&&(he.copyWithin(0,3),Pe--),he.set(L.p,Pe*3),Pe++,Zt.setDrawRange(0,Pe),Zt.attributes.position.needsUpdate=!0),(B-=v)<=0){B=.03,c.updateMatrixWorld();let z=(ut,R)=>new I(...R).applyMatrix4(new te().multiplyMatrices(new te().copy(c.matrix).invert(),ut.matrixWorld).multiply(new te)),st=new fs([z(E,[-120,60,330]),z(E,[-140,60,430]),z(w,[120,0,95]),z(w,[Je-120,0,95]),z(A,[-120,0,110]),z(A,[60,0,125]),z(b,[200,0,66]),z(b,[320,0,62])],!1,"catmullrom",.5);C.geometry.dispose(),C.geometry=new ar(st,44,11,8)}ct=L.p,O==="greifer"&&Ne(),ue.update(),t.render(e,Jt),He[0]+=v,He[1]++,He[0]>2.5&&(He[1]/He[0]<24&&Ge>1&&(Ge=Math.max(1,Ge*.75),t.setPixelRatio(Ge),t.setSize(Ie,ke,!1),Ge<=1.2&&s.shadow.mapSize.x>1024&&(s.shadow.mapSize.set(1024,1024),s.shadow.map?.dispose(),s.shadow.map=null)),He=[0,0])}}}var pe=(...i)=>i,Yi=100+yc,Qh=[-90,-90,90,0,90,0],Lv=[1,2,3,4,5,6],tu={BAND_OBEN:()=>Pn([...gn,Yi+150]),BAND:()=>Pn([...gn,Yi]),TISCH_OBEN:()=>Pn([...Ds,Yi+150]),TISCH:()=>Pn([...Ds,Yi]),MITTE:()=>Pn([320,230,420]),MASCH_VOR:()=>Pn([-50,400,360],Qh),MASCH_OBEN:()=>Pn([...We,Yi+90],Qh),MASCH:()=>Pn([...We,Yi],Qh)};Lv.forEach(i=>{tu["PAL"+i]=()=>Pn([...ii(i-1),Yi]),tu["PAL"+i+"_OBEN"]=()=>Pn([...ii(i-1),Yi+170])});var Kn=(i,t=0)=>({k:"ptp",p:i,v:100,z:t}),un=(i,t=300,e=0)=>({k:"lin",p:i,v:t,z:e}),gi=(i,t)=>({k:"out",n:i,v:t}),ac=i=>({k:"in",n:i,v:1}),ys={hol:{n:pe("Teil vom Band holen","\u067E\u0627\u0631\u0686\u06D5 \u0644\u06D5 \u0642\u0627\u06CC\u0634\u06D5\u06A9\u06D5 \u0628\u0647\u06CE\u0646\u06D5","Get part from conveyor"),ok:i=>!i.h,tu:i=>{i.h="roh"},c:()=>[Kn("BAND_OBEN"),ac(1),un("BAND"),gi(1,1),ac(2),un("BAND_OBEN",800)]},mas:{n:pe("In die Maschine legen","\u0628\u06CC\u062E\u06D5 \u0646\u0627\u0648 \u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5","Put into machine"),ok:i=>i.h==="roh"&&!i.m,tu:i=>{i.h=0,i.m=1},c:()=>[Kn("MITTE",60),Kn("MASCH_VOR"),un("MASCH_OBEN",600),un("MASCH",250),gi(3,1),gi(1,0),un("MASCH_OBEN",600),un("MASCH_VOR",900),gi(4,1),ac(4),gi(4,0),Kn("MITTE")]},ent:{n:pe("Aus der Maschine nehmen","\u0644\u06D5 \u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5 \u062F\u06D5\u0631\u06CC\u0628\u0647\u06CE\u0646\u06D5","Take out of machine"),ok:i=>!i.h&&i.m,tu:i=>{i.h="fertig",i.m=0},c:()=>[Kn("MITTE",60),Kn("MASCH_VOR"),un("MASCH_OBEN",600),un("MASCH",250),gi(1,1),gi(3,0),un("MASCH_OBEN",600),un("MASCH_VOR",900),Kn("MITTE")]},pal:{n:pe("Auf die Palette stellen","\u0628\u06CC\u062E\u06D5 \u0633\u06D5\u0631 \u067E\u0627\u0644\u06CE\u062A\u06D5\u06A9\u06D5","Put on pallet"),ok:i=>i.h&&i.p<6,tu:i=>{i.h=0,i.p++},c:i=>{let t="PAL"+(i.p+1);return[Kn(t+"_OBEN"),un(t),gi(1,0),un(t+"_OBEN",800)]}},tis:{n:pe("Auf den Tisch stellen","\u0628\u06CC\u062E\u06D5 \u0633\u06D5\u0631 \u0645\u06CE\u0632\u06D5\u06A9\u06D5","Put on table"),ok:i=>i.h&&!i.t,tu:i=>{i.t=i.h,i.h=0},c:()=>[Kn("TISCH_OBEN"),un("TISCH"),gi(1,0),un("TISCH_OBEN",800)]},vti:{n:pe("Vom Tisch nehmen","\u0644\u06D5 \u0645\u06CE\u0632\u06D5\u06A9\u06D5 \u0647\u06D5\u06B5\u06CC\u0628\u06AF\u0631\u06D5","Take from table"),ok:i=>!i.h&&i.t,tu:i=>{i.h=i.t,i.t=0},c:()=>[Kn("TISCH_OBEN"),un("TISCH"),gi(1,1),ac(2),un("TISCH_OBEN",800)]},hom:{n:pe("Zur\xFCck zum Start (HOME)","\u06AF\u06D5\u0695\u0627\u0646\u06D5\u0648\u06D5 \u0628\u06C6 \u0633\u06D5\u0631\u06D5\u062A\u0627 (HOME)","Back to start (HOME)"),ok:()=>!0,tu:()=>{},c:()=>[Kn("HOME")]}},oc=i=>{let t={h:0,m:0,t:0,p:0};for(let e of i)e.b&&ys[e.b].tu(t);return t},Zf=i=>i.h==="roh"?i.m?i.p<6?"pal":"":"mas":i.h?i.p<6?"pal":"":i.m?"ent":i.p<6?"hol":"",Jf=(i,t,e)=>{let n=ys[i].c(t);n[0].b=i;for(let s of n)s.p&&s.p!=="HOME"&&(e[s.p]=tu[s.p]());return n},Yf={BAND_OBEN:pe("F\xE4hrt \xFCber das F\xF6rderband","\u062F\u06D5\u0686\u06CE\u062A\u06D5 \u0633\u06D5\u0631 \u0642\u0627\u06CC\u0634\u06D5\u06A9\u06D5","Moves above the conveyor"),BAND:pe("F\xE4hrt gerade nach unten zum Teil","\u0695\u0627\u0633\u062A\u06D5\u0648\u062E\u06C6 \u062F\u06D5\u0686\u06CE\u062A\u06D5 \u062E\u0648\u0627\u0631\u06D5\u0648\u06D5 \u0628\u06C6 \u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5","Moves straight down to the part"),MITTE:pe("F\xE4hrt mit Abstand zur Mitte","\u0628\u06D5 \u0645\u06D5\u0648\u062F\u0627 \u062F\u06D5\u0686\u06CE\u062A\u06D5 \u0646\u0627\u0648\u06D5\u0695\u0627\u0633\u062A","Moves to the middle, clear of everything"),MASCH_VOR:pe("F\xE4hrt vor die Maschine","\u062F\u06D5\u0686\u06CE\u062A\u06D5 \u0628\u06D5\u0631\u062F\u06D5\u0645 \u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5","Moves in front of the machine"),MASCH_OBEN:pe("F\xE4hrt \xFCber den Schraubstock","\u062F\u06D5\u0686\u06CE\u062A\u06D5 \u0633\u06D5\u0631 \u06AF\u06CC\u0631\u06D5\u06A9\u06D5","Moves above the vice"),MASCH:pe("F\xE4hrt gerade hinunter in den Schraubstock","\u0695\u0627\u0633\u062A\u06D5\u0648\u062E\u06C6 \u062F\u06D5\u0686\u06CE\u062A\u06D5 \u0646\u0627\u0648 \u06AF\u06CC\u0631\u06D5\u06A9\u06D5","Moves straight down into the vice"),TISCH_OBEN:pe("F\xE4hrt \xFCber den Tisch","\u062F\u06D5\u0686\u06CE\u062A\u06D5 \u0633\u06D5\u0631 \u0645\u06CE\u0632\u06D5\u06A9\u06D5","Moves above the table"),TISCH:pe("F\xE4hrt gerade hinunter zum Tisch","\u0695\u0627\u0633\u062A\u06D5\u0648\u062E\u06C6 \u062F\u0627\u062F\u06D5\u0628\u06D5\u0632\u06CE\u062A\u06D5 \u0633\u06D5\u0631 \u0645\u06CE\u0632\u06D5\u06A9\u06D5","Moves straight down to the table"),HOME:pe("F\xE4hrt zur\xFCck zum Start (HOME)","\u062F\u06D5\u06AF\u06D5\u0695\u06CE\u062A\u06D5\u0648\u06D5 \u0628\u06C6 \u0633\u06D5\u0631\u06D5\u062A\u0627 (HOME)","Moves back to the start (HOME)")},Kf=i=>i?i.p?Yf[i.p]?Yf[i.p]:/^PAL\d?_OBEN$/.test(i.p)?pe("F\xE4hrt \xFCber die Palette","\u062F\u06D5\u0686\u06CE\u062A\u06D5 \u0633\u06D5\u0631 \u067E\u0627\u0644\u06CE\u062A\u06D5\u06A9\u06D5","Moves above the pallet"):/^PAL\d?$/.test(i.p)?pe("F\xE4hrt gerade hinunter zur Palette","\u0695\u0627\u0633\u062A\u06D5\u0648\u062E\u06C6 \u062F\u0627\u062F\u06D5\u0628\u06D5\u0632\u06CE\u062A\u06D5 \u0633\u06D5\u0631 \u067E\u0627\u0644\u06CE\u062A\u06D5\u06A9\u06D5","Moves straight down to the pallet"):pe(`F\xE4hrt zu ${i.p}`,`\u062F\u06D5\u0686\u06CE\u062A \u0628\u06C6 \u2066${i.p}\u2069`,`Moves to ${i.p}`):i.k==="out"?{11:pe("Greifer schlie\xDFt und h\xE4lt das Teil","\u06AF\u0631\u06CC\u067E\u06D5\u0631\u06D5\u06A9\u06D5 \u062F\u0627\u062F\u06D5\u062E\u0631\u06CE\u062A \u0648 \u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5 \u062F\u06D5\u06AF\u0631\u06CE\u062A","Gripper closes and holds the part"),10:pe("Greifer \xF6ffnet und l\xE4sst das Teil los","\u06AF\u0631\u06CC\u067E\u06D5\u0631\u06D5\u06A9\u06D5 \u062F\u06D5\u06A9\u0631\u06CE\u062A\u06D5\u0648\u06D5 \u0648 \u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5 \u0628\u06D5\u0631\u062F\u06D5\u062F\u0627\u062A","Gripper opens and lets the part go"),31:pe("Schraubstock spannt das Teil","\u06AF\u06CC\u0631\u06D5\u06A9\u06D5 \u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5 \u062A\u0648\u0646\u062F \u062F\u06D5\u06A9\u0627\u062A","Vice clamps the part"),30:pe("Schraubstock \xF6ffnet","\u06AF\u06CC\u0631\u06D5\u06A9\u06D5 \u062F\u06D5\u06A9\u0631\u06CE\u062A\u06D5\u0648\u06D5","Vice opens"),41:pe("Maschine startet","\u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5 \u062F\u06D5\u0633\u062A \u067E\u06CE \u062F\u06D5\u06A9\u0627\u062A","Machine starts")}[""+i.n+i.v]||"":i.k==="in"&&{1:pe("Wartet auf ein Teil am Band","\u0686\u0627\u0648\u06D5\u0695\u06CE\u06CC \u067E\u0627\u0631\u0686\u06D5\u06CC\u06D5\u06A9\u06D5 \u0644\u06D5\u0633\u06D5\u0631 \u0642\u0627\u06CC\u0634\u06D5\u06A9\u06D5","Waits for a part on the conveyor"),2:pe("Pr\xFCft: Ist das Teil im Greifer?","\u062F\u06D5\u067E\u0634\u06A9\u0646\u06CE\u062A: \u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5 \u0644\u06D5 \u06AF\u0631\u06CC\u067E\u06D5\u0631\u06D5\u06A9\u06D5\u062F\u0627\u06CC\u06D5\u061F","Checks: is the part in the gripper?"),3:pe("Wartet, bis die Maschine frei ist","\u0686\u0627\u0648\u06D5\u0695\u06CE \u062F\u06D5\u06A9\u0627\u062A \u062A\u0627 \u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5 \u0626\u0627\u0632\u0627\u062F \u062F\u06D5\u0628\u06CE\u062A","Waits until the machine is free"),4:pe("Wartet: Die Maschine bearbeitet das Teil","\u0686\u0627\u0648\u06D5\u0695\u06CE \u062F\u06D5\u06A9\u0627\u062A: \u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5 \u06A9\u0627\u0631 \u0644\u06D5 \u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5 \u062F\u06D5\u06A9\u0627\u062A","Waits: the machine is working on the part")}[i.n]||"":"";var kt=i=>document.getElementById(i),xi=kt("cn"),N=(...i)=>i,Er=()=>({ckb:1,en:2})[document.documentElement.lang]||0,Te=i=>typeof i=="string"?i:i[Er()],jn=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Rt=i=>jn(Te(i)),en=()=>Er()===1?' dir="rtl"':"",we=(i,t=xi)=>[...t.querySelectorAll(i)],ze=(i,t=1)=>{let e=(Math.abs(i)<.5*10**-t?0:i).toFixed(t);return Er()?e:e.replace(".",",")},br=[[,N("Teil am Band","\u067E\u0627\u0631\u0686\u06D5 \u0644\u06D5\u0633\u06D5\u0631 \u0642\u0627\u06CC\u0634","Part on conveyor")],[,N("Teil gegriffen","\u067E\u0627\u0631\u0686\u06D5 \u06AF\u06CC\u0631\u0627\u0648\u06D5","Part gripped")],[,N("Maschine frei","\u0626\u0627\u0645\u06CE\u0631 \u0626\u0627\u0632\u0627\u062F\u06D5","Machine free")],[,N("Maschine fertig","\u0626\u0627\u0645\u06CE\u0631 \u062A\u06D5\u0648\u0627\u0648 \u0628\u0648\u0648","Machine done")],[,N("Schutzt\xFCr zu","\u062F\u06D5\u0631\u06AF\u0627\u06CC \u067E\u0627\u0631\u0627\u0633\u062A\u0646 \u062F\u0627\u062E\u0631\u0627\u0648\u06D5","Safety door closed")]].map(i=>i[1]),Fa=[N("Greifer zu","Greifer \u062F\u0627\u0628\u062E\u06D5","Gripper close"),N("Band an","\u0642\u0627\u06CC\u0634 \u06A9\u0627\u0631 \u067E\u06CE \u0628\u06A9\u06D5","Conveyor on"),N("Teil spannen","\u067E\u0627\u0631\u0686\u06D5 \u062A\u0648\u0646\u062F \u0628\u06A9\u06D5","Clamp part"),N("Maschine Start","\u0626\u0627\u0645\u06CE\u0631 \u062F\u06D5\u0633\u062A \u067E\u06CE \u0628\u06A9\u0627\u062A","Machine start")],eu={band:N("dem F\xF6rderband","\u0642\u0627\u06CC\u0634\u06D5\u06A9\u06D5","the conveyor"),bandende:N("dem Bandende","\u06A9\u06C6\u062A\u0627\u06CC\u06CC \u0642\u0627\u06CC\u0634\u06D5\u06A9\u06D5","the conveyor end"),tisch:N("dem Tisch","\u0645\u06CE\u0632\u06D5\u06A9\u06D5","the table"),palette:N("der Palette","\u067E\u0627\u0644\u06CE\u062A\u06D5\u06A9\u06D5","the pallet"),maschine:N("der Maschine","\u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5","the machine"),mtuer:N("der Maschinent\xFCr","\u062F\u06D5\u0631\u06AF\u0627\u06CC \u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5","the machine door"),spannstock:N("dem Schraubstock","\u06AF\u06CC\u0631\u06D5\u06A9\u06D5","the vice"),boden:N("dem Boden","\u0632\u06D5\u0648\u06CC","the floor"),teil:N("einem Werkst\xFCck","\u067E\u0627\u0631\u0686\u06D5\u06CC\u06D5\u06A9","a workpiece")},vr={koll:i=>N(`Kollision mit ${eu[i.o][0]}. Quittieren, dann von Hand wegfahren.`,`\u0628\u06D5\u0631\u06A9\u06D5\u0648\u062A\u0646 \u0644\u06D5\u06AF\u06D5\u06B5 ${eu[i.o][1]}. \u067E\u06D5\u0633\u06D5\u0646\u062F \u0628\u06A9\u06D5\u060C \u062F\u0648\u0627\u062A\u0631 \u0628\u06D5 \u062F\u06D5\u0633\u062A \u062F\u0648\u0648\u0631\u06CC \u0628\u062E\u06D5\u0631\u06D5\u0648\u06D5.`,`Collision with ${eu[i.o][2]}. Acknowledge, then move away by hand.`),weit:N("Ziel ist au\xDFer Reichweite.","\u0626\u0627\u0645\u0627\u0646\u062C \u0644\u06D5 \u062F\u06D5\u0631\u06D5\u0648\u06D5\u06CC \u0645\u06D5\u0648\u062F\u0627\u06CC\u06D5.","Target is out of reach."),achse:N("Ziel liegt zu nah an Achse 1.","\u0626\u0627\u0645\u0627\u0646\u062C \u0632\u06C6\u0631 \u0646\u0632\u06CC\u06A9\u06D5 \u0644\u06D5 \u062A\u06D5\u0648\u06D5\u0631\u06CC \u20661\u2069.","Target is too close to axis 1."),grenze:i=>N(`Softwareendschalter Achse ${i.a+1}: Ziel ist au\xDFerhalb vom Bereich.`,`\u0633\u0646\u0648\u0648\u0631\u06CC \u062A\u06D5\u0648\u06D5\u0631\u06CC \u2066${i.a+1}\u2069: \u0626\u0627\u0645\u0627\u0646\u062C \u0644\u06D5 \u062F\u06D5\u0631\u06D5\u0648\u06D5\u06CC \u0645\u06D5\u0648\u062F\u0627\u06CC\u06D5.`,`Software limit axis ${i.a+1}: target is outside the range.`),sing:N("Singularit\xE4t: Achse 4 und 6 liegen in einer Linie. Mit PTP fahren oder das Handgelenk etwas drehen.","\u2066Singularity\u2069: \u062A\u06D5\u0648\u06D5\u0631\u06CC \u20664\u2069 \u0648 \u20666\u2069 \u0644\u06D5\u0633\u06D5\u0631 \u06CC\u06D5\u06A9 \u0647\u06CE\u06B5\u0646. \u0628\u06D5 \u2066PTP\u2069 \u0628\u0695\u06C6 \u06CC\u0627\u0646 \u0645\u06D5\u0686\u06D5\u06A9\u06D5\u06A9\u06D5 \u06A9\u06D5\u0645\u06CE\u06A9 \u0628\u0633\u0648\u0648\u0695\u06CE\u0646\u06D5.","Singularity: axes 4 and 6 are in line. Use PTP or turn the wrist a little."),kreis:N("CIRC: Die drei Punkte ergeben keinen Kreisbogen.","\u2066CIRC\u2069: \u0633\u06CE \u062E\u0627\u06B5\u06D5\u06A9\u06D5 \u06A9\u06D5\u0648\u0627\u0646\u06D5 \u062F\u0631\u0648\u0633\u062A \u0646\u0627\u06A9\u06D5\u0646.","CIRC: the three points do not form an arc."),mbusy:N("Maschinenstart: Maschine ist nicht bereit.","\u062F\u06D5\u0633\u062A\u067E\u06CE\u06A9\u06CC \u0626\u0627\u0645\u06CE\u0631: \u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5 \u0626\u0627\u0645\u0627\u062F\u06D5 \u0646\u06CC\u06CC\u06D5.","Machine start: machine is not ready."),mleer:N("Maschinenstart: Es ist kein gespanntes Teil im Schraubstock.","\u062F\u06D5\u0633\u062A\u067E\u06CE\u06A9\u06CC \u0626\u0627\u0645\u06CE\u0631: \u0647\u06CC\u0686 \u067E\u0627\u0631\u0686\u06D5\u06CC\u06D5\u06A9\u06CC \u062A\u0648\u0646\u062F\u06A9\u0631\u0627\u0648 \u0644\u06D5 \u06AF\u06CC\u0631\u06D5\u06A9\u06D5\u062F\u0627 \u0646\u06CC\u06CC\u06D5.","Machine start: there is no clamped part in the vice."),mfertig:N("Dieses Teil ist schon bearbeitet.","\u0626\u06D5\u0645 \u067E\u0627\u0631\u0686\u06D5\u06CC\u06D5 \u067E\u06CE\u0634\u062A\u0631 \u06A9\u0627\u0631\u06CC \u0644\u06CE \u06A9\u0631\u0627\u0648\u06D5.","This part is already machined."),mrobot:N("Maschine gestoppt: Der Roboter ist noch im Arbeitsraum.","\u0626\u0627\u0645\u06CE\u0631 \u0648\u06D5\u0633\u062A\u0627: \u0695\u06C6\u0628\u06C6\u062A\u06D5\u06A9\u06D5 \u0647\u06CE\u0634\u062A\u0627 \u0644\u06D5 \u0646\u0627\u0648 \u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5\u062F\u0627\u06CC\u06D5.","Machine stopped: the robot is still inside the machine."),gspann:N("Das Teil ist noch im Schraubstock gespannt. Zuerst OUT 3 ausschalten.","\u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5 \u0647\u06CE\u0634\u062A\u0627 \u0644\u06D5 \u06AF\u06CC\u0631\u06D5\u06A9\u06D5\u062F\u0627 \u062A\u0648\u0646\u062F\u06D5. \u0633\u06D5\u0631\u06D5\u062A\u0627 \u2066OUT 3\u2069 \u0628\u06A9\u0648\u0698\u06CE\u0646\u06D5\u0648\u06D5.","The part is still clamped in the vice. Switch OUT 3 off first."),boden:N("Das Teil ist auf den Boden gefallen.","\u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5 \u06A9\u06D5\u0648\u062A\u06D5 \u0633\u06D5\u0631 \u0632\u06D5\u0648\u06CC.","The part fell on the floor."),fall:i=>N(`Teil ${i.h} mm tief fallen gelassen. Tiefer ablegen.`,`\u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5 \u2066${i.h} mm\u2069 \u06A9\u06D5\u0648\u062A\u06D5 \u062E\u0648\u0627\u0631\u06D5\u0648\u06D5. \u0646\u0632\u0645\u062A\u0631 \u062F\u0627\u06CC\u0628\u0646\u06CE.`,`Part dropped from ${i.h} mm. Place it lower.`),leer:N("Das Programm ist leer.","\u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06A9\u06D5 \u0628\u06D5\u062A\u0627\u06B5\u06D5.","The program is empty."),punkt:i=>N(`Zeile ${i.z}: Punkt ${i.p} gibt es nicht.`,`\u062F\u06CE\u0695\u06CC \u2066${i.z}\u2069: \u062E\u0627\u06B5\u06CC \u2066${i.p}\u2069 \u0646\u06CC\u06CC\u06D5.`,`Line ${i.z}: point ${i.p} does not exist.`),endfehlt:N("Zu einer LOOP oder IF fehlt das END.","\u2066END\u2069 \u0628\u06C6 \u2066LOOP\u2069 \u06CC\u0627\u0646 \u2066IF\u2069 \u06A9\u06D5\u0645\u06D5.","An END is missing for a LOOP or IF."),endzuviel:i=>N(`Zeile ${i.z}: END ohne LOOP oder IF.`,`\u062F\u06CE\u0695\u06CC \u2066${i.z}\u2069: \u2066END\u2069 \u0628\u06D5\u0628\u06CE \u2066LOOP\u2069 \u06CC\u0627\u0646 \u2066IF\u2069.`,`Line ${i.z}: END without LOOP or IF.`),tuer:N("Automatik gestoppt: Schutzt\xFCr ist offen.","\u0626\u06C6\u062A\u06C6\u0645\u0627\u062A\u06CC\u06A9 \u0648\u06D5\u0633\u062A\u0627: \u062F\u06D5\u0631\u06AF\u0627\u06CC \u067E\u0627\u0631\u0627\u0633\u062A\u0646 \u06A9\u0631\u0627\u0648\u06D5\u06CC\u06D5.","Automatic stopped: the safety door is open."),not:N("Not-Halt gedr\xFCckt.","\u062F\u0648\u06AF\u0645\u06D5\u06CC \u0641\u0631\u06CC\u0627\u06A9\u06D5\u0648\u062A\u0646 \u062F\u0627\u0628\u06AF\u06CC\u0631\u0627.","Emergency stop pressed."),zust:N("Zustimmtaster losgelassen.","\u2066Zustimmtaster\u2069 \u0628\u06D5\u0631\u062F\u0631\u0627.","Enabling switch released.")},rp=i=>{let t=vr[i.k];return Te(typeof t=="function"?t(i.x):t)};var ru=[{n:N("Freies \xDCben","\u0645\u06D5\u0634\u0642\u06CC \u0626\u0627\u0632\u0627\u062F","Free practice"),t:N("Die ganze Zelle geh\xF6rt Ihnen. Das Band liefert so viele Teile, wie Sie brauchen.","\u0647\u06D5\u0645\u0648\u0648 \u062E\u0627\u0646\u06D5\u06A9\u06D5 \u0647\u06CC \u062A\u06C6\u06CC\u06D5. \u0642\u0627\u06CC\u0634\u06D5\u06A9\u06D5 \u0686\u06D5\u0646\u062F \u067E\u0627\u0631\u0686\u06D5\u062A \u0628\u0648\u06CE\u062A \u062F\u06D5\u06CC\u0647\u06CE\u0646\u06CE\u062A.","The whole cell is yours. The conveyor brings as many parts as you need."),s:[]},{n:N("Von Hand verfahren","\u0628\u06D5 \u062F\u06D5\u0633\u062A \u062C\u0648\u06B5\u0627\u0646\u062F\u0646","Jogging by hand"),t:N("Fahren Sie mit dem TCP (Mitte zwischen den Greiferspitzen) genau an alle drei Messspitzen. Erlaubt sind 4 mm.","\u0628\u06D5 \u2066TCP\u2069 (\u0646\u0627\u0648\u06D5\u0695\u0627\u0633\u062A\u06CC \u0646\u06CE\u0648\u0627\u0646 \u0633\u06D5\u0631\u06CC \u2066Greifer\u2069\u06D5\u06A9\u06D5) \u0628\u06D5 \u0648\u0631\u062F\u06CC \u0628\u0695\u06C6 \u0628\u06C6 \u0647\u06D5\u0631 \u0633\u06CE \u0633\u06D5\u0631\u06D5 \u067E\u06CE\u0648\u0627\u0646\u06D5\u06A9\u06D5. \u20664 mm\u2069 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648\u06D5.","Move the TCP (the middle between the gripper tips) exactly to all three measuring tips. 4 mm are allowed."),s:[N("Zustimmung einschalten. Ohne sie bewegt sich in T1 nichts.","\u2066Zustimmung\u2069 \u0647\u06D5\u06B5\u0628\u06A9\u06D5. \u0628\u06D5\u0628\u06CE \u0626\u06D5\u0648\u06D5 \u0644\u06D5 \u2066T1\u2069 \u0647\u06CC\u0686 \u0646\u0627\u062C\u0648\u06B5\u06CE\u062A.","Switch on Enable. Without it nothing moves in T1."),N("Koordinaten auf \u201EWelt\u201C stellen. X geht vom Roboter weg, Y nach links, Z nach oben.","\u06A9\u06C6\u0626\u06C6\u0631\u062F\u06CC\u0646\u0627\u062A\u06D5\u06A9\u0627\u0646 \u0628\u062E\u06D5 \u0633\u06D5\u0631 \xAB\u062C\u06CC\u0647\u0627\u0646\xBB. \u2066X\u2069 \u0644\u06D5 \u0695\u06C6\u0628\u06C6\u062A\u06D5\u06A9\u06D5 \u062F\u0648\u0648\u0631 \u062F\u06D5\u06A9\u06D5\u0648\u06CE\u062A\u06D5\u0648\u06D5\u060C \u2066Y\u2069 \u0628\u06C6 \u0686\u06D5\u067E\u060C \u2066Z\u2069 \u0628\u06C6 \u0633\u06D5\u0631\u06D5\u0648\u06D5.","Set the coordinates to \u201CWorld\u201D. X goes away from the robot, Y to the left, Z up."),N("Nahe am Ziel die Schrittweite auf 1 mm stellen.","\u0644\u06D5 \u0646\u0632\u06CC\u06A9 \u0626\u0627\u0645\u0627\u0646\u062C\u06D5\u06A9\u06D5 \u0647\u06D5\u0646\u06AF\u0627\u0648\u06D5\u06A9\u06D5 \u0628\u062E\u06D5 \u0633\u06D5\u0631 \u20661 mm\u2069.","Close to the target, set the step size to 1 mm.")]},{n:N("Punkte teachen","\u0641\u06CE\u0631\u06A9\u0631\u062F\u0646\u06CC \u062E\u0627\u06B5\u06D5\u06A9\u0627\u0646","Teaching points"),t:N("Holen Sie ein Teil vom Band und stellen Sie es auf den Kreis am Tisch. Als Programm, nicht nur von Hand.","\u067E\u0627\u0631\u0686\u06D5\u06CC\u06D5\u06A9 \u0644\u06D5 \u0642\u0627\u06CC\u0634\u06D5\u06A9\u06D5 \u0628\u0647\u06CE\u0646\u06D5 \u0648 \u0628\u06CC\u062E\u06D5 \u0633\u06D5\u0631 \u0628\u0627\u0632\u0646\u06D5\u06A9\u06D5\u06CC \u0645\u06CE\u0632\u06D5\u06A9\u06D5. \u0628\u06D5 \u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u060C \u0646\u06D5\u06A9 \u062A\u06D5\u0646\u0647\u0627 \u0628\u06D5 \u062F\u06D5\u0633\u062A.","Take a part from the conveyor and put it on the circle on the table. As a program, not only by hand."),s:[N("\xDCber das Teil fahren und PTP einf\xFCgen. Dann senkrecht hinunter bis Z = 135 und LIN einf\xFCgen.","\u0628\u0695\u06C6 \u0633\u06D5\u0631 \u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5 \u0648 \u2066PTP\u2069 \u0632\u06CC\u0627\u062F \u0628\u06A9\u06D5. \u062F\u0648\u0627\u062A\u0631 \u0695\u0627\u0633\u062A \u0628\u0695\u06C6 \u062E\u0648\u0627\u0631\u06D5\u0648\u06D5 \u062A\u0627 \u2066Z = 135\u2069 \u0648 \u2066LIN\u2069 \u0632\u06CC\u0627\u062F \u0628\u06A9\u06D5.","Move above the part and insert PTP. Then straight down to Z = 135 and insert LIN."),N("OUT 1 = EIN schlie\xDFt den Greifer. Danach auf IN 2 warten.","\u2066OUT 1 = EIN\u2069 \u2066Greifer\u2069\u06D5\u06A9\u06D5 \u062F\u0627\u062F\u06D5\u062E\u0627\u062A. \u062F\u0648\u0627\u062A\u0631 \u0686\u0627\u0648\u06D5\u0695\u06CE\u06CC \u2066IN 2\u2069 \u0628\u06A9\u06D5.","OUT 1 = ON closes the gripper. Then wait for IN 2."),N("Nach oben, zum Tisch (X 600, Y 0), hinunter, OUT 1 = AUS, wieder hoch.","\u0628\u06C6 \u0633\u06D5\u0631\u06D5\u0648\u06D5\u060C \u0628\u06C6 \u0645\u06CE\u0632\u06D5\u06A9\u06D5 (\u2066X 600, Y 0\u2069)\u060C \u062E\u0648\u0627\u0631\u06D5\u0648\u06D5\u060C \u2066OUT 1 = AUS\u2069\u060C \u062F\u0648\u0648\u0628\u0627\u0631\u06D5 \u0633\u06D5\u0631\u06D5\u0648\u06D5.","Up, over to the table (X 600, Y 0), down, OUT 1 = OFF, up again.")]},{n:N("Maschine beladen","\u0628\u0627\u0631\u06A9\u0631\u062F\u0646\u06CC \u0626\u0627\u0645\u06CE\u0631","Machine tending"),t:N("Ein Rohteil kommt in die CNC-Maschine, wird bearbeitet und landet fertig auf Platz 1 der Palette.","\u067E\u0627\u0631\u0686\u06D5\u06CC\u06D5\u06A9\u06CC \u062E\u0627\u0648 \u062F\u06D5\u0686\u06CE\u062A\u06D5 \u0646\u0627\u0648 \u0626\u0627\u0645\u06CE\u0631\u06CC \u2066CNC\u2069\u060C \u06A9\u0627\u0631\u06CC \u0644\u06CE \u062F\u06D5\u06A9\u0631\u06CE\u062A \u0648 \u0628\u06D5 \u062A\u06D5\u0648\u0627\u0648\u06CC \u062F\u06D5\u062E\u0631\u06CE\u062A\u06D5 \u0634\u0648\u06CE\u0646\u06CC \u20661\u2069\u06CC \u067E\u0627\u0644\u06CE\u062A\u06D5\u06A9\u06D5.","A raw part goes into the CNC machine, is machined and ends up finished on place 1 of the pallet."),s:[N("Auf IN 3 (Maschine frei) warten, bevor der Roboter hineinf\xE4hrt.","\u067E\u06CE\u0634 \u0626\u06D5\u0648\u06D5\u06CC \u0695\u06C6\u0628\u06C6\u062A\u06D5\u06A9\u06D5 \u0628\u0686\u06CE\u062A\u06D5 \u0646\u0627\u0648\u06D5\u0648\u06D5 \u0686\u0627\u0648\u06D5\u0695\u06CE\u06CC \u2066IN 3\u2069 \u0628\u06A9\u06D5.","Wait for IN 3 (machine free) before the robot goes in."),N("Teil einlegen bei X -50, Y 650, Z 135. Erst spannen (OUT 3), dann loslassen.","\u067E\u0627\u0631\u0686\u06D5\u06A9\u06D5 \u062F\u0627\u0628\u0646\u06CE \u0644\u06D5 \u2066X -50, Y 650, Z 135\u2069. \u0633\u06D5\u0631\u06D5\u062A\u0627 \u062A\u0648\u0646\u062F\u06CC \u0628\u06A9\u06D5 (\u2066OUT 3\u2069)\u060C \u062F\u0648\u0627\u062A\u0631 \u0628\u06D5\u0631\u06CC\u0628\u062F\u06D5.","Insert the part at X -50, Y 650, Z 135. Clamp first (OUT 3), then let go."),N("Ganz herausfahren, OUT 4 = EIN, auf IN 4 warten, OUT 4 = AUS.","\u0628\u06D5 \u062A\u06D5\u0648\u0627\u0648\u06CC \u0628\u06CE\u0631\u06D5 \u062F\u06D5\u0631\u06D5\u0648\u06D5\u060C \u2066OUT 4 = EIN\u2069\u060C \u0686\u0627\u0648\u06D5\u0695\u06CE\u06CC \u2066IN 4\u2069\u060C \u2066OUT 4 = AUS\u2069.","Move all the way out, OUT 4 = ON, wait for IN 4, OUT 4 = OFF."),N("Fertigteil greifen, erst dann OUT 3 = AUS. Platz 1: X 430, Y 285.","\u067E\u0627\u0631\u0686\u06D5 \u062A\u06D5\u0648\u0627\u0648\u06D5\u06A9\u06D5 \u0628\u06AF\u0631\u06D5\u060C \u0626\u06CC\u0646\u062C\u0627 \u2066OUT 3 = AUS\u2069. \u0634\u0648\u06CE\u0646\u06CC \u20661\u2069: \u2066X 430, Y 285\u2069.","Grip the finished part, only then OUT 3 = OFF. Place 1: X 430, Y 285.")]},{n:N("Palettieren","\u0695\u06CC\u0632\u06A9\u0631\u062F\u0646 \u0644\u06D5\u0633\u06D5\u0631 \u067E\u0627\u0644\u06CE\u062A","Palletising"),t:N("Sechs Teile auf die sechs Pl\xE4tze der Palette. Der Abstand ist 90 mm. Mit Schleifen reichen etwa 17 Zeilen.","\u0634\u06D5\u0634 \u067E\u0627\u0631\u0686\u06D5 \u0628\u06C6 \u0634\u06D5\u0634 \u0634\u0648\u06CE\u0646\u06CC \u067E\u0627\u0644\u06CE\u062A\u06D5\u06A9\u06D5. \u0645\u06D5\u0648\u062F\u0627 \u206690 mm\u2069 \u0640\u06D5. \u0628\u06D5 \u2066LOOP\u2069 \u0646\u0632\u06CC\u06A9\u06D5\u06CC \u206617\u2069 \u062F\u06CE\u0695 \u0628\u06D5\u0633\u06D5.","Six parts onto the six pallet places. The spacing is 90 mm. With loops about 17 lines are enough."),s:[N("Zuerst das Programm f\xFCr ein Teil bauen und testen.","\u0633\u06D5\u0631\u06D5\u062A\u0627 \u0628\u06D5\u0631\u0646\u0627\u0645\u06D5 \u0628\u06C6 \u06CC\u06D5\u06A9 \u067E\u0627\u0631\u0686\u06D5 \u062F\u0631\u0648\u0633\u062A \u0628\u06A9\u06D5 \u0648 \u062A\u0627\u0642\u06CC \u0628\u06A9\u06D5\u0631\u06D5\u0648\u06D5.","First build and test the program for one part."),N("LOOP 3 darum legen und beim Ablegen einen Versatz von X 90 je Runde eintragen.","\u2066LOOP 3\u2069 \u0628\u06D5 \u062F\u06D5\u0648\u0631\u06CC\u062F\u0627 \u062F\u0627\u0628\u0646\u06CE \u0648 \u0644\u06D5 \u062F\u0627\u0646\u0627\u0646\u062F\u0627 \u062C\u06CE\u06AF\u06C6\u0695\u06A9\u06CE\u06CC \u2066X 90\u2069 \u0628\u06C6 \u0647\u06D5\u0631 \u062E\u0648\u0644\u06CE\u06A9 \u0628\u0646\u0648\u0648\u0633\u06D5.","Put LOOP 3 around it and enter an offset of X 90 per round for placing."),N("Au\xDFen noch LOOP 2 mit Versatz Y 90 f\xFCr die zweite Reihe.","\u0644\u06D5 \u062F\u06D5\u0631\u06D5\u0648\u06D5 \u2066LOOP 2\u2069 \u0628\u06D5 \u062C\u06CE\u06AF\u06C6\u0695\u06A9\u06CE\u06CC \u2066Y 90\u2069 \u0628\u06C6 \u0695\u06CC\u0632\u06CC \u062F\u0648\u0648\u06D5\u0645.","Outside, LOOP 2 with offset Y 90 for the second row.")]},{n:N("Bahn abfahren","\u0695\u06C6\u06CC\u0634\u062A\u0646 \u0644\u06D5\u0633\u06D5\u0631 \u0695\u06CE\u0695\u06D5\u0648","Following a path"),t:N("Fahren Sie die rosa Kontur mit dem geschlossenen Greifer ab, bei Z = 125. Erlaubt sind 4 mm neben der Linie.","\u0628\u06D5 \u2066Greifer\u2069\u06CC \u062F\u0627\u062E\u0631\u0627\u0648 \u0644\u06D5\u0633\u06D5\u0631 \u0647\u06CE\u06B5\u06D5 \u067E\u06D5\u0645\u06D5\u06CC\u06CC\u06D5\u06A9\u06D5 \u0628\u0695\u06C6\u060C \u0644\u06D5 \u2066Z = 125\u2069. \u20664 mm\u2069 \u0644\u0627\u062F\u0627\u0646 \u0695\u06CE\u06AF\u06D5\u067E\u06CE\u062F\u0631\u0627\u0648\u06D5.","Follow the pink contour with the closed gripper, at Z = 125. Up to 4 mm beside the line is allowed."),s:[N("Gerade St\xFCcke mit LIN, die Rundung mit CIRC (Hilfspunkt oben am Bogen).","\u067E\u0627\u0631\u0686\u06D5 \u0695\u0627\u0633\u062A\u06D5\u06A9\u0627\u0646 \u0628\u06D5 \u2066LIN\u2069\u060C \u062E\u0695\u06D5\u06A9\u06D5 \u0628\u06D5 \u2066CIRC\u2069 (\u062E\u0627\u06B5\u06CC \u06CC\u0627\u0631\u0645\u06D5\u062A\u06CC \u0644\u06D5 \u0644\u0648\u0648\u062A\u06A9\u06D5\u06CC \u06A9\u06D5\u0648\u0627\u0646\u06D5\u06A9\u06D5).","Straight pieces with LIN, the curve with CIRC (auxiliary point at the top of the arc)."),N("Ecken: X 540/640, Y -60 und Y 60. Bogenspitze: X 700, Y 0.","\u06AF\u06C6\u0634\u06D5\u06A9\u0627\u0646: \u2066X 540/640, Y -60\u2069 \u0648 \u2066Y 60\u2069. \u0644\u0648\u0648\u062A\u06A9\u06D5\u06CC \u06A9\u06D5\u0648\u0627\u0646\u06D5: \u2066X 700, Y 0\u2069.","Corners: X 540/640, Y -60 and Y 60. Top of the arc: X 700, Y 0."),N("Kein \xDCberschleifen an den Ecken, sonst wird abgek\xFCrzt.","\u0644\u06D5 \u06AF\u06C6\u0634\u06D5\u06A9\u0627\u0646\u062F\u0627 \u062E\u0695\u06A9\u0631\u062F\u0646\u06D5\u0648\u06D5 \u0628\u06D5\u06A9\u0627\u0631\u0645\u06D5\u0647\u06CE\u0646\u06D5\u060C \u0626\u06D5\u06AF\u06CC\u0646\u0627 \u06A9\u0648\u0631\u062A \u062F\u06D5\u06A9\u0631\u06CE\u062A\u06D5\u0648\u06D5.","No blending at the corners, or it takes a short cut.")]},{n:N("Ganze Zelle","\u0647\u06D5\u0645\u0648\u0648 \u062E\u0627\u0646\u06D5\u06A9\u06D5","Complete cell"),t:N("Drei Teile nacheinander: Band, Maschine, Palette. In Automatik z\xE4hlt die Taktzeit. Wie schnell schaffen Sie es ohne Kollision?","\u0633\u06CE \u067E\u0627\u0631\u0686\u06D5 \u06CC\u06D5\u06A9 \u0644\u06D5 \u062F\u0648\u0627\u06CC \u06CC\u06D5\u06A9: \u0642\u0627\u06CC\u0634\u060C \u0626\u0627\u0645\u06CE\u0631\u060C \u067E\u0627\u0644\u06CE\u062A. \u0644\u06D5 \u0626\u06C6\u062A\u06C6\u0645\u0627\u062A\u06CC\u06A9\u062F\u0627 \u06A9\u0627\u062A \u062F\u06D5\u0698\u0645\u06CE\u0631\u062F\u0631\u06CE\u062A. \u0686\u06D5\u0646\u062F \u062E\u06CE\u0631\u0627 \u062F\u06D5\u06CC\u06A9\u06D5\u06CC\u062A \u0628\u06D5\u0628\u06CE \u0628\u06D5\u0631\u06A9\u06D5\u0648\u062A\u0646\u061F","Three parts one after the other: conveyor, machine, pallet. In automatic mode the cycle time counts. How fast can you do it without a collision?"),s:[N("Das Programm aus Aufgabe 3 in eine LOOP 3 setzen, Ablage mit Versatz X 90.","\u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06CC \u0695\u0627\u0647\u06CE\u0646\u0627\u0646\u06CC \u20663\u2069 \u0628\u062E\u06D5 \u0646\u0627\u0648 \u2066LOOP 3\u2069\u060C \u062F\u0627\u0646\u0627\u0646 \u0628\u06D5 \u062C\u06CE\u06AF\u06C6\u0695\u06A9\u06CE\u06CC \u2066X 90\u2069.","Put the program from task 3 into a LOOP 3, place with offset X 90."),N("Zeit sparen: \xDCberschleifen in der Luft und das n\xE4chste Teil schon holen, w\xE4hrend die Maschine l\xE4uft.","\u06A9\u0627\u062A \u067E\u0627\u0634\u06D5\u06A9\u06D5\u0648\u062A \u0628\u06A9\u06D5: \u0644\u06D5 \u0647\u06D5\u0648\u0627\u062F\u0627 \u062E\u0695\u06A9\u0631\u062F\u0646\u06D5\u0648\u06D5 \u0628\u06D5\u06A9\u0627\u0631\u0628\u0647\u06CE\u0646\u06D5 \u0648 \u067E\u0627\u0631\u0686\u06D5\u06CC \u062F\u0648\u0627\u062A\u0631 \u0628\u0647\u06CE\u0646\u06D5 \u06A9\u0627\u062A\u06CE\u06A9 \u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5 \u06A9\u0627\u0631 \u062F\u06D5\u06A9\u0627\u062A.","Save time: blend in the air, and fetch the next part while the machine is running.")]}],Dv={neu:"M5 3h9l5 5v13H5zM14 3v5h5",auf:"M3 7h7l2 3h9v10H3z",sav:"M4 4h13l3 3v13H4zM8 4v6h8V4M8 20v-6h8v6",run:"M7 4l12 8-12 8z",stop:"M6 6h12v12H6z",ein:"M5 4l9 8-9 8M19 6v12",res:"M5 12a7 7 0 1 0 2-5M7 3v5h5",voll:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",klein:"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"},pu=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${Dv[i]}"/></svg>`,Ms=(i,t,e,n="")=>`<button id="${i}" ${n} title="${jn(e)}">${pu(t)}<span>${jn(e)}</span></button>`,X=new qa,uc=i=>{try{return JSON.parse(localStorage["rob_"+i])}catch{return null}},au=(i,t)=>{try{localStorage["rob_"+i]=JSON.stringify(t)}catch{}},Ce=0,Ct=[],oe={HOME:{p:ne(Gn).p,R:Os,q:[...Gn]}},Me=-1,Ss="w",Da=0,Qn=75,Le="t1",Ts=!1,ws="prog",lc="krl",ce="bau",As="sim",bs={spur:!0,tcp:!0,punkte:!0,namen:!0},ou=new Set(uc("ok")||[]),Na=uc("zeit")||{},yr=null,Mr=[],jf=0,_i=!0,cc=0,Ji=!1,Ua="zelle",ap=!1,Ba=!1,ti=!1,Qf=0,lu="";xi.innerHTML='<div id="c-kopf"></div><div id="c-leiste" role="toolbar"></div><input type="file" id="c-datei" accept=".json,application/json" hidden><div id="c-reiter"></div><div id="c-raum"><div id="c-ed"><div id="c-mo" role="group"></div><div id="c-bl"></div><div id="b-neu"></div></div><div id="c-bild"><canvas id="b-gl" tabindex="0"></canvas><div id="c-pos"></div><div id="c-an"></div><div id="c-vw"></div><div id="b-pan"></div><div id="b-tx" hidden></div><div id="b-al" hidden></div></div><div id="c-unten"><div class="t-ik" id="c-tabs" role="group"></div><div class="t-ii" id="c-in"></div></div><div id="b-start"></div></div><div id="c-meld" role="status"></div>';var tp,me=(i,t=5)=>{let e=kt("c-meld");e.textContent=Te(i),e.dir=Er()===1?"rtl":"ltr",e.classList.add("an"),clearTimeout(tp),tp=setTimeout(()=>e.classList.remove("an"),t*1e3)},Sr=()=>xi.classList.contains("voll"),hc=i=>{xi.classList.toggle("voll",i),document.documentElement.classList.toggle("t-fest",i),Ar(),Ha()};document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&Sr()&&hc(!1)});xi.addEventListener("keydown",i=>{i.key==="Escape"&&Sr()&&!document.fullscreenElement&&hc(!1)});var za=kt("b-gl"),Ke=null;try{Ke=qf(za)}catch{kt("c-pos").textContent=Te(N("Ihr Browser kann kein 3D (WebGL) zeigen.","\u0648\u06CE\u0628\u06AF\u06D5\u0695\u06D5\u06A9\u06D5\u062A \u0646\u0627\u062A\u0648\u0627\u0646\u06CE\u062A \u20663D\u2069 \u067E\u06CC\u0634\u0627\u0646 \u0628\u062F\u0627\u062A.","Your browser cannot show 3D (WebGL)."))}var Ha=()=>{let i=kt("c-bild").getBoundingClientRect();if(Ke&&i.width>10&&i.height>10){Ke.mass(i.width,i.height);let t=kt("b-pan").offsetWidth;Ke.versatz(t?t+8:0)}},Pi=(i=1)=>{let t=X.q;X.reset(Ce),i||(X.q=[...t]),X.lp=ne(X.q).p,Ke?.spurweg(),Ji=!1,Ba=!1},Ar=()=>{let[i,t]=X.not?["rot",N("Not-Halt","\u0648\u06D5\u0633\u062A\u0627\u0646\u06CC \u0641\u0631\u06CC\u0627\u06A9\u06D5\u0648\u062A\u0646","Emergency stop")]:X.offen?["rot",N("St\xF6rung","\u06A9\u06CE\u0634\u06D5","Fault")]:X.lauf?["run",N("Programm l\xE4uft","\u0628\u06D5\u0631\u0646\u0627\u0645\u06D5 \u06A9\u0627\u0631\u062F\u06D5\u06A9\u0627\u062A","Program running")]:X.weiter?["stop",N("Angehalten","\u0695\u0627\u06AF\u06CC\u0631\u0627\u0648","Paused")]:["",N("Bereit","\u0626\u0627\u0645\u0627\u062F\u06D5","Ready")],e=Te(Sr()?N("Vollbild beenden","\u062F\u0627\u062E\u0633\u062A\u0646\u06CC \u0634\u0627\u0634\u06D5\u06CC \u062A\u06D5\u0648\u0627\u0648","Exit full screen"):N("Vollbild","\u0634\u0627\u0634\u06D5\u06CC \u062A\u06D5\u0648\u0627\u0648","Full screen"));kt("c-kopf").innerHTML=`<b>${Rt(N("Roboterlabor","\u062A\u0627\u0642\u06CC\u06AF\u06D5\u06CC \u0695\u06C6\u0628\u06C6\u062A","Robot lab"))}</b><button id="c-hi">${Rt(N("Anfang","\u0633\u06D5\u0631\u06D5\u062A\u0627","Begin"))}</button><i class="t-led ${i}"></i><span>${Rt(t)}</span><button id="c-vk" aria-label="${jn(e)}">${pu(Sr()?"klein":"voll")}<span>${jn(e)}</span></button>`,kt("c-hi").onclick=()=>wr(1),kt("c-vk").onclick=()=>{Sr()?document.fullscreenElement?document.exitFullscreen():hc(!1):(hc(!0),matchMedia("(pointer:coarse)").matches||xi.requestFullscreen?.().catch(()=>{}))}},op=()=>X.lauf?(me(N("Der Roboter arbeitet gerade. Erst auf \u201EStopp\u201C tippen.","\u0695\u06C6\u0628\u06C6\u062A\u06D5\u06A9\u06D5 \u0626\u06CE\u0633\u062A\u0627 \u06A9\u0627\u0631 \u062F\u06D5\u06A9\u0627\u062A. \u0633\u06D5\u0631\u06D5\u062A\u0627 \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \xAB\u0628\u0648\u06D5\u0633\u062A\u06D5\xBB \u0628\u062F\u06D5.","The robot is working. Tap \u201CStop\u201D first.")),!1):(Le==="aut"&&(Le="t1",Va(),Ar(),me(N("Auf T1 umgestellt: von Hand fahren, langsam.","\u06AF\u06C6\u0695\u062F\u0631\u0627 \u0628\u06C6 \u2066T1\u2069: \u0628\u06D5 \u062F\u06D5\u0633\u062A \u0648 \u0628\u06D5 \u0647\u06CE\u0648\u0627\u0634\u06CC.","Switched to T1: moving by hand, slowly."))),!0),Tr=()=>{if(X.not)return me(N("Not-Halt ist gedr\xFCckt. Erst entriegeln.","\u0648\u06D5\u0633\u062A\u0627\u0646\u06CC \u0641\u0631\u06CC\u0627\u06A9\u06D5\u0648\u062A\u0646 \u062F\u0627\u0628\u06AF\u06CC\u0631\u0627\u0648\u06D5. \u0633\u06D5\u0631\u06D5\u062A\u0627 \u0628\u06CC\u06A9\u06D5\u0631\u06D5\u0648\u06D5.","Emergency stop is pressed. Release it first.")),!1;if(X.offen)return ce="mel",Ga(),innerWidth<900&&(As="sim",_u()),me(N("Erst die Meldung quittieren.","\u0633\u06D5\u0631\u06D5\u062A\u0627 \u067E\u06D5\u06CC\u0627\u0645\u06D5\u06A9\u06D5 \u067E\u06D5\u0633\u06D5\u0646\u062F \u0628\u06A9\u06D5.","Acknowledge the message first.")),!1;if(Le!=="aut"&&!Ts){if(ap){let i=we("[data-zu]")[0];return i?.classList.remove("hin"),i?.offsetWidth,i?.classList.add("hin"),me(N("Sie haben die Zustimmung ausgeschaltet. Tippen Sie auf \u201EZustimmung\u201C, dann geht es weiter.","\u0695\u06CE\u06AF\u06D5\u062F\u0627\u0646\u062A \u06A9\u0648\u0698\u0627\u0646\u062F\u0648\u0648\u06D5\u062A\u06D5\u0648\u06D5. \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \xAB\u0695\u06CE\u06AF\u06D5\u062F\u0627\u0646\xBB \u0628\u062F\u06D5\u060C \u062F\u0648\u0627\u062A\u0631 \u0628\u06D5\u0631\u062F\u06D5\u0648\u0627\u0645 \u062F\u06D5\u0628\u06CE\u062A.","You switched the enable off. Tap \u201CEnable\u201D to go on.")),!1}Ts=!0,we("[data-zu]").forEach(i=>i.setAttribute("aria-pressed","true")),me(N("Zustimmung ist an. Am echten Roboter m\xFCssen Sie diesen Schalter die ganze Zeit halten.","\u0695\u06CE\u06AF\u06D5\u062F\u0627\u0646 \u06A9\u0631\u0627\u06CC\u06D5\u0648\u06D5. \u0644\u06D5 \u0695\u06C6\u0628\u06C6\u062A\u06CC \u0695\u0627\u0633\u062A\u06D5\u0642\u06CC\u0646\u06D5\u062F\u0627 \u062F\u06D5\u0628\u06CE\u062A \u0626\u06D5\u0645 \u062F\u0648\u06AF\u0645\u06D5\u06CC\u06D5 \u0628\u06D5\u0631\u062F\u06D5\u0648\u0627\u0645 \u0628\u06AF\u0631\u06CC\u062A.","Enable is on. On a real robot you have to hold this switch the whole time."))}return!0},ka=i=>{if(X.lauf)return X.stopp(),Ee();if(!Ct.length)return Ce<2?(ce="bau",Ee(),me(N("Noch kein Programm da. Tippen Sie auf \u201ETeil vom Band holen\u201C, dann arbeitet der Roboter.","\u0647\u06CE\u0634\u062A\u0627 \u0628\u06D5\u0631\u0646\u0627\u0645\u06D5 \u0646\u06CC\u06CC\u06D5. \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \xAB\u067E\u0627\u0631\u0686\u06D5 \u0644\u06D5 \u0642\u0627\u06CC\u0634\u06D5\u06A9\u06D5 \u0628\u0647\u06CE\u0646\u06D5\xBB \u0628\u062F\u06D5\u060C \u0626\u06CC\u0646\u062C\u0627 \u0695\u06C6\u0628\u06C6\u062A\u06D5\u06A9\u06D5 \u06A9\u0627\u0631 \u062F\u06D5\u06A9\u0627\u062A.","No program yet. Tap \u201CGet part from conveyor\u201D and the robot starts working."),7)):me(N("Hier fehlt noch das Programm. Unten auf \u201EMusterl\xF6sung\u201C tippen und zusehen, wie es geht.","\u0644\u06CE\u0631\u06D5 \u0647\u06CE\u0634\u062A\u0627 \u0628\u06D5\u0631\u0646\u0627\u0645\u06D5 \u0646\u06CC\u06CC\u06D5. \u0644\u06D5 \u062E\u0648\u0627\u0631\u06D5\u0648\u06D5 \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \xAB\u0648\u06D5\u06B5\u0627\u0645\u06CC \u0646\u0645\u0648\u0648\u0646\u06D5\xBB \u0628\u062F\u06D5 \u0648 \u0633\u06D5\u06CC\u0631\u06CC \u0628\u06A9\u06D5.","There is no program here yet. Tap \u201CSample solution\u201D below and watch how it works."),7);if(Tr()){if(Le==="aut"&&X.tuerzu===!1)return X.melde("tuer"),Ee();if(!X.weiter||X.pc>=Ct.length){if(X.weiter=!1,Ct.some(t=>t.b)){let t=Ji;Pi(),Ji=t}else if(Ce&&Ce!==1){let t=Ji;Pi(0),Ji=t}Ke?.spurweg(),Ba=!0}X.start(Ct,oe,{t1:Le==="t1",einzel:i})?innerWidth<900:ce="mel",Ee()}},Va=()=>{kt("c-leiste").innerHTML=(X.lauf?Ms("cb-r","stop",Te(N("Stopp","\u0628\u0648\u06D5\u0633\u062A\u06D5","Stop")),'class="rt"'):Ms("cb-r","run","Start",'class="gn"'))+Ms("cb-e","ein",Te(N("Einzelschritt","\u0647\u06D5\u0646\u06AF\u0627\u0648","Single step")),X.lauf?"disabled":"")+Ms("cb-x","res",Te(N("Zelle zur\xFCcksetzen","\u06AF\u06D5\u0695\u0627\u0646\u062F\u0646\u06D5\u0648\u06D5","Reset cell")))+`<i></i><select id="cb-m" aria-label="${Rt(N("Betriebsart","\u062F\u06C6\u062E\u06CC \u06A9\u0627\u0631","Operating mode"))}">${[["t1","T1"],["t2","T2"],["aut","AUT"]].map(([i,t])=>`<option value="${i}"${i===Le?" selected":""}>${t}</option>`).join("")}</select><select id="cb-o" aria-label="Override">${[1,3,10,30,50,75,100].map(i=>`<option value="${i}"${i===Qn?" selected":""}>${i} %</option>`).join("")}</select><button id="cb-h" class="${X.not?"ge":""}" aria-pressed="${X.not}">${Rt(X.not?N("Entriegeln","\u0628\u06CC\u06A9\u06D5\u0631\u06D5\u0648\u06D5","Release"):N("Not-Halt","\u0648\u06D5\u0633\u062A\u0627\u0646","E-stop"))}</button><i></i>`+Ms("cb-n","neu",Te(N("Neu","\u0646\u0648\u06CE","New")))+Ms("cb-a","auf",Te(N("\xD6ffnen","\u0628\u06A9\u06D5\u0631\u06D5\u0648\u06D5","Open")))+Ms("cb-s","sav",Te(N("Sichern","\u0647\u06D5\u06B5\u0628\u06AF\u0631\u06D5","Save"))),kt("cb-r").onclick=()=>ka(!1),kt("cb-e").onclick=()=>ka(!0),kt("cb-x").onclick=()=>{Pi(),Ee()},kt("cb-m").onchange=i=>{X.stopp(),X.seg=[],Le=i.target.value,Le==="aut"&&(Qn=100),Ee(),me(Le==="t1"?N("T1: Einrichten, h\xF6chstens 250 mm/s, mit Zustimmung.","\u2066T1\u2069: \u0695\u06CE\u06A9\u062E\u0633\u062A\u0646\u060C \u0632\u06C6\u0631\u062A\u0631\u06CC\u0646 \u2066250 mm/s\u2069\u060C \u0628\u06D5 \u2066Zustimmung\u2069.","T1: set-up, 250 mm/s at most, with enable."):Le==="t2"?N("T2: Testen mit voller Geschwindigkeit, mit Zustimmung.","\u2066T2\u2069: \u062A\u0627\u0642\u06CC\u06A9\u0631\u062F\u0646\u06D5\u0648\u06D5 \u0628\u06D5 \u062E\u06CE\u0631\u0627\u06CC\u06CC \u062A\u06D5\u0648\u0627\u0648\u060C \u0628\u06D5 \u2066Zustimmung\u2069.","T2: test at full speed, with enable."):N("AUT: Automatik, volle Geschwindigkeit, nur mit geschlossener Schutzt\xFCr. Handtasten sind gesperrt.","\u2066AUT\u2069: \u0626\u06C6\u062A\u06C6\u0645\u0627\u062A\u06CC\u06A9\u060C \u062E\u06CE\u0631\u0627\u06CC\u06CC \u062A\u06D5\u0648\u0627\u0648\u060C \u062A\u06D5\u0646\u0647\u0627 \u0628\u06D5 \u062F\u06D5\u0631\u06AF\u0627\u06CC \u062F\u0627\u062E\u0631\u0627\u0648. \u062F\u0648\u06AF\u0645\u06D5\u06CC \u062F\u06D5\u0633\u062A \u062F\u0627\u062E\u0631\u0627\u0648\u0646.","AUT: automatic, full speed, only with the safety door closed. Jog keys are locked."))},kt("cb-o").onchange=i=>Qn=+i.target.value,kt("cb-h").onclick=()=>{X.not=!X.not,X.not&&(X.melde("not"),ce="mel"),Ee()},kt("cb-a").onclick=()=>kt("c-datei").click(),kt("cb-n").onclick=()=>{if(!_i&&Ct.length&&Date.now()-cc>6e3)return cc=Date.now(),me(N("Ihr Programm ist nicht als Datei gesichert. Noch einmal tippen l\xF6scht es.","\u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06A9\u06D5\u062A \u0648\u06D5\u06A9 \u0641\u0627\u06CC\u0644 \u0647\u06D5\u06B5\u0646\u06D5\u06AF\u06CC\u0631\u0627\u0648\u06D5. \u062F\u0648\u0648\u0628\u0627\u0631\u06D5 \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06CE\u062F\u0627\u0646 \u062F\u06D5\u06CC\u0633\u0695\u06CE\u062A\u06D5\u0648\u06D5.","Your program is not saved as a file. Tap again to delete it."));X.rueck(),Ct=[],oe={HOME:oe.HOME},Me=-1,_i=!0,Rr(),Ee()},kt("cb-s").onclick=()=>{if(!Ct.length)return me(vr.leer);let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([JSON.stringify({roboterlabor:2,auf:Ce,pg:Ct,pt:oe},null,1)],{type:"application/json"})),i.download="roboter-programm.json",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),4e3),_i=!0}},Bn=(i,t,e)=>{if(!Number.isFinite(i))throw 0;return _n(i,t,e)},ep=i=>{if(!Array.isArray(i)||i.length!==3)throw 0;return i.map(t=>Bn(t,-3e3,3e3))},cu=/^[A-Z][A-Z0-9_]{0,15}$/,mu=i=>{let t={HOME:{p:ne(Gn).p,R:Os,q:[...Gn]}};for(let[n,s]of Object.entries(i.pt).slice(0,80)){if(!cu.test(n)||s.q.length!==6)throw 0;let r=s.q.map((o,c)=>Bn(o,...Oe[c])),a=ne(r);t[n]={p:a.p,R:a.R,q:r}}if(!Array.isArray(i.pg)||i.pg.length>200)throw 0;return[i.pg.map(n=>{let s=a=>{if(!cu.test(a))throw 0;return a},r={};switch(n.vi&&(r.vi=ep(n.vi)),n.vj&&(r.vj=ep(n.vj)),n.k){case"ptp":return{k:"ptp",p:s(n.p),v:Bn(n.v,1,100),z:Bn(n.z,0,200),...r};case"lin":return{k:"lin",p:s(n.p),v:Bn(n.v,1,2e3),z:Bn(n.z,0,200),...r};case"circ":return{k:"circ",h:s(n.h),p:s(n.p),v:Bn(n.v,1,2e3),z:Bn(n.z,0,200),...r};case"out":return{k:"out",n:Math.round(Bn(n.n,1,4)),v:n.v?1:0};case"in":case"if":return{k:n.k,n:Math.round(Bn(n.n,1,5)),v:n.v?1:0};case"wt":return{k:"wt",t:Bn(n.t,.1,30)};case"loop":return{k:"loop",n:Math.round(Bn(n.n,1,99))};case"end":return{k:"end"}}throw 0}).map((n,s)=>typeof i.pg[s].b=="string"&&Object.hasOwn(ys,i.pg[s].b)?{...n,b:i.pg[s].b}:n),t]},Rr=()=>ti||au("p"+Ce,{pg:Ct,pt:oe});kt("c-datei").onchange=async i=>{let t=i.target.files[0];if(i.target.value="",!!t)try{if(t.size>4e5)throw 0;let e=JSON.parse(await t.text());if(e.roboterlabor!==2)throw 0;let[n,s]=mu(e);X.rueck(),Number.isInteger(e.auf)&&ru[e.auf]&&(Ce=e.auf),Ct=n,oe=s,Me=-1,_i=!0,Pi(),Rr(),Ee(),me(N("Programm ge\xF6ffnet.","\u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06A9\u06D5 \u06A9\u0631\u0627\u06CC\u06D5\u0648\u06D5.","Program opened."))}catch{me(N("Diese Datei passt nicht zum Roboterlabor.","\u0626\u06D5\u0645 \u0641\u0627\u06CC\u0644\u06D5 \u0628\u06C6 \u062A\u0627\u0642\u06CC\u06AF\u06D5\u06CC \u0695\u06C6\u0628\u06C6\u062A \u0646\u0627\u06AF\u0648\u0646\u062C\u06CE\u062A.","This file does not belong to the robot lab."))}};var Es=i=>Te(i?N("EIN","EIN","ON"):N("AUS","AUS","OFF")),Nv=i=>{let t=[i.vi&&i.vi.some(e=>e)&&"i",i.vj&&i.vj.some(e=>e)&&"j"].filter(Boolean).join("");return i.k==="ptp"?["PTP",i.p,`${i.v} %${i.z?` CONT ${i.z}`:""}${t?" +"+t:""}`]:i.k==="lin"?["LIN",i.p,`${i.v} mm/s${i.z?` CONT ${i.z}`:""}${t?" +"+t:""}`]:i.k==="circ"?["CIRC",i.h+" "+i.p,`${i.v} mm/s`]:i.k==="out"?["OUT "+i.n,Es(i.v),Te(Fa[i.n-1])]:i.k==="in"?["WAIT IN "+i.n,Es(i.v),Te(br[i.n-1])]:i.k==="if"?["IF IN "+i.n,Es(i.v),Te(br[i.n-1])]:i.k==="wt"?["WAIT",ze(i.t)+" s",""]:i.k==="loop"?["LOOP",i.n+" x",""]:["END","",""]},Uv=(i,t)=>{if(X.lauf)return;let e={k:i,...t},n=Me>=0?Me+1:Ct.length;if(["ptp","lin","circ"].includes(i)){let s=1;for(;oe["P"+s];)s++;let r=ne(X.q);if(oe["P"+s]={p:r.p,R:r.R,q:[...X.q]},e.p="P"+s,i==="circ"){for(e.h=e.p,s++;oe["P"+s];)s++;oe["P"+s]={p:r.p,R:r.R,q:[...X.q]},e.p="P"+s}}Ct.splice(n,0,e),(i==="loop"||i==="if")&&Ct.splice(n+1,0,{k:"end"}),Me=n,Zi(),i==="circ"&&me(N("CIRC braucht zwei Punkte: Hilfspunkt und Ziel. Fahren Sie hin und tippen Sie jeweils auf \u201ETeachen\u201C.","\u2066CIRC\u2069 \u062F\u0648\u0648 \u062E\u0627\u06B5\u06CC \u062F\u06D5\u0648\u06CE\u062A: \u062E\u0627\u06B5\u06CC \u06CC\u0627\u0631\u0645\u06D5\u062A\u06CC \u0648 \u0626\u0627\u0645\u0627\u0646\u062C. \u0628\u0695\u06C6 \u0628\u06C6\u06CC\u0627\u0646 \u0648 \u0647\u06D5\u0631 \u062C\u0627\u0631\u06D5 \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \xAB\u0641\u06CE\u0631\u06A9\u0631\u062F\u0646\xBB \u0628\u062F\u06D5.","CIRC needs two points: auxiliary and target. Move there and tap \u201CTeach\u201D for each."),7)},Zi=()=>{_i=!1,Ji=!1,Ba=!1,ti=!1,X.rueck(),Rr(),Oa(),gu(),Ar(),Va()},np=i=>{let t=ne(X.q);oe[i]={p:t.p,R:t.R,q:[...X.q]},Zi(),me(N(`${i} neu geteacht.`,`\u2066${i}\u2069 \u0646\u0648\u06CE \u06A9\u0631\u0627\u06CC\u06D5\u0648\u06D5.`,`${i} taught.`),2.5)},hu=(i,t)=>{if(op()){if(Le==="aut")return me(N("In AUT geht das nicht. Auf T1 stellen.","\u0644\u06D5 \u2066AUT\u2069 \u0646\u0627\u06A9\u0631\u06CE\u062A. \u0628\u06CC\u062E\u06D5 \u0633\u06D5\u0631 \u2066T1\u2069.","Not possible in AUT. Switch to T1."));Tr()&&(X.weiter=!1,X.hin(oe[i],t)&&(ce="mel",Ee()))}},Oa=()=>{kt("c-mo").innerHTML=[["prog",N("Programm","\u0628\u06D5\u0631\u0646\u0627\u0645\u06D5","Program")],["pkt",N("Punkte","\u062E\u0627\u06B5\u06D5\u06A9\u0627\u0646","Points")],["code","Code"]].map(([c,l])=>`<button data-se="${c}" aria-pressed="${ws===c}">${Rt(l)}</button>`).join(""),we("[data-se]").forEach(c=>c.onclick=()=>{ws=c.dataset.se,Oa()});let i=kt("c-bl"),t=i.scrollTop,e=kt("b-neu");e.hidden=ws!=="prog";let n=(c,l,h=i)=>we(c,h).forEach(d=>d.onclick=()=>l(d));if(ws==="code"){i.className="b-code",i.innerHTML=`<div class="b-cw">${[["krl","KRL"],["rapid","RAPID"]].map(([c,l])=>`<button data-sp="${c}" aria-pressed="${lc===c}">${l}</button>`).join("")}<button data-kop>${Rt(N("Kopieren","\u06A9\u06C6\u067E\u06CC","Copy"))}</button></div><pre tabindex="0">${uu().split(`
`).map(c=>`<span>${jn(c).replace(/((;|!).*)$/,"<i>$1</i>")}</span>`).join(`
`)}</pre>`,n("[data-sp]",c=>{lc=c.dataset.sp,Oa()}),n("[data-kop]",async()=>{try{await navigator.clipboard.writeText(uu()),me(N("Code kopiert.","\u06A9\u06C6\u062F \u06A9\u06C6\u067E\u06CC \u06A9\u0631\u0627.","Code copied."),3)}catch{me(N("Kopieren geht hier nicht. Bitte den Text markieren.","\u0644\u06CE\u0631\u06D5 \u06A9\u06C6\u067E\u06CC \u0646\u0627\u06A9\u0631\u06CE\u062A. \u062A\u06A9\u0627\u06CC\u06D5 \u062F\u06D5\u0642\u06D5\u06A9\u06D5 \u062F\u06CC\u0627\u0631\u06CC \u0628\u06A9\u06D5.","Copying does not work here. Please select the text."))}});return}if(i.className="",ws==="pkt"){i.innerHTML=`<table class="b-pt"><tr><th>${Rt(N("Punkt","\u062E\u0627\u06B5","Point"))}</th><th>X</th><th>Y</th><th>Z</th><th></th></tr>${Object.entries(oe).map(([c,l])=>`<tr><td>${c==="HOME"?"<b>HOME</b>":`<input value="${c}" data-na="${c}" maxlength="16" aria-label="${Rt(N("Name","\u0646\u0627\u0648","Name"))}">`}</td>${l.p.map(h=>`<td>${ze(h,0)}</td>`).join("")}<td><button data-hi="${c}">${Rt(N("Hin","\u0628\u0695\u06C6","Go"))}</button>${c==="HOME"?"":`<button data-te="${c}">${Rt(N("Teachen","\u0641\u06CE\u0631\u06A9\u0631\u062F\u0646","Teach"))}</button><button data-lo="${c}" aria-label="${Rt(N("L\xF6schen","\u0628\u0633\u0695\u06D5\u0648\u06D5","Delete"))}">\xD7</button>`}</td></tr>`).join("")}</table>`,n("[data-hi]",c=>hu(c.dataset.hi,"ptp")),n("[data-te]",c=>np(c.dataset.te)),n("[data-lo]",c=>{let l=c.dataset.lo;if(Ct.some(h=>h.p===l||h.h===l))return me(N(`${l} wird im Programm noch benutzt.`,`\u2066${l}\u2069 \u0647\u06CE\u0634\u062A\u0627 \u0644\u06D5 \u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06A9\u06D5\u062F\u0627 \u0628\u06D5\u06A9\u0627\u0631\u062F\u06CE\u062A.`,`${l} is still used in the program.`));delete oe[l],Zi()}),we("[data-na]",i).forEach(c=>c.onchange=()=>{let l=c.dataset.na,h=c.value.trim().toUpperCase().replace(/[ -]/g,"_");if(h===l)return c.value=l;if(!cu.test(h)||oe[h])return c.value=l,me(N("Name: Buchstaben, Zahlen und _, h\xF6chstens 16 Zeichen, noch nicht vergeben.","\u0646\u0627\u0648: \u067E\u06CC\u062A\u06CC \u0644\u0627\u062A\u06CC\u0646\u06CC\u060C \u0698\u0645\u0627\u0631\u06D5 \u0648 \u2066_\u2069\u060C \u0632\u06C6\u0631\u062A\u0631\u06CC\u0646 \u206616\u2069 \u067E\u06CC\u062A\u060C \u0648 \u062F\u0648\u0648\u0628\u0627\u0631\u06D5 \u0646\u06D5\u0628\u06CE\u062A.","Name: letters, digits and _, 16 characters at most, not used yet."));oe=Object.fromEntries(Object.entries(oe).map(([d,u])=>[d===l?h:d,u]));for(let d of Ct)d.p===l&&(d.p=h),d.h===l&&(d.h=h);Zi()});return}let s=0,r=X.lauf||X.weiter?X.pc:-1;i.innerHTML=(Ct.length?"":`<div class="b0"${en()}><p>${Rt(N("Am leichtesten: beim Roboter unter \u201EBauen\u201C einen Block antippen, dann schreibt sich das Programm selbst. Oder von Hand hinfahren und unten PTP oder LIN antippen, dann wird die Position gespeichert.","\u0626\u0627\u0633\u0627\u0646\u062A\u0631\u06CC\u0646 \u0695\u06CE\u06AF\u0627: \u0644\u06D5 \u0628\u06D5\u0634\u06CC \u0695\u06C6\u0628\u06C6\u062A\u060C \u0644\u06D5 \xAB\u062F\u0631\u0648\u0633\u062A\u06A9\u0631\u062F\u0646\xBB \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \u0628\u0644\u06C6\u06A9\u06CE\u06A9 \u0628\u062F\u06D5 \u0648 \u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06A9\u06D5 \u062E\u06C6\u06CC \u062F\u06D5\u0646\u0648\u0648\u0633\u0631\u06CE\u062A. \u06CC\u0627\u0646 \u0628\u06D5 \u062F\u06D5\u0633\u062A \u0628\u0695\u06C6 \u0628\u06C6 \u0634\u0648\u06CE\u0646\u06D5\u06A9\u06D5 \u0648 \u0644\u06D5 \u062E\u0648\u0627\u0631\u06D5\u0648\u06D5 \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \u2066PTP\u2069 \u06CC\u0627\u0646 \u2066LIN\u2069 \u0628\u062F\u06D5\u060C \u0634\u0648\u06CE\u0646\u06D5\u06A9\u06D5 \u0647\u06D5\u06B5\u062F\u06D5\u06AF\u06CC\u0631\u06CE\u062A.","The easiest way: tap a block under \u201CBuild\u201D at the robot and the program writes itself. Or move there by hand and tap PTP or LIN below, then the position is saved."))}</p>${Ce>1?`<button data-loe>\u25B6 ${Rt(N("Musterl\xF6sung ansehen","\u0648\u06D5\u06B5\u0627\u0645\u06CC \u0646\u0645\u0648\u0648\u0646\u06D5 \u0628\u0628\u06CC\u0646\u06D5","See the sample solution"))}</button>`:""}</div>`)+Ct.map((c,l)=>{c.k==="end"&&(s=Math.max(0,s-1));let h=Nv(c),d=`${c.b?`<div class="b-bk"${en()}>${Rt(ys[c.b].n)}</div>`:""}<div class="b-z${l===Me?" of":""}${l===r?" akt":""} k-${c.k}" data-i="${l}"><button class="b-r" style="padding-inline-start:${8+s*16}px"><i>${l+1}</i><b>${jn(h[0])}</b><span>${jn(h[1])}</span><small${en()}>${jn(h[2])}</small></button>${l===Me?Ov(c,l):""}</div>`;return(c.k==="loop"||c.k==="if")&&s++,d}).join(""),i.scrollTop=t,n("[data-loe]",dc),we(".b-r",i).forEach((c,l)=>c.onclick=()=>{X.lauf||(Me=Me===l?-1:l,Oa(),gu())});let a=Ct[Me];if(a){we("[data-f]",i).forEach(l=>l.onchange=()=>{let h=l.dataset.f;if(h==="p"||h==="h")a[h]=l.value;else if(h[0]==="v"&&h.length===3){let d=h==="vi0"||h==="vi1"||h==="vi2"?"vi":"vj";a[d]=a[d]||[0,0,0],a[d][+h[2]]=_n(+l.value||0,-1e3,1e3),a[d].some(u=>u)||delete a[d]}else{let d={v:a.k==="ptp"?[1,100]:a.k==="lin"||a.k==="circ"?[1,2e3]:[0,1],z:[0,200],t:[.1,30],n:a.k==="loop"?[1,99]:a.k==="out"?[1,4]:[1,5]}[h];a[h]=_n(parseFloat((""+l.value).replace(",","."))||d[0],...d),h!=="t"&&(a[h]=Math.round(a[h]))}Zi()}),n("[data-tp]",l=>np(a[l.dataset.tp])),n("[data-hn]",l=>hu(a[l.dataset.hn],a.k==="lin"?"lin":"ptp"));let c=l=>{[Ct[Me],Ct[Me+l]]=[Ct[Me+l],Ct[Me]],Me+=l,Zi()};n("[data-ho]",()=>c(-1)),n("[data-ru]",()=>c(1)),n("[data-ko]",()=>{let l=JSON.parse(JSON.stringify(a));Ct.splice(Me+1,0,l),Me++,Zi()}),n("[data-weg]",()=>{if(a.k==="loop"||a.k==="if"){let l=Mc(Ct,Me);Ct[l]&&Ct.splice(l,1)}Ct.splice(Me,1),Me=-1,Zi()})}e.innerHTML=[["ptp","PTP",{v:100,z:0}],["lin","LIN",{v:250,z:0}],["circ","CIRC",{v:150,z:0}],["out","OUT",{n:1,v:1}],["in","WAIT IN",{n:1,v:1}],["wt","WAIT s",{t:.5}],["loop","LOOP",{n:3}],["if","IF IN",{n:1,v:1}]].map(([c,l],h)=>`<button data-ne="${c}" class="${h<3?"be":""}">+ ${l}</button>`).join("");let o={ptp:{v:100,z:0},lin:{v:250,z:0},circ:{v:150,z:0},out:{n:1,v:1},in:{n:1,v:1},wt:{t:.5},loop:{n:3},if:{n:1,v:1}};n("[data-ne]",c=>Uv(c.dataset.ne,o[c.dataset.ne]),e)},Ov=(i,t)=>{let e=(l,h,d)=>`<select data-f="${l}">${h.map(([u,f])=>`<option value="${u}"${""+u==""+d?" selected":""}>${jn(f)}</option>`).join("")}</select>`,n=(l,h)=>`<label><span${en()}>${Rt(l)}</span>${h}</label>`,s=(l,h,d,u,f=1)=>`<input type="number" inputmode="decimal" data-f="${l}" value="${h}" min="${d}" max="${u}" step="${f}">`,r=Object.keys(oe).map(l=>[l,l]),a=["ptp","lin","circ"].includes(i.k),o="",c=(l,h)=>`<div class="b-pu">${n(h,e(l,r,i[l]))}<button data-tp="${l}">${Rt(N("Teachen","\u0641\u06CE\u0631\u06A9\u0631\u062F\u0646","Teach"))}</button><button data-hn="${l}">${Rt(N("Hinfahren","\u0628\u0695\u06C6 \u0628\u06C6\u06CC","Go there"))}</button></div>`;if(a){i.k==="circ"&&(o+=c("h",N("Hilfspunkt","\u062E\u0627\u06B5\u06CC \u06CC\u0627\u0631\u0645\u06D5\u062A\u06CC","Auxiliary point"))),o+=c("p",N("Zielpunkt","\u062E\u0627\u06B5\u06CC \u0626\u0627\u0645\u0627\u0646\u062C","Target point")),o+=`<div class="b-fe">${i.k==="ptp"?n(N("Tempo %","\u062E\u06CE\u0631\u0627\u06CC\u06CC \u2066%\u2069","Speed %"),s("v",i.v,1,100)):n(N("Tempo mm/s","\u062E\u06CE\u0631\u0627\u06CC\u06CC \u2066mm/s\u2069","Speed mm/s"),s("v",i.v,1,2e3))}${n(N("\xDCberschleifen mm","\u062E\u0695\u06A9\u0631\u062F\u0646\u06D5\u0648\u06D5 \u2066mm\u2069","Blending mm"),s("z",i.z,0,200))}</div>`;let l=0;for(let h=0;h<t;h++)Ct[h].k==="loop"&&l++,Ct[h].k==="end"&&l&&l--;l&&(o+=[["vi",N("Versatz je Runde","\u062C\u06CE\u06AF\u06C6\u0695\u06A9\u06CE \u0628\u06C6 \u0647\u06D5\u0631 \u062E\u0648\u0644\u06CE\u06A9","Offset per round")],["vj",N("Versatz je Runde au\xDFen","\u062C\u06CE\u06AF\u06C6\u0695\u06A9\u06CE\u06CC \u062E\u0648\u0644\u06CC \u062F\u06D5\u0631\u06D5\u0648\u06D5","Offset per outer round")]].slice(0,l>1?2:1).map(([h,d])=>`<p class="b-ve"${en()}>${Rt(d)}</p><div class="b-fe d3">${"XYZ".split("").map((u,f)=>n(u,s(h+f,i[h]?.[f]||0,-1e3,1e3))).join("")}</div>`).join(""))}else i.k==="out"?o+=`<div class="b-fe">${n(N("Ausgang","\u0626\u0627\u0648\u062A\u067E\u0648\u062A","Output"),e("n",Fa.map((l,h)=>[h+1,`${h+1} ${Te(l)}`]),i.n))}${n(N("Zustand","\u062F\u06C6\u062E","State"),e("v",[[1,Es(1)],[0,Es(0)]],i.v))}</div>`:i.k==="in"||i.k==="if"?o+=`<div class="b-fe">${n(N("Eingang","\u0626\u06CC\u0646\u067E\u0648\u062A","Input"),e("n",br.map((l,h)=>[h+1,`${h+1} ${Te(l)}`]),i.n))}${n(N("Zustand","\u062F\u06C6\u062E","State"),e("v",[[1,Es(1)],[0,Es(0)]],i.v))}</div>`:i.k==="wt"?o+=`<div class="b-fe">${n(N("Sekunden","\u0686\u0631\u06A9\u06D5","Seconds"),s("t",i.t,.1,30,.1))}</div>`:i.k==="loop"&&(o+=`<div class="b-fe">${n(N("Wie oft","\u0686\u06D5\u0646\u062F \u062C\u0627\u0631","How often"),s("n",i.n,1,99))}</div>`);return`<div class="b-fo">${o}<div class="b-kn"><button data-ho${t?"":" disabled"} aria-label="\u2191">\u2191</button><button data-ru${t<Ct.length-1?"":" disabled"} aria-label="\u2193">\u2193</button>${i.k==="loop"||i.k==="if"||i.k==="end"?"":`<button data-ko>${Rt(N("Kopie","\u06A9\u06C6\u067E\u06CC","Copy"))}</button>`}<button data-weg>${Rt(N("L\xF6schen","\u0628\u0633\u0695\u06D5\u0648\u06D5","Delete"))}</button></div></div>`},gu=()=>Ke?.punkte(Object.entries(oe).filter(([i])=>Ct.some(t=>t.p===i||t.h===i)).map(([i,t])=>[i,t.p,Ct[Me]&&(Ct[Me].p===i||Ct[Me].h===i)])),dc=()=>{let i=zu(Ce);X.rueck(),Ct=i.pg,oe=i.pt,Me=-1,_i=!0,ws="prog",Pi(),Ji=!0,Ee(),me(N("Das ist eine Musterl\xF6sung. Mit Start ansehen, mit Einzelschritt Zeile f\xFCr Zeile. Danach selbst versuchen.","\u0626\u06D5\u0645\u06D5 \u0648\u06D5\u06B5\u0627\u0645\u06CE\u06A9\u06CC \u0646\u0645\u0648\u0648\u0646\u06D5\u06CC\u06D5. \u0628\u06D5 \u2066Start\u2069 \u0633\u06D5\u06CC\u0631\u06CC \u0628\u06A9\u06D5\u060C \u06CC\u0627\u0646 \u0647\u06D5\u0646\u06AF\u0627\u0648 \u0628\u06D5 \u0647\u06D5\u0646\u06AF\u0627\u0648. \u062F\u0648\u0627\u062A\u0631 \u062E\u06C6\u062A \u0647\u06D5\u0648\u06B5 \u0628\u062F\u06D5.","This is a sample solution. Watch it with Start, or line by line with Single step. Then try it yourself."),8)},uu=()=>{let i=c=>(+c.toFixed(1)).toString(),t=lc==="krl",e=[],n=c=>"  ".repeat(c),s=1,r=["i","j","k"],a=[],o=c=>{let l=a.filter(Boolean),h=(c.vi||[0,0,0]).map((u,f)=>[u&&l.length?`${u}*${l.at(-1)}`:"",c.vj?.[f]&&l.length>1?`${c.vj[f]}*${l.at(-2)}`:""].filter(Boolean).join("+")||"0"),d=c.vi&&l.length||c.vj&&l.length>1;return[h,d]};if(t){e.push("&ACCESS RVP","DEF DIA_PROG()","  INT i, j, k",`  ; ${Te(N("Punkte in der Datei DIA_PROG.DAT","\u062E\u0627\u06B5\u06D5\u06A9\u0627\u0646 \u0644\u06D5 \u0641\u0627\u06CC\u0644\u06CC DIA_PROG.DAT","points are in DIA_PROG.DAT"))}`,"  BAS(#INITMOV, 0)");for(let c of Ct){if(c.k==="end"){let u=a.pop();s=Math.max(1,s-1),e.push(n(s)+(u?"ENDFOR":"ENDIF"));continue}let[l,h]=o(c),d=u=>h?`{X ${l[0]}, Y ${l[1]}, Z ${l[2]}} : X${u}`:"X"+u;if(c.k==="ptp"&&e.push(n(s)+`BAS(#PTP_PARAMS, ${c.v})`,n(s)+`PTP ${d(c.p)}${c.z?" C_PTP C_DIS":""}`),(c.k==="lin"||c.k==="circ")&&e.push(n(s)+`$VEL.CP = ${(c.v/1e3).toFixed(3)} ; m/s`,n(s)+(c.k==="lin"?`LIN ${d(c.p)}`:`CIRC ${d(c.h)}, ${d(c.p)}`)+(c.z?" C_DIS":"")),c.z&&e.splice(-1,0,n(s)+`$APO.CDIS = ${c.z}`),c.k==="out"&&e.push(n(s)+`$OUT[${c.n}] = ${c.v?"TRUE":"FALSE"} ; ${Te(Fa[c.n-1])}`),c.k==="in"&&e.push(n(s)+`WAIT FOR ${c.v?"":"NOT "}$IN[${c.n}] ; ${Te(br[c.n-1])}`),c.k==="wt"&&e.push(n(s)+`WAIT SEC ${c.t}`),c.k==="loop"){let u=r[a.filter(Boolean).length]||"k";a.push(u),e.push(n(s)+`FOR ${u} = 0 TO ${c.n-1}`),s++}c.k==="if"&&(a.push(0),e.push(n(s)+`IF ${c.v?"":"NOT "}$IN[${c.n}] THEN`),s++)}e.push("END")}else{e.push("MODULE DiaProg");let c=l=>{let h=vc(l).map(p=>p*Qt/2),[d,u,f]=h.map(Math.cos),[_,y,m]=h.map(Math.sin);return[d*u*f+_*y*m,d*u*m-_*y*f,d*y*f+_*u*m,_*u*f-d*y*m].map(p=>+p.toFixed(4)).join(", ")};for(let[l,h]of Object.entries(oe))(l==="HOME"||Ct.some(d=>d.p===l||d.h===l))&&e.push(`  CONST robtarget ${l} := [[${h.p.map(i).join(", ")}], [${c(h.R)}], [0,0,0,0], [9E9,9E9,9E9,9E9,9E9,9E9]];`);e.push("  PROC main()"),s=2;for(let l of Ct){if(l.k==="end"){let y=a.pop();s=Math.max(2,s-1),e.push(n(s)+(y?"ENDFOR":"ENDIF"));continue}let[h,d]=o(l),u=y=>d?`Offs(${y}, ${h.join(", ")})`:y,f=l.z?"z"+[1,5,10,15,20,30,40,50,60,80,100,150,200].reduce((y,m)=>Math.abs(m-l.z)<Math.abs(y-l.z)?m:y):"fine",_=l.k==="ptp"?`v${[5,10,20,30,40,50,60,80,100,150,200,300,400,500,600,800,1e3,1500,2e3].reduce((y,m)=>Math.abs(m-l.v*20)<Math.abs(y-l.v*20)?m:y)}`:`[${l.v}, 500, 5000, 1000]`;if(l.k==="ptp"&&e.push(n(s)+`MoveJ ${u(l.p)}, ${_}, ${f}, tGreifer;`),l.k==="lin"&&e.push(n(s)+`MoveL ${u(l.p)}, ${_}, ${f}, tGreifer;`),l.k==="circ"&&e.push(n(s)+`MoveC ${u(l.h)}, ${u(l.p)}, ${_}, ${f}, tGreifer;`),l.k==="out"&&e.push(n(s)+`SetDO do${l.n}, ${l.v}; ! ${Te(Fa[l.n-1])}`),l.k==="in"&&e.push(n(s)+`WaitDI di${l.n}, ${l.v}; ! ${Te(br[l.n-1])}`),l.k==="wt"&&e.push(n(s)+`WaitTime ${l.t};`),l.k==="loop"){let y=r[a.filter(Boolean).length]||"k";a.push(y),e.push(n(s)+`FOR ${y} FROM 0 TO ${l.n-1} DO`),s++}l.k==="if"&&(a.push(0),e.push(n(s)+`IF di${l.n} = ${l.v} THEN`),s++)}e.push("  ENDPROC","ENDMODULE")}return e.join(`
`)},du=()=>{let i=Ss==="a"?["A1","A2","A3","A4","A5","A6"]:["X","Y","Z","A","B","C"],t=kt("b-pan");t.innerHTML=`<button data-zu aria-pressed="${Ts}">${Rt(N("Zustimmung","\u0695\u06CE\u06AF\u06D5\u062F\u0627\u0646","Enable"))}</button><select id="b-sy" aria-label="${Rt(N("Koordinaten","\u06A9\u06C6\u0626\u06C6\u0631\u062F\u06CC\u0646\u0627\u062A","Coordinates"))}">${[["a",N("Achsen","\u062A\u06D5\u0648\u06D5\u0631\u06D5\u06A9\u0627\u0646","Axes")],["w",N("Welt","\u062C\u06CC\u0647\u0627\u0646","World")],["t",N("Werkzeug","\u0626\u0627\u0645\u0631\u0627\u0632","Tool")]].map(([e,n])=>`<option value="${e}"${Ss===e?" selected":""}>${Rt(n)}</option>`).join("")}</select><select id="b-sr" aria-label="${Rt(N("Schrittweite","\u0647\u06D5\u0646\u06AF\u0627\u0648","Step size"))}">${[[0,N("dauernd","\u0628\u06D5\u0631\u062F\u06D5\u0648\u0627\u0645","continuous")],[10,"10 mm"],[1,"1 mm"],[.1,"0.1 mm"]].map(([e,n])=>`<option value="${e}"${e===Da?" selected":""}>${Rt(n)}</option>`).join("")}</select><div class="b-ta">${i.map((e,n)=>`<button data-j="${n},-1" aria-label="${e} \u2212">\u2212</button><b>${e}</b><button data-j="${n},1" aria-label="${e} +">+</button>`).join("")}</div><div class="b-un"><button data-ho2>HOME</button><button data-se2 title="${Rt(N("Werkzeug senkrecht stellen","\u0626\u0627\u0645\u0631\u0627\u0632\u06D5\u06A9\u06D5 \u0695\u0627\u0633\u062A \u0628\u06A9\u06D5\u0631\u06D5\u0648\u06D5","Set tool vertical"))}">\u22A5</button></div>`,we("[data-zu]")[0].onclick=()=>{Ts=!Ts,ap=!Ts,!Ts&&Le!=="aut"&&(X.lauf||X.seg.length)&&(X.stopp(),X.seg=[]),du(),Va(),Ar()},kt("b-sy").onchange=e=>{Ss=e.target.value,du()},kt("b-sr").onchange=e=>Da=+e.target.value,we("[data-ho2]")[0].onclick=()=>hu("HOME","ptp"),we("[data-se2]")[0].onclick=()=>{if(Le==="aut"||!Tr())return;let e=ne(X.q),n=es(e.p,Os,X.q);if(n.f)return me(vr[n.f]?.call?vr[n.f]({a:n.a}):vr[n.f]);X.hin({q:n.q},"ptp")},we("[data-j]").forEach(e=>{let[n,s]=e.dataset.j.split(",").map(Number),r=()=>{!op()||!Tr()||(X.weiter=!1,X.seg=[],Da?lp(X.jog(Ss,n,s,1/60,1,Ss!=="a"&&n<3?Da:Da/10*1)):yr={i:n,s})};e.onpointerdown=a=>{a.preventDefault();try{e.setPointerCapture(a.pointerId)}catch{}r()},e.onpointerup=e.onpointercancel=e.onlostpointercapture=()=>yr=null,e.oncontextmenu=a=>a.preventDefault(),e.onkeydown=a=>{(a.key===" "||a.key==="Enter")&&!a.repeat&&(a.preventDefault(),r())},e.onkeyup=e.onblur=()=>yr=null})},nu="",lp=i=>{if(!i||i==="gesperrt"){i||(nu="");return}if(i===nu)return;if(nu=i,i==="koll"){ce="mel",Ee();return}let t=vr[i];me(typeof t=="function"?N("Endlage der Achse erreicht.","\u0633\u0646\u0648\u0648\u0631\u06CC \u062A\u06D5\u0648\u06D5\u0631\u06D5\u06A9\u06D5.","Axis limit reached."):t)},Fv=[["bau",N("Bauen","\u062F\u0631\u0648\u0633\u062A\u06A9\u0631\u062F\u0646","Build")],["auf",N("Aufgabe","\u0695\u0627\u0647\u06CE\u0646\u0627\u0646","Task")],["pos",N("Position","\u0634\u0648\u06CE\u0646","Position")],["ea",N("E/A","E/A","I/O")],["dia",N("Diagramm","\u0647\u06CE\u06B5\u06A9\u0627\u0631\u06CC","Chart")],["mel",N("Meldungen","\u067E\u06D5\u06CC\u0627\u0645\u06D5\u06A9\u0627\u0646","Messages")]],cp=i=>{if(X.not||X.offen){Tr();return}if(Ce||ti){let s=ti;Rs(0),s&&Ke?.ansicht(Ua="zelle")}if(ce="bau",Ct.some((s,r)=>r===0&&!s.b)){if(Date.now()-Qf>7e3)return Qf=Date.now(),me(N("Hier steht schon ein eigenes Programm. Noch einmal tippen, dann beginnen wir neu.","\u0644\u06CE\u0631\u06D5 \u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06CC\u06D5\u06A9\u06CC \u062E\u06C6\u062A \u0647\u06D5\u06CC\u06D5. \u062F\u0648\u0648\u0628\u0627\u0631\u06D5 \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06CE \u0628\u062F\u06D5\u060C \u0626\u06CC\u0646\u062C\u0627 \u0644\u06D5 \u0633\u06D5\u0631\u06D5\u062A\u0627\u0648\u06D5 \u062F\u06D5\u0633\u062A \u067E\u06CE \u062F\u06D5\u06A9\u06D5\u06CC\u0646.","There is already a program of yours here. Tap again to start over."),6);Ct=[],oe={HOME:oe.HOME}}let t=oc(Ct);if(!ys[i].ok(t))return;if(Ct.length>180)return me(N("Das Programm ist voll. Tippen Sie auf \u201EVon vorn\u201C.","\u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06A9\u06D5 \u067E\u0695 \u0628\u0648\u0648\u06D5. \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \xAB\u0644\u06D5 \u0633\u06D5\u0631\u06D5\u062A\u0627\u0648\u06D5\xBB \u0628\u062F\u06D5.","The program is full. Tap \u201CStart over\u201D."));Le!=="aut"&&(Le="aut",Qn=100,X.seg=[]),Qn<50&&(Qn=100);let e=Ba&&!X.imRaum()&&(X.lauf||X.weiter||!!X.halt==!!t.h),n=Ct.length;if(n||(X.rueck(),Pi()),Ct.push(...Jf(i,t,oe)),Me=-1,_i=!1,X.erg=null,Rr(),X.lauf){Ee();return}if(n&&!e)return X.rueck(),ka(!1);X.weiter||(X.pc=n,X.stapel=[]),X.weiter=!0,Ba=!0,ka(!1)},Bv=()=>{X.rueck(),ti=!1,Ce&&Rs(0),Ct=[],oe={HOME:oe.HOME},Me=-1,_i=!0,Rr(),Pi(),X.erg=null,ce="bau",Ee()},zv=()=>{let i=kt("c-in"),t=oc(Ce||ti?[]:Ct),e=Zf(t);i.innerHTML=`<p class="b-sa"${en()}>${Rt(X.offen?N("Der Roboter steht wegen einer St\xF6rung.","\u0695\u06C6\u0628\u06C6\u062A\u06D5\u06A9\u06D5 \u0628\u06D5\u0647\u06C6\u06CC \u06A9\u06CE\u0634\u06D5\u06CC\u06D5\u06A9\u06D5\u0648\u06D5 \u0648\u06D5\u0633\u062A\u0627\u0648\u06D5.","The robot stopped because of a fault."):ti?N("Zusehen oder selbst machen: Tippen Sie auf einen Block.","\u0633\u06D5\u06CC\u0631 \u0628\u06A9\u06D5 \u06CC\u0627\u0646 \u062E\u06C6\u062A \u0628\u06CC\u06A9\u06D5: \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \u0628\u0644\u06C6\u06A9\u06CE\u06A9 \u0628\u062F\u06D5.","Watch, or do it yourself: tap a block."):t.p>=6&&!t.h?N("Die Palette ist voll. Sehr gut! Mit \u201EStart\u201C l\xE4uft Ihr Programm noch einmal ganz ab.","\u067E\u0627\u0644\u06CE\u062A\u06D5\u06A9\u06D5 \u067E\u0695\u06D5. \u0632\u06C6\u0631 \u0628\u0627\u0634\u06D5! \u0628\u06D5 \u2066Start\u2069 \u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06A9\u06D5\u062A \u062F\u0648\u0648\u0628\u0627\u0631\u06D5 \u0647\u06D5\u0645\u0648\u0648\u06CC \u062F\u06D5\u0695\u0648\u0627\u062A.","The pallet is full. Very good! With \u201CStart\u201D your whole program runs again."):N("Block antippen. Der Roboter macht es sofort, und das Programm schreibt sich selbst.","\u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \u0628\u0644\u06C6\u06A9\u06CE\u06A9 \u0628\u062F\u06D5. \u0695\u06C6\u0628\u06C6\u062A\u06D5\u06A9\u06D5 \u06CC\u06D5\u06A9\u0633\u06D5\u0631 \u062F\u06D5\u06CC\u06A9\u0627\u062A \u0648 \u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06A9\u06D5 \u062E\u06C6\u06CC \u062F\u06D5\u0646\u0648\u0648\u0633\u0631\u06CE\u062A.","Tap a block. The robot does it at once, and the program writes itself."))}</p><div class="b-kb">${X.offen?`<button data-wei class="rat">${Rt(N("Weiter: von vorn beginnen","\u0628\u06D5\u0631\u062F\u06D5\u0648\u0627\u0645 \u0628\u06D5: \u0644\u06D5 \u0633\u06D5\u0631\u06D5\u062A\u0627\u0648\u06D5","Go on: start over"))}</button>`:Object.entries(ys).map(([n,s])=>`<button data-bk="${n}"${en()} class="${n===e?"rat":""}"${s.ok(t)?"":" disabled"}>${Rt(s.n)}</button>`).join("")+`<button data-vo${en()}>${Rt(N("Von vorn","\u0644\u06D5 \u0633\u06D5\u0631\u06D5\u062A\u0627\u0648\u06D5","Start over"))}</button>`}</div>`,we("[data-bk]",i).forEach(n=>n.onclick=()=>cp(n.dataset.bk)),we("[data-vo],[data-wei]",i).forEach(n=>n.onclick=()=>{X.offen&&X.mel.forEach(s=>s.ok=!0),Bv()})},kv=()=>{Rs(6),dc(),ti=!0,Le="aut",Qn=100,ce="bau",Ee(),ka(!1),kt("c-meld").classList.remove("an")},Gv=()=>{Rs(1),Le="t1",Qn=75,ce="auf",innerWidth<900&&(As="sim"),Ee()},wr=i=>{let t=kt("b-start");if(t.hidden=!i,!i){t.innerHTML="";return}t.innerHTML=`<div role="dialog" aria-label="${Rt(N("Anfang","\u0633\u06D5\u0631\u06D5\u062A\u0627","Beginning"))}"${en()}><button data-zu2 aria-label="${Rt(N("Schlie\xDFen","\u062F\u0627\u06CC\u0628\u062E\u06D5","Close"))}">\xD7</button><h3>${Rt(N("Was m\xF6chten Sie machen?","\u062F\u06D5\u062A\u06D5\u0648\u06CE\u062A \u0686\u06CC \u0628\u06A9\u06D5\u06CC\u062A\u061F","What would you like to do?"))}</h3>${[["t",N("Schritt für Schritt lernen","هەنگاو بە هەنگاو فێربە","Learn step by step"),N("Der beste Anfang. Das Labor zeigt Ihnen jeden Knopf und wartet, bis Sie ihn gedrückt haben.","باشترین دەستپێک. تاقیگەکە هەموو دوگمەیەکت پیشان دەدات و چاوەڕێ دەکات تا دایبگریت.","The best way to begin. The lab shows you every button and waits until you have pressed it.")],["z",N("Zusehen","\u0633\u06D5\u06CC\u0631\u06A9\u0631\u062F\u0646","Watch"),N("Der Roboter holt Teile vom Band, legt sie in die Maschine und stellt sie auf die Palette.","\u0695\u06C6\u0628\u06C6\u062A\u06D5\u06A9\u06D5 \u067E\u0627\u0631\u0686\u06D5\u06A9\u0627\u0646 \u0644\u06D5 \u0642\u0627\u06CC\u0634\u06D5\u06A9\u06D5 \u062F\u06D5\u0647\u06CE\u0646\u06CE\u062A\u060C \u062F\u06D5\u06CC\u0627\u0646\u062E\u0627\u062A\u06D5 \u0646\u0627\u0648 \u0626\u0627\u0645\u06CE\u0631\u06D5\u06A9\u06D5 \u0648 \u062F\u06D5\u06CC\u0627\u0646\u062E\u0627\u062A\u06D5 \u0633\u06D5\u0631 \u067E\u0627\u0644\u06CE\u062A\u06D5\u06A9\u06D5.","The robot fetches parts from the conveyor, puts them into the machine and onto the pallet.")],["b",N("Selbst bauen","\u062E\u06C6\u062A \u062F\u0631\u0648\u0633\u062A\u06CC \u0628\u06A9\u06D5","Build it yourself"),N("Sie tippen auf \u201ETeil holen\u201C, der Roboter holt es. Ganz ohne Vorkenntnisse.","\u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \xAB\u067E\u0627\u0631\u0686\u06D5 \u0628\u0647\u06CE\u0646\u06D5\xBB \u062F\u06D5\u062F\u06D5\u06CC\u062A \u0648 \u0695\u06C6\u0628\u06C6\u062A\u06D5\u06A9\u06D5 \u062F\u06D5\u06CC\u0647\u06CE\u0646\u06CE\u062A. \u0647\u06CC\u0686 \u0632\u0627\u0646\u06CC\u0627\u0631\u06CC\u06CC\u06D5\u06A9\u06CC \u067E\u06CE\u0634\u0648\u06D5\u062E\u062A\u06D5 \u067E\u06CE\u0648\u06CC\u0633\u062A \u0646\u06CC\u06CC\u06D5.","You tap \u201CGet part\u201D and the robot fetches it. No experience needed.")],["h",N("Von Hand steuern","\u0628\u06D5 \u062F\u06D5\u0633\u062A \u0628\u06CC\u062C\u0648\u06B5\u06CE\u0646\u06D5","Move it by hand"),N("Sie fahren den Arm mit Tasten, wie mit dem echten Bedienger\xE4t.","\u0628\u06D5 \u062F\u0648\u06AF\u0645\u06D5 \u0642\u06C6\u06B5\u06D5\u06A9\u06D5 \u062F\u06D5\u062C\u0648\u06B5\u06CE\u0646\u06CC\u062A\u060C \u0648\u06D5\u06A9 \u0626\u0627\u0645\u06CE\u0631\u06CC \u0695\u0627\u0633\u062A\u06D5\u0642\u06CC\u0646\u06D5.","You move the arm with keys, like on the real control panel.")]].map(([e,n,s])=>`<button data-an="${e}" class="b-ka${e==="t"?" rt-1":""}"><b>${Rt(n)}</b><span>${Rt(s)}</span></button>`).join("")}</div>`,we("[data-zu2]",t)[0].onclick=()=>wr(0),we("[data-an]",t).forEach(e=>e.onclick=()=>{wr(0),X.not&&(X.not=!1),X.mel.forEach(n=>n.ok=!0),{t:()=>window.robTour?.(),z:kv,b:()=>{As="sim",(Ce||ti)&&Rs(0),ce="bau",Ee()},h:Gv}[e.dataset.an]()})},Hv=()=>{let i="";if(X.offen||X.not)i="";else if(X.lauf)i=Te(Kf(X.pg[X.pc]));else if(Ce===1&&!X.erg){let t=ne(X.q).p,e=Lr.map((n,s)=>[n,s]).filter(([,n])=>!X.ziele[n]).map(([n,s])=>[Math.hypot(...n.map((r,a)=>r-t[a])),n,s]).sort((n,s)=>n[0]-s[0])[0];if(e){let n=e[1].map((r,a)=>Math.round(r-t[a])),s=n.map((r,a)=>Math.abs(r)<3?"":`${"XYZ"[a]}\xA0${r>0?"+":"\u2212"}${Math.abs(r)}`).filter(Boolean).join("  ");i=Te(N("N\xE4chste Spitze, noch: ","\u0633\u06D5\u0631\u06CC \u062F\u0627\u0647\u0627\u062A\u0648\u0648\u060C \u0645\u0627\u0648\u06D5: ","Next tip, still: "))+`\u2066${s} mm\u2069`}}if(i!==lu){lu=i;let t=kt("b-tx");t.textContent=i,t.dir=Er()===1?"rtl":"ltr",t.hidden=!i}},Ga=()=>{xi.dataset.tab=ce;let i=X.mel.filter(s=>!s.ok).length;kt("c-tabs").innerHTML=Fv.map(([s,r])=>`<button data-tb="${s}" aria-pressed="${ce===s}"${s==="mel"&&i?' class="b-st"':""}>${Rt(r)}${s==="mel"&&i?` (${i})`:""}</button>`).join(""),we("[data-tb]").forEach(s=>s.onclick=()=>{ce=s.dataset.tb,Ga(),Ha()});let t=kt("c-in"),e=ru[Ce],n=(s,r)=>we(s,t).forEach(a=>a.onclick=()=>r(a));if(t.dataset.tab=ce,ce==="bau")return zv();ce==="auf"?(t.innerHTML=`<div class="b-au"><select id="b-as" aria-label="${Rt(N("Aufgabe w\xE4hlen","\u0695\u0627\u0647\u06CE\u0646\u0627\u0646 \u0647\u06D5\u06B5\u0628\u0698\u06CE\u0631\u06D5","Choose a task"))}">${ru.map((s,r)=>`<option value="${r}"${r===Ce?" selected":""}>${r?r+". ":""}${Rt(s.n)}${ou.has(r)?" \u2713":""}</option>`).join("")}</select>${Ce>1?`<button data-mu>${Rt(N("Musterl\xF6sung","\u0648\u06D5\u06B5\u0627\u0645\u06CC \u0646\u0645\u0648\u0648\u0646\u06D5","Sample solution"))}</button>`:""}${Na[Ce]?`<span class="b-be"${en()}>${Rt(N("Bestzeit AUT: ","\u0628\u0627\u0634\u062A\u0631\u06CC\u0646 \u06A9\u0627\u062A: ","Best time AUT: "))}<bdi>${ze(Na[Ce])} s</bdi></span>`:""}</div><p${en()}>${Rt(e.t)}</p>${X.erg?`<p class="b-er ${X.erg[0]}"${en()}>${Rt(X.erg[1])}</p>`:""}${e.s.length?`<ol class="b-hi"${en()}>${e.s.map(s=>`<li>${Rt(s)}</li>`).join("")}</ol>`:""}`,kt("b-as").onchange=s=>Rs(+s.target.value),n("[data-mu]",()=>{if(!_i&&Ct.length&&Date.now()-cc>6e3)return cc=Date.now(),me(N("Die Musterl\xF6sung ersetzt Ihr Programm. Noch einmal tippen, wenn das passt.","\u0648\u06D5\u06B5\u0627\u0645\u06CC \u0646\u0645\u0648\u0648\u0646\u06D5 \u0634\u0648\u06CE\u0646\u06CC \u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06A9\u06D5\u062A \u062F\u06D5\u06AF\u0631\u06CE\u062A\u06D5\u0648\u06D5. \u062F\u0648\u0648\u0628\u0627\u0631\u06D5 \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06CE \u0628\u062F\u06D5 \u0626\u06D5\u06AF\u06D5\u0631 \u0628\u0627\u0634\u06D5.","The sample solution replaces your program. Tap again if that is fine."));dc()})):ce==="pos"?t.innerHTML=`<div class="b-po">${[0,1,2,3,4,5].map(s=>`<div><span>A${s+1}</span><b data-a="${s}"></b><i><u data-ab="${s}"></u></i></div>`).join("")}</div><div class="b-po">${["X","Y","Z","A","B","C"].map((s,r)=>`<div><span>${s}</span><b data-x="${r}"></b></div>`).join("")}</div>`:ce==="ea"?(t.innerHTML=`<div class="b-ea"><div><h4>${Rt(N("Ausg\xE4nge (antippen schaltet)","\u0626\u0627\u0648\u062A\u067E\u0648\u062A\u06D5\u06A9\u0627\u0646 (\u067E\u06D5\u0646\u062C\u06D5 \u0644\u06CE \u0628\u062F\u06D5)","Outputs (tap to switch)"))}</h4>${Fa.map((s,r)=>`<button data-o="${r+1}"><i></i><b>OUT ${r+1}</b><span${en()}>${Rt(s)}</span></button>`).join("")}</div><div><h4>${Rt(N("Eing\xE4nge","\u0626\u06CC\u0646\u067E\u0648\u062A\u06D5\u06A9\u0627\u0646","Inputs"))}</h4>${br.map((s,r)=>`<${r===4?"button data-tz":"div"} data-e="${r+1}"><i></i><b>IN ${r+1}</b><span${en()}>${Rt(s)}</span></${r===4?"button":"div"}>`).join("")}</div></div>`,n("[data-o]",s=>{if(X.lauf||!Tr())return;let r=+s.dataset.o;X.setzOut(r,!X.out[r]),X.offen&&Ee()}),n("[data-tz]",()=>{X.tuerzu=X.tuerzu===!1,!X.tuerzu&&Le==="aut"&&X.lauf&&(X.melde("tuer"),Ee())})):ce==="dia"?t.innerHTML=`<canvas id="b-ku" role="img" aria-label="Achsen und TCP"></canvas><div class="h-le">${fu.map((s,r)=>`<span style="--f:${s}">${r<6?"A"+(r+1):"TCP mm/s"}</span>`).join("")}</div>`:t.innerHTML=`<div class="b-au"><button data-qu${i?"":" disabled"}>${Rt(N("Alle quittieren","\u0647\u06D5\u0645\u0648\u0648 \u067E\u06D5\u0633\u06D5\u0646\u062F \u0628\u06A9\u06D5","Acknowledge all"))}</button></div>${X.mel.length?X.mel.slice(0,20).map(s=>`<div class="b-me ${s.ok?"ok":"s-"+s.s}"${en()}><bdi>${ze(s.t)} s</bdi><span>${jn(rp(s))}</span></div>`).join(""):`<p${en()}>${Rt(N("Keine Meldungen.","\u0647\u06CC\u0686 \u067E\u06D5\u06CC\u0627\u0645\u06CE\u06A9 \u0646\u06CC\u06CC\u06D5.","No messages."))}</p>`}`,n("[data-qu]",()=>{if(X.not)return me(N("Erst den Not-Halt entriegeln.","\u0633\u06D5\u0631\u06D5\u062A\u0627 \u0648\u06D5\u0633\u062A\u0627\u0646\u06CC \u0641\u0631\u06CC\u0627\u06A9\u06D5\u0648\u062A\u0646 \u0628\u06A9\u06D5\u0631\u06D5\u0648\u06D5.","Release the emergency stop first."));X.mel.forEach(s=>s.ok=!0),Ee()}),hp()},Rs=i=>{Rr(),ti=!1,Ce=i,X.rueck();let t=uc("p"+i);try{[Ct,oe]=mu(t)}catch{Ct=[],oe={HOME:{p:ne(Gn).p,R:Os,q:[...Gn]}}}Me=-1,_i=!0,Pi(),X.erg=null,ce="auf",i===1&&Ke?.ansicht(Ua="zelle"),Ee()},fu=["#ff6b74","#ffb45c","#5ce08f","#7db0ff","#d79bff","#f4f0ff","#ff4fa0"],iu=(i,t)=>{i&&i.textContent!==t&&(i.textContent=t)},hp=()=>{let i=ne(X.q),t=vc(i.R);iu(kt("c-pos"),innerWidth<900?`X${ze(i.p[0],0)} Y${ze(i.p[1],0)} Z${ze(i.p[2],0)}  ${Math.round(X.tacho)} mm/s`:`X ${ze(i.p[0]).padStart(7)}   ${Le.toUpperCase()}  ${Qn} %
Y ${ze(i.p[1]).padStart(7)}   ${String(Math.round(X.tacho)).padStart(4)} mm/s
Z ${ze(i.p[2]).padStart(7)}   ${ze(X.zeit&&X.lauf?X.zeit-X.t0:X.fertig?.t||0)} s`),ce==="pos"&&(we("[data-a]").forEach((n,s)=>iu(n,ze(X.q[s])+"\xB0")),we("[data-ab]").forEach((n,s)=>n.style.left=(X.q[s]-Oe[s][0])/(Oe[s][1]-Oe[s][0])*100+"%"),we("[data-x]").forEach((n,s)=>iu(n,s<3?ze(i.p[s])+" mm":ze(t[s-3])+"\xB0"))),ce==="ea"&&(we("[data-o]").forEach(n=>n.classList.toggle("an",!!X.out[+n.dataset.o])),we("[data-e]").forEach(n=>n.classList.toggle("an",!!X.in(+n.dataset.e)))),ce==="dia"&&Vv();let e=X.lauf||X.weiter?X.pc:-1;ws==="prog"&&we(".b-z").forEach((n,s)=>{let r=s===e;if(r&&!n.classList.contains("akt")){let a=kt("c-bl");(n.offsetTop<a.scrollTop||n.offsetTop+44>a.scrollTop+a.clientHeight)&&(a.scrollTop=n.offsetTop-a.clientHeight/2)}n.classList.toggle("akt",r)})},Vv=()=>{let i=kt("b-ku");if(!i)return;let t=Math.min(2,devicePixelRatio||1),e=i.clientWidth,n=i.clientHeight,s=i.getContext("2d");(i.width!==Math.round(e*t)||i.height!==Math.round(n*t))&&(i.width=Math.round(e*t),i.height=Math.round(n*t)),s.setTransform(t,0,0,t,0,0),s.fillStyle="#17101f",s.fillRect(0,0,e,n);let r=o=>n/2-o/200*(n/2-6);s.font="12px ui-monospace,Menlo,monospace";for(let o of[-180,-90,0,90,180])s.strokeStyle=o?"#ffffff1c":"#ffffff50",s.lineWidth=1,s.beginPath(),s.moveTo(40,r(o)),s.lineTo(e,r(o)),s.stroke(),(o%180===0||!o)&&(s.fillStyle="#ffffffaa",s.fillText(o+"\xB0",4,_n(r(o)+4,11,n-2)));let a=Math.max(250,...Mr.map(o=>o[6]));for(let o=0;o<7;o++)s.strokeStyle=fu[o],s.lineWidth=o===6?2.5:1.6,s.beginPath(),Mr.forEach((c,l)=>s[l?"lineTo":"moveTo"](e-(Mr.length-1-l)*(e-40)/299,o<6?r(c[o]):n-6-c[6]/a*(n-14))),s.stroke();s.fillStyle=fu[6],s.textAlign="right",s.fillText(Math.round(a)+" mm/s",e-6,13),s.textAlign="left"},Wv=[["zelle",N("Zelle","\u062E\u0627\u0646\u06D5","Cell")],["greifer",N("Greifer","Greifer","Gripper")],["maschine",N("Maschine","\u0626\u0627\u0645\u06CE\u0631","Machine")],["palette",N("Palette","\u067E\u0627\u0644\u06CE\u062A","Pallet")],["oben",N("Oben","\u0644\u06D5 \u0633\u06D5\u0631\u06D5\u0648\u06D5","Top")]],up=()=>{kt("c-an").innerHTML=`<select id="b-si" aria-label="${Rt(N("Ansicht","\u0628\u06CC\u0646\u06CC\u0646","View"))}">${Wv.map(([i,t])=>`<option value="${i}"${i===Ua?" selected":""}>${Rt(t)}</option>`).join("")}</select><button data-bz="spur" aria-pressed="${bs.spur}">${Rt(N("Bahn","\u0695\u06CE\u0695\u06D5\u0648","Path"))}</button><button data-bz="namen" aria-pressed="${bs.namen}">${Rt(N("Namen","ناوەکان","Names"))}</button>`,kt("b-si").onchange=i=>Ke?.ansicht(Ua=i.target.value),we("[data-bz]").forEach(i=>i.onclick=()=>{bs[i.dataset.bz]=!bs[i.dataset.bz],bs.punkte=bs.spur,Ke?.zeige(bs),up()}),kt("c-vw").innerHTML=`<button data-zo="-" aria-label="\u2212">\u2212</button><button data-zo="0" aria-label="${Rt(N("Ansicht zur\xFCck","\u06AF\u06D5\u0695\u0627\u0646\u062F\u0646\u06D5\u0648\u06D5\u06CC \u0628\u06CC\u0646\u06CC\u0646","Reset view"))}">${pu("voll")}</button><button data-zo="+" aria-label="+">+</button>`,we("[data-zo]").forEach(i=>i.onclick=()=>{let t=i.dataset.zo;t==="0"?Ke?.ansicht(Ua):Ke?.zoom(t==="+"?1.25:.8)})},_u=()=>{xi.dataset.b=As,xi.dataset.mo="b",kt("c-reiter").innerHTML=[["sim",N("Roboter","\u0695\u06C6\u0628\u06C6\u062A","Robot")],["prog",N("Programm","\u0628\u06D5\u0631\u0646\u0627\u0645\u06D5","Program")]].map(([i,t])=>`<button data-re="${i}" aria-pressed="${As===i}">${Rt(t)}</button>`).join(""),we("[data-re]").forEach(i=>i.onclick=()=>{As=i.dataset.re,_u()})},Ee=()=>{lu=null,Ar(),Va(),_u(),Oa(),Ga(),up(),du(),gu(),Ha(),za.setAttribute("aria-label",Te(N("Roboterzelle in 3D","\u062E\u0627\u0646\u06D5\u06CC \u0695\u06C6\u0628\u06C6\u062A \u0628\u06D5 \u20663D\u2069","Robot cell in 3D")))};za.addEventListener("wheel",i=>{!Sr()&&!i.ctrlKey||(i.preventDefault(),Ke?.zoom(Math.exp(-i.deltaY*.0015)))},{passive:!1});{let i=new Map,t=0;za.addEventListener("pointerdown",e=>{i.set(e.pointerId,[e.clientX,e.clientY]),t=0}),za.addEventListener("pointermove",e=>{if(i.has(e.pointerId)&&(i.set(e.pointerId,[e.clientX,e.clientY]),i.size===2)){let[n,s]=[...i.values()],r=Math.hypot(n[0]-s[0],n[1]-s[1]);t&&Ke?.zoom(r/t),t=r}});for(let e of["pointerup","pointercancel"])addEventListener(e,n=>i.delete(n.pointerId))}var ip=(i={})=>{ou.add(Ce),au("ok",[...ou]),X.erg=["ok",i.t?N(`Gel\xF6st! Taktzeit ${ze(i.t)} s, ${Ct.length} Zeilen, ${Le.toUpperCase()}.`,`\u0686\u0627\u0631\u06D5\u0633\u06D5\u0631 \u06A9\u0631\u0627! \u06A9\u0627\u062A \u2066${ze(i.t)} s\u2069\u060C \u2066${Ct.length}\u2069 \u062F\u06CE\u0695\u060C \u2066${Le.toUpperCase()}\u2069.`,`Solved! Cycle time ${ze(i.t)} s, ${Ct.length} lines, ${Le.toUpperCase()}.`):N("Gel\xF6st! Alle drei Spitzen genau getroffen.","\u0686\u0627\u0631\u06D5\u0633\u06D5\u0631 \u06A9\u0631\u0627! \u0647\u06D5\u0631 \u0633\u06CE \u0633\u06D5\u0631\u06D5\u06A9\u06D5 \u0628\u06D5 \u0648\u0631\u062F\u06CC.","Solved! All three tips hit exactly.")],i.t&&Le==="aut"&&!(Na[Ce]<=i.t)&&(Na[Ce]=i.t,au("zeit",Na)),ce="auf",Ee()},sp=0,dp=!0,su="",fp=i=>{requestAnimationFrame(fp);let t=_n((i-sp)/1e3||0,0,.1);if(sp=i,!dp)return;for(let n=t;n>1e-6;n-=1/60){let s=Math.min(.016666666666666666,n);yr&&lp(X.jog(Ss,yr.i,yr.s,s,Qn/100)),X.takt(s,X.lauf||X.seg.length?Qn/100:1)}X.fertig&&!X.fertig.g&&(X.fertig.g=1,ti?me(N("Fertig: drei Teile bearbeitet. Jetzt Sie! Tippen Sie auf \u201ETeil vom Band holen\u201C.","\u062A\u06D5\u0648\u0627\u0648: \u0633\u06CE \u067E\u0627\u0631\u0686\u06D5. \u0626\u06CE\u0633\u062A\u0627 \u062A\u06C6! \u067E\u06D5\u0646\u062C\u06D5 \u0644\u06D5 \xAB\u067E\u0627\u0631\u0686\u06D5 \u0644\u06D5 \u0642\u0627\u06CC\u0634\u06D5\u06A9\u06D5 \u0628\u0647\u06CE\u0646\u06D5\xBB \u0628\u062F\u06D5.","Done: three parts machined. Now you! Tap \u201CGet part from conveyor\u201D."),9):Ce>1&&(Za(X)?Ji?(X.erg=["ok",N(`So geht es: ${ze(X.fertig.t)} s. Jetzt selbst mit \u201ENeu\u201C versuchen.`,`\u0628\u06D5\u0645 \u0634\u06CE\u0648\u06D5\u06CC\u06D5 \u062F\u06D5\u06A9\u0631\u06CE\u062A: \u2066${ze(X.fertig.t)} s\u2069. \u0626\u06CE\u0633\u062A\u0627 \u0628\u06D5 \xAB\u0646\u0648\u06CE\xBB \u062E\u06C6\u062A \u0647\u06D5\u0648\u06B5 \u0628\u062F\u06D5.`,`This is how it works: ${ze(X.fertig.t)} s. Now try it yourself with \u201CNew\u201D.`)],ce="auf",Ee()):ip(X.fertig):(X.erg=["no",N("Programm ist durchgelaufen, aber das Ziel ist noch nicht erreicht.","\u0628\u06D5\u0631\u0646\u0627\u0645\u06D5\u06A9\u06D5 \u062A\u06D5\u0648\u0627\u0648 \u0628\u0648\u0648\u060C \u0628\u06D5\u06B5\u0627\u0645 \u0626\u0627\u0645\u0627\u0646\u062C\u06D5\u06A9\u06D5 \u0647\u06CE\u0634\u062A\u0627 \u0646\u06D5\u06AF\u06D5\u06CC\u0634\u062A\u0648\u0648\u06D5.","The program ran through, but the goal has not been reached yet.")],ce="auf",Ee()))),Ce===1&&!X.erg&&Za(X)&&ip();let e=[!!X.lauf,X.offen,X.not,X.weiter,X.mel.length].join();if(e!==su){let n=X.offen&&!su.split(",")[1].includes("true");su=e,n&&X.mel[0]&&!X.mel[0].ok&&(ce="mel"),Ar(),Va(),Ga();let s=kt("b-al");if(s.hidden=!X.offen,X.offen){let r=X.mel.find(a=>!a.ok);s.textContent=rp(r),s.dir=Er()===1?"rtl":"ltr"}}(jf+=t)>.05&&(jf=0,Mr.push([...X.q,X.tacho]),Mr.length>300&&Mr.shift(),hp(),Hv()),Ke?.bild(X,t)};{let i=uc("p0");try{i&&([Ct,oe]=mu(i))}catch{}}Pi();Ke?.zeige(bs);addEventListener("sprache",()=>{Ee(),kt("b-start").hidden||wr(1)});Ee();wr(1);new ResizeObserver(Ha).observe(kt("c-bild"));Ha();new IntersectionObserver(i=>dp=i.at(-1).isIntersecting).observe(xi);requestAnimationFrame(fp);window.rTest={S:X,B:Ke,zeig:bs,neu:Bv,tab(k){ce=k;As="sim";Ee()},prog(){ws="prog";As="prog";Ee()},hand(w){X.stopp();X.seg=[];X.weiter=!1;X.mel.forEach(n=>n.ok=!0);if(!w){Bv()}Le="t1";Qn=75;Ss="w";Da=0;ce="pos";As="sim";Ee()},setz(a,b){ti=!1;Ce=0;Ct=a;oe=b;Me=-1;Rr();Pi();Ee()},tippe:cp,anfang:wr,stand:()=>oc(Ct),fk:ne,get pg(){return Ct},get pt(){return oe},get mode(){return Le},code:uu,waehle:Rs,muster:dc,setSpra(i){lc=i},check:Za};})();

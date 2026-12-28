// Сургуулийн бодит эргэн тойрон (48.850255, 106.448452): хиймэл дагуулын зурагтай тулган байрлуулсан.
// A: ойрын зургийн цэг, B: холын зургийн цэг. Хоёулаа загварын метр рүү хөрвөнө.
window.buildEnv=function({T,B,LF,TW,FR,GR:GS,CB,C,S,X,Z,seg,solid,rnd,pick,add,outG,mat,cv,tex,mobile,lite,WHITE,MET,DARK,speck}){
const K=.196,ux=.9906,uz=.137,x0=(209.5-510)*S,z0=(702-420)*S;
const A=(u,v)=>[x0+((u-385)*ux-(v-522)*uz)*K,z0+((u-385)*uz+(v-522)*ux)*K];
const P=(u,v)=>A(520+(u-520)*1.98,496+(v-496)*1.98), KB=K*1.98;

/* Барилгууд: [зургийн төрөл, төв u, төв v, өргөн, гүн, өндөр, хэлбэр, хана, дээвэр, эргэлт°, давхрын тоо] */
const OR='#d9702c',RED='#a83a30',DB='#39485c',GR='#8b8f90',LG='#c3c6c6',TL='#3b8f8c',BL='#3f73ad',CR='#d3c6ac',WH='#e9e6de',BR='#5a3a30',PK='#d99a8c';
const bl=[
 ['A',420,182,175,92,7,'flat',WH,GR,0,2],['A',900,480,165,78,12.5,'gable','#eceae4',LG,0,4],['A',188,428,78,88,4,'hip','#d9d4c8',LG,0,1],['A',172,530,92,74,5,'flat','#4a5866','#4c5663',0,1],
 ['B',228,590,100,42,9.5,'flat',WH,GR,-3,3],['B',364,264,36,24,3.4,'gable',CR,OR,8,1],['B',311,310,26,72,3.6,'gable',CR,OR,22,1],['B',381,168,38,62,4.2,'gable',LG,GR,20,1],['B',370,362,12,20,3,'gable',CR,OR,0,1],['B',342,396,36,15,2.8,'flat',WH,LG,18,1],
 ['A',568,97,38,60,4,'hip',CR,OR,4,1],['A',688,130,34,112,3.2,'gable',CR,RED,3,1],['A',720,228,80,66,4.4,'gable',WH,'#6d7c8c',3,1],['A',843,177,68,70,5.4,'hip',CR,DB,2,1],
 ['B',885,392,80,46,7,'hip','#e8c9a0',OR,2,2],['B',860,446,72,38,7,'hip','#e8c9a0','#cf8a3c',2,2],['B',943,634,48,38,6,'hip',WH,PK,6,2],
 ['B',777,113,112,66,4,'flat','#b9b2a4','#8f887c',0,1],['B',927,217,30,58,4,'flat',LG,LG,12,1],['B',820,282,28,38,4,'gable',CR,'#3a3634',0,1],['B',900,262,28,20,3,'flat',CR,CR,0,1],['B',1015,180,42,58,5,'gable',CR,BR,4,1],['B',1010,75,58,36,5,'gable',CR,RED,0,1],['B',960,175,22,18,3,'gable',CR,OR,0,1],['B',622,222,28,16,3,'gable',CR,OR,0,1],['B',682,333,34,34,5,'hip',CR,DB,0,1],
 ['B',105,345,64,26,4,'flat',LG,GR,8,1],['B',120,268,48,26,4,'gable',WH,GR,10,1],['B',95,300,34,24,3.4,'gable',CR,BR,8,1],
 ...[[481,667,21,20,RED],[398,757,28,28,DB],[428,757,22,28,'#3a3634'],[536,757,38,18,OR],[487,846,48,24,CR],[425,892,48,26,BL],[500,900,52,22,CR],[625,848,48,26,BL],[601,897,13,24,OR],[315,697,26,22,DB],[264,711,24,22,RED],[203,715,26,22,RED],[205,804,42,24,'#3a3634'],[208,850,26,22,TL],[302,796,42,14,CR],[245,880,24,32,OR],[216,925,30,24,RED],[295,922,52,22,TL],[155,925,18,22,RED],[92,835,24,24,BL],[724,638,38,18,TL],[763,615,26,22,GR],[808,640,28,18,GR],[874,643,28,18,LG],[899,703,34,18,CR],[652,747,26,22,OR],[801,791,28,20,RED],[850,782,24,20,TL],[957,780,26,26,BL],[1022,760,22,20,RED],[920,815,18,26,OR],[718,873,76,14,RED],[722,905,22,42,BL],[858,965,26,26,RED],[967,947,34,26,TL],[489,962,48,22,CR]].map(([u,v,w,d,r])=>['B',u,v,w,d,3,'gable',pick([CR,WH,'#b98f63','#cdb48c']),r,0,1])];
const gers=[[506,678],[188,748],[240,712],[245,833],[940,833],[705,801],[729,745],[398,870],[620,975],[640,972]];
const nearSchool=(x,z)=>Math.abs(x)<95&&z>-85&&z<100;
// Хайрцаг: төв, эргэлтээр
const rb=(cx,cz,r)=>{const c=Math.cos(r),s=Math.sin(r),w=(x,z)=>[cx+x*c-z*s,cz+x*s+z*c];return{w,b:(x,z,y0,y1,hx,hz,col)=>{const p=w(x,z);B.obox([p[0],(y0+y1)/2,p[1]],[hx*c,0,hx*s],[0,(y1-y0)/2,0],[-hz*s,0,hz*c],col)}}};
const tint=(c,k)=>c.map(v=>v*k);
function house(cx,cz,w,d,h,kind,wc,rc,rot,fl){const q=rb(cx,cz,rot*Math.PI/180),W=C(wc),R=C(rc),y=-.1;q.b(0,0,y,h,w/2,d/2,W);
 const V=(x,yy,z)=>{const p=q.w(x,z);return[p[0],yy,p[1]]},o=.35,a=w/2+o,b=d/2+o;
 if(kind=='flat'){q.b(0,0,h,h+.35,w/2+.15,d/2+.15,R)}
 else{const long=w>=d,rh=Math.min(a,b)*(kind=='hip'?.5:.55),e=h-.02;q.b(0,0,h-.1,h,a,b,tint(R,.7));const k=kind=='hip'?Math.min(a,b):0;
  const r1=long?V(-a+k,h+rh,0):V(0,h+rh,-b+k),r2=long?V(a-k,h+rh,0):V(0,h+rh,b-k),n1=V(-a,e,-b),n2=V(a,e,-b),s1=V(-a,e,b),s2=V(a,e,b);
  if(long){B.quad(s1,s2,r2,r1,R);B.quad(n2,n1,r1,r2,tint(R,.85));const g=k?R:W;B.quad(n1,s1,r1,r1,tint(g,.92));B.quad(s2,n2,r2,r2,tint(g,.92))}
  else{B.quad(n1,s1,r2,r1,tint(R,.9));B.quad(s2,n2,r1,r2,tint(R,.95));const g=k?R:W;B.quad(s1,s2,r2,r2,g);B.quad(n2,n1,r1,r1,tint(g,.9))}}
 // Цонх, хаалга
 const gl=C('#33505f'),fr=C('#e9ece9'),fh=h/fl;for(let f=0;f<fl;f++)for(const [len,off,ax] of[[w,d/2,'z'],[w,-d/2,'z'],[d,w/2,'x'],[d,-w/2,'x']]){const n=Math.max(1,Math.floor(len/(fl>1?2.8:3.4)));if(ax=='x'&&fl>1&&d<17)continue;for(let i=0;i<n;i++){const t=-len/2+len*(i+.5)/n,yy=f*fh+fh*.34,H=fh*.44,hw=fl>1?.7:.55;if(ax=='z'){q.b(t,off,yy-.06,yy+H+.06,hw+.06,.03,fr);q.b(t,off,yy,yy+H,hw,.05,gl)}else{q.b(off,t,yy-.06,yy+H+.06,.03,hw+.06,fr);q.b(off,t,yy,yy+H,.05,hw,gl)}}}
 if(fl>2)for(let i=0;i<Math.max(2,Math.round(w/14));i++){const n=Math.max(2,Math.round(w/14)),t=-w/2+w*(i+.5)/n;q.b(t,d/2+.6,0,2.3,1,.6,tint(W,.8));q.b(t,d/2+1.21,0,2.1,.55,.02,C('#5a3b28'))}
 if(nearSchool(cx,cz)){const n=Math.max(1,Math.ceil(Math.max(w,d)/Math.min(w,d))),long=w>=d,r=Math.min(w,d)/2;const m=Math.max(w,d)/2-r,p=long?q.w(-m,0):q.w(0,-m),e=long?q.w(m,0):q.w(0,m);seg(p[0],p[1],e[0],e[1],r,-1,h);if(!rot)solid(cx-w/2,cz-d/2,cx+w/2,cz+d/2,-1,h)}}
const placed=[];for(const [v,u,w,sw,sd,h,k,wc,rc,rot,fl] of bl){const p=v=='A'?A(u,w):P(u,w),s=v=='A'?K:KB;placed.push([p[0],p[1],sw*s,sd*s]);house(p[0],p[1],sw*s,sd*s,h,k,wc,rc,rot,fl);
 // Хажуугийн 4 давхар цагаан байр: сургууль руу харсан талдаа шатны хонгилын том цонхтой (шөнө тэнд сүнс үзэгдэнэ, ghost.js)
 if(fl==4){const x=p[0]-sw*s/2,z=p[1],fh=h/4,L=window.GHW=[];for(let f=0;f<4;f++){const y=f*fh+fh*.26,Y=y+1.95;B.box(x-.05,y-.08,z-1.2,x+.05,Y+.08,z+1.2,C('#e9ece9'));B.box(x-.07,y,z-1.1,x+.05,Y,z+1.1,C('#33505f'));L.push([x-.1,(y+Y)/2,z])}}}
for(const [u,v] of gers){const [x,z]=P(u,v),w=C('#efece2');B.cyl(x,0,1.5,z,2.9,2.8,16,w);B.cyl(x,1.5,2.5,z,2.95,.5,16,C('#f7f5ee'));B.cyl(x,1.3,1.42,z,2.88,2.86,16,C('#b8463a'));B.cyl(x,2.4,3.5,z,.07,.07,6,DARK);B.box(x-.45,0,z+2.75,x+.45,1.45,z+2.95,C('#c65a26'));placed.push([x,z,6,6])}

/* Хашаанууд */
const PL=['#7d5a3c','#8a6848','#6d4d34','#94765a','#7a6250'].map(C),run=(pts,f)=>{for(let i=1;i<pts.length;i++)f(pts[i-1],pts[i])};
const boards=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/3)),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;for(let i=0;i<n;i++){const m=L*(i+.5)/n,h=1.65+rnd()*.25;B.obox([a[0]+dx*m,h/2,a[1]+dz*m],[dx*L/n/2,0,dz*L/n/2],[0,h/2,0],[-dz*.03,0,dx*.03],pick(PL))}if(nearSchool(a[0],a[1])||nearSchool(b[0],b[1]))seg(a[0],a[1],b[0],b[1],.1,-1,3)};
const yards=[[[381,665],[568,652],[570,745],[568,992]],[[381,665],[378,992]],[[381,745],[568,745]],[[381,815],[568,815]],[[381,910],[568,910]],[[487,665],[487,992]],
 [[133,712],[330,682],[335,992]],[[133,712],[143,992]],[[133,790],[330,788]],[[138,910],[335,905]],[[228,697],[232,992]],[[72,790],[112,792],[118,992]],
 [[632,610],[905,600]],[[632,610],[636,740],[655,800],[690,935],[790,900]],[[636,738],[1040,735]],[[655,800],[770,790]],[[765,735],[790,900]],[[905,600],[915,690],[985,735]],[[985,595],[988,735]],[[840,770],[850,900]],[[945,735],[945,890]],[[790,900],[1040,885]],
 [[410,80],[300,290],[255,385],[385,415]],[[385,250],[380,540]],[[295,395],[290,540],[190,555]],[[455,187],[660,157],[640,45]],[[590,195],[715,180],[728,272]],[[595,280],[725,265]],[[760,268],[775,335],[880,318]],[[455,187],[465,60]],[[590,195],[595,330]]];
for(const y of yards)run(y.map(p=>P(...p)),boards);
const mint=C('#8fc9b2'),post=C('#d9cdb2');const picket=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,bx=(m,y0,y1,hl,t,c)=>B.obox([a[0]+dx*m,(y0+y1)/2,a[1]+dz*m],[dx*hl,0,dz*hl],[0,(y1-y0)/2,0],[-dz*t,0,dx*t],c);
 for(let m=.1;m<L;m+=.24)bx(m,.1,1.35,.03,.012,mint);for(const h of[.35,1.05])bx(L/2,h,h+.05,L/2,.03,mint);const n=Math.max(1,Math.round(L/3));for(let i=0;i<=n;i++)bx(L*i/n,0,1.5,.06,.06,post);seg(a[0],a[1],b[0],b[1],.08,-1,4)};
const gx=A(540,652),SW=A(350,690),SE=A(705,620),d1=[gx[0]-3.5,SW[1]+(SE[1]-SW[1])*(gx[0]-3.5-SW[0])/(SE[0]-SW[0])],d2=[gx[0]+3.5,SW[1]+(SE[1]-SW[1])*(gx[0]+3.5-SW[0])/(SE[0]-SW[0])];
run([d2,SE,A(692,345),A(655,240),P(530,325),P(528,208),P(415,212),A(318,250),SW,d1],picket);
for(const p of[d1,d2]){B.box(p[0]-.25,0,p[1]-.25,p[0]+.25,2.4,p[1]+.25,C('#d8a51e'));B.box(p[0]-.32,2.4,p[1]-.32,p[0]+.32,2.5,p[1]+.32,WHITE)}

// Түгжээтэй төмөр хаалга
{const g=C('#2f6d7d'),L=Math.hypot(d2[0]-d1[0],d2[1]-d1[1]),dx=(d2[0]-d1[0])/L,dz=(d2[1]-d1[1])/L,at=(m,y)=>[d1[0]+dx*m,y,d1[1]+dz*m];for(const [a,b] of[[.3,L/2-.03],[L/2+.03,L-.3]]){for(const y of[.18,1.0,1.95])B.bar(at(a,y),at(b,y),.05,.05,g);for(const m of[a,b])B.bar(at(m,.1),at(m,2.05),.06,.06,g);const n=Math.round((b-a)/.13);for(let i=1;i<n;i++){const m=a+(b-a)*i/n;B.bar(at(m,.18),at(m,2.12),.018,.018,g)}}B.obox(at(L/2,1.05),[dx*.09,0,dz*.09],[0,.07,0],[-dz*.05,0,dx*.05],C('#c9a03a'));seg(d1[0],d1[1],d2[0],d2[1],.12,-1,4)}
const fence=[d2,SE,A(692,345),A(655,240),P(530,325),P(528,208),P(415,212),A(318,250),SW,d1];

/* Мод, бут, цэцэрлэг */
const ico=new T.IcosahedronGeometry(1,1).attributes.position.array;
const blob=(x,y,z,rx,ry,c)=>{const o=rnd()*6;for(let i=0;i<ico.length;i+=9){const Q=[0,3,6].map(k=>{const a=ico[i+k],b=ico[i+k+1],d=ico[i+k+2],n=.86+.24*Math.abs(Math.sin(a*7+b*11+d*5+o));return[x+(a*Math.cos(o)-d*Math.sin(o))*rx*n,y+b*ry*n,z+(a*Math.sin(o)+d*Math.cos(o))*rx*n]});B.quad(Q[0],Q[1],Q[2],Q[2],tint(c,.72+.35*(ico[i+1]+1)/2))}};
const LEAF=['#7fae55','#90b356','#6d9f50','#9fb35a'].map(C),HED=['#55803f','#638f45','#4a7238'].map(C),BK=C('#5f5044');
// Навчны бөөгнөрөл: гадагш харсан нормалтай тунгалаг хавтгайнууд
const puff=(cx,cy,cz,rx,ry,n,sz,c,BN)=>{if(!BN)puff(cx,cy,cz,rx*.8,ry*.8,Math.max(2,Math.round(n*.3)),sz*1.5,C('#a59c94'),TW);BN??=LF;for(let i=0;i<n;i++){const a=rnd()*6.283,u=rnd()*2-1,k=Math.sqrt(1-u*u),r=.55+.45*Math.sqrt(rnd()),N=[Math.cos(a)*k,u,Math.sin(a)*k],p=[cx+N[0]*rx*r,cy+u*ry*r,cz+N[2]*rx*r],b=rnd()*6.283,e=(rnd()-.5)*1.7,s=sz*(.75+rnd()*.5);const U=[Math.cos(b)*s,0,Math.sin(b)*s],V=[-Math.sin(b)*Math.sin(e)*s,Math.cos(e)*s,Math.cos(b)*Math.sin(e)*s],l=(.52+.34*(u+1)/2+.22*r)*(.88+rnd()*.24);BN.card(p,U,V,tint(c,l),[N[0]*.8,N[1]*.7+.45,N[2]*.8].map((v,_,q)=>v/Math.hypot(...q)))}};
const tree=(x,z,h)=>{const ln=(rnd()-.5)*.25,nr=nearSchool(x,z),d=(nr?1:.55)*(lite?.6:1);let px=x,pz=z;for(let i=0;i<3;i++){const y0=h*.2*i,y1=h*.2*(i+1),nx=px+ln*.3+(rnd()-.5)*.1,nz=pz+(rnd()-.5)*.1;const r=.028*h*(1-i*.24);B.bar([px,y0-.05,pz],[nx,y1,nz],r*1.3,r*1.3,tint(BK,.85+rnd()*.3));px=nx;pz=nz}const c=pick(LEAF),L=5;for(let i=0;i<L;i++){const a=i/L*6.283+rnd(),R=h*(.13+rnd()*.07),q=[px+Math.cos(a)*R,h*(.52+rnd()*.16),pz+Math.sin(a)*R];B.bar([px,h*.42,pz],q,.012*h,.012*h,BK);puff(...q,h*.19,h*.17,Math.round(17*d),h*.085,c)}puff(px,h*.84,pz,h*.17,h*.17,Math.round(22*d),h*.085,c);if(nr)solid(x-.15,z-.15,x+.15,z+.15,0,3)};
const spruce=(x,z,h)=>{B.cyl(x,0,h*.25,z,.09,.07,6,BK);const n=lite?60:130;for(let i=0;i<n;i++){const t=i/n,a=i*2.4,r=h*.27*(1-t)*(.6+.4*rnd())+.04,y=h*(.08+t*.88),s=h*.085*(1.3-t*.75),q=Math.cos(a),e=Math.sin(a);FR.card([x+q*r,y,z+e*r],[-e*s,0,q*s],[q*s*.85,s*.32,e*s*.85],tint(C('#4d6b62'),.7+.5*rnd()),[q*.7,.7,e*.7])}solid(x-.2,z-.2,x+.2,z+.2,0,3)};
const hedge=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;B.obox([(a[0]+b[0])/2,.36,(a[1]+b[1])/2],[dx*L/2,0,dz*L/2],[0,.36,0],[-dz*.3,0,dx*.3],C('#24381d'));for(let m=0;m<L;m+=lite?.6:.34)puff(a[0]+dx*m,.45,a[1]+dz*m,.42,.46,6,.21,pick(HED));seg(a[0],a[1],b[0],b[1],.4,-1,3)};
// Зүлэг
const grass=(n,pts)=>{const q=pts.map(p=>A(...p)),xs=q.map(p=>p[0]),zs=q.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),ins=(x,z)=>{let r=false;for(let i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>z)!=(q[j][1]>z)&&x<(q[j][0]-q[i][0])*(z-q[i][1])/(q[j][1]-q[i][1])+q[i][0])r=!r;return r};const g=['#93a35a','#a3a862','#83974e','#b0a86a'].map(C);for(let i=0;i<n;i++){const x=x0+rnd()*(x1-x0),z=z0+rnd()*(z1-z0);if(!ins(x,z))continue;const a=rnd()*3.14,h=.09+rnd()*.12,w=.16+rnd()*.12;GS.card([x,h-.02,z],[Math.cos(a)*w,0,Math.sin(a)*w],[0,h,0],tint(pick(g),.8+rnd()*.3),[0,1,0])}};
{const k=lite?.12:mobile?.45:1;grass(9000*k,[[350,548],[466,533],[470,656],[355,680]]);grass(3800*k,[[604,594],[698,584],[700,614],[606,632]]);grass(5200*k,[[668,490],[690,360],[704,615],[672,585]]);grass(2500*k,[[322,262],[345,262],[362,500],[340,540]]);grass(2600*k,[[660,250],[688,345],[668,400],[662,300]])}
for(const [u,v,h] of[[676,508,4.2],[684,540,4.8],[678,572,3.6],[690,598,3.2]])spruce(...A(u,v),h);
for(let x=-20.5;x<-2;x+=2.9)tree(x+rnd()*.6,z0+2.5+rnd()*.7,2.7+rnd()*1.5);
for(const [u,v,h] of[[372,570,5.5],[398,578,5],[452,565,5.5],[458,590,5.8],[460,615,5.2],[448,602,4.6],[380,615,4],[614,602,4.6],[626,620,5.4],[640,632,4.6],[680,460,3],[337,385,2.6],[338,415,2.6],[339,450,2.8],[341,485,2.6],[345,520,2.6],[340,545,2.8],[317,262,3],[640,425,2.4],[770,740,5],[735,268,6],[785,265,5],[845,255,6.5],[870,250,6],[885,215,4],[722,380,4],[548,160,3.6],[543,185,3.4],[395,255,3],[440,262,2.6]])tree(...A(u,v),h);
for(const [u,v,h] of[[368,290,6],[372,310,6.5],[369,330,6],[370,350,5],[600,172,6.5],[635,198,6],[632,145,5.5],[840,350,6],[885,345,6],[905,350,6],[925,355,6],[800,455,5.5],[812,480,5],[940,478,6.5],[925,495,4],[838,500,3],[885,490,3],[900,655,6],[745,893,5.5],[185,955,5],[395,870,5],[90,290,6],[486,835,4],[960,470,4]])tree(...P(u,v),h);
{const n=[(d1[0]-SW[0]),(d1[1]-SW[1])],q=(a,b,t,o)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-o];hedge(q(SW,d1,.05,1.1),q(SW,d1,.93,1.1));hedge(q(d2,SE,.06,1.1),q(d2,SE,.95,1.1))}
{const [x,z]=A(420,605);for(let i=0;i<22;i++){const a=i/22*6.283;B.box(x+Math.cos(a)*2-.2,0,z+Math.sin(a)*2-.2,x+Math.cos(a)*2+.2,.35,z+Math.sin(a)*2+.2,C('#b9a894'))}for(let i=0;i<26;i++){const a=rnd()*6.3,r=rnd()*1.7;blob(x+Math.cos(a)*r,.3,z+Math.sin(a)*r,.16,.2,pick(['#c8452f','#e0a93a','#4c7a38','#c86a9a'].map(C)))}solid(x-1.9,z-1.9,x+1.9,z+1.9,0,1)}

// Урд тавцангийн үзүүр дэх олон ишт бут
for(const [x,z,y0,h] of[[1.7,z0+2.1,.6,3.2],[-.7,z0+2.7,0,3.5],[2.9,z0+1.4,.6,2.6]]){const n=lite?7:13;for(let i=0;i<n;i++){const a=i*2.4,o=.35+.65*((i*37%10)/10),hh=h*(.7+.3*((i*53%10)/10)),p=t=>[x+Math.cos(a)*o*h*.36*t*t+Math.cos(a)*.1,y0+hh*t,z+Math.sin(a)*o*h*.3*t*t+Math.sin(a)*.1];for(let k=0;k<4;k++){const w=.05*(1-k*.2);B.bar(p(k/4),p((k+1)/4),w,w,tint(C('#9a8a78'),.8+(i%4)*.1))}const e=p(.82);puff(e[0],e[1],e[2],.42,.42,lite?3:6,.24,pick(LEAF))}solid(x-.3,z-.3,x+.3,z+.3,0,3)}

/* Хашааны тоног: саравч, шон, сандал, гэрэл */
for(const [u,v,wd] of[[362,602],[362,645],[640,612],[0,0,1]]){const [px,pz]=wd?[-5.9,37.8]:A(u,v),R=C(wd?'#a9743f':'#6b2a22'),R2=C(wd?'#865628':'#54201b');if(wd){/* модон ширээ */B.box(px-.36,.7,pz-1.5,px+.36,.76,pz+1.5,C('#c08a4e'));for(const e of[-1.1,1.1]){B.box(px-.28,.1,pz+e-.05,px+.28,.7,pz+e+.05,R2);B.box(px-.34,0,pz+e-.07,px+.34,.1,pz+e+.07,R2)}solid(px-.36,pz-1.5,px+.36,pz+1.5,0,.9)}for(const a of[-1.2,1.2]){for(const b of[-2.3,0,2.3]){B.box(px+a-.08,0,pz+b-.08,px+a+.08,2.35,pz+b+.08,R);solid(px+a-.08,pz+b-.08,px+a+.08,pz+b+.08,0,2.3)}B.box(px+a-.03,2.3,pz-2.5,px+a+.03,2.37,pz+2.5,R2);B.box(px+a-.03,1.95,pz-2.5,px+a+.03,2.01,pz+2.5,R2);for(let i=0;i<16;i++){const z=pz-2.4+i*.3;B.bar([px+a,1.98,z],[px+a,2.33,z+.3],.025,.025,R);B.bar([px+a,2.33,z],[px+a,1.98,z+.3],.025,.025,R)}B.box(px+a*.8-.2,.4,pz-1.9,px+a*.8+.2,.46,pz+1.9,C('#a5702f'));solid(px+a*.8-.2,pz-1.9,px+a*.8+.2,pz+1.9,0,.9)}const h=t=>2.4+.42*Math.sin(Math.PI*t);for(let i=0;i<8;i++){const t=i/8,k=(i+1)/8,p=[px-1.45+2.9*t,h(t)],q=[px-1.45+2.9*k,h(k)];B.quad([p[0],p[1],pz+2.6],[q[0],q[1],pz+2.6],[q[0],q[1],pz-2.6],[p[0],p[1],pz-2.6],C(wd?'#94602f':'#7a3a30'));B.quad([q[0],q[1]-.04,pz+2.6],[p[0],p[1]-.04,pz+2.6],[p[0],p[1]-.04,pz-2.6],[q[0],q[1]-.04,pz-2.6],R2);for(const e of[-2.6,2.6])B.bar([p[0],p[1],pz+e],[q[0],q[1],pz+e],.06,.09,R)}}
// Гадаа гар угаах чулуун угаалтуур: 2 талтай, тал бүр 3 цорготой
{const wx=30.8,wz=25.3,G=['#8d9194','#7f8487','#999da0','#868b8e'].map(C),DK=C('#6a6f72'),CR=C('#d5dadd'),TP=C('#a5a9ab'),L=1.35;B.box(wx-1.5,-.02,wz-L-.7,wx+1.5,.035,wz+L+.7,C('#9b9d9c'));
 // Чулуун өрлөг суурь
 for(let r=0;r<3;r++)for(const s of[-1,1]){const n=6,o=r%2?.5:0;for(let i=0;i<n+(r%2);i++){const a=Math.max(-L,-L+(i-o)*2*L/n),b=Math.min(L,-L+(i+1-o)*2*L/n);if(b-a<.05)continue;B.box(wx+(s<0?-.55:0),.035+r*.2,wz+a+.006,wx+(s<0?0:.55),.225+r*.2,wz+b-.006,G[(i*3+r*2+(s>0?1:0))%4])}}B.box(wx-.535,.035,wz-L+.01,wx+.535,.63,wz+L-.01,DK);
 // Голын хана
 B.box(wx-.11,.6,wz-L,wx+.11,1.2,wz+L,G[0]);B.box(wx-.16,1.2,wz-L-.05,wx+.16,1.27,wz+L+.05,TP);
 for(const s of[-1,1]){const X2=(a,b,y0,y1,z0,z1,c)=>B.box(wx+Math.min(s*a,s*b),y0,wz+z0,wx+Math.max(s*a,s*b),y1,wz+z1,c);
  X2(.11,.62,.63,.66,-L,L,DK);X2(.54,.64,.62,.84,-L-.03,L+.03,TP);for(const e of[-1,1])X2(.11,.56,.62,.84,e>0?L-.09:-L-.03,e>0?L+.03:-L+.09,TP);for(const z of[-.42,.42])X2(.11,.55,.64,.8,z-.03,z+.03,G[1]);
  for(const z of[-.84,0,.84]){X2(.11,.13,1.0,1.08,z-.04,z+.04,CR);X2(.12,.33,1.025,1.055,z-.016,z+.016,CR);X2(.3,.33,.95,1.055,z-.016,z+.016,CR);X2(.19,.215,1.055,1.1,z-.012,z+.012,CR);X2(.175,.23,1.1,1.118,z-.05,z+.05,C('#2f6fb0'));X2(.29,.33,.658,.664,z-.025,z+.025,C('#2b2f31'))}}
 solid(wx-.64,wz-L-.04,wx+.64,wz+L+.04,0,1.27)}
// Урд талын тоосгон суурьтай урт сандал
{const L=Math.hypot(SE[0]-SW[0],SE[1]-SW[1]),dx=(SE[0]-SW[0])/L,dz=(SE[1]-SW[1])/L,g=(gx[0]-SW[0])/dx,P0=m=>[SW[0]+dx*m+dz*2.6,SW[1]+dz*m-dx*2.6];for(const [a,b] of[[9,g-4.6],[g+4.6,L-9]]){const n=Math.max(1,Math.round((b-a)/3.1));for(let i=0;i<=n;i++){const p=P0(a+(b-a)*i/n);B.box(p[0]-.45,0,p[1]-.28,p[0]+.45,.52,p[1]+.28,C('#8a3f30'));B.box(p[0]-.5,.52,p[1]-.32,p[0]+.5,.58,p[1]+.32,C('#a85a44'));solid(p[0]-.5,p[1]-.32,p[0]+.5,p[1]+.32,0,1);if(i<n){const q=P0(a+(b-a)*(i+1)/n);B.bar([p[0]+.45,.46,p[1]],[q[0]-.45,.46,q[1]],.4,.06,C('#8d6a3f'));seg(p[0],p[1],q[0],q[1],.2,-1,1)}}}}
for(const x of[-.6,1,2.6]){B.cyl(x,0,9,z0+7,.05,.03,8,C('#e8ecee'));solid(x-.08,z0+6.9,x+.08,z0+7.1,0,3)}
for(const [x,z] of[[-14,z0+20],[9.5,z0+24],[24,z0+18]]){B.cyl(x,0,6,z,.09,.06,8,C('#6c7d8c'));B.bar([x,5.9,z],[x+1.3,6.25,z],.07,.07,C('#6c7d8c'));B.box(x+1,6.18,z-.12,x+1.7,6.28,z+.12,C('#dfe6ea'));solid(x-.1,z-.1,x+.1,z+.1,0,3)}
for(const [x,z] of[[-9,z0+9],[-4,z0+9]]){B.box(x-.9,.4,z,x+.9,.45,z+.4,C('#d0a02a'));B.box(x-.9,.6,z+.4,x+.9,.9,z+.44,C('#d0a02a'));for(const s of[-.7,.7])B.box(x+s-.04,0,z,x+s+.04,.9,z+.44,MET);solid(x-.9,z,x+.9,z+.44,0,1)}
{const [x,z]=A(525,378);B.box(x-5.8,0,z-1.7,x+5.8,2.7,z+1.7,C('#c9652c'));B.box(x-5.9,2.7,z-1.8,x+5.9,2.85,z+1.8,C('#8f4a24'));solid(x-5.8,z-1.7,x+5.8,z+1.7,0,3)}

/* Цахилгааны шон, утас */
{const w=[[72,858],[245,800],[385,785],[508,768],[627,790],[718,720],[820,640],[912,690],[1016,660],[1180,628]].map(p=>A(...p));for(const [x,z] of w){B.cyl(x,0,8.2,z,.13,.1,7,C('#6f6154'));B.box(x-.05,7.5,z-.9,x+.05,7.62,z+.9,C('#5b4e43'));if(nearSchool(x,z))solid(x-.13,z-.13,x+.13,z+.13,0,3)}for(let i=1;i<w.length;i++)for(const o of[-.8,0,.8]){const a=w[i-1],b=w[i];let p=[a[0],7.62,a[1]+o];for(let k=1;k<=6;k++){const t=k/6,q=[a[0]+(b[0]-a[0])*t,7.62-3.2*t*(1-t)*.7,a[1]+(b[1]-a[1])*t+o];B.bar(p,q,.025,.025,DARK);p=q}}}
/* Машин */
const car=(p,r,c)=>{const q=rb(p[0],p[1],r*Math.PI/180);LIFE.car(CB,C,c,(x,y,z)=>{const w=q.w(x,z);return[w[0],y,w[1]]});if(nearSchool(...p))solid(p[0]-1.4,p[1]-1.4,p[0]+1.4,p[1]+1.4,0,1.5)};
const smoke=placed.filter((p,i)=>i>16&&i%5==0&&Math.hypot(p[0],p[1])<150).slice(0,9).map(p=>{B.box(p[0]-.18,3,p[1]-.18,p[0]+.18,5.1,p[1]+.18,C('#7d4a3a'));return[p[0],5.2,p[1]]});
const cc=['#e8e8e6','#e8e8e6','#2d3236','#8d9397','#a33a32','#c9ccd0','#34506e'];for(const [u,v,r] of[[738,503,90],[213,618,90],[236,515,90],[722,138,0],...[828,856,884,902,944,964,980,1028].map(u=>[u,597-(u-828)*.16,82])])car(A(u,v),r,pick(cc));

/* Газрын будалт */
const R=190,N=lite?1024:mobile?1536:2048,gt=tex(cv(N,N,g=>{const k=N/(2*R);g.fillStyle='#8a7a66';g.fillRect(0,0,N,N);
 const m=(sc)=>{const o=sc=='A'?A:P,a=o(0,0),b=o(1000,0),c=o(0,1000);g.setTransform((b[0]-a[0])*k/1000,(b[1]-a[1])*k/1000,(c[0]-a[0])*k/1000,(c[1]-a[1])*k/1000,(a[0]+R)*k,(a[1]+R)*k)};
 const poly=(c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill()},line=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
 m('B');for(let i=0;i<900;i++){g.fillStyle=pick(['rgba(110,112,62,.16)','rgba(120,96,70,.2)','rgba(160,145,120,.16)','rgba(96,104,54,.18)']);g.beginPath();g.ellipse(rnd()*1300-130,rnd()*1300-150,8+rnd()*34,6+rnd()*22,rnd()*3,0,7);g.fill()}
 for(const [c,...p] of[['#6c7142',[383,667],[566,655],[566,743],[383,743]],['#7a7250',[636,612],[903,603],[912,690],[980,733],[640,736]],['#74713f',[660,160],[715,180],[728,270],[596,278],[592,196]],['#80704f',[110,170],[285,200],[285,290],[190,430],[80,430]],['#5e4030',[436,748],[484,748],[484,808],[436,808]],['#573a2b',[790,820],[835,815],[842,905],[795,912]],['#5b3f2e',[855,820],[905,815],[915,905],[860,908]],['#573a2b',[955,790],[1015,785],[1020,880],[960,885]],['#6b5a3c',[612,890],[665,885],[688,940],[615,960]],['#6c7142',[233,750],[330,745],[330,787],[233,788]],['#6a6c40',[385,820],[485,820],[485,865],[385,870]],['#705a40',[80,120],[290,170],[300,60],[150,40]]])poly(c,...p);
 const D='#9b8b76';line(D,30,[430,-60],[425,150],[395,260],[400,430],[400,640]);line(D,26,[356,650],[360,1100]);line(D,28,[600,600],[592,800],[588,1100]);line(D,18,[610,650],[665,820],[700,935],[1060,905]);line(D,22,[118,700],[125,1100]);line(D,16,[618,600],[612,410],[700,400],[780,370],[900,300],[960,240],[900,60]);line(D,9,[80,155],[280,190],[285,250],[190,420]);line(D,14,[455,195],[660,165],[720,175]);line(D,20,[1000,360],[985,520]);
 const as='#77746e';line('#93866f',36,[-60,775],[72,722],[200,672],[400,640],[620,600],[900,550],[1300,485]);line(as,20,[-60,775],[72,722],[200,672],[400,640],[620,600],[900,550],[1300,485]);
 m('A');line('rgba(235,232,222,.75)',1,[160,782],[400,745],[620,705],[1040,632]);for(let i=0;i<7;i++)poly('rgba(238,236,228,.85)',[515,706+i*6.2],[533,703+i*6.2],[533,706+i*6.2],[515,709+i*6.2]);
 // Сургуулийн хашаа
 poly('#7f7a55',[320,250],[655,242],[692,345],[704,618],[350,688]);poly('#94866f',[330,245],[520,240],[525,400],[430,440],[425,330],[335,335]);poly('#6d7543',[346,545],[470,530],[474,660],[352,684]);poly('#66703d',[600,592],[700,582],[702,617],[604,634]);
 const cn='#b3ada2',pv=(...p)=>{poly(cn,...p);g.strokeStyle='rgba(110,104,96,.45)';g.lineWidth=.5;g.stroke()};pv([468,548],[640,520],[645,590],[480,612]);pv([478,618],[596,602],[600,634],[480,652]);pv([470,585],[606,570],[604,612],[476,626]);pv([510,600],[575,592],[580,680],[512,690]);pv([560,515],[640,503],[642,545],[565,555]);pv([640,500],[660,498],[668,585],[645,590]);poly('#a58c80',[466,575],[484,573],[484,640],[468,645]);
 g.strokeStyle='rgba(120,112,104,.5)';g.lineWidth=.6;for(let i=1;i<12;i++){line('rgba(110,104,96,.4)',.6,[480+i*14,547-i*2.2],[486+i*13.4,611-i*1.8])}for(let i=1;i<6;i++)line('rgba(110,104,96,.4)',.6,[472,548+i*11],[641,520+i*12]);
 line('#a9a196',6,[362,500],[352,535],[372,560]);poly('#b3ada2',[305,525],[330,522],[350,688],[326,692]);poly('#aaa59b',[130,590],[242,590],[240,690],[200,700],[195,668],[130,665]);poly('#a58a7c',[402,240],[438,236],[442,295],[406,298]);
 g.lineWidth=6;g.strokeStyle='#b8ad98';g.beginPath();g.roundRect?.(316,-90,226,212,60);g.stroke();poly('#b0aa9f',[380,30],[450,26],[452,104],[382,108]);poly('#a39d92',[960,315],[1040,300],[1040,365],[968,372]);poly('#a39d92',[765,615],[1040,565],[1040,585],[768,632]);
 g.setTransform(k,0,0,k,R*k,R*k);for(const [x,z,w,d] of[...placed,[A(410,415)[0],A(410,415)[1],1,1]]){for(let i=4;i>0;i--){g.fillStyle='rgba(35,26,18,.11)';g.fillRect(x-w/2-i*.35-.4,z-d/2-i*.5-.8,w+i*.7,d+i*.8+.4)}}
 g.setTransform(1,0,0,1,0,0);speck(g,N,N,30000,.12)}));
gt.wrapS=gt.wrapT=T.ClampToEdgeWrapping;
const plane=(s,y,o,mt)=>{const g=new T.PlaneGeometry(s,s);g.rotateX(-Math.PI/2);g.translate(0,y,0);add(o,g,mt,false,true)};
plane(2*R,-.02,outG,mat('grd',{map:gt}));{const far=mat('grd',{color:'#877a60'});far.polygonOffset=true;far.polygonOffsetFactor=4;far.polygonOffsetUnits=8;plane(3600,-.35,outG,far)}

/* Холын айлууд: урагш, зүүн тийш сунасан гудамж */
const ro=[OR,RED,BL,TL,CR,GR,BR,DB,OR,RED];
for(let i=0;i<46;i++)for(let j=0;j<20;j++){const x=-520+i*24+(rnd()-.5)*8,z=-560+j*62+(rnd()-.5)*34;if(Math.abs(x)<200&&Math.abs(z)<200)continue;if((x<-150&&z<60)||z<-420||rnd()<.18)continue;if(Math.abs(z+x*.02-70)<14)continue;
 const w=5+rnd()*4,d=4+rnd()*3,h=2.7,q=rb(x,z,rnd()*.2),R1=C(pick(ro));if(rnd()<.14){B.cyl(x,0,1.5,z,2.9,2.8,8,C('#efece2'));B.cyl(x,1.5,2.5,z,2.95,.4,8,C('#f7f5ee'))}else{q.b(0,0,0,h,w/2,d/2,C(pick([CR,WH,'#b98f63'])));const V=(a,y,b)=>{const p=q.w(a,b);return[p[0],y,p[1]]},a=w/2+.3,b=d/2+.3;B.quad(V(-a,h,b),V(a,h,b),V(a,h+1.4,0),V(-a,h+1.4,0),R1);B.quad(V(a,h,-b),V(-a,h,-b),V(-a,h+1.4,0),V(a,h+1.4,0),tint(R1,.8));B.quad(V(a,h,b),V(a,h,-b),V(a,h+1.4,0),V(a,h+1.4,0),C(CR));B.quad(V(-a,h,-b),V(-a,h,b),V(-a,h+1.4,0),V(-a,h+1.4,0),C(CR))}
 q.b(0,14,0,1.7,11.5,.05,pick(PL));if(rnd()<.8)q.b(11.7,0,0,1.7,.05,14,pick(PL));if(rnd()<.12)tree(x+6,z+5,5+rnd()*2)}

/* Уулс: Зүүнхараагийн хөндийн байр зүйн зургаас авсан чиглэл, өнцгөн өндөр (градус) */
const az=[[0,2.1],[12,2.6],[25,3],[38,2.2],[50,1.2],[65,1],[78,1.1],[86,2.2],[92,3.4],[98,2.3],[106,1],[120,1.7],[132,2.6],[145,2],[165,1.3],[180,1.4],[198,1.7],[215,2.4],[230,2.5],[245,1.3],[262,.7],[274,1.2],[283,2.9],[295,2.6],[308,3.5],[320,3.9],[332,3.2],[345,2.7],[360,2.1]];
const el=a=>{a=(a%360+360)%360;for(let i=1;i<az.length;i++)if(a<=az[i][0]){const [p,e]=az[i-1],[q,f]=az[i],t=(a-p)/(q-p),s=t*t*(3-2*t);return e+(f-e)*s}return 2};
const hp=[],hc=[],hi=[],M=360;for(let r=0;r<4;r++)for(let i=0;i<=M;i++){const d=i/M*360,t=(d-90+7.9)*Math.PI/180,q=i%M,rough=Math.sin(q*.21)*.18+Math.sin(q*.53+1)*.08+Math.sin(q*1.31+2)*.025,e=el(d)*(1+rough)*1.35*[0,.34,.75,1][r],D=[640,820,960,1120][r];hp.push(Math.cos(t)*D,r?Math.tan(e*Math.PI/180)*D:-3,Math.sin(t)*D);const c=C(['#877a60','#80794f','#77754f','#6e7058'][r]);hc.push(...tint(c,.95+rough*.25))}
for(let r=0;r<3;r++)for(let i=0;i<M;i++){const a=r*(M+1)+i,b=a+M+1;hi.push(a,a+1,b,b,a+1,b+1)}const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(hp,3));hg.setAttribute('color',new T.Float32BufferAttribute(hc,3));hg.setIndex(hi);hg.computeVertexNormals();add(outG,hg,mat('plain',{vertexColors:true,side:T.DoubleSide}),false,false);
/* Явж болох хүрээ */
for(const [a,b,c,d] of[[-88,-78,88,-78],[88,-78,88,92],[88,92,-88,92],[-88,92,-88,-78]])seg(a,b,c,d,.3,-5,20);
return{A,P,fence,smoke,gate:[(d1[0]+d2[0])/2,d1[1]]};
};

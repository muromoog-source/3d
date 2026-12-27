// Дүрслэл сайжруулах: булангийн сүүдэр (SSAO), гэрлийн туяа (bloom), өнгөний тааруулалт, шалны жинхэнэ ойлт.
window.buildPost=function({T,R,scene,cam,U,lin,H,hdr,mir}){
const tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
const fs=new T.Scene(),fc=new T.OrthographicCamera(-1,1,1,-1,0,1),me=new T.Mesh(tri);me.frustumCulled=false;fs.add(me);
const VS='varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const sm=(f,un,def={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:f,uniforms:un,defines:def,depthTest:false,depthWrite:false});
const v=x=>({value:x}),rt=(o={})=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false,...o});
let main=null;const ao=rt(),ao2=rt(),b1=rt(),b2=rt(),c1=rt(),c2=rt(),px=v(new T.Vector2()),ipm=v(new T.Matrix4()),pm=v(new T.Matrix4()),dep=v(null),col=v(null);
// Гүнээс байрлал сэргээж, эргэн тойрны халхлалтыг тооцно
const mAO=sm(`precision highp float;varying vec2 u;uniform sampler2D d;uniform mat4 ip,pr;uniform vec2 px;uniform float rad;
vec3 P(vec2 q){vec4 p=ip*vec4(q*2.-1.,texture2D(d,q).r*2.-1.,1.);return p.xyz/p.w;}
void main(){vec3 p=P(u);float z=-p.z;if(z>70.){gl_FragColor=vec4(1.,z,0.,1.);return;}
 vec3 r=P(u+vec2(px.x,0.))-p,l=p-P(u-vec2(px.x,0.)),t=P(u+vec2(0.,px.y))-p,b=p-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
 float a=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.2832,s=0.;vec2 k=vec2(pr[0][0],pr[1][1])*.5*rad/z;k=min(k,vec2(.22));
 for(int i=0;i<N;i++){float f=(float(i)+.5)/float(N),g=a+f*6.2832*TURN;vec3 q=P(u+vec2(cos(g),sin(g))*k*f)-p;float e=dot(q,q),h=max(dot(q,n)-.012-z*.0012,0.);s+=h*h/(e+.0004)*smoothstep(rad*rad*1.6,0.,e);}
 gl_FragColor=vec4(clamp(1.-1.9*s/float(N)*1.6,0.,1.),z,0.,1.);}`,{d:dep,ip:ipm,pr:pm,px,rad:v(.75)},{N:14,TURN:'3.'});
const mBl=sm(`varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec2 c=texture2D(t,u).rg;float s=c.r,w=1.;for(int i=-4;i<=4;i++){if(i==0)continue;vec2 q=texture2D(t,u+d*float(i)).rg;float k=exp(-float(i*i)*.09)*step(abs(q.g-c.g),.04+c.g*.025);s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`,{t:v(null),d:v(new T.Vector2())});
const mBr=sm(`varying vec2 u;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);float k=0.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);vec3 q=min(texture2D(t,u+o*px*1.5).rgb,vec3(4.));float w=1./(1.+max(q.r,max(q.g,q.b)));c+=q*w;k+=w;}c/=k;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.05,1.7,l),1.);}`,{t:col,px});
const mG=sm(`varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)*.075);c+=texture2D(t,u+d*float(i)).rgb*k;w+=k;}gl_FragColor=vec4(c/w,1.);}`,{t:v(null),d:v(new T.Vector2())});
const mF=sm(`varying vec2 u;uniform sampler2D t,a,b,c;uniform float tm;
 vec3 knee(vec3 x){return mix(x,.72+.28*(1.-exp(-(x-.72)/.42)),step(.72,x));}
 void main(){vec3 k=texture2D(t,u).rgb*.94;float o=texture2D(a,u).r,l=dot(k,vec3(.3,.6,.1));o=mix(o,1.,smoothstep(.95,1.5,l));k*=mix(vec3(o),vec3(1.),k*(1.-o)*.45);
 k+=texture2D(b,u).rgb*.20+texture2D(c,u).rgb*.16;k=knee(max(k,0.));k=mix(vec3(dot(k,vec3(.21,.72,.07))),k,.97);
 k=mix(k*12.92,1.055*pow(max(k,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,k));k=mix(k,k*k*(3.-2.*k),.12);vec2 q=u-.5;k*=1.-dot(q,q)*.26;
 k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23))+tm)*43758.5)-.5)*.006;gl_FragColor=vec4(k,1.);}`,{t:col,a:v(ao.texture),b:v(b1.texture),c:v(c1.texture),tm:v(0)});
const pass=(m,o)=>{me.material=m;R.setRenderTarget(o);R.render(fs,fc)};
/* Шалны ойлт: хэвтээ хавтгайн толин зураглагч */
const rr=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:0}),vc=new T.PerspectiveCamera(),blank=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);blank.needsUpdate=true;U.uRefl.value=blank;
const pl=new T.Plane(),q4=new T.Vector4(),qq=new T.Vector4(),nn=new T.Vector3(0,1,0),pt=new T.Vector3(),tg=new T.Vector3(),rm=new T.Matrix4();let W=0,Hh=0,tier=2;
function mirror(y){vc.position.set(cam.position.x,2*y-cam.position.y,cam.position.z);cam.getWorldDirection(tg);tg.y=-tg.y;tg.add(vc.position);rm.extractRotation(cam.matrixWorld);vc.up.set(0,1,0).applyMatrix4(rm);vc.up.y=-vc.up.y;vc.up.negate();vc.lookAt(tg);
 vc.near=cam.near;vc.far=cam.far;vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);
 U.uRM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
 pt.set(0,y+.012,0);pl.setFromNormalAndCoplanarPoint(nn,pt).applyMatrix4(vc.matrixWorldInverse);q4.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const e=vc.projectionMatrix.elements;
 qq.set((Math.sign(q4.x)+e[8])/e[0],(Math.sign(q4.y)+e[9])/e[5],-1,(1+e[10])/e[14]);q4.multiplyScalar(2/q4.dot(qq));e[2]=q4.x;e[6]=q4.y;e[10]=q4.z+1;e[14]=q4.w;vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert();
 U.uRefl.value=blank;U.uRK.value=0;mir(true);R.setRenderTarget(rr);R.clear();R.render(scene,vc);mir(false);U.uRefl.value=rr.texture;U.uRY.value=y;U.uRK.value=1}
function size(){const s=R.getDrawingBufferSize(new T.Vector2());W=s.x;Hh=s.y;main?.depthTexture?.dispose();main?.dispose();const dt=new T.DepthTexture(W,Hh,T.UnsignedIntType);main=new T.WebGLRenderTarget(W,Hh,{type:T.HalfFloatType,samples:4,depthTexture:dt});dep.value=dt;col.value=main.texture;
 const u=tier==3,h=(k,o)=>o.setSize(Math.max(2,W/k|0),Math.max(2,Hh/k|0));h(u?1:2,ao);h(u?1:2,ao2);h(4,b1);h(4,b2);h(16,c1);h(16,c2);h(u?1:2,rr);px.value.set(1/W,1/Hh);mAO.defines.N=u?26:14;mAO.defines.TURN=u?'5.':'3.';mAO.needsUpdate=true}
return{size,set(t){tier=t;hdr(t>0);lin.value=t>0?1:0;if(t>0)size();else{U.uRK.value=0;U.uRefl.value=blank}},tier:()=>tier,
 render(inside,y){if(!tier){R.setRenderTarget(null);R.render(scene,cam);return}
  cam.updateMatrixWorld();if(tier>1&&inside&&cam.position.y>y+.2)mirror(y);else{U.uRK.value=0;U.uRefl.value=blank}
  R.setRenderTarget(main);R.clear();R.render(scene,cam);pm.value.copy(cam.projectionMatrix);ipm.value.copy(cam.projectionMatrixInverse);
  pass(mAO,ao);mBl.uniforms.t.value=ao.texture;mBl.uniforms.d.value.set(1/ao.width,0);pass(mBl,ao2);mBl.uniforms.t.value=ao2.texture;mBl.uniforms.d.value.set(0,1/ao.height);pass(mBl,ao);
  pass(mBr,b1);const g=(s,d,x,y)=>{mG.uniforms.t.value=s.texture;mG.uniforms.d.value.set(x,y);pass(mG,d)};g(b1,b2,1/b1.width,0);g(b2,b1,0,1/b1.height);g(b1,c2,2/b1.width,0);g(c2,c1,0,1/c1.height);g(c1,c2,1/c1.width,0);g(c2,c1,0,1/c1.height);
  pass(mF,null)}}};

/* ---------- 201 заалын том LED дэлгэц ---------- */
window.buildLED=function({T,FONT,photo,lite,hall,w,h,U}){
const CW=lite?640:960,CH=CW*9/16,c=document.createElement('canvas');c.width=CW;c.height=CH;const g=c.getContext('2d'),K=CW/1280,t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=!lite;t.minFilter=lite?T.LinearFilter:T.LinearMipmapLinearFilter;t.anisotropy=8;
const m=new T.MeshBasicMaterial({map:t,toneMapped:false});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{vec2 q=vMapUv*vec2(480.,270.),fw=fwidth(q);float k=1.-smoothstep(.12,.42,max(fw.x,fw.y));vec2 e=fract(q)-.5;float dt=smoothstep(.46,.26,length(e));diffuseColor.rgb*=mix(1.,.12+1.5*dt,k);vec2 p=abs(fract(vMapUv*vec2(8.,4.5)+.5)-.5)/fwidth(vMapUv*vec2(8.,4.5));diffuseColor.rgb*=mix(.86,1.,smoothstep(.0,1.1,min(p.x,p.y)));}`)};
const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);mesh.rotation.y=Math.PI;
const F=(z,wt=800)=>g.font=`${wt} ${z}px ${FONT}`,fit=(s,x,y,mw,z,col)=>{do F(z--);while(g.measureText(s).width>mw);g.fillStyle=col;g.fillText(s,x,y)};
let sd=3;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,fl=Array.from({length:90},()=>[rn(),rn(),.6+rn()*2.4,rn()*6]),d2=n=>String(n).padStart(2,'0');
const bg=(a,b,s)=>{const q=g.createLinearGradient(0,0,1280*Math.cos(s*.2)**2+200,720);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,1280,720)};
const shadow=(on)=>{g.shadowColor=on?'rgba(0,0,0,.5)':'transparent';g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=on?4*K:0};
// Урмын үгс: [том мөр, доод мөр]; * тэмдэгтэй үг өнгөөр тодорно
const WORDS=[['Чи *чадна!','Өөртөө итгэ'],['Өнөөдрийн *хичээл','маргаашийн чинь далавч'],['Алдаанаасаа *бүү *ай','Алдаа бүхэн шинэ зүйл заадаг'],['Мөрөөдлөө *томоор *харж','алхмаа зоригтой тавь'],['Бага багаар, *өдөр *бүр','Тууштай хүн зорилгодоо хүрдэг'],['Чиний *инээмсэглэл','хэн нэгний өдрийг гэрэлтүүлнэ'],['Асуухаас *бүү *ич','Асуулт бол мэдлэгийн түлхүүр'],['Бид *хамтдаа *хүчтэй','Найзаа дэмжиж, бие биеэ хүндэлье'],['Чи бол *үнэ *цэнтэй','Өөрийнхөөрөө байгаарай'],['Авьяасаа *нээж *гэрэлт!','Тайз чамайг хүлээж байна'],['Багшдаа *баярлалаа','Таны үг бидний замын гэрэл'],['Унасан ч *дахин *бос','Ялалт тэвчээрт дуртай'],['Ном бол *чимээгүй *багш','Өдөрт арван хуудас уншаарай'],['Өнөөдөр *гайхалтай *өдөр','Сайхан зүйл хийж амжаарай']];
const PAL=[['#3b1a6e','#e0567a','#ffe27a'],['#053b5c','#12a08a','#ffe27a'],['#7a1f3d','#f08a3c','#fff0a8'],['#12275c','#4a7fe0','#a8f0ff'],['#0c4a34','#7fb53a','#fff3a0']];let wi=Math.floor(Date.now()/6e4)%WORDS.length;
const words=(s,i)=>{const [a,b]=WORDS[i%WORDS.length],[p,q,hi]=PAL[i%PAL.length],gr=g.createLinearGradient(0,0,1280,720);gr.addColorStop(0,p);gr.addColorStop(1,q);g.fillStyle=gr;g.fillRect(0,0,1280,720);
 for(let k=0;k<16;k++){const [x,y,r,o]=fl[k],R=(40+r*52)*(1+.08*Math.sin(s*.9+o)),X=(x*1500+s*9*r)%1500-110,Y=(y*860-s*7*r+1720)%860-70;const z=g.createRadialGradient(X,Y,0,X,Y,R);z.addColorStop(0,'rgba(255,255,255,.17)');z.addColorStop(.8,'rgba(255,255,255,.06)');z.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=z;g.beginPath();g.arc(X,Y,R,0,7);g.fill()}
 for(let k=20;k<44;k++){const [x,y,r,o]=fl[k],w=Math.max(0,Math.sin(s*1.6+o*3)),X=x*1280,Y=y<.5?y*380:720-(1-y)*380,z=(5+r*5)*w;g.fillStyle=`rgba(255,250,215,${w*.9})`;g.beginPath();g.moveTo(X,Y-z);g.quadraticCurveTo(X,Y,X+z,Y);g.quadraticCurveTo(X,Y,X,Y+z);g.quadraticCurveTo(X,Y,X-z,Y);g.quadraticCurveTo(X,Y,X,Y-z);g.fill()}
 const ws=a.split(' '),pl=ws.map(w=>w.replace('*',''));let z=150;do F(z--);while(g.measureText(pl.join(' ')).width>1130);const sp=g.measureText(' ').width,tw=g.measureText(pl.join(' ')).width;let u=640-tw/2;g.textAlign='left';shadow(1);pl.forEach((w,k)=>{const t=Math.max(0,Math.min(1,(s-.25-k*.28)/.6)),e=1-(1-t)**3,W=g.measureText(w).width,A=g.globalAlpha;g.globalAlpha=A*e;g.fillStyle=ws[k][0]=='*'?hi:'#fff';g.fillText(w,u,318+(1-e)*70);g.globalAlpha=A;u+=W+sp});g.textAlign='center';
 const t=Math.max(0,Math.min(1,(s-.9-pl.length*.2)/.8)),A=g.globalAlpha;g.globalAlpha=A*t;fit(b,640,480,1080,58,'#fff');g.globalAlpha=A;shadow(0);g.fillStyle=hi;g.fillRect(640-t*150,410,t*300,7)};
const slides=[
 {c:[.35,.6,1],d(s){const z=1.05+s*.008,W=1280*z,H2=W/photo.width*photo.height,H3=Math.max(720*z,H2),W3=H3*photo.width/photo.height;g.drawImage(photo,(1280-W3)/2-s*4,(720-H3)/2,W3,H3);const q=g.createLinearGradient(0,380,0,720);q.addColorStop(0,'rgba(8,30,44,0)');q.addColorStop(.6,'rgba(8,30,44,.85)');g.fillStyle=q;g.fillRect(0,380,1280,340);shadow(1);fit('МАНДАЛ СУМЫН IV СУРГУУЛЬ',640,590,1160,76,'#fff');shadow(0);g.fillStyle='#ff8a3c';g.fillRect(640-Math.min(1,s/2)*280,650,Math.min(1,s/2)*560,8)}},
 {c:[.9,.35,.75],d(s,D){const mo=D.getMonth(),ny=mo==11||mo==0;bg('#0a1240','#5a1048',s);for(let i=0;i<7;i++){const T0=(s*.55+i*.43)%3,cx=130+(i*397)%1040,cy=130+(i*151)%230,r=Math.min(1,T0*1.4)*170,a=Math.max(0,1-T0/2.1);for(let k=0;k<30;k++){const an=k*.2094;g.fillStyle=`hsla(${i*57+k*3} 100% 68% / ${a})`;for(const u of[1,.72,.45]){g.beginPath();g.arc(cx+Math.cos(an)*r*u,cy+Math.sin(an)*r*u+T0*T0*16,5*u*a+1,0,7);g.fill()}}}
  g.fillStyle='rgba(255,255,255,.85)';for(const [x,y,r,p] of fl){g.beginPath();g.arc((x*1280+Math.sin(s+p)*24+1280)%1280,(y*720+s*32*r)%720,r*1.5,0,7);g.fill()}shadow(1);if(ny){fit('ШИНЭ ЖИЛИЙН МЭНД ХҮРГЭЕ!',640,350,1140,84,'#ffe9a8');F(210+Math.sin(s*3)*6);g.fillStyle='#fff';g.fillText(String(D.getFullYear()+(mo==11?1:0)),640,520)}else{fit('ТАВТАЙ МОРИЛНО УУ',640,360,1140,110,'#fff');fit('Урлаг заал',640,480,900,64,'#ffe9a8')}shadow(0)}},
 {c:[.2,.8,.75],d(s,D){bg('#06303a','#0f6a6a',s);g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=3;for(let i=0;i<9;i++){g.beginPath();for(let x=0;x<=1280;x+=32)g.lineTo(x,560+i*18+Math.sin(x*.006+s*.9+i*.5)*46);g.stroke()}F(250);g.fillStyle='#fff';g.fillText(d2(D.getHours())+(D.getSeconds()%2?':':' ')+d2(D.getMinutes()),640,300);fit(`${D.getFullYear()} оны ${D.getMonth()+1}-р сарын ${D.getDate()}, ${['Ням','Даваа','Мягмар','Лхагва','Пүрэв','Баасан','Бямба'][D.getDay()]} гараг`,640,480,1100,54,'#a6f0df')}},
 {c:[1,.5,.2],d(s){bg('#2a0b3a','#7a2a12',s);for(let i=0;i<40;i++){const fb=api.bars?.(),a=fb?Math.pow(fb[2+Math.floor(i*1.7)]/255,1.4)*1.25:.5+.5*Math.sin(s*3.1+i*.55)*Math.sin(s*1.7+i*.23),hh=40+a*330;const q=g.createLinearGradient(0,720-hh,0,720);q.addColorStop(0,`hsl(${20+i*7} 100% 62%)`);q.addColorStop(1,'rgba(255,120,60,.15)');g.fillStyle=q;g.fillRect(i*32+3,720-hh,26,hh)}shadow(1);fit('УРЛАГ ЗААЛ',640,210,1100,140,'#fff');fit('Дуу · Бүжиг · Хөгжим · Жүжиг',640,330,1000,56,'#ffd9a0');shadow(0)}}];
let time=0,acc=9,k=[0,0,0];const DUR=8;
const api={mesh,mat:m,tick(dt,near,force){time+=dt;acc+=dt;const kf=Math.floor(time/DUR),s=time%DUR,x=Math.max(0,s-DUR+1),at=k=>{if(k%3!=1){const j=(k%3?1:0)+Math.floor(k/3)*2;const q=(wi+j)%WORDS.length;return{c:[[.95,.45,.6],[.15,.75,.7],[1,.5,.25],[.35,.6,1],[.45,.85,.4]][q%5],d:z=>words(z,q)}}return slides[Math.floor(k/3)%4]},cu=at(kf),n=at(kf+1),col=cu.c.map((v,q)=>v+(n.c[q]-v)*x);U.uLed.value.set(...col).multiplyScalar(near?1:0);
 if(!near&&!force||acc<(lite?.4:.075)&&!force)return;acc=0;g.setTransform(K,0,0,K,0,0);g.textAlign='center';g.textBaseline='middle';const D=new Date();cu.d(s+1,D);if(x>0){g.globalAlpha=x;n.d(x,D);g.globalAlpha=1}t.needsUpdate=true},seek(v){time=v}};return api};

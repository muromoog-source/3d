/* Шөнө 2, 3 давхрын зүүн цонхоор баруун тийш харахад хажуугийн цагаан байрны цонхонд сүүмийсэн сүнс үзэгдэнэ.
   Хаана, хэзээ үзэгдэх нь серверийн цагаар тодорхойлогдох тул бүх хүнд зэрэг харагдана. */
window.startGhost=(T,app)=>{const W=window.GHW||[],{scene,cam}=app;if(W.length<4)return null;const H=3.6,SL=24e3;
const tx=(w,h,f)=>{const v=document.createElement('canvas');v.width=w;v.height=h;f(v.getContext('2d'),w,h);const x=new T.CanvasTexture(v);x.colorSpace=T.SRGBColorSpace;return x};
const soft=(g,x,y,rx,ry,c,a)=>{g.save();g.translate(x,y);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(.55,`rgba(${c},${a*.72})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()};
const ply=(map,w,h,o)=>{const m=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:0,...o});m.userData.nl=1;const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.rotation.y=-Math.PI/2;q.visible=false;scene.add(q);return q};
// Цонхны бүдэг гэрэл
const glow=ply(tx(128,112,(g,w,h)=>{const q=g.createRadialGradient(w/2,h*.6,4,w/2,h*.6,w*.62);q.addColorStop(0,'#a9cfd6');q.addColorStop(.5,'#4d7884');q.addColorStop(1,'#152a35');g.fillStyle=q;g.fillRect(0,0,w,h)}),2.2,1.95);glow.renderOrder=3;
// Сүнс: манан мэт бие, хонхойсон нүд
const fig=ply(tx(256,320,(g,w,h)=>{const c='232,244,247';for(let i=0;i<9;i++)soft(g,128+Math.sin(i*2.1)*7*(i/5),150+i*17,52+i*3.2,46,c,.30-i*.018);soft(g,82,196,24,66,c,.34);soft(g,174,196,24,66,c,.34);soft(g,128,86,50,62,c,.95);soft(g,128,92,40,50,c,.9);for(const s of[-1,1]){soft(g,128+s*19,82,13,19,'6,14,20',1);soft(g,128+s*19,84,9,14,'0,4,8',1)}soft(g,128,122,9,18,'6,14,20',.95)}),1.5,1.875);fig.renderOrder=4;
const eyes=ply(tx(64,32,(g)=>{for(const x of[17,47]){soft(g,x,16,12,12,'120,235,255',.9);soft(g,x,16,4,4,'255,255,255',1)}}),.36,.18,{blending:T.AdditiveBlending});eyes.renderOrder=5;
const rnd=(n,k)=>{const v=Math.sin(n*127.1+k*311.7)*43758.5453;return v-Math.floor(v)},st=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
// Гүймэг дуу
const moan=()=>{const a=app.life?.AU?.ctx?.();if(!a)return;const[c,out]=a,t=c.currentTime;for(const[f,v]of[[430,.05],[647,.02]]){const o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.frequency.setValueAtTime(f*.8,t);o.frequency.linearRampToValueAtTime(f,t+.9);o.frequency.linearRampToValueAtTime(f*.62,t+3);l.frequency.value=5;lg.gain.value=9;l.connect(lg).connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.8);g.gain.linearRampToValueAtTime(.0001,t+3);o.connect(g).connect(out);o.start(t);l.start(t);o.stop(t+3.05);l.stop(t+3.05)}};
let slot=-1,look=0,gone=0,zk=0,px=0,pz=0,yaw=0,pit=0,still=0,pt=0,op=0,test=null;const d=new T.Vector3,p=new T.Vector3,m=new T.Matrix4,q=new T.Quaternion;
function tick(t){const dt=Math.min(.05,(t-pt)/1000);pt=t;const P=app.pos,walk=app.mode()=='walk',dark=app.dark(),now=app.now(),n=Math.floor(now/SL),s=now/1000%(SL/1000);if(n!=slot){slot=n;look=gone=0}
 const on=walk&&dark>.55&&(test!=null||rnd(n%9973,1)<.85),f=test??1+Math.floor(rnd(n%9973,2)*3),w=W[f];
 const k=on?st(1.5,4.5,s)*(1-st(18,20.5,s))*st(.55,.85,dark)*(1-Math.min(1,gone*1.7)):0;op=k;const fl=.8+.12*Math.sin(t/170)+.08*Math.sin(t/61);
 for(const o of[glow,fig,eyes])o.visible=k>.01;
 if(k>.01){const sw=Math.sin(now/2300+n)*.28,up=Math.sin(now/1500)*.05,g=1+gone*.5;glow.position.set(w[0],w[1],w[2]);glow.material.opacity=k*fl*.8;fig.position.set(w[0]-.04,w[1]-.02+up,w[2]+sw);fig.scale.setScalar(g);fig.material.opacity=k*(.72+.2*Math.sin(t/480));eyes.position.set(w[0]-.07,w[1]+.44*g+up,w[2]+sw);eyes.scale.setScalar(g);eyes.material.opacity=k*st(1.6,3,look)}
 // Цонхны дэргэд зогсоод сүнс рүү харвал ойртуулж харуулна
 const mv=Math.hypot(P.x-px,P.z-pz)>.004||Math.abs(P.yaw-yaw)>.02||Math.abs(P.pitch-pit)>.02;px=P.x;pz=P.z;yaw=P.yaw;pit=P.pitch;still=mv?0:still+dt;
 let near=false;if(k>.25&&!app.sit&&P.y>3&&P.x>24.2&&P.x<27.6&&P.z>5.4&&P.z<16.8){cam.getWorldPosition(p);d.set(w[0],w[1],w[2]).sub(p).normalize();const c=-Math.sin(P.yaw)*Math.cos(P.pitch)*d.x+Math.sin(P.pitch)*d.y-Math.cos(P.yaw)*Math.cos(P.pitch)*d.z;// Харааны шугам цонхны нүхээр гарч байх ёстой: хана нэвт ойртуулахгүй
  const u=(27.3-p.x)/(w[0]-p.x),zc=p.z+(w[2]-p.z)*u,yc=p.y+(w[1]-p.y)*u-Math.round(P.y/H)*H;near=c>.955&&yc>1&&yc<2.3&&[524.5,564.5,604.5].some(v=>Math.abs(app.Z(v)-zc)<.68)}
 const go=near&&still>.35&&!gone;if(go){if(look==0)moan();look+=dt;if(look>6.5)gone=.001}if(gone)gone+=dt;
 zk+=((go||gone&&gone<.6&&still>.35?1:0)-zk)*Math.min(1,dt*(go?1.7:4));
 if(zk>.004){cam.zoom=1+zk*2.6;cam.getWorldPosition(p);m.lookAt(p,d.set(w[0],w[1],w[2]),cam.up);q.setFromRotationMatrix(m);cam.quaternion.slerp(q,zk);cam.updateProjectionMatrix();cam.updateMatrixWorld()}else if(cam.zoom!=1&&zk){zk=0;cam.zoom=1;cam.updateProjectionMatrix()}}
const old=app.late;app.late=t=>{old?.(t);tick(t)};return{W,test:v=>test=v,get:()=>({slot,op,look,gone,zk,still})}};

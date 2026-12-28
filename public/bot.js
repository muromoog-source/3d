/* Робот дүр (толинд харагдах өөрийн дүрд) */
window.makeBot=(T,scene)=>{
const COL=['#3fe0ee','#ffb02e','#7be36b','#ff7eb6','#a08bff','#ff7a4d','#5aa9ff','#f4e04d'];
const lam=(c,o={})=>new T.MeshLambertMaterial({color:c,...o}),SHELL=lam('#c9cedb',{emissive:'#1a1c22'}),GREY=lam('#aab0bf',{emissive:'#1c1e24'}),GLASS=new T.MeshBasicMaterial({color:'#0b2431'}),LINE=lam('#8d93a3'),GLINT=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.75});
// Булан нь дугуйрсан хайрцаг (супер эллипсоид)
const sq=(a,b,c,n=.55,w=28,h=18)=>{const g=new T.SphereGeometry(1,w,h),p=g.attributes.position,f=v=>Math.sign(v)*Math.abs(v)**n;for(let i=0;i<p.count;i++)p.setXYZ(i,f(p.getX(i))*a,f(p.getY(i))*b,f(p.getZ(i))*c);g.computeVertexNormals();return g};
const G={head:sq(.27,.2,.2,.62),face:sq(.235,.155,.05,.6),ear:sq(.045,.085,.085,.8,14,10),cap:sq(.1,.05,.09,.7,16,8),neck:new T.CylinderGeometry(.1,.085,.09,18),
 body:new T.LatheGeometry([[0,-.33],[.07,-.318],[.13,-.28],[.18,-.215],[.215,-.13],[.235,-.03],[.24,.06],[.225,.14],[.185,.205],[.12,.245],[0,.262]].map(p=>new T.Vector2(...p)),26),
 seam:new T.TorusGeometry(.2385,.0045,5,40),arm:(()=>{const g=new T.CapsuleGeometry(.062,.25,5,12);const p=g.attributes.position;for(let i=0;i<p.count;i++){const k=1.12-.55*(p.getY(i)+.19)/.38;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.translate(0,-.17,0);g.computeVertexNormals();return g})(),
 eye:new T.CircleGeometry(.042,18,0,Math.PI),mouth:new T.CircleGeometry(.032,16,Math.PI,Math.PI),glint:new T.CircleGeometry(.026,12),shade:new T.CircleGeometry(.24,24)};
const SHADE=new T.MeshBasicMaterial({color:'#10161c',transparent:true,opacity:.28,depthWrite:false}),EYES=COL.map(c=>{const m=new T.MeshBasicMaterial({color:c,side:T.DoubleSide});m.userData.nl=1;return m}),RING=COL.map(c=>lam(c));
// Бөмбөлөг: 1 «Сайн уу!», 2 «Ийшээ, хамтдаа!»
const SAY=['','Сайн уу!','Ийшээ, хамтдаа!'],bub=(txt,bg,fg,fs)=>{const v=document.createElement('canvas');v.width=320;v.height=128;const g=v.getContext('2d');g.fillStyle=bg;g.beginPath();g.roundRect(6,6,308,86,34);g.fill();g.beginPath();g.moveTo(140,88);g.lineTo(160,122);g.lineTo(180,88);g.fill();g.fillStyle=fg;g.font=`800 ${fs}px "Golos Text",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,160,51);const x=new T.CanvasTexture(v);x.colorSpace=T.SRGBColorSpace;const m=new T.SpriteMaterial({map:x,transparent:true,depthWrite:false});m.userData.nl=.8;return m},HI=[null,bub(SAY[1],'#fff','#12303a',44),bub(SAY[2],'#e2622a','#fff',33)];
const tag=(t,c)=>{const v=document.createElement('canvas');v.width=256;v.height=64;const g=v.getContext('2d');g.fillStyle='rgba(16,74,88,.88)';g.beginPath();g.roundRect(4,6,248,52,16);g.fill();g.fillStyle=c;g.beginPath();g.arc(32,32,9,0,7);g.fill();g.fillStyle='#fff';let z=30;do g.font=`700 ${z}px "Golos Text",sans-serif`;while(g.measureText(t).width>186&&--z>14);g.textAlign='center';g.textBaseline='middle';g.fillText(t,140,34);const x=new T.CanvasTexture(v);x.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:x,transparent:true,depthWrite:false}));s.material.userData.nl=.55;s.scale.set(.72,.18,1);return s};
function robot(n,name){const k=n%COL.length,o=new T.Group(),b=new T.Group(),h=new T.Group(),add=(p,g,m,x,y,z,rx=0,rz=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.rotation.set(rx,0,rz);p.add(q);return q};
 add(b,G.body,SHELL,0,.62,0);const s=add(b,G.seam,LINE,0,.6,0,Math.PI/2);s.scale.set(1,1,1);const r=add(b,G.seam,RING[k],0,.565,0,Math.PI/2);r.scale.set(.985,.985,2.4);add(b,G.neck,GREY,0,.9,0);
 add(b,G.glint,GLINT,-.1,.74,.206,-.28,.4).scale.set(.8,1.9,1);
 h.position.y=.93;b.add(h);add(h,G.head,SHELL,0,.2,0);add(h,G.face,GLASS,0,.195,.165);for(const i of[-1,1]){add(h,G.ear,GREY,i*.275,.19,0);add(h,G.eye,EYES[k],i*.095,.205,.2165)}add(h,G.cap,GREY,0,.395,0);add(h,G.mouth,EYES[k],0,.155,.2165);add(h,G.glint,GLINT,-.17,.325,.172,-.6,-.5).scale.set(1.3,.55,1);
 const A=[-1,1].map(i=>{const a=add(b,G.arm,SHELL,i*.245,.77,0);a.rotation.z=i*.3;return a});
 const l=tag(name||'Зочин '+n,COL[k]);l.position.y=1.62;b.add(l);const hi=new T.Sprite(HI[1]);hi.scale.set(.8,.32,1);hi.visible=false;b.add(hi);const sh=add(o,G.shade,SHADE,0,.025,0,-Math.PI/2);o.add(b);o.scale.setScalar(1.12);scene.add(o);
 return{o,b,h,A,l,sh,n,hi,k}}
return robot};

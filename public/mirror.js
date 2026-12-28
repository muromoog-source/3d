/* Толь: өөрийнхөө робот дүр болон ард байгаа өрөөг бодитоор тусгана.
   Нүдний тольдсон цэгээс толины хүрээгээр яг тааруулж нэг удаа нэмж зурдаг; толь харагдахгүй үед огт ажиллахгүй. */
window.startMirror=(T,app)=>{const {R,scene,cam}=app,nt=app.nt,sky=app.skyM,H=3.6,robot=window.makeBot(T,scene);
const VS='uniform vec4 r;varying vec2 v;void main(){v=(uv-r.xy)/r.zw;v.x=1.-v.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 FS='uniform sampler2D m;varying vec2 v;void main(){vec3 c=texture2D(m,clamp(v,.002,.998)).rgb;gl_FragColor=vec4(c*vec3(.95,.975,.965)+vec3(.006,.01,.01),1.);}';
const U={m:{value:null},r:{value:new T.Vector4(0,0,1,1)}},mat=new T.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS});
// L: толины зүүн доод булан, u баруун тийш, n өрөө рүү
const M=(app.mirrors||[]).map(q=>{const n=new T.Vector3(...q.n),u=new T.Vector3(0,1,0).cross(n),o=new T.Vector3(...q.c).addScaledVector(n,.012),g=new T.PlaneGeometry(q.w,q.h),me=new T.Mesh(g,mat);me.position.copy(o);me.rotation.y=Math.atan2(n.x,n.z);me.visible=false;scene.add(me);return{me,n,u,o,w:q.w,h:q.h,rm:q.rm,f:Math.floor((q.c[1]+.2)/H)}});
/* ---------- Толинд харагдах хэсэг (дэлгэцийн хүрээгээр огтолно) ---------- */
const pm=new T.Matrix4(),v4=new T.Vector4(),v=new T.Vector3(),E=new T.Vector3();
function part(q){pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);let P=[[0,0],[1,0],[1,1],[0,1]].map(([a,b])=>{v.copy(q.o).addScaledVector(q.u,(a-.5)*q.w);v.y+=(b-.5)*q.h;v4.set(v.x,v.y,v.z,1).applyMatrix4(pm);return[a,b,v4.x,v4.y,v4.w]});
 for(const f of[p=>p[4]-.02,p=>p[4]+p[2],p=>p[4]-p[2],p=>p[4]+p[3],p=>p[4]-p[3]]){const o=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],x=f(a),y=f(b);if(x>=0)o.push(a);if(x>=0!=y>=0){const k=x/(x-y);o.push(a.map((s,j)=>s+(b[j]-s)*k))}});P=o;if(P.length<3)return null}
 const a=P.map(p=>p[0]),b=P.map(p=>p[1]),c=(z,k)=>Math.max(0,Math.min(1,z+k)),x0=c(Math.min(...a),-.02),x1=c(Math.max(...a),.02),y0=c(Math.min(...b),-.02),y1=c(Math.max(...b),.02);return[x0,y0,x1-x0,y1-y0]}
/* ---------- Өөрийн дүр ---------- */
let me=null,mk='',item=null,h0=0,ph=0,sp=0,lx=0,lz=0,pt=0,ax=0,aw=0,bw=0;
function dress(){const N=window.NET?.me?.(),k=N?.n||1;if(mk!==k){mk=k;if(me)scene.remove(me.o);me=robot(k,'');me.l.visible=me.hi.visible=false;me.o.visible=false;item=null;h0=0}return N}
function pose(t){const N=dress(),P=app.pos,dt=Math.min(.1,(t-pt)/1000);pt=t;const s=dt?Math.hypot(P.x-lx,P.z-lz)/dt:0;lx=P.x;lz=P.z;sp+=(Math.min(6,s)-sp)*Math.min(1,dt*6);ph+=dt*(1.8+sp*1.6);
 const lift=Math.max(0,cam.position.y-P.y-1.7),c=Math.max(0,Math.min(1,(1.6-(cam.position.y-P.y))/.5)),w=Math.min(1,sp/3),e=Math.min(1,dt*9),A=me.A,D=window.DRINK,d=D?.code()||[0,0],f=window.TOILET?.code()||window.WASH?.code()||d[1],h=d[0];
 me.o.position.set(P.x,P.y+lift,P.z);me.o.rotation.y=P.yaw+Math.PI;me.b.position.y=.06+Math.sin(ph)*.028-c*.3;me.b.rotation.x=w*.1;me.h.rotation.x=-P.pitch*.6;
 if(h!=h0){h0=h;if(item){A[1].remove(item);item=null}if(h&&D){item=D.make((h-1)/7|0,(h-1)%7);item.position.set(0,-.38,.05);A[1].add(item)}}
 const hi=N&&t-N.hiT<3200,sip=f==1,wash=f>=2&&f<=7;A.forEach((q,i)=>{const s=i?1:-1;if(i&&hi&&!sip){const e=Math.min(1,dt*14),go=N.hiK==2;q.rotation.x+=((go?-2.05+Math.sin(t/140)*.55:0)-q.rotation.x)*e;q.rotation.z+=((go?.25:2.55+Math.sin(t/110)*.38)-q.rotation.z)*e;return}q.rotation.x=Math.sin(ph*1.5+(i?0:Math.PI))*w*.6;q.rotation.z+=(s*(.3+Math.sin(ph)*.05)-q.rotation.z)*e});
 ax+=((h?sip?-2.35:-1.15:wash?-1.05+Math.sin(t/90)*.08:0)-ax)*e;aw+=((h||wash?1:0)-aw)*e;bw+=((wash?1:0)-bw)*e;if(hi&&!sip)return;
 if(aw>.01){A[1].rotation.x+=(ax-A[1].rotation.x)*aw;A[1].rotation.z+=((wash?-.18:sip?-.42:.08)-A[1].rotation.z)*aw}if(bw>.01){A[0].rotation.x+=(ax-A[0].rotation.x)*bw;A[0].rotation.z+=(.18-A[0].rotation.z)*bw}if(item)item.rotation.x=sip?1.35:-ax}
/* ---------- Тусгал зурах ---------- */
const vc=new T.PerspectiveCamera(),vp=new T.Vector4(),sz=new T.Vector2(),sp0=new T.Vector3();let tex=null,TW=0,TH=0;
function size(){R.getDrawingBufferSize(sz);const k=app.lite?512:app.phone?768:1024,w=Math.min(k,sz.x),h=Math.min(k,sz.y);if(tex&&w==TW&&h==TH)return;tex?.dispose();TW=w;TH=h;tex=new T.FramebufferTexture(w,h);if(!R.getContext().getContextAttributes().alpha)tex.format=T.RGBFormat;tex.minFilter=tex.magFilter=T.LinearFilter;U.m.value=tex}
function shoot(q,r){size();const d=v.copy(cam.position).sub(q.o).dot(q.n);E.copy(cam.position).addScaledVector(q.n,-2*d);
 // Толины цаанаас өрөө рүү харсан камер: хүрээ нь толины харагдах хэсэгтэй яг давхцана
 vc.position.copy(E);vc.rotation.set(0,Math.atan2(-q.n.x,-q.n.z),0);vc.updateMatrixWorld();
 const eu=v.copy(E).sub(q.o).dot(q.u),ey=E.y-q.o.y,N=d+.02,k=N/d,a0=((r[0]-.5)*q.w-eu)*k,a1=((r[0]+r[2]-.5)*q.w-eu)*k,b0=((r[1]-.5)*q.h-ey)*k,b1=((r[1]+r[3]-.5)*q.h-ey)*k;
 vc.projectionMatrix.makePerspective(-a1,-a0,b1,b0,N,260,R.coordinateSystem);vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert();
 const own=window.DRINK?.held?.(),ov=own?.visible,vis=M.map(m=>m.me.visible),pr=R.getPixelRatio();sp0.copy(sky.position);sky.position.copy(E);me.o.visible=true;if(own)own.visible=false;for(const m of M)m.me.visible=false;R.getViewport(vp);R.setViewport(0,0,TW/pr,TH/pr);
 try{R.render(scene,vc);R.copyFramebufferToTexture(tex)}finally{R.setViewport(vp);sky.position.copy(sp0);me.o.visible=false;if(own)own.visible=ov;M.forEach((m,i)=>m.me.visible=vis[i])}
 U.r.value.set(...r)}
let on=null,tk=0;const look=t=>{let best=null,bd=1e9,br=null;if(app.mode()=='walk'&&!R.shadowMap.needsUpdate){cam.updateMatrixWorld();const px=app.PX(app.pos.x),py=app.PY(app.pos.z),IN=q=>q.rm&&Math.abs(app.pos.y-q.f*H)<1.6&&px>q.rm[0]-1&&px<q.rm[2]+1&&py>q.rm[1]-1&&py<q.rm[3]+1,wc=M.some(IN);for(const q of M){if(Math.abs(app.pos.y-q.f*H)>1.6||(wc||q.rm)&&!IN(q))continue;const d=v.copy(cam.position).sub(q.o).dot(q.n),l=v.length();if(d<.06||l>(app.lite?9:16)||l>=bd)continue;const r=part(q);if(r&&r[2]>.001&&r[3]>.001){best=q;bd=l;br=r}}}
 const nw=on!=best;if(nw){if(on)on.me.visible=false;on=best;if(on){on.me.visible=true;pt=t-16;lx=app.pos.x;lz=app.pos.z}}if(on&&(nw||!app.lite||tk++&1)){pose(t);shoot(on,br)}};
app.late=look;return{M,look,on:()=>on,me:()=>me}};

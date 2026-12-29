// Сургуулийн 3D загвар: PLAN өгөгдлөөс барилгыг бүтээж, алхах/дээрээс харах горимыг ажиллуулна.
window.startSchool=async function(T,UI){
// Шөнө ба тог: бүх материалд нэг дор үйлчилнэ. uNt = [харанхуй 0..1, тогны хүч 0..1, гар чийдэн 0..1, гэрэл анивчих]
const NT={uNt:{value:new T.Vector4(0,1,0,1)},uNd:{value:new T.Vector3(0,0,-1)}};const NTU=(s,m)=>{s.uniforms.uNt=NT.uNt;s.uniforms.uNd=NT.uNd;s.uniforms.uNl={value:m.userData.nl||0}};
if(!T.Material.prototype.ntOn){const SC=T.ShaderChunk,P0=T.Material.prototype;P0.ntOn=true;P0.onBeforeCompile=function(s){NTU(s,this)};
 SC.common+='\nvarying vec3 vNW;\n';SC.project_vertex+='\n#ifdef USE_INSTANCING\nvNW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvNW=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif\n';
 const bx=[[325.5,504.5,883.5,698],[213.5,576,460,698],[132,576,300,627],[732.5,149,926.5,620],[656,149,840,317.5],[132,231,325.5,579]].map(b=>[X0(b[0]+3.4),Z0(b[1]+3.4),X0(b[2]-3.4),Z0(b[3]-3.4)]);function X0(p){return((p-510)*PLAN.SCALE).toFixed(2)}function Z0(p){return((p-420)*PLAN.SCALE).toFixed(2)}
 SC.opaque_fragment+=`
#ifdef NTX
if(uNt.x>0.||uNt.y<1.){vec3 q=vNW;float ins=0.;if(q.y>-.05&&q.y<10.75){${bx.map((b,i)=>`if(q.x>${b[0]}&&q.z>${b[1]}&&q.x<${b[2]}&&q.z<${b[3]}${i==5?'&&q.y<7.1':''})ins=1.;`).join('')}}
 vec3 on=mix(vec3(1.),vec3(.93,.85,.70),uNt.x)*uNt.w,off=mix(vec3(.46,.50,.56),vec3(.020,.027,.050),uNt.x),amb=ins>.5?mix(off,on,uNt.y):mix(vec3(1.),vec3(.050,.068,.125),uNt.x);
 vec3 dv=q-cameraPosition;float dl=length(dv),cs=dot(dv/max(dl,.01),uNd),sp=smoothstep(.80,.965,cs)*.62+smoothstep(.93,.995,cs)*.38;amb+=uNt.z*sp*vec3(1.,.93,.78)*.95/(1.+dl*dl*.022);
 gl_FragColor.rgb*=mix(min(amb,vec3(1.05)),vec3(1.),uNl);}
#endif`;
 for(const k of['meshbasic','meshlambert','meshstandard','meshphysical','sprite','linebasic','points']){const n={meshbasic:'basic',meshlambert:'lambert',meshstandard:'standard',meshphysical:'physical',sprite:'sprite',linebasic:'basic',points:'points'}[k],L=T.ShaderLib[n];if(!L||L.nt)continue;L.nt=true;L.fragmentShader='#define NTX\nuniform vec4 uNt;uniform vec3 uNd;uniform float uNl;\n'+L.fragmentShader;if(k=='sprite')L.vertexShader=L.vertexShader.replace('#include <logdepthbuf_vertex>','vNW=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;\n#include <logdepthbuf_vertex>')}
}
const {SCALE:S,H,poly,poly3,windows,extDoors,walls,rooms,diag,ext,exits,arrows}=PLAN;
const X=p=>(p-510)*S, Z=p=>(p-420)*S, PX=x=>x/S+510, PY=z=>z/S+420, CL=3.4, DH=2.1;
const lite=UI.lite,cl=!!UI.classic,phone=matchMedia('(pointer:coarse)').matches,mobile=lite||phone, FONT='"Golos Text",system-ui,sans-serif';
const C=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647, pick=a=>a[Math.floor(rnd()*a.length)];

const R=new T.WebGLRenderer({canvas:UI.canvas,context:UI.gl});

const WX=LIFE.uniforms(),sills=[];

/* ---------- Геометр цуглуулагч ---------- */
class Bin{constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.i=[]}
 quad(a,b,c,d,col=[1,1,1],uv=[0,0,1,0,1,1,0,1]){const k=this.p.length/3;
  const e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
  let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);
  for(const q of[a,b,c,d]){this.p.push(...q);this.n.push(...n);this.c.push(...col)}
  this.u.push(...uv);this.i.push(k,k+1,k+2,k,k+2,k+3)}
 // Навч, өвсний хавтгай: төв, хоёр тэнхлэг, өнгө, нормал
 card(c,u,v,col,n){const k=this.p.length/3;for(const [a,b,s,t] of[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]]){for(let q=0;q<3;q++)this.p.push(c[q]+u[q]*a+v[q]*b);this.n.push(...n);this.c.push(...col);this.u.push(s,t)}this.i.push(k,k+1,k+2,k,k+2,k+3)}
 // Төв ба гурван хагас вектороор өгсөн хайрцаг
 obox(c,a,b,d,col){const P=(i,j,k)=>[0,1,2].map(q=>c[q]+a[q]*i+b[q]*j+d[q]*k);
  this.quad(P(-1,-1,1),P(1,-1,1),P(1,1,1),P(-1,1,1),col);this.quad(P(1,-1,-1),P(-1,-1,-1),P(-1,1,-1),P(1,1,-1),col);
  this.quad(P(1,-1,1),P(1,-1,-1),P(1,1,-1),P(1,1,1),col);this.quad(P(-1,-1,-1),P(-1,-1,1),P(-1,1,1),P(-1,1,-1),col);
  this.quad(P(-1,1,1),P(1,1,1),P(1,1,-1),P(-1,1,-1),col);this.quad(P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),P(-1,-1,1),col)}
 box(x0,y0,z0,x1,y1,z1,col){if(x0>x1)[x0,x1]=[x1,x0];if(z0>z1)[z0,z1]=[z1,z0];if(x1-x0<1e-4||y1-y0<1e-4||z1-z0<1e-4)return;
  this.obox([(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],[(x1-x0)/2,0,0],[0,(y1-y0)/2,0],[0,0,(z1-z0)/2],col)}
 // Хоёр цэгийн хооронд саваа
 bar(a,b,w,h,col){const d=[0,1,2].map(i=>(b[i]-a[i])/2),l=Math.hypot(d[0],d[2]);let s=l>1e-4?[-d[2]/l*w/2,0,d[0]/l*w/2]:[w/2,0,0];
  const m=Math.hypot(...d)||1;let u=[d[1]*s[2]-d[2]*s[1],d[2]*s[0]-d[0]*s[2],d[0]*s[1]-d[1]*s[0]];const ul=Math.hypot(...u)||1;u=u.map(v=>-v/ul*h/2);if(u[1]<0){u=u.map(v=>-v)}
  const det=d[0]*(u[1]*s[2]-u[2]*s[1])-d[1]*(u[0]*s[2]-u[2]*s[0])+d[2]*(u[0]*s[1]-u[1]*s[0]);if(det<0)s=s.map(v=>-v);
  this.obox([0,1,2].map(i=>(a[i]+b[i])/2),d,u,s,col)}
 cyl(x,y0,y1,z,r0,r1,n,col){for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(t,r,y)=>[x+Math.cos(t)*r,y,z+Math.sin(t)*r];
  this.quad(p(b,r0,y0),p(a,r0,y0),p(a,r1,y1),p(b,r1,y1),col);this.quad(p(b,r1,y1),p(a,r1,y1),[x,y1,z],[x,y1,z],col)}}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));
  g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setIndex(this.i);return g}}
const bins={};const bin=(g,m)=>bins[g+'|'+m]??=new Bin();

/* ---------- Мөргөлдөөн ---------- */
const cols=[],grid=new Map(),cell=2.5;
function addCol(c){const r=c.r||0,x0=Math.min(c.x0,c.x1)-r-.4,x1=Math.max(c.x0,c.x1)+r+.4,z0=Math.min(c.z0,c.z1)-r-.4,z1=Math.max(c.z0,c.z1)+r+.4;cols.push(c);
 for(let i=Math.floor(x0/cell);i<=Math.floor(x1/cell);i++)for(let j=Math.floor(z0/cell);j<=Math.floor(z1/cell);j++){const k=i+','+j;grid.has(k)||grid.set(k,[]);grid.get(k).push(c)}}
const seg=(x0,z0,x1,z1,r,y0,y1)=>addCol({seg:1,x0,z0,x1,z1,r,y0,y1});
const solid=(x0,z0,x1,z1,y0,y1)=>addCol({x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1),y0,y1});

/* ---------- Сүүдэрлэгээний зураглал (хана, тавилгын ул) ---------- */
const AW=820,AH=585,AX=120,AY=135,aoW=[0,1,2].map(()=>new Float32Array(AW*AH)),aoF=[0,1,2].map(()=>new Float32Array(AW*AH));
const stamp=(m,x0,y0,x1,y1,v)=>{for(let y=Math.max(0,Math.round(y0-AY));y<Math.min(AH,Math.round(y1-AY));y++)for(let x=Math.max(0,Math.round(x0-AX));x<Math.min(AW,Math.round(x1-AX));x++)m[y*AW+x]=v};

/* ---------- Хана, хаалга ---------- */
const doors=[],WHITE=C('#f1f1ec'),FR=C('#e9e6dd'),OAK=C('#9a6536'),GREY=C('#8b9094'),DARK=C('#33383c');
// a..b дагуух хана; нүхнүүд o:{a,b,z0,z1}; off0..off1 нь төв шугамаас зузаан
function wall(b,ax,at,a,e,y0,y1,off0,off1,os,col){const put=(p,q,h0,h1)=>ax=='H'?b.box(X(p),h0,Z(at)+off0,X(q),h1,Z(at)+off1,col):b.box(X(at)+off0,h0,Z(p),X(at)+off1,h1,Z(q),col);
 let k=a;for(const o of os.slice().sort((m,n)=>m.a-n.a)){put(k,o.a,y0,y1);put(o.a,o.b,y0,y0+o.z0);put(o.a,o.b,y0+o.z1,y1);k=o.b}put(k,e,y0,y1)}
function wallCol(ax,at,a,e,y0,y1,r,gaps){let k=a;const f=(p,q)=>{const d=Math.min(r/S,(q-p)/2);if(q-p<.5)return;p+=d*.98;q-=d*.98;ax=='H'?seg(X(p),Z(at),X(q),Z(at),r,y0,y1):seg(X(at),Z(p),X(at),Z(q),r,y0,y1)};
 for(const g of gaps.slice().sort((m,n)=>m.a-n.a)){f(k,g.a);k=g.b}f(k,e)}
function addDoor(f,x,z,dx,dz,w,o={}){const b=bin(f,'paint'),y=f*H,t=o.t||.2;const cs=o.glass?DARK:FR,P=(u,v,h)=>[x+dx*u-dz*v,h,z+dz*u+dx*v];
 for(const s of[-1,1])b.obox(P(s*(w/2-.03),0,y+DH/2),[dx*.03,0,dz*.03],[0,DH/2,0],[-dz*(t/2+.025),0,dx*(t/2+.025)],cs);
 b.obox(P(0,0,y+DH-.03),[dx*w/2,0,dz*w/2],[0,.03,0],[-dz*(t/2+.025),0,dx*(t/2+.025)],cs);
 doors.push({f,x,z,dx,dz,w,y,glass:!!o.glass,dbl:!!o.glass,o:0})}
walls.forEach((ws,f)=>{const y=f*H,b=bin(f,'wall');
 for(const w of ws){const tall=f==0&&w.ax=='H'&&Math.abs(w.at-579)<1;
  const os=[...w.d.map(d=>({a:d-6.5,b:d+6.5,z0:0,z1:DH})),...w.g.map(g=>({a:g[0],b:g[1],z0:0,z1:2.5}))];
  const j=1.1;wall(b,w.ax,w.at,w.a-j,w.b+j,y,y+CL+.02,-.1,.1,os);wallCol(w.ax,w.at,w.a-j,w.b+j,y,y+CL,.1,os);
  w.d.forEach(d=>w.ax=='H'?addDoor(f,X(d),Z(w.at),1,0,1.04):addDoor(f,X(w.at),Z(d),0,1,1.04));
  let k=w.a;const st=(p,q)=>w.ax=='H'?stamp(aoW[f],p,w.at-2,q,w.at+2,1):stamp(aoW[f],w.at-2,p,w.at+2,q,1);
  for(const o of os.slice().sort((m,n)=>m.a-n.a)){st(k,o.a);k=o.b}st(k,w.b)}
});
{// Ташуу хана
 const [ax,ay,bx,by]=diag,A=[X(ax),Z(ay)],B=[X(bx),Z(by)],L=Math.hypot(B[0]-A[0],B[1]-A[1]),d=[(B[0]-A[0])/L,(B[1]-A[1])/L];
 const at=u=>[A[0]+d[0]*u,A[1]+d[1]*u],piece=(f,u,v,h0,h1)=>{const p=at((u+v)/2);bin(f,'wall').obox([p[0],(h0+h1)/2,p[1]],[d[0]*(v-u)/2,0,d[1]*(v-u)/2],[0,(h1-h0)/2,0],[-d[1]*.1,0,d[0]*.1])};
 const m=L/2+.02,g=.52;piece(1,-.05,m-g,H,H+CL+.02);piece(1,m+g,L+.05,H,H+CL+.02);piece(1,m-g,m+g,H+DH,H+CL+.02);piece(2,-.05,L+.05,2*H,2*H+CL+.02);
 seg(...at(0),...at(m-g-.08),.1,H,H+CL);seg(...at(m+g+.08),...at(L),.1,H,H+CL);seg(...at(0),...at(L),.1,2*H,2*H+CL);
 const p=at(m);addDoor(1,p[0],p[1],d[0],d[1],1.04);
 for(const f of[1,2])for(let u=0;u<L;u+=.08){const q=at(u);if(f==1&&Math.abs(u-m)<g)continue;stamp(aoW[f],PX(q[0])-2,PY(q[1])-2,PX(q[0])+2,PY(q[1])+2,1)}
}
/* Гадна хана, цонх */
const TH=.64,WZ0=.9,WZ1=2.65;
function win(f,ax,at,c,w,ny){const b=bin(f,'paint'),y=f*H,L=w*S,P=(u,v,h)=>ax=='H'?[X(c)+u,h,Z(at)+v]:[X(at)+v,h,Z(c)+u];
 const bx=(u0,u1,h0,h1,v0,v1,col=WHITE)=>{const p=P(u0,v0,y+h0),q=P(u1,v1,y+h1);b.box(p[0],p[1],p[2],q[0],q[1],q[2],col)};
 const v=ny*.03,a=v-.035,e=v+.035,h=.06;
 bx(-L/2,L/2,WZ0,WZ0+h,a,e);bx(-L/2,L/2,WZ1-h,WZ1,a,e);bx(-L/2,-L/2+h,WZ0+h,WZ1-h,a,e);bx(L/2-h,L/2,WZ0+h,WZ1-h,a,e);
 const n=w>30?4:w>16?3:2;if(n==3){for(const s of[-1,1]){const u=s*L*.235;bx(u-.04,u+.04,WZ0+h,WZ1-h,a,e);bx(Math.min(u,s*(L/2-h)),Math.max(u,s*(L/2-h)),1.76,1.83,a,e)}}else{for(let i=1;i<n;i++){const u=-L/2+L*i/n;bx(u-.035,u+.035,WZ0+h,WZ1-h,a,e)}bx(-L/2+h,L/2-h,2.1,2.16,a,e)}
 // Урд талын цонхны шинэ жилийн чимэглэл
 if(ax=='H'&&at==698&&n==3){const K=Math.round(c*7+f*131),vv=v+ny*.012,q=(u0,h0,u1,h1,u2,h2,u3,h3,k)=>b.quad(P(u0,vv,y+h0),P(u1,vv,y+h1),P(u2,vv,y+h2),P(u3,vv,y+h3),k),G=C('#1f7a45'),RD=C('#c02a2a'),W2=C('#eef4f6'),
  pine=(u,o,s)=>{for(let i=0;i<3;i++){const m=s*(.5-i*.12),d=o+i*s*.34;q(u-m,d,u+m,d,u,d+s*.52,u,d+s*.52,G)}q(u-s*.07,o-s*.16,u+s*.07,o-s*.16,u+s*.07,o,u-s*.07,o,C('#6d4a2c'))},
  flake=(u,o,s)=>{for(let i=0;i<3;i++){const t=i*1.047+.52,x=Math.cos(t)*s,z=Math.sin(t)*s,m=-Math.sin(t)*s*.13,l=Math.cos(t)*s*.13;q(u-x-m,o-z-l,u+x-m,o+z-l,u+x+m,o+z+l,u-x+m,o-z+l,W2)}},
  orb=(u,o,s,k)=>{for(let i=0;i<4;i++){const a=i*1.571,d=a+.785,e2=a+1.571;q(u,o,u+Math.cos(a)*s,o+Math.sin(a)*s,u+Math.cos(d)*s,o+Math.sin(d)*s,u+Math.cos(e2)*s,o+Math.sin(e2)*s,k)}q(u-.008,o+s,u+.008,o+s,u+.008,o+s+.16,u-.008,o+s+.16,C('#d8b54a'))};
  const t=K%4;if(t==0){pine(-.02,1.12,.62);flake(-L*.36,2.2,.1);flake(L*.36,2.28,.1);orb(L*.36,1.3,.07,RD)}else if(t==1){flake(0,2.1,.2);flake(-L*.14,1.6,.12);flake(L*.13,1.45,.14);pine(L*.36,1.05,.3);pine(-L*.36,1.05,.3)}else if(t==2){orb(-L*.12,2.15,.09,RD);orb(L*.02,1.9,.11,C('#d8a53a'));orb(L*.14,2.2,.08,C('#2f6fb0'));flake(-L*.36,1.4,.11);flake(L*.36,1.4,.11);pine(0,1.05,.4)}else{flake(-L*.1,2.2,.13);flake(L*.12,1.95,.11);flake(0,1.3,.16);orb(-L*.36,2.1,.07,RD);orb(L*.36,2.1,.07,G)}}
 {const hid=(f==2&&(at==656||(at==149&&c<800)))||(f==1&&at==656&&c<280);bx(-L/2-.05,L/2+.05,WZ0-.05,WZ0+.012,ny*.03,hid?-ny*.2:-ny*.42)}bx(-L/2-.03,L/2+.03,WZ0-.04,WZ0+.012,ny*.03,ny*.38,C('#aeb4b6'));
 const p=[P(-L/2,v,y+WZ0),P(L/2,v,y+WZ0),P(L/2,v,y+WZ1),P(-L/2,v,y+WZ1)],flip=(ax=='H')==(ny>0);
 const o=flip?p:[p[1],p[0],p[3],p[2]],q=[o[1],o[0],o[3],o[2]];bin(f,'glassOut').quad(...o);bin(f,'glassIn').quad(...q);
 sills.push({f,x:P(0,0,0)[0],z:P(0,0,0)[2],nx:ax=='H'?0:ny,nz:ax=='H'?ny:0,y:y+WZ0+.012,w:L});
 {const ip=P(0,-ny*1.2,0),px=PX(ip[0]),py=PY(ip[2]),rr=rooms[f].find(q=>px>q.x0&&px<q.x1&&py>q.y0&&py<q.y1);if(rr?.id=='309'){const q=(h0,h1,a,b,c,w=.1)=>{const p=P(-L/2-w,a,y+h0),e=P(L/2+w,b,y+h1);bin(f,'furn').box(p[0],p[1],p[2],e[0],e[1],e[2],c)};q(1.72,2.9,-ny*.352,-ny*.36,C('#efe9da'));q(1.69,1.72,-ny*.345,-ny*.367,C('#d9d3c4'));q(2.86,2.95,-ny*.335,-ny*.4,C('#f4f4f1'),.14)}else if(rr&&['class','office','library','reading','drill','doctor','psych','guard','tech','comp'].includes(rr.type)){const cc=C(['#e6dcc2','#d5dfe6','#ead9c6'][f]),B=bin(f,'furn');for(const s of[-1,1]){let u=s*(L/2+.16);const n=9,dw=.052;for(let i=0;i<n;i++){const v0=-ny*(.355+(i%2)*.05),v1=-ny*(.355+((i+1)%2)*.05),a=P(u,v0,y+.98),d=P(u-s*dw,v1,y+.98),k=cc.map(q=>q*(i%2?.86:1));const A=[a[0],y+2.86,a[2]],D2=[d[0],y+2.86,d[2]];B.quad(a,d,D2,A,k);B.quad(d,a,A,D2,k);u-=s*dw}}const p=P(-L/2-.25,-ny*.385,0),q=P(L/2+.25,-ny*.385,0);B.bar([p[0],y+2.88,p[2]],[q[0],y+2.88,q[2]],.025,.025,C('#7a4a26'))}}
 if(w>16&&w<30&&c!=713&&!(c==829.5||at==132)&&!(f==2&&(at==656||(at==149&&c<800)))){bx(-.6,.6,.18,.72,-ny*.34,-ny*.44,C('#e6e7e4'));for(let i=0;i<9;i++)bx(-.56+i*.135,-.5+i*.135,.2,.7,-ny*.44,-ny*.47,C('#f7f7f5'))}}
const RW=209;// дээвэр рүү гардаг цонхны байрлал
[0,1,2].forEach(f=>{const pl=f==2?poly3:poly,n=pl.length,y=f*H;
 for(let i=0;i<n;i++){const a=pl[i],b=pl[(i+1)%n],p=pl[(i+n-1)%n],q=pl[(i+2)%n],ax=a[1]==b[1]?'H':'V',at=ax=='H'?a[1]:a[0],k=ax=='H'?0:1;
  const s=Math.sign(b[k]-a[k]),ny=ax=='H'?-s:s,cr=(u,v,w)=>(v[0]-u[0])*(w[1]-v[1])-(v[1]-u[1])*(w[0]-v[0])>0;
  const e=TH/2/S,c0=cr(p,a,b),c1=cr(a,b,q);let lo=Math.min(a[k],b[k]),hi=Math.max(a[k],b[k]);const cl=s>0?c0:c1,ch=s>0?c1:c0;
  const ws=windows.filter(w=>w.ax==ax&&w.at==at&&(!w.floors||w.floors.includes(f))).flatMap(w=>w.c.filter(c=>c>lo&&c<hi).map(c=>({c,w:w.w})));
  const ds=f?[]:extDoors.filter(d=>d.ax==ax&&d.at==at&&d.c>lo&&d.c<hi);
  const os=[...ws.map(w=>({a:w.c-w.w/2,b:w.c+w.w/2,z0:WZ0,z1:WZ1})),...ds.map(d=>({a:d.c-d.w/2,b:d.c+d.w/2,z0:0,z1:DH}))];
  if(f==2&&ax=='H'&&at==576)os.push({a:RW-5.5,b:RW+5.5,z0:1.5,z1:2.4});
  wall(bin(f,'ext'),ax,at,lo-(cl?e:0),hi+(ch?e:0),y,y+H,0,ny*TH/2,os);
  wall(bin(f,'wall'),ax,at,lo-(cl?0:e),hi+(ch?0:e),y,y+H,-ny*TH/2,0,os);
  wallCol(ax,at,lo-e,hi+e,y-.1,y+H,TH/2,ds.map(d=>({a:d.c-d.w/2,b:d.c+d.w/2})));
  ax=='H'?stamp(aoW[f],lo-4,at-4,hi+4,at+4,1):stamp(aoW[f],at-4,lo-4,at+4,hi+4,1);
  ws.forEach(w=>win(f,ax,at,w.c,w.w,ny));
  ds.forEach(d=>ax=='H'?addDoor(f,X(d.c),Z(at),1,0,d.w*S,{glass:d.glass,t:TH}):addDoor(f,X(at),Z(d.c),0,1,d.w*S,{t:TH}))}
});

/* ---------- Шал, тааз, дээвэр ---------- */
const stN=[[808,153],[851,153],[851,212],[808,212]],stW=[[136,581],[196,581],[196,623],[136,623]];
const gymP=[[136,235],[322,235],[322,577],[136,577]],hallP=[[660,153],[805,153],[805,265],[759,311],[754,314],[660,314]];
const mainA=[[694,509],[762,509],[762,535],[720,560],[719,535],[694,535]],mainB=[[694,509],[762,509],[762,535],[720,560],[694,560]];
const voids=[[],[gymP,stN,stW,mainA],[hallP,stN,stW,mainB]];
const inP=(p,x,y)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!=(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])r=!r;return r};
const shape=(p,hs)=>{const s=new T.Shape(p.map(q=>new T.Vector2(X(q[0]),-Z(q[1]))));hs.forEach(h=>s.holes.push(new T.Path(h.map(q=>new T.Vector2(X(q[0]),-Z(q[1]))))));return s};
const G=[0,1,2].map(()=>({main:new T.Group(),furn:new T.Group(),ceil:new T.Group(),lab:new T.Group()})),roofG=new T.Group(),outG=new T.Group(),scene=new T.Scene();
G.forEach(g=>scene.add(g.main,g.furn,g.ceil,g.lab));scene.add(roofG,outG);

/* ---------- Зурган бүтэц ---------- */
const aniso=mobile?4:8;
const cv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c};
const tex=(c,rx,ry)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=aniso;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry)}return t};
const speck=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${rnd()<.5?'0,0,0':'255,255,255'},${rnd()*a})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2)}};
const tTile=tex(cv(512,512,(g,w)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=`hsl(34 6% ${84+rnd()*4}%)`;g.fillRect(i*128,j*128,128,128);for(let k=0;k<26;k++){g.fillStyle=`rgba(${rnd()<.5?'255,255,255':'120,118,112'},.05)`;g.beginPath();g.ellipse(i*128+rnd()*128,j*128+rnd()*128,8+rnd()*28,5+rnd()*16,rnd()*3,0,7);g.fill()}}speck(g,w,w,2500,.05);g.strokeStyle='#55534f';g.lineWidth=2.5;for(let i=0;i<=4;i++){g.strokeRect(i*128,-2,0,520);g.strokeRect(-2,i*128,520,0)}}),1/2.4,1/2.4);
const wood=(h,s,l)=>cv(512,512,(g,w)=>{for(let r=0;r<8;r++){let x=-rnd()*200;while(x<512){const L=180+rnd()*160;g.fillStyle=`hsl(${h+rnd()*6} ${s}% ${l+rnd()*9-4}%)`;g.fillRect(x,r*64,L,64);g.strokeStyle='rgba(60,30,10,.10)';g.lineWidth=1;for(let k=0;k<7;k++){const y=r*64+rnd()*64;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+L/3,y+rnd()*8-4,x+L*2/3,y+rnd()*8-4,x+L,y);g.stroke()}g.fillStyle='rgba(50,25,8,.5)';g.fillRect(x,r*64,1.5,64);x+=L}g.fillStyle='rgba(50,25,8,.45)';g.fillRect(0,r*64,512,1.5)}});
const tWood=tex(wood(29,46,60),1/1.6,1/1.6),tWc=tex(cv(256,256,g=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=`hsl(195 18% ${80+rnd()*6}%)`;g.fillRect(i*64,j*64,64,64)}g.strokeStyle='#93a2a6';g.lineWidth=2;for(let i=0;i<=4;i++){g.strokeRect(i*64,-2,0,260);g.strokeRect(-2,i*64,260,0)}}),1/1.2,1/1.2);
const tMat=tex(cv(256,256,g=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#b93a30':'#2a5f9e';g.fillRect(i*128,j*128,128,128);g.strokeStyle='rgba(0,0,0,.35)';g.strokeRect(i*128+1,j*128+1,126,126)}speck(g,256,256,1500,.08)}),1/2,1/2);
const gW=(gymP[1][0]-gymP[0][0])*S,gL=(gymP[2][1]-gymP[1][1])*S;
const tGym=tex(cv(1024,Math.round(1024*gL/gW),(g,w,h)=>{const wd=wood(17,56,62);for(let y=0;y<h;y+=200)for(let x=0;x<w;x+=200)g.drawImage(wd,x,y,200,200);const m=w/gW,cx=w/2,cy=h/2;g.fillStyle='rgba(120,55,25,.10)';g.fillRect(0,0,w,h);
 g.lineWidth=.045*m;g.strokeStyle='rgba(255,255,255,.85)';for(const s of[-1,1]){const y0=s<0?0:h;g.strokeRect(cx-1.83*m,s<0?0:h-5.4*m,3.66*m,5.4*m);g.beginPath();g.arc(cx,y0-s*1.45*m,6.1*m,s<0?0:Math.PI,s<0?Math.PI:2*Math.PI);g.stroke()}
 g.lineWidth=.06*m;g.strokeStyle='#1f8f86';const a=3.05*m,b=6.7*m;g.strokeRect(cx-a,cy-b,2*a,2*b);g.beginPath();for(const k of[-1,1]){g.moveTo(cx+k*2.59*m,cy-b);g.lineTo(cx+k*2.59*m,cy+b);g.moveTo(cx-a,cy+k*1.98*m);g.lineTo(cx+a,cy+k*1.98*m);g.moveTo(cx-a,cy+k*5.94*m);g.lineTo(cx+a,cy+k*5.94*m);g.moveTo(cx,cy+k*1.98*m);g.lineTo(cx,cy+k*b)}g.stroke()}));
const leafCv=(n,fn)=>{const t=tex(cv(256,256,fn));t.anisotropy=4;return t};
const tLeaf=leafCv(0,g=>{for(let i=0;i<150;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*104,x=128+Math.cos(a)*r,y=128+Math.sin(a)*r,l=58+rnd()*42;g.save();g.translate(x,y);g.rotate(rnd()*6.28);g.fillStyle=`hsl(${88+rnd()*18} ${14+rnd()*16}% ${l}%)`;g.beginPath();g.moveTo(0,-13);g.quadraticCurveTo(9,-2,0,13);g.quadraticCurveTo(-9,-2,0,-13);g.fill();g.strokeStyle='rgba(40,60,20,.35)';g.lineWidth=1;g.beginPath();g.moveTo(0,-11);g.lineTo(0,12);g.stroke();g.restore()}});
const tBlade=leafCv(0,g=>{for(let i=0;i<34;i++){const x=20+rnd()*216,h=90+rnd()*150,b=(rnd()-.5)*70;g.fillStyle=`hsl(${70+rnd()*30} ${22+rnd()*18}% ${52+rnd()*36}%)`;g.beginPath();g.moveTo(x-5,256);g.quadraticCurveTo(x+b*.2,256-h*.6,x+b,256-h);g.quadraticCurveTo(x+b*.3+5,256-h*.5,x+6,256);g.fill()}});
const tTwig=leafCv(0,g=>{const br=(x,y,a,l,w)=>{if(l<9)return;const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;g.strokeStyle=`hsl(${24+rnd()*12} ${7+rnd()*7}% ${66+rnd()*20}%)`;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();const n=2+(rnd()<.6);for(let i=0;i<n;i++)br(X,Y,a+(rnd()-.5)*1.3,l*(.6+rnd()*.24),Math.max(1.2,w*.62));if(rnd()<.025){g.fillStyle=`hsl(${24+rnd()*14} 40% ${42+rnd()*18}%)`;g.beginPath();g.ellipse(X,Y,4,8,rnd()*3,0,7);g.fill()}};g.lineCap='round';for(const [x,a] of[[128,-1.57],[96,-1.9],[160,-1.25]])br(x,254,a,58,3.6)});
const tNeedle=leafCv(0,g=>{for(let k=0;k<5;k++){const a=-1.57+(k-2)*.42,x0=128,y0=250,L=150+rnd()*70,dx=Math.cos(a),dy=Math.sin(a);for(let i=0;i<70;i++){const t=i/70,x=x0+dx*L*t,y=y0+dy*L*t,l=30*(1-t*.6);for(const s of[-1,1]){g.strokeStyle=`hsl(${120+rnd()*40} ${16+rnd()*14}% ${60+rnd()*30}%)`;g.lineWidth=2.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+(dx*.6-dy*s)*l,y+(dy*.6+dx*s)*l);g.stroke()}}}});
const tNet=leafCv(0,g=>{for(let i=0;i<420;i++){g.fillStyle=pick(['#20372a','#2f5236','#456b3e','#18261e','#6d8a55']);g.save();g.translate(rnd()*256,rnd()*256);g.rotate(rnd()*6);g.beginPath();g.ellipse(0,0,5+rnd()*9,3+rnd()*6,0,0,7);g.fill();g.restore()}});tNet.wrapS=tNet.wrapT=T.RepeatWrapping;
const tTurf=tex(cv(512,512,(g,w)=>{g.fillStyle='#3f6b34';g.fillRect(0,0,w,w);for(let i=0;i<26000;i++){g.fillStyle=`hsl(${92+rnd()*26} ${26+rnd()*18}% ${20+rnd()*24}%)`;g.fillRect(rnd()*w,rnd()*w,1+rnd(),2+rnd()*3)}}),1/1.6,1/1.6);
const tGrid=tex(cv(256,256,(g,w)=>{g.fillStyle='#e4e4e2';g.fillRect(0,0,w,w);speck(g,w,w,2600,.07);g.strokeStyle='#a3a6a6';g.lineWidth=6;g.strokeRect(0,0,w,w);g.strokeStyle='#fafaf8';g.lineWidth=2;g.strokeRect(5,5,w-10,w-10)}),1,1);
const tPoly=tex(cv(512,512,(g,w)=>{g.fillStyle='#3f93b8';g.fillRect(0,0,w,w);for(let i=0;i<w;i+=5){g.fillStyle='rgba(20,60,85,.16)';g.fillRect(i,0,1.5,w)}for(let i=0;i<60;i++){const x=rnd()*w,y=rnd()*w;for(let k=0;k<55;k++){g.fillStyle=`rgba(22,34,42,${.25+rnd()*.35})`;g.beginPath();g.arc(x+(rnd()+rnd()-1)*60,y+(rnd()+rnd()-1)*46,1+rnd()*4,0,7);g.fill()}}}),1,1);
const tPave=tex(cv(512,512,(g,w)=>{g.fillStyle='#a7a19a';g.fillRect(0,0,w,w);for(let r=0;r<8;r++)for(let c=-1;c<4;c++){g.fillStyle=`hsl(${r%2?20:30} 8% ${60+rnd()*9}%)`;g.fillRect(c*128+(r%2?64:0)+2,r*64+2,124,60)}speck(g,w,w,6000,.1)}),1/2.4,1/2.4);

// Сүүдэрлэгээг бүдгэрүүлж нэг зурагт багтаана
function blur(a,r){const t=new Float32Array(a.length),k=1/(2*r+1);for(let p=0;p<2;p++){for(let y=0;y<AH;y++){let s=0;const o=y*AW;for(let x=-r;x<=r;x++)s+=a[o+Math.max(0,x)];for(let x=0;x<AW;x++){t[o+x]=s*k;s+=a[o+Math.min(AW-1,x+r+1)]-a[o+Math.max(0,x-r)]}}
 for(let x=0;x<AW;x++){let s=0;for(let y=-r;y<=r;y++)s+=t[Math.max(0,y)*AW+x];for(let y=0;y<AH;y++){a[y*AW+x]=s*k;s+=t[Math.min(AH-1,y+r+1)*AW+x]-t[Math.max(0,y-r)*AW+x]}}}return a}
const aoData=new Uint8Array(AW*AH*4),aoTex=new T.DataTexture(aoData,AW,AH);aoTex.magFilter=aoTex.minFilter=T.LinearFilter;

/* Тэнгэр ба ойлтын зураглал */
const sky=new T.Mesh(new T.SphereGeometry(500,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:{t:WX.t,storm:WX.storm,flash:WX.flash,snow:WX.snow,nt:NT.uNt,sd:{value:new T.Vector3(-32,42,66).normalize()}},vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;uniform float t,storm,flash,snow;uniform vec4 nt;uniform vec3 sd;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
 void main(){vec3 d=normalize(v);float y=max(d.y,0.),sn=max(dot(d,sd),0.);vec3 c=mix(vec3(.80,.89,.94),vec3(.14,.40,.76),pow(y,.5));c+=vec3(1.,.85,.6)*(pow(sn,350.)*1.2+pow(sn,12.)*.16)*(1.-storm);
 vec2 p=d.xz/(y+.14)*1.15+t*vec2(.006,.003)*(1.+storm*3.);float f=fb(p),g=fb(p+sd.xz*.12);float cv=smoothstep(mix(.50,.18,storm),mix(.78,.5,storm),f)*smoothstep(0.,.16,y+storm*.1);
 c=mix(c,mix(vec3(.90,.88,.86),vec3(.52,.66,.82),pow(y,.45))+vec3(1.,.9,.72)*(pow(sn,220.)*1.2+pow(sn,8.)*.22),snow*(1.-storm*.6));float sh=clamp(.5+(f-g)*4.,0.,1.);vec3 cl=mix(mix(vec3(.72,.77,.83),vec3(1.),sh),mix(vec3(.17,.20,.24),vec3(.42,.46,.50),sh*.7+f*.4),storm);c=mix(c,vec3(.47,.52,.56),storm*.85);c=mix(c,cl,cv*mix(.92,.95,storm));if(nt.x>0.){vec3 nc=mix(vec3(.030,.042,.085),vec3(.006,.010,.030),pow(y,.5));vec3 sq=d*90.,sc=floor(sq);float hs=fract(sin(dot(sc,vec3(12.99,78.23,37.72)))*43758.55);nc+=step(.985,hs)*smoothstep(.42,.05,length(fract(sq)-.5))*(1.-cv)*(1.-storm)*vec3(.8,.88,1.)*smoothstep(0.,.12,y);vec3 md=normalize(vec3(-.45,.42,-.79));float mn=dot(d,md);nc+=vec3(.95,.93,.80)*smoothstep(.9988,.9991,mn)+vec3(.20,.24,.34)*pow(max(mn,0.),90.)+vec3(.05,.06,.10)*pow(max(mn,0.),8.);nc=mix(nc,vec3(.030,.036,.055)+vec3(.10,.11,.15)*pow(max(mn,0.),6.),cv*.85);c=mix(c,nc,nt.x);}c+=flash*vec3(.45,.48,.6)*(.4+f);gl_FragColor=vec4(c,1.);}`}));
sky.renderOrder=-10;sky.frustumCulled=false;
let envSky=null,envIn=null;if(!lite){const pm=new T.PMREMGenerator(R),a=new T.Scene();a.add(sky);const g=new T.Mesh(new T.CircleGeometry(400,24),new T.MeshBasicMaterial({color:'#6d6353'}));g.rotation.x=-Math.PI/2;g.position.y=-6;a.add(g);envSky=pm.fromScene(a,0,.1,1000).texture;
 // Дотоод ойлт: таазны чийдэн, цонхны гэрэл
 const b=new T.Scene(),bx=(x,y,z,w,h,d,c,k=1)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)}));m.position.set(x,y,z);b.add(m)};b.background=new T.Color('#77736a');bx(0,5.2,0,30,.1,30,'#a9a59c');for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)bx(i*3,5,j*3,1.3,.1,.4,'#fff6e0',5);for(let i=-3;i<4;i++){bx(i*3,1.6,12,1.9,2.6,.1,'#d8ecff',3.2);bx(i*3,1.6,-12,1.9,2.6,.1,'#cfe2f2',2)}envIn=pm.fromScene(b,.02,.1,100).texture;pm.dispose()}
if(lite||cl){const m=sky.material;m.depthTest=true;m.needsUpdate=true;sky.renderOrder=50;m.vertexShader='varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.999999;}';if(lite){m.uniforms.uN={value:null};
 m.fragmentShader=m.fragmentShader.replace(/float h\(vec2 p\)[\s\S]*?return s;}/,'uniform sampler2D uN;float fb(vec2 p){return texture2D(uN,p/64.).r*.5+texture2D(uN,p/27.+.3).r*.27+texture2D(uN,p/12.+.6).r*.15+texture2D(uN,p/5.).r*.08;}')}}
scene.add(sky);

/* ---------- Материал ---------- */
const fType={class:'class',office:'class',tech:'class',comp:'class',library:'class',reading:'class',doctor:'wc',wc:'wc',wc2:'wc',shower:'wc',kitchen:'wc',psych:'class',change:'wc',mat:'mat',gym:'gym',stage:'class',music:'class',store:'class',archive:'class',guard:'class',electric:'wc',studio:'class',drill:'class'};

const uAO={value:aoTex},litData=new Uint8Array(AW*AH*4).fill(150),litTex=new T.DataTexture(litData,AW,AH);litTex.magFilter=litTex.minFilter=T.LinearFilter;
const U={uLit:{value:litTex},uLed:{value:new T.Vector3()},uRefl:{value:null},uRM:{value:new T.Matrix4()},uRK:{value:0},uRY:{value:0}};
// Бүсийн зураглал: 40 өрөө, 80 коридор, 100 төв шат, 120 үүдний танхим, 160 спорт заал, 200 урлаг заал, 240 ариун цэвэр
const zd=new Uint8Array(AW*AH*4);for(let f=0;f<3;f++)for(let j=0;j<AH;j++)for(let i=0;i<AW;i++){const px=i+AX+.5,py=j+AY+.5;let c=80;if(rooms[f].some(q=>/^Э(м|р)эгтэй$/.test(q.id)&&px>q.x0-2.7&&px<q.x1+2.7&&py>q.y0-2.7&&py<q.y1-1))c=250;else if(f&&inP(hallP,px,py))c=200;else if(f<2&&inP(gymP,px,py))c=160;else if((px>621&&px<(f?700:697)&&py>557.5&&py<587)||(px>692&&px<(f?700:697)&&py>536&&py<587))c=85;else if(px>619.5&&px<676&&py>545.2&&py<=557.6)c=85;else if(px>675&&px<692.5&&py>541&&py<557.6)c=250;else if(px>692&&px<766&&py>506&&py<563)c=100;else if(!f&&px>714.5&&px<799&&py>625)c=120;else{const q=rooms[f].find(q=>px>q.x0-1.5&&px<q.x1+1.5&&py>q.y0-1.5&&py<q.y1+1.5);if(q&&/^Э(м|р)эгтэй$/.test(q.id))c=250;else if(q&&fType[q.type])c=['wc','shower','kitchen','change'].includes(q.type)?240:40}zd[(j*AW+i)*4+f]=c}
const zT=new T.DataTexture(zd,AW,AH);zT.magFilter=zT.minFilter=T.NearestFilter;zT.needsUpdate=true;const uZ={value:zT};
// Хөнгөн горимын материал: гэрлийг оройн цэгт бодож, сүүдрийг нэг удаагийн уншилтаар авна
const LU={uHs:{value:new T.Color()},uHg:{value:new T.Color()},uSun:{value:new T.Color()},uSd:{value:new T.Vector3(0,1,0)},uSh:{value:null},uSM:{value:new T.Matrix4()},uSO:{value:0}};
const nTex=(()=>{const n=256,d=new Uint8Array(n*n*4);for(let i=0;i<d.length;i++)d[i]=Math.random()*256;const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})(),uN={value:nTex};
if(lite)sky.material.uniforms.uN.value=cloudTex();
const LBODY={paint:'',flat:'',plain:'',leaf:'',
 ext:`float n=ns(vW.xz*9.+vW.y*7.);diffuseColor.rgb=vW.y<7.2?vec3(.016,.205,.200):vec3(.68,.215,.055);if(vW.y<.45)diffuseColor.rgb=vec3(.10,.11,.12);diffuseColor.rgb*=.86+.24*n;`,
 grd:`float na=ns(vW.xz*.35),nb=ns(vW.xz*1.7),nc=ns(vW.xz*6.);diffuseColor.rgb*=.7+.25*na+.35*nc;float pd=smoothstep(.5,.7,na*.6+nb*.4)*wet;diffuseColor.rgb*=1.-.42*wet;{vec3 k=diffuseColor.rgb;float sa=(max(k.r,max(k.g,k.b))-min(k.r,min(k.g,k.b)))/max(k.g,.02),cv=mix(.22,.95,smoothstep(.12,.42,sa)),sc=smoothstep(1.02-cv,1.3-cv,na*.5+nb*.32+nc*.18+.12)*snow;diffuseColor.rgb=mix(k*(1.-.12*snow),vec3(.76,.81,.88)*(.93+.12*nb),sc*.94);}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.20,.24),pd*.6);`};
function liteMat(kind,o){o={...o};for(const k of['roughness','metalness','envMap','envMapIntensity'])delete o[k];const em=new T.Color(o.emissive||0);delete o.emissive;const m=new T.MeshBasicMaterial(o),inRoom=['paint','flat'].includes(kind);
 m.onBeforeCompile=s=>{NTU(s,m);Object.assign(s.uniforms,LU,{uAO,uZ,uN,snow:WX.snow,wet:WX.wet,wt:WX.t,storm:WX.storm,rn:WX.rain},U);
  const lq=`(P0.xz+N0.xz*.24)/${S}+vec2(${(510-AX).toFixed(1)},${(420-AY).toFixed(1)})`;
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 vW,vN,vL;varying vec4 vS;uniform vec3 uHs,uHg,uSd;uniform mat4 uSM;uniform float wt,storm;uniform sampler2D uLit;`).replace('#include <begin_vertex>','#include <begin_vertex>\n'+(kind=='leaf'?'float sw=(.02+.05*storm)*min(transformed.y,4.);transformed.x+=sin(wt*(1.3+storm*2.)+position.x*.7+position.z)*sw*.5;':'')).replace('#include <project_vertex>',`#include <project_vertex>
mat4 M0=modelMatrix;
#ifdef USE_INSTANCING
M0=modelMatrix*instanceMatrix;
#endif
vec3 P0=(M0*vec4(transformed,1.)).xyz,N0=normalize(mat3(M0)*normal);vW=P0;vN=N0;
${o.side===T.BackSide?'N0=-N0;':''}vL=mix(uHg,uHs,.5*N0.y+.5)+vec3(.42)*max(dot(N0,vec3(.894,.215,-.393)),0.)+vec3(.19,.2,.22)*max(dot(N0,vec3(-.696,.174,-.696)),0.);
${inRoom?`if(P0.y<10.9){vec3 l3=texture2D(uLit,(${lq})/vec2(${AW}.,${AH}.)).rgb;float fi=floor((P0.y+.1)/3.6);vL*=(fi<.5?l3.r:fi<1.5?l3.g:l3.b)*1.7;}`:''}
vL*=.3183;vS=vec4((uSM*vec4(P0+N0*.06,1.)).xyz,max(dot(N0,uSd),0.)*.3183);`);
  s.vertexShader=s.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\n#if defined(USE_COLOR)&&!defined(USE_INSTANCING)\nvColor.rgb*=vColor.rgb;\n#endif');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
#include <packing>
varying vec3 vW,vN,vL;varying vec4 vS;uniform vec3 uSun;uniform sampler2D uSh,uN,uAO,uZ,uLit;uniform float uSO,snow,wet;uniform vec3 uLed;
vec3 lin(float r,float g,float b){return pow(vec3(r,g,b),vec3(2.2));}float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float ns(vec2 p){return texture2D(uN,p/256.).r;}
float zone(vec2 p,float fi){vec2 q=(p/${S}+vec2(${(510-AX).toFixed(1)},${(420-AY).toFixed(1)}))/vec2(${AW}.,${AH}.);vec3 z=texture2D(uZ,q).rgb*255.;return fi<.5?z.r:fi<1.5?z.g:z.b;}`)
   .replace('#include <color_fragment>','#include <color_fragment>\n'+(LBODY[kind]??BODY(kind)))
   .replace('#include <opaque_fragment>',`float sh=0.;if(vS.w>.001&&uSO>0.){if(vS.x<0.||vS.x>1.||vS.y<0.||vS.y>1.)sh=1.;else{vec2 q=vS.xy*2048.-.5,b=floor(q),w=q-b;b=(b+.5)/2048.;const float e=1./2048.;float z=vS.z-.0012;vec4 d=vec4(step(z,unpackRGBAToDepth(texture2D(uSh,b))),step(z,unpackRGBAToDepth(texture2D(uSh,b+vec2(e,0.)))),step(z,unpackRGBAToDepth(texture2D(uSh,b+vec2(0.,e)))),step(z,unpackRGBAToDepth(texture2D(uSh,b+vec2(e,e)))));sh=mix(mix(d.x,d.y,w.x),mix(d.z,d.w,w.x),w.y);}}
outgoingLight=diffuseColor.rgb*(vL+uSun*vS.w*sh)+vec3(${em.r.toFixed(4)},${em.g.toFixed(4)},${em.b.toFixed(4)});\n#include <opaque_fragment>`)};
 m.userData.sq=true;m.customProgramCacheKey=()=>'L'+kind+em.getHex();return m}
function cloudTex(){const n=64,d=new Uint8Array(n*n*4);for(let i=0;i<d.length;i++)d[i]=Math.random()*256;const g=(x,y)=>d[((y&63)*64+(x&63))*4],N=256,o=new Uint8Array(N*N*4),f=t=>t*t*(3-2*t);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/4,v=y/4,i=u|0,j=v|0,a=f(u-i),b=f(v-j),k=(y*N+x)*4;o[k]=o[k+1]=o[k+2]=(g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b;o[k+3]=255}const t=new T.DataTexture(o,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
const plain=o=>lite?liteMat('plain',o):new T.MeshLambertMaterial(o);
const bodies=()=>{
 const fl='float fi=floor((vW.y+.1)/3.6),ly=vW.y-fi*3.6;';
 const ao=`vec2 q=(vW.xz/${S}+vec2(${(510-AX).toFixed(1)},${(420-AY).toFixed(1)}))/vec2(${AW}.,${AH}.);vec3 a3=texture2D(uAO,q).rgb;float ao=fi<.5?a3.r:fi<1.5?a3.g:a3.b;`;
 const lit=(o,x)=>`{vec2 lq=(vW.xz${o}/${S}+vec2(${(510-AX).toFixed(1)},${(420-AY).toFixed(1)}))/vec2(${AW}.,${AH}.);vec3 l3=texture2D(uLit,lq).rgb;float lf=(fi<.5?l3.r:fi<1.5?l3.g:l3.b)*1.7;${x}}`,LDP='vec3('+[X(698.5),H+2.3,Z(296)].map(v=>v.toFixed(2)).join()+')',led=`if(fi>.5&&fi<1.5&&zone(vW.xz+vN.xz*.17,fi)>170.){vec3 dl=${LDP}-vW;float d2=dot(dl,dl);dl/=sqrt(d2);diffuseColor.rgb+=(diffuseColor.rgb*.8+.03)*uLed*max(dot(normalize(vN),dl)*.8+.2,0.)*max(dl.z*.85+.15,0.)*3.2/(d2*.35+1.6);}`;
 const body={
  wall:`${fl}vec3 cw=lin(.96,.95,.92);float z=zone(vW.xz+vN.xz*.17,fi),sk=0.;vec3 c;
   if(z<60.){vec3 t=fi<.5?lin(.95,.80,.62):fi<1.5?lin(.66,.82,.78):lin(.70,.82,.86);c=mix(cw,t,smoothstep(1.21,1.2,ly));c*=1.-.35*smoothstep(.015,0.,abs(ly-1.21));if(ly<.09)c=lin(.55,.42,.30);}
   else if(z<90.){c=fi<.5?lin(.945,.635,.375):fi<1.5?lin(.53,.75,.68):lin(.545,.735,.68);if(ly<.1)c=fi<.5?lin(.50,.73,.67):lin(.93,.70,.45);if(z>82.){c=ly<1.22?lin(.79,.755,.69):c;c=mix(c,cw,smoothstep(.022,.014,abs(ly-1.22)));if(ly<.1)c=cw;}sk=.06;}
   else if(z<110.){c=lin(.93,.60,.33);float h0=vW.y-3.6*floor(vW.y/3.6);float b=1.25;c=ly<b?lin(.80,.76,.69):c;c*=1.-.3*smoothstep(.02,0.,abs(ly-b));sk=.05;}
   else if(z<130.){float a=vW.x+vW.z;float b=.95+.55*sin(a*.42+1.2);vec3 lo=mix(lin(.17,.47,.70),lin(.60,.80,.42),step(.35,sin(a*.42+2.6)));c=ly<b?lo:lin(.945,.61,.33);c=mix(c,cw,smoothstep(.06,.045,abs(ly-b)));if(ly<.08)c=lin(.35,.36,.38);sk=.06;}
   else if(z<170.){c=vW.y<2.62?lin(1.,.56,.40):cw;if(abs(vN.x)>.5&&vW.y<2.62){float pd=mod(vW.z-(${Z(311).toFixed(2)})+2.368,4.736)-2.368;if(abs(pd+(vW.y-1.3)*.34*sin(floor((vW.z-(${Z(311).toFixed(2)})+2.368)/4.736)*2.4+1.))<.4)c=lin(.50,.74,.95);}}
   else if(z<210.){float h=vW.y-3.6;c=h<.9?lin(.80,.62,.42)*(.86+.14*step(.06,fract(h*5.)))*(.9+.2*ns(vec2((vW.x+vW.z)*1.5,h*24.))):h<2.76?lin(.74,.87,.70):h<3.32?lin(.90,.56,.40):lin(.91,.82,.48);if(h<.06)c=lin(.45,.32,.2);c*=.95+.1*ns(vec2((vW.x+vW.z)*30.,h*30.));ly=1.8;}
   else if(z>245.){vec2 q=vec2(vW.x+vW.z,ly)/vec2(.62,.31);vec2 g=abs(fract(q)-.5);c=ly<2.17?lin(.90,.855,.79)*(.965+.07*hh(floor(q))):lin(.93,.925,.90);if(ly<2.17)c*=1.-.3*smoothstep(.482,.492,max(g.x-.004,g.y-.012));}
   else {c=ly<1.8?lin(.88,.93,.95):cw;vec2 g=fract(vec2((vW.x+vW.z)*4.,ly*4.));if(ly<1.8)c*=1.-.18*step(.94,max(g.x,g.y));}
   float wn=ns(vec2((vW.x+vW.z)*2.2,vW.y*2.2));c*=(.95+.08*wn)*(z<170.?1.22:1.12);
   diffuseColor.rgb=c;diffuseColor.rgb*=(1.-.16*exp(-ly*3.))*(1.-.16*exp(-abs(3.4-ly)*3.));${lit('+vN.xz*.24','lf=mix(lf,1.,.25*smoothstep(1.6,3.4,ly));diffuseColor.rgb*=lf;')}${led}`,
  hfloor:`${fl}${ao}float z=zone(vW.xz,fi);vec2 ti=floor(vW.xz/.6);vec3 gy=vec3(.47,.49,.51),wt=vec3(1.02,1.,.96),dk=vec3(.24,.245,.25);vec3 c=gy;
   if(fi>1.5)c=gy*1.12;else if(z>90.||(vW.x>${X(699).toFixed(2)}&&vW.z>${Z(506).toFixed(2)})){float b=mod(ti.x+ti.y,8.);c=b<2.?dk:wt;}else{float d=vW.x>${X(806).toFixed(2)}?abs(vW.x-${X(830).toFixed(2)}):abs(vW.z-${Z(602).toFixed(2)});c=d<.3?wt:gy;}
   c*=.93+.14*hh(ti+fi*7.);diffuseColor.rgb*=c;diffuseColor.rgb*=1.-.5*ao;${lit('','diffuseColor.rgb*=lf;')}`,
  epaint:`float sn=snow*smoothstep(.3,.7,vN.y)*step(.25,vW.y)*(.7+.3*ns(vW.xz*1.4));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.85,.92),sn);`,
  floor:`${fl}${ao}diffuseColor.rgb*=1.-.62*ao;${lit('+vN.xz*.24','diffuseColor.rgb*=lf;')}${led}`, ceil:`${fl.replace('+.1','-.3')}${ao}diffuseColor.rgb*=1.-.3*ao;${lit('','diffuseColor.rgb*=mix(1.,lf,.45);')}`,
  ext:`float n=ns(vW.xz*9.+vW.y*7.)*.5+ns(vec2(vW.x+vW.z,vW.y)*1.3)*.5;diffuseColor.rgb=vW.y<7.2?vec3(.016,.205,.200):vec3(.68,.215,.055);if(vW.y<.45)diffuseColor.rgb=vec3(.10,.11,.12);float st=ns(vec2((vW.x+vW.z)*1.1,vW.y*.12));diffuseColor.rgb*=(.84+.3*n)*(1.-.25*exp(-vW.y*1.5))*(1.-.22*smoothstep(.55,.9,st))*(1.-.28*wet*(.5+st));`,
  paint:`${fl}{vec3 k=diffuseColor.rgb;float wd=smoothstep(1.35,1.9,k.r/max(k.g,.01))*smoothstep(1.3,1.8,k.g/max(k.b,.01))*smoothstep(3.6,2.6,k.r/max(k.g,.01))*(1.-smoothstep(.72,.82,k.r));vec2 gq=abs(vN.y)>.6?vec2(vW.x*2.2,vW.z*46.):vec2(vW.y*2.2,(vW.x+vW.z)*46.);float ga=max(fwidth(gq.x),fwidth(gq.y));wd*=1.-smoothstep(.25,.8,ga);diffuseColor.rgb*=1.+wd*(.26*(ns(gq)-.5)+.16*(1.-smoothstep(.08,.26,ga))*(ns(gq*vec2(2.,3.1))-.5));}${lit('+vN.xz*.24','diffuseColor.rgb*=lf;')}${led}`,grd:`float n=ns(vW.xz*.06)*.3+ns(vW.xz*.7)*.3+ns(vW.xz*6.)*.22+hh(floor(vW.xz*34.))*.18;diffuseColor.rgb*=.66+.68*n;float pd=smoothstep(.55,.82,ns(vW.xz*.42)*.62+ns(vW.xz*1.3+5.)*.26+ns(vW.xz*4.)*.12)*wet*smoothstep(95.,30.,distance(cameraPosition,vW));diffuseColor.rgb*=1.-.42*wet;{vec3 k=diffuseColor.rgb;float sa=(max(k.r,max(k.g,k.b))-min(k.r,min(k.g,k.b)))/max(k.g,.02);float cv=mix(.22,.95,smoothstep(.12,.42,sa));float m=ns(vW.xz*.35)*.5+ns(vW.xz*1.7)*.3+ns(vW.xz*7.)*.2;float sc=smoothstep(1.02-cv,1.3-cv,m+.12)*snow;diffuseColor.rgb=mix(k*(1.-.12*snow),vec3(.74,.79,.86)*(.93+.12*ns(vW.xz*3.)),sc*.94);}`,flat:`${fl}${lit('+vN.xz*.24','diffuseColor.rgb*=lf;')}`,leaf:'',plain:''};return body}
const BODY=k=>bodies()[k].replace(/if\(fi>\.5&&fi<1\.5&&zone\(vW\.xz\+vN[^}]*\}/g,'');
function mat(kind,o={},K=T.MeshLambertMaterial){if(lite)return liteMat(kind,o);const m=new K(o);m.onBeforeCompile=s=>{NTU(s,m);s.uniforms.uN=uN;s.uniforms.uAO=uAO;Object.assign(s.uniforms,U);s.uniforms.uZ=uZ;s.uniforms.snow=WX.snow;s.uniforms.wet=WX.wet;s.uniforms.wt=WX.t;s.uniforms.storm=WX.storm;s.uniforms.rn=WX.rain;
 if(kind=='leaf'){s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat sw=(.02+.05*storm)*min(transformed.y,4.);transformed.x+=sin(wt*(1.3+storm*2.)+position.x*.7+position.z)*sw*.5+sin(wt*5.+position.y*4.+position.x*3.)*.012*(1.+storm*2.);transformed.z+=cos(wt*1.1+position.x)*sw*.35;').replace('#include <common>','#include <common>\nuniform float wt,storm;');s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')}
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec3 vN;').replace('#include <project_vertex>','#include <project_vertex>\nvN=mat3(modelMatrix)*normal;\n#ifdef USE_INSTANCING\nvN=mat3(modelMatrix)*mat3(instanceMatrix)*normal;vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvW=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif\n');
 const head=`#include <common>\nvarying vec3 vW;varying vec3 vN;uniform sampler2D uAO;uniform sampler2D uZ;uniform sampler2D uLit;uniform vec3 uLed;uniform sampler2D uRefl;uniform mat4 uRM;uniform float uRK,uRY;uniform float snow;vec3 lin(float r,float g,float b){return pow(vec3(r,g,b),vec3(2.2));}float zone(vec2 p,float fi){vec2 q=(p/${S}+vec2(${(510-AX).toFixed(1)},${(420-AY).toFixed(1)}))/vec2(${AW}.,${AH}.);vec3 z=texture2D(uZ,q).rgb*255.;return fi<.5?z.r:fi<1.5?z.g:z.b;}uniform float wet,wt,rn;float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}${cl?'uniform sampler2D uN;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(uN,(i+f+.5)/256.,0.).r;}':'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}'}`;
 const body=bodies()[kind];
 s.fragmentShader=s.fragmentShader.replace('#include <common>',head).replace('#include <color_fragment>','#include <color_fragment>\n'+body);
 if(kind=='wall'&&!lite&&!cl)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n{float dk=smoothstep(9.,1.,length(vViewPosition));vec2 e=vec2((vW.x+vW.z)*46.,vW.y*46.);vec3 dn=vec3(ns(e),ns(e+13.7),ns(e+29.3))-.5;normal=normalize(normal+(viewMatrix*vec4(dn,0.)).xyz*dk*.32);}`);
 if((kind=='hfloor'||kind=='floor')&&!lite)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`if(uRK>0.&&abs(vW.y-uRY)<.04){vec4 rp=uRM*vec4(vW,1.);vec2 ru=rp.xy/rp.w+(vec2(ns(vW.xz*7.),ns(vW.zx*7.+9.))-.5)*.005;vec3 rc=vec3(0.);float ds=clamp(rp.w*.0+.0035,0.,.01);for(int i=0;i<9;i++){vec2 o=vec2(float(i%3)-1.,float(i/3)-1.);rc+=min(texture2D(uRefl,ru+o*vec2(ds*.6,ds*1.5)).rgb,vec3(3.));}rc/=9.;float cv=clamp(normalize(cameraPosition-vW).y,0.,1.);float fr=${kind=='hfloor'?'.10+.62':'.06+.44'}*pow(1.-cv,2.6);outgoingLight=mix(outgoingLight,rc,fr);}\n#include <opaque_fragment>`);
 if(kind=='ext'||kind=='grd')s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n{float dk=smoothstep(26.,3.,length(vViewPosition));vec3 q=vW*${kind=='ext'?'38.':'16.'};vec2 e=${kind=='ext'?'vec2(q.x+q.z,q.y)':'q.xz'};vec3 dn=vec3(ns(e),ns(e+13.7),ns(e+29.3))-.5;normal=normalize(normal+(viewMatrix*vec4(dn,0.)).xyz*dk*${kind=='ext'?'.55':'.8'});}`);
 if(kind=='grd')s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`{vec3 vv=normalize(cameraPosition-vW);float fr=pow(1.-clamp(vv.y,0.,1.),3.);vec2 rp=vW.xz*9.+wt*3.;float rip=(ns(rp)-ns(rp.yx+4.))*rn*.25;outgoingLight=mix(outgoingLight,vec3(.17,.20,.24)*(1.+rip),clamp(pd*(.3+.65*fr)+wet*fr*.3,0.,.9));}\n#include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>kind+(K==T.MeshStandardMaterial?'s':'');return m}
const D=T.DoubleSide,M={wall:mat('wall'),ext:mat('ext'),paint:mat('paint',{vertexColors:true,roughness:.5,envMap:envIn,envMapIntensity:.22},T.MeshStandardMaterial),hall:mat('hfloor',{map:tTile,shadowSide:D,roughness:0.3,envMap:envIn,envMapIntensity:.3},T.MeshStandardMaterial),
 class:mat('floor',{map:tWood,roughness:0.42,envMap:envIn,envMapIntensity:.5},T.MeshStandardMaterial),wc:mat('floor',{map:tWc,roughness:0.26,envMap:envIn,envMapIntensity:.5},T.MeshStandardMaterial),mat:mat('floor',{map:tMat}),gym:mat('floor',{map:tGym,roughness:0.24,envMap:envIn,envMapIntensity:.5},T.MeshStandardMaterial),ceil:mat('ceil',{color:'#f8f8f5',emissive:'#a3a29d',side:T.BackSide,shadowSide:D}),
 lamp:new T.MeshBasicMaterial({color:'#fffdf2'}),sign:null,flatS:0,epaint:mat('epaint',{vertexColors:true}),soft:mat('paint',{vertexColors:true}),glow:(()=>{const m=new T.MeshBasicMaterial({vertexColors:true});if(lite)m.onBeforeCompile=s=>{NTU(s,m);s.vertexShader=s.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb*=vColor.rgb;')};return m})(),
 twig:mat('leaf',{map:tTwig,alphaTest:.42,side:T.DoubleSide,vertexColors:true}),fir:mat('leaf',{map:tNeedle,alphaTest:.4,side:T.DoubleSide,vertexColors:true}),net:plain({map:tNet,alphaTest:.5,side:T.DoubleSide}),turf:plain({map:tTurf}),grid:plain({map:tGrid,emissive:'#5a5a58'}),
 poly:plain({map:tPoly,transparent:true,opacity:.86,side:T.DoubleSide,emissive:'#0d3c4e',depthWrite:false}),mirror:lite?plain({color:'#a9b9bd'}):new T.MeshStandardMaterial({color:'#dfe9ec',metalness:1,roughness:.03,envMap:envIn,envMapIntensity:1.5}),
 glassOut:lite?new T.MeshBasicMaterial({color:'#8fb2c4',transparent:true,opacity:.42,depthWrite:false}):new T.MeshStandardMaterial({color:'#a9c4d2',metalness:1,roughness:.04,envMap:envSky,envMapIntensity:.95,transparent:true,opacity:.5,depthWrite:false}),leaf:mat('leaf',{map:tLeaf,alphaTest:.45,side:T.DoubleSide,vertexColors:true}),grass:mat('leaf',{map:tBlade,alphaTest:.4,side:T.DoubleSide,vertexColors:true}),car:lite?plain({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.25,envMap:envSky,envMapIntensity:.7}),glassIn:new T.MeshBasicMaterial({color:'#dff0f7',transparent:true,opacity:.08,depthWrite:false}),
 roof:plain({color:'#8d979b'}),pave:plain({map:tPave})};
for(const k of['class','wc','mat','gym']){M[k].polygonOffset=true;M[k].polygonOffsetFactor=-2;M[k].polygonOffsetUnits=-2}

const add=(g,geo,m,cast=true,rec=true)=>{const o=new T.Mesh(geo,m);o.castShadow=cast;o.receiveShadow=rec;g.add(o);return o};
[0,1,2].forEach(f=>{let g=new T.ShapeGeometry(shape(f==2?poly3:poly,voids[f]));g.rotateX(-Math.PI/2);g.translate(0,f*H+.001,0);add(G[f].main,g,M.hall);
 g=new T.ShapeGeometry(shape(f==2?poly3:poly,f==2?[]:voids[f+1]));g.rotateX(-Math.PI/2);g.translate(0,f*H+CL,0);add(G[f].ceil,g,M.ceil);
 if(f)for(const v of voids[f]){if(v==gymP||v==hallP)continue;v.forEach((a,i)=>{const b=v[(i+1)%v.length];bin(f,'paint').bar([X(a[0]),f*H-.1,Z(a[1])],[X(b[0]),f*H-.1,Z(b[1])],.06,.2,C('#d8d5cc'))})}});
{const o=TH/2/S+5,b=bin('roof','paint'),BR=C('#43302f'),EV=C('#d9d6cc');
 const ex=(p,y,h)=>{const n=p.length,q=p.map((b,i)=>{const a=p[(i+n-1)%n],c=p[(i+1)%n],u=[Math.sign(b[0]-a[0]),Math.sign(b[1]-a[1])],v=[Math.sign(c[0]-b[0]),Math.sign(c[1]-b[1])];return[b[0]+o*(u[1]+v[1]),b[1]-o*(u[0]+v[0])]});
  const g=new T.ExtrudeGeometry(shape(q,[]),{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,y,0);add(roofG,g,M.roof)};
 ex(poly3,3*H,.16);ex([[132,231],[325.5,231],[325.5,570],[132,570]],2*H,.16);
 // Хүрэн шовх дээвэр: бүх налуу ижил тул огтлолцол нь зөв гарна
 const hip=(x0,y0,x1,y1,y,sl,c)=>{x0=X(x0-o);x1=X(x1+o);y0=Z(y0-o);y1=Z(y1+o);const w=x1-x0,d=y1-y0,L=w>=d,k=Math.min(w,d)/2,h=y+k*sl,m=[(x0+x1)/2,(y0+y1)/2],a=L?[x0+k,h,m[1]]:[m[0],h,y0+k],e=L?[x1-k,h,m[1]]:[m[0],h,y1-k],n1=[x0,y,y0],n2=[x1,y,y0],s1=[x0,y,y1],s2=[x1,y,y1],t=q=>c.map(v=>v*q);
  if(L){b.quad(s1,s2,e,a,c);b.quad(n2,n1,a,e,t(.9));b.quad(n1,s1,a,a,t(.95));b.quad(s2,n2,e,e,t(.95))}else{b.quad(n1,s1,e,a,t(.95));b.quad(s2,n2,a,e,t(.95));b.quad(s1,s2,e,e,c);b.quad(n2,n1,a,a,t(.9))}};
 const y=3*H+.16;hip(325.5,504.5,883.5,698,y,.24,BR);hip(213.5,576,460,698,y,.24,BR);hip(132,576,300,627,y,.24,BR);hip(732.5,149,926.5,620,y,.24,BR);hip(656,149,840,317.5,y,.24,BR);
 hip(132,231,325.5,570,2*H+.16,.1,C('#c9cbca'));b.box(X(228),2*H+.2,Z(231),X(243),2*H+.95,Z(560),C('#c9764a'));
 for(const x of[300,470,640])b.box(X(x),3*H+.6,Z(600)-.35,X(x)+.6,3*H+2.5,Z(600)+.35,C('#a89c90'))}
/* Дээвэр рүү гардаг жижиг цонх, шат, дээврийн хашлага */
const RO=TH/2/S+5,roofY=(x,z)=>2*H+.16+.1*Math.max(0,Math.min(x-X(132-RO),X(325.5+RO)-x,z-Z(231-RO),Z(570+RO)-z)),onRoofP=(px,py)=>px>124&&px<333&&py>223&&py<575.9;
{const B=bin(2,'paint'),x=X(RW),hw=.407,z=Z(576),zi=z+TH/2,zo=z-TH/2,y=2*H,a=y+1.5,e=y+2.4,W=C('#f1f1ec'),ST=C('#7fa89c'),SD=C('#5f8379');
 for(const s of[-1,1])B.box(Math.min(x+s*hw,x+s*(hw-.05)),a,z-.05,Math.max(x+s*hw,x+s*(hw-.05)),e,z+.05,W);B.box(x-hw,e-.05,z-.05,x+hw,e,z+.05,W);B.box(x-hw,a,z-.05,x+hw,a+.04,z+.05,W);
 B.box(x-hw-.06,a-.04,z-.02,x+hw+.06,a+.012,zi+.07,W);B.box(x-hw-.04,a-.04,zo-.08,x+hw+.04,a+.01,z,C('#aeb4b6'));
 for(const s of[-1,1])B.box(x+s*(hw+.035)-.035,a-.04,zi,x+s*(hw+.035)+.035,e+.07,zi+.02,W);B.box(x-hw-.07,e,zi,x+hw+.07,e+.07,zi+.02,W);
 // Гадагш онгойсон навч
 {const sx=x-hw-.03,z0=zo-.04,z1=z0-.74;for(const [p,q]of[[z0,z0-.05],[z1+.05,z1]])B.box(sx-.018,a+.03,q,sx+.018,e-.03,p,W);for(const h of[a+.03,e-.08])B.box(sx-.018,h,z1,sx+.018,h+.05,z0,W);const q=[[sx,a+.08,z0-.05],[sx,a+.08,z1+.05],[sx,e-.08,z1+.05],[sx,e-.08,z0-.05]];bin(2,'glassOut').quad(...q);bin(2,'glassIn').quad(q[1],q[0],q[3],q[2])}
 // Дотор шат: цонхны тавцанд түшсэн
 const lad=(zb,yb,zt,yt,n)=>{for(const s of[-1,1])B.bar([x+s*.24,yb,zb],[x+s*.24,yt,zt],.05,.05,ST);for(let i=1;i<=n;i++){const t=i/(n+.7);B.bar([x-.24,yb+(yt-yb)*t,zb+(zt-zb)*t],[x+.24,yb+(yt-yb)*t,zb+(zt-zb)*t],.035,.035,SD)}};
 lad(zi+.46,y,zi+.05,y+1.78,6);solid(x-.27,zi,x+.27,zi+.42,y,y+1.6);
 {const zz=zo-.42;lad(zz,roofY(x,zz),zo-.05,y+1.6,4);solid(x-.27,zo-.36,x+.27,zo,y+.1,y+1.6)}
 // Дээврийн ирмэгийн хашлага
 const Q=bin('roof','paint'),RL=C('#8d979b'),p=[[134,574],[134,233],[323.5,233],[323.5,506]];for(let i=0;i<3;i++){const A=[X(p[i][0]),Z(p[i][1])],E=[X(p[i+1][0]),Z(p[i+1][1])],L=Math.hypot(E[0]-A[0],E[1]-A[1]),n=Math.round(L/2),yy=roofY(A[0],Z(400));for(const h of[.5,1])Q.bar([A[0],yy+h,A[1]],[E[0],yy+h,E[1]],.04,.04,RL);for(let k=0;k<=n;k++){const u=A[0]+(E[0]-A[0])*k/n,v=A[1]+(E[1]-A[1])*k/n;Q.box(u-.025,yy-.08,v-.025,u+.025,yy+1.02,v+.025,RL)}seg(A[0],A[1],E[0],E[1],.05,y+.1,y+2.4)}}
/* Өрөөний шал */
rooms.forEach((rs,f)=>rs.forEach(r=>{r.f=f;const m=fType[r.type];if(!m)return;const e=2,x0=X(r.x0-e),x1=X(r.x1+e),z0=Z(r.y0-e),z1=Z(r.y1+e),y=f*H+.006;
 const uv=m=='gym'?[0,0,1,0,1,1,0,1]:[x0,-z1,x1,-z1,x1,-z0,x0,-z0];
 if(r.id=='201.в'||r.id=='309'){return}bin(f,m).quad([x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],[1,1,1],uv)}));

/* ---------- Шат ---------- */
const surf=[];// {x0,z0,x1,z1,ax,h0,h1}: h0 нь x0/z0 талд
const RAIL=C('#79b8a6'),HAND=C('#86c2b1'),STEP=C('#8d8a87'),NOSE=C('#26262a');
function rail(f,a,b,ya,yb,col=true){const B=bin(f,'paint'),A=[X(a[0]),ya,Z(a[1])],E=[X(b[0]),yb,Z(b[1])],L=Math.hypot(E[0]-A[0],E[2]-A[2]),n=Math.max(1,Math.round(L/.16)),up=(p,h)=>[p[0],p[1]+h,p[2]];
 B.bar(up(A,.95),up(E,.95),.07,.06,HAND);for(const q of[.18,.42,.67])B.bar(up(A,q),up(E,q),.026,.026,RAIL);for(let i=0;i<=n;i+=6){const t=i/n,x=A[0]+(E[0]-A[0])*t,y=A[1]+(E[1]-A[1])*t,z=A[2]+(E[2]-A[2])*t,w=.022;B.box(x-w,y,z-w,x+w,y+.93,z+w,RAIL)}
 if(col)seg(A[0],A[2],E[0],E[2],.04,Math.min(ya,yb),Math.max(ya,yb)+1)}
// rect px; ax чиглэлд h0→h1
function flight(f,x0,y0,x1,y1,ax,h0,h1,n){const B=bin(f,'paint'),b=f*H,rise=Math.abs(h1-h0)/n;surf.push({x0:X(x0),z0:Z(y0),x1:X(x1),z1:Z(y1),ax,h0:b+h0,h1:b+h1});
 for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,h=b+(h1>h0?h0+(i+1)*rise:h0-i*rise),lo=Math.max(b,h-rise-.16);
  const p=ax=='x'?[x0+(x1-x0)*t0,y0,x0+(x1-x0)*t1,y1]:[x0,y0+(y1-y0)*t0,x1,y0+(y1-y0)*t1];B.box(X(p[0]),lo,Z(p[1]),X(p[2]),h,Z(p[3]),i%2?STEP:C('#96938f'));
  const up=h1>h0,e=.05;if(ax=='x'){const q=up?X(p[0]):X(p[2]);B.box(q-(up?.012:e),h-.03,Z(p[1])+.01,q+(up?e:.012),h+.004,Z(p[3])-.01,NOSE)}else{const q=up?Z(p[1]):Z(p[3]);B.box(X(p[0])+.01,h-.03,q-(up?.012:e),X(p[2])-.01,h+.004,q+(up?e:.012),NOSE)}}}
function land(f,x0,y0,x1,y1,h){surf.push({x0:X(x0),z0:Z(y0),x1:X(x1),z1:Z(y1),ax:'x',h0:f*H+h,h1:f*H+h});bin(f,'paint').box(X(x0),f*H+h-.14,Z(y0),X(x1),f*H+h,Z(y1),C('#96938f'))}
for(const f of[0,1]){const b=f*H;
 land(f,808,153,851,175,2.3);flight(f,808,175,829,212,'z',2.3,0,14);flight(f,830,175,851,212,'z',2.3,3.6,8);rail(f,[829.5,212],[829.5,175],b+0,b+2.3);rail(f,[830.5,175],[830.5,212],b+2.3,b+3.6);
 land(f,136,581,158,623,1.8);flight(f,158,581,196,601.6,'x',1.8,0,11);flight(f,158,602.4,196,623,'x',1.8,3.6,11);rail(f,[196,601.5],[158,601.5],b,b+1.8);rail(f,[158,602.5],[196,602.5],b+1.8,b+3.6);
 land(f,694,509,719,535,1.5);flight(f,694,535,719,560,'z',1.5,0,9);flight(f,719,509,762,535,'x',1.5,3.6,13);rail(f,[719.5,560],[719.5,535.5],b,b+1.5);rail(f,[719.5,535.5],[762,535.5],b+1.5,b+3.6);
}
{// 1-р давхрын төв шатны доод зайг ханаар битүүлнэ
 const B=bin(0,'wall'),u=43/13,r=2.1/13;for(let i=0;i<13;i++)B.box(X(719+i*u),0,Z(533.6),X(719+(i+1)*u),1.5+i*r-.1,Z(534.9),WHITE);
 B.box(X(760.6),0,Z(509),X(762),3.3,Z(534.9),WHITE);for(let i=0;i<8;i++)B.box(X(717.7),0,Z(535+i*25/9),X(718.9),Math.max(.02,1.5-(i+1)*1.5/9-.1),Z(535+(i+1)*25/9),WHITE);
 solid(X(719),Z(509),X(762),Z(535),0,1.3)}
seg(X(170),Z(604),X(170),Z(622),.05,0,1.7);
for(const f of[1,2]){const b=f*H;rail(f,[762,535.5],[721,560],b,b);if(f==2){rail(f,[694,560],[721,560],b,b);rail(f,[808,212.5],[829.5,212.5],b,b);rail(f,[196.5,581],[196.5,602],b,b)}}

for(const [f,px,py,flip,s] of PLAN.swing){const d=doors.find(d=>d.f==f&&Math.hypot(PX(d.x)-px,PY(d.z)-py)<3.5);if(!d){console.error('swing',f,px,py);continue}if(flip){d.dx=-d.dx;d.dz=-d.dz}d.fix=d.sgn=s}
const openWC=r=>r.type=='wc'&&r.x1-r.x0>40;
/* ---------- Тавилга ---------- */
// 309-ийн зураг: дэлгэцийн дэвсгэр, самбарын толгой, мэдээллийн самбарууд
{const t=tex(cv(1024,1024,(g)=>{const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},E=(x,y,a,c,b=a)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()},TX=(s,x,y,z,c,w=700,al='center',m)=>{g.fillStyle=c;g.textAlign=al;g.font=`${w} ${z}px ${FONT},"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif`;m?g.fillText(s,x,y,m):g.fillText(s,x,y)};let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647;g.textBaseline='middle';
  // Дэвсгэр зураг: гүзээлзгэнэ, гэрэл, хоёр далбаа
  g.save();g.beginPath();g.rect(0,0,640,360);g.clip();R(0,0,640,360,'#0a0d14');let q=g.createRadialGradient(150,150,30,150,160,330);q.addColorStop(0,'#b7d27a');q.addColorStop(.55,'#5f8f3d');q.addColorStop(.78,'#cfe9df');q.addColorStop(.84,'#4aa3b8');q.addColorStop(1,'#0a0d14');E(110,170,300,q);
  g.fillStyle='#8a6a3c';g.beginPath();g.moveTo(0,250);g.quadraticCurveTo(110,220,200,262);g.quadraticCurveTo(240,310,220,360);g.lineTo(0,360);g.fill();for(let i=0;i<70;i++){g.strokeStyle=rn()>.5?'#6d5230':'#a58450';g.lineWidth=2;const x=rn()*210,y=262+rn()*95;g.beginPath();g.moveTo(x,y);g.lineTo(x+18*rn()-6,y+26);g.stroke()}
  q=g.createRadialGradient(130,90,10,140,140,150);q.addColorStop(0,'#ff8a7c');q.addColorStop(.35,'#ee2f37');q.addColorStop(1,'#a50f22');g.fillStyle=q;g.beginPath();g.moveTo(20,120);g.bezierCurveTo(20,30,90,10,150,20);g.bezierCurveTo(230,30,262,80,240,140);g.bezierCurveTo(215,205,150,235,110,238);g.bezierCurveTo(50,235,18,180,20,120);g.fill();for(let i=0;i<95;i++){const a=rn()*6.28,k=Math.sqrt(rn())*100;E(134+Math.cos(a)*k,126+Math.sin(a)*k*.95,2,'#ffd9a0',3)}
  q=g.createRadialGradient(178,92,2,178,92,70);q.addColorStop(0,'#fffbe0');q.addColorStop(.25,'#ffeeb0cc');q.addColorStop(1,'#ffeeb000');E(178,92,70,q);
  g.strokeStyle='#33405a';g.lineWidth=1;for(let i=0;i<26;i++){g.beginPath();g.moveTo(360+rn()*280,rn()*150);g.lineTo(360+rn()*280,rn()*150);g.stroke()}
  const hex=(x,y,r)=>{g.beginPath();for(let i=0;i<6;i++)g.lineTo(x+Math.cos(i*1.047+.52)*r,y+Math.sin(i*1.047+.52)*r);g.closePath();g.strokeStyle='#e9eef5';g.lineWidth=2.5;g.stroke()};for(const [x,y] of[[482,146],[512,146],[542,146],[467,172],[497,172],[527,172],[557,172],[482,198],[512,198],[542,198]]){hex(x,y,15);E(x,y,3.5,'#cfd8e6')}
  E(420,172,31,'#fff');g.save();g.beginPath();g.arc(420,172,28,0,7);g.clip();R(392,144,19,56,'#c4272f');R(411,144,18,56,'#1f5fb0');R(429,144,20,56,'#c4272f');E(401,163,4,'#f9d23c');R(396,170,3,16,'#f9d23c');R(403,170,3,16,'#f9d23c');R(399,176,4,3,'#f9d23c');g.restore();
  E(604,172,31,'#fff');g.fillStyle='#c8303b';g.beginPath();g.arc(604,172,13,Math.PI,0);g.fill();g.fillStyle='#1f4b97';g.beginPath();g.arc(604,172,13,0,Math.PI);g.fill();E(597.5,172,6.5,'#c8303b');E(610.5,172,6.5,'#1f4b97');g.fillStyle='#14171c';for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]]){g.save();g.translate(604+a*18,172+b*13);g.rotate(a*b*.6);for(let i=-1;i<2;i++)g.fillRect(-4,i*3-.8,8,1.8);g.restore()}
  TX('제주특별자치도교육청이',512,250,17,'#f2f5fa',600);TX('몽골과 함께하는 정보화 교실',512,276,17,'#f2f5fa',600);TX('제주특별자치도교육청',560,322,14,'#dfe6f0',700);R(0,344,640,16,'#e9eef6');E(300,352,4,'#2f7de0');for(let i=0;i<6;i++)R(314+i*15,348,8,8,['#e2a52a','#2f9f6a','#3f74d8','#c9463d','#7a4fd0','#2aa4c8'][i]);for(let i=0;i<5;i++)R(8,10+i*26,13,14,['#e8c04a','#4a90e2','#35b27a','#f0f3f7','#d9573f'][i]);g.restore();
  // Модон толгой
  R(0,370,1024,150,'#d9b57c');for(let i=0;i<60;i++){g.globalAlpha=.16;R(0,370+rn()*150,1024,1+rn()*2.5,rn()>.5?'#b98d50':'#ecd0a0')}g.globalAlpha=1;for(const x of[256,512,768])R(x,370,2,150,'#b98d50');
  E(46,440,26,'#24508f');E(46,440,19,'#f4f7fb');E(46,440,10,'#3f8fd0');TX('제주특별자치도교육청',82,440,42,'#ffffff',800,'left',330);TX('КОМПЬЮТЕРИЙН',866,422,38,'#ffffff',800,'center',290);TX('АНГИ',866,468,38,'#ffffff',800);
  [['#f2e7c8','#c9573c','#3f74b8'],['#f4d06a','#8a4fc0','#e2503f'],['#ffffff','#d4303a','#22262c'],['#f7e9ee','#8d2f5a','#e0a02f']].forEach((c,i)=>{const x=422+i*70;R(x,392,62,106,'#fff');R(x+4,396,54,98,c[0]);for(let k=0;k<9;k++){g.globalAlpha=.85;E(x+10+rn()*42,404+rn()*80,4+rn()*8,c[1+k%2])}g.globalAlpha=1});
  // Нарийн цэнхэр самбар
  R(0,540,96,422,'#16357a');R(6,546,84,410,'#1f4aa3');TX('ТОВЧЛУУР',48,570,15,'#fff',800);for(let i=0;i<14;i++){R(14,592+i*25,30,16,'#f4f7fb');R(50,596+i*25,34,3,'#c6d6f4');R(50,602+i*25,24,3,'#8fb0ea')}
  // Компьютерын бүрэлдэхүүн
  R(100,540,266,422,'#123a86');R(108,548,250,406,'#1d57b8');TX('КОМПЬЮТЕРЫН',233,572,24,'#fff',800);TX('БҮРЭЛДЭХҮҮН',233,598,24,'#fff',800);const nm=['Дэлгэц','Процессор','Гар','Хулгана','Санах ой','Хатуу диск','Эх хавтан','Тэжээл','Принтер'];nm.forEach((n,i)=>{const x=118+i%3*79,y=618+(i/3|0)*110;R(x,y,72,100,'#f5f8fc');g.fillStyle='#2b3340';if(i==0){R(x+12,y+14,48,32,'#20262f');R(x+15,y+17,42,24,'#4aa0e0');R(x+30,y+46,12,8,'#20262f')}else if(i==1){R(x+18,y+18,36,36,'#3f8f5a');R(x+25,y+25,22,22,'#c9ced3')}else if(i==2){R(x+8,y+26,56,22,'#2b3340');for(let k=0;k<18;k++)R(x+11+k%6*8.6,y+29+(k/6|0)*6,6,4,'#aeb8c4')}else if(i==3){E(x+36,y+36,11,'#2b3340',17);R(x+35,y+22,2,10,'#aeb8c4')}else if(i==4){R(x+8,y+28,56,16,'#2f8f55');for(let k=0;k<5;k++)R(x+12+k*10,y+31,7,9,'#1b1f26')}else if(i==5){R(x+18,y+14,36,44,'#8f979f');E(x+36,y+32,14,'#dfe4e8');E(x+36,y+32,4,'#6a727a')}else if(i==6){R(x+14,y+14,44,44,'#256e47');R(x+22,y+20,14,14,'#c9ced3');R(x+42,y+18,4,24,'#1b1f26');R(x+49,y+18,4,24,'#1b1f26');R(x+20,y+44,30,5,'#e8d9a0')}else if(i==7){R(x+14,y+18,44,34,'#59616a');E(x+30,y+35,12,'#22272e')}else{R(x+12,y+26,48,24,'#d6dbe0');R(x+20,y+14,32,14,'#fff');R(x+18,y+42,36,12,'#eef1f4')}TX(n,x+36,y+78,13,'#123a86',800,'center',66)});
  // Зураг боловсруулах бэлтгэл
  R(370,540,424,344,'#3a1446');R(378,548,408,328,'#571f68');TX('ЗУРАГ БОЛОВСРУУЛАХ БЭЛТГЭЛ',582,574,22,'#fff',800,'center',390);const im=(i,f)=>{const x=390+i%3*132,y=596+(i/3|0)*140;g.save();g.beginPath();g.rect(x,y,120,100);g.clip();f(x,y);g.restore();g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(x,y,120,100);R(x,y+108,100,4,'#d9b8e6');R(x,y+117,74,4,'#a883b8')};
  im(0,(x,y)=>{R(x,y,120,100,'#0d1230');E(x+40,y+50,24,'#e0912f');E(x+92,y+30,10,'#4a90e2');for(let i=0;i<20;i++)E(x+rn()*120,y+rn()*100,1.2,'#fff')});im(1,(x,y)=>{R(x,y,120,100,'#e23a34');E(x+60,y+50,48,'#fff',28);E(x+60,y+50,22,'#2b2f38');E(x+60,y+50,9,'#8fd0f0')});im(2,(x,y)=>{R(x,y,120,60,'#f3a35a');R(x,y+60,120,40,'#2f4f3a');E(x+84,y+44,14,'#ffe9a8')});
  im(3,(x,y)=>{R(x,y,120,100,'#101820');for(let i=0;i<7;i++){g.strokeStyle=['#f2c12e','#3fc0a0','#e25a7a'][i%3];g.lineWidth=4;g.beginPath();g.moveTo(x,y+20+i*10);g.bezierCurveTo(x+40,y-10+i*18,x+80,y+110-i*14,x+120,y+30+i*8);g.stroke()}});im(4,(x,y)=>{for(let i=0;i<48;i++)R(x+i%8*15,y+(i/8|0)*17,15,17,`hsl(${i*37%360} 60% ${40+i%3*12}%)`)});im(5,(x,y)=>{R(x,y,120,100,'#9fd0ea');g.fillStyle='#5b7f95';g.beginPath();g.moveTo(x,y+100);g.lineTo(x+45,y+28);g.lineTo(x+78,y+74);g.lineTo(x+96,y+48);g.lineTo(x+120,y+100);g.fill()});g.textAlign='left'}));
 M.it=mat('flat',{map:t});M.itg=new T.MeshBasicMaterial({map:t});M.itg.userData.nl=.85}
const PCS=[],CHT=window.CHT=[];
// Бичиж болох самбарууд: id нь 3 оронтой тоо
const BRDS=[],board=(id,L,f,x,z,w,y0,y1,col,m,uv)=>{const p=L.w(x,z),q=L.w(x,z+1);BRDS.push({id,f,p,n:[q[0]-p[0],q[1]-p[1]],w,y0,y1,col,uv,white:col!='#1f4f3c',img:()=>M[m]?.map?.image})};
const LKD=doors.find(d=>d.f==2&&Math.hypot(PX(d.x)-795,PY(d.z)-396.5)<4);if(LKD){LKD.lock=true;seg(LKD.x-LKD.dx*.5,LKD.z,LKD.x+LKD.dx*.5,LKD.z,.03,LKD.y,LKD.y+2.2)}else console.error('304.а хаалга');
const doorNear=(f,x,z,r)=>doors.some(d=>d.f==f&&Math.hypot(d.x-x,d.z-z)<r);
// Орон нутгийн координат: -z нь самбар тал
function loc(f,cx,cz,k){const B=bin(f,'furn'),y=f*H,R=[(x,z)=>[x,z],(x,z)=>[-z,x],(x,z)=>[-x,-z],(x,z)=>[z,-x]][k],o={y,f,
 w:(x,z)=>{const p=R(x,z);return[cx+p[0],cz+p[1]]},
 b:(x,z,wx,wz,h0,h1,c)=>{const p=o.w(x-wx/2,z-wz/2),q=o.w(x+wx/2,z+wz/2);B.box(p[0],y+h0,p[1],q[0],y+h1,q[1],c)},
 c:(x,z,wx,wz,h=1)=>{const p=o.w(x-wx/2,z-wz/2),q=o.w(x+wx/2,z+wz/2);solid(p[0],p[1],q[0],q[1],y,y+h);stamp(aoF[f],PX(Math.min(p[0],q[0])),PY(Math.min(p[1],q[1])),PX(Math.max(p[0],q[0])),PY(Math.max(p[1],q[1])),1)},
 quad:(m,x,z,wx,h0,h1,uv)=>{const p=o.w(x-wx/2,z),q=o.w(x+wx/2,z);bin(f,m).quad([p[0],y+h0,p[1]],[q[0],y+h0,q[1]],[q[0],y+h1,q[1]],[p[0],y+h1,p[1]],[1,1,1],uv)}};return o}
const BIRCH=C('#d2aa74'),MET=C('#6b7378'),CH=[C('#2f74a8'),C('#c9572c'),C('#3f8f6b')];
function chair(L,x,z,c,d=1){L.b(x,z,.38,.38,.42,.45,c);L.b(x,z+d*.18,.38,.03,.55,.82,c);for(const i of[-1,1]){L.b(x+i*.17,z+d*.18,.03,.03,0,.82,MET);L.b(x+i*.17,z-d*.16,.03,.03,0,.42,MET)}}
function desk(L,x,z,c){L.b(x,z,1.1,.48,.7,.74,BIRCH);L.b(x,z-.2,1.0,.02,.4,.7,BIRCH);for(const i of[-1,1]){L.b(x+i*.5,z,.04,.4,0,.03,MET);L.b(x+i*.5,z,.04,.05,0,.7,MET)}chair(L,x-.27,z+.42,c);chair(L,x+.27,z+.42,c);
 if(rnd()<.4)L.b(x-.25+rnd()*.5,z,.2,.28,.74,.765,pick([C('#c23b3b'),C('#2d6fb0'),C('#e0b23a'),C('#3a8c55')]))}
function shelf(L,x,z,w,h=1.9,books=true,wood=C('#a87646')){const d=.32;L.b(x,z,w,.02,0,h,wood);for(const s of[-1,1])L.b(x+s*(w/2-.015),z,.03,d,0,h,wood);const n=Math.round(h/.38);for(let i=0;i<=n;i++){const y=i*(h-.03)/n;L.b(x,z,w,d,y,y+.03,wood);
  if(books&&i<n)for(const s of[-1,1]){let u=-w/2+.05;while(u<w/2-.12){const t=.05+rnd()*.12;if(rnd()<.9)L.b(x+u+t/2,z+s*.08,t-.008,.13,y+.03,y+.2+rnd()*.12,pick([C('#a33b32'),C('#2c5d8f'),C('#d9a93b'),C('#3e7d57'),C('#e6dfcf'),C('#6a4a86'),C('#c46a34')]));u+=t}}}L.c(x,z,w,d,1.8)}
// Онгойдог хаалга: h нь нугас, u нь хаалганы дагуу чиг, n нь гадагш
const CABS=[],cabDoor=(L,cab,x,z,w,out,d,y0,y1,c,hc,k,hy)=>{const a=L.w(x,z),b=L.w(x+d,z),o=L.w(x,z+out);cab.d.push({p:[a[0],L.y+y0,a[1]],u:[b[0]-a[0],b[1]-a[1]],n:[(o[0]-a[0])/Math.abs(out),(o[1]-a[1])/Math.abs(out)],w,h:y1-y0,c,hc,k,hy})};
function cupboard(L,x,z,w=1,c=C('#c79a62')){const k=c.map(v=>v*.82),t=.02,f0=z-.205,f1=z+.225,m=(f0+f1)/2,dd=f1-f0;L.b(x,f1-t/2,w,t,0,1.95,k);for(const s of[-1,1])L.b(x+s*(w/2-t/2),m,t,dd,0,1.95,c);L.b(x,m,w,dd,1.93,1.95,c);L.b(x,m,w,dd,0,.08,c);for(const h of[.52,.98,1.44])L.b(x,m+.01,w-2*t,dd-.02,h,h+.02,k);
 const cab={f:L.f??Math.round(L.y/H),t:'cup',s:CABS.length,d:[],o:L.w(x,m),w:w-2*t,dp:dd-.04};{const a=L.w(x+1,m),b=L.w(x,m-1);cab.u=[a[0]-cab.o[0],a[1]-cab.o[1]];cab.n=[b[0]-cab.o[0],b[1]-cab.o[1]]}cab.y=L.y;for(const s of[-1,1])cabDoor(L,cab,x+s*w/2,f0,w/2-.004,-1,-s,.085,1.925,c,C('#8b949a'),.88,.92);CABS.push(cab);L.c(x,z,w,.45,1.8)}
const MON=[],BOWLS=[];function tdesk(L,x,z,pc,s=1){L.b(x,z,1.4,.65,.72,.76,C('#a9703f'));L.b(x,z-s*.28,1.3,.03,.2,.72,C('#9a6536'));for(const i of[-1,1])L.b(x+i*.66,z,.04,.6,0,.72,C('#9a6536'));chair(L,x,z+s*.6,C('#3a3f44'),s);if(pc){L.b(x+.2,z,.52,.03,.86,1.18,C('#17191b'));L.b(x+.2,z,.06,.06,.76,.88,MET);L.b(x+.2,z+s*.2,.42,.14,.76,.78,C('#26292b'))}L.c(x,z,1.4,.65)}
const SIDE={N:0,E:1,S:2,W:3};let bi=0;
const BN=9,BUV=(fn,i,n)=>{i=fn(i,n);return[0,1-(i+1)/BN,1,1-(i+1)/BN,1,1-i/BN,0,1-i/BN]};
const fns={
 class(r,L,W,Dp){const bx=r.off;L.b(bx,-Dp/2+.05,3.3,.06,.85,2.15,C('#b98a55'));{const k=bi++%4,j=['109','111','206'].indexOf(r.id);const uv=j<0?BUV((i,n)=>n??i,k,{'311':4,'110':5,'207':6,'209':7}[r.id]):[0,(2-j)/3,1,(2-j)/3,1,(3-j)/3,0,(3-j)/3],bm=j<0?'board':'board2';L.quad(bm,bx,-Dp/2+.085,3.16,.92,2.08,uv);if(/^\d{3}$/.test(r.id))board(r.id,L,r.f,bx,-Dp/2+.085,3.16,.92,2.08,'#1f4f3c',bm,[uv[0],uv[1],uv[2],uv[5]])}L.b(bx,-Dp/2+.12,3,.08,.84,.87,MET);
  {const q=L.w(-W/2+1.15,-Dp/2+1.5),sd=doorNear(r.f,q[0],q[1],2)?1:-1;tdesk(L,sd*(W/2-1.15),-Dp/2+1.5,true,-1)}const p=(W-.1)/3,rowsN=Math.min(6,Math.floor((Dp-3.6)/1.3));
  for(let i=0;i<3;i++)for(let j=0;j<rowsN;j++){const x=(i-1)*Math.min(1.78,p),z=-Dp/2+2.9+j*1.3,q=L.w(x,z+.2);if(doorNear(r.f,q[0],q[1],1.3))continue;desk(L,x,z,CH[r.f]);L.c(x,z+.17,1.1,.82)}
  for(const x of[-W/2+.6,-W/2+1.65,W/2-.6]){const q=L.w(x,Dp/2-.3);if(!doorNear(r.f,q[0],q[1],1.5))cupboard(L,x,Dp/2-.26)}
  const q=L.w(.5,Dp/2);if(!doorNear(r.f,q[0],q[1],1.2)){L.b(.5,Dp/2-.03,1.5,.04,1.2,2,C('#2f7d8f'));for(let i=0;i<6;i++)L.b(-.02+(i%3)*.5,Dp/2-.055,.32,.012,1.28+(i>2?.36:0),1.55+(i>2?.36:0),pick([C('#fff'),C('#ffe9a8'),C('#cfe8ff'),C('#ffd3c2')]))}},
 store(r,L,W,Dp){const a=W>Dp;for(let i=0;i<2;i++){const x=(i?1:-1)*(W/4),z=-Dp/2+.25,q=L.w(x,z);if(!doorNear(r.f,q[0],q[1],1.3))shelf(L,x,z,Math.min(1.4,W/2-.15),1.9,true)}
  const t=L.w(0,Dp/2-.9);if(Dp>3.5&&!doorNear(r.f,t[0],t[1],1.7))tdesk(L,0,Dp/2-1.2,true)},
 archive(r,L,W,Dp){for(const x of[-W/2+.6,W/2-.6])for(let j=0;j<2;j++)shelf(L,x,-Dp/2+.5+j*1.3,1.0,2.2)},
 office(r,L,W,Dp){if(r.id=='304.а'||r.id=='210.д')return;tdesk(L,0,Dp/2-1.75,true,1);const z=-Dp/2+1.8;for(const s of[-1,1]){const x=s*(W/2-.55),q=L.w(x,z);if(W>2.6&&!doorNear(r.f,q[0],q[1],1.4)){cupboard(L,x,-Dp/2+.28,.9,C('#8a5a33'));break}}
  if(W>4){const x=-W/2+.5;L.b(x,-.6,.7,1.8,.15,.42,C('#5a4334'));L.b(x-.28,-.6,.14,1.8,.42,.85,C('#5a4334'));L.c(x,-.6,.7,1.8)}},
 library(r,L,W,Dp){for(let i=0;i<4;i++)shelf(L,-W/2+1.4,-Dp/2+.9+i*1.05,2.0);shelf(L,W/2-1.6,-Dp/2+.24,2,2.2);tdesk(L,W/2-1.6,-.9,true,-1)},
 reading(r,L,W,Dp){for(const z of[.3,2]){L.b(.4,z-.3,1.2,.7,.7,.74,BIRCH);for(const i of[-1,1])L.b(.4+i*.5,z-.3,.05,.6,0,.7,MET);chair(L,.1,z-.85,CH[0],-1);chair(L,.7,z-.85,CH[0],-1);L.c(.4,z-.3,1.2,.7)}},
 doctor(r,L,W,Dp){L.b(-W/2+.5,.9,.8,1.9,.45,.6,C('#e9f1f2'));L.b(-W/2+.5,.15,.7,.35,.6,.7,C('#fff'));for(const i of[-1,1])L.b(-W/2+.5+i*.33,.9,.04,1.8,0,.45,MET);L.c(-W/2+.5,.9,.8,1.9);cupboard(L,W/2-.55,Dp/2-.3,.9,C('#eef2f2'));tdesk(L,W/2-.8,.6,true);L.b(W/2-.02,-1,.02,.5,1.5,2,C('#fff'));L.b(W/2-.035,-1,.02,.36,1.71,1.79,C('#d22'));L.b(W/2-.035,-1,.02,.08,1.57,1.93,C('#d22'))},
 dining(r,L,W,Dp){for(let i=0;i<2;i++)for(let j=0;j<4;j++){const x=i?1.35:-1.35,z=-Dp/2+1.3+j*1.75;L.b(x,z,1.7,.7,.7,.74,C('#e9e4d6'));for(const s of[-1,1]){L.b(x+s*.7,z,.06,.5,0,.7,MET);L.b(x,z+s*.55,1.6,.26,.4,.44,CH[1]);L.b(x+s*.6,z+.55,.04,.2,0,.4,MET);L.b(x+s*.6,z-.55,.04,.2,0,.4,MET)}L.c(x,z,1.7,1.36)}},
 kitchen(r,L,W,Dp){const c=C('#c5cbce');L.b(-W/2+.4,0,.65,Dp-.4,0,.88,c);L.b(-W/2+.4,-.6,.5,.7,.88,.92,C('#26292b'));L.b(-W/2+.4,-.75,.3,.3,.92,1.2,MET);L.b(-W/2+.4,.6,.35,.35,.88,1.3,C('#dfe4e6'));L.c(-W/2+.4,0,.65,Dp-.4)},
 psych(){},
 guard(r,L,W,Dp){tdesk(L,-W/2+1,.2,true);MON.push(L.w(-W/2+1.2,.2),L.w(-W/2+1.2,.219))},
drill(r,L0,W,Dp){const f=r.f,x0=X((r.x0+r.x1)/2),z0=Z((r.y0+r.y1)/2),
  L=loc(f,x0,z0,0),TOP=C('#d9b583'),T2=C('#c39a66'),BL=C('#2f74a8'),OR=C('#d9772f');
  // Дундаа нийлүүлсэн урт ширээ, хоёр талдаа сандал
  const Q=loc(f,x0+.3,z0+.45,1);for(const s of[-1,1]){const x=s*.62;Q.b(x,0,1.22,.8,.71,.745,TOP);for(const a of[-1,1])for(const b of[-1,1])Q.b(x+a*.55,b*.33,.045,.045,0,.71,MET);Q.b(x,0,1.1,.03,.62,.71,T2);for(const b of[-1,1])for(const a of[-.29,.29])chair(Q,x+a,b*.66,(s*b>0)?BL:OR,b)}Q.c(0,0,2.46,.8,.8);for(const b of[-1,1])Q.c(0,b*.68,2.3,.36,.9);
  // Дэвтэр, ном, үзэг, тооны машин
  const bk=['#e8e6df','#f3d36b','#8fc2dd','#e79a8a','#a9d29b','#f1efe8'].map(C);for(let i=0;i<6;i++){const x=-.95+i*.38,z=(i%2?.2:-.2);Q.b(x,z,.2,.27,.745,.753+(i%3)*.008,bk[i]);if(i%2)Q.b(x+.15,z,.012,.15,.745,.757,C(i%3?'#2a4fa8':'#c0392b'))}Q.b(.05,0,.1,.17,.745,.765,C('#33383d'));Q.b(.05,-.05,.08,.04,.765,.767,C('#b9d3c2'));const p=Q.w(-.42,.02);bin(f,'furn').cyl(p[0],f*H+.745,f*H+.85,p[1],.04,.045,10,C('#3f7fb0'));for(let i=0;i<4;i++){const q=Q.w(-.44+i*.014,.01+(i%2)*.02);bin(f,'furn').bar([q[0],f*H+.8,q[1]],[q[0]+(i-1.5)*.018,f*H+.95,q[1]],.008,.008,C(['#d9a520','#c0392b','#2f8a55','#2a4fa8'][i]))}
  // Баруун хананд цагаан самбар, маркер
  const w=loc(f,X(r.x0)-.02,z0+.35,SIDE.W);w.b(0,.02,2.1,.03,.88,2.08,C('#b9c0c4'));w.quad('drl',0,.045,2.02,.92,2.04,[0,.3,1,.3,1,1,0,1]);board('911',w,f,0,.046,2.02,.92,2.04,'#f7f9f9','drl',[0,.3,1,1]);w.b(0,.08,1.9,.09,.86,.885,C('#c9cfd2'));for(let i=0;i<3;i++)w.b(-.5+i*.16,.09,.12,.02,.885,.905,C(['#c0392b','#2a4fa8','#222529'][i]));w.b(.6,.09,.14,.05,.885,.925,C('#3a4046'));
  // Зүүн хананд томьёоны зурагт хуудаснууд, цаг, номын тавиур
  const e=loc(f,X(r.x1)+.02,z0+.35,SIDE.E);for(let i=0;i<3;i++)e.quad('drl',(i-1)*.72,.02,.62,1.2,1.94,[i/3+.004,.004,(i+1)/3-.004,.004,(i+1)/3-.004,.292,i/3+.004,.292]);
  shelf(loc(f,X(r.x1)-.16,z0-Dp/2+.66,SIDE.E),0,0,1.0,1.5);solid(X(r.x1)-.34,z0-Dp/2+.14,X(r.x1)+.05,z0-Dp/2+1.18,f*H,f*H+1.5)},
wc(r,L,W,Dp){const f=r.f,y=f*H,B=bin(f,'furn'),c=C('#fbfbfa'),RIM=C('#e3e6e6'),HO=C('#41474b'),AL=C('#8d9195'),ALW=C('#d3d5d6'),WD=['#d3a869','#cda262','#d7ad70','#c99c5c'].map(C),EDG=C('#a98a62');
  if(!/^Э(м|р)эгтэй$/.test(r.id)){for(const [px,py] of r.x1-r.x0>40?[[467,565],[488,560]]:[[(r.x0+r.x1)/2,r.y0+6]]){const x=X(px),z=Z(py);BOWLS.push({x,y,z});B.box(x-.18,y,z-.12,x+.18,y+.4,z+.34,c);B.box(x-.2,y+.4,z-.14,x+.2,y+.43,z+.36,RIM);B.box(x-.2,y+.4,z-.3,x+.2,y+.8,z-.14,c);solid(x-.2,z-.3,x+.2,z+.34,y,y+1)}return}
  const nook=[557.6,556.6,557.1][f]+.8,wl=(px,py,k)=>loc(f,X(px),Z(py),SIDE[k]),
  // Модон хавтан: ширхэг нь босоо судлаар
  pan=(Q,x0,x1,z0,z1,h0=.14,h1=2.02)=>{const ax=x1-x0>z1-z0,l=ax?x1-x0:z1-z0,n=Math.max(1,Math.round(l/(lite?.4:.13)));for(let i=0;i<n;i++){const a=l*i/n,b=l*(i+1)/n,k=WD[(i*7+(i>>1)+Math.round(z0*10+20))%4];ax?Q.b(x0+(a+b)/2,(z0+z1)/2,b-a,z1-z0,h0,h1,k):Q.b((x0+x1)/2,z0+(a+b)/2,x1-x0,b-a,h0,h1,k)}},
  foot=(Q,x,z)=>{Q.b(x,z,.03,.03,.03,.15,MET);Q.b(x,z,.06,.06,0,.03,MET)},
  bowl=(Q,x)=>{Q.b(x,.11,.38,.16,.4,.8,c);Q.b(x,.11,.4,.18,.8,.83,RIM);Q.b(x,.11,.05,.03,.83,.845,MET);const q=Q.w(x,.42),S2=bin(f,'soft');S2.cyl(q[0],y,y+.16,q[1],.13,.12,16,c);S2.cyl(q[0],y+.16,y+.4,q[1],.12,.2,16,c);S2.cyl(q[0],y+.4,y+.425,q[1],.21,.21,16,RIM);S2.cyl(q[0],y+.4255,y+.4265,q[1],.135,.135,16,C('#b9c6cb'));Q.b(x,.24,.24,.2,.05,.42,c);const p=Q.w(x,.33),o=Q.w(x,0),d=[(p[0]-o[0])/.33,(p[1]-o[1])/.33];BOWLS.push({x:p[0],y,z:p[1],dx:Math.round(d[0]),dz:Math.round(d[1])});Q.c(x,.33,.4,.62,1)},
  // Бүхээг: xa..xb хана дагуу, D гүн; lo, hi нь хажуугийн хавтан
  stall=(Q,xa,xb,D,lo,hi,hg)=>{const m=(xa+xb)/2,o=.31,z0=D-.03;if(lo){pan(Q,xa,xa+.028,.02,D);Q.c(xa+.014,D/2,.028,D,2);foot(Q,xa+.014,D-.12)}if(hi){pan(Q,xb-.028,xb,.02,D);Q.c(xb-.014,D/2,.028,D,2);foot(Q,xb-.014,D-.12)}
   for(const [a,b] of[[xa,m-o],[m+o,xb]]){pan(Q,a,b,z0,D);Q.c((a+b)/2,D-.015,b-a,.03,2)}for(const x of[m-o-.05,m+o+.05])foot(Q,x,D-.015);
   // Дээд хөнгөн цагаан зах, булангийн тууз
   Q.b(m,D-.015,xb-xa+.02,.06,2.02,2.07,AL);for(const [q,x] of[[lo,xa+.014],[hi,xb-.014]])if(q){Q.b(x,D/2,.055,D,2.02,2.07,AL);const s=x<m?-1:1;Q.b(x+s*.02,D-.03,.008,.07,.3,2.02,AL);Q.b(x+s*.0245,D-.052,.004,.008,.3,2.02,ALW);Q.b(x+s*.0245,D-.008,.004,.008,.3,2.02,ALW);Q.b(x-s*.02,D+.003,.07,.008,.3,2.02,AL)}
   // Онгорхой хаалга
   const hx=m+hg*o,n=lite?2:5,A=1.05,cs=Math.cos(A),sn=Math.sin(A),L1=.6;for(let i=0;i<n;i++){const u=L1*(i+.5)/n,h=L1/n/2,p=Q.w(hx-hg*cs*u,z0+.015-sn*u),a=Q.w(hx-hg*cs*(u+h),z0+.015-sn*(u+h)),e=[a[0]-p[0],a[1]-p[1]],l=Math.hypot(...e)||1;B.obox([p[0],y+1.07,p[1]],[e[0],0,e[1]],[0,.91,0],[-e[1]/l*.012,0,e[0]/l*.012],WD[(i*3+1)%4])}
   {const e=Q.w(hx-hg*cs*L1,z0+.015-sn*L1);B.box(e[0]-.012,y+.16,e[1]-.012,e[0]+.012,y+1.98,e[1]+.012,EDG);const k=Q.w(hx-hg*cs*(L1-.06),z0+.015-sn*(L1-.06));bin(f,'soft').box(k[0]-.035,y+1.0,k[1]-.035,k[0]+.035,y+1.07,k[1]+.035,HO)}for(const h of[.45,1.7])Q.b(hx,D+.005,.07,.02,h-.05,h+.05,HO);
   bowl(Q,m);Q.b(xb-.09,.5,.11,.12,.72,.83,c)},
  // Хөлтэй угаалтуур
  sink=(Q,x)=>{const q=Q.w(x,.25),S2=bin(f,'soft'),n=lite?12:20;S2.cyl(q[0],y,y+.07,q[1],.13,.115,n,c);S2.cyl(q[0],y+.07,y+.6,q[1],.085,.1,n,c);S2.cyl(q[0],y+.6,y+.68,q[1],.1,.14,n,c);S2.cyl(q[0],y+.68,y+.83,q[1],.14,.25,n,c);S2.cyl(q[0],y+.83,y+.855,q[1],.262,.255,n,c);S2.cyl(q[0],y+.8555,y+.8565,q[1],.195,.195,n,C('#c5d0d4'));const d=Q.w(x,.27);S2.cyl(d[0],y+.857,y+.858,d[1],.022,.022,10,HO);Q.b(x,.08,.46,.15,.72,.862,c);
   for(let i=0;i<4;i++)Q.b(x-.045+i*.03,.345,.008,.01,.1,.58,RIM);Q.b(x,.08,.16,.05,.862,.88,MET);Q.b(x,.08,.045,.045,.88,.96,MET);Q.b(x,.15,.03,.15,.92,.945,MET);Q.b(x,.09,.025,.09,.965,.98,MET);Q.b(x+.13,.05,.018,.018,.42,.72,C('#777d80'));Q.b(x+.13,.04,.05,.05,.4,.44,MET);Q.c(x,.24,.5,.46)},
  // Толь: улаан хүрээ, дээр нь гар угаах дараалал
  glass=(Q,x,w,h0=1.08,h1=1.72,tx2=true)=>{const a=Q.w(x,.025),b=Q.w(x,1.025);(mat.mir??=[]).push({c:[a[0],y+(h0+h1)/2,a[1]],n:[b[0]-a[0],0,b[1]-a[1]],w,h:h1-h0,rm:[r.x0,r.y0,r.x1,r.y1+(r.id=='Эрэгтэй'?16:0)]});Q.quad('mirror',x,.025,w,h0,h1,[0,0,1,0,1,1,0,1]);Q.b(x,.01,w+.03,.02,h0-.015,h1+.015,C('#7a2438'));
   if(!tx2)return;const uv=(v0,v1,u1=1024)=>[636/1024,1-v1/1024,u1/1024,1-v1/1024,u1/1024,1-v0/1024,636/1024,1-v0/1024],pw=Math.min(.5,w/2-.02);Q.quad('nyb',x-w/4,.02,pw,1.8,1.8+pw*.464,uv(505,685));Q.quad('nyb',x+w/4,.02,pw,1.8,1.8+pw*.464,uv(690,870));Q.quad('nyb',x-w/2+.12,.045,.2,h1-.07,h1-.015,uv(875,915,836))};
  // Том хавтантай шал
  {const x0=X(r.x0-.8),x1=X(r.x1+.8),z0=Z(r.y0-.8),z1=Z(r.y1+.3),nx=Math.ceil((x1-x0)/.6),nz=Math.ceil((z1-z0)/.6),P2=bin(f,'paint'),TL=['#aca296','#a69c90','#b1a79b'].map(C);P2.box(x0,y,z0,x1,y+.024,z1,C('#6f6a63'));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)P2.box(x0+i*.6+.003,y,z0+j*.6+.003,Math.min(x1,x0+i*.6+.597),y+.03,Math.min(z1,z0+j*.6+.597),TL[(i*2+j)%3])}
  if(r.id=='Эмэгтэй'){// Цонхны өрөө: зүүн гар талд хоёр угаалтуур, баруун талд бүхээгүүд
   const E=wl(r.x1+.1,(r.y0+r.y1)/2,'E'),s=Math.sign(E.w(1,0)[1]-E.w(0,0)[1]),zN=Z(r.y0-.4)-Z((r.y0+r.y1)/2),q=[zN,zN+.94,zN+1.86];for(let i=0;i<2;i++){const a=q[i]*s,b=q[i+1]*s;stall(E,Math.min(a,b),Math.max(a,b),1.14,s>0?i==1||0:true,s>0?true:i==1||0,s>0?-1:1)}
   const Q=wl(r.x0-.3,r.y0+10.5,'W');sink(Q,-.31);sink(Q,.31);glass(Q,0,1.2);{const z=Z(r.y0+1.6),x=X(r.x0+3);B.box(x-.13,y,z-.13,x+.13,y+.42,z+.13,C('#2f5f96'));B.box(x-.14,y+.42,z-.14,x+.14,y+.45,z+.14,C('#d9dfe4'))}return}
  // Эрэгтэй: булангийн бүхээг, дэргэд нь хоёр угаалтуур, толь
  const N=wl((r.x0+r.x1)/2,r.y0-.4,'N'),s=Math.sign(N.w(1,0)[0]-N.w(0,0)[0]),u=px=>(px-(r.x0+r.x1)/2)*S*s,o=(a,b)=>[Math.min(a,b),Math.max(a,b)];
  stall(N,...o(u(r.x0-.3),u(r.x0+13.4)),1.2,s<0,s>0,s);sink(N,u(r.x0+18.6));sink(N,u(r.x0+27));glass(N,u(r.x0+23.6),1.24);
  for(const py of[r.y0+16.5,r.y0+24.5]){const K=wl(r.x1+.2,py,'E');K.b(0,.13,.32,.26,.42,.6,c);K.b(0,.05,.34,.1,.42,1.05,c);for(const e of[-1,1])K.b(e*.155,.12,.03,.2,.6,.95,c);K.b(0,.04,.03,.03,1.05,1.3,MET);K.b(0,.06,.07,.05,1.26,1.32,MET);K.c(0,.14,.36,.28,1.1)}
  sink(wl(684.5,nook,'S'),0);glass(wl(684.5,nook,'S'),0,.5,1.1,1.7,false)},
 shower(r,L,W,Dp){for(let i=0;i<3;i++){const x=-W/2+1.1+i*1.3;if(x>W/2-1)break;L.b(x,-Dp/2+.25,.04,.04,.9,2.1,C('#c9d2d6'));L.b(x,-Dp/2+.36,.18,.18,2.06,2.1,C('#c9d2d6'))}},
 change(r,L,W,Dp){const n=Math.floor((W-.4)/.42);for(let i=0;i<n;i++){const x=-W/2+.4+i*.42,q=L.w(x,-Dp/2+.25);if(doorNear(r.f,q[0],q[1],1))continue;L.b(x,-Dp/2+.24,.4,.4,0,1.8,i%2?C('#3d7f93'):C('#4a90a5'));L.b(x+.12,-Dp/2+.46,.02,.03,1,1.1,MET);L.c(x,-Dp/2+.24,.4,.4,1.8)}},
 mat(r,L,W,Dp){for(const s of[-1,1]){L.b(s*1.3,-Dp/2+.6,.36,.36,.5,1.8,C('#a8322b'));L.b(s*1.3,-Dp/2+.6,.5,.5,0,.1,C('#222'));L.b(s*1.3,-Dp/2+.6,.08,.08,.1,.5,C('#222'));L.c(s*1.3,-Dp/2+.6,.5,.5,1.8)}},
 tech(r,L,W,Dp){L.b(r.off,-Dp/2+.05,2.4,.05,.9,2.1,C('#1f4d3a'));for(const x of[-1.3,1.3])for(const z of[-1,.9]){L.b(x,z,1.5,.8,.78,.86,C('#b5824b'));for(const s of[-1,1])L.b(x+s*.62,z,.1,.65,0,.78,C('#8c6236'));L.b(x+.5,z-.3,.2,.14,.86,1.02,C('#3b5f7a'));L.c(x,z,1.5,.8)}},
 electric(r,L,W,Dp){for(let i=0;i<Math.min(5,Math.floor((W-1)/.95));i++){const x=-W/2+1+i*.95;L.b(x,-Dp/2+.35,.9,.5,0,2,C('#b7bdc0'));L.b(x,-Dp/2+.61,.8,.02,.1,1.9,C('#a5acb0'));L.b(x,-Dp/2+.625,.22,.01,1.45,1.65,C('#f2c21b'));L.b(x+.3,-Dp/2+.64,.03,.03,.95,1.15,DARK);L.c(x,-Dp/2+.35,.9,.5,1.8)}if(W>6)tdesk(L,W/2-1.6,.6,true)},
 music(r,L){const B=bin(1,'furn'),x=X(797),z=Z(299),y=H;B.box(x-.28,y,z-.7,x+.28,y+1.15,z+.7,C('#2a1b14'));B.box(x-.5,y+.68,z-.65,x-.28,y+.74,z+.65,C('#f3f0e8'));solid(x-.5,z-.7,x+.28,z+.7,y,y+1.1)},
 stage(){},
 comp(r,L,W,Dp){// Урд хана: модон толгойтой самбар, голд том дэлгэц; 1, 2-р салаа нийлмэл, 3-р салаа баруун хананд
  const F0=-Dp/2,WD=C('#d9b57c'),WD2=C('#c39a5e'),BK=C('#101216'),WH=C('#f4f6f7'),PN=C('#eef0f2'),PG=C('#cfd4d8'),TOP=C('#b77c48'),TE=C('#8f5c30'),SD=C('#2e3238'),NV=C('#1d2b4a'),B=bin(r.f,'furn');
  const uv=(x,y,w,h)=>[x/1024,1-(y+h)/1024,(x+w)/1024,1-(y+h)/1024,(x+w)/1024,1-y/1024,x/1024,1-y/1024],WP=uv(1,1,638,358);
  const side=(s,x,zc,w,h0,h1,q)=>{const a=L.w(x,zc+s*w/2),b=L.w(x,zc-s*w/2);bin(r.f,'it').quad([a[0],L.y+h0,a[1]],[b[0],L.y+h0,b[1]],[b[0],L.y+h1,b[1]],[a[0],L.y+h1,a[1]],[1,1,1],q)};
  // Шал: цайвар ламинат
  {const a=L.w(-W/2-.1,F0-.1),b=L.w(W/2+.1,Dp/2+.1);B.box(a[0],L.y+.004,a[1],b[0],L.y+.02,b[1],C('#c3c5c6'));for(let i=1;i<Dp/1.2;i++)L.b(0,F0+i*1.2,W+.1,.008,.02,.0208,C('#a9acae'));for(let i=-2;i<=2;i++)L.b(i*.95,0,.008,Dp+.1,.02,.0208,C('#a9acae'))}
  // Цагаан хавтан хана
  const dz=doors.filter(d=>d.f==r.f).map(d=>[(d.x-L.w(0,0)[0]),(d.z-L.w(0,0)[1])]).map(([x,z])=>{const u=L.w(1,0),v=L.w(0,1),o=L.w(0,0);return[x*(u[0]-o[0])+z*(u[1]-o[1]),x*(v[0]-o[0])+z*(v[1]-o[1])]}).filter(p=>Math.abs(p[0]-W/2)<.4&&Math.abs(p[1])<Dp/2+.1).map(p=>p[1]).sort((a,b)=>a-b);
  {const x=W/2+.02,put=(a,b,h0=.0,h1=CL)=>{if(b-a<.04)return;L.b(x,(a+b)/2,.07,b-a,h0,h1,PN);for(let z=Math.ceil(a/.42)*.42;z<b;z+=.42)L.b(x-.036,z,.004,.012,h0,h1,PG)};let k=F0-.05;for(const d of dz){put(k,d-.6);put(d-.6,d+.6,2.22);k=d+.6}put(k,Dp/2+.05);
   const y=-(W/2+.02),q=[-Dp/2-.05];const cx=(r.x0+r.x1)/2,ws=windows.filter(w=>w.ax=='H'&&w.at==504.5&&(!w.floors||w.floors.includes(2))).flatMap(w=>w.c.map(c=>[c,w.w])).filter(([c])=>c>r.x0&&c<r.x1).map(([c,w])=>[-(c-cx)*S,w*S/2]).sort((a,b)=>a[0]-b[0]);
   L.b(y,0,.07,Dp+.1,0,.86,PN);let u=F0-.05;for(const [c,h] of ws){L.b(y,(u+c-h-.04)/2,.07,c-h-.04-u,.86,CL,PN);L.b(y,c,.07,2*h+.08,2.7,CL,PN);u=c+h+.04}L.b(y,(u+Dp/2+.05)/2,.07,Dp/2+.05-u,.86,CL,PN);
   L.b(0,Dp/2+.02,W+.1,.05,0,CL,PN)}
  // Таазны хавтан
  for(let i=1;i<Dp/.62;i++)L.b(0,F0+i*.62,W,.01,CL-.006,CL-.001,C('#fbf6ea'));for(let i=-3;i<=3;i++)L.b(i*.62,0,.01,Dp,CL-.006,CL-.001,C('#fbf6ea'));
  // Урд хана
  const bx=-.12,HW=4.3;L.b(0,F0-.01,W+.1,.06,0,CL,PN);L.b(bx,F0+.045,HW,.09,2.12,2.82,WD);L.b(bx,F0+.1,HW,.02,2.1,2.14,WD2);L.b(bx,F0+.1,HW,.02,2.8,2.84,WD2);L.b(bx,F0+.03,HW,.06,0,.86,WD);L.b(bx,F0+.03,HW,.05,.86,2.12,WD);
  L.quad('it',bx,F0+.092,HW-.04,2.15,2.79,uv(1,371,1022,148));
  L.b(bx,F0+.1,1.74,.08,.98,2.07,BK);L.quad('itg',bx,F0+.143,1.64,1.05,1.98,WP);
  for(const s of[-1,1]){L.b(bx+s*1.46,F0+.068,1.14,.03,.93,2.06,C('#aeb5b8'));L.b(bx+s*1.46,F0+.078,1.08,.03,.96,2.03,WH);L.b(bx+s*1.46,F0+.12,.9,.06,.9,.93,PG);
   for(const h of[.9,1.2,1.5,1.8,2.08])L.b(bx+s*2.09,F0+.12,.1,.2,h,h+.02,WD2);
   L.b(bx+s*2.32,F0+.12,.17,.17,2.3,2.62,BK);L.b(bx+s*2.32,F0+.21,.1,.01,2.34,2.46,C('#3a3f46'));L.b(bx+s*2.32,F0+.21,.06,.01,2.51,2.57,C('#3a3f46'))}
  board(r.id,L,r.f,bx-1.46,F0+.095,1.06,.97,2.02,'#f3f5f5');
  tdesk(L,-W/2+1.15,F0+1.5,true,-1);{const x=-W/2+1.35,z=F0+1.5,a=L.w(x,z-.018),b=L.w(x,z-.6),c=L.w(x,z-1.018);PCS.push({f:r.f,y:r.f*H,s:a,p:b,n:[c[0]-a[0],c[1]-a[1]]})}
  // Таазнаас өлгөсөн том дэлгэц
  {const x=-.25,z=F0+3.1;L.b(x,z,1.62,.06,2.28,3.2,BK);L.quad('itg',x,z+.032,1.56,2.31,3.17,WP);for(const s of[-1,1])L.b(x+s*.3,z-.03,.04,.04,3.1,CL,C('#8b9296'));L.b(x,z-.05,.8,.05,2.7,2.9,C('#8b9296'))}
  // Агааржуулагч
  L.b(-W/2+.14,F0+.62,.22,.86,2.72,3.02,C('#f6f7f7'));L.b(-W/2+.26,F0+.62,.012,.78,2.745,2.79,C('#aab0b3'));
  // Компьютер: тод дэвсгэр зурагтай дэлгэц, гар, хулгана, дэвсгэр
  const pc=(x,z)=>{const a=L.w(x,z-.0635),b=L.w(x,z+.5),c=L.w(x,z+.9365);PCS.push({f:r.f,y:r.f*H,s:a,p:b,n:[c[0]-a[0],c[1]-a[1]]});L.b(x,z-.08,.55,.03,.865,1.185,BK);L.b(x,z-.1,.05,.03,.745,.92,BK);L.b(x,z-.1,.22,.15,.745,.755,BK);L.quad('itg',x,z-.0635,.51,.885,1.172,WP);L.b(x-.05,z+.13,.38,.12,.745,.762,C('#1c1f24'));L.b(x+.235,z+.13,.17,.19,.745,.749,C('#17191d'));L.b(x+.235,z+.13,.05,.09,.749,.772,C('#30353c'))};
  const row=(x0,n,z)=>{const p=.62,w=n*p,xm=x0+w/2;L.b(xm,z,w,.6,.7,.745,TOP);L.b(xm,z+.302,w,.006,.7,.745,TE);L.b(xm,z-.27,w-.04,.02,.12,.7,SD);for(let i=0;i<=n;i+=2){L.b(x0+i*p+(i==0?.02:i==n?-.02:0),z,.035,.56,0,.7,SD)}for(let i=0;i<n;i++){const x=x0+(i+.5)*p;pc(x,z);chair(L,x,z+.53,NV);L.b(x,z+.04,.44,.4,.6,.69,C('#3a3f47'));L.b(x,z+.245,.2,.012,.64,.655,C('#8b9296'))}L.c(xm,z,w,.6)};
  for(let j=0;j<5;j++){const z=F0+2.62+j*1.29;row(-W/2+.06,4,z);const q=L.w(W/2-.7,z+.2);if(!doorNear(r.f,q[0],q[1],1.05))row(W/2-1.3,2,z)}
  // Баруун ханын мэдээллийн самбарууд, зүүн ханын жижиг самбар
  const px=W/2-.022;side(-1,px,F0+2.35,.34,1.05,2.6,uv(1,541,94,420));side(-1,px,F0+3.5,1.02,1.0,2.6,uv(101,541,264,420));side(-1,px,F0+5.35,1.9,1.05,2.6,uv(371,541,420,340));
  const cp=L.w(W/2-.6,Dp/2-.3);if(!doorNear(r.f,cp[0],cp[1],1.4))cupboard(L,W/2-.6,Dp/2-.26,1,C('#b9bfc2'))},
 gym(){}
};
rooms.forEach((rs,f)=>rs.forEach(r=>{const fn=fns[r.type];if(!fn)return;const cx=X((r.x0+r.x1)/2),cz=Z((r.y0+r.y1)/2),wx=(r.x1-r.x0)*S,wz=(r.y1-r.y0)*S;let k=SIDE[r.side]??0;
 if(!r.side&&(r.type=='store'||r.type=='change'||r.type=='kitchen')){/* хаалганаас хамгийн хол хана */const c=[[0,cx,Z(r.y0)],[1,X(r.x1),cz],[2,cx,Z(r.y1)],[3,X(r.x0),cz]].map(([k,x,z])=>[k,Math.min(9,...doors.filter(d=>d.f==f).map(d=>Math.hypot(d.x-x,d.z-z)))-(windows.some(w=>(w.ax=='H')==(k%2==0)&&Math.abs((w.ax=='H'?Z(w.at)-z:X(w.at)-x))<.6)?.6:0)]);k=c.sort((a,b)=>b[1]-a[1])[0][0]}
 const L=loc(f,cx,cz,k),odd=k%2,W=odd?wz:wx,Dp=odd?wx:wz;if(r.bc){const c=r.side=='N'||r.side=='S'?X(r.bc)-cx:Z(r.bc)-cz;r.off={N:c,S:-c,E:c,W:-c}[r.side]}fn(r,L,W,Dp)}));
/* Чийдэн */
const lamps=[];
rooms.forEach((rs,f)=>rs.forEach(r=>{if(r.name=='Гонх'||r.type=='stage'||/шат$/.test(r.name))return;const gy=r.type=='gym',h=r.type=='gym'||r.type=='stage'?H+CL:CL,w=(r.x1-r.x0)*S,d=(r.y1-r.y0)*S,big=r.type=='gym',sp=big?4.5:3,nx=Math.max(1,Math.round(w/sp)),nz=Math.max(1,Math.round(d/sp));
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=X(r.x0)+w*(i+.5)/nx,z=Z(r.y0)+d*(j+.5)/nz,px=PX(x),py=PY(z);if(f<2&&voids[f+1].some(v=>v!=gymP&&v!=hallP&&inP(v,px,py)))continue;if(r.type=='studio'){lamps.push([f,px,py,r]);continue}if(rs.find(q=>px>q.x0&&px<q.x1&&py>q.y0&&py<q.y1)!=r)continue;
  lamps.push([f,px,py,r]);if(gy)continue;const a=w>=d,lx=Math.min(a?.6:.15,w/4),lz=Math.min(a?.15:.6,d/4),t=f*H+h;bin('c'+f,'paint').box(x-lx-.03,t-.07,z-lz-.03,x+lx+.03,t-.005,z+lz+.03,C('#dcdcd6'));bin('c'+f,'lamp').box(x-lx,t-.085,z-lz,x+lx,t-.069,z+lz)}}));

/* ---------- Чийдэн, цонхны гэрлийн тархалтыг урьдчилан тооцох ---------- */
function bakeLight(){const done=[0,1,2].map(()=>new Uint8Array(AW*AH));
 const go=(f,r,ls,big)=>{if(!ls.length)return;const x0=Math.max(0,Math.floor(r.x0-3-AX)),x1=Math.min(AW,Math.ceil(r.x1+3-AX)),y0=Math.max(0,Math.floor(r.y0-3-AY)),y1=Math.min(AH,Math.ceil(r.y1+3-AY)),w=x1-x0,h=y1-y0,E=new Float32Array(w*h);let s=0;
  for(let j=0;j<h;j+=1)for(let i=0;i<w;i+=1){const px=i+x0+AX,py=j+y0+AY;let e=0;for(const [lx,ly,k,q] of ls){const d=((px-lx)**2+(py-ly)**2)*S*S;e+=k/(d+q)}E[j*w+i]=e;s+=e}
  s/=w*h;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const o=(j+y0)*AW+i+x0;if(done[f][o]&&!(i>3&&j>3&&i<w-4&&j<h-4))continue;done[f][o]=1;litData[o*4+f]=Math.max(75,Math.min(255,150*Math.pow(E[j*w+i]/s,big?.45:.62)))}};
 rooms.forEach((rs,f)=>rs.forEach(r=>{const ls=lamps.filter(l=>l[0]==f&&l[3]==r).map(l=>[l[1],l[2],1,r.type=='gym'?14:2.4]);if(r.type=='stage')for(let i=0;i<4;i++)for(const y of[178,212,252])ls.push([678+i*34,y,1,9]);
  for(const w of windows){if(w.floors&&!w.floors.includes(f)||r.type=='stage')continue;for(const c of w.c){const px=w.ax=='H'?c:w.at,py=w.ax=='H'?w.at:c;if(px>r.x0-9&&px<r.x1+9&&py>r.y0-9&&py<r.y1+9)ls.push([px,py,w.w>30?1.1:.55,1.3])}}go(f,r,ls,r.type=='gym'||r.type=='stage')}));litTex.needsUpdate=true}
/* ---------- Хаягжилт, тэмдэг ---------- */
bakeLight();
await UI.fonts();
const sg=[];rooms.forEach(rs=>rs.forEach(r=>{if(r.id){r.si=sg.length;sg.push(r)}}));
const SC=6,SR=15,sw=2048/SC,sh=2048/SR,suv=i=>{const c=i%SC,r=Math.floor(i/SC),e=1/2048;return[c/SC+e,1-(r+1)/SR+e,(c+1)/SC-e,1-(r+1)/SR+e,(c+1)/SC-e,1-r/SR-e,c/SC+e,1-r/SR-e]};
M.sign=plain({transparent:true,polygonOffset:true,polygonOffsetFactor:-2,map:tex(cv(2048,2048,g=>sg.forEach((r,i)=>{const x=(i%SC)*sw,y=Math.floor(i/SC)*sh,lib=r.id=='108',t=lib?'Номын сан':r.type=='psych'?'Сэтгэл зүйч':r.id;g.textBaseline='middle';let z=lib?66:112;do g.font=`700 ${z--}px ${FONT}`;while(g.measureText(t).width>sw-20);if(lib){g.textAlign='left';let u=x+(sw-g.measureText(t).width)/2;const cc=['#b5359a','#e08a2a','#2f7fc0','#d8b52a','#3f9a55'];[...t].forEach((c,k)=>{g.fillStyle=cc[k%5];g.fillText(c,u,y+sh/2);u+=g.measureText(c).width})}else{g.textAlign='center';g.fillStyle='#fdfdfb';g.fillText(t,x+sw/2,y+sh/2+4)}})))});
M.label=new T.MeshBasicMaterial({map:tex(cv(2048,2048,g=>sg.forEach((r,i)=>{const x=(i%SC)*sw+sw/2,y=Math.floor(i/SC)*sh+sh/2;g.font=`700 92px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=16;g.lineJoin='round';g.strokeStyle='#fff';g.strokeText(r.id,x,y);g.fillStyle='#12303a';g.fillText(r.id,x,y)}))),transparent:true,depthTest:false});
const surrounds=[];rooms.forEach((rs,f)=>rs.forEach(r=>{if(!r.id)return;const cx=(r.x0+r.x1)/2,cy=r.id=='201.в'?300:(r.y0+r.y1)/2;const w=Math.min(3.4,Math.max(1.9,(r.x1-r.x0)*S*.75)),h=w*sh/sw,x=X(cx),z=Z(cy),y=f*H+CL;bin('l'+f,'label').quad([x-w/2,y,z+h/2],[x+w/2,y,z+h/2],[x+w/2,y,z-h/2],[x-w/2,y,z-h/2],[1,1,1],suv(r.si));
 if(!openWC(r))for(const d of doors){if(d.f!=f)continue;const px=PX(d.x),py=PY(d.z);let n=[-d.dz,d.dx];if(px<r.x0-5||px>r.x1+5||py<r.y0-5||py>r.y1+5)continue;if(r.id=='201'&&px+py>1075&&Math.abs(d.dx)<.99&&Math.abs(d.dx)>.01)continue;if(r.id=='201.в'&&Math.abs(d.dx)>.99||r.id=='201.в'&&Math.abs(d.dx)<.01)continue;
  if((X(cx)-d.x)*n[0]+(Z(cy)-d.z)*n[1]>0)n=n.map(v=>-v);const u=[-n[1]*-1,n[0]*-1],W=1.15,h2=W*sh/sw,o=d.w<1.2&&d.w!=14*S?.109:.36,c=[d.x+n[0]*o,d.z+n[1]*o],yy=f*H+2.4;{const q=rooms[f].find(q=>PX(d.x+n[0]*.5)>q.x0-2&&PX(d.x+n[0]*.5)<q.x1+2&&PY(d.z+n[1]*.5)>q.y0-2&&PY(d.z+n[1]*.5)<q.y1+2);if((!q||!q.id)&&!/тэй$/.test(r.id)&&d.w<1.2&&d.w!=14*S)surrounds.push([f,d.x,d.z,u[0],u[1],n[0],n[1],d.w/2])}// хаалганы дээд талд
  const A=[c[0]-u[0]*W/2,c[1]-u[1]*W/2],B=[c[0]+u[0]*W/2,c[1]+u[1]*W/2];bin(f,'sign').quad([A[0],yy,A[1]],[B[0],yy,B[1]],[B[0],yy+h2,B[1]],[A[0],yy+h2,A[1]],[1,1,1],suv(r.si));break}}));
M.board=mat('flat',{map:tex(cv(1024,3384,(g,w)=>{const L=[['Физик','Q = c · m · ΔT','F = m · a      E = m · g · h'],['Математик','a² + b² = c²','S = π · r²      x² − 5x + 6 = 0'],['Монгол хэл','Сайн байцгаана уу?','А Б В Г Д Е Ё Ж З И Й К'],['English','Good morning, class!','I am · You are · He is · She is']];L.forEach((t,i)=>{const y=i*376;g.fillStyle='#1f4f3c';g.fillRect(0,y,w,376);g.globalAlpha=.05;g.fillStyle='#fff';for(let k=0;k<14;k++){g.save();g.translate(rnd()*w,y+rnd()*376);g.rotate(rnd()-.5);g.fillRect(-100,-10,230,22);g.restore()}g.globalAlpha=.92;g.fillStyle='#f4f4ea';g.textBaseline='middle';g.font=`500 38px ${FONT}`;g.fillText(t[0],50,y+60);g.font=`500 78px ${FONT}`;g.fillText(t[1],90,y+180);g.fillStyle='#ffe9a0';g.font=`500 44px ${FONT}`;g.fillText(t[2],90,y+300);g.globalAlpha=1});{const heart=(hx,hy,k,c)=>{g.save();g.translate(hx,hy);g.scale(k,k);g.beginPath();g.moveTo(0,42);g.bezierCurveTo(-62,2,-58,-44,-28,-46);g.bezierCurveTo(-12,-47,-3,-36,0,-26);g.bezierCurveTo(3,-36,12,-47,28,-46);g.bezierCurveTo(58,-44,62,2,0,42);g.closePath();g.fillStyle=c;g.fill();g.restore()};
 // Жижиг пингвин
 const pen=(px,py,k)=>{const E=(x,y,a,b,c,t=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,t,0,7);g.fill()};g.save();g.translate(px,py);g.scale(k,k);E(-18,58,15,7,'#ffb02e');E(18,58,15,7,'#ffb02e');E(-42,14,10,30,'#5b8fc4',.35);E(42,14,10,30,'#5b8fc4',-.35);E(0,10,40,50,'#5b8fc4');E(0,-38,31,29,'#5b8fc4');E(0,18,28,38,'#f7f8f5');E(-10,-36,14,15,'#f7f8f5');E(10,-36,14,15,'#f7f8f5');E(-10,-37,4.5,5.5,'#14202c');E(10,-37,4.5,5.5,'#14202c');E(-20,-26,5,3.5,'#ff9fb2');E(20,-26,5,3.5,'#ff9fb2');g.fillStyle='#ffb02e';g.beginPath();g.moveTo(-8,-29);g.lineTo(8,-29);g.lineTo(0,-18);g.fill();g.restore()};
 g.textAlign='center';['12А','12В','12Б','10Б'].forEach((t,i)=>{const y=(4+i)*376,p=false;g.globalAlpha=1;g.fillStyle='#1f4f3c';g.fillRect(0,y,w,376);g.globalAlpha=.94;g.fillStyle='#f4f4ea';g.font=`700 ${p?180:230}px ${FONT}`;const ty=y+(p?122:200);g.fillText(t,w/2-(p?110:140),ty);heart(w/2+(p?175:215),ty-6,p?1.65:2.1,'#ff5f7e');g.globalAlpha=.55;heart(w/2+(p?290:345),ty-80*(p?.7:1),.62,'#ffb3c1');heart(w/2+(p?295:360),ty+70*(p?.7:1),.45,'#ffb3c1');if(p){g.globalAlpha=1;pen(w/2,y+292,1.12)}});
 {const y=8*376,q=g.createLinearGradient(0,y,w,y+376);q.addColorStop(0,'#0f4a59');q.addColorStop(1,'#1f7f8c');g.globalAlpha=1;g.fillStyle=q;g.fillRect(0,y,w,376);g.fillStyle='#ffffff';g.font=`700 82px ${FONT}`;g.fillText('БАГШ ХӨГЖЛИЙН ӨРӨӨ',w/2,y+165,940);g.fillStyle='#ffd98a';g.font=`500 44px ${FONT}`;g.fillText('Хамтдаа суралцаж, хамтдаа хөгжье',w/2,y+255)}}g.globalAlpha=1;g.textAlign='left'}))});
M.board2=mat('flat',{map:tex(cv(1024,1128,(g,w,h)=>{g.fillStyle='#1f4f3c';g.fillRect(0,0,w,h);g.globalAlpha=.05;g.fillStyle='#fff';for(let k=0;k<20;k++){g.save();g.translate(k*397%w,k*211%h);g.rotate((k%5-2)*.2);g.fillRect(-100,-10,230,22);g.restore()}g.globalAlpha=.94;g.fillStyle='#f4f4ea';g.textAlign='center';g.textBaseline='middle';g.font=`700 250px ${FONT}`;g.fillText('10А',w/2,196);g.font=`700 190px ${FONT}`;g.fillText('10В',w/2,376+128);g.fillStyle='#ffe9a0';g.font=`600 100px ${FONT}`;g.fillText('хамтдаа',w/2,376+282);
 {const y=752,ht=(x,yy,k,c,a=0,o=1)=>{g.save();g.translate(x,yy);g.rotate(a);g.scale(k,k);g.globalAlpha=o;g.fillStyle=c;g.beginPath();g.moveTo(0,34);g.bezierCurveTo(-58,-4,-42,-46,-18,-42);g.bezierCurveTo(-6,-40,0,-30,0,-22);g.bezierCurveTo(0,-30,6,-40,18,-42);g.bezierCurveTo(42,-46,58,-4,0,34);g.fill();g.restore()};
 g.globalAlpha=.94;g.fillStyle='#f4f4ea';g.font=`700 235px ${FONT}`;g.fillText('6В',w/2,y+196);ht(232,y+186,2.3,'#ff5f7e',-.16);ht(792,y+186,2.3,'#ff5f7e',.16);
 for(const [x,yy,k,c,a] of[[96,92,.8,'#ffb3c1',-.3],[84,268,1.05,'#ff8fa6',.2],[362,64,.55,'#ffd0d9',.25],[352,318,.6,'#ffb3c1',-.2],[668,320,.6,'#ffd0d9',.2],[660,62,.55,'#ffb3c1',-.25],[934,96,1.05,'#ff8fa6',.25],[930,276,.8,'#ffb3c1',-.2]])ht(x,y+yy,k,c,a,.85)}g.globalAlpha=1}))});
const exC=cv(512,256,(g,w,h)=>{g.fillStyle='#0b8a3c';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);g.lineCap='round';g.lineWidth=20;g.beginPath();g.moveTo(125,95);g.lineTo(108,145);g.lineTo(140,175);g.lineTo(130,215);g.moveTo(108,145);g.lineTo(88,180);g.lineTo(55,185);g.moveTo(125,95);g.lineTo(80,105);g.lineTo(65,135);g.moveTo(125,95);g.lineTo(155,125);g.lineTo(185,118);g.stroke();g.beginPath();g.arc(143,58,19,0,7);g.fillStyle='#fff';g.fill();g.font=`700 78px ${FONT}`;g.textBaseline='middle';g.fillText('ГАРЦ',222,h/2+4)});
M.exit=new T.MeshBasicMaterial({map:tex(exC)});M.exit.userData.nl=.7;
const face={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]};
const panel=(g,m,x,y,z,s,w,h,uv)=>{const n=face[s],u=[n[1],-n[0]];bin(g,m).quad([x-u[0]*w/2,y,z-u[1]*w/2],[x+u[0]*w/2,y,z+u[1]*w/2],[x+u[0]*w/2,y+h,z+u[1]*w/2],[x-u[0]*w/2,y+h,z-u[1]*w/2],[1,1,1],uv)};
exits.forEach((a,f)=>a.forEach(([px,py,s])=>{const x=X(px),z=Z(py),n=face[s],y=f*H+(px==762?2.55:/^(219|222|828|830)/.test(px)?2.56:2.3);const hang=px==762;bin(f,'paint').box(x-(n[0]?.03:.3),y,z-(n[1]?.03:.3),x+(n[0]?.03:.3),y+.3,z+(n[1]?.03:.3),C('#e8e8e4'));panel(f,'exit',x+n[0]*.033,y,z+n[1]*.033,s,.6,.3);if(hang){panel(f,'exit',x-n[0]*.033,y,z-n[1]*.033,'W',.6,.3);for(const d of[-.25,.25])bin(f,'paint').box(x-.01,y+.3,z+d-.01,x+.01,f*H+CL,z+d+.01,MET)}}));
M.exs=new T.MeshBasicMaterial({map:tex(cv(256,256,g=>{g.fillStyle='#d3201f';g.fillRect(0,0,256,256);g.fillStyle='#fff';g.fillRect(60,90,60,125);g.fillRect(76,62,28,30);g.fillRect(60,48,84,14);g.beginPath();g.moveTo(195,60);g.bezierCurveTo(250,130,235,215,190,215);g.bezierCurveTo(140,210,150,160,175,140);g.bezierCurveTo(178,110,170,90,195,60);g.fill()}))});
ext.forEach((a,f)=>a.forEach(([px,py,s])=>{const n=face[s],x=X(px),z=Z(py),y=f*H,o={E:'W',S:'N'}[s],B=bin(f,'furn'),cx=x+n[0]*.12,cz=z+n[1]*.12,R=C('#cf1f1c');B.cyl(cx,y+.75,y+1.2,cz,.08,.08,12,R);B.cyl(cx,y+1.2,y+1.26,cz,.08,.03,12,R);B.box(cx-.03,y+1.26,cz-.03,cx+.03,y+1.34,cz+.03,DARK);B.bar([cx,y+1.3,cz],[cx+(n[1]?.12:0),y+.95,cz+(n[0]?.12:0)],.02,.02,DARK);panel(f,'exs',x+n[0]*.2,y+1.5,z+n[1]*.2,o,.3,.3)}));
/* Зураг, схем */
const img=async k=>{const i=new Image();i.src=PICS[k];await i.decode();const t=new T.Texture(i);t.colorSpace=T.SRGBColorSpace;t.anisotropy=aniso;t.needsUpdate=true;return[t,i.width/i.height]};
const frame=(f,m,px,py,s,y,w,h)=>{const n=face[s],x=X(px),z=Z(py);bin(f,'paint').box(x-(n[0]?.0:w/2+.05),f*H+y-.05,z-(n[1]?.0:w/2+.05),x+(n[0]?n[0]*.03:w/2+.05),f*H+y+h+.05,z+(n[1]?n[1]*.03:w/2+.05),C('#6d4526'));panel(f,m,x+n[0]*.036,f*H+y,z+n[1]*.036,s,w,h)};
{const [t,a]=await img('photo');M.photo=mat('flat',{map:t});frame(0,'photo',637,580.4,'S',1.45,1.5,1.5/a);
 for(let f=0;f<3;f++){const [t,a]=await img('plan'+(f+1));M['plan'+f]=mat('flat',{map:t});frame(f,'plan'+f,f?722:676,623.7,'N',1.15,1.3,1.3/a)}}
/* Ургамал, сандал */
const pot=(f,px,py)=>{const B=bin(f,'furn'),x=X(px),z=Z(py),y=f*H;B.cyl(x,y,y+.4,z,.17,.22,10,C('#b5572f'));for(let i=0;i<9;i++){const a=i*2.4,h=.5+rnd()*.6;B.bar([x,y+.35,z],[x+Math.cos(a)*.3,y+.4+h,z+Math.sin(a)*.3],.09,.015,pick([C('#3c7a35'),C('#4f9142'),C('#2e6630')]))}solid(x-.2,z-.2,x+.2,z+.2,y,y+1)};
const bench=(f,px,py,k)=>{const L=loc(f,X(px),Z(py),k);L.b(0,0,1.8,.36,.4,.45,C('#b98350'));for(const s of[-1,1])L.b(s*.75,0,.06,.32,0,.4,MET);L.c(0,0,1.8,.36)};


/* ---------- Гадна орчин ---------- */
let envInfo;{const B=bin('out','paint');
 // Үүдний саравч real.js дотор
 // Борооны хоолой
 for(const px of[216,297,506,713,881])B.cyl(X(px),.2,3*H,Z(698)+TH/2+.08,.06,.06,8,C('#d7dcdc'));
 envInfo=buildEnv({T,B:bin('env','paint'),LF:bin('env','leaf'),TW:bin('env','twig'),FR:bin('env','fir'),GR:bin('env','grass'),CB:bin('env','car'),C,S,X,Z,seg,solid,rnd,pick,add,outG,mat,cv,tex,mobile,lite,WHITE,MET,DARK,speck});
 // Нэрийн гэрэлт самбар
 const st=tex(cv(1536,192,(g,w,h)=>{g.font=`800 118px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.shadowColor='#4dff6a';g.shadowBlur=34;g.fillStyle='#eafff0';g.lineWidth=5;g.strokeStyle='#0fae8a';for(let i=0;i<3;i++)g.fillText('ЕБ-ЫН IV СУРГУУЛЬ',w/2,h/2+4);g.shadowBlur=0;g.strokeText('ЕБ-ЫН IV СУРГУУЛЬ',w/2,h/2+4)})),sm=new T.Mesh(new T.PlaneGeometry(9.2,1.15),new T.MeshBasicMaterial({map:st,transparent:true}));sm.position.set(X(505),2*H+3.12,Z(698)+TH/2+.09);G[2].main.add(sm);
}
scene.fog=new T.Fog('#c4d6dd',180,2100);

/* ---------- Зургаас тулгасан засал ---------- */
{const t=new T.Texture(await (async()=>{const i=new Image();i.src=PICS.atlas;await i.decode();return i})());t.colorSpace=T.SRGBColorSpace;t.anisotropy=aniso;t.needsUpdate=true;M.atlas=mat('flat',{map:t})}
{const RL=buildReal({CABS,cabDoor,mat,T,C,S,H,CL,X,Z,PX,PY,bin,loc,SIDE,seg,solid,surf,stamp,aoF,cv,tex,FONT,M,rnd,pick,MET,DARK,WHITE,doors,TH,mobile,lite});for(const [f,x,z,ux,uz,nx,nz,hw] of surrounds)RL.surround(f,x,z,ux,uz,nx,nz,hw,DH,f?RL.OR:RL.TE)}
/* ---------- Нэгтгэж тайзанд нэмэх ---------- */
for(const f of[0,1,2]){const a=blur(aoW[f],9),b=blur(aoF[f],3);for(let i=0;i<AW*AH;i++)aoData[i*4+f]=Math.min(255,255*Math.min(1,a[i]*1.25+b[i]*.45))}for(let i=0;i<AW*AH;i++)aoData[i*4+3]=255;aoTex.needsUpdate=true;
/* Хөнгөн горимд том биетийг нүдээр хувааж, харагдахгүй хэсгийг огт зурахгүй */
const chunks=[];function put(k,geo,m,cast,rec){const [g,mt]=k.split('|'),grp=g=='out'||g=='env'?outG:g=='roof'?roofG:g[0]=='c'?G[+g[1]].ceil:g[0]=='l'?G[+g[1]].lab:mt=='furn'?G[+g].furn:G[+g].main;if(!(lite||cl)||mt=='label')return add(grp,geo,m,cast,rec);
 const P=geo.attributes,ps=P.position.array,ix=geo.index?geo.index.array:Uint32Array.from({length:ps.length/3},(_,i)=>i),cell=g=='env'?38:11,big=ix.length>(g=='env'?3000:900)*3,cs=new Map(),root=new T.Group();grp.add(root);
 for(let i=0;i<ix.length;i+=3){let key=0;if(big){const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3,x=(ps[a]+ps[b]+ps[c])/3,z=(ps[a+2]+ps[b+2]+ps[c+2])/3;key=Math.floor(x/cell)*4096+Math.floor(z/cell)}let l=cs.get(key);l||cs.set(key,l=[]);l.push(ix[i],ix[i+1],ix[i+2])}
 for(const l of cs.values()){const mp=new Map(),id=[];for(const v of l){let q=mp.get(v);if(q===undefined)mp.set(v,q=mp.size);id.push(q)}const n=mp.size,ng=new T.BufferGeometry(),vs=[...mp.keys()];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const v of vs){const x=ps[v*3],z=ps[v*3+2];x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}const cx=(x0+x1)/2,cz=(z0+z1)/2;
  for(const a of['position','normal','color','uv']){const A=P[a],w=A.itemSize,s=A.array,o=a=='normal'?new Int8Array(n*w):a=='color'?new (lite?Uint8Array:Uint16Array)(n*w):new Float32Array(n*w);if(a=='color'&&!m.vertexColors)continue;for(let i=0;i<n;i++)for(let j=0;j<w;j++){let q=s[vs[i]*w+j];if(a=='position')q-=j==0?cx:j==2?cz:0;o[i*w+j]=a=='normal'?Math.round(q*127):a=='color'?(lite?Math.min(255,Math.round(Math.sqrt(q)*255)):Math.min(65535,Math.round(q*65535))):q}ng.setAttribute(a,new T.BufferAttribute(o,w,a=='normal'||a=='color'))}
  ng.setIndex(n<65536?new T.Uint16BufferAttribute(id,1):id);ng.computeBoundingSphere();const me=new T.Mesh(ng,m);me.position.set(cx,0,cz);me.castShadow=cast;me.receiveShadow=rec;root.add(me);me.updateMatrix();me.matrixAutoUpdate=false;chunks.push({me,g,m:mt,f:g[0]=='c'?+g[1]:/^\d$/.test(g)?+g:-1,x:cx,z:cz,y:ng.boundingSphere.center.y,r:ng.boundingSphere.radius})}
 return root}
let tris=0;const meshes={};for(const k in bins){const [g,m]=k.split('|'),grp=g=='out'||g=='env'?outG:g=='roof'?roofG:g[0]=='c'?G[+g[1]].ceil:g[0]=='l'?G[+g[1]].lab:m=='furn'?G[+g].furn:G[+g].main;const glass=m.startsWith('glass'),basic=['lamp','label','exit','exs','glow','scr','itg'].includes(m)||glass;
 const me=meshes[k]=put(k,m=='car'||m=='soft'?LIFE.smooth(bins[k].geo(),m=='soft'?64:38):bins[k].geo(),m=='furn'?M.paint:m=='paint'&&(g=='env'||g=='roof')?M.epaint:M[m],g!='envx'&&!basic&&!['sign','board','photo','pave','atlas','brd','txt','mirror','turf','grid','poly','it'].includes(m)&&!m.startsWith('plan')&&!fType[m]&&m!='grass',!basic&&m!='grass');if(m=='label')me.renderOrder=20;tris+=bins[k].i.length/3;delete bins[k]}
/* Аюулын гарцын сум */
const evac=[0,1,2].map(f=>{const B=new Bin(),R=[.86,.03,.03];for(const [px,py,an,both] of arrows[f]){const a=an*Math.PI/180,x=X(px),z=Z(py),y=f*H+.03,L=both==1&&Math.abs(px-541)<4?1.6:.8,P=(u,v)=>[x+Math.cos(a)*u-Math.sin(a)*v,y,z+Math.sin(a)*u+Math.cos(a)*v],h=L-.42;
  B.quad(P(both?-h:-L,.09),P(h,.09),P(h,-.09),P(both?-h:-L,-.09),R);B.quad(P(h,.27),P(L,0),P(h,-.27),P(h,-.27),R);if(both)B.quad(P(-h,-.27),P(-L,0),P(-h,.27),P(-h,.27),R)}
 const m=new T.Mesh(B.geo(),new T.MeshBasicMaterial({color:'#ff2a20',transparent:true,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));m.visible=false;m.renderOrder=2;G[f].main.add(m);return m});
/* Хаалганы навч */
const leaf=(glass)=>{const B=new Bin(),OAK=C('#f3efe8');if(glass){const c=DARK;B.box(0,.02,-.025,.08,2.05,.025,c);B.box(.92,.02,-.025,1,2.05,.025,c);B.box(.08,.02,-.025,.92,.3,.025,c);B.box(.08,1.97,-.025,.92,2.05,.025,c);B.box(.08,1.0,-.02,.92,1.05,.02,c)}
 else{B.box(0,.01,-.022,1,2.04,.022,OAK);for(const s of[-1,1]){const z=s*.024;for(const [a,b] of[[.18,.95],[1.1,1.9]])B.box(.14,a,Math.min(z,z+s*.008),.86,b,Math.max(z,z+s*.008),C('#ffffff'))}}
 for(const s of[-1,1]){B.box(.88,1.0,s>0?.022:-.07,.9,1.03,s>0?.07:-.022,C('#d3d7d9'));B.box(.78,1.0,s*.06-.01,.9,1.025,s*.06+.01,C('#d3d7d9'))}return B.geo()};
const leaves=[[],[]];doors.forEach(d=>{const n=d.dbl?2:1;for(let i=0;i<n;i++)leaves[d.glass?1:0].push({d,i,w:(d.w-.1)/n})});
const inst=leaves.map((l,g)=>{const m=new T.InstancedMesh(leaf(g),M.paint,l.length);m.frustumCulled=false;m.receiveShadow=true;scene.add(m);return m});
const _m=new T.Matrix4(),_q=new T.Quaternion(),_p=new T.Vector3(),_s=new T.Vector3(),UP=new T.Vector3(0,1,0);let maxF=2;
function setLeaves(all){leaves.forEach((l,g)=>{let ch=false;l.forEach((e,k)=>{const d=e.d;if(!all&&!d.dirty)return;ch=true;const b=Math.atan2(-d.dz,d.dx),s=(d.sgn||1)*d.o*1.5;const sd=e.i?1:-1;_p.set(d.x+sd*d.dx*(d.w/2-.05),d.y,d.z+sd*d.dz*(d.w/2-.05));_q.setFromAxisAngle(UP,e.i?b+Math.PI-s:b+s);_s.set(d.f>maxF?0:e.w,d.f>maxF?0:1,1);_m.compose(_p,_q,_s);inst[g].setMatrixAt(k,_m)});if(ch)inst[g].instanceMatrix.needsUpdate=true});doors.forEach(d=>d.dirty=false)}
{const c=new T.Color();leaves[0].forEach((e,k)=>{const d=e.d,px=PX(d.x),py=PY(d.z),w=d.f==0&&(Math.hypot(px-812.5,py-585)<6||Math.hypot(px-594.5,py-579)<6)||px>630&&px<676&&py>536&&py<549;inst[0].setColorAt(k,c.set(w?'#e9e7e1':['#c08d55','#b98c5a','#a8703c'][d.f]))})}
setLeaves(true);

/* ---------- Гэрэл, зураглагч ---------- */
const cam=new T.PerspectiveCamera(70,1,.13,3200);cam.rotation.order='YXZ';
const hemi=new T.HemisphereLight('#f4f8ff','#b7a48c',2.35);scene.add(hemi);const sun=new T.DirectionalLight('#fff0d2',3.1);sun.position.set(-32,42,66);sun.target.position.set(0,2,2);scene.add(sun,sun.target);
const f1=new T.DirectionalLight('#ffffff',.42);f1.position.set(50,12,-22);const f2=new T.DirectionalLight('#dbe9ff',.22);f2.position.set(-40,10,-40);scene.add(f1,f2);
R.shadowMap.enabled=true;R.shadowMap.type=lite?T.BasicShadowMap:T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;sun.castShadow=true;const sm=Math.min(R.capabilities.maxTextureSize,lite?2048:mobile?2048:4096);sun.shadow.mapSize.set(sm,sm);Object.assign(sun.shadow.camera,{left:-48,right:48,top:38,bottom:-40,near:5,far:190});sun.shadow.bias=-.0016;sun.shadow.normalBias=.05;
let quality=Math.min(devicePixelRatio||1,lite?1:mobile?1.6:1.75);
const resize=()=>{const w=UI.canvas.clientWidth||innerWidth,h=UI.canvas.clientHeight||innerHeight,k=[w,h,quality].join();if(k==rk)return;rk=k;if(R.getPixelRatio()!=quality)R.setDrawingBufferSize(w,h,quality);else R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?82:h<480?62:70;cam.updateProjectionMatrix();sized?.()};let rk='',sized=null,lw=0,lh=0;addEventListener('resize',()=>{resize();if(sized)draw()});if(window.ResizeObserver)new ResizeObserver(()=>{const c=UI.canvas;if(c.clientWidth!=lw||c.clientHeight!=lh){lw=c.clientWidth;lh=c.clientHeight;resize();if(sized)draw()}}).observe(UI.canvas);resize();

/* ---------- Дүрслэлийн түвшин, LED дэлгэц ---------- */
const led=buildLED({T,FONT,photo:M.photo.map.image,lite,w:4.59,h:2.58,U});led.mesh.position.set(X(698.5),H+2.32,Z(296.4));G[1].main.add(led.mesh);led.seek(2);led.tick(0,true,true);
scene.traverse(o=>{const m=o.material;if(m&&m.isShaderMaterial){m.uniforms.lin=WX.lin;m.fragmentShader='uniform float lin;\n'+m.fragmentShader.replace(/}\s*$/,'gl_FragColor.rgb=mix(gl_FragColor.rgb,pow(max(gl_FragColor.rgb,vec3(0.)),vec3(2.2)),lin);}');m.needsUpdate=true}});
const base={lamp:M.lamp.color.clone(),glow:M.glow.color.clone()};
let mirS=null;const post=lite||cl?null:buildPost({T,R,scene,cam,U,lin:WX.lin,H,mir:on=>{const f=api.floor();if(on){mirS=G.map(g=>[g.main.visible,g.furn.visible,g.ceil.visible]);G.forEach((g,i)=>{if(i!=f){g.furn.visible=false;g.ceil.visible=false;if(i!=f+1)g.main.visible=false}})}else G.forEach((g,i)=>[g.main.visible,g.furn.visible,g.ceil.visible]=mirS[i])},hdr:on=>{M.lamp.color.copy(base.lamp).multiplyScalar(on?2.6:1);M.glow.color.copy(base.glow).multiplyScalar(on?1.25:1);led.mat.color.setScalar(on?1.35:1)}});
// Чанарын шатлал: [түвшин, нягтрал]. Удаашрахад нэг шат бууж, тэр түвшнээ дараагийн удаад санана
const LV=phone&&lite?[[0,1.75],[0,1.5],[0,1.3],[0,1.15]]:phone&&cl?[[0,2],[0,1.75],[0,1.5],[0,1.3],[0,1.15]]:lite?[[0,1.5],[0,1.25],[0,1],[0,.9],[0,.8],[0,.75]]:cl?[[0,1.75],[0,1.4],[0,1.15],[0,1],[0,.85],[0,.75]]:mobile?[[0,1.5],[0,1.2],[0,1],[0,.8],[0,.65]]:[[2,1.5],[2,1.2],[2,1],[1,1],[1,.85],[0,1],[0,.8],[0,.65]],dpr=()=>lite?Math.max(1.25,Math.min(devicePixelRatio||1,phone?1.75:1.5)):Math.min(devicePixelRatio||1,3);
const auto=lite||cl,lv0=auto?0:UI.level?.()|0;let lv=Math.max(0,Math.min(LV.length-1,lv0%100)),tier=LV[lv][0],ultra=false;quality=Math.min(dpr(),LV[lv][1]);
const setLevel=(n,save)=>{lv=n;quality=Math.min(dpr(),LV[n][1]);if(tier!=LV[n][0]){tier=LV[n][0];if(post){sized=null;post.set(0);resize();sized=onSize;post.set(tier)}}resize();if(save)UI.level?.(n)};const setTier=t=>{tier=t;post?.set(t)};
const setUltra=v=>{if(!post)return false;ultra=v;quality=v?Math.min(2.5,Math.max(1.5,(devicePixelRatio||1)*1.25)):Math.min(dpr(),LV[lv][1]);tier=v?3:LV[lv][0];const q=Math.min(R.capabilities.maxTextureSize,v?8192:mobile?2048:4096);if(sun.shadow.mapSize.x!=q){sun.shadow.mapSize.set(q,q);sun.shadow.map?.dispose();sun.shadow.map=null;R.shadowMap.needsUpdate=true}post.set(tier);resize();draw();return true};
let hold=0;const draw=()=>{if(api.hold&&++hold%20)return;if(post&&tier)post.render(mode=='walk'&&!!api.room(),api.floor()*H);else{if(lite||cl)liteFrame();R.render(scene,cam)}};
// Хөнгөн горим: гэрлийн утгыг дамжуулж, өрөө, давхар, зайгаар нь харагдах биетийг шүүнэ
let cullN=0;const LIM=[1,1,1,1,.85,.7];function cull(all){const inn=mode=='walk'?api.room():null,f=api.floor(),k=cl?1:LIM[lv]??1,near=all||performance.now()<stairT||inn&&(inn.type=='gym'||inn.type=='stage'||!inn.id&&/шат|танхим$|хэсэг$/.test(inn.name)),sx=X(735),sz=Z(545),cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,well=Math.hypot(cam.position.x-sx,cam.position.z-sz)<42,deco=/^(furn|soft|glow|fir|atlas|brd|txt|sign|net|scr|it|itg|exit|exs|lamp|mirror|grid)$/;
 for(const c of chunks){let v=true;if(!all&&mode=='walk'){const d=(Math.hypot(c.x-cx,c.y-cy,c.z-cz)-c.r)*(cl?.55:1);if(c.f<0)v=c.g=='env'?cl||d<(inn?190:260)*k:true;else{const dc=deco.test(c.m)||c.g[0]=='c';if(inn){const df=Math.abs(c.f-f);v=(df==0||near&&df<2||well&&c.m!='furn'&&Math.hypot(c.x-sx,c.z-sz)<c.r+7||c.m=='ext'||c.m=='glassOut')&&d<(c.m=='furn'?26:dc?38:70)*k}else v=d<(dc?24:90)*k}}c.me.visible=v}}
function liteFrame(){if(cl){if(R.shadowMap.needsUpdate){const g=G.map(q=>[q.main.visible,q.furn.visible]);cull(true);G.forEach((q,i)=>{if(i<=maxF)q.main.visible=q.furn.visible=true});R.render(scene,cam);G.forEach((q,i)=>[q.main.visible,q.furn.visible]=g[i]);cullN=0}if(cullN--<=0){cullN=mode=='walk'?4:20;cull()}return}LU.uHs.value.copy(hemi.color).multiplyScalar(hemi.intensity);LU.uHg.value.copy(hemi.groundColor).multiplyScalar(hemi.intensity);LU.uSun.value.copy(sun.color).multiplyScalar(sun.intensity);LU.uSd.value.copy(sun.position).sub(sun.target.position).normalize();
 if(R.shadowMap.needsUpdate){const g=G.map(q=>[q.main.visible,q.furn.visible]);cull(true);G.forEach((q,i)=>{if(i<=maxF)q.main.visible=q.furn.visible=true});LU.uSO.value=0;LU.uSh.value=nTex;R.render(scene,cam);G.forEach((q,i)=>[q.main.visible,q.furn.visible]=g[i]);cullN=0}
 if(sun.shadow.map){LU.uSh.value=sun.shadow.map.texture;LU.uSM.value.copy(sun.shadow.matrix);LU.uSO.value=1}if(cullN--<=0){cullN=mode=='walk'?5:20;cull()}}
if(lite||cl)R.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||a.z-b.z);
/* ---------- Хөдөлгөөн ---------- */
const P={x:envInfo.gate[0]+.5,y:0,z:envInfo.gate[1]-1.5,yaw:-.12,pitch:.06};let mode='intro',orb={a:.42,e:.42,d:70,tx:2,ty:3,tz:8};
const inPoly=(f,px,py)=>inP(f==2?poly3:poly,px,py);
function ground(x,z,y){const px=PX(x),py=PY(z);let best=-1e9,block=false;const t=h=>{if(h<=y+.5){if(h>best)best=h}else if(h<y+1.72)block=true};t(0);
 for(const f of[1,2])if(inPoly(f,px,py)&&!voids[f].some(v=>inP(v,px,py)))t(f*H);if(y>6.4&&onRoofP(px,py))t(roofY(x,z));
 for(const s of surf)if(x>=s.x0&&x<=s.x1&&z>=s.z0&&z<=s.z1){const k=s.ax=='x'?(x-s.x0)/(s.x1-s.x0):(z-s.z0)/(s.z1-s.z0);t(s.h0+(s.h1-s.h0)*k)}return{h:best,block}}
const RAD=.27;function push(x,z,y){for(let it=0;it<3;it++){const l=grid.get(Math.floor(x/cell)+','+Math.floor(z/cell));if(!l)break;let hit=false;for(const c of l){if(y+.5>=c.y1||y+1.6<=c.y0)continue;let qx,qz;if(c.seg){const dx=c.x1-c.x0,dz=c.z1-c.z0,q=dx*dx+dz*dz,t=q?Math.max(0,Math.min(1,((x-c.x0)*dx+(z-c.z0)*dz)/q)):0;qx=c.x0+dx*t;qz=c.z0+dz*t}else{qx=Math.max(c.x0,Math.min(c.x1,x));qz=Math.max(c.z0,Math.min(c.z1,z))}
  const r=RAD+(c.r||0);let ex=x-qx,ez=z-qz,d=Math.hypot(ex,ez);if(d>=r)continue;hit=true;if(d<1e-5){const o=[[x-c.x0,-1,0],[c.x1-x,1,0],[z-c.z0,0,-1],[c.z1-z,0,1]].sort((a,b)=>a[0]-b[0])[0];x+=o[1]*(o[0]+r);z+=o[2]*(o[0]+r)}else{x=qx+ex/d*r;z=qz+ez/d*r}}if(!hit)break}return[x,z]}
function step(dx,dz){const L=Math.hypot(dx,dz),n=Math.max(1,Math.ceil(L/.12));for(let i=0;i<n;i++){const ox=P.x,oz=P.z;let [x,z]=push(P.x+dx/n,P.z+dz/n,P.y),g=ground(x,z,P.y);
  if(g.block){[x,z]=push(ox+dx/n,oz,P.y);g=ground(x,z,P.y);if(g.block){[x,z]=push(ox,oz+dz/n,P.y);g=ground(x,z,P.y)}if(g.block)return}
  P.x=x;P.z=z;P.y=g.h>P.y?P.y+Math.min(g.h-P.y,.09):Math.max(g.h,P.y-.12)}}
// Гадаа намхан (1 м хүртэл) саадад тулаад урагшилсаар байвал дээгүүр нь давуулна
let vlt=null,vt=0;const fr=(x,z,y)=>{const q=push(x,z,y);return Math.hypot(q[0]-x,q[1]-z)<.002};
function vault(dx,dz){const L=Math.hypot(dx,dz);if(!L)return false;for(const a of[0,.3,-.3,.6,-.6,.95,-.95]){const c=Math.cos(a),s=Math.sin(a),ux=(dx*c-dz*s)/L,uz=(dx*s+dz*c)/L;for(let d=.15;d<=3;d+=.1){const x=P.x+ux*d,z=P.z+uz*d;if(!fr(x,z,P.y+.5))break;if(d<.45||!fr(x,z,P.y))continue;const g=ground(x,z,P.y);if(g.block||Math.abs(g.h-P.y)>.5)continue;vlt={x0:P.x,z0:P.z,y0:P.y,x,z,y:g.h,t:0,T:.3+d*.14};return true}}return false}
const keys={},joy={x:0,y:0};let jy=0,vy=0,crouch=false,eye=1.62,held=false;const jump=()=>{if(jy<=0&&mode=='walk'&&!api.sit){vy=4.6;jy=.001}};
addEventListener('keydown',e=>{if(e.target.closest?.('input,textarea'))return;keys[e.code]=true;if(mode=='walk'&&/^(Arrow|Space)/.test(e.code))e.preventDefault();if(e.code=='Space'){held=true;jump()}if((e.code=='KeyC'||e.code=='ControlLeft')&&!e.repeat&&mode=='walk')UI.crouch?.(crouch=!crouch);if(e.code=='KeyM'&&mode!='intro')UI.toggleMap();if(e.code=='Escape')UI.closeMap()});
addEventListener('keyup',e=>{keys[e.code]=false;if(e.code=='Space')held=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
const cvs=UI.canvas,ptr=new Map();let jid=null,pinch=0;
const look=(dx,dy,k)=>{P.yaw-=dx*k;P.pitch=Math.max(-1.35,Math.min(1.35,P.pitch-dy*k))};
cvs.addEventListener('pointerdown',e=>{UI.closeMap();ptr.set(e.pointerId,UI.pt(e));try{cvs.setPointerCapture(e.pointerId)}catch{}
 if(mode=='walk'){if(e.pointerType=='mouse'){if(document.pointerLockElement!=cvs)try{cvs.requestPointerLock()?.catch?.(()=>{})}catch{}}else UI.touch?.()}});
cvs.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(document.pointerLockElement==cvs){if(mode=='walk'&&!api.grab)look(e.movementX,e.movementY,.0022);return}if(!p)return;const q=UI.pt(e),dx=q.x-p.x,dy=q.y-p.y;
 if(e.pointerId==jid){const l=Math.hypot(dx,dy),m=52,k=l>m?m/l:1;joy.x=dx*k/m;joy.y=dy*k/m;UI.joy(p.x,p.y,dx*k,dy*k,true);return}
 if(mode=='walk')look(dx,dy,e.pointerType=='touch'?2.6/Math.max(420,Math.min(innerWidth,innerHeight)*1.25):.0052);else if(mode=='over'){if(ptr.size==2){const [a,b]=[...ptr.values()];p.x=q.x;p.y=q.y;const d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)orb.d=Math.max(18,Math.min(240,orb.d*pinch/d));pinch=d;return}orb.a-=dx*.006;orb.e=Math.max(.12,Math.min(1.5,orb.e+dy*.005))}p.x=q.x;p.y=q.y});
const up=e=>{ptr.delete(e.pointerId);pinch=0;if(e.pointerId==jid){jid=null;joy.x=joy.y=0;UI.joy(0,0,0,0,false)}};cvs.addEventListener('pointerup',up);cvs.addEventListener('pointercancel',up);
cvs.addEventListener('wheel',e=>{if(mode=='over'){orb.d=Math.max(18,Math.min(240,orb.d*(1+e.deltaY*.001)));e.preventDefault()}},{passive:false});

/* ---------- Горим ---------- */
function showFloors(n){maxF=n;const cut=mode=='over'&&n<3;G.forEach((g,f)=>{const v=f<=n;g.main.visible=g.furn.visible=v;g.ceil.visible=cut?f<n:v;g.lab.visible=cut&&f==n});roofG.visible=!cut;setLeaves(true);R.shadowMap.needsUpdate=true}
let evOn=false;const setEvac=v=>{evOn=v;evac.forEach(m=>m.visible=v)};
const api={
 mode:()=>mode,rooms,pos:P,floor:()=>Math.max(0,Math.min(2,Math.floor((P.y+.6)/H))),
 walk(){mode='walk';life.AU.init();MU.init();showFloors(3);UI.mode('walk')},over(n=3){if(mode!='over'||(n<3&&orb.e<.75)){orb.d=n<3?56:64;orb.e=n<3?.95:.5}mode='over';document.exitPointerLock?.();showFloors(n);UI.mode('over',n)},
 evac:setEvac,evacOn:()=>evOn,
 room(){const px=PX(P.x),py=PY(P.z),f=api.floor();if(!(py>=700&&py<742&&px>714&&px<838&&f==0)&&!inPoly(f,px,py))return null;return rooms[f].find(r=>px>=r.x0-1&&px<=r.x1+1&&py>=r.y0-1&&py<=r.y1+1&&!(r.id=='201.в'&&px+py<1071))||{name:'Коридор'}},
 go(r){// Өрөөний хаалганы дотор талд зогсоно
  const ok=doors.filter(d=>d.f==r.f&&PX(d.x)>=r.x0-6&&PX(d.x)<=r.x1+6&&PY(d.z)>=r.y0-6&&PY(d.z)<=r.y1+6);let cx=X((r.x0+r.x1)/2),cz=Z((r.y0+r.y1)/2);if(r.id=='201.в'){cx=X(792);cz=Z(296)}if(openWC(r)){P.y=r.f*H;const w=r.x0<500;[P.x,P.z]=push(X(w?446:664),Z(w?566:552),P.y);P.yaw=w?0:Math.PI/2;P.pitch=-.05;if(mode!='walk')api.walk();return}
  const d=r.id=='201.в'?ok.find(d=>Math.abs(d.dx)>.1&&Math.abs(d.dx)<.9):ok[0];let x=cx,z=cz;if(d){let n=[-d.dz,d.dx];if((cx-d.x)*n[0]+(cz-d.z)*n[1]<0)n=[d.dz,-d.dx];x=d.x+n[0]*.75;z=d.z+n[1]*.75}
  P.y=r.f*H;[P.x,P.z]=push(x,z,P.y);P.yaw=Math.atan2(-(cx-P.x),-(cz-P.z));P.pitch=-.05;if(mode!='walk')api.walk()},
 goto(px,py,f){const x=X(px),z=Z(py);P.y=f*H;const g=ground(x,z,P.y);if(g.block||Math.abs(g.h-f*H)>.6)return false;[P.x,P.z]=push(x,z,P.y);if(mode!='walk')api.walk();return true},
 joy,crouched:()=>crouch||!!api.sit,jump(h){held=!!h;if(h)jump()},crouch(v){return crouch=v??!crouch},touchDevice:mobile,phone,step,ground,push,X,Z,PX,PY,tris,R,scene,cam,sync(){cullN=0},render(){frameCam(0);draw()},led,setTier,setUltra,isUltra:()=>ultra};
function frameCam(dt){if(mode=='walk'){cam.position.set(P.x,P.y+eye+bob+(api.hop||0)+Math.max(0,jy),P.z);cam.rotation.set(P.pitch,P.yaw,0)}else{if(mode=='intro')orb.a+=dt*.05;const ty=mode=='intro'?(innerWidth<innerHeight?-12:2):maxF<3?maxF*H+1:orb.ty,k=innerWidth<innerHeight?1.95:1,d=orb.d*k;cam.position.set(orb.tx+Math.sin(orb.a)*Math.cos(orb.e)*d,ty+Math.sin(orb.e)*d,orb.tz+Math.cos(orb.a)*Math.cos(orb.e)*d);cam.lookAt(orb.tx,ty,orb.tz);if(mode=='intro')innerWidth>innerHeight?cam.rotateY(.2):cam.rotateX(-.1)}}
let bad=0,bob=0,ph=0,last=0,slow=0,cnt=0,ui=0;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Цөөн хэдэн кадр гацсанд биш, тогтмол удаашралд л хариулна. Буулгаад нэмэр болоогүй бол дэлгэц өөрөө удаан гэж үзээд буцаана
const ad={f:[],wait:0,good:0,cap:0,up:false,from:null,ref:0,off:lv0>=100};function adapt(raw,t){if(ad.off||document.hidden)return;if(raw>400||raw<=0){ad.f.length=0;ad.wait=t+2500;return}if(!ad.wait)ad.wait=t+(lite||cl?1500:4000);if(t<ad.wait)return;ad.f.push(raw);if(ad.f.length<(lite||cl?36:90))return;const m=ad.f.sort((a,b)=>a-b)[lite||cl?18:45];ad.f.length=0;
 // Удаашвал нэг шат буулгаж, тогтвортой болмогц буцааж ахиулна. Утсан дээр секундэд 30 кадр хангалттай
 if(auto){if(ad.cap&&t-ad.capT>120000)ad.cap=0;if(m>(phone?36:27)){ad.good=0;if(ad.up){ad.cap=lv+1;ad.capT=t;ad.up=false}if(lv<LV.length-1){setLevel(lv+1);ad.wait=t+800}else if(m>60)UI.slow?.();else ad.wait=t+3000}else if(m<(phone?24:20)&&lv>ad.cap){if(++ad.good>=5){ad.good=0;ad.up=true;setLevel(lv-1);ad.wait=t+1200}}else{ad.good=0;if(m<27)ad.up=false}return}
 if(m<25){ad.from=null;return}if(lv>=LV.length-1){ad.off=true;if(m>55)UI.slow?.();if(ad.from!=null&&m>ad.ref*.92){setLevel(ad.from);UI.level?.(ad.from+100)}return}if(ad.from==null){ad.from=lv;ad.ref=m}setLevel(Math.min(LV.length-1,lv+(m>40?2:1)),true);ad.wait=t+(lite?500:1500)}
let stairT=0;function tick(t){if(api.stop)return;requestAnimationFrame(tick);const dt=Math.min(.05,(t-last)/1000||0);const raw=t-last;last=t;if(!ultra&&mode!='intro')adapt(raw,t);
 if(mode=='walk'){let fx=(keys.KeyD||keys.ArrowRight&&!0?1:0)-(keys.KeyA?1:0),fz=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);if(keys.ArrowRight&&!keys.KeyD)fx-=1;const tr=(keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0);P.yaw+=tr*dt*2;fx+=joy.x;fz-=joy.y;let l=Math.hypot(fx,fz);if(l>1){fx/=l;fz/=l;l=1}
  const run=keys.ShiftLeft||keys.ShiftRight||UI.run(),v=(crouch?1.35:run?6.2:4.1)*dt;if(jy>0){vy-=13*dt;jy+=vy*dt;if(jy<=0){jy=0;vy=0;life.step(ph+=3.2,!!api.room());if(held)jump()}}eye+=((api.sit?1.14:crouch?1.12:1.62)-eye)*Math.min(1,dt*12);const s=Math.sin(P.yaw),c=Math.cos(P.yaw);if(vlt){vlt.t+=dt;const k=Math.min(1,vlt.t/vlt.T);P.x=vlt.x0+(vlt.x-vlt.x0)*k;P.z=vlt.z0+(vlt.z-vlt.z0)*k;P.y=vlt.y0+(vlt.y-vlt.y0)*k+Math.sin(k*Math.PI)*.75;if(k>=1||api.sit){P.y=vlt.y;vlt=null;vt=0;life.step(ph+=3.2,false)}}else if(!api.sit){const wx=(fx*c-fz*s)*v,wz=(-fx*s-fz*c)*v,ax=P.x,az=P.z;step(wx,wz);const go=((P.x-ax)*wx+(P.z-az)*wz)/(v*Math.max(.01,l));if(l>.3&&go<v*l*.45&&P.y<2&&!api.room()){vt+=dt;if(vt>.16&&vault(wx,wz))vt=0;else if(vt>.5)vt=.1}else vt=0}if(l>.05&&!api.sit){ph+=dt*(run?13:10);life.step(ph,!!api.room());if(!still)bob=Math.sin(ph)*.022}else bob*=.85;
  for(const d of doors){const e=Math.hypot(d.x-P.x,d.z-P.z),near=!d.lock&&Math.abs(P.y-d.y)<1.2&&e<(d.o>.02?2:1.75);if(near&&d.o<.02&&!d.fix){const b=Math.atan2(-d.dz,d.dx);d.sgn=((-Math.sin(b))*(P.x-d.x)+(-Math.cos(b))*(P.z-d.z))<0?1:-1}const o=Math.max(0,Math.min(1,d.o+(near?dt*3.2:-dt*1.6)));if(o!=d.o){d.o=o;d.dirty=true}}setLeaves(false);
  const f=api.floor(),inn=api.room(),mainStair=inn&&/шат|танхим$|хэсэг$/.test(inn.name)&&!inn.id;if(mainStair||!inn)stairT=t+1500;G.forEach((g,i)=>g.furn.visible=!inn||i==f||t<stairT&&Math.abs(i-f)<2)}
 if(evOn&&!still)evac.forEach(m=>m.material.opacity=.65+.35*Math.sin(t/260));
 life.update(dt,mode);api.nightTick(dt);if(mode=='walk'){const g=envInfo.gate;UI.gate(Math.hypot(P.x-g[0],P.z-g[1])<2.1)}
 api.pre?.(t);frameCam(dt);sky.position.copy(cam.position);{const px=PX(P.x),py=PY(P.z);led.tick(dt,mode=='walk'&&Math.abs(P.y-H)<1.5&&px>640&&px<860&&py>140&&py<330)}api.late?.(t);draw();
 if(++ui%(lite?10:6)==0){UI.tick(api);const rm=mode=='walk'&&api.room();MU.tick(!!rm&&rm.id=='201')}}
const gx=X(755);const life=buildLife({T,C,Bin,W:WX,scene,R,sun,hemi,sky,fog:scene.fog,env:envInfo,sills,envSky,carMat:M.car,inside:()=>api.room(),X,Z,H,solid,P,cam,mobile,lite,UI,FONT,still,mats:[M.glassOut,M.car,M.hall,M.class,M.wc,M.gym].map(m=>(m.userData.e=m.envMapIntensity,m)),
 roofH(x,z){const px=PX(x),py=PY(z);if(px>=709&&px<=844&&py>698&&py<=760)return 3;if(inP(poly3.map(q=>q),px,py)||inP(poly3,px+4,py)||inP(poly3,px-4,py)||inP(poly3,px,py+4)||inP(poly3,px,py-4))return 3*H;if(px>128&&px<330&&py>227&&py<580)return 2*H;return 0}});api.life=life;Object.assign(api,{nt:NT.uNt,skyM:sky,chunks,G,lite,mirrors:mat.mir,bowls:BOWLS,pcs:PCS,chess:CHT,boards:BRDS,flat:o=>mat('flat',o),cabs:CABS,mon:mat.mon||(MON.length?MON:null)});
// Урлаг заалын дуу: заалд ороход аажмаар эгшиглэж, гарахад намдана. Хөтөч дууг зөвхөн дэлгэц дээр дарсны дараа зөвшөөрдөг тул даралт бүрд идэвхжүүлнэ.
const MU=(()=>{const VOL=.42;let g=null,an=null,bins8=null,buf=null,src=null,st=0,want=false,off=0,t0=0,retry=0,err='';const ctx=()=>life.AU.ctx();
 const load=async()=>{if(st||performance.now()<retry)return;st=1;try{const r=await fetch('music.mp3');if(!r.ok)throw Error('HTTP '+r.status);const d=await r.arrayBuffer(),O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let c=ctx()[0];try{c=new O(2,1,mobile?22050:32000)}catch{}buf=await new Promise((ok,no)=>{const p=c.decodeAudioData(d,ok,no);p?.catch?.(no)});st=2}catch(e){err=String(e?.message||e);console.warn('music',err);st=0;retry=performance.now()+6000}};
 const play=ac=>{if(src)return;src=ac.createBufferSource();src.buffer=buf;src.loop=true;src.connect(g);t0=ac.currentTime-off;src.start(0,off)},stop=ac=>{if(!src)return;off=(ac.currentTime-t0)%buf.duration;src.stop();src.disconnect();src=null};
 return{init(){const c=ctx();if(!c||g)return;const [ac,out]=c;g=ac.createGain();g.gain.value=0;an=ac.createAnalyser();an.fftSize=256;an.smoothingTimeConstant=.82;bins8=new Uint8Array(an.frequencyBinCount);g.connect(an).connect(out);load()},
  tick(inHall){const c=ctx(),blocked=inHall&&life.AU.on()&&(!c||c[0].state!='running');UI.sound?.(blocked);if(!c||!g)return;const ac=c[0];if(!st)load();const w=inHall&&st==2&&!document.hidden&&ac.state=='running';if(w==want)return;want=w;g.gain.cancelScheduledValues(ac.currentTime);g.gain.setTargetAtTime(w?VOL:0,ac.currentTime,w?.9:.45);if(w)play(ac);else setTimeout(()=>{if(!want)stop(ac)},2200)},
  bars(){if(!want||!an)return null;an.getByteFrequencyData(bins8);return bins8},
  info(){let pk=0;if(an){const f=new Float32Array(an.fftSize);an.getFloatTimeDomainData(f);for(const v of f)pk=Math.max(pk,Math.abs(v))}return{st,want,err,ac:ctx()?.[0].state,g:g?.gain.value,pk,d:buf?.duration}}}})();
for(const n of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(n,()=>{if(mode!='walk')return;life.AU.init();MU.init()},true);
document.addEventListener('visibilitychange',()=>MU.tick(false));
api.music=MU.info;led.bars=MU.bars;
let isWin=false;api.winter=()=>isWin;const swap=w=>{sun.position.set(...(w?[27,33,68]:[-32,42,66]));sky.material.uniforms.sd.value.copy(sun.position).normalize();for(const [k,v] of[['env|leaf',!w],['env|grass',!w],['env|twig',w]])if(meshes[k])meshes[k].visible=v;R.shadowMap.needsUpdate=true};
api.season=(w,soft)=>{isWin=w;life.season(w,soft);if(soft){sGo=w?1:0;sMid=false;return}sGo=null;WX.snow.value=w?1:0;WX.wet.value=0;WX.rain.value=0;swap(w);life.season(w);UI.season?.(w)};// 30 минутын эргэлт: 20 минут өдөр, 10 минут шөнө, 2 минутын турш аажмаар шилжинэ. Тог зөвхөн 1 давхрын товчоор асч унтарна
api.setClock=t=>{cOff=t-Date.now();nk0=true};const PH=()=>{const m=NOW()/3e5,k=((Math.floor(m)%6)+6)%6+m%1;return{night:k>=4,u:(k>=4?k-4:k)*300}};let pwS={v:1,t:0},nk=0,nk0=true,pk=1,lastOn=true,force=null,sGo=null,sMid=false,wetGo=null;const DUSK=120,cl1=(v,m)=>Math.max(-m,Math.min(m,v));
api.locked=LKD;api.roofW={px:RW,th:TH};api.roofY=roofY;api.onRoof=()=>P.y>6.9&&onRoofP(PX(P.x),PY(P.z));api.lockRoom=[X(737),Z(398.5),X(805),Z(472)];api.power=()=>!!pwS.v;api.isNight=()=>(force??PH()).night;api.light=(v,t)=>{pwS={v:v?1:0,t:t??NOW()}};api.force=(n,on)=>{force=n==null?null:{night:n,u:1e9};if(on!=null)pwS={v:on?1:0,t:1};nk=n?1:0;pk=on?1:0};
const dirV=new T.Vector3();api.dark=()=>nk;api.nightTick=dt=>{const h=force??PH(),on=api.power(),q=Math.min(1,h.u/DUSK),e=q*q*(3-2*q),to=h.night?e:1-e;if(nk0){nk=to;nk0=false}else nk+=cl1(to-nk,dt/20);if(on!=lastOn){lastOn=on;life.night?.clunk(on)}pk+=cl1((on?1:0)-pk,dt/.9);life.calm(q<1||sGo!=null);
 if(sGo!=null){const v=WX.snow.value+=cl1(sGo-WX.snow.value,dt/40);if(!sMid&&Math.abs(v-sGo)<=.5){sMid=true;swap(isWin)}if(v==sGo)sGo=null}else if(wetGo!=null){life.wet(wetGo);wetGo=null}
 const inn=mode=='walk'&&!!api.room(),dk=nk*(inn?1-pk:1);const u=NT.uNt.value;u.x=nk;u.y=pk;u.z+=((mode=='walk'?Math.max(0,dk*1.25-.25):0)-u.z)*Math.min(1,dt*3);u.w=1;cam.getWorldDirection(dirV);NT.uNd.value.lerp(dirV,Math.min(1,dt*14)).normalize();
 scene.fog.color.lerp(NC,nk*.965);life.night?.tick(dt,nk,inn,on)};const NC=new T.Color('#070b18');
// Цаг агаар 5 минут тутам: өвлийн цэлмэг, цас, зуны цэлмэг, аадар. Цагаар тооцох тул бүх хүнд ижил
let cOff=0;const NOW=()=>Date.now()+cOff;let slot=-1;
// 5 минут тутам цэлмэг, хур тунадас ээлжилнэ. Өвөл, зун шөнө дундаа солигдоно
api.sky=k=>{const w=k<5||k==11,soft=slot>=0;if(w!=isWin)api.season(w,soft);if(soft)wetGo=k%2==1;else life.wet(k%2==1);slot=k};
const clock=()=>{const k=((Math.floor(NOW()/3e5)%12)+12)%12;if(k!=slot)api.sky(k)};api.season(true);if(!window.NOLOOP){clock();setInterval(clock,1000)}api.fence=envInfo.fence;
function onSize(){if(post&&tier)post.size()}sized=onSize;post?.set(tier);showFloors(3);frameCam(0);
{// Бүх зүйлийг нэг удаа урьдчилан зурж, явж байхад анх удаа ачаалагдаж гацахаас сэргийлнэ
 const vis=[],cul=[];scene.traverse(o=>{if(!o.visible){vis.push(o);o.visible=true}if(o.isMesh||o.isPoints||o.isLine){if(o.frustumCulled){cul.push(o);o.frustumCulled=false}for(const m of[].concat(o.material))for(const k of['map','envMap'])if(m[k]&&m[k].image&&!m[k].isRenderTargetTexture)try{R.initTexture(m[k])}catch{}}});
 const sv=[P.x,P.y,P.z];try{const t0=tier;if(post&&t0){post.set(0);draw();post.set(t0)}draw()}catch(e){console.warn(e)}[P.x,P.y,P.z]=sv;for(const o of vis)o.visible=false;for(const o of cul)o.frustumCulled=true;R.shadowMap.needsUpdate=true}
if(lite||cl){// Эхлэхэд богино хэмжилт хийж тохирох түвшнээ сонгоно
 const g=R.getContext(),b=new Uint8Array(4),sync=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b),m0=mode,sv=[P.x,P.y,P.z,P.yaw];setLevel(2);const n0=performance.now();mode='walk';for(let i=0;i<2;i++){cullN=0;frameCam(0);draw();sync()}const t=performance.now();for(let i=0;i<3;i++){draw();sync()}const ms=(performance.now()-t)/3;mode=m0;
 const n=cl?(ms<8?0:ms<13?1:ms<17?2:ms<24?3:ms<34?4:5):ms<4?0:ms<7?1:ms<15?2:ms<24?3:ms<36?4:5;setLevel(Math.min(LV.length-1,n));api.bench=ms;if(cl&&ms>45)api.tooSlow=true;cullN=0;frameCam(0)}
draw();api.start=()=>requestAnimationFrame(tick);return api};

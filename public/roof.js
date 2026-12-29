/* 3 давхрын баруун шатны жижиг цонх: шатаар гарч спорт заалны дээвэр дээр гарна, буцаж орно. */
window.startRoof=(T,app,$)=>{const P=app.pos,{X,Z}=app,R=app.roofW;if(!R)return;const x0=X(R.px),zi=Z(576)+R.th/2,zo=Z(576)-R.th/2,F=7.2,IN=[x0,F,zi+.8],OUT=[x0,app.roofY(x0,zo-.8),zo-.8];
document.head.insertAdjacentHTML('beforeend','<style>#rfB{position:absolute;left:50%;bottom:92px;transform:translateX(-50%);background:var(--or);color:#fff;font-size:17px;min-height:50px;padding:0 24px;border-radius:25px;box-shadow:0 6px 20px #0006;white-space:nowrap;z-index:2}.t #rfB{bottom:calc(var(--b) + 6px);left:calc(50% + 14px)}.over #rfB,.m #rfB{display:none}</style>');
const b=document.createElement('button');b.id='rfB';b.hidden=true;$('#hud').append(b);const key=app.phone?'':' (E)';let near=0,an=null,n=0,pt=0;
// Замын цэгүүд: [x,y,z,камерын засвар,хугацаа]
const path=o=>{const a=[[x0,F,zi+.62,0,.35],[x0,8.42,zi+.3,-.5,1.5],[x0,8.5,zi-.32,-.52,.55],[x0,8.42,zo-.35,-.5,.6],[x0,OUT[1],OUT[2],0,.7]];if(o)return a;const r=a.map(p=>p.slice()).reverse(),t=[.35,.7,.6,.55,1.4];r[4][2]=IN[2];return r.map((p,i)=>(p[4]=t[i],p))};
const act=()=>{if(!near||an||app.sit)return;b.hidden=true;an={o:near==1,q:path(near==1),i:0,t:0,f:[P.x,P.y,P.z,0],y:P.yaw,p:P.pitch};app.sit=true};
b.addEventListener('pointerdown',e=>{e.preventDefault();act()});b.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();act()}});addEventListener('keydown',e=>{if(e.code=='KeyE'&&!e.repeat&&!b.hidden&&!e.target.closest?.('input,dialog'))act()});
const old=app.pre;app.pre=t=>{old?.(t);const dt=Math.min(.05,(t-pt)/1000);pt=t;if(n++%6==0){near=0;if(app.mode()=='walk'&&!app.sit&&!an){if(Math.abs(P.y-F)<.25&&!app.onRoof()&&Math.hypot(P.x-IN[0],P.z-IN[2])<1.05)near=1;else if(app.onRoof()&&Math.hypot(P.x-OUT[0],P.z-OUT[2])<1.4)near=2}if(b.hidden==!!near)b.hidden=!near;const x=(near==2?'Дотогш орох':'Дээвэр дээр гарах')+key;if(near&&b.textContent!=x)b.textContent=x}
 if(!an)return;const go=()=>{const e=an.o?OUT:IN;P.x=e[0];P.y=e[1];P.z=e[2];app.hop=0;app.sit=false;an=null};if(app.mode()!='walk')return go();
 an.t+=dt;const q=an.q[an.i],k=Math.min(1,an.t/q[4]),e=k*k*(3-2*k),f=an.f;P.x=f[0]+(q[0]-f[0])*e;P.y=f[1]+(q[1]-f[1])*e+(Math.abs(q[1]-f[1])>.9?Math.abs(Math.sin(k*Math.PI*4))*.035:0);P.z=f[2]+(q[2]-f[2])*e;app.hop=f[3]+(q[3]-f[3])*e;
 const w=an.o?0:Math.PI,d=Math.atan2(Math.sin(w-P.yaw),Math.cos(w-P.yaw));P.yaw+=d*Math.min(1,dt*6);P.pitch+=(-.08-P.pitch)*Math.min(1,dt*4);
 if(k>=1){if(an.i==1||an.i==3)app.life.step?.(n,true);an.f=[q[0],q[1],q[2],q[3]];an.t=0;if(++an.i>=an.q.length)go()}};
return{act,get:()=>({near,an:!!an}),IN,OUT}};

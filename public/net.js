/* Хамт алхах: бусад зочид робот дүрээр харагдана.
   Дамждаг зүйл: байрлал, харж буй зүг, өөрөө бичсэн нэр, даллалт. Чат байхгүй. */
window.startNet=async(T,app,$)=>{
const COL=['#3fe0ee','#ffb02e','#7be36b','#ff7eb6','#a08bff','#ff7a4d','#5aa9ff','#f4e04d'],peers=new Map(),scene=app.scene;
/* ---------- Робот ---------- */
const lam=(c,o={})=>new T.MeshLambertMaterial({color:c,...o}),SHELL=lam('#c9cedb',{emissive:'#1a1c22'}),GREY=lam('#aab0bf',{emissive:'#1c1e24'}),GLASS=new T.MeshBasicMaterial({color:'#0b2431'}),LINE=lam('#8d93a3'),GLINT=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.75});
// Булан нь дугуйрсан хайрцаг (супер эллипсоид)
const sq=(a,b,c,n=.55,w=28,h=18)=>{const g=new T.SphereGeometry(1,w,h),p=g.attributes.position,f=v=>Math.sign(v)*Math.abs(v)**n;for(let i=0;i<p.count;i++)p.setXYZ(i,f(p.getX(i))*a,f(p.getY(i))*b,f(p.getZ(i))*c);g.computeVertexNormals();return g};
const G={head:sq(.27,.2,.2,.62),face:sq(.235,.155,.05,.6),ear:sq(.045,.085,.085,.8,14,10),cap:sq(.1,.05,.09,.7,16,8),neck:new T.CylinderGeometry(.1,.085,.09,18),
 body:new T.LatheGeometry([[0,-.33],[.07,-.318],[.13,-.28],[.18,-.215],[.215,-.13],[.235,-.03],[.24,.06],[.225,.14],[.185,.205],[.12,.245],[0,.262]].map(p=>new T.Vector2(...p)),26),
 seam:new T.TorusGeometry(.2385,.0045,5,40),arm:(()=>{const g=new T.CapsuleGeometry(.062,.25,5,12);const p=g.attributes.position;for(let i=0;i<p.count;i++){const k=1.12-.55*(p.getY(i)+.19)/.38;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.translate(0,-.17,0);g.computeVertexNormals();return g})(),
 eye:new T.CircleGeometry(.042,18,0,Math.PI),mouth:new T.CircleGeometry(.032,16,Math.PI,Math.PI),glint:new T.CircleGeometry(.026,12),shade:new T.CircleGeometry(.24,24)};
const SHADE=new T.MeshBasicMaterial({color:'#10161c',transparent:true,opacity:.28,depthWrite:false}),EYES=COL.map(c=>new T.MeshBasicMaterial({color:c,side:T.DoubleSide})),RING=COL.map(c=>lam(c));
// «Сайн уу!» бөмбөлөг
const HI=(()=>{const v=document.createElement('canvas');v.width=320;v.height=128;const g=v.getContext('2d');g.fillStyle='#fff';g.beginPath();g.roundRect(6,6,308,86,34);g.fill();g.beginPath();g.moveTo(140,88);g.lineTo(160,122);g.lineTo(180,88);g.fill();g.fillStyle='#12303a';g.font='800 44px "Golos Text",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Сайн уу!',160,51);const x=new T.CanvasTexture(v);x.colorSpace=T.SRGBColorSpace;return new T.SpriteMaterial({map:x,transparent:true,depthWrite:false})})();
const tag=(t,c)=>{const v=document.createElement('canvas');v.width=256;v.height=64;const g=v.getContext('2d');g.fillStyle='rgba(16,74,88,.88)';g.beginPath();g.roundRect(4,6,248,52,16);g.fill();g.fillStyle=c;g.beginPath();g.arc(32,32,9,0,7);g.fill();g.fillStyle='#fff';let z=30;do g.font=`700 ${z}px "Golos Text",sans-serif`;while(g.measureText(t).width>186&&--z>14);g.textAlign='center';g.textBaseline='middle';g.fillText(t,140,34);const x=new T.CanvasTexture(v);x.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:x,transparent:true,depthWrite:false}));s.scale.set(.72,.18,1);return s};
function robot(n,name){const k=n%COL.length,o=new T.Group(),b=new T.Group(),h=new T.Group(),add=(p,g,m,x,y,z,rx=0,rz=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.rotation.set(rx,0,rz);p.add(q);return q};
 add(b,G.body,SHELL,0,.62,0);const s=add(b,G.seam,LINE,0,.6,0,Math.PI/2);s.scale.set(1,1,1);const r=add(b,G.seam,RING[k],0,.565,0,Math.PI/2);r.scale.set(.985,.985,2.4);add(b,G.neck,GREY,0,.9,0);
 add(b,G.glint,GLINT,-.1,.74,.206,-.28,.4).scale.set(.8,1.9,1);
 h.position.y=.93;b.add(h);add(h,G.head,SHELL,0,.2,0);add(h,G.face,GLASS,0,.195,.165);for(const i of[-1,1]){add(h,G.ear,GREY,i*.275,.19,0);add(h,G.eye,EYES[k],i*.095,.205,.2165)}add(h,G.cap,GREY,0,.395,0);add(h,G.mouth,EYES[k],0,.155,.2165);add(h,G.glint,GLINT,-.17,.325,.172,-.6,-.5).scale.set(1.3,.55,1);
 const A=[-1,1].map(i=>{const a=add(b,G.arm,SHELL,i*.245,.77,0);a.rotation.z=i*.3;return a});
 const l=tag(name||'Зочин '+n,COL[k]);l.position.y=1.62;b.add(l);const hi=new T.Sprite(HI);hi.scale.set(.8,.32,1);hi.visible=false;b.add(hi);const sh=add(o,G.shade,SHADE,0,.025,0,-Math.PI/2);o.add(b);o.scale.setScalar(1.12);scene.add(o);
 return{o,b,h,A,l,sh,n,hi,k}}
const names=new Map(),retag=p=>{const l=tag(names.get(p.id)||'Зочин '+p.r.n,COL[p.r.k]);l.position.copy(p.r.l.position);p.r.b.remove(p.r.l);p.r.l.material.map.dispose();p.r.l.material.dispose();p.r.b.add(p.r.l=l)};
const drop=id=>{const p=peers.get(id);if(!p)return;scene.remove(p.r.o);p.r.l.material.map.dispose();p.r.l.material.dispose();peers.delete(id);count()};
/* ---------- Өгөгдөл: "x,y,z,yaw,pitch,суусан,дугаар" ---------- */
const parse=v=>{if(typeof v!='string'||v.length>48)return null;const a=v.split(',').map(Number);return a.length==7&&a.every(Number.isFinite)&&Math.abs(a[0])<200&&Math.abs(a[2])<200&&a[1]>-2&&a[1]<20?a:null};
const near=(a,b)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a));
const h={peer(id,v){const a=parse(v);if(!a)return;let p=peers.get(id);const n=Math.abs(a[6]|0)%1000;if(p&&p.r.n!=n){drop(id);p=null}if(!p){if(peers.size>=60)return;p={id,r:robot(n,names.get(id)),hiT:-9e9,x:a[0],y:a[1],z:a[2],yaw:a[3],pit:a[4],c:a[5],ph:Math.random()*6,sp:0};peers.set(id,p);count()}p.t=a;if(Math.hypot(a[0]-p.x,a[2]-p.z)>6||Math.abs(a[1]-p.y)>2.5){p.x=a[0];p.y=a[1];p.z=a[2]}},
 name(id,t){t=String(t||'').slice(0,14);t?names.set(id,t):names.delete(id);const p=peers.get(id);if(p)retag(p)},
 wave(id){const p=peers.get(id);if(!p)return;p.hiT=performance.now();if(Math.hypot(p.x-app.pos.x,p.z-app.pos.z)<14&&Math.abs(p.y-app.pos.y)<2)toast((names.get(id)||'Зочин '+p.r.n)+': Сайн уу!')},
 gone(id){names.delete(id);drop(id)},reset(){for(const id of[...peers.keys()])drop(id)},state(u){up=u;count()}};
let up=false,net=null,joining=false,lastS='',lastT=0,hid=0,fail='',solo=false;
/* ---------- Холболт ---------- */
// Cloudflare-ийн сервер (src/index.js) рүү WebSocket-ээр холбогдоно, тасарвал өөрөө дахин холбогдоно
function server(){return new Promise((ok,no)=>{const url=new URL('ws',location.href);url.protocol=url.protocol=='https:'?'wss:':'ws:';let ws,last='',nm='',ever=false,wait=1000,stop=false,tm=0;
 const open=()=>{clearTimeout(tm);ws=new WebSocket(url);const w=ws;w.onopen=()=>{};w.onmessage=({data})=>{if(w!=ws||data=='pong')return;const d=JSON.parse(data);if(d.bad)badName();for(const k in d.m)h.name(k,d.m[k]);if(d.all){h.reset();h.state(true);wait=1000;w.send('N:'+nm);for(const k in d.all)h.peer(k,d.all[k]);if(last)w.send(last);if(!ever){ever=true;ok(api)}}else{for(const k in d.u)h.peer(k,d.u[k]);d.h?.forEach(h.wave);d.x?.forEach(h.gone)}};
  w.onclose=e=>{if(w!=ws)return;h.state(false);h.reset();if(e.code==4001){stop=true;fail='Одоо дүүрсэн байна, ганцаараа алхаж байна';count();if(!ever)no(Error('full'));return}if(!ever)return no(Error('offline'));if(!stop){tm=setTimeout(open,wait+Math.random()*800);wait=Math.min(20000,wait*1.8)}}};
 const api={live:true,name(t){nm=t;if(ws.readyState==1&&ever)ws.send('N:'+t)},wave(){if(ws.readyState==1)ws.send('W')},send(v){last=v;if(ws.readyState==1)ws.send(v)},pause(){stop=true;clearTimeout(tm);ws.close()},resume(){if(stop&&!fail){stop=false;open()}},leave(){stop=true;ws.close()}};setInterval(()=>ws?.readyState==1&&ws.send('ping'),30000);open()})}
// Сервергүй газар: нэг хөтчийн хоёр цонхны хооронд турших горим
function local(){const c=new BroadcastChannel('surguuli3d'),id=Math.random().toString(36).slice(2),seen={};let last='';const num=1+Math.floor(Math.random()*98);solo=true;
 c.onmessage=({data:d})=>{if(d.bye){delete seen[d.id];drop(d.id);return}seen[d.id]=Date.now();h.peer(d.id,d.v);if(d.hi&&last)c.postMessage({id,v:last})};
 setInterval(()=>{if(last)c.postMessage({id,v:last});for(const k in seen)if(Date.now()-seen[k]>70000){delete seen[k];drop(k)}},15000);let first=true;
 h.state(true);return{name(){},wave(){},send(v){v+=','+num;last=v;c.postMessage({id,v,hi:first});first=false},pause(){},resume(){},leave(){c.postMessage({id,bye:1})}}}
async function join(){if(net||joining)return;joining=true;try{net=await server();net.name(myName)}catch(e){if(e.message!='full')net=local()}joining=false;count()}
/* ---------- Нэр, даллах товч ---------- */
const store={get(){try{return localStorage.getItem('school3d-name')||''}catch{return''}},set(v){try{localStorage.setItem('school3d-name',v)}catch{}}};let myName=store.get();
document.head.insertAdjacentHTML('beforeend',`<style>
.nm{display:flex;flex-direction:column;gap:4px;margin-top:14px;font-size:15px;max-width:340px}.nm input{font:700 17px/1.2 "Golos Text",system-ui,sans-serif;min-height:48px;border:0;border-radius:10px;padding:0 14px;color:#12303a;background:#fff;width:100%;-webkit-user-select:text;user-select:text}.nm input:focus-visible{outline:3px solid #e2622a;outline-offset:2px}
#hiPc{position:absolute;left:12px;bottom:66px}.t #hiPc,.over #hiPc{display:none}#toast{position:absolute;left:50%;top:15%;transform:translateX(-50%);margin:0;background:#fff;color:#12303a;border-radius:18px;padding:9px 18px;font-weight:700;pointer-events:none;box-shadow:0 6px 20px #0a2c3a40;max-width:calc(100vw - 32px);text-align:center}
#nmDlg{border:0;border-top:8px solid #e2622a;border-radius:14px;padding:18px 20px;color:#12303a;width:min(360px,calc(100vw - 32px));box-shadow:0 18px 60px #0006}#nmDlg::backdrop{background:#0b2a3488}#nmDlg .nm{margin:0 0 14px}#nmDlg input{background:#e9f0f2}#nmDlg div{display:flex;gap:8px;justify-content:flex-end}#nmDlg button[value=ok]{background:#0f4a59;color:#fff}
#sky #bNm{flex:1 0 100%}@media(max-width:720px){#hiPc{bottom:138px}}</style>`);
const field=()=>{const l=document.createElement('label');l.className='nm';l.innerHTML='<span>Нэр (зөвхөн өөрийн нэр)</span><input maxlength="14" autocomplete="off" spellcheck="false" enterkeyhint="done" placeholder="Жишээ нь: Тэмүүлэн">';const i=l.lastChild;i.value=myName;i.addEventListener('keydown',e=>e.stopPropagation());return[l,i]};
const setName=v=>{v=v.replace(/\s+/g,' ').trim().slice(0,14);myName=v;store.set(v);net?.name(v)};
const toastEl=document.createElement('p');toastEl.id='toast';toastEl.hidden=true;toastEl.setAttribute('role','status');$('#hud').append(toastEl);let tt=0;function toast(t,ms=3200){toastEl.textContent=t;toastEl.hidden=false;clearTimeout(tt);tt=setTimeout(()=>toastEl.hidden=true,ms)}
function badName(){myName='';store.set('');net?.name('');toast('Энэ нэрийг ашиглах боломжгүй. Өөр нэр бичнэ үү.',5000)}
{const [l,i]=field();$('.go').before(l);l.hidden=false;const ok=()=>{if(i.value.trim()!=myName)setName(i.value)};i.addEventListener('change',ok);$('#bWalk').addEventListener('click',ok,true);i.addEventListener('keyup',e=>{if(e.key=='Enter')$('#bWalk').click()});
 const d=document.createElement('dialog');d.id='nmDlg';const f=document.createElement('form');f.method='dialog';const [l2,i2]=field();f.append(l2);f.insertAdjacentHTML('beforeend','<div><button value="no" formnovalidate type="button">Болих</button><button value="ok">Хадгалах</button></div>');d.append(f);document.body.append(d);f.querySelector('[value=no]').onclick=()=>d.close();f.addEventListener('submit',()=>{setName(i2.value);i.value=myName});
 const b=document.createElement('button');b.id='bNm';b.textContent='Нэрээ солих';b.onclick=()=>{document.exitPointerLock?.();i2.value=myName;d.showModal();i2.select()};$('#sky').append(b)}
let waveT=-9e9;function wave(){const t=performance.now();if(t-waveT<1600||app.mode()!='walk')return;waveT=t;net?.wave();toast('Та даллалаа: Сайн уу!',1800);navigator.vibrate?.(15)}
const HAND='<svg viewBox="0 0 24 24"><path d="M7.2 11.5V5.4a1.3 1.3 0 0 1 2.6 0V10h.6V3.6a1.3 1.3 0 0 1 2.6 0V10h.6V4.6a1.3 1.3 0 0 1 2.6 0V11h.6V7.4a1.3 1.3 0 0 1 2.6 0v7.4c0 4-2.700 6.700-6.400 6.700-2.900 0-4.600-1.300-5.900-3.700l-2.900-5.200c-.8-1.500 1.100-2.700 2.200-1.500z"/></svg>';
{const a=$('#act span')||$('#act').appendChild(document.createElement('span')),b=document.createElement('button');b.className='mc';b.id='aHi';b.setAttribute('aria-label','Сайн уу гэж даллах');b.innerHTML=HAND;b.addEventListener('pointerdown',e=>{e.preventDefault();wave()});a.replaceWith(b);const c=document.createElement('button');c.id='hiPc';c.textContent='Сайн уу! (H)';c.onclick=()=>{wave();$('#c').focus()};$('#hud').append(c);
 addEventListener('keydown',e=>{if(e.code=='KeyH'&&!e.repeat&&!e.target.closest?.('input,dialog'))wave()})}
const el=document.createElement('div');el.id='peers';el.hidden=true;el.setAttribute('role','status');document.querySelector('#where').after(el);
let shown='';function count(){const t=fail||(net?up?peers.size?`Хамт алхаж буй: ${peers.size+1}`:solo?'':'Одоо ганцаараа байна':'Дахин холбогдож байна…':'');if(t!=shown){el.textContent=shown=t;el.hidden=!t}}
/* ---------- Кадр бүр ---------- */
let pt=performance.now();function frame(t){requestAnimationFrame(frame);const dt=Math.min(.1,(t-pt)/1000);pt=t;const P=app.pos,walk=app.mode()=='walk';el.classList.toggle('off',!walk);
 if(walk&&!net&&!joining&&!fail)join();
 if(net&&walk&&t-lastT>250){const s=[P.x.toFixed(2),P.y.toFixed(2),P.z.toFixed(2),Math.atan2(Math.sin(P.yaw),Math.cos(P.yaw)).toFixed(2),Math.max(-2,Math.min(2,P.pitch)).toFixed(1),app.crouched?.()?1:0].join();if(s!=lastS){lastS=s;lastT=t;net.send(s)}}
 const k=1-Math.exp(-dt*7),cp=app.cam.position;for(const p of peers.values()){const a=p.t,ox=p.x,oz=p.z;p.x+=(a[0]-p.x)*k;p.y+=(a[1]-p.y)*k;p.z+=(a[2]-p.z)*k;p.yaw+=(near(p.yaw,a[3])-p.yaw)*k;p.pit+=(a[4]-p.pit)*k;p.c+=(a[5]-p.c)*k;
  const v=dt?Math.hypot(p.x-ox,p.z-oz)/dt:0;p.sp+=(Math.min(6,v)-p.sp)*Math.min(1,dt*6);p.ph+=dt*(1.8+p.sp*1.6);const r=p.r,d=Math.hypot(p.x-cp.x,p.y+1-cp.y,p.z-cp.z);
  r.o.visible=!walk||d<90;if(!r.o.visible)continue;r.o.position.set(p.x,p.y,p.z);r.o.rotation.y=p.yaw+Math.PI;const w=Math.min(1,p.sp/3);r.b.position.y=.06+Math.sin(p.ph)*.028-p.c*.3;r.b.rotation.x=w*.1;r.h.rotation.x=-p.pit*.6;
  r.A.forEach((q,i)=>{const s=i?1:-1,wv=i&&t-p.hiT<3200;if(wv){q.rotation.x+=(0-q.rotation.x)*k;q.rotation.z+=(2.55+Math.sin(t/110)*.38-q.rotation.z)*Math.min(1,dt*14);return}q.rotation.x=Math.sin(p.ph*1.5+(i?0:Math.PI))*w*.6;q.rotation.z+=(s*(.3+Math.sin(p.ph)*.05)-q.rotation.z)*Math.min(1,dt*9)});r.hi.visible=walk&&t-p.hiT<3200&&d<40;r.hi.scale.set(.8*Math.max(1,d/6),.32*Math.max(1,d/6),1);r.hi.position.y=1.72+.28*Math.max(1,d/7);r.l.visible=walk&&d<28;const z=Math.max(1,d/7);r.l.scale.set(.72*z,.18*z,1);r.l.position.y=1.52+.1*z}}
requestAnimationFrame(frame);
document.addEventListener('visibilitychange',()=>{clearTimeout(hid);if(document.hidden)hid=setTimeout(()=>net?.pause(),60000);else net?.resume()});
addEventListener('pagehide',()=>net?.leave());
return{peers,names,join,wave,setName,dots(g,f,s,ox,oy,k){for(const p of peers.values()){if(Math.max(0,Math.min(2,Math.round(p.y/3.6)))!=f)continue;g.beginPath();g.arc((app.PX(p.x)-ox)*s,(app.PY(p.z)-oy)*s,5.5*k,0,7);g.fillStyle='#13808f';g.fill();g.strokeStyle='#fff';g.lineWidth=2*k;g.stroke()}}}};

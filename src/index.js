// Хамт алхах сервер: байрлал, нэр, даллалтыг бие биед нь дамжуулна. Зөвхөн гэрэл, бөмбөг, самбарын бичгийг хадгална.
import { DurableObject } from 'cloudflare:workers';
const CAP = 40, WORLDS = 5, TICK = 200;          // нэг ертөнцөд 40, нийт 200 хүн
const OK = /^-?\d{1,3}(\.\d{1,2})?,-?\d{1,2}(\.\d{1,2})?,-?\d{1,3}(\.\d{1,2})?,-?\d(\.\d{1,2})?,-?\d(\.\d)?,\d{1,4}$/;

// true: хэн ч самбарт бичиж, арчиж болно. false: зөвхөн багшийн код, эсвэл багшийн нээсэн самбар
const ANYONE = true;
// Самбарт бичих боломж: false = хаалттай
const BOARDS = false;
// Бичиж болох самбарууд ба зураасны хэлбэр
const BOARD = /^(10[1-4]|109|11[0-2]|20[3-9]|30[1-9]|31[01]|911)$/, LINE = /^[0-6],[0-2],([0-9a-z]{4}){1,80}$/;
// Нэрт зөвшөөрөхгүй үгс. Шинэ үгээ жижиг үсгээр нэмж болно.
const BAD = ['гичий', 'янхан', 'пизд', 'пизда', 'бляд', 'блять', 'сука', 'новш', 'тэнэг', 'хуйла', 'fuck', 'shit', 'bitch', 'porn', 'pizda', 'gichii', 'yanhan', 'novsh'];
// Зөвхөн үсэг, зай, цэг, зураас, 2 хүртэл орон; 14 тэмдэгт хүртэл
function cleanName(t) {
  t = t.normalize('NFC').replace(/\s+/g, ' ').trim();
  if (!/^[\p{L}\d .-]{1,14}$/u.test(t) || !/\p{L}/u.test(t) || (t.match(/\d/g) || []).length > 2) return '';
  const k = t.toLowerCase().replace(/[^\p{L}]/gu, '');
  return BAD.some(b => k.includes(b)) ? '' : t;
}

// Шатрын дүрэм: төлөв = 64 нүд + ээлж(w/b) + сэлгээ(KQkq) + дайрч идэх нүд(2) + 50 нүүдлийн тоо(3)
const CHESS=(()=>{const S0='rnbqkbnrpppppppp................................PPPPPPPPRNBQKBNRwKQkq--000',up=c=>c>='A'&&c<='Z',DR={n:[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],b:[[1,1],[1,-1],[-1,1],[-1,-1]],r:[[1,0],[-1,0],[0,1],[0,-1]]};DR.q=DR.k=[...DR.b,...DR.r];
const att=(b,q,w)=>{const x=q%8,y=q>>3,P=w?'P':'p',f=w?1:-1;for(const s of[-1,1]){const X=x+s,Y=y+f;if(X>=0&&X<8&&Y>=0&&Y<8&&b[Y*8+X]==P)return true}for(const t of'nkbrq'){const c=w?t.toUpperCase():t,one=t=='n'||t=='k';for(const[dx,dy]of DR[t]){let X=x+dx,Y=y+dy;while(X>=0&&X<8&&Y>=0&&Y<8){const p=b[Y*8+X];if(p==c)return true;if(p!='.'||one)break;X+=dx;Y+=dy}}}return false};
const put=(s,f,t)=>{const b=[...s.slice(0,64)],w=s[64]=='w',p=b[f],ep=s.slice(69,71);let cs=s.slice(65,69),e='--',h=+s.slice(71)+1;if(b[t]!='.'||p=='P'||p=='p')h=0;if((p=='P'||p=='p')&&+ep===t&&ep!='--')b[t+(w?8:-8)]='.';b[t]=p;b[f]='.';if(p=='P'||p=='p'){if(Math.abs(t-f)==16)e=String((t+f)/2).padStart(2,'0');if(t<8||t>55)b[t]=w?'Q':'q'}if((p=='K'||p=='k')&&Math.abs(t-f)==2){const r=t>f?t+1:t-2;b[t>f?t-1:t+1]=b[r];b[r]='.'}const off=(q,i)=>{if(f==q||t==q)cs=cs.slice(0,i)+'-'+cs.slice(i+1)};off(63,0);off(60,0);off(56,1);off(60,1);off(7,2);off(4,2);off(0,3);off(4,3);return b.join('')+(w?'b':'w')+cs+e+String(Math.min(h,999)).padStart(3,'0')};
const chk=(s,w)=>{const k=s.indexOf(w?'K':'k');return att(s,k,!w)};
const moves=s=>{const w=s[64]=='w',o=[],add=(f,t)=>{if(!chk(put(s,f,t),w))o.push([f,t])};for(let f=0;f<64;f++){const p=s[f];if(p=='.'||up(p)!=w)continue;const x=f%8,y=f>>3,t=p.toLowerCase();if(t=='p'){const d=w?-8:8,n=f+d;if(s[n]=='.'){add(f,n);if(y==(w?6:1)&&s[n+d]=='.')add(f,n+d)}for(const q of[-1,1]){if(x+q<0||x+q>7)continue;const c=n+q;if(s[c]!='.'?up(s[c])!=w:s.slice(69,71)==String(c).padStart(2,'0'))add(f,c)}continue}
 for(const[dx,dy]of DR[t]){let X=x+dx,Y=y+dy;while(X>=0&&X<8&&Y>=0&&Y<8){const q=Y*8+X,c=s[q];if(c!='.'){if(up(c)!=w)add(f,q);break}add(f,q);if(t=='n'||t=='k')break;X+=dx;Y+=dy}}
 if(t=='k'&&!chk(s,w)){const r=w?60:4;if(f==r){if(s[w?65:67]!='-'&&s[r+1]=='.'&&s[r+2]=='.'&&!att(s,r+1,!w))add(r,r+2);if(s[w?66:68]!='-'&&s[r-1]=='.'&&s[r-2]=='.'&&s[r-3]=='.'&&!att(s,r-1,!w))add(r,r-2)}}}return o};
// Үр дүн: wm/bm мад, ds пад, di хүч хүрэхгүй, df 50 нүүдэл
const over=s=>{const w=s[64]=='w';if(!moves(s).length)return chk(s,w)?(w?'bm':'wm'):'ds';const r=s.slice(0,64).replace(/[.Kk]/g,'');if(!r||/^[nbNB]$/.test(r))return'di';return+s.slice(71)>=100?'df':''};
return{S0,put,moves,over,check:s=>chk(s,s[64]=='w'),ok:(s,f,t)=>moves(s).some(m=>m[0]==f&&m[1]==t)}})();

// Даамын дүрэм (64 нүдтэй, орос даам): o/O хүү, d/D ноён, x/X энэ цохилтоор идэгдсэн. Төлөв = 64 нүд + ээлж(w/b) + үргэлжлүүлэн идэх нүд(2) + чимээгүй нүүдлийн тоо(3)
const DAAM=(()=>{const S0=[...Array(64)].map((_,i)=>(i%8+(i>>3))%2?i<24?'o':i>39?'O':'.':'.').join('')+'w--000',V=[[1,1],[1,-1],[-1,1],[-1,-1]],up=c=>c<'a',on=(x,y)=>x>=0&&x<8&&y>=0&&y<8;
// Нэг бодны идэх боломжууд: [очих нүд, идэгдэх нүд]. Ноён цааш идэж чадах нүдэнд заавал бууна
const hit=(b,f,deep=true)=>{const p=b[f],w=up(p),k=p=='d'||p=='D',o=[];for(const[dx,dy]of V){let x=f%8+dx,y=(f>>3)+dy;if(k)while(on(x,y)&&b[y*8+x]=='.'){x+=dx;y+=dy}if(!on(x,y))continue;const q=y*8+x,c=b[q];if(c=='.'||c=='x'||c=='X'||up(c)==w)continue;const L=[];for(x+=dx,y+=dy;on(x,y)&&b[y*8+x]=='.';x+=dx,y+=dy){L.push([y*8+x,q]);if(!k)break}if(k&&deep&&L.length>1){const g=L.filter(m=>hit(step(b,f,...m),m[0],false).length);o.push(...(g.length?g:L))}else o.push(...L)}return o};
const step=(b,f,t,q)=>{const r=[...b],w=up(b[f]);r[t]=b[f];r[f]='.';r[q]=w?'x':'X';if(w?t<8:t>55)r[t]=w?'D':'d';return r};
const own=(s,i)=>{const c=s[i];return c!='.'&&c!='x'&&c!='X'&&up(c)==(s[64]=='w')};
const hits=s=>{const b=[...s.slice(0,64)],o=[],c=s.slice(65,67);for(let f=0;f<64;f++)if(c!='--'?+c===f:own(s,f))for(const m of hit(b,f))o.push([f,m[0],m[1]]);return o};
const moves=s=>{const h=hits(s);if(h.length)return h;const o=[],w=s[64]=='w';for(let f=0;f<64;f++){if(!own(s,f))continue;const k=s[f]=='d'||s[f]=='D';for(const[dx,dy]of V){if(!k&&dy!=(w?-1:1))continue;let x=f%8+dx,y=(f>>3)+dy;while(on(x,y)&&s[y*8+x]=='.'){o.push([f,y*8+x]);if(!k)break;x+=dx;y+=dy}}}return o};
const put=(s,f,t)=>{let b=[...s.slice(0,64)];const w=s[64]=='w',m=hits(s).find(m=>m[0]==f&&m[1]==t),k=b[f]=='d'||b[f]=='D';if(m){b=step(b,f,t,m[2]);if(hit(b,t).length)return b.join('')+s[64]+String(t).padStart(2,'0')+'000';b=b.map(c=>c=='x'||c=='X'?'.':c)}else{b[t]=b[f];b[f]='.';if(w?t<8:t>55)b[t]=w?'D':'d'}return b.join('')+(w?'b':'w')+'--'+String(m||!k?0:Math.min(999,+s.slice(67)+1)).padStart(3,'0')};
// Үр дүн: нүүх газаргүй буюу бодгүй болсон тал хожигдоно; хоёул ноёнгоороо 15, 15 нүүвэл тэнцэнэ
const over=s=>!moves(s).length?(s[64]=='w'?'bm':'wm'):+s.slice(67)>=30?'dq':'';
return{S0,put,moves,over,check:()=>false,must:s=>hits(s).length>0,cont:s=>s[65]=='-'?-1:+s.slice(65,67),ok:(s,f,t)=>moves(s).some(m=>m[0]==f&&m[1]==t)}})();

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== '/ws') return env.ASSETS.fetch(req);
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('websocket', { status: 426 });
    let host = ''; try { host = new URL(req.headers.get('Origin')).host } catch {}
    if (host !== url.host) return new Response('origin', { status: 403 });
    for (let i = 1; i <= WORLDS; i++) {
      const r = await env.WORLD.get(env.WORLD.idFromName('w' + i)).fetch(req);
      if (r.status !== 503) return r;
    }
    // Бүгд дүүрсэн: хөтөч шалтгааныг мэдэхийн тулд холбоод хаана
    const [c, s] = Object.values(new WebSocketPair()); s.accept(); s.close(4001, 'full');
    return new Response(null, { status: 101, webSocket: c });
  }
};

export class World extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.moved = new Set(); this.named = new Set(); this.lamp = null; this.lampT = 0; ctx.blockConcurrencyWhile(async () => { this.lamp = (await ctx.storage.get('lamp')) || null; this.balls = (await ctx.storage.get('balls')) || [0, 1, 2].map(() => ({ h: '', by: '', e: null, t: 0, g: 1 })); this.ch = (await ctx.storage.get('ch')) || []; while (this.ch.length < 6) this.ch.push(this.newGame(['', ''], this.ch.length)); this.bd = new Map(); for (const [k, v] of await ctx.storage.list({ prefix: 's' })) this.bd.set(k.slice(1), v); const old = [...(await ctx.storage.list({ prefix: 'd' })).keys()]; if (old.length) await ctx.storage.delete(old) }); this.bs = new Set(); this.bt = null;
    this.waves = new Map(); this.gone = []; this.timer = null; this.rate = new WeakMap();
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  open() { return this.ctx.getWebSockets().filter(w => w.readyState === 1) }
  async fetch() {
    const ws = this.open(); if (ws.length >= CAP) return new Response('full', { status: 503 });
    const used = new Set(), all = {}, m = {}, S = {};
    for (const w of ws) { const a = w.deserializeAttachment(); used.add(a.n); if (a.v) all[a.id] = a.v; if (a.m) m[a.id] = a.m; if (a.s) S[a.id] = a.s }
    let n = 1; while (used.has(n)) n++;
    const [client, server] = Object.values(new WebSocketPair()), id = crypto.randomUUID().slice(0, 8);
    this.ctx.acceptWebSocket(server); server.serializeAttachment({ id, n, v: '', m: '' });
    server.send(JSON.stringify({ all, m, n, i: id, l: this.lamp, t: Date.now(), do: this.opened(), C: this.ch.map((t, k) => this.table(k)), S, B: this.balls.map((b, k) => this.ball(k).slice(1)) }));
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, m) {
    if (typeof m !== 'string' || m.length > (m[0] === 'D' ? 400 : 64)) return;
    const now = Date.now(), r = this.rate.get(ws) || { t: now, c: 0 };
    if (now - r.t > 1000) { r.t = now; r.c = 0 } r.c++; this.rate.set(ws, r); if (r.c > 10) return;
    const a = ws.deserializeAttachment();
    if (m === 'W' || m === 'W2' || m === 'W3') { if (now - (r.w || 0) < 1500 || !a.v) return; r.w = now; this.waves.set(a.id, +(m[1] || 1)); return this.plan() }
    if (m.startsWith('N:')) { if ((r.k = (r.k || 0) + 1) > 20) return; const t = m.slice(2), q = cleanName(t); if (t && !q) ws.send('{"bad":1}'); if (q === a.m) return; a.m = q; ws.serializeAttachment(a); this.named.add(ws); return this.plan() }
    if (m === 'L1' || m === 'L0') { if (now - this.lampT < 1200 || !a.v) return; this.lampT = now; this.lamp = [m === 'L1' ? 1 : 0, now]; this.ctx.storage.put('lamp', this.lamp); const s = JSON.stringify({ l: this.lamp }); for (const w of this.open()) if (w !== ws) try { w.send(s) } catch {} return }
    if (m[0] === 'B') return this.play(ws, a, m.slice(1), now, r);
    if (m[0] === 'C') return this.chess(ws, a, m);
    if (!BOARDS && 'KODEQ'.includes(m[0])) return;
    if (m[0] === 'K') return this.teacher(ws, a, m.slice(1));
    if (m[0] === 'O') return this.allow(ws, a, m);
    if (m[0] === 'D' || m[0] === 'E' || m[0] === 'Q') return this.draw(ws, a, m, now, r);
    if (!OK.test(m)) return;
    a.v = m + ',' + a.n; ws.serializeAttachment(a);
    this.moved.add(ws); this.plan();
  }
  // Спорт заалны 3 дундын бөмбөг: хэний гарт байгааг зөвхөн сервер шийднэ
  ball(k, why, from) { const b = this.balls[k]; return [k, b.h, b.by, b.e, +((Date.now() - b.t) / 1000).toFixed(2), why || '', from || ''] }
  tell(o, only) { const s = JSON.stringify(o); for (const w of only ? [only] : this.open()) try { w.send(s) } catch {} }
  setBall(k, q, why, from) { Object.assign(this.balls[k], q, { t: Date.now() }); this.ctx.storage.put('balls', this.balls); this.tell({ b: this.ball(k, why, from) }) }
  play(ws, a, m, now, r) {
    if (!a.v) return;
    if (m === 'X') { this.balls.forEach((b, k) => { if (b.h === a.id) this.setBall(k, { h: '', by: '', e: null, g: 1 }) }); if (a.s) { a.s = 0; ws.serializeAttachment(a); this.tell({ g: [a.id, 0, 0] }) } return }
    const c = m[0], k = +m[1], b = this.balls[k]; if (!b) return;
    const pos = v => v.split(',').map(Number), no = () => this.tell({ b: this.ball(k) }, ws);
    // Эзэн нь гарсан бол бөмбөг чөлөөтэй
    if (b.h && b.h !== a.id && !this.open().some(w => w.deserializeAttachment().id === b.h)) b.h = '';
    if (c === 'T') { if (b.h && b.h !== a.id) return no(); this.balls.forEach((q, j) => { if (j !== k && q.h === a.id) this.setBall(j, { h: '', by: '', e: null, g: 1 }) }); return this.setBall(k, { h: a.id }) }
    if (c === 'S') {
      if (!b.h || b.h === a.id || now - b.t < 1500 || now - (r.st || 0) < 900) return no();
      const o = this.open().map(w => w.deserializeAttachment()).find(q => q.id === b.h); if (!o || !o.v) return no();
      const p = pos(a.v), q = pos(o.v); r.st = now; if (Math.hypot(p[0] - q[0], p[2] - q[2]) > 3.2 || Math.abs(p[1] - q[1]) > 1.5) return no();
      return this.setBall(k, { h: a.id }, 's', o.id);
    }
    if (c === 'F') { if (b.h !== a.id || !/^F\d(,-?\d{1,2}\.\d\d){6}$/.test(m)) return no(); return this.setBall(k, { h: '', by: a.id, e: pos(m.slice(3)), g: 0 }) }
    if (c === 'G') { if (b.g || b.by !== a.id || !/^G\d,[23]$/.test(m)) return; b.g = 1; a.s = (a.s || 0) + +m[3]; ws.serializeAttachment(a); this.tell({ g: [a.id, +m[3], a.s] }) }
  }
  // Самбарт бичсэн зураас: өрөө тус бүрд хадгална. Q асуух, D зураас нэмэх, E арчих (1 хоосон, 0 анхны бичиг)
  draw(ws, a, m, now, r) {
    const id = m.slice(1, 4); if (!BOARD.test(id) || !a.v) return;
    const d = this.bd.get(id) || { b: 0, l: [], n: 0 };
    if (m[0] === 'Q') { if (m.length !== 4 || now - (r.q || 0) < 250) return; r.q = now; return this.tell({ dd: [id, d.b, d.l] }, ws) }
    const free = ANYONE || a.tc || this.opened().includes(id);
    let o;
    if (m[0] === 'D') {
      if (!free) return this.tell({ dn: id }, ws);
      const q = m.slice(5); if (m[4] !== ',' || !LINE.test(q)) return;
      if (d.n + q.length > 60000) return this.tell({ df: id }, ws);
      d.l.push(q); d.n += q.length + 3; o = { dw: [id, q] };
    } else { if (!ANYONE && !a.tc) return; if (!/^E\d{3},[01]$/.test(m) || now - (r.e || 0) < 700) return; r.e = now; d.b = +m[5]; d.l = []; d.n = 0; o = { de: [id, d.b] } }
    this.bd.set(id, d); this.bs.add(id); this.bt ??= setTimeout(() => this.keep(), 2500);
    const s = JSON.stringify(o); for (const w of this.open()) if (w !== ws) try { w.send(s) } catch {}
  }
  // 2 давхрын 3 шатрын ширээ (0-2), 3 давхрын 3 даамын ширээ (3-5): суудал s [цагаан, хар], төлөв st, сүүлийн нүүдэл l, үр дүн r, нүүдлийн тоо n
  rule(k) { return k > 2 ? DAAM : CHESS }
  newGame(s, k) { return { s, st: this.rule(k).S0, l: -1, r: '', n: 0, tm: [6e5, 6e5], at: 0, w: 0 } }
  // Цаг: tm үлдсэн хугацаа (мс), at гүйж эхэлсэн мөч (0 = зогссон), w гүйж буй тал
  left(t) { const m = [...(t.tm || [6e5, 6e5])]; if (t.at) m[t.w] = Math.max(0, m[t.w] - (Date.now() - t.at)); return m }
  clock(t) { t.tm = this.left(t); t.w = t.st[64] === 'w' ? 0 : 1; t.at = t.s[0] && t.s[1] && !t.r ? Date.now() : 0 }
  // Хугацаа дуусвал нөгөө тал ялна; нөгөө талд ганц ноён үлдсэн бол тэнцээ
  flag(t) { if (t.r || !t.at || this.left(t)[t.w] > 0) return false; t.r = t.st.slice(0, 64).replace(t.w ? /[^A-Z]|K/g : /[^a-z]|k/g, '') ? (t.w ? 'wt' : 'bt') : 'dt'; return true }
  table(k) { const t = this.ch[k]; return [k, t.s[0], t.s[1], t.st, t.l, t.r, t.n, ...(k < 3 ? [[...this.left(t), t.at ? 1 : 0]] : [])] }
  showTable(k) { if (k < 3) this.clock(this.ch[k]); this.ctx.storage.put('ch', this.ch); this.tell({ c: this.table(k) }) }
  stand(id, not = -1) { this.ch.forEach((t, k) => { const i = t.s.indexOf(id); if (i < 0 || k === not) return; t.s[i] = ''; if (!t.s[0] && !t.s[1]) this.ch[k] = this.newGame(['', ''], k); this.showTable(k) }) }
  chess(ws, a, m) {
    if (!a.v) return;
    const c = m[1], here = new Set(this.open().map(w => w.deserializeAttachment().id));
    for (const t of this.ch) for (const i of [0, 1]) if (t.s[i] && !here.has(t.s[i])) t.s[i] = '';
    if (c === 'S') {
      if (!/^CS[0-5][01]$/.test(m)) return; const k = +m[2], i = +m[3], t = this.ch[k];
      if (t.s[i] && t.s[i] !== a.id) return this.tell({ c: this.table(k) }, ws);
      this.stand(a.id, k); if (t.s[1 - i] === a.id) t.s[1 - i] = '';
      if (!t.s[0] && !t.s[1]) this.ch[k] = this.newGame(['', ''], k);
      this.ch[k].s[i] = a.id; return this.showTable(k);
    }
    if (c === 'X') return this.stand(a.id);
    const k = this.ch.findIndex(t => t.s.includes(a.id)); if (k < 0) return;
    const t = this.ch[k], i = t.s.indexOf(a.id), both = t.s[0] && t.s[1];
    if (k < 3 && (c === 'M' || c === 'T') && this.flag(t)) return this.showTable(k);
    if (c === 'T') return this.tell({ c: this.table(k) }, ws);
    if (c === 'M') {
      const q = /^CM([0-5]),(\d\d)(\d\d)$/.exec(m); if (!q || +q[1] !== k) return; const f = +q[2], g = +q[3];
      if (t.r || !both || (t.st[64] === 'w' ? 0 : 1) !== i || f > 63 || g > 63 || !this.rule(k).ok(t.st, f, g)) return this.tell({ c: this.table(k) }, ws);
      t.st = this.rule(k).put(t.st, f, g); t.l = f * 64 + g; t.n++; t.r = this.rule(k).over(t.st); return this.showTable(k);
    }
    if (c === 'R' && both && t.n && !t.r) { t.r = (i ? 'w' : 'b') + 'r'; return this.showTable(k) }
    if (c === 'N' && (t.r || !both)) { this.ch[k] = this.newGame(t.s, k); this.showTable(k) }
  }
  // Багшийн код: Cloudflare-ийн TEACHER_CODE нууц утгатай тулгана. Код энэ файлд байхгүй.
  async teacher(ws, a, t) {
    const code = this.env.TEACHER_CODE; if (typeof code !== 'string' || code.length < 4) return this.tell({ k: -1 }, ws);
    const now = Date.now(); let f = (await this.ctx.storage.get('kf')) || [0, now]; if (now - f[1] > 600000) f = [0, now];
    if (f[0] >= 15) return this.tell({ k: -2 }, ws);
    if (t !== code) { await this.ctx.storage.put('kf', [f[0] + 1, f[1]]); return this.tell({ k: -3 }, ws) }
    const b = ws.deserializeAttachment(); b.tc = 1; ws.serializeAttachment(b); this.tell({ k: 1 }, ws)
  }
  // Сурагчдад нээсэн самбарууд: нээсэн багш гарах эсвэл 45 минут болоход хаагдана
  opened() { if (ANYONE) return ['*']; const now = Date.now(), l = new Set(); for (const w of this.open()) { const o = w.deserializeAttachment().op; for (const k in o) if (o[k] > now) l.add(k) } return [...l] }
  allow(ws, a, m) {
    if (!a.tc || !/^O\d{3},[01]$/.test(m) || !BOARD.test(m.slice(1, 4))) return;
    const id = m.slice(1, 4);
    if (m[5] === '1') { a.op = { ...a.op, [id]: Date.now() + 2700000 }; ws.serializeAttachment(a) }
    else for (const w of this.open()) { const q = w.deserializeAttachment(); if (q.op?.[id]) { delete q.op[id]; w.serializeAttachment(q) } }
    this.tell({ do: this.opened() });
  }
  keep() { clearTimeout(this.bt); this.bt = null; for (const id of this.bs) { const d = this.bd.get(id); d.b || d.l.length ? this.ctx.storage.put('s' + id, d) : (this.bd.delete(id), this.ctx.storage.delete('s' + id)) } this.bs.clear() }
  webSocketClose(ws) { this.bye(ws) }
  webSocketError(ws) { this.bye(ws) }
  bye(ws) { if (this.bs.size) this.keep(); const a = ws.deserializeAttachment(); this.moved.delete(ws); this.named.delete(ws); if (a) this.stand(a.id); if (a) this.balls.forEach((b, k) => { if (b.h === a.id) this.setBall(k, { h: '', by: '', e: null, g: 1 }) }); try { ws.close(1000) } catch {} if (a?.op) this.tell({ do: this.opened() }); if (a) { this.gone.push(a.id); this.plan() } }
  // Хөдөлгөөнийг 0.2 секунд тутам нэг багц болгож илгээнэ
  plan() { this.timer ??= setTimeout(() => this.flush(), TICK) }
  flush() {
    this.timer = null; const u = {}; for (const w of this.moved) { const a = w.deserializeAttachment(); u[a.id] = a.v }
    const m = {}; for (const w of this.named) { const a = w.deserializeAttachment(); m[a.id] = a.m }
    const x = this.gone, h = [...this.waves]; this.moved.clear(); this.named.clear(); this.waves.clear(); this.gone = [];
    for (const w of this.open()) {
      const me = w.deserializeAttachment().id, o = { ...u }; delete o[me];
      const p = {}; if (Object.keys(o).length) p.u = o; if (x.length) p.x = x; if (Object.keys(m).length) p.m = m; if (h.length) p.h = h;
      if (Object.keys(p).length) try { w.send(JSON.stringify(p)) } catch {}
    }
  }
}

// Хамт алхах сервер: байрлал, нэр, даллалтыг бие биед нь дамжуулна. Зөвхөн гэрэл, бөмбөг, самбарын бичгийг хадгална.
import { DurableObject } from 'cloudflare:workers';
const CAP = 40, WORLDS = 5, TICK = 200;          // нэг ертөнцөд 40, нийт 200 хүн
const OK = /^-?\d{1,3}(\.\d{1,2})?,-?\d{1,2}(\.\d{1,2})?,-?\d{1,3}(\.\d{1,2})?,-?\d(\.\d{1,2})?,-?\d(\.\d)?,\d{1,4}$/;

// true: хэн ч самбарт бичиж, арчиж болно. false: зөвхөн багшийн код, эсвэл багшийн нээсэн самбар
const ANYONE = true;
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
    this.moved = new Set(); this.named = new Set(); this.lamp = null; this.lampT = 0; ctx.blockConcurrencyWhile(async () => { this.lamp = (await ctx.storage.get('lamp')) || null; this.balls = (await ctx.storage.get('balls')) || [0, 1, 2].map(() => ({ h: '', by: '', e: null, t: 0, g: 1 })); this.bd = new Map(); for (const [k, v] of await ctx.storage.list({ prefix: 's' })) this.bd.set(k.slice(1), v); const old = [...(await ctx.storage.list({ prefix: 'd' })).keys()]; if (old.length) await ctx.storage.delete(old) }); this.bs = new Set(); this.bt = null;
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
    server.send(JSON.stringify({ all, m, n, i: id, l: this.lamp, t: Date.now(), do: this.opened(), S, B: this.balls.map((b, k) => this.ball(k).slice(1)) }));
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, m) {
    if (typeof m !== 'string' || m.length > (m[0] === 'D' ? 400 : 64)) return;
    const now = Date.now(), r = this.rate.get(ws) || { t: now, c: 0 };
    if (now - r.t > 1000) { r.t = now; r.c = 0 } r.c++; this.rate.set(ws, r); if (r.c > 10) return;
    const a = ws.deserializeAttachment();
    if (m === 'W' || m === 'W2') { if (now - (r.w || 0) < 1500 || !a.v) return; r.w = now; this.waves.set(a.id, m === 'W2' ? 2 : 1); return this.plan() }
    if (m.startsWith('N:')) { if ((r.k = (r.k || 0) + 1) > 20) return; const t = m.slice(2), q = cleanName(t); if (t && !q) ws.send('{"bad":1}'); if (q === a.m) return; a.m = q; ws.serializeAttachment(a); this.named.add(ws); return this.plan() }
    if (m === 'L1' || m === 'L0') { if (now - this.lampT < 1200 || !a.v) return; this.lampT = now; this.lamp = [m === 'L1' ? 1 : 0, now]; this.ctx.storage.put('lamp', this.lamp); const s = JSON.stringify({ l: this.lamp }); for (const w of this.open()) if (w !== ws) try { w.send(s) } catch {} return }
    if (m[0] === 'B') return this.play(ws, a, m.slice(1), now, r);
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
  bye(ws) { if (this.bs.size) this.keep(); const a = ws.deserializeAttachment(); this.moved.delete(ws); this.named.delete(ws); if (a) this.balls.forEach((b, k) => { if (b.h === a.id) this.setBall(k, { h: '', by: '', e: null, g: 1 }) }); try { ws.close(1000) } catch {} if (a?.op) this.tell({ do: this.opened() }); if (a) { this.gone.push(a.id); this.plan() } }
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

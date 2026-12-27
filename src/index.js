// Хамт алхах сервер: байрлал, нэр, даллалтыг бие биед нь дамжуулна. Юу ч хадгалахгүй.
import { DurableObject } from 'cloudflare:workers';
const CAP = 40, WORLDS = 5, TICK = 200;          // нэг ертөнцөд 40, нийт 200 хүн
const OK = /^-?\d{1,3}(\.\d{1,2})?,-?\d{1,2}(\.\d{1,2})?,-?\d{1,3}(\.\d{1,2})?,-?\d(\.\d{1,2})?,-?\d(\.\d)?,\d{1,4}$/;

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
    this.moved = new Set(); this.named = new Set(); this.lamp = null; this.lampT = 0; ctx.blockConcurrencyWhile(async () => { this.lamp = (await ctx.storage.get('lamp')) || null });
    this.waves = new Map(); this.gone = []; this.timer = null; this.rate = new WeakMap();
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  open() { return this.ctx.getWebSockets().filter(w => w.readyState === 1) }
  async fetch() {
    const ws = this.open(); if (ws.length >= CAP) return new Response('full', { status: 503 });
    const used = new Set(), all = {}, m = {};
    for (const w of ws) { const a = w.deserializeAttachment(); used.add(a.n); if (a.v) all[a.id] = a.v; if (a.m) m[a.id] = a.m }
    let n = 1; while (used.has(n)) n++;
    const [client, server] = Object.values(new WebSocketPair()), id = crypto.randomUUID().slice(0, 8);
    this.ctx.acceptWebSocket(server); server.serializeAttachment({ id, n, v: '', m: '' });
    server.send(JSON.stringify({ all, m, n, l: this.lamp, t: Date.now() }));
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, m) {
    if (typeof m !== 'string' || m.length > 64) return;
    const now = Date.now(), r = this.rate.get(ws) || { t: now, c: 0 };
    if (now - r.t > 1000) { r.t = now; r.c = 0 } r.c++; this.rate.set(ws, r); if (r.c > 10) return;
    const a = ws.deserializeAttachment();
    if (m === 'W' || m === 'W2') { if (now - (r.w || 0) < 1500 || !a.v) return; r.w = now; this.waves.set(a.id, m === 'W2' ? 2 : 1); return this.plan() }
    if (m.startsWith('N:')) { if ((r.k = (r.k || 0) + 1) > 20) return; const t = m.slice(2), q = cleanName(t); if (t && !q) ws.send('{"bad":1}'); if (q === a.m) return; a.m = q; ws.serializeAttachment(a); this.named.add(ws); return this.plan() }
    if (m === 'L1' || m === 'L0') { if (now - this.lampT < 1200 || !a.v) return; this.lampT = now; this.lamp = [m === 'L1' ? 1 : 0, now]; this.ctx.storage.put('lamp', this.lamp); const s = JSON.stringify({ l: this.lamp }); for (const w of this.open()) if (w !== ws) try { w.send(s) } catch {} return }
    if (!OK.test(m)) return;
    a.v = m + ',' + a.n; ws.serializeAttachment(a);
    this.moved.add(ws); this.plan();
  }
  webSocketClose(ws) { this.bye(ws) }
  webSocketError(ws) { this.bye(ws) }
  bye(ws) { const a = ws.deserializeAttachment(); this.moved.delete(ws); this.named.delete(ws); try { ws.close(1000) } catch {} if (a) { this.gone.push(a.id); this.plan() } }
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

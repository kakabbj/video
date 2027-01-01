// Xưởng video by thb.id.vn.
// Trang web chỉ nhận kịch bản và chuyển lệnh; video được dựng trên GitHub Actions và lưu ở mục Releases.
import PAGE from './page.html';
import KC_PAGE from './ke_chuyen.html';
import PH_PAGE from './phim_hay.html';
import KT_PAGE from './kich_tinh.html';
import CD_PAGE from './cai_dat.html';
import AM_PAGE from './anime_page.html';
import P3_PAGE from './phim_3d.html';   // Phim 3D dựng bằng code (phim3d/may.js)
import TEST_PAGE from './phim_test.html';
import KHO_PAGE from './kho_du_lieu.html';
import KHO_TEST_PAGE from './kho_du_lieu_test.html';
import PHIM_KHAC_PAGE from './phim_khac.html';
import SUA_CANH from './sua_canh.html';     // bảng sửa từng cảnh
import CHUNG from './chung.html';           // thanh chuyển phần mềm, lưu vào Ảnh, xem phim trong trang: dùng chung cho mọi trang

const WF = 'render.yml';
const KC_WF = 'ke-chuyen.yml';        // phim người que (kênh Chuyện du học)
const PH_WF = 'phim-hay.yml';         // phim hoạt hình 2D, máy dựng ở kho kakabbj/Phim-hay
const AM_WF = 'anime.yml';            // phim anime vẽ bằng code, máy dựng ở anime/
const KT_WF = 'kich-tinh.yml';        // phim kịch tính (tổng tài, thần y, xuyên không), máy dựng ở tong_tai/
// Phim 3D dựng chung máy ke-chuyen.yml (cùng venv giọng VieNeu + Chromium),
// job ghi loai:'phim3d', release kc-<id> nhưng info.loai='phim3d' để tách danh sách.
// (Token GitHub hiện không có quyền tạo workflow mới; có file phim-3d.yml riêng thì đổi P3_WF.)
const P3_WF = KC_WF;
const enc = new TextEncoder();

async function sha256(s) {
  const d = await crypto.subtle.digest('SHA-256', enc.encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });
}
const err = (msg, status = 400) => json({ error: msg }, status);
function cookieVal(req, name) {
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : null;
}
async function authed(req, env) {
  return !!env.APP_PASSWORD && cookieVal(req, 'hdvt') === await sha256(env.APP_PASSWORD + '|hdvetay');
}

// ---------- tài khoản riêng + cấp quyền ----------
// Chủ app: mật khẩu APP_PASSWORD cũ = admin, thấy mọi phim, duyệt người dùng.
// Người dùng đăng ký: trạng thái 'cho' (chờ duyệt), chỉ khi admin Duyệt mới dựng phim/gọi AI được.
// Lưu ở Durable Object Accounts (SQLite): users + quyền sở hữu phim.
export class Accounts {
  constructor(state) { this.sql = state.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS users(u TEXT PRIMARY KEY, salt TEXT, hash TEXT, trang_thai TEXT, tao INTEGER);
                   CREATE TABLE IF NOT EXISTS phim(id TEXT PRIMARY KEY, chu TEXT, loai TEXT, tao INTEGER);
                   CREATE TABLE IF NOT EXISTS gioi_han(u TEXT PRIMARY KEY, so_video INTEGER, so_phut REAL);
                   CREATE TABLE IF NOT EXISTS da_thay(u TEXT PRIMARY KEY, trang_thai TEXT, tao INTEGER); CREATE TABLE IF NOT EXISTS ket_noi(id TEXT PRIMARY KEY, u TEXT, loai TEXT, ma TEXT, ten TEXT, token TEXT, mac_dinh INTEGER, trang_thai TEXT, tao INTEGER)`);
    try { this.sql.exec('ALTER TABLE phim ADD COLUMN phut REAL'); } catch {} }
  async fetch(req) {
    const d = await req.json().catch(() => ({})); const j = o => new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json' } });
    if (d.op === 'tao') { const c = [...this.sql.exec('SELECT u FROM users WHERE u=?', d.u)]; if (c.length) return j({ loi: 'Tên này đã có người dùng.' });
      this.sql.exec('INSERT INTO users VALUES(?,?,?,?,?)', d.u, d.salt, d.hash, 'cho', Date.now()); return j({ ok: true }); }
    if (d.op === 'lay') { const r = [...this.sql.exec('SELECT * FROM users WHERE u=?', d.u)][0]; return j(r || null); }
    if (d.op === 'ds') return j([...this.sql.exec('SELECT u,trang_thai,tao FROM users ORDER BY tao')]);
    if (d.op === 'quyen') { this.sql.exec('UPDATE users SET trang_thai=? WHERE u=?', d.trang_thai, d.u); return j({ ok: true }); }
    if (d.op === 'xoa') { this.sql.exec('DELETE FROM users WHERE u=?', d.u); return j({ ok: true }); }
    if (d.op === 'ghi_phim') { this.sql.exec('INSERT OR REPLACE INTO phim(id,chu,loai,tao,phut) VALUES(?,?,?,?,?)', d.id, d.chu, d.loai, Date.now(), d.phut || 0); return j({ ok: true }); }
    if (d.op === 'chu_phim') return j(Object.fromEntries([...this.sql.exec('SELECT id,chu FROM phim')].map(r => [r.id, r.chu])));
    if (d.op === 'thay') { this.sql.exec('INSERT INTO da_thay VALUES(?,?,?) ON CONFLICT(u) DO UPDATE SET trang_thai=excluded.trang_thai', d.u, d.trang_thai, Date.now()); return j({ ok: true }); }
    if (d.op === 'gioi_han') { this.sql.exec('INSERT INTO gioi_han VALUES(?,?,?) ON CONFLICT(u) DO UPDATE SET so_video=excluded.so_video, so_phut=excluded.so_phut', d.u, d.so_video, d.so_phut); return j({ ok: true }); }
    // Gioi han theo NGAY (gio Viet Nam): dem phim dung tu 0h hom nay.
    // Mac dinh chung luu o gioi_han u='__mac_dinh__' (chu app chinh trong
    // Quan ly nguoi dung), tung nguoi co dong rieng thi dung dong rieng.
    const dauNgayVN = () => { const vn = new Date(Date.now() + 7 * 3600e3);
      return Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth(), vn.getUTCDate()) - 7 * 3600e3; };
    const macDinh = () => { const g = [...this.sql.exec("SELECT * FROM gioi_han WHERE u='__mac_dinh__'")][0];
      return { so_video: g ? g.so_video : 2, so_phut: g ? g.so_phut : 10 }; };
    const dungHomNay = (u) => { const r = [...this.sql.exec(
        'SELECT COUNT(*) AS n, COALESCE(SUM(phut),0) AS phut FROM phim WHERE chu=? AND tao>=?', u, dauNgayVN())][0];
      const g = [...this.sql.exec('SELECT * FROM gioi_han WHERE u=?', u)][0];
      const md = macDinh();
      return { videos: r.n, phut: Math.round(r.phut * 10) / 10,
        so_video: g ? g.so_video : md.so_video, so_phut: g ? g.so_phut : md.so_phut }; };
    if (d.op === 'dung') return j(dungHomNay(d.u));
    if (d.op === 'mac_dinh') return j(macDinh());
    if (d.op === 'ds_day') { const users = [...this.sql.exec('SELECT u,trang_thai FROM users')];
      const thay = [...this.sql.exec('SELECT u,trang_thai FROM da_thay')];
      // Tai khoan thb admin tao san chua tung vao app thi chua co trong
      // users/da_thay, nhung gioi han rieng da luu o bang gioi_han.
      // Phai gom ca bang gioi_han (tru dong mac dinh) vao danh sach, khong
      // thi panel quan ly khong thay gioi han da luu va hien mac dinh 2/10.
      const gh = [...this.sql.exec("SELECT u FROM gioi_han WHERE u<>'__mac_dinh__'")]
        .map(x => ({ u: x.u, trang_thai: 'duyet' }));
      const map = new Map(); for (const x of [...gh, ...thay, ...users]) map.set(x.u, x);
      const out = []; for (const x of map.values()) out.push({ ...x, ...dungHomNay(x.u) });
      return j({ users: out, mac_dinh: macDinh() }); }
    if (d.op === 'kn_ds') return j([...this.sql.exec('SELECT id,loai,ma,ten,mac_dinh,trang_thai,tao FROM ket_noi WHERE u=? ORDER BY loai,tao', d.u)]);
    if (d.op === 'kn_lay') return j([...this.sql.exec('SELECT * FROM ket_noi WHERE u=? AND id=?', d.u, d.id)][0] || null);
    if (d.op === 'kn_them') { this.sql.exec('INSERT OR REPLACE INTO ket_noi VALUES(?,?,?,?,?,?,?,?,?)', d.id, d.u, d.loai, d.ma, d.ten, d.token, d.mac_dinh ? 1 : 0, d.trang_thai || 'chua_kiem', Date.now());
      if (d.mac_dinh) this.sql.exec('UPDATE ket_noi SET mac_dinh=0 WHERE u=? AND loai=? AND id<>?', d.u, d.loai, d.id); return j({ ok: true }); }
    if (d.op === 'kn_xoa') { this.sql.exec('DELETE FROM ket_noi WHERE u=? AND id=?', d.u, d.id); return j({ ok: true }); }
    if (d.op === 'kn_mac_dinh') { const r = [...this.sql.exec('SELECT loai FROM ket_noi WHERE u=? AND id=?', d.u, d.id)][0];
      if (r) { this.sql.exec('UPDATE ket_noi SET mac_dinh=0 WHERE u=? AND loai=?', d.u, r.loai);
        this.sql.exec('UPDATE ket_noi SET mac_dinh=1 WHERE u=? AND id=?', d.u, d.id); } return j({ ok: !!r }); }
    if (d.op === 'kn_trang_thai') { this.sql.exec('UPDATE ket_noi SET trang_thai=?, ten=COALESCE(?,ten), ma=COALESCE(?,ma) WHERE u=? AND id=?', d.trang_thai, d.ten || null, d.ma || null, d.u, d.id); return j({ ok: true }); }
    return j({ loi: 'op?' });
  }
}
const accStub = env => env.ACCOUNTS.get(env.ACCOUNTS.idFromName('tai-khoan'));
async function acc(env, d) { const r = await accStub(env).fetch('https://acc/', { method: 'POST', body: JSON.stringify(d) }); return r.json(); }
async function pbkdf2(pw, saltHex) {
  const salt = Uint8Array.from(saltHex.match(/../g).map(h => parseInt(h, 16)));
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const CHU = 'chu-app';
async function nguoiDung(req, env) {
  // Qua thb.id.vn/lam-phim: web thb da xac thuc tai khoan thb va gui danh tinh
  // kem khoa chung THB_FILM_KEY (chi hai worker biet). Tai khoan chu web thb = admin.
  const thbKey = req.headers.get('x-thb-key'), thbUser = req.headers.get('x-thb-user');
  if (env.THB_FILM_KEY && thbKey === env.THB_FILM_KEY && thbUser) {
    const admin = req.headers.get('x-thb-admin') === '1';
    return { u: thbUser, admin, thb: true,
             trang_thai: (admin || req.headers.get('x-thb-approved') === '1') ? 'duyet' : 'cho' };
  }
  if (await authed(req, env)) return { u: CHU, admin: true, trang_thai: 'duyet' };
  const c = cookieVal(req, 'hdvt2'); if (!c || !env.APP_PASSWORD) return null;
  const [u, exp, sig] = c.split('.'); if (!u || +exp < Date.now()) return null;
  if (sig !== await sha256(u + '|' + exp + '|' + env.APP_PASSWORD)) return null;
  const rec = await acc(env, { op: 'lay', u }); if (!rec) return null;
  return { u, admin: false, trang_thai: rec.trang_thai };
}
async function cookieTaiKhoan(env, u) {
  const exp = Date.now() + 30 * 864e5;
  return `hdvt2=${u}.${exp}.${await sha256(u + '|' + exp + '|' + env.APP_PASSWORD)}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`;
}
const TRANG_DANG_NHAP = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" type="image/png" href="/lam-phim/icon-180.png?v=20261231b">
<title>Xưởng video — Đăng nhập</title><style>body{font-family:system-ui,sans-serif;background:#f7f3e9;display:flex;justify-content:center;padding:40px 16px}
main{background:#fff;border-radius:18px;padding:28px;max-width:400px;width:100%;box-shadow:0 8px 30px rgba(0,0,0,.08)}h1{font-size:22px;margin:0 0 6px}
p{color:#5d554c}label{display:block;font-weight:600;margin:14px 0 4px}input{width:100%;box-sizing:border-box;padding:12px;border:1.5px solid #ddd3c2;border-radius:10px;font-size:16px}
button{width:100%;margin-top:18px;padding:14px;border:0;border-radius:12px;background:#c8202c;color:#fff;font-weight:700;font-size:16px;cursor:pointer}
button.phu{background:#f1e8d8;color:#17130f}.loi{color:#b91c1c;min-height:1.2em}</style></head><body><main>
<h1>Xưởng video</h1><p>Đăng nhập bằng tài khoản của bạn. Chưa có thì đăng ký, chủ app duyệt xong mới dựng phim được. Chủ app: để trống tên, nhập mật khẩu chủ.</p>
<form id=f><label>Tên đăng nhập</label><input id=u autocomplete=username placeholder="vd: nguyenvana">
<label>Mật khẩu</label><input id=pw type=password autocomplete=current-password>
<p class=loi id=e></p><button>Đăng nhập</button>
<button type=button class=phu id=dk>Đăng ký tài khoản mới</button></form>
<script>
const gui=async(p)=>{const r=await fetch(p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({user:u.value.trim().toLowerCase(),pw:pw.value})});
const d=await r.json().catch(()=>({}));if(!r.ok){e.textContent=d.error||'Lỗi';return}location.reload()};
f.onsubmit=ev=>{ev.preventDefault();gui('/api/login')};dk.onclick=()=>gui('/api/dang-ky');
</script></main></body></html>`;

function gh(env, path, opt = {}) {
  return fetch(`https://api.github.com/repos/${env.REPO}${path}`, {
    ...opt,
    headers: {
      authorization: `Bearer ${env.GH_TOKEN}`, 'user-agent': 'hdvetay', 'x-github-api-version': '2022-11-28',
      accept: 'application/vnd.github+json', ...(opt.headers || {}),
    },
  });
}
async function ghJson(env, path) {
  const r = await gh(env, path);
  return r.ok ? r.json() : null;
}
function b64utf8(s) {
  const bytes = enc.encode(s); let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
async function rawFile(env, path) {
  return gh(env, `/contents/${path}`, { headers: { accept: 'application/vnd.github.raw' } });
}
// File JS/anh nho dong goi cung worker (assets): phuc vu thang tu bien,
// khong goi GitHub API tung file moi lan mo trang. Tra null neu khong co.
// File lay tu GitHub (JS anime, mau kich ban): cache o bien 1 gio de
// khong goi GitHub API tung file moi lan mo trang. Da kiem dang nhap
// truoc khi vao route nen cache khong lo cho nguoi chua dang nhap.
async function cachedRaw(env, path, ct, ver) {
  const key = new Request('https://cache.local/' + path + '?v=' + (ver || Math.floor(Date.now() / 300000))); // khoa cache theo bucket 5 phut: ban JS moi khong ket ban cu o bien
  const hit = await caches.default.match(key).catch(() => null);
  if (hit) return new Response(hit.body, { headers: { 'content-type': ct,
    'cache-control': 'private, max-age=60, stale-while-revalidate=300' } });
  const r = await rawFile(env, path);
  if (!r.ok) return null;
  const body = await r.arrayBuffer();
  const res = new Response(body, { headers: { 'content-type': ct,
    'cache-control': 'private, max-age=60, stale-while-revalidate=300' } });
  await caches.default.put(key, new Response(body, { headers: {
    'content-type': ct, 'cache-control': 'public, max-age=300' } })).catch(() => {});
  return res;
}
async function assetFile(env, path, ct, age) {
  if (!env.ASSETS) return null;
  const r = await env.ASSETS.fetch('https://assets.local/' + path).catch(() => null);
  if (!r || !r.ok) return null;
  const h = new Headers(r.headers);
  h.set('content-type', ct);
  h.set('cache-control', 'private, max-age=' + age + ', stale-while-revalidate=' + (age > 3600 ? 86400 : 300));
  return new Response(r.body, { status: 200, headers: h });
}

// ---------- Claude viết kịch bản (cần CLAUDE_KEY) ----------
// Claude không nhận yêu cầu từ vài nơi (vd máy chủ Hồng Kông gần Việt Nam) -> gọi qua Durable Object đặt ở Mỹ
const AI_HOSTS = ['generativelanguage.googleapis.com', 'api.anthropic.com', 'api.openai.com', 'coarena.ai', 'apihub.agnes-ai.com', 'api.cloudflare.com', 'gen.pollinations.ai'];
export class AiProxy {
  constructor(state, env) { this.env = env; }
  async fetch(req) {
    const d = await req.json();
    // Tuong thich cu: {body} = Claude bang khoa may chu.
    const url = d.url || 'https://api.anthropic.com/v1/messages';
    const u = new URL(url);
    if (u.protocol !== 'https:' || !AI_HOSTS.includes(u.hostname))
      return new Response(JSON.stringify({ error: { message: 'Dia chi AI khong duoc phep.' } }), { status: 400, headers: { 'content-type': 'application/json' } });
    const headers = d.headers || { 'content-type': 'application/json', 'x-api-key': this.env.CLAUDE_KEY, 'anthropic-version': '2023-06-01' };
    const r = await fetch(url, { method: d.method || 'POST', headers, body: d.body || undefined });
    return new Response(await r.text(), { status: r.status, headers: { 'content-type': r.headers.get('content-type') || 'application/json' } });
  }
}
// Goi AI qua Durable Object dat o My (wnam). Worker thuong chay o may gan
// nguoi dung (vd Hong Kong) - Google/Anthropic khong ho tro API o vai noi do
// nen tra FAILED_PRECONDITION "User location is not supported" du khoa dung.
// Khoa nguoi dung chi di qua day trong 1 lan goi, khong luu, khong ghi log.
async function aiFetch(env, url, init = {}) {
  if (env && env.AIPROXY) {
    const stub = env.AIPROXY.get(env.AIPROXY.idFromName('ai-wnam'), { locationHint: 'wnam' });
    return stub.fetch('https://proxy/', { method: 'POST', body: JSON.stringify({ url, method: init.method || 'GET', headers: init.headers || {}, body: init.body || '' }) });
  }
  return fetch(url, init);
}
const aiLoiVung = msg => /user location is not supported|failed_precondition|location is not supported for the api/i.test(String(msg || ''));
function claudeFetch(env, body) {
  if (env.AIPROXY) {
    const stub = env.AIPROXY.get(env.AIPROXY.idFromName('ai-wnam'), { locationHint: 'wnam' });
    return stub.fetch('https://proxy/', { method: 'POST', body: JSON.stringify({ body: JSON.stringify(body) }) });
  }
  return fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST', body: JSON.stringify(body),
    headers: { 'content-type': 'application/json', 'x-api-key': env.CLAUDE_KEY, 'anthropic-version': '2023-06-01' },
  });
}

// ---------- AI viết kịch bản bằng khoá của người dùng (Gemini / ChatGPT / Claude / Muse) ----------
// Khoá do trình duyệt gửi kèm từng lần gọi, máy chủ không lưu, không ghi log.

// Model mac dinh hien tai. Google da go gemini-2.5/2.0-flash cho khoá moi
// ("no longer available to new users, use gemini-3.5 / gemini-3.8-flash").
const AI_MAC_DINH = {
  gemini: ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-3.5-flash'],
  openai: ['gpt-4o-mini', 'gpt-4.1-mini'],
  claude: ['claude-sonnet-4-5', 'claude-haiku-4-5'],
  coarena: ['deepseek-v4-1-flash-1017', 'gpt-6-luna', 'gpt-6-1-terra', 'gpt-6-1-sol', 'gpt-6-2-sol'],
  agnes: ['agnes-3.0-flash', 'agnes-2.5-flash'],
  cloudflare: ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/meta/llama-3.1-8b-instruct-fast', '@cf/meta/llama-3.1-8b-instruct'],
  pollinations: ['openai', 'openai-fast', 'mistral', 'deepseek'],
};
const AI_CHAT_URL = { openai: 'https://api.openai.com/v1/chat/completions', muse: 'https://tom.thb.id.vn/v1/chat/completions', coarena: 'https://coarena.ai/api/v1/chat/completions', agnes: 'https://apihub.agnes-ai.com/v1/chat/completions', pollinations: 'https://gen.pollinations.ai/v1/chat/completions' };
const AI_TEN_SV = { openai: 'ChatGPT (OpenAI)', muse: 'cổng Muse', coarena: 'Coarena', agnes: 'Agnes AI', cloudflare: 'Cloudflare Workers AI', pollinations: 'Pollinations' };
const aiCho = ms => new Promise(r => setTimeout(r, ms));
// Loi tam thoi: qua tai/het luot tam/524... thu lai + xoay model, khong bo cuoc ngay.
const aiLoiTam = (status, msg) => [429, 500, 502, 503, 504, 524].includes(status) ||
  /high demand|unavailable|overloaded|resource_exhausted|rate.?limit|too many requests|try again later|internal error/i.test(String(msg || ''));
const aiLoiAuth = (status, msg) => status === 401 ||
  /api_key_invalid|api key not valid|invalid api key|incorrect api key|invalid x-api-key|authentication/i.test(String(msg || ''));
// Moi model flash cua khoá, moi nhat truoc (3.8, 3.7, 3.6, 3.5...), roi model viet con lai.
function aiXepModelGemini(ids) {
  const diem = id => {
    const v = (id.match(/(\d+)\.(\d+)/) || []).slice(1).map(Number);
    return (v[0] || 0) * 1000 + (v[1] || 0) * 10
      + (/flash/.test(id) ? 100 : 0) - (/lite/.test(id) ? 5 : 0)
      - (/preview|exp|thinking/.test(id) ? 40 : 0);
  };
  return [...new Set(ids)].sort((a, b) => diem(b) - diem(a));
}
const aiLoiModel = (status, msg) => status === 404 ||
  /no longer available|not available to|deprecated|update your code to use|model[^.]{0,60}(not found|not supported|does not exist|invalid|unknown)|(not found|unknown)[^.]{0,30}model/i.test(String(msg || ''));
// Liet ke model viet duoc cua chinh khoá nay (khong ton luot viet).
async function aiListModels(provider, key, env) {
  let r;
  if (provider === 'gemini') r = await aiFetch(env, 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { headers: { 'x-goog-api-key': key } });
  else if (provider === 'openai') r = await aiFetch(env, 'https://api.openai.com/v1/models', { headers: { authorization: 'Bearer ' + key } });
  else if (provider === 'claude') r = await aiFetch(env, 'https://api.anthropic.com/v1/models?limit=100', { headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' } });
  else if (provider === 'muse') r = await fetch('https://tom.thb.id.vn/v1/models', { headers: { authorization: 'Bearer ' + key } });
  else if (provider === 'coarena') r = await aiFetch(env, 'https://coarena.ai/api/v1/models', { headers: key ? { authorization: 'Bearer ' + key } : {} });
  else if (provider === 'agnes') r = await aiFetch(env, 'https://apihub.agnes-ai.com/v1/models', { headers: { authorization: 'Bearer ' + key } });
  else if (provider === 'pollinations') r = await aiFetch(env, 'https://gen.pollinations.ai/text/models', { headers: key ? { authorization: 'Bearer ' + key } : {} });
  else if (provider === 'cloudflare') {
    const i = key.indexOf(':');
    if (i < 1) { const e = new Error('Khoá Cloudflare phải dán dạng account_id:api_token.'); e.status = 401; throw e; }
    r = await fetch('https://api.cloudflare.com/client/v4/accounts/' + encodeURIComponent(key.slice(0, i).trim()) + '/ai/models/search?task=Text%20Generation&per_page=100', { headers: { authorization: 'Bearer ' + key.slice(i + 1).trim() } });
  }
  else throw new Error('AI không rõ.');
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    const m = (d.error && (d.error.message || d.error)) || d.message || ('Lỗi ' + r.status);
    const e = new Error(typeof m === 'string' ? m : JSON.stringify(m)); e.status = r.status; throw e;
  }
  if (provider === 'gemini')
    return (d.models || [])
      .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map(m => String(m.name || '').replace(/^models\//, ''))
      .filter(id => id && !/image|tts|audio|embedding|live|veo|imagen/i.test(id));
  if (provider === 'cloudflare') return (d.result || []).map(x => x.name).filter(Boolean);
  if (provider === 'pollinations') {
    const ds = Array.isArray(d) ? d : (d.data || d.models || []);
    const ids2 = ds.map(x => typeof x === 'string' ? x : (x.id || x.name)).filter(Boolean);
    return ids2.length ? ids2 : [...AI_MAC_DINH.pollinations];
  }
  const ids = (d.data || []).map(x => x.id).filter(Boolean);
  if (provider === 'openai') return ids.filter(id => /^gpt-/.test(id) && !/image|audio|realtime|transcribe|tts|embedding|search/i.test(id));
  if (provider === 'claude') return ids.filter(id => /^claude-/.test(id));
  if (provider === 'agnes') return ids.filter(id => !/image|video/i.test(id));
  if (provider === 'coarena') { const free = (d.data || []).filter(x => x.id && String((x.pricing || {}).prompt) === '0').map(x => x.id); return free.length ? free : ids; }
  return ids;
}
// Chon model se dung: model nguoi dung ghi (neu khoá co), roi mac dinh, roi flash/gpt/claude moi nhat con song.
function aiChonModel(provider, ids, muon) {
  if (!ids.length) return '';
  if (muon && ids.includes(muon)) return muon;
  for (const m of AI_MAC_DINH[provider] || []) if (ids.includes(m)) return m;
  const diem = id => {
    const v = (id.match(/(\d+)\.(\d+)/) || []).slice(1).map(Number);
    return (v[0] || 0) * 100 + (v[1] || 0)
      + (/flash/.test(id) ? 50 : 0) + (/mini|lite|haiku/.test(id) ? 10 : 0)
      - (/preview|exp|thinking/.test(id) ? 30 : 0);
  };
  return [...ids].sort((a, b) => diem(b) - diem(a))[0];
}
async function aiModelDungDuoc(provider, key, muon, env) {
  const ids = await aiListModels(provider, key, env);
  const xep = provider === 'gemini' ? aiXepModelGemini(ids)
    : [...new Set([...(AI_MAC_DINH[provider] || []).filter(m => ids.includes(m)), ...ids])];
  if (!xep.length) { const e = new Error('Khoá hợp lệ nhưng không có model viết (generateContent) nào.'); e.status = 404; e.models = []; throw e; }
  if (provider !== 'gemini') return { model: aiChonModel(provider, ids, String(muon || '').trim()), soModel: ids.length, models: xep };
  // Chi thu model khoá THAT co trong danh sach (khong ep gemini-3.8 neu khong co).
  // Model nguoi dung ghi dung truoc neu co, roi flash moi nhat. Model nao
  // generate loi "model khong co" thi bo qua, thu model ke - khong bao hong ca khoá.
  const muonTrim = String(muon || '').trim();
  const ungVien = [...new Set([muonTrim && ids.includes(muonTrim) ? muonTrim : '', ...xep].filter(Boolean))].slice(0, 10);
  const daThu = []; let loiCuoi = null;
  for (const model of ungVien) {
    const r = await aiFetch(env, `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts: [{ text: 'OK' }] }], generationConfig: { maxOutputTokens: 8 } }),
    });
    if (r.ok) return { model, soModel: ids.length, models: xep, daThu };
    const d = await r.json().catch(() => ({}));
    const m = (d.error && d.error.message) || ('Gemini lỗi ' + r.status);
    if (aiLoiVung(m)) { const e = new Error('Máy gọi Gemini đang ở vùng Google không hỗ trợ API (không phải lỗi khoá). Báo chủ app kiểm tra máy trung gian. Model khoá có: ' + xep.slice(0, 12).join(', ')); e.status = r.status; e.models = xep; throw e; }
    if (aiLoiAuth(r.status, m)) { const e = new Error(m); e.status = r.status; e.models = xep; throw e; }
    daThu.push(model);
    loiCuoi = new Error(m); loiCuoi.status = r.status;
    if (!aiLoiModel(r.status, m) && !aiLoiTam(r.status, m)) break;
  }
  const e = new Error('Khoá có ' + ids.length + ' model viết: ' + xep.slice(0, 12).join(', ')
    + '. Đã thử ' + daThu.join(', ') + ' đều không generate được'
    + (loiCuoi ? ' (' + String(loiCuoi.message).slice(0, 140) + ')' : '') + '.');
  e.status = (loiCuoi && loiCuoi.status) || 404; e.models = xep; throw e;
}
async function aiWrite(env, provider, key, model, prompt) {
  const loi = async r => {
    const d = await r.json().catch(() => ({}));
    let m = (d.error && (d.error.message || d.error)) || d.message || ('AI lỗi ' + r.status);
    const code = d.error && (d.error.status || d.error.code || d.error.type);
    if (code && typeof m === 'string' && !m.includes(String(code))) m += ' (' + code + ')';
    const e = new Error(typeof m === 'string' ? m : JSON.stringify(m));
    e.status = r.status; // giữ mã lỗi nhà cung cấp để trình duyệt tự xoay khoá/model; khoá không lưu, không log
    throw e;
  };
  if (provider === 'gemini') {
    if (!key) throw new Error('Chưa có khoá Gemini.');
    const goi = async m => {
      const r = await aiFetch(env, `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 16384 } }),
      });
      if (!r.ok) return loi(r);
      const d = await r.json();
      const t = (((d.candidates || [])[0] || {}).content || {}).parts || [];
      return { text: t.map(x => x.text || '').join(''), model: m };
    };
    // Xoay MOI model flash cua khoá (moi nhat truoc), qua tai thi thu lai
    // theo vong cho 2s -> 5s -> 10s roi moi bo cuoc.
    let ds = [...new Set([model, ...AI_MAC_DINH.gemini].filter(Boolean))];
    try { const co = await aiListModels('gemini', key, env); ds = [...new Set([model && co.includes(model) ? model : '', ...aiXepModelGemini(co)].filter(Boolean))]; if (!ds.length) ds = [...AI_MAC_DINH.gemini]; }
    catch (e) { if (aiLoiAuth(e.status, e.message)) throw e; }
    const hong = new Set(); let loiCuoi = null;
    for (const cho of [0, 2000, 5000, 10000]) {
      if (cho) await aiCho(cho);
      let conTam = false;
      for (const m of ds) {
        if (hong.has(m)) continue;
        try { return await goi(m); }
        catch (e) {
          loiCuoi = e;
          if (aiLoiVung(e.message)) { const ev = new Error('Gemini từ chối theo vùng của máy gọi API, không phải lỗi khoá/model. Đã gọi qua máy trung gian ở Mỹ mà vẫn bị thì báo chủ app. (' + String(e.message).slice(0, 100) + ')'); ev.status = e.status; throw ev; }
          if (aiLoiAuth(e.status, e.message)) throw e;
          if (aiLoiModel(e.status, e.message)) { hong.add(m); continue; }
          if (aiLoiTam(e.status, e.message)) { conTam = true; continue; }
          throw e;
        }
      }
      if (!conTam) break;
    }
    if (loiCuoi && aiLoiTam(loiCuoi.status, loiCuoi.message)) {
      const e = new Error('Gemini đang quá tải, đã thử lại và xoay hết model flash của khoá mà chưa được. Chờ vài phút rồi bấm lại, hoặc thêm khoá/AI khác trong Cài đặt. (' + String(loiCuoi.message).slice(0, 120) + ')');
      e.status = 503; throw e;
    }
    throw loiCuoi || new Error('Gemini không trả lời.');
  }
  if (provider === 'claude') {
    const k = key || env.CLAUDE_KEY;
    if (!k) throw new Error('Chưa có khoá Claude.');
    const body = { model: model || AI_MAC_DINH.claude[0], max_tokens: 16384, messages: [{ role: 'user', content: prompt }] };
    const r = key
      ? await aiFetch(env, 'https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': k, 'anthropic-version': '2023-06-01' }, body: JSON.stringify(body) })
      : await claudeFetch(env, body);
    if (!r.ok) {
      try { return await loi(r); } catch (e) {
        if (!aiLoiTam(e.status, e.message)) throw e;
        for (const cho of [2000, 5000, 10000]) {
          await aiCho(cho);
          const r2 = key
            ? await aiFetch(env, 'https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': k, 'anthropic-version': '2023-06-01' }, body: JSON.stringify(body) })
            : await claudeFetch(env, body);
          if (r2.ok) { const d2 = await r2.json(); return { text: (d2.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), model: body.model }; }
          try { await loi(r2); } catch (e2) { if (!aiLoiTam(e2.status, e2.message)) throw e2; }
        }
        const e3 = new Error('Claude đang quá tải, đã thử lại 3 lần chưa được. Chờ vài phút rồi bấm lại, hoặc thêm khoá/AI khác trong Cài đặt.'); e3.status = 503; throw e3;
      }
    }
    const d = await r.json();
    return { text: (d.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), model: body.model };
  }
  if (provider === 'cloudflare') {
    const i = key.indexOf(':');
    if (i < 1) { const e = new Error('Khoá Cloudflare phải dán dạng account_id:api_token.'); e.status = 401; throw e; }
    const m = model && model.startsWith('@cf/') ? model : AI_MAC_DINH.cloudflare[0];
    const r = await fetch('https://api.cloudflare.com/client/v4/accounts/' + encodeURIComponent(key.slice(0, i).trim()) + '/ai/run/' + m, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key.slice(i + 1).trim() },
      body: JSON.stringify({ messages: [{ role: 'user', content: prompt }], max_tokens: 8192 }),
    });
    if (!r.ok) return loi(r);
    const d = await r.json().catch(() => ({}));
    const kq = d.result || d;
    const text = kq.response || (((kq.choices || [])[0] || {}).message || {}).content || '';
    if (!text) { const e = new Error('Cloudflare AI không trả chữ.'); e.status = 502; throw e; }
    return { text: String(text), model: m };
  }
  if (AI_CHAT_URL[provider]) {
    if (!key) throw new Error('Chưa có khoá ' + AI_TEN_SV[provider] + '.');
    if (provider === 'muse' && !model) throw new Error('Điền tên tài khoản Muse vào ô Model.');
    const url = AI_CHAT_URL[provider];
    const goiAI = init => provider === 'muse' ? fetch(url, init) : aiFetch(env, url, init);
    const r = await goiAI({
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key },
      body: JSON.stringify({ model: model || (AI_MAC_DINH[provider] || AI_MAC_DINH.openai)[0], messages: [{ role: 'user', content: prompt }] }),
    });
    let rr = r;
    for (const cho of [0, 2000, 5000, 10000]) {
      if (cho) { await aiCho(cho); rr = await goiAI({ method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key }, body: JSON.stringify({ model: model || (AI_MAC_DINH[provider] || AI_MAC_DINH.openai)[0], messages: [{ role: 'user', content: prompt }] }) }); }
      if (rr.ok) break;
      try { await loi(rr); } catch (e) {
        if (!aiLoiTam(e.status, e.message)) throw e;
        if (cho === 10000) { const e3 = new Error('AI đang quá tải, đã thử lại 3 lần chưa được. Chờ vài phút rồi bấm lại, hoặc thêm khoá/AI khác trong Cài đặt.'); e3.status = 503; throw e3; }
      }
    }
    const d = await rr.json();
    return { text: (((d.choices || [])[0] || {}).message || {}).content || '', model: model || (AI_MAC_DINH[provider] || AI_MAC_DINH.openai)[0] };
  }
  throw new Error('Chưa chọn đúng AI.');
}

const OFFICIAL = ['roc-taiwan.org', 'studyintaiwan.org', 'edu.tw', 'gov.tw', 'go.kr', 'ac.kr', 'gov.vn', 'mofa.go.kr', 'studyinkorea.go.kr', 'hikorea.go.kr'];
async function claudeWrite(env, system, user) {
  const tool = { type: 'web_search_20250305', name: 'web_search', max_uses: 6 };
  let domains = true;
  const blocks = [];
  const call = async (messages, extra = {}) => {
    for (let k = 0; k < 2; k++) {
      const r = await claudeFetch(env, { model: 'claude-sonnet-5-5', max_tokens: 12000, system, messages,
        tools: [domains ? { ...tool, allowed_domains: OFFICIAL } : tool], ...extra });
      const d = await r.json().catch(() => ({}));
      if (r.ok) return d;
      const msg = (d.error && d.error.message) || ('Claude lỗi ' + r.status);
      if (r.status === 400 && domains && /domain/i.test(msg)) { domains = false; continue; }
      if (/credit|balance/i.test(msg)) throw new Error('Tài khoản Claude API đã hết tiền nạp (Claude Console → Billing).');
      if (/web search/i.test(msg)) throw new Error('Cần bật Web search trong Claude Console → Settings.');
      throw new Error(msg);
    }
    throw new Error('Claude từ chối danh sách trang chính thức');
  };
  for (let step = 0; step < 5; step++) {
    const msgs = blocks.length ? [{ role: 'user', content: user }, { role: 'assistant', content: blocks }] : [{ role: 'user', content: user }];
    const d = await call(msgs);
    blocks.push(...(d.content || []));
    if (d.stop_reason !== 'pause_turn') break;
  }
  const textOf = () => blocks.filter(b => b.type === 'text').map(b => b.text).join('');
  if (!/```/.test(textOf())) {
    const d = await call([{ role: 'user', content: user }, { role: 'assistant', content: blocks },
      { role: 'user', content: 'Bạn đã tra đủ. Viết NGAY kịch bản trong một khối ``` theo đúng định dạng, không tìm thêm.' }], { tool_choice: { type: 'none' } });
    blocks.push(...(d.content || []));
  }
  const text = textOf();
  const m = text.match(/```[a-z]*\n?([\s\S]*?)```/);
  const script = (m ? m[1] : text).trim();
  const sources = [];
  for (const b of blocks) if (b.type === 'text') for (const c of (b.citations || [])) if (c.url && !sources.includes(c.url)) sources.push(c.url);
  return { script, sources };
}


// ---------- kết nối Page Facebook / kênh YouTube + đăng phim ----------
// Token mã hoá AES-GCM bằng khoá máy chủ, lưu Durable Object theo tài khoản,
// không bao giờ trả token về giao diện.
async function khoaMa(env) {
  const goc = env.THB_FILM_KEY || env.APP_PASSWORD || 'thb-video';
  const h = await crypto.subtle.digest('SHA-256', enc.encode('ket-noi|' + goc));
  return crypto.subtle.importKey('raw', h, 'AES-GCM', false, ['encrypt', 'decrypt']);
}
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function maHoa(env, txt) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await khoaMa(env), enc.encode(txt));
  return b64(iv) + '.' + b64(ct);
}
async function giaiMa(env, s) {
  try { const [iv, ct] = String(s).split('.');
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, await khoaMa(env), unb64(ct));
    return new TextDecoder().decode(pt); } catch { return ''; }
}
async function ytToken(cred) { // cred: {client_id, client_secret, refresh_token}
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: cred.client_id, client_secret: cred.client_secret,
      refresh_token: cred.refresh_token, grant_type: 'refresh_token' }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) throw new Error('YouTube không cấp token: ' + (d.error_description || d.error || r.status));
  return d.access_token;
}
async function kiemKetNoi(env, kn) {
  const token = await giaiMa(env, kn.token);
  if (kn.loai === 'fb') {
    const r = await fetch('https://graph.facebook.com/v21.0/' + encodeURIComponent(kn.ma || 'me') +
      '?fields=id,name&access_token=' + encodeURIComponent(token));
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.id) throw new Error('Facebook: ' + ((d.error && d.error.message) || r.status));
    return { ma: d.id, ten: d.name || kn.ten };
  }
  const cred = JSON.parse(token || '{}');
  const at = await ytToken(cred);
  const r = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true',
    { headers: { authorization: 'Bearer ' + at } });
  const d = await r.json().catch(() => ({}));
  const ch = d.items && d.items[0];
  if (!r.ok || !ch) throw new Error('YouTube: không thấy kênh của tài khoản này (' + r.status + ')');
  return { ma: ch.id, ten: ch.snippet.title || kn.ten };
}
async function dangFacebook(env, kn, videoUrl, tieuDe, caption, henGio) {
  const token = await giaiMa(env, kn.token);
  const body = new URLSearchParams({ file_url: videoUrl, title: tieuDe || '', description: caption || tieuDe || '', access_token: token });
  if (henGio) { body.set('published', 'false'); body.set('scheduled_publish_time', String(Math.floor(henGio / 1000))); }
  const r = await fetch('https://graph.facebook.com/v21.0/' + encodeURIComponent(kn.ma) + '/videos',
    { method: 'POST', body });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.id) throw new Error('Đăng Facebook lỗi: ' + ((d.error && d.error.message) || r.status));
  return 'https://www.facebook.com/' + kn.ma + '/videos/' + d.id;
}
async function dangYoutube(env, kn, videoResp, tieuDe, caption, henGio) {
  const cred = JSON.parse(await giaiMa(env, kn.token) || '{}');
  const at = await ytToken(cred);
  const meta = { snippet: { title: (tieuDe || 'Phim').slice(0, 100), description: caption || '',
      categoryId: '24', defaultLanguage: 'vi' },
    status: henGio ? { privacyStatus: 'private', publishAt: new Date(henGio).toISOString(), selfDeclaredMadeForKids: false }
      : { privacyStatus: 'public', selfDeclaredMadeForKids: false } };
  const init = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', {
    method: 'POST', headers: { authorization: 'Bearer ' + at, 'content-type': 'application/json',
      'x-upload-content-type': 'video/mp4' }, body: JSON.stringify(meta) });
  const loc = init.headers.get('location');
  if (!init.ok || !loc) throw new Error('YouTube không mở phiên tải lên (' + init.status + ')');
  const up = await fetch(loc, { method: 'PUT', headers: { 'content-type': 'video/mp4' }, body: videoResp.body });
  const d = await up.json().catch(() => ({}));
  if (!up.ok || !d.id) throw new Error('Tải video lên YouTube lỗi (' + up.status + ')');
  return 'https://www.youtube.com/watch?v=' + d.id;
}
function goiYTitleCaption(info) {
  const ten = String(info.title || 'Phim').trim();
  let bai = String(info.bai || '').trim();
  if (!bai && info.script) {
    const m = String(info.script).match(/BÀI ĐĂNG\s*:\s*([\s\S]+)$/i);
    if (m) bai = m[1].trim();
  }
  if (!bai) {
    const cau = String(info.script || '').split(/\r?\n/)
      .map(l => l.replace(/^[^:]{1,30}:\s*/, '').replace(/^\[.*\]$/, '').trim())
      .filter(l => l.length > 18 && !/^(TÊN|KIỂU|VAI|CẢNH|KHUNG|NHẠC|KẾT)\b/i.test(l)).slice(0, 3);
    bai = ten + (cau.length ? '\n\n' + cau.join(' ') : '') + '\n\nXem hết phim để biết đoạn kết nhé!\n#phim #hoathinh #thbidvn';
  }
  return { tieu_de: ten, caption: bai };
}

// ---------- danh sách video: lấy từ GitHub Releases phía máy chủ, mọi trình duyệt đăng nhập đều thấy đủ phim đã dựng ----------
// Không ẩn phim cũ theo ngày nữa (chủ app vào máy khác không thấy phim). Quét tối đa 5 trang Releases, mới nhất trước.
// Dùng published_at (lúc dựng xong). created_at của GitHub là ngày của bản mã nguồn, không phải ngày làm video.
// Cache danh sach Releases 5 phut trong worker: mo phan Phim nhieu lan khong goi GitHub lai.
// Chi lam moi khi co phim moi xong (client gui ?moi=1) hoac bam nut Lam moi.
// KHONG giu Promise dung chung qua cac request: Cloudflare cam promise tao o
// request nay duoc await/resolve o request khac (loi handle_cross_request_
// promise_resolution trong Phim cua ban). Chi giu DU LIEU thuong trong memo +
// Cache API o bien; moi request tu quet GitHub neu cache het han.
let DS_MEMO = null;
const DS_CACHE_KEY = () => new Request('https://cache.local/ds-releases-v2');
async function dsReleases(env, moi) {
  if (!moi && DS_MEMO && Date.now() - DS_MEMO.t < 300000) return DS_MEMO.rels;
  let cu = null;
  try {
    const hit = await caches.default.match(DS_CACHE_KEY());
    if (hit) { const j = await hit.json(); if (j && Array.isArray(j.rels)) { cu = j; if (!moi && Date.now() - j.t < 300000) { DS_MEMO = j; return j.rels; } } }
  } catch (e) { /* cache loi thi quet thang GitHub */ }
  try {
    // Quet 5 trang song song, moi trang han 12 giay: GitHub cham/treo thi bao loi,
    // khong de trang Phim ket "Dang tai..." vo han nhu truoc (quet tuan tu khong timeout).
    const trangs = await Promise.all([1, 2, 3, 4, 5].map(async trang => {
      const r = await gh(env, `/releases?per_page=100&page=${trang}`,
        { signal: AbortSignal.timeout(12000) });
      if (!r.ok) throw new Error('GitHub tra loi ' + r.status);
      return r.json();
    }));
    const rels = trangs.flat();
    DS_MEMO = { t: Date.now(), rels };
    try {
      await caches.default.put(DS_CACHE_KEY(), new Response(JSON.stringify(DS_MEMO),
        { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=3600' } }));
    } catch (e) { /* ghi cache loi khong chan danh sach */ }
    return rels;
  } catch (e) {
    if (DS_MEMO) return DS_MEMO.rels; // co ban cu thi dung ban cu, khong ket
    if (cu) { DS_MEMO = cu; return cu.rels; }
    throw new Error('Chưa tải được danh sách phim từ GitHub (' + (e.name === 'TimeoutError' ? 'quá 12 giây' : e.message) + '). Bấm Thử lại.');
  }
}
async function dsPhim(env, url, dau, mon, nd) {
  const items = []; const an = 0;
  // Admin: mac dinh chi phim cua admin; ?cua=khac la tab rieng phim tai khoan khac.
  const khac = url.searchParams.get('cua') === 'khac';
  if (khac && !(nd && nd.admin)) { const e = new Error('Chỉ admin mới xem được phim từ tài khoản khác.'); e.status = 403; throw e; }
  const chuMap = await acc(env, { op: 'chu_phim' });
  const rels = await dsReleases(env, url.searchParams.get('moi') === '1');
  for (const r of rels) {
    if (!r.tag_name.startsWith(dau)) continue;
    let info = {}; try { info = JSON.parse(r.body || '{}'); } catch (e) { /* bỏ qua */ }
    if (!info.ok || info.loai === 'xemtruoc') continue;
    const at = r.published_at || r.created_at;
    const pid = r.tag_name.slice(dau.length);
    let chu = chuMap[pid] || info.chu || info.owner || info.tai_khoan || '';
    // Phim cu thieu chu: suy tu tieu de/kich ban (seri Muse phu), con lai dua sang
    // tab Phim tai khoan khac chu khong de lan trong Phim cua admin.
    if (!chu) {
      const tt = (info.title || '') + ' ' + String(info.script || '').slice(0, 400);
      const m = tt.match(/[\w.+-]+@thb\.id\.vn/i);
      if (m) chu = m[0].toLowerCase();
      else if (/Lịch sử Việt Nam tập|Danh nhân lịch sử tập/i.test(tt)) chu = 'muse-tomwise@thb.id.vn';
      else chu = 'chưa ghi chủ (phim cũ)';
    }
    const cuaKhac = chu !== nd.u && chu !== CHU;
    if (khac ? !cuaKhac : (nd.admin ? cuaKhac : chu !== nd.u)) continue;
    // Khong gui kem kich ban trong danh sach (nang): bam Mo kich ban moi lay rieng 1 phim.
    const them = mon(info); if (them === null) continue;
    items.push({ id: pid, title: info.title, seconds: info.seconds, at, ...(khac ? { chu } : {}), ...(dau === 'job-' ? { script: info.script || '' } : {}), ...them });
  }
  items.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const tu = Math.max(0, +url.searchParams.get('tu') || 0);
  const so = Math.min(100, Math.max(0, +url.searchParams.get('so') || 0));
  return so ? { items: items.slice(tu, tu + so), an, tong: items.length, khac } : { items, an, tong: items.length, khac };
}

// ---------- chép lời video (TikTok / Facebook / YouTube) qua Supadata (cần SUPADATA_KEY) ----------
// Video dài: Supadata trả mã việc, trang web tự hỏi lại vài giây một lần nên không bị giới hạn thời gian chờ của máy chủ.
const supadata = (env, path) => fetch('https://api.supadata.ai/v1/transcript' + path, { headers: { 'x-api-key': env.SUPADATA_KEY } });
function loiSupadata(ma, d) {
  if (ma === 404) return 'Không tìm thấy video (riêng tư hoặc đã xoá).';
  if (ma === 403) return 'Video bị giới hạn, cần đăng nhập mới xem được.';
  if (ma === 206) return 'Video này không có lời nói để lấy.';
  if (ma === 401) return 'Khoá Supadata sai.';
  if (ma === 402 || ma === 429) return 'Hết lượt lấy lời miễn phí tháng này, hoặc bấm quá nhanh (Supadata).';
  const m = d && (d.message || d.details || (d.error && d.error.message) || d.error);
  return 'Không lấy được lời video này' + (m ? ': ' + (typeof m === 'string' ? m : JSON.stringify(m)).slice(0, 200) : ' (lỗi ' + ma + ').');
}
function gonLoi(c) {
  const text = (Array.isArray(c) ? c.map(x => x.text).join(' ') : String(c || '')).replace(/\s+/g, ' ').trim();
  if (text.length < 20) throw new Error('Video này gần như không có lời nói.');
  return { text: text.slice(0, 60000) };
}
async function getTranscript(env, link) {
  const r = await supadata(env, '?text=true&mode=auto&lang=vi&url=' + encodeURIComponent(link));
  const d = await r.json().catch(() => ({}));
  if (r.status === 202 && d.jobId) return { job: String(d.jobId) };
  if (!r.ok || r.status === 206) throw new Error(loiSupadata(r.status, d));
  return gonLoi(d.content);
}
async function hoiTranscript(env, job) {
  const r = await supadata(env, '/' + encodeURIComponent(job));
  const d = await r.json().catch(() => ({}));
  if (r.status === 429 || r.status >= 500) return { job };          // bận tạm thời: lát hỏi lại
  if (!r.ok) throw new Error(loiSupadata(r.status, d));
  if (d.status === 'failed') throw new Error(loiSupadata(500, d));
  if (d.status && d.status !== 'completed') return { job };
  return gonLoi(d.content);
}

// ---------- dữ liệu cho trang: danh sách hình + từ khoá + từ điển phát âm ----------
let KHO_MEMO = null;
async function khoData(env) {
  if (KHO_MEMO && Date.now() - KHO_MEMO.t < 300000) return KHO_MEMO.d;
  const [list, kw] = await Promise.all([ghJson(env, '/contents/engine/assets/kho'), rawFile(env, 'engine/assets/kho/_tu_khoa.json')]);
  const names = (list || []).map(f => f.name).filter(n => n.endsWith('.png')).map(n => n.slice(0, -4));
  const dirs = (await ghJson(env, '/contents/engine/assets/truong') || []).filter(f => f.type === 'dir').map(f => f.name);
  const truong = {};
  await Promise.all(dirs.map(async id => {
    const files = await ghJson(env, `/contents/engine/assets/truong/${id}`) || [];
    truong[id] = files.map(f => f.name).filter(n => /\.(jpe?g|png|webp)$/i.test(n));
  }));
  const d = { names, meta: kw.ok ? await kw.json() : {}, truong };
  KHO_MEMO = { t: Date.now(), d };
  return d;
}
async function phatAm(env) {
  const r = await gh(env, '/contents/engine/phat_am.json');
  if (!r.ok) return { map: {}, sha: null };
  const j = await r.json();
  const txt = new TextDecoder().decode(Uint8Array.from(atob(j.content.replace(/\n/g, '')), c => c.charCodeAt(0)));
  return { map: JSON.parse(txt), sha: j.sha };
}


// ---------- PHIM HAY (phim hoạt hình 2D) ----------
// Máy dựng, ảnh nhân vật có sẵn và bối cảnh nằm ở kho công khai kakabbj/Phim-hay (thư mục phim3).
// Nhân vật anh tự thêm trên trang web lưu ở phim_hay/nhan_vat trong kho này.
const PH_POSES = ['bình thường', 'vẫy tay', 'chỉ tay', 'tức giận', 'lo lắng', 'ngạc nhiên', 'cười', 'điện thoại', 'suy nghĩ'];
const PH_MOTIONS = ['nhẹ nhàng', 'gật đầu', 'lắc đầu', 'nghiêng đầu', 'giật mình', 'nhún vai', 'cúi đầu', 'nhấn mạnh'];
const PH_SCENES = ['Sân bay B7', 'Sân nhà', 'Phòng khách', 'Bếp nhà', 'Phòng ngủ', 'Băng chuyền hành lý', 'Máy bay', 'Đại học', 'Lớp học',
  'Thư viện', 'Ký túc xá', 'Văn phòng du học', 'Căng tin', 'Chợ đêm', 'Nhà hàng', 'Bếp nhà hàng', 'Cửa hàng tiện lợi', 'Tàu điện',
  'Đường phố', 'Bệnh viện', 'Ngân hàng', 'Công viên', 'Đón taxi', 'Lễ tốt nghiệp', 'Chợ Tết'];
const PH_BRAND = 'by thb.id.vn';
const PH_USER = 'phim_hay/nhan_vat';
function phRaw(env, path) {
  return fetch(`https://raw.githubusercontent.com/kakabbj/Phim-hay/${env.PH_REF || 'main'}/phim3/${path}`, { cf: { cacheTtl: 300 } });
}
function phSlug(name) {
  return String(name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40) || 'nhan_vat';
}
async function phUserList(env) {
  const r = await gh(env, `/contents/${PH_USER}/nhan_vat.json`);
  if (!r.ok) return { list: [], sha: null };
  const j = await r.json();
  try {
    const txt = new TextDecoder().decode(Uint8Array.from(atob(j.content.replace(/\n/g, '')), c => c.charCodeAt(0)));
    const list = JSON.parse(txt);
    return { list: Array.isArray(list) ? list : [], sha: j.sha };
  } catch (e) { return { list: [], sha: j.sha }; }
}
// Cùng thứ tự với kho.py: nhân vật có sẵn trước, rồi nhân vật tự thêm, bỏ tên trùng.
async function phCatalog(env) {
  const [r, user] = await Promise.all([phRaw(env, 'nhan_vat.json'), phUserList(env)]);
  if (!r.ok) throw new Error('Không đọc được nhan_vat.json từ kho Phim-hay (' + r.status + '). Hãy gộp yêu cầu Phim Hay 4.1 vào nhánh chính.');
  const base = await r.json();
  const voices = base.giong.map(g => g.vieneu), seen = new Set(), items = [];
  const vIndex = g => typeof g === 'string' ? Math.max(0, voices.findIndex(v => v.toLowerCase() === g.toLowerCase())) : Math.min(Math.max(+g || 0, 0), voices.length - 1);
  for (const nv of base.nhan_vat) items.push({ ...nv, tu_them: false });
  for (const nv of user.list) if (nv && nv.ten && nv.anh && Array.isArray(nv.mieng) && nv.mieng.length === 9) items.push({ ...nv, tu_them: true });
  const list = items.filter(nv => !seen.has(nv.ten) && seen.add(nv.ten)).map(nv => ({ ...nv, giong: vIndex(nv.giong) }));
  return { base, user, list, voices };
}
async function phSaveUser(env, list, sha, message) {
  const r = await gh(env, `/contents/${PH_USER}/nhan_vat.json`, { method: 'PUT', body: JSON.stringify({ message, content: b64utf8(JSON.stringify(list, null, 1)), sha: sha || undefined }) });
  if (!r.ok) throw new Error('Không lưu được danh sách nhân vật: ' + r.status);
}

// ---------- trạng thái một video ----------
async function status(env, id, loai = 'job', wf = WF, tenRun) {
  const rel = await ghJson(env, `/releases/tags/${loai}-${id}`);
  let info = null;
  if (rel) {
    info = {};
    try { info = JSON.parse(rel.body || '{}'); } catch (e) { info = {}; }
    const mp4 = (rel.assets || []).find(a => a.name.endsWith('.mp4'));
    if (info.ok && mp4) return { state: 'xong', info, name: mp4.name };
    if (info.ok && Array.isArray(info.anh) && info.anh.length) return { state: 'xong', info };
    // Loi/thieu mp4 van phai kem info: nut "Mo kich ban" o moi tab lay
    // info.script tu day; thieu info la o kich ban bi xoa trang im lang
    // du body release co script (vd phim ok nhung khong co asset mp4).
    if (!info.dang_dung) return { state: 'loi', info, error: info.error || (info.ok
      ? 'Bản dựng ghi đã xong nhưng chưa thấy file video (mp4) kèm theo. Kịch bản vẫn mở được bằng nút Mở kịch bản, mã phim ' + id + '.'
      : 'Máy dựng dừng mà không ghi lý do. Bấm Dựng phim lại, nếu vẫn lỗi hãy gửi mã phim ' + id + ' để kiểm tra.') };
    // Release giu cho cua lang que tao truoc khi may dung chay: chua phai loi,
    // phai xem trang thai run ben duoi (dang dung / cho / loi that).
  }
  // Dang cho/dang dung: kem info gon (bo script cho poll nhe); ket thuc
  // (huy/loi) kem info day du de mo lai duoc kich ban cua phim hong.
  const infoGon = info ? { ...info, script: undefined } : undefined;
  const runs = await ghJson(env, `/actions/workflows/${wf}/runs?per_page=20`);
  const run = (runs && runs.workflow_runs || []).find(r => (r.display_title || '') === (tenRun || `${loai} ${id}`));
  if (!run) return { state: 'cho', info: infoGon };
  if (run.status === 'completed' && run.conclusion === 'cancelled') return { state: 'huy', info: info || undefined };
  if (run.status === 'completed' && run.conclusion !== 'success') {
    // máy chưa chạy bước nào = GitHub chặn tài khoản (thường do thanh toán), không phải lỗi phần mềm
    const js = await ghJson(env, `/actions/runs/${run.id}/jobs`);
    if (js && js.jobs && js.jobs.length && js.jobs.every(j => j.conclusion === 'failure' && !(j.steps || []).length))
      return { state: 'loi', info: info || undefined, error: 'GitHub chưa cho máy dựng chạy, thường do thẻ thanh toán bị từ chối. Kịch bản của anh không sai. Mở mục Billing trên GitHub để xử lý rồi dựng lại.', url: 'https://github.com/settings/billing' };
    const buocHong = ((js && js.jobs) || []).flatMap(j => j.steps || []).find(st => st.conclusion === 'failure');
    return { state: 'loi', info: info || undefined, error: run.conclusion === 'startup_failure' || run.conclusion === 'failure' && !run.run_started_at
      ? 'GitHub Actions không chạy được (kho riêng tư cần thanh toán, hãy đặt kho ở chế độ Public).'
      : 'Máy dựng lỗi ở bước “' + (buocHong ? buocHong.name : run.conclusion) + '”. Bấm Dựng phim lại; nếu vẫn lỗi, mở Actions xem dòng đỏ cuối cùng.', url: run.html_url };
  }
  return { state: run.status === 'queued' ? 'cho' : 'dang', info: infoGon, url: run.html_url, since: run.run_started_at || run.created_at };
}

async function videoProxy(req, env, id, dl, loai = 'job') {
  if (dl === 'xem') dl = ''; if (dl === 'ngang_xem') dl = 'ngang';
  const rel = await ghJson(env, `/releases/tags/${loai}-${id}`);
  const ngang = String(dl).startsWith('ngang'), la169 = a => a.name.endsWith('_ngang_16x9.mp4');
  const asset = rel && (rel.assets || []).find(a => dl === 'bia_ngang' ? a.name === 'bia_ngang.jpg' : dl === 'bia' ? a.name === 'bia.jpg' : a.name.endsWith('.mp4') && la169(a) === ngang);
  if (!asset && dl === 'bia_ngang' && rel) {
    // Release chua co bia_ngang.jpg: bia ngang duoc dong goi base64 trong
    // kiem_tra_giong.json luc dung (workflow chua tai rieng file bia ngang).
    const ktA = (rel.assets || []).find(a => a.name === 'kiem_tra_giong.json');
    if (ktA) {
      const kr = await gh(env, `/releases/assets/${ktA.id}`, { headers: { accept: 'application/octet-stream' } });
      const kt = kr.ok ? await kr.json().catch(() => null) : null;
      if (kt && kt.bia_ngang_b64) {
        const bin = atob(kt.bia_ngang_b64), bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new Response(bytes, { headers: { 'content-type': 'image/jpeg', 'content-length': String(bytes.length), 'cache-control': 'public, max-age=604800, immutable' } });
      }
    }
  }
  if (!asset) return new Response('Chưa có video', { status: 404 });
  const r = await gh(env, `/releases/assets/${asset.id}`, { headers: { accept: 'application/octet-stream' }, redirect: 'manual' });
  const loc = r.headers.get('location');
  const range = req.headers.get('range');
  const src = loc ? await fetch(loc, { headers: range ? { range } : {} }) : r;
  const h = new Headers({ 'content-type': String(dl).startsWith('bia') ? 'image/jpeg' : 'video/mp4', 'accept-ranges': 'bytes', 'cache-control': String(dl).startsWith('bia') ? 'public, max-age=604800, immutable' : 'private, max-age=86400' });
  for (const k of ['content-length', 'content-range', 'etag', 'last-modified']) { const v = src.headers.get(k); if (v) h.set(k, v); }
  if (dl === '1' || dl === 'ngang_tai') h.set('content-disposition', `attachment; filename="${asset.name.replace(/[^A-Za-z0-9_.-]/g, '_')}"`);
  else if (!String(dl).startsWith('bia')) h.set('content-disposition', 'inline');
  return new Response(src.body, { status: src.status === 206 ? 206 : 200, headers: h });
}

const trang = (h, nd) => {
  const u = nd ? nd.u : CHU;
  const dau = `<link rel="icon" type="image/png" href="/icon-180.png?v=20261231b"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=20261231b"><link rel="manifest" href="/manifest.webmanifest?v=20261231b"><meta name=author content="Xưởng video by thb.id.vn"><script>window.TK=${JSON.stringify(u)};window.TK_ADMIN=${nd && nd.admin ? 'true' : 'false'};window.TK_TRANG_THAI=${JSON.stringify(nd ? nd.trang_thai : 'duyet')};
  if(window.TK!=='${CHU}'){const g=localStorage.getItem.bind(localStorage),st=localStorage.setItem.bind(localStorage),rm=localStorage.removeItem.bind(localStorage);
  const khoa=k=>/^(ai_|do_vat_them|canh_them)/.test(k)?window.TK+':'+k:k;
  localStorage.getItem=k=>g(khoa(k));localStorage.setItem=(k,v)=>st(khoa(k),v);localStorage.removeItem=k=>rm(khoa(k));}</script>`;
  const tenTK = nd && nd.admin ? 'Chủ app' : u;
  const thanh = `<style>
  #thanhTK{position:fixed;top:10px;right:12px;z-index:80;font:600 13px system-ui}
  #menuThb #thanhTK{position:relative;top:auto;right:auto;margin-left:auto;flex:none}
  .user-toggle{display:inline-flex;align-items:center;gap:7px;background:none;border:1px solid #c9bda6;border-radius:8px;color:#33302a;font-size:13px;padding:5px 10px 5px 6px;cursor:pointer;max-width:230px;font-family:system-ui}
  .user-toggle:hover,#thanhTK.open .user-toggle{background:#f3ead9}
  .user-ava{width:26px;height:26px;border-radius:50%;background:#0a0f1e;color:#2dd4bf;display:grid;place-items:center;font-weight:800;font-size:13px;flex:none}
  .user-email{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .user-caret{color:#8a7d68;font-size:11px}
  .user-panel{display:none;position:absolute;top:calc(100% + 8px);right:0;min-width:210px;max-width:calc(100vw - 24px);background:#0a0f1e;border:1px solid #1e293b;border-radius:10px;padding:6px;z-index:90;box-shadow:0 12px 32px rgba(0,0,0,.45)}
  #thanhTK:hover .user-panel,#thanhTK.open .user-panel{display:block}
  .user-panel a,.user-panel button{display:block;width:100%;text-align:left;background:none;border:none;color:#cbd5e1;padding:10px 12px;border-radius:6px;font-size:14px;cursor:pointer;text-decoration:none;box-sizing:border-box;font-family:system-ui}
  .user-panel a:hover,.user-panel button:hover{background:#1e293b;color:#fff}
  .user-head{color:#94a3b8;font-size:12px;padding:8px 12px 6px;border-bottom:1px solid #1e293b;margin-bottom:4px;word-break:break-all}
  @media(max-width:640px){.user-toggle{max-width:150px}.user-email{max-width:90px}}
  </style>
  <div id=thanhTK class=user-menu>
  <button class=user-toggle id=nutTK aria-haspopup=true><span class=user-ava>${tenTK.trim().charAt(0).toUpperCase()}</span><span class=user-email>${tenTK}</span><span class=user-caret>▾</span></button>
  <div class=user-panel>
  <div class=user-head>${u}${nd && nd.trang_thai !== 'duyet' ? ' · Chưa kích hoạt/bị khoá' : ''}</div>
  ${nd && nd.admin ? '<button id=nutQuanLy>Quản lý người dùng</button>' : ''}
  <a href="/cai-dat">Cài đặt</a>
  <button id=nutThoat>Đăng xuất</button></div></div>
  <script>const tkEl=document.getElementById('thanhTK'),menuEl=document.getElementById('menuThb');if(menuEl&&tkEl)menuEl.append(tkEl);document.getElementById('nutTK').onclick=e=>{e.stopPropagation();tkEl.classList.toggle('open')};document.addEventListener('click',e=>{if(!tkEl.contains(e.target))tkEl.classList.remove('open')});document.getElementById('nutThoat').onclick=async()=>{${nd && nd.thb ? "const f=document.createElement('form');f.method='post';f.action='/dang-xuat';document.body.append(f);f.submit();return;" : "await fetch('/api/dang-xuat',{method:'POST'});location.reload()"}};
  const nq=document.getElementById('nutQuanLy');if(nq)nq.onclick=async()=>{
    const d=await(await fetch('/api/quan-ly/nguoi-dung')).json();const o=document.createElement('div');
    o.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(15,12,10,.55);display:flex;align-items:center;justify-content:center;font-family:system-ui';
    const dong=x=>'<div style="padding:12px 0;border-bottom:1px solid #eee"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="flex:1">'+x.u+'</b><span>'+(x.trang_thai==='duyet'?'Đã duyệt':'Đang chờ')+'</span>'
      +(x.trang_thai==='duyet'?'<button data-a=thu data-u="'+x.u+'">Thu hồi quyền</button>':'<button data-a=duyet data-u="'+x.u+'">Mở quyền</button>')
      +'<button data-a=xoa data-u="'+x.u+'">Xoá</button></div>'
      +'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px;font-size:14px"><span>Đã dùng '+(x.videos||0)+' video · '+(x.phut||0)+' phút. Giới hạn:</span>'
      +'<label>số video/ngày <input type=number min=0 value="'+(x.so_video??2)+'" data-gh-v="'+x.u+'" style="width:64px;padding:6px;border:1.5px solid #ddd;border-radius:8px"></label>'
      +'<label>số phút/ngày <input type=number min=0 value="'+(x.so_phut??10)+'" data-gh-p="'+x.u+'" style="width:64px;padding:6px;border:1.5px solid #ddd;border-radius:8px"></label>'
      +'<button data-gh-luu="'+x.u+'">Lưu giới hạn</button></div></div>';
    let loc='tatca',tuKhoa='';
    o.innerHTML='<div style="background:#fff;border-radius:18px;padding:22px;max-width:640px;width:92%;max-height:85vh;overflow:auto"><h3 style="margin:0 0 8px">Quản lý người dùng</h3>'
      +'<input id=timND type=search placeholder="Tìm theo email hoặc tên…" style="width:100%;padding:11px 14px;border:1.5px solid #ddd;border-radius:12px;font-size:15px;box-sizing:border-box">'
      +'<div style="display:flex;gap:8px;align-items:center;margin:10px 0;flex-wrap:wrap">'
      +[['tatca','Tất cả'],['cho','Chưa kích hoạt'],['duyet','Đang dùng'],['khoa','Bị khoá']].map(c=>'<button data-loc="'+c[0]+'" style="border:1.5px solid #17130f;border-radius:999px;padding:6px 14px;font-weight:700;cursor:pointer;background:#fff;color:#17130f">'+c[1]+'</button>').join('')
      +'<span id=demND style="margin-left:auto;font-size:14px;color:#62584e"></span></div>'
      +'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0;padding:10px;border:1.5px dashed #ddd;border-radius:12px"><b>Giới hạn mặc định mỗi ngày</b>'
      +'<label>số video/ngày <input type=number min=0 value="'+((d.mac_dinh||{}).so_video??2)+'" id=mdV style="width:64px;padding:6px;border:1.5px solid #ddd;border-radius:8px"></label>'
      +'<label>số phút/ngày <input type=number min=0 value="'+((d.mac_dinh||{}).so_phut??10)+'" id=mdP style="width:64px;padding:6px;border:1.5px solid #ddd;border-radius:8px"></label>'
      +'<button id=mdLuu>Lưu mặc định</button><span style="font-size:13px;color:#62584e">áp cho tài khoản kích hoạt mới, trừ người đã đặt riêng</span></div>'
      +'<div id=dsND></div>'
      +'<button id=dongQL style="margin-top:14px;padding:10px 18px;border:0;border-radius:10px;background:#f1e8d8;color:#17130f;font-weight:700;cursor:pointer">Đóng</button></div>';
    document.body.append(o);o.querySelector('#dongQL').onclick=()=>o.remove();
    const ve=()=>{const ds=d.users.filter(x=>(loc==='tatca'||x.trang_thai===loc)&&(!tuKhoa||x.u.toLowerCase().includes(tuKhoa)));
      o.querySelector('#demND').textContent=ds.length+'/'+d.users.length+' người';
      o.querySelectorAll('[data-loc]').forEach(b=>{const chon=b.dataset.loc===loc;b.style.background=chon?'#17130f':'#fff';b.style.color=chon?'#ffd93b':'#17130f'});
      o.querySelector('#dsND').innerHTML=ds.length?ds.map(dong).join(''):'<p>Không có người dùng nào khớp.</p>';
      o.querySelectorAll('button[data-a]').forEach(b=>b.onclick=async()=>{await fetch('/api/quan-ly/nguoi-dung',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({u:b.dataset.u,act:b.dataset.a})});o.remove();nq.onclick();});
      o.querySelectorAll('button[data-gh-luu]').forEach(b=>b.onclick=async()=>{const u=b.dataset.ghLuu;
        const r=await fetch('/api/quan-ly/nguoi-dung',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({u,act:'gioi_han',so_video:+o.querySelector('[data-gh-v="'+u+'"]').value,so_phut:+o.querySelector('[data-gh-p="'+u+'"]').value})});
        b.textContent=r.ok?'Đã lưu ✓':'Lỗi, chưa lưu';});};
    o.querySelector('#mdLuu').onclick=async e=>{await fetch('/api/quan-ly/nguoi-dung',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({act:'mac_dinh',so_video:+o.querySelector('#mdV').value,so_phut:+o.querySelector('#mdP').value})});e.target.textContent='Đã lưu ✓';};
    o.querySelector('#timND').oninput=e=>{tuKhoa=e.target.value.trim().toLowerCase();ve()};
    o.querySelectorAll('[data-loc]').forEach(b=>b.onclick=()=>{loc=b.dataset.loc;ve()});
    ve();};
  if(window.TK_TRANG_THAI!=='duyet'){const b=document.createElement('div');
    b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:60;background:#b45309;color:#fff;border-radius:12px;padding:12px 18px;font:700 15px system-ui;box-shadow:0 8px 24px rgba(0,0,0,.25)';
    b.textContent='Tài khoản chưa kích hoạt email hoặc đã bị thu hồi quyền — chưa dựng phim được.';document.body.append(b);}
  </script>`;
  let out = h.replace(/(<\/body>\s*)?<\/html>\s*$/, () => CHUNG + (h.includes('window.CANH') ? SUA_CANH : '') + thanh + '</body></html>');
  if (/<head[^>]*>/i.test(out)) out = out.replace(/<head[^>]*>/i, m => m + dau);
  else out = dau + out;
  if (nd && nd.thb) {
    // Qua thb.id.vn/lam-phim: duong dan tuyet doi trong trang phai di qua /lam-phim,
    // khong thi script/API 404 (vd /am/*.js) roi trang tu hien cong mat khau cu.
    out = out.replace(/(src|href)=\/(?!lam-phim\/|dang-)([^\s>]+)/g, '$1="/lam-phim/$2"')
             .replace(/(src|href)="\/(?!lam-phim\/|dang-)/g, '$1="/lam-phim/')
             .replace(/(src|href)='\/(?!lam-phim\/|dang-)/g, "$1='/lam-phim/")
             .replace(/([\s(=,])'\/(api|kt|kc|ph|am|p3|img|v|anime|phim-3d|kich-tinh|ke-chuyen|phim-hay|cai-dat|lich-su|lang-que|ve-tay|phim-test|kho-du-lieu|kho-du-lieu-test|phim-tai-khoan-khac)\//g, "$1'/lam-phim/$2/")
             .replace(/([\s(=,])`\/(api|kt|kc|ph|am|p3|img|v)\//g, '$1`/lam-phim/$2/')
             .replace(/location\.href='\/(anime|phim-3d|kich-tinh|ke-chuyen|phim-hay|cai-dat|lich-su|lang-que|phim-test|kho-du-lieu|kho-du-lieu-test|phim-tai-khoan-khac)'/g, "location.href='/lam-phim/$1'");
    // Menu web thb tren dau trang phim, de quay ve khong phai go lai dia chi.
    const menu = `<style>body{padding-top:52px!important}@media(min-width:761px){#dayApp{top:52px!important}}
    #menuThb{position:fixed;inset:0 0 auto 0;height:52px;z-index:70;background:#fff;border-bottom:1px solid #e5e0d5;display:flex;align-items:center;gap:4px;padding:0 14px;font:600 15px system-ui,sans-serif;overflow:visible;white-space:nowrap}
    #menuThb a{color:#33302a;text-decoration:none;padding:8px 12px;border-radius:10px}
    #menuThb a:hover{background:#f3ead9}#menuThb .logo{font-weight:900;font-size:18px;color:#17130f;padding-left:2px}
    #menuThb a[aria-current]{background:#17130f;color:#ffd93b}</style>
    <nav id=menuThb aria-label="Menu thb.id.vn">
    <a class=logo href="https://thb.id.vn/">← thb.id.vn</a>
    <a href="https://thb.id.vn/">Bài viết</a>
    <a href="https://tom.thb.id.vn/">App TOM</a>
    <a href="/lam-phim/kich-tinh" aria-current="page">🎬 Làm phim</a>
    </nav>`;
    out = out.replace(/<body[^>]*>/i, m => m + menu);
    if (!out.includes('menuThb')) out = menu + out;
  }
  out = out.replace(/(\/(?:kt|kc|am)\/[a-z0-9_]+\.js)(\?v=[a-z0-9]+)?/g, '$1?v=' + Math.floor(Date.now() / 300000)); // JS moi toi may trong toi da 5 phut, khong ket cache 1 gio
  return new Response(out, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
};

// Ve anh bang key cua nguoi dung. Xoay MOI model anh khoá THAT co
// (list-models), moi nhat truoc; model nao het han muc/khong co thi sang
// model ke, roi sang khoá/AI khac o trinh duyet. Loi tra ve ngan tieng Viet.
const aiLoiAnhNgan=(status,msg,prov)=>{
  const m=String(msg||'');
  if(/quota|resource_exhausted|rate.?limit|limit: 0|exceeded/i.test(m)||status===429){
    const g=m.match(/retry in ([\d.]+)h/i),ph=m.match(/retry in ([\d.]+)m/i);
    const khi=g?` Khoảng ${Math.ceil(+g[1])} giờ nữa mới có lượt lại.`:(ph?` Khoảng ${Math.ceil(+ph[1])} phút nữa thử lại.`:'');
    return `Khoá ${prov} đã hết lượt vẽ ảnh miễn phí hôm nay.${khi} Thêm khoá Agnes/Gemini/ChatGPT khác trong Cài đặt, hoặc phim sẽ dùng nền vẽ sẵn.`;
  }
  if(aiLoiAuth(status,m))return `Khoá ${prov} không đúng hoặc chưa có quyền vẽ ảnh. Kiểm tra lại trong Cài đặt.`;
  if(aiLoiVung(m))return 'Máy gọi AI đang ở vùng nhà cung cấp không hỗ trợ (không phải lỗi khoá).';
  if(aiLoiModel(status,m))return `Khoá ${prov} không có model vẽ ảnh dùng được. Thêm khoá Agnes/Gemini/ChatGPT khác trong Cài đặt.`;
  return `AI vẽ ảnh lỗi (${status||'mạng'}). Phim sẽ dùng nền vẽ sẵn.`;
};
async function aiListImageModels(provider,key,env){
  if(provider==='gemini'){
    const r=await aiFetch(env,'https://generativelanguage.googleapis.com/v1beta/models?pageSize=200',{headers:{'x-goog-api-key':key}});
    const d=await r.json().catch(()=>({}));
    if(!r.ok){const e=new Error((d.error&&d.error.message)||('Gemini lỗi '+r.status));e.status=r.status;throw e}
    const ids=(d.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent'))
      .map(m=>String(m.name||'').replace(/^models\//,''))
      .filter(id=>/image/.test(id)&&!/tts|audio|embedding|live|veo/.test(id));
    return aiXepModelGemini(ids); // moi nhat truoc, preview bi tru diem
  }
  const r=await aiFetch(env,provider==='agnes'?'https://apihub.agnes-ai.com/v1/models':'https://api.openai.com/v1/models',{headers:{authorization:'Bearer '+key}});
  const d=await r.json().catch(()=>({}));
  if(!r.ok){const e=new Error((d.error&&d.error.message)||('OpenAI lỗi '+r.status));e.status=r.status;throw e}
  return (d.data||[]).map(x=>x.id).filter(id=>/image/.test(id||''))
    .sort((a,b)=>String(b).localeCompare(String(a)));
}
async function aiImage(provider,key,model,prompt,ref,env){
  if(!key){const e=new Error('Chưa có khoá '+(provider==='gemini'?'Gemini':provider==='agnes'?'Agnes AI':'ChatGPT')+'.');e.status=401;throw e}
  const ten=provider==='gemini'?'Gemini':provider==='openai'?'ChatGPT':provider==='agnes'?'Agnes AI':provider==='cloudflare'?'Cloudflare AI':provider==='pollinations'?'Pollinations':provider;
  if(!['gemini','openai','agnes','cloudflare','pollinations'].includes(provider)){const e=new Error('AI này không vẽ ảnh được (Coarena chỉ viết chữ). Dùng khoá Agnes, Cloudflare, Pollinations, Gemini hoặc ChatGPT.');e.status=400;throw e}
  const b64=buf=>{let s='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
  if(provider==='cloudflare'||provider==='pollinations'){
    try{
      let r;
      if(provider==='cloudflare'){
        const i=key.indexOf(':');if(i<1){const e=new Error('Khoá Cloudflare phải dán dạng account_id:api_token trong Cài đặt.');e.status=401;throw e}
        const m=model&&model.startsWith('@cf/')?model:'@cf/black-forest-labs/flux-1-schnell';
        r=await fetch('https://api.cloudflare.com/client/v4/accounts/'+encodeURIComponent(key.slice(0,i).trim())+'/ai/run/'+m,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+key.slice(i+1).trim()},body:JSON.stringify({prompt,steps:4})});
        if(!r.ok){const d=await r.json().catch(()=>({}));const e=new Error(((d.errors||[])[0]||{}).message||('Cloudflare lỗi '+r.status));e.status=r.status;throw e}
        const ct=r.headers.get('content-type')||'';
        if(ct.includes('json')){const d=await r.json();const img=(d.result||{}).image;if(!img){const e=new Error('Cloudflare không trả ảnh');e.status=502;throw e}return{anh:'data:image/jpeg;base64,'+img,model:m}}
        return{anh:'data:'+(ct||'image/jpeg')+';base64,'+b64(await r.arrayBuffer()),model:m};
      }
      const m=model||'flux';
      r=await fetch('https://gen.pollinations.ai/image/'+encodeURIComponent(prompt)+'?model='+encodeURIComponent(m)+'&width=1024&height=1536&nologo=true',{headers:{authorization:'Bearer '+key}});
      if(!r.ok){const e=new Error('Pollinations lỗi '+r.status);e.status=r.status;throw e}
      return{anh:'data:'+(r.headers.get('content-type')||'image/jpeg')+';base64,'+b64(await r.arrayBuffer()),model:m};
    }catch(e){const x=new Error(aiLoiAnhNgan(e.status,e.message,ten));x.status=e.status||502;throw x}
  }
  let ds=[];
  try{ds=await aiListImageModels(provider,key,env)}catch(e){
    if(aiLoiAuth(e.status,e.message)){const x=new Error(aiLoiAnhNgan(e.status,e.message,ten));x.status=e.status;throw x}
  }
  const mac=provider==='gemini'?['gemini-3.1-flash-image','gemini-3-pro-image','gemini-2.5-flash-image']:provider==='agnes'?['agnes-image-2.5-flash','agnes-image-2.1-flash','agnes-image-2.0-flash']:['gpt-image-1','gpt-image-1-mini'];
  ds=[...new Set([model&&/image/.test(model)&&(!ds.length||ds.includes(model))?model:'',...ds,...(ds.length?[]:mac)].filter(Boolean))].slice(0,8);
  let loiCuoi=null;
  for(const m of ds){
    try{
      if(provider==='gemini'){
        const parts=[{text:prompt}];
        if(ref)parts.push({inline_data:{mime_type:'image/jpeg',data:String(ref).split(',').pop()}});
        const r=await aiFetch(env,`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`,{
          method:'POST',headers:{'content-type':'application/json','x-goog-api-key':key},
          body:JSON.stringify({contents:[{parts}],generationConfig:{responseModalities:['IMAGE']}})});
        const d=await r.json().catch(()=>({}));
        if(!r.ok){const e=new Error((d.error&&d.error.message)||('Gemini lỗi '+r.status));e.status=r.status;throw e}
        const part=(((d.candidates||[])[0]||{}).content||{}).parts?.find(x=>x.inlineData||x.inline_data);
        const data=part&&(part.inlineData||part.inline_data||{}).data;
        if(!data){const e=new Error('model không trả ảnh');e.status=502;throw e}
        return{anh:'data:image/jpeg;base64,'+data,model:m};
      }
      const body=provider==='agnes'?{model:m,prompt,size:'1024x1536'}:{model:m,prompt,size:'1024x1536',quality:'medium'};
      const r=await aiFetch(env,provider==='agnes'?'https://apihub.agnes-ai.com/v1/images/generations':'https://api.openai.com/v1/images/generations',{
        method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+key},
        body:JSON.stringify(body)});
      const d=await r.json().catch(()=>({}));
      if(!r.ok){const e=new Error((d.error&&d.error.message)||('OpenAI lỗi '+r.status));e.status=r.status;throw e}
      const data=d.data&&d.data[0]&&d.data[0].b64_json;
      const uAnh=d.data&&d.data[0]&&d.data[0].url;
      if(!data&&!uAnh){const e=new Error('model không trả ảnh');e.status=502;throw e}
      return{anh:data?'data:image/png;base64,'+data:uAnh,model:m};
    }catch(e){
      loiCuoi=e;
      if(aiLoiAuth(e.status,e.message)||aiLoiVung(e.message))break;
      // het han muc / model khong co / qua tai: sang model anh ke cua cung khoá
      if(e.status===429||aiLoiModel(e.status,e.message)||aiLoiTam(e.status,e.message))continue;
      break;
    }
  }
  const e=new Error(aiLoiAnhNgan(loiCuoi&&loiCuoi.status,loiCuoi&&loiCuoi.message,ten));
  e.status=(loiCuoi&&loiCuoi.status)||502;throw e;
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;
    const nd = await nguoiDung(req, env);
    if (p.startsWith('/catphim-gh/')) {
      // Kho GitHub Releases cho thb Cat Phim (chi worker thb goi, khoa chung)
      if (!env.THB_FILM_KEY || req.headers.get('x-thb-key') !== env.THB_FILM_KEY)
        return json({ ok: false, error: 'khoa sai' }, 403);
      const act = p.slice('/catphim-gh/'.length);
      if (act === 'upload' && req.method === 'POST') {
        const tag = url.searchParams.get('tag') || 'catphim-media';
        const name = url.searchParams.get('name');
        if (!name) return json({ ok: false, error: 'thieu name' }, 400);
        let rel = await ghJson(env, `/releases/tags/${encodeURIComponent(tag)}`);
        if (!rel) {
          const cr = await gh(env, '/releases', { method: 'POST', body: JSON.stringify({
            tag_name: tag, name: 'thb Cat Phim - ' + tag,
            body: 'Kho file cua tab thb Cat Phim (media + video xuat).' }) });
          if (!cr.ok) return json({ ok: false, error: 'tao release loi ' + cr.status }, 502);
          rel = await cr.json();
        }
        const bytes = await req.arrayBuffer();
        const up = await fetch(
          `https://uploads.github.com/repos/${env.REPO}/releases/${rel.id}/assets?name=${encodeURIComponent(name)}`,
          { method: 'POST',
            headers: { authorization: `Bearer ${env.GH_TOKEN}`,
              'content-type': req.headers.get('content-type') || 'application/octet-stream',
              'user-agent': 'hdvetay' },
            body: bytes });
        if (!up.ok) return json({ ok: false, error: 'tai len GitHub loi ' + up.status }, 502);
        const asset = await up.json();
        return json({ ok: true, assetId: asset.id, url: asset.browser_download_url,
          size: asset.size });
      }
      if (act === 'download') {
        const assetId = url.searchParams.get('assetId');
        if (!assetId) return json({ ok: false, error: 'thieu assetId' }, 400);
        const headers = { authorization: `Bearer ${env.GH_TOKEN}`,
          accept: 'application/octet-stream', 'user-agent': 'hdvetay' };
        if (req.headers.get('range')) headers.range = req.headers.get('range');
        const r = await fetch(
          `https://api.github.com/repos/${env.REPO}/releases/assets/${assetId}`,
          { headers, redirect: 'follow' });
        return new Response(r.body, { status: r.status, headers: {
          'content-type': r.headers.get('content-type') || 'application/octet-stream',
          ...(r.headers.get('content-length')
            ? { 'content-length': r.headers.get('content-length') } : {}),
          ...(r.headers.get('content-range')
            ? { 'content-range': r.headers.get('content-range') } : {}),
        } });
      }
      if (act === 'delete' && req.method === 'POST') {
        const assetId = url.searchParams.get('assetId');
        if (!assetId) return json({ ok: false, error: 'thieu assetId' }, 400);
        const r = await gh(env, `/releases/assets/${assetId}`, { method: 'DELETE' });
        return json({ ok: r.ok || r.status === 404, status: r.status });
      }
      return json({ ok: false, error: 'act?' }, 404);
    }
    if (p === '/catphim-render-dispatch' && req.method === 'POST') {
      // thb Cat Phim: xuat FFmpeg tren GitHub Actions (chi worker thb goi, khoa chung)
      if (!env.THB_FILM_KEY || req.headers.get('x-thb-key') !== env.THB_FILM_KEY)
        return json({ ok: false, error: 'khoa sai' }, 403);
      const d = await req.json().catch(() => ({}));
      if (!d.jobId) return json({ ok: false, error: 'thieu jobId' }, 400);
      const r = await gh(env, '/actions/workflows/catphim-render.yml/dispatches',
        { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { job_id: String(d.jobId) } }) });
      return json({ ok: r.ok, status: r.status }, r.ok ? 200 : 502);
    }
    const trangChinh = ['/', '/index.html', '/phim-hay', '/phim-hay/', '/anime', '/anime/', '/phim-3d', '/phim-3d/', '/kich-tinh', '/kich-tinh/', '/lich-su', '/lich-su/', '/lang-que', '/lang-que/', '/ke-chuyen', '/ke-chuyen/', '/ke-chuyen/mot-nguoi', '/ke-chuyen/mot-nguoi/', '/cai-dat', '/cai-dat/', '/ve-tay', '/ve-tay/', '/phim-test', '/phim-test/', '/kho-du-lieu', '/kho-du-lieu/', '/kho-du-lieu-test', '/kho-du-lieu-test/', '/phim-tai-khoan-khac', '/phim-tai-khoan-khac/'].includes(p);
    if (trangChinh && nd && nd.thb) acc(env, { op: 'thay', u: nd.u, trang_thai: nd.trang_thai }).catch(() => {});
    if (trangChinh && !nd) return new Response(TRANG_DANG_NHAP, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    if (p === '/' || p === '/index.html' || p === '/ve-tay' || p === '/ve-tay/') {
      return trang(PAGE, nd);
    }
    if (p === '/phim-hay' || p === '/phim-hay/') {
      return trang(PH_PAGE, nd);
    }
    if (p === '/anime' || p === '/anime/') {
      return trang(AM_PAGE, nd);
    }
    if (p === '/phim-3d' || p === '/phim-3d/') {
      return trang(P3_PAGE, nd);
    }
    if (p === '/kich-tinh' || p === '/kich-tinh/') {
      return trang(KT_PAGE, nd);
    }
    if (p === '/lich-su' || p === '/lich-su/') {
      return trang(KT_PAGE.replace('<style>', '<script>window.TRANG="lichsu"</script><style>'), nd);
    }
    if (p === '/lang-que' || p === '/lang-que/') {
      return trang(KT_PAGE.replace('<style>', '<script>window.TRANG="langque"</script><style>'), nd);
    }
    if (p === '/ke-chuyen/mot-nguoi' || p === '/ke-chuyen/mot-nguoi/') {   // chuyện du học, một người kể: dùng máy của Kịch tính, câu lệnh riêng
      return trang(KT_PAGE.replace('<style>', '<script>window.DH=1</script><style>'), nd);
    }
    if (p === '/cai-dat' || p === '/cai-dat/') {
      return trang(CD_PAGE, nd);
    }
    if (p === '/ke-chuyen' || p === '/ke-chuyen/') {
      return trang(KC_PAGE, nd);
    }
    if (p === '/phim-tai-khoan-khac' || p === '/phim-tai-khoan-khac/') {
      if (!nd || !nd.admin) return new Response('Chỉ admin mới xem được trang này.', { status: 403, headers: { 'content-type': 'text/plain; charset=utf-8' } });
      return trang(PHIM_KHAC_PAGE, nd);
    }
    if (p === '/phim-test' || p === '/phim-test/' || p === '/kho-du-lieu' || p === '/kho-du-lieu/' || p === '/kho-du-lieu-test' || p === '/kho-du-lieu-test/') {
      if (!nd || !nd.admin) return new Response('Chỉ admin mới xem được trang này.', { status: 403, headers: { 'content-type': 'text/plain; charset=utf-8' } });
      return trang(p.startsWith('/kho-du-lieu-test') ? KHO_TEST_PAGE : p.startsWith('/kho') ? KHO_PAGE : TEST_PAGE, nd);
    }
    // ---------- biểu tượng ứng dụng (thêm vào màn hình chính) ----------
    if (p === '/apple-touch-icon.png' || p === '/apple-touch-icon-precomposed.png' || p === '/icon-180.png' || p === '/icon-512.png' || p === '/favicon.ico') {
      const r = await rawFile(env, `engine/assets/app_icon_${p === '/icon-512.png' ? 512 : 180}.png`);
      return new Response(r.body, { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=31536000, immutable' } });
    }
    if (p === '/manifest.webmanifest') {
      return new Response(JSON.stringify({
        name: 'Xưởng video by thb.id.vn', short_name: 'Xưởng video', start_url: './kich-tinh', scope: './', display: 'standalone',
        background_color: '#f7f3e9', theme_color: '#2046aa', lang: 'vi',
        icons: [{ src: 'icon-180.png?v=20261231b', sizes: '180x180', type: 'image/png' }, { src: 'icon-512.png?v=20261231b', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
      }), { headers: { 'content-type': 'application/manifest+json', 'cache-control': 'public, max-age=3600' } });
    }
    if (p === '/api/login' && req.method === 'POST') {
      const { user, pw } = await req.json().catch(() => ({}));
      const u = String(user || '').trim().toLowerCase();
      if (!u || u === CHU || u === 'admin') {
        if (!env.APP_PASSWORD || pw !== env.APP_PASSWORD) return err('Sai mật khẩu', 401);
        const v = await sha256(env.APP_PASSWORD + '|hdvetay');
        return json({ ok: true, user: CHU, admin: true }, 200, { 'set-cookie': `hdvt=${v}; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax` });
      }
      const rec = await acc(env, { op: 'lay', u });
      if (!rec || await pbkdf2(String(pw || ''), rec.salt) !== rec.hash) return err('Sai tên đăng nhập hoặc mật khẩu', 401);
      return json({ ok: true, user: u, trang_thai: rec.trang_thai }, 200, { 'set-cookie': await cookieTaiKhoan(env, u) });
    }
    if (p === '/api/dang-ky' && req.method === 'POST') {
      const { user, pw } = await req.json().catch(() => ({}));
      const u = String(user || '').trim().toLowerCase();
      if (!/^[a-z0-9_.-]{3,30}$/.test(u) || u === CHU || u === 'admin') return err('Tên đăng nhập 3–30 ký tự: chữ thường, số, . _ -');
      if (String(pw || '').length < 6) return err('Mật khẩu ít nhất 6 ký tự.');
      const salt = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
      const r = await acc(env, { op: 'tao', u, salt, hash: await pbkdf2(String(pw), salt) });
      if (r.loi) return err(r.loi);
      return json({ ok: true, user: u, trang_thai: 'cho' }, 200, { 'set-cookie': await cookieTaiKhoan(env, u) });
    }
    if (p === '/api/dang-xuat' && req.method === 'POST')
      return json({ ok: true }, 200, { 'set-cookie': 'hdvt=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax, hdvt2=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax' });
    if (p === '/api/toi') return nd ? json({ user: nd.u, admin: nd.admin, trang_thai: nd.trang_thai }) : err('Cần đăng nhập', 401);
    if (p === '/api/quan-ly/nguoi-dung') {
      if (!nd || !nd.admin) return err('Chỉ chủ app mới vào được.', 403);
      if (req.method === 'GET') { const d = await acc(env, { op: 'ds_day' });
        return json(Array.isArray(d) ? { users: d, mac_dinh: { so_video: 2, so_phut: 10 } } : d); }
      const { u, act, so_video, so_phut } = await req.json().catch(() => ({}));
      if (act === 'duyet') await acc(env, { op: 'quyen', u, trang_thai: 'duyet' });
      else if (act === 'thu') await acc(env, { op: 'quyen', u, trang_thai: 'cho' });
      else if (act === 'xoa') await acc(env, { op: 'xoa', u });
      else if (act === 'gioi_han') await acc(env, { op: 'gioi_han', u, so_video: Math.max(0, +so_video || 0), so_phut: Math.max(0, +so_phut || 0) });
      else if (act === 'mac_dinh') await acc(env, { op: 'gioi_han', u: '__mac_dinh__', so_video: Math.max(0, +so_video || 0), so_phut: Math.max(0, +so_phut || 0) });
      else return err('Việc không đúng.');
      return json({ ok: true });
    }
    // Dang ky phim da dung ngoai giao dien (vd dung thang bang workflow GitHub) vao
    // tai khoan admin: release <loai>-<id> phai co san, info.ok va co file mp4;
    // ghi chu so huu de phim vao dung danh sach cua admin thay vi tab tai khoan khac.
    if (p === '/api/quan-ly/dang-ky-phim' && req.method === 'POST') {
      if (!nd || !nd.admin) return err('Chỉ chủ app mới đăng ký phim được.', 403);
      const d = await req.json().catch(() => ({}));
      const loai = ['am', 'kt', 'kc', 'ph', 'p3', 'job'].includes(d.loai) ? d.loai : '';
      const id = String(d.id || '').replace(/[^a-z0-9_-]/g, '');
      if (!loai || !/^[a-z0-9][a-z0-9_-]*$/.test(id)) return err('Loại phim hoặc mã phim không đúng.');
      const rel = await ghJson(env, `/releases/tags/${loai}-${id}`);
      if (!rel) return err('Không thấy bản dựng ' + loai + '-' + id + ' trên GitHub.', 404);
      let info = {}; try { info = JSON.parse(rel.body || '{}'); } catch (e) { /* body khong phai JSON */ }
      if (!info.ok || !(rel.assets || []).some(a => a.name.endsWith('.mp4')))
        return err('Bản dựng chưa xong hoặc thiếu file mp4, chưa đăng ký được.');
      await acc(env, { op: 'ghi_phim', id, chu: nd.u, loai, phut: Math.round((info.seconds || 0) / 6) / 10 });
      return json({ ok: true, id, loai, title: info.title || '', link: `/${loai === 'job' ? '' : loai + '/'}v/${id}/xem` });
    }
    // Link phim (id ngẫu nhiên là khoá chia sẻ, như link unlisted): mở/tải không cần đăng nhập,
    // để gửi sang máy khác xem được. Trang app và API vẫn cần mật khẩu.
    const linkPhim = (req.method === 'GET' || req.method === 'HEAD') &&
      /^\/(kt|kc|ph|am|p3)\/v\/[a-z0-9][a-z0-9_-]*(\/(tai|bia|bia_ngang|ngang|ngang_tai|xem|ngang_xem))?$/.test(p) ||
      (req.method === 'GET' || req.method === 'HEAD') && /^\/v\/[a-z0-9][a-z0-9_-]*(\/(tai|bia|xem))?$/.test(p);
    if (!linkPhim && !nd) {
      if (p.startsWith('/api/') || p.startsWith('/img/')) return err('Cần đăng nhập', 401);
      return new Response('Không tìm thấy', { status: 404 });
    }
    try {
      const canQuyen = req.method === 'POST' && p.startsWith('/api/'); // chờ duyệt: chỉ xem, không dựng/gọi AI/tải lên/xoá
      if (canQuyen && nd.trang_thai !== 'duyet')
        return err('Tài khoản chưa kích hoạt email hoặc đã bị chủ app thu hồi quyền làm phim.', 403);
      let reqPhut = 0;
      if (req.method === 'POST' && /^\/api\/(kt|kc|ph|am|p3|lq|test)\/tao$|^\/api\/tao$/.test(p)) {
        const b = await req.clone().json().catch(() => ({}));
        const chu = String(b.script || b.kich_ban || b.kb || '').split(/\s+/).filter(Boolean).length;
        reqPhut = Math.max(0.5, Math.round((chu / 230) * 10) / 10);
        if (!nd.admin) {
          const d = await acc(env, { op: 'dung', u: nd.u });
          if (d.videos >= d.so_video || d.phut + reqPhut > d.so_phut)
            return err(`Hôm nay bạn đã dùng ${d.videos}/${d.so_video} video, ${d.phut}/${d.so_phut} phút (giới hạn mỗi ngày). Phim này khoảng ${reqPhut} phút nên vượt giới hạn. Mai giới hạn tự làm mới, hoặc nhắn chủ app để tăng.`, 403);
        }
      }
      // ---------- kết nối Page/kênh + đăng phim ----------
      if (p === '/api/ket-noi' && req.method === 'GET')
        return json({ items: await acc(env, { op: 'kn_ds', u: nd.u }) });
      if (p === '/api/ket-noi' && req.method === 'POST') {
        const b = await req.json().catch(() => ({}));
        if (b.act === 'xoa') { await acc(env, { op: 'kn_xoa', u: nd.u, id: b.id }); return json({ ok: true }); }
        if (b.act === 'mac_dinh') return json(await acc(env, { op: 'kn_mac_dinh', u: nd.u, id: b.id }));
        if (b.act === 'kiem_tra') {
          const kn = await acc(env, { op: 'kn_lay', u: nd.u, id: b.id });
          if (!kn) return err('Không thấy kết nối này.', 404);
          try { const kq = await kiemKetNoi(env, kn);
            await acc(env, { op: 'kn_trang_thai', u: nd.u, id: b.id, trang_thai: 'tot', ten: kq.ten, ma: kq.ma });
            return json({ ok: true, ten: kq.ten, ma: kq.ma, trang_thai: 'tot' });
          } catch (e) { await acc(env, { op: 'kn_trang_thai', u: nd.u, id: b.id, trang_thai: 'loi' });
            return err(e.message); }
        }
        // thêm mới: fb {ma?, ten?, token} | yt {ten?, client_id, client_secret, refresh_token}
        const loai = b.loai === 'yt' ? 'yt' : 'fb';
        const tokenGoc = loai !== 'yt' ? String(b.token || '').trim()
          : JSON.stringify({ client_id: String(b.client_id || '').trim(),
              client_secret: String(b.client_secret || '').trim(), refresh_token: String(b.refresh_token || '').trim() });
        if (loai === 'fb' && !tokenGoc) return err('Dán token Page Facebook vào đã.');
        if (loai === 'yt' && (!b.client_id || !b.client_secret || !b.refresh_token))
          return err('YouTube cần đủ Client ID, Client Secret và Refresh Token.');
        const id = 'kn' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
        const kn = { id, u: nd.u, loai, ma: String(b.ma || '').trim(), ten: String(b.ten || '').trim() || (loai === 'fb' ? 'Page Facebook' : 'Kênh YouTube'),
          token: await maHoa(env, tokenGoc), mac_dinh: !!b.mac_dinh, trang_thai: 'chua_kiem' };
        try { const kq = await kiemKetNoi(env, kn); kn.ma = kq.ma; kn.ten = kq.ten; kn.trang_thai = 'tot'; }
        catch (e) { return err('Chưa kết nối được: ' + e.message); }
        const ds = await acc(env, { op: 'kn_ds', u: nd.u });
        if (!ds.some(x => x.loai === loai && x.mac_dinh)) kn.mac_dinh = true;
        await acc(env, { op: 'kn_them', ...kn });
        return json({ ok: true, id, ten: kn.ten, ma: kn.ma, trang_thai: 'tot' });
      }
      if (p === '/api/dang/goi-y' && req.method === 'POST') {
        const b = await req.json().catch(() => ({}));
        const rel = await ghJson(env, `/releases/tags/${b.loai_phim === 'p3' ? 'kc' : b.loai_phim}-${b.id}`);
        let info = {}; try { info = JSON.parse((rel && rel.body) || '{}'); } catch {}
        return json(goiYTitleCaption(info));
      }
      if (p === '/api/dang' && req.method === 'POST') {
        const b = await req.json().catch(() => ({}));
        const kn = await acc(env, { op: 'kn_lay', u: nd.u, id: b.ket_noi_id });
        if (!kn) return err('Chọn Page/kênh đã kết nối trong Cài đặt trước.', 404);
        const rel = await ghJson(env, `/releases/tags/${b.loai_phim === 'p3' ? 'kc' : b.loai_phim}-${b.id}`);
        if (!rel) return err('Không thấy phim này.', 404);
        let info = {}; try { info = JSON.parse(rel.body || '{}'); } catch {}
        const ngang = b.khung === 'ngang';
        const asset = (rel.assets || []).find(x => x.name.endsWith('.mp4') && x.name.endsWith('_ngang_16x9.mp4') === ngang);
        if (!asset) return err(ngang ? 'Phim này chưa có bản ngang.' : 'Phim này chưa có bản dọc.');
        const goiY = goiYTitleCaption(info);
        const tieuDe = String(b.tieu_de || goiY.tieu_de).trim(), caption = String(b.caption || goiY.caption).trim();
        const henGio = b.hen_gio ? Date.parse(b.hen_gio) : 0;
        if (henGio && henGio < Date.now() + 10 * 60000) return err('Giờ hẹn phải cách hiện tại ít nhất 10 phút.');
        let link;
        if (kn.loai === 'fb') {
          const goc = new URL(req.url).origin;
          const duong = b.loai_phim === 'job' ? `/v/${b.id}/${ngang ? 'ngang_xem' : 'xem'}`
            : `/${b.loai_phim}/v/${b.id}/${ngang ? 'ngang_xem' : 'xem'}`;
          link = await dangFacebook(env, kn, goc + duong, tieuDe, caption, henGio);
        } else {
          const r = await gh(env, `/releases/assets/${asset.id}`, { headers: { accept: 'application/octet-stream' }, redirect: 'manual' });
          const loc = r.headers.get('location');
          const src = loc ? await fetch(loc) : r;
          link = await dangYoutube(env, kn, src, tieuDe, caption, henGio);
        }
        return json({ ok: true, link, hen_gio: henGio || null });
      }
      // ---------- PHIM HAY ----------
      if (p === '/api/ph/catalog') {
        const { base, list, voices } = await phCatalog(env);
        const teller = Math.max(0, list.findIndex(nv => nv.nguoi_ke));
        return json({
          actor: list.map(nv => nv.ten), voices, piper: base.giong.map(g => g.piper), default_cast: list.map(nv => nv.giong),
          added: list.filter(nv => nv.tu_them).map(nv => nv.ten), teller, walker: list.map(nv => !!nv.di_bo),
          pose: PH_POSES, motion: PH_MOTIONS, scene: PH_SCENES, brand: PH_BRAND,
        });
      }
      let ph = p.match(/^\/ph\/nv\/(\d{1,3})\.png$/);
      if (ph) {
        const { list } = await phCatalog(env);
        const nv = list[+ph[1]];
        if (!nv) return new Response('Không có', { status: 404 });
        const r = nv.tu_them ? await rawFile(env, `${PH_USER}/${nv.anh}`) : await phRaw(env, 'assets/' + nv.anh);
        if (!r.ok) return new Response('Không có', { status: 404 });
        return new Response(r.body, { headers: { 'content-type': 'image/png', 'cache-control': 'private, max-age=600' } });
      }
      ph = p.match(/^\/ph\/canh\/(\d{1,2})\.jpg$/);
      if (ph && +ph[1] < PH_SCENES.length) {
        const r = await phRaw(env, `assets/canh/${+ph[1]}.jpg`);
        if (!r.ok) return new Response('Không có', { status: 404 });
        return new Response(r.body, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=604800' } });
      }
      if (p === '/ph/mau.txt') {
        const r = await phRaw(env, 'MAU.txt');
        return new Response(r.ok ? r.body : '', { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'private, max-age=300' } });
      }
      if (p === '/api/ph/tao' && req.method === 'POST') {
        const d = await req.json();
        const script = String(d.script || '');
        if (script.trim().length < 10) return err('Kịch bản quá ngắn.');
        if (script.length > 45000) return err('Kịch bản quá dài.');
        const giong = {};
        for (const [k, v] of Object.entries(d.giong || {}).slice(0, 60)) giong[String(k).slice(0, 30)] = String(v).slice(0, 40);
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const job = JSON.stringify({
          id, script, voice: d.voice === 'piper' ? 'piper' : 'vieneu', khung: ['doc', 'ngang', 'ca_hai'].includes(d.khung) ? d.khung : 'doc',
          hd: d.hd !== false, music: ['tắt', 'ấm áp', 'căng thẳng', 'bí ẩn', 'buồn'].includes(d.music) ? d.music : 'ấm áp',
          intro: !!d.intro, subs: d.subs !== false, kenh: String(d.kenh ?? '').slice(0, 60), giong,
        });
        if (job.length > 60000) return err('Kịch bản quá dài.');
        const r = await gh(env, `/actions/workflows/${PH_WF}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { job_id: id, job: (job), ph_ref: env.PH_REF || 'main' } }) });
        if (!r.ok) return err('GitHub không nhận lệnh dựng (' + r.status + '): ' + (await r.text()).slice(0, 200), 502);
        await acc(env, { op: 'ghi_phim', id, chu: nd.u, loai: p, phut: reqPhut }); return json({ ok: true, id });
      }
      ph = p.match(/^\/api\/ph\/trangthai\/([a-z0-9][a-z0-9_-]*)$/);
      if (ph) return json(await status(env, ph[1], 'ph', PH_WF));
      ph = p.match(/^\/ph\/v\/([a-z0-9][a-z0-9_-]*)(?:\/(tai|ngang|ngang_tai|xem|ngang_xem))?$/);
      if (ph) return videoProxy(req, env, ph[1], ph[2] === 'tai' ? '1' : ph[2] || '', 'ph');
      if (p === '/api/ph/ds') return json(await dsPhim(env, new URL(req.url), 'ph-', i => ({ ngang: !!i.file_ngang, khung: i.khung }), nd));
      if (p === '/api/ph/xoa' && req.method === 'POST') {
        const id = String((await req.json()).id || '').replace(/[^a-z0-9_-]/g, '');
        if (!nd.admin && (await acc(env, { op: 'chu_phim' }))[id] !== nd.u) return err('Phim này không phải của bạn.', 403);
        const rel = id && await ghJson(env, `/releases/tags/ph-${id}`);
        if (rel) {
          await gh(env, `/releases/${rel.id}`, { method: 'DELETE' });
          await gh(env, `/git/refs/tags/ph-${id}`, { method: 'DELETE' });
        }
        return json({ ok: true });
      }
      if (p === '/api/ph/them-nv' && req.method === 'POST') {
        const d = await req.json();
        const ten = String(d.ten || '').split(/\s+/).join(' ').trim();
        if (!/^[\p{L}\p{N} ]{1,20}$/u.test(ten)) return err('Tên nhân vật 1–20 chữ, không dùng ký hiệu.');
        const { base, user, voices } = await phCatalog(env);
        const taken = base.nhan_vat.flatMap(nv => [nv.ten, ...(nv.goi_khac || [])]).map(n => n.toLowerCase());
        if (taken.includes(ten.toLowerCase())) return err('Tên này trùng nhân vật có sẵn.');
        if (!voices.includes(d.giong)) return err('Chọn giọng cho nhân vật.');
        const pts = (v, n) => Array.isArray(v) && v.length === n && v.every(q => Array.isArray(q) && q.length === 2 && q.every(x => typeof x === 'number' && x >= 0 && x <= 1))
          ? v.map(q => [Math.round(q[0] * 418), Math.round(q[1] * 418)]) : null;
        const mieng = pts(d.mieng, 9), mat = pts(d.mat, 2);
        if (!mieng || !mat) return err('Chưa bấm đủ điểm miệng và mắt.');
        const b64 = String(d.anh || '').split(',').pop();
        if (!/^[A-Za-z0-9+/=]+$/.test(b64) || b64.length < 1000 || b64.length > 9_000_000) return err('Ảnh không hợp lệ hoặc quá lớn.');
        const head = atob(b64.slice(0, 16));
        if (!head.startsWith('\x89PNG')) return err('Ảnh phải gửi dạng PNG.');
        const file = phSlug(ten) + '.png';
        const old = await ghJson(env, `/contents/${PH_USER}/${file}`);
        const up = await gh(env, `/contents/${PH_USER}/${file}`, { method: 'PUT', body: JSON.stringify({ message: 'Phim Hay: ảnh nhân vật ' + ten, content: b64, sha: old && old.sha }) });
        if (!up.ok) return err('Không lưu được ảnh: ' + up.status, 500);
        const gap = Math.abs(mat[1][0] - mat[0][0]);
        const entry = { ten, anh: file, giong: d.giong, mieng, mat: { 0: { diem: mat, co: [Math.max(6, Math.round(gap * 0.22)), Math.max(4, Math.round(gap * 0.14))] } } };
        const fresh = await phUserList(env);
        await phSaveUser(env, [...fresh.list.filter(nv => nv.ten !== ten), entry], fresh.sha, 'Phim Hay: thêm nhân vật ' + ten);
        return json({ ok: true });
      }
      if (p === '/api/ph/xoa-nv' && req.method === 'POST') {
        const ten = String((await req.json()).ten || '');
        const { list, sha } = await phUserList(env);
        const keep = list.filter(nv => nv.ten !== ten);
        if (keep.length === list.length) return err('Chỉ xóa được nhân vật anh tự thêm.');
        await phSaveUser(env, keep, sha, 'Phim Hay: xóa nhân vật ' + ten);
        return json({ ok: true });
      }
      // ---------- PHIM ANIME (vẽ bằng code) ----------
      let am = p.match(/^\/am\/(?:([a-z0-9_]+)\.js|mau\/([a-z_]+)\.txt)$/);
      if (am) {
        const r = await cachedRaw(env, am[1] ? `anime/${am[1]}.js` : `anime/mau/${am[2]}.txt`,
          (am[1] ? 'text/javascript' : 'text/plain') + '; charset=utf-8', url.searchParams.get('v'));
        if (!r) return new Response('Không có', { status: 404 });
        return r;
      }
      if (p === '/api/am/tao' && req.method === 'POST') {
        const d = await req.json(), script = String(d.script || '');
        if (script.trim().length < 20) return err('Kịch bản quá ngắn.');
        if (script.length > 40000 || script.split(/^VẼ (?:ĐỒ|CẢNH)/m)[0].length > 16000) return err('Kịch bản quá dài. Kiểu này dựng tối đa khoảng 8 phút, hãy chia thành nhiều phần.');
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const job = JSON.stringify({ id, script, che: ['ke', 'duhoc', 'cotich'].includes(d.che) ? d.che : 'ke', nhac: String(d.nhac || '').replace(/[^a-z0-9_]/g, '').slice(0, 50), nhac_vol: 50, khung: ['doc','ngang','ca'].includes(d.khung) ? d.khung : 'ca', giong_ke: String(d.giong_ke || '').slice(0, 30) });
        const r = await gh(env, `/actions/workflows/${AM_WF}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { job_id: id, job: (job) } }) });
        if (!r.ok) return err('GitHub không nhận lệnh dựng (' + r.status + '): ' + (await r.text()).slice(0, 200), 502);
        await acc(env, { op: 'ghi_phim', id, chu: nd.u, loai: p, phut: reqPhut }); return json({ ok: true, id });
      }
      // Vẽ thử cảnh: gửi kịch bản cho máy dựng GitHub như dựng phim (không đọc
      // giọng, không tính hạn mức phim/ngày), trình duyệt chỉ nhận ảnh xem trước.
      if (p === '/api/am/xemthu' && req.method === 'POST') {
        const d = await req.json(), script = String(d.script || '');
        if (script.trim().length < 20) return err('Kịch bản quá ngắn.');
        if (script.length > 40000) return err('Kịch bản quá dài.');
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const job = JSON.stringify({ xem_truoc: true, id, script, che: ['ke', 'duhoc', 'cotich'].includes(d.che) ? d.che : 'ke', khung: d.khung === 'ngang' ? 'ngang' : 'doc', giong_ke: String(d.giong_ke || '').slice(0, 30) });
        const r = await gh(env, `/actions/workflows/${AM_WF}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { job_id: id, job } }) });
        if (!r.ok) return err('GitHub không nhận lệnh vẽ thử (' + r.status + '): ' + (await r.text()).slice(0, 200), 502);
        return json({ ok: true, id });
      }
      am = p.match(/^\/api\/am\/xt-trangthai\/([a-z0-9][a-z0-9_-]*)$/);
      if (am) return json(await status(env, am[1], 'am', AM_WF));
      if (p === '/api/am/xt-huy' && req.method === 'POST') {
        const id = String((await req.json()).id || '').replace(/[^a-z0-9_-]/g, '');
        const runs = await ghJson(env, `/actions/workflows/${AM_WF}/runs?per_page=20`);
        const run = (runs && runs.workflow_runs || []).find(r => (r.display_title || '') === `am ${id}`);
        if (run && run.status !== 'completed') await gh(env, `/actions/runs/${run.id}/cancel`, { method: 'POST' });
        return json({ ok: true });
      }
      am = p.match(/^\/am\/xt\/([a-z0-9][a-z0-9_-]*)\/(bia_canh_\d{3}\.jpg)$/);
      if (am) {
        const rel = await ghJson(env, `/releases/tags/am-${am[1]}`);
        const asset = rel && (rel.assets || []).find(a => a.name === am[2]);
        if (!asset) return new Response('Chưa có ảnh', { status: 404 });
        const r = await gh(env, `/releases/assets/${asset.id}`, { headers: { accept: 'application/octet-stream' }, redirect: 'manual' });
        const loc = r.headers.get('location');
        const src = loc ? await fetch(loc) : r;
        return new Response(src.body, { status: 200, headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=86400' } });
      }
      // máy tự vẽ thứ còn thiếu: AI chỉ trả về danh sách khối hình (dữ liệu), trang web kiểm tra rồi mới dùng
      if (p === '/api/am/ve' && req.method === 'POST') {
        const lenh = String((await req.json()).lenh || '');
        if (lenh.length < 200 || lenh.length > 9000) return err('Câu lệnh vẽ không hợp lệ.');
        if (!env.AI) return err('Chưa bật máy tự vẽ.', 503);
        let loi = '';
        for (const [m, o] of [['@cf/openai/gpt-oss-120b', { input: lenh, reasoning: { effort: 'medium' } }], ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: [{ role: 'user', content: lenh }], max_tokens: 3000 }]]) {
          try {
            const r = await env.AI.run(m, o);
            const t = typeof r === 'string' ? r : typeof r.response === 'string' ? r.response : r.output_text || r.choices?.[0]?.message?.content || (r.output || []).filter(x => x.type === 'message' || !x.type).flatMap(x => x.content || []).map(x => x.text || '').join('\n');
            if (/VẼ\s+(ĐỒ|CẢNH)/i.test(String(t || '').normalize('NFC'))) return json({ ok: true, ve: t });
            loi = 'AI trả lời sai dạng';
          } catch (e) { loi = String(e && e.message || e).slice(0, 160); }
        }
        return err('Máy tự vẽ đang bận hoặc hết lượt miễn phí hôm nay (' + loi + ').', 503);
      }
      am = p.match(/^\/api\/am\/trangthai\/([a-z0-9][a-z0-9_-]*)$/);
      if (am) return json(await status(env, am[1], 'am', AM_WF));
      am = p.match(/^\/am\/v\/([a-z0-9][a-z0-9_-]*)(?:\/(tai|bia|xem|ngang_tai|ngang_xem|bia_ngang))?$/);
      if (am) return videoProxy(req, env, am[1], am[2] === 'tai' ? '1' : am[2] || '', 'am');
      if (p === '/api/am/ds') return json(await dsPhim(env, new URL(req.url), 'am-', i => ({ che: i.che, file_ngang: i.file_ngang || '', khung: i.khung || 'doc', co_doc: i.co_doc !== false, bai: i.bai || '', doc_chua_ro: i.doc_chua_ro || [], cau_mat_tieng: i.cau_mat_tieng || [], chua_kiem_giong: !!i.chua_kiem_giong }), nd));
      if (p === '/api/am/xoa' && req.method === 'POST') {
        const id = String((await req.json()).id || '').replace(/[^a-z0-9_-]/g, '');
        if (!nd.admin && (await acc(env, { op: 'chu_phim' }))[id] !== nd.u) return err('Phim này không phải của bạn.', 403);
        const rel = id && await ghJson(env, `/releases/tags/am-${id}`);
        if (rel) {
          await gh(env, `/releases/${rel.id}`, { method: 'DELETE' });
          await gh(env, `/git/refs/tags/am-${id}`, { method: 'DELETE' });
        }
        return json({ ok: true });
      }
      // ---------- PHIM 3D (phố Việt dựng bằng code, xem trước WebGL, dựng trên GitHub) ----------
      let p3 = p.match(/^\/p3\/(may|phim|duoi|kichban|three\.module|three\.core|gltf|gltf-skeleton|gltf-buffer)\.js$/) ||
               p.match(/^\/p3\/assets\/([a-z0-9_-]+(?:\/[a-z0-9_-]+)*\.(?:glb|png))$/i);
      if (p3) {
        const tep = p3[1] ? `phim3d/${p3[1]}.js` : `phim3d/assets/${p3[2]}`;
        const ct = p.endsWith('.js') ? 'text/javascript; charset=utf-8'
                 : p.endsWith('.glb') ? 'model/gltf-binary' : 'image/png';
        const r = await cachedRaw(env, tep, ct, url.searchParams.get('v'));
        if (!r) return new Response('Không có', { status: 404 });
        return r;
      }
      if (p === '/api/p3/tao' && req.method === 'POST') {
        const d = await req.json();
        const cheDo = ['khoe','xe','duoi'].includes(d.che_do) ? d.che_do : 'phim';
        const script = String(d.script || '').slice(0, 16000);
        const cau = script.split('\n').map(x => x.trim()).filter(Boolean);
        if (cheDo !== 'khoe' && !cau.length) return err('Viết kịch bản trước đã.');
        if (cau.length > 160) return err('Kịch bản dài quá, hãy chia thành nhiều phim.');
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const ky = {};
        for (const k of ['noise','normal','roughness','ao','hdri','shadow','reflection','sss','particles','volumetric','blur','grading'])
          ky[k] = !d.ky_thuat || d.ky_thuat[k] !== false;
        const duoiRaw = (cheDo === 'duoi' && d.duoi && typeof d.duoi === 'object') ? d.duoi : {};
        const duoi = cheDo === 'duoi' ? {
          map: ['pho','cau','samac','tuyet'].includes(duoiRaw.map) ? duoiRaw.map : 'pho',
          xe: ['buyt','tai','canhsat','cuuho','dua'].includes(duoiRaw.xe) ? duoiRaw.xe : 'buyt',
          quai: ['bachtuoc','xanh','robot','khunglong','kaiju','ranbien','xuctu'].includes(duoiRaw.quai) ? duoiRaw.quai : 'bachtuoc',
          kieu: ['ruot','hanh_trinh','chien_dau','hai'].includes(duoiRaw.kieu) ? duoiRaw.kieu : 'ruot',
          do_dai: [30,60,90].includes(+duoiRaw.do_dai) ? +duoiRaw.do_dai : 60,
          y_tuong: String(duoiRaw.y_tuong || '').slice(0, 300),
          canh: (Array.isArray(duoiRaw.canh) ? duoiRaw.canh.slice(0, 15) : []).map(c => ({
            chu: String((c && c.chu) || '').slice(0, 160),
            map: ['pho','cau','samac','tuyet'].includes(c && c.map) ? c.map : 'pho',
            goc: ['sau','truoc','ngang','cao','thap'].includes(c && c.goc) ? c.goc : 'sau',
            hanh_dong: ['duoi_sat','dam','laze','phun','nhay','thoat','vung','gam','cuon_nem','dap_vo','leo_nha','phun_muc','nho_den','nem_xe','truot_nga','ten_lua','giat_dien','quet_mat','can_tha','quat_duoi','lao_vo'].includes(c && c.hanh_dong) ? c.hanh_dong : 'duoi_sat',
          })).filter(c => c.chu),
        } : null;
        const job = JSON.stringify({ id, loai: 'phim3d', chu: nd.u, tieu_de: String(d.tieu_de || 'Phố Việt 3D').slice(0, 80),
          script, giong: String(d.giong || 'Ngọc Huyền').slice(0, 40),
          nhac: String(d.nhac || 'tram_lang').replace(/[^a-z0-9_]/g, '').slice(0, 30),
          khung: ['doc','ngang','ca'].includes(d.khung) ? d.khung : 'ca',
          canh: d.canh === 'ngay' ? 'ngay' : 'dem',
          toc_do: Math.min(2, Math.max(0.4, +d.toc_do || 1)),
          goc_may: ['tu_dong','sau','truoc','ngang','cao','thap'].includes(d.goc_may) ? d.goc_may : 'tu_dong',
          drift: d.drift === true, hud: d.hud === true, che_do: cheDo, ky_thuat: ky, duoi,
          canh_mac_dinh: String(d.canh_mac_dinh || 'làng quê, sân nhà, buổi sáng').slice(0, 120),
          khoa: (d.khoa && typeof d.khoa === 'object' && !Array.isArray(d.khoa))
            ? Object.fromEntries(Object.entries(d.khoa).slice(0, 24).map(([ten, k]) =>
              [String(ten).slice(0, 40), { vaiTro: String((k && k.vaiTro) || '').slice(0, 80),
                doCu: String((k && k.doCu) || '').slice(0, 60),
                loai: k && k.loai === 'thuong' ? 'thuong' : 'tap',
                giong: String((k && k.giong) || '').slice(0, 40) }])) : null });
        const r = await gh(env, `/actions/workflows/${P3_WF}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { job_id: id, job: (job) } }) });
        if (!r.ok) return err('GitHub không nhận lệnh dựng (' + r.status + '): ' + (await r.text()).slice(0, 200), 502);
        await acc(env, { op: 'ghi_phim', id, chu: nd.u, loai: 'p3', phut: Math.max(reqPhut, cheDo === 'khoe' ? 0.5 : 0) });
        return json({ ok: true, id });
      }
      p3 = p.match(/^\/api\/p3\/trangthai\/([a-z0-9][a-z0-9_-]*)$/);
      if (p3) return json(await status(env, p3[1], 'kc', P3_WF));
      p3 = p.match(/^\/p3\/v\/([a-z0-9][a-z0-9_-]*)(?:\/(tai|bia|xem|ngang_tai|ngang_xem|bia_ngang))?$/);
      if (p3) return videoProxy(req, env, p3[1], p3[2] === 'tai' ? '1' : p3[2] || '', 'kc');
      if (p === '/api/p3/ds') return json(await dsPhim(env, new URL(req.url), 'kc-',
        i => i.loai === 'phim3d' ? ({ file_ngang: i.file_ngang || '', khung: i.khung || 'doc', co_doc: i.co_doc !== false, script: i.script || '' }) : null, nd));
      if (p === '/api/p3/xoa' && req.method === 'POST') {
        const id = String((await req.json()).id || '').replace(/[^a-z0-9_-]/g, '');
        if (!nd.admin && (await acc(env, { op: 'chu_phim' }))[id] !== nd.u) return err('Phim này không phải của bạn.', 403);
        const rel = id && await ghJson(env, `/releases/tags/kc-${id}`);
        if (rel) {
          await gh(env, `/releases/${rel.id}`, { method: 'DELETE' });
          await gh(env, `/git/refs/tags/kc-${id}`, { method: 'DELETE' });
        }
        return json({ ok: true });
      }
      // ---------- PHIM TEST: form nhập kịch bản, chọn thể loại/skill test, tạo thử ----------
      // Không phải nơi lưu phim: dựng xong trả link xem/tải ngay trong form.
      if (p === '/api/test/tao' && req.method === 'POST') {
        if (!nd.admin) return err('Phim test chỉ admin dùng.', 403);
        const d = await req.json(), script = String(d.script || '');
        if (script.trim().length < 20) return err('Kịch bản quá ngắn.');
        if (script.length > 24000) return err('Kịch bản test dài quá, hãy rút ngắn hoặc chia tập.');
        // 8 the loai theo tiembang.click/skill: skill goc da xin de lay, chua co repo
        // cong khai nen ban test mo phong phong cach bang may san co gan nhat.
        const MAY_TEST = { sketch: 'sketch', dong_vat: 'sketch', hai_rick: 'sketch',
          anime: 'anime', combat_anime: 'anime', ke_sach: 'anime', xuong_anime2d: 'anime',
          kich_tinh: 'kich_tinh', ma_dem_mua: 'kich_tinh',
          nv3d_nen2d: 'phim3d', roblox_dark: 'phim3d' };
        const theLoai = MAY_TEST[d.the_loai] ? d.the_loai : 'sketch';
        const may = MAY_TEST[theLoai];
        const id = 'test' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const khung = ['doc', 'ngang', 'ca'].includes(d.khung) ? d.khung : 'ca';
        const nhac = String(d.nhac || 'nhe_nhang').replace(/[^a-z0-9_]/g, '').slice(0, 30);
        const doDai = [0, 30, 60, 120, 300].includes(+d.do_dai) ? +d.do_dai : 0;
        let wf, job, loaiLuu;
        if (may === 'sketch') {
          wf = KC_WF; loaiLuu = 'kc';
          job = JSON.stringify({ id, loai: 'sketch_test', chu: nd.u, script, khung, nhac, do_dai: doDai, the_loai_test: theLoai });
        } else if (may === 'anime') {
          wf = AM_WF; loaiLuu = 'am';
          job = JSON.stringify({ id, script, che: 'ke', khung, nhac, nhac_vol: 50, do_dai: doDai, the_loai_test: theLoai });
        } else if (may === 'phim3d') {
          wf = P3_WF; loaiLuu = 'kc';
          job = JSON.stringify({ id, loai: 'phim3d', chu: nd.u, script, khung, nhac, che_do: 'phim',
            canh: theLoai === 'roblox_dark' ? 'dem' : 'ngay', giong: 'Ngọc Huyền',
            canh_mac_dinh: theLoai === 'roblox_dark' ? 'lâu đài tối, đêm sương mù' : 'sân nhà quê, buổi sáng',
            the_loai_test: theLoai });
        } else {
          wf = KT_WF; loaiLuu = 'kt';
          job = JSON.stringify({ id, script, khung, nhac, nhac_vol: 50, do_dai: doDai, the_loai_test: theLoai });
        }
        const r = await gh(env, `/actions/workflows/${wf}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { job_id: id, job } }) });
        if (!r.ok) return err('GitHub không nhận lệnh dựng test (' + r.status + '): ' + (await r.text()).slice(0, 200), 502);
        await acc(env, { op: 'ghi_phim', id, chu: nd.u, loai: loaiLuu, phut: reqPhut });
        return json({ ok: true, id, the_loai: theLoai,
          xem: `/${loaiLuu}/v/${id}/xem`, ngang_xem: `/${loaiLuu}/v/${id}/ngang_xem` });
      }
      {
        const tt = p.match(/^\/api\/test\/trangthai\/(sketch|kich_tinh|anime|nv3d_nen2d|combat_anime|roblox_dark|ke_sach|dong_vat|hai_rick|ma_dem_mua|xuong_anime2d)\/([a-z0-9][a-z0-9_-]*)$/);
        if (tt) {
          const bang = { sketch: ['kc', KC_WF], dong_vat: ['kc', KC_WF], hai_rick: ['kc', KC_WF],
            nv3d_nen2d: ['kc', P3_WF], roblox_dark: ['kc', P3_WF],
            kich_tinh: ['kt', KT_WF], ma_dem_mua: ['kt', KT_WF],
            anime: ['am', AM_WF], combat_anime: ['am', AM_WF], ke_sach: ['am', AM_WF], xuong_anime2d: ['am', AM_WF] }[tt[1]];
          return json(await status(env, tt[2], bang[0], bang[1]));
        }
      }
      // ---------- PHIM KỊCH TÍNH ----------
      let kt = p.match(/^\/kt\/(nhan_vat|kho|do_vat|may|tieng_data)\.js$/);
      if (kt) {
        const a = await assetFile(env, `kt/${kt[1]}.js`, 'text/javascript; charset=utf-8', 60);
        if (a) return a;
      }
      if (kt || p === '/kt/mau.txt' || p === '/kt/mau_ke.txt' || p === '/kt/mau_du_hoc.txt') {
        const r = await rawFile(env, kt ? `web/src/kt/${kt[1]}.js` : p === '/kt/mau_du_hoc.txt' ? 'tong_tai/phim/du_hoc_mot_nguoi_ke.txt' : p === '/kt/mau_ke.txt' ? 'tong_tai/phim/hon_le_mot_nguoi_ke.txt' : 'tong_tai/phim/trong_sinh_thu.txt');
        if (!r.ok) return new Response('Không có', { status: 404 });
        return new Response(r.body, { headers: { 'content-type': (kt ? 'text/javascript' : 'text/plain') + '; charset=utf-8', 'cache-control': 'private, max-age=60, stale-while-revalidate=300' } });
      }
      kt = p.match(/^\/kt\/nen-nho\/(cu\/)?([a-z0-9_]+\.jpg)$/);
      if (kt) {
        const a = await assetFile(env, `kt/nen-nho/${kt[1] || ''}${kt[2]}`, 'image/jpeg', 604800);
        if (a) return a;
        return new Response('Không có', { status: 404 });
      }
      kt = p.match(/^\/kt\/nen\/(cu\/)?([a-z0-9_]+\.jpg)$/);
      if (kt) {
        const r = await rawFile(env, `${kt[1] ? 'ke_chuyen' : 'tong_tai'}/nen/${kt[2]}`);
        if (!r.ok) return new Response('Không có', { status: 404 });
        return new Response(r.body, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=604800' } });
      }
      if (p === '/api/kt/tao' && req.method === 'POST') {
        const d = await req.json(), script = String(d.script || '');
        if (script.trim().length < 20) return err('Kịch bản quá ngắn.');
        if (script.length > 45000) return err('Kịch bản quá dài (tối đa khoảng 20 phút). Hãy chia thành nhiều tập.');
        const id = (d.che === 'duhoc' ? 'dh' : '') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const camVe = /\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|eval|Function|import|require|process|document|window|globalThis|self|location|cookie|localStorage|sessionStorage|indexedDB|navigator|history|alert|Worker|Blob|URL|Image|Audio|Reflect|Proxy|setTimeout|setInterval|requestAnimationFrame|postMessage|constructor|__proto__|prototype)\b|\\[xu]/;
        const sachVe = (o, n, dai) => (o && typeof o === 'object') ? Object.fromEntries(Object.entries(o).slice(0, n).filter(([, v]) => !camVe.test(String(v))).map(([k, v]) => [String(k).slice(0, 60), String(v).slice(0, dai)])) : {};
        const dv = sachVe(d.do_vat, 50, 8000), ct = sachVe(d.canh_them, 30, 16000);
        const job = JSON.stringify({ id, script, do_vat: dv, canh_them: ct, khung: ['doc', 'ngang'].includes(d.khung) ? d.khung : 'ca', nhac: String(d.nhac || 'tram_lang').replace(/[^a-z0-9_]/g, '').slice(0, 50), nhac_vol: 50 });
        const r = await gh(env, `/actions/workflows/${KT_WF}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { job_id: id, job: (job) } }) });
        if (!r.ok) return err('GitHub không nhận lệnh dựng (' + r.status + '): ' + (await r.text()).slice(0, 200), 502);
        await acc(env, { op: 'ghi_phim', id, chu: nd.u, loai: p, phut: reqPhut }); return json({ ok: true, id });
      }
      kt = p.match(/^\/api\/kt\/trangthai\/([a-z0-9][a-z0-9_-]*)$/);
      if (kt) return json(await status(env, kt[1], 'kt', KT_WF));
      kt = p.match(/^\/kt\/v\/([a-z0-9][a-z0-9_-]*)(?:\/(tai|bia|bia_ngang|ngang|ngang_tai|xem|ngang_xem))?$/);
      if (kt) return videoProxy(req, env, kt[1], kt[2] === 'tai' ? '1' : kt[2] || '', 'kt');
      if (p === '/api/kt/ds') return json(await dsPhim(env, new URL(req.url), 'kt-', i => ({ file_ngang: i.file_ngang, co_doc: i.co_doc, bai: i.bai || '', doc_chua_ro: i.doc_chua_ro || [], cau_mat_tieng: i.cau_mat_tieng || [], chua_kiem_giong: !!i.chua_kiem_giong }), nd));
      if (p === '/api/kt/xoa' && req.method === 'POST') {
        const id = String((await req.json()).id || '').replace(/[^a-z0-9_-]/g, '');
        if (!nd.admin && (await acc(env, { op: 'chu_phim' }))[id] !== nd.u) return err('Phim này không phải của bạn.', 403);
        const rel = id && await ghJson(env, `/releases/tags/kt-${id}`);
        if (rel) {
          await gh(env, `/releases/${rel.id}`, { method: 'DELETE' });
          await gh(env, `/git/refs/tags/kt-${id}`, { method: 'DELETE' });
        }
        return json({ ok: true });
      }
      // ---------- KỂ CHUYỆN (phim người que) ----------
      if (p === '/kc/may_dien.js' || p === '/kc/mau.txt' || p === '/kc/mau_yt.txt' || p === '/kc/mau_chuyen.txt' || p === '/kc/mau_phim.txt' || p === '/kc/mau_phim_han.txt' || p === '/kc/cau_lenh_nen.txt' || p === '/kc/tay.ttf' || p === '/kc/chu.ttf' || /^\/kc\/than-(500|700|800)\.otf$/.test(p)) {
        const [f, ct, age] = { '/kc/may_dien.js': ['ke_chuyen/may_dien.js', 'text/javascript; charset=utf-8', 300], '/kc/mau.txt': ['ke_chuyen/MAU_HU_RUOC.txt', 'text/plain; charset=utf-8', 300], '/kc/mau_yt.txt': ['ke_chuyen/LANG_TAP_1.txt', 'text/plain; charset=utf-8', 300], '/kc/mau_chuyen.txt': ['ke_chuyen/PHO_TAP_1.txt', 'text/plain; charset=utf-8', 300], '/kc/mau_phim_han.txt': ['ke_chuyen/MAU_PHIM_HAN.txt', 'text/plain; charset=utf-8', 300], '/kc/mau_phim.txt': ['ke_chuyen/MAU_PHIM.txt', 'text/plain; charset=utf-8', 300], '/kc/cau_lenh_nen.txt': ['ke_chuyen/CAU_LENH_NEN.txt', 'text/plain; charset=utf-8', 300], '/kc/tay.ttf': ['engine/assets/PatrickHand-Regular.ttf', 'font/ttf', 604800], '/kc/chu.ttf': ['engine/assets/fonts/Montserrat.ttf', 'font/ttf', 604800] }[p] || ['ke_chuyen/chu/' + p.slice(4), 'font/otf', 604800];
        const r = await rawFile(env, f);
        if (!r.ok) return new Response('Không có', { status: 404 });
        return new Response(r.body, { headers: { 'content-type': ct, 'cache-control': 'private, max-age=' + age } });
      }
      // kho nền của kiểu phim: xem đã có hình nào, tải hình lên, thêm nơi mới, xóa
      if (p === '/api/kc/nen' && req.method === 'GET') {
        const ds = await ghJson(env, '/contents/ke_chuyen/nen') || [];
        const r = await rawFile(env, 'ke_chuyen/nen/_them.json');
        return json({ co: ds.filter(f => /\.jpg$/.test(f.name)).map(f => f.name.slice(0, -4)), them: r.ok ? await r.json().catch(() => []) : [] });
      }
      if (p === '/api/kc/nen' && req.method === 'POST') {
        const b = await req.json();
        const id = String(b.id || '');
        if (!/^[a-z0-9_]{2,40}$/.test(id)) return err('Mã nơi không đúng.');
        const b64 = String(b.b64 || '').replace(/^data:image\/jpeg;base64,/, '');
        if (b64.length < 2000 || b64.length > 9e6 || !/^\/9j\//.test(b64)) return err('Ảnh không đúng dạng JPG hoặc quá nặng.');
        if (b.moi) { // nơi anh tự đặt tên
          const ten = String(b.moi.ten || '').trim().slice(0, 40), tu = String(b.moi.k || '').trim().slice(0, 200), amb = String(b.moi.amb || 'phong').replace(/[^a-z]/g, '');
          if (ten.length < 3) return err('Tên nơi quá ngắn.');
          const cu = await ghJson(env, '/contents/ke_chuyen/nen/_them.json');
          const ds = cu ? JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(cu.content.replace(/\n/g, '')), c => c.charCodeAt(0)))) : [];
          const r = await gh(env, '/contents/ke_chuyen/nen/_them.json', { method: 'PUT', body: JSON.stringify({ message: `Nền: thêm nơi ${ten}`, content: b64utf8(JSON.stringify([...ds.filter(x => x.id !== id), { id, ten, k: tu, amb }], null, 1)), sha: cu && cu.sha || undefined }) });
          if (!r.ok) return err('Không lưu được tên nơi: ' + r.status, 502);
        }
        const old = await ghJson(env, `/contents/ke_chuyen/nen/${id}.jpg`);
        const r = await gh(env, `/contents/ke_chuyen/nen/${id}.jpg`, { method: 'PUT', body: JSON.stringify({ message: `Nền: ${old ? 'thay' : 'thêm'} ${id}`, content: b64, sha: old && old.sha || undefined }) });
        if (!r.ok) return err('Không lưu được ảnh: ' + r.status, 502);
        return json({ ok: true });
      }
      let k = p.match(/^\/kc\/nen\/([a-z0-9_]+\.jpg)$/);
      if (k) {
        const r = await rawFile(env, `ke_chuyen/nen/${k[1]}`);
        if (!r.ok) return new Response('Không có', { status: 404 });
        return new Response(r.body, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=600' } });
      }
      if (p === '/api/kc/tao' && req.method === 'POST') {
        const { script, nhac, nhac_vol, kenh, ghichu, bia, che, khung } = await req.json();
        if (!script || script.trim().length < 20) return err('Kịch bản quá ngắn.');
        if (script.length > 45000) return err('Kịch bản quá dài (tối đa khoảng 20 phút).');
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const job = JSON.stringify({ id, script, nhac: String(nhac || '').replace(/[^a-z0-9_]/g, '').slice(0, 50), nhac_vol: Math.max(0, Math.min(100, Number(nhac_vol ?? 50) || 0)),
          kenh: String(kenh ?? '').slice(0, 60), ghichu: String(ghichu ?? '').slice(0, 80), che: ['yt','doi','sankhau','phim'].includes(che) ? che : 'duhoc', khung: ['doc', 'ngang', 'ca_hai'].includes(khung) ? khung : 'ca_hai',
          bia: bia ? { k: Number(bia.k) || 0, d1: String(bia.d1 ?? '').slice(0, 60), d2: String(bia.d2 ?? '').slice(0, 60) } : undefined });
        const r = await gh(env, `/actions/workflows/${KC_WF}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { job_id: id, job: (job) } }) });
        if (!r.ok) return err('GitHub không nhận lệnh dựng (' + r.status + '): ' + (await r.text()).slice(0, 200), 502);
        await acc(env, { op: 'ghi_phim', id, chu: nd.u, loai: p, phut: reqPhut }); return json({ ok: true, id });
      }
      k = p.match(/^\/api\/kc\/trangthai\/([a-z0-9][a-z0-9_-]*)$/);
      if (k) return json(await status(env, k[1], 'kc', KC_WF));
      k = p.match(/^\/kc\/v\/([a-z0-9][a-z0-9_-]*)(?:\/(tai|bia|bia_ngang|ngang|ngang_tai|xem|ngang_xem))?$/);
      if (k) return videoProxy(req, env, k[1], k[2] === 'tai' ? '1' : k[2] || '', 'kc');
      if (p === '/api/kc/ds') return json(await dsPhim(env, new URL(req.url), 'kc-', i => ({ ngang: !!i.file_ngang, khung: i.khung || (i.file_ngang ? 'ca_hai' : 'doc'), che: i.che || 'duhoc', chuong: i.chuong || [] }), nd));
      if (p === '/api/kc/xoa' && req.method === 'POST') {
        const id = String((await req.json()).id || '').replace(/[^a-z0-9_-]/g, '');
        if (!nd.admin && (await acc(env, { op: 'chu_phim' }))[id] !== nd.u) return err('Phim này không phải của bạn.', 403);
        const rel = id && await ghJson(env, `/releases/tags/kc-${id}`);
        if (rel) {
          await gh(env, `/releases/${rel.id}`, { method: 'DELETE' });
          await gh(env, `/git/refs/tags/kc-${id}`, { method: 'DELETE' });
        }
        return json({ ok: true });
      }
      if (p === '/api/kho') return json({ ...(await khoData(env)), ai: !!env.CLAUDE_KEY, link: !!env.SUPADATA_KEY });
      let m = p.match(/^\/img\/a\/truong\/([a-z0-9_]+)\/([a-z0-9_]+\.(jpe?g|png|webp))$/i);
      if (m) {
        const r = await rawFile(env, `engine/assets/truong/${m[1]}/${m[2]}`);
        if (!r.ok) return new Response('Không có ảnh', { status: 404 });
        return new Response(r.body, { headers: { 'content-type': m[3].toLowerCase() === 'png' ? 'image/png' : 'image/jpeg', 'cache-control': 'private, max-age=604800' } });
      }
      m = p.match(/^\/api\/truong\/([a-z0-9_]+)$/);
      if (m && req.method === 'GET') {
        const r = await rawFile(env, `truong_data/${m[1]}.json`);
        return json(r.ok ? await r.json() : {});
      }
      if (p === '/api/truong-anh' && req.method === 'POST') {
        const { school, name, b64 } = await req.json();
        const sid = String(school || '').toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 40);
        const nm = String(name || '').toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 40);
        if (!sid || !nm || !b64) return err('Thiếu trường, tên ảnh hoặc ảnh.');
        const path = `engine/assets/truong/${sid}/${nm}.jpg`;
        const old = await ghJson(env, `/contents/${path}`);
        const r = await gh(env, `/contents/${path}`, { method: 'PUT', body: JSON.stringify({ message: `Ảnh trường ${sid}: ${nm}`, content: b64, sha: old && old.sha }) });
        if (!r.ok) return err('Không lưu được ảnh: ' + r.status, 500);
        KHO_MEMO = null;
        return json({ ok: true, file: `${nm}.jpg` });
      }
      // ---------- nhạc nền: danh sách, nghe thử, tải nhạc của mình lên ----------
      if (p === '/api/nhac' && req.method === 'GET') {
        const [dir, ds] = await Promise.all([ghJson(env, '/contents/engine/assets/nhac'), rawFile(env, 'engine/assets/nhac/_danh_sach.json')]);
        const meta = ds.ok ? await ds.json().catch(() => ({})) : {};
        const files = (dir || []).map(f => f.name).filter(n => /\.(m4a|mp3|aac|wav|ogg)$/i.test(n));
        const list = files.map(f => { const k = f.replace(/\.[^.]+$/, ''); const m = meta[k] || {}; return { key: k, file: f, ten: m.ten || k.replace(/_/g, ' '), mo_ta: m.mo_ta || 'Nhạc tải lên', tu_soan: !!m.tu_soan }; })
          .sort((a, b) => (b.tu_soan - a.tu_soan) || (a.key === 'nhe_nhang' ? -1 : 0));
        return json({ list });
      }
      m = p.match(/^\/a\/nhac\/([a-z0-9_]+\.(m4a|mp3|aac|wav|ogg))$/i);
      if (m) {
        const r = await rawFile(env, `engine/assets/nhac/${m[1]}`);
        if (!r.ok) return new Response('Không có', { status: 404 });
        const ct = { m4a: 'audio/mp4', mp3: 'audio/mpeg', aac: 'audio/aac', wav: 'audio/wav', ogg: 'audio/ogg' }[m[2].toLowerCase()];
        return new Response(r.body, { headers: { 'content-type': ct, 'cache-control': 'private, max-age=86400' } });
      }
      if (p === '/api/nhac' && req.method === 'POST') {
        const b = await req.json();
        const ext = String(b.ext || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        if (!['m4a', 'mp3', 'aac', 'wav', 'ogg'].includes(ext)) return err('Chỉ nhận file nhạc mp3, m4a, aac, wav, ogg.');
        const ten = String(b.ten || '').trim().slice(0, 50);
        const key = 'tl_' + ten.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);
        if (key === 'tl_') return err('Đặt tên cho bài nhạc.');
        if (!b.b64 || b.b64.length > 20e6) return err('File trống hoặc quá lớn (tối đa khoảng 14 MB).');
        let r = await gh(env, `/contents/engine/assets/nhac/${key}.${ext}`, { method: 'PUT', body: JSON.stringify({ message: `Nhạc nền: thêm ${ten}`, content: b.b64 }) });
        if (!r.ok) return err('Không lưu được nhạc: ' + r.status, 500);
        const cur = await ghJson(env, '/contents/engine/assets/nhac/_danh_sach.json');
        const meta = cur ? JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(cur.content.replace(/\n/g, '')), c => c.charCodeAt(0)))) : {};
        meta[key] = { ten, mo_ta: String(b.nguon || 'Nhạc tải lên').slice(0, 120) };
        await gh(env, '/contents/engine/assets/nhac/_danh_sach.json', { method: 'PUT', body: JSON.stringify({ message: `Nhạc nền: ghi tên ${ten}`, content: b64utf8(JSON.stringify(meta, null, 1)), sha: cur && cur.sha }) });
        return json({ ok: true, key });
      }
      // ---------- kho hình: thêm ảnh (1 hình hoặc lưới 2x2), xoá ảnh, xem ảnh đang xử lý ----------
      if (p === '/api/kho-them' && req.method === 'POST') {
        const b = await req.json();
        const ext = String(b.ext || 'png').toLowerCase().replace(/[^a-z]/g, '');
        if (!['png', 'jpg', 'jpeg', 'webp'].includes(ext)) return err('Chỉ nhận ảnh png, jpg, webp.');
        const names = (Array.isArray(b.names) ? b.names : []).map(x => String(x || '').trim().slice(0, 60));
        if (!b.b64) return err('Chưa có ảnh.');
        if (b.b64.length > 14e6) return err('Ảnh quá lớn (tối đa khoảng 10 MB).');
        if (!names.some(x => x && x !== '-')) return err('Hãy đặt tên cho hình (VD: phỏng vấn visa).');
        const tu_khoa = (Array.isArray(b.tu_khoa) ? b.tu_khoa : []).map(a => (Array.isArray(a) ? a : String(a || '').split(',')).map(x => String(x).trim()).filter(Boolean).slice(0, 8));
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const meta = { names, grid: !!b.grid, tu_khoa };
        // ghi file mô tả trước, ảnh sau (ảnh lên mới chạy xử lý)
        let r = await gh(env, `/contents/engine/assets/kho_moi/${id}.json`, { method: 'PUT', body: JSON.stringify({ message: `Kho: mô tả ${id}`, content: b64utf8(JSON.stringify(meta)) }) });
        if (!r.ok) return err('Không lưu được: ' + r.status, 500);
        r = await gh(env, `/contents/engine/assets/kho_moi/${id}.${ext}`, { method: 'PUT', body: JSON.stringify({ message: `Kho: thêm ${names.filter(x => x && x !== '-').join(', ')}`, content: b.b64 }) });
        if (!r.ok) return err('Không lưu được ảnh: ' + r.status, 500);
        KHO_MEMO = null;
        return json({ ok: true, id });
      }
      if (p === '/api/kho-cho') {
        const list = await ghJson(env, '/contents/engine/assets/kho_moi') || [];
        return json({ n: list.filter(f => /\.(png|jpe?g|webp)$/i.test(f.name)).length });
      }
      if (p === '/api/kho-xoa' && req.method === 'POST') {
        const { name } = await req.json();
        const nm = String(name || '').replace(/[^a-z0-9_]/g, '');
        const cur = await ghJson(env, `/contents/engine/assets/kho/${nm}.png`);
        if (!cur) return err('Không thấy hình này.', 404);
        await gh(env, `/contents/engine/assets/kho/${nm}.png`, { method: 'DELETE', body: JSON.stringify({ message: `Kho: xoá ${nm}`, sha: cur.sha }) });
        const mj = await ghJson(env, '/contents/engine/assets/kho/_tu_khoa.json');
        if (mj) {
          const meta = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(mj.content.replace(/\n/g, '')), c => c.charCodeAt(0))));
          if (meta[nm]) {
            delete meta[nm];
            await gh(env, '/contents/engine/assets/kho/_tu_khoa.json', { method: 'PUT', body: JSON.stringify({ message: `Kho: xoá từ khoá ${nm}`, content: b64utf8(JSON.stringify(meta, null, 1)), sha: mj.sha }) });
          }
        }
        KHO_MEMO = null;
        return json({ ok: true });
      }
      m = p.match(/^\/img\/kho\/([a-z0-9_]+)\.png$/);
      if (m) {
        const r = await rawFile(env, `engine/assets/kho/${m[1]}.png`);
        if (!r.ok) return new Response('Không có hình', { status: 404 });
        return new Response(r.body, { headers: { 'content-type': 'image/png', 'cache-control': 'private, max-age=604800' } });
      }
      if (p === '/api/giong' && req.method === 'GET') {
        // 15 giong cu Bac + 11 giong moi clone, khong lay danh sach 25 giong cu o release nua.
        const voices = ['Hải Đăng','Quốc Tuấn','Minh Đức','Thiện Minh','Thanh Bình','Xuân Vĩnh','Phạm Tuyên','Thiền Tâm Đức','Adam bựa','Trúc Ly','Ngọc Huyền','Ngọc Linh','Mai Anh','Quỳnh Anh','Đoan Trang'];
        const clones = ['Ông clone','Nam thanh niên clone','Bác sĩ clone','Bác sĩ clone 2','Bà Ú clone','Hương clone','Cô em clone','Mít clone','Khánh clone','Tuấn clone','Thoa clone'];
        return json({ voices, clones });
      }
      if (p === '/api/giong' && req.method === 'POST') {
        const { name, b64, ext } = await req.json();
        const safe = String(name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
          .toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);
        const e = String(ext || 'm4a').toLowerCase().replace(/[^a-z0-9]/g, '');
        if (!safe || !b64) return err('Thiếu tên hoặc file ghi âm.');
        if (b64.length > 6_000_000) return err('File quá lớn, hãy ghi âm 10–15 giây thôi.');
        const path = `engine/assets/giong/${safe}.${e}`;
        const old = await ghJson(env, `/contents/${path}`);
        const r = await gh(env, `/contents/${path}`, { method: 'PUT', body: JSON.stringify({ message: 'Giọng mẫu: ' + safe, content: b64, sha: old && old.sha }) });
        if (!r.ok) return err('Không lưu được giọng: ' + r.status, 500);
        return json({ ok: true, file: `${safe}.${e}` });
      }
      if (p === '/api/ai/kiem-tra' && req.method === 'POST') {
        const { provider, key, model } = await req.json().catch(() => ({}));
        const k = String(key || '').trim(), prov = String(provider || '');
        if (!k) return json({ ok: false, error: 'Chưa có khoá.' });
        try {
          if (prov === 'cloudflare' && !k.includes(':')) return json({ ok: false, status: 401, error: 'Khoá Cloudflare phải dán dạng account_id:api_token.' });
          // Khong chi hoi khoá song: phai co model viet dung duoc, bao model se dung.
          const { model: m, soModel, models } = await aiModelDungDuoc(prov, k, String(model || '').trim(), env);
          return json({ ok: true, status: 200, model: m, so_model: soModel, models: (models || []).slice(0, 30) });
        } catch (e) { return json({ ok: false, status: e.status || 0, error: e.message || 'Không gọi được nhà cung cấp.', models: (e.models || []).slice(0, 30) }); }
      }
      if (p === '/api/ai/kich-ban' && req.method === 'POST') {
        const { provider, key, model, prompt } = await req.json();
        if (!prompt || String(prompt).length < 20) return err('Thiếu nội dung yêu cầu viết kịch bản.');
        try { const kq = await aiWrite(env, String(provider || ''), String(key || '').trim(), String(model || '').trim(), String(prompt)); return json({ text: kq.text, model: kq.model }); }
        catch (e) { return json({ error: e.message || 'AI lỗi', provider_status: e.status || 0 }, 502); }
      }
      // ---------- TRUYEN LANG QUE AI: ve anh tung canh + dung phim ----------
      if (p === '/api/ai/anh' && req.method === 'POST') {
        const { provider, key, model, prompt, ref } = await req.json().catch(() => ({}));
        if (!prompt) return err('Thiếu mô tả ảnh.');
        try { return json(await aiImage(String(provider || ''), String(key || '').trim(), String(model || '').trim(), String(prompt), ref, env)); }
        catch (e) { return json({ error: e.message || 'AI vẽ ảnh lỗi', provider_status: e.status || 0 }, 502); }
      }
      if (p === '/api/lq/tao' && req.method === 'POST') {
        const d = await req.json().catch(() => ({}));
        const script = String(d.script || '');
        if (script.trim().length < 20) return err('Kịch bản quá ngắn.');
        if (script.length > 45000) return err('Kịch bản quá dài.');
        const anh = Array.isArray(d.anh) ? d.anh.slice(0, 40) : [];
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const job = { id, script, khung: ['doc', 'ngang'].includes(d.khung) ? d.khung : 'ca',
                      nhac: String(d.nhac || 'tram_lang').replace(/[^a-z0-9_]/g, '').slice(0, 50) };
        // Luu job + anh canh vao release kt-<id>, workflow lang-que tai ve dung,
        // dung xong thay bang phim (cung tag nen danh sach/xem/tai dung chung).
        const rel = await gh(env, '/releases', { method: 'POST', body: JSON.stringify({
          tag_name: 'kt-' + id, name: 'kt-' + id, prerelease: true,
          body: JSON.stringify({ ok: false, loai: 'lang_que', dang_dung: true }) }) });
        if (!rel.ok) return err('GitHub không nhận tạo kho phim (' + rel.status + ')', 502);
        const relId = (await rel.json()).id;
        const up = async (name, bytes, type) => {
          const r = await fetch(`https://uploads.github.com/repos/${env.REPO}/releases/${relId}/assets?name=${name}`, {
            method: 'POST', headers: { authorization: 'Bearer ' + env.GH_TOKEN, 'content-type': type }, body: bytes });
          if (!r.ok) throw new Error('Tải ' + name + ' lên GitHub lỗi ' + r.status);
        };
        try {
          await up('job.json', enc.encode(JSON.stringify(job)), 'application/json');
          for (let i = 0; i < anh.length; i++) {
            const b64 = String(anh[i] || '').split(',').pop();
            if (!b64) continue;
            const bin = atob(b64); const bytes = new Uint8Array(bin.length);
            for (let j = 0; j < bin.length; j++) bytes[j] = bin.charCodeAt(j);
            if (bytes.length > 8 * 1024 * 1024) return err('Ảnh cảnh ' + (i + 1) + ' quá lớn.');
            await up('anh' + i + '.jpg', bytes, 'image/jpeg');
          }
        } catch (e) { return err(e.message, 502); }
        const r = await gh(env, `/actions/workflows/${KT_WF}/dispatches`,
          { method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { job_id: id,
            job: (JSON.stringify({ ...job, loai: 'lang_que' })) } }) });
        if (!r.ok) return err('GitHub không nhận lệnh dựng (' + r.status + ')', 502);
        await acc(env, { op: 'ghi_phim', id, chu: nd.u, loai: p, phut: reqPhut });
        return json({ ok: true, id });
      }
      if (p === '/api/viet' && req.method === 'POST') {
        if (!env.CLAUDE_KEY) return err('Chưa có khoá Claude API (CLAUDE_KEY). Tạm thời anh nhắn chủ đề cho Claude trong khung chat, hoặc dùng nút "Chép câu lệnh" với ChatGPT/Gemini.', 400);
        const { system, user } = await req.json();
        if (!system || !user) return err('Thiếu nội dung.');
        const kho = await khoData(env);
        const list = kho.names.map(n => `${n}: ${(kho.meta[n] && kho.meta[n].ten) || n.replace(/_/g, ' ')}`).join('\n');
        const sys = system + `\n\nKHO HÌNH (chọn hình hợp nhất cho mỗi Ô, ghi "@tên_hình" ở cuối dòng chữ to | chữ nhỏ; không lặp hình; Ô cuối dùng @logo):\n` + list +
          '\n\nTrả kịch bản (kể cả phần KIỂM TRA) trong MỘT khối ``` duy nhất.';
        return json(await claudeWrite(env, sys, user));
      }
      if (p === '/api/nghethu' && req.method === 'GET') {
        // Mau nghe thu moi 30/12/2026: doc bang mau trong repo (15 giong cu + 11 clone),
        // moi giong mot cau thoai gia dinh lang que rieng, khong phat file mau cu o release.
        const r = await rawFile(env, 'engine/assets/giong_mau/giong_mau.json');
        let list = [];
        if (r.ok) { try { list = await r.json(); } catch (e) { list = []; } }
        const items = list.map(x => ({ label: x.label, mota: x.mota, cau: x.cau, giay: x.giay,
          src: '/a/giong-mau/' + x.file }));
        const r107 = await rawFile(env, 'engine/assets/giong_vieneu107.json');
        if (r107.ok) { try { for (const x of await r107.json())
          items.push({ label: 'vieneu:' + x.id, ten: x.ten, mota: x.gioi + ' · ' + x.vung + ' · ' + x.tuoi + ' · VieNeu',
            cau: x.mota, src: '/a/giong-vieneu/' + x.id + '.mp3', vieneu: true }); } catch (e) {} }
        return json({ items, running: false });
      }
      if (p === '/api/nghethu' && req.method === 'POST') {
        return json({ ok: true, note: 'Mẫu nghe thử đã có sẵn trong app, không cần tạo lại.' });
      }
      m = p.match(/^\/a\/giong-mau\/([a-z0-9_]+\.mp3)$/);
      if (m) {
        const r = await rawFile(env, 'engine/assets/giong_mau/' + m[1]);
        if (!r.ok) return new Response('Không có mẫu giọng', { status: 404 });
        return new Response(r.body, { headers: { 'content-type': 'audio/mpeg', 'cache-control': 'private, max-age=86400' } });
      }
      m = p.match(/^\/a\/giong-vieneu\/([a-z0-9-]+\.mp3)$/);
      if (m) {
        const r = await rawFile(env, 'engine/assets/giong_vieneu107/' + m[1]);
        if (!r.ok) return new Response('Không có mẫu giọng', { status: 404 });
        return new Response(r.body, { headers: { 'content-type': 'audio/mpeg', 'cache-control': 'private, max-age=86400' } });
      }
      m = p.match(/^\/a\/giong\/(\d+)$/);
      if (m) {
        const r = await gh(env, `/releases/assets/${m[1]}`, { headers: { accept: 'application/octet-stream' }, redirect: 'manual' });
        const loc = r.headers.get('location');
        const range = req.headers.get('range');
        const src = loc ? await fetch(loc, { headers: range ? { range } : {} }) : r;
        const h = new Headers({ 'content-type': 'audio/mp4', 'accept-ranges': 'bytes', 'cache-control': 'private, max-age=86400' });
        for (const k of ['content-length', 'content-range']) { const v = src.headers.get(k); if (v) h.set(k, v); }
        return new Response(src.body, { status: src.status === 206 ? 206 : 200, headers: h });
      }
      if (p === '/api/chep-loi' && req.method === 'POST') {
        const { url } = await req.json();
        const link = String(url || '').trim();
        if (!/^https?:\/\/([a-z0-9-]+\.)*(tiktok\.com|facebook\.com|fb\.watch|youtube\.com|youtu\.be|instagram\.com)\//i.test(link))
          return err('Hãy dán link video TikTok, Facebook, YouTube hoặc Instagram.');
        if (!env.SUPADATA_KEY) return err('Chưa gắn khoá lấy lời video (SUPADATA_KEY). Tạm thời anh tự dán lời video vào ô bên dưới (hoặc nhờ Claude trong chat chép lời từ file video).');
        try { return json(await getTranscript(env, link)); } catch (e) { return err(String(e.message || e), 502); }
      }
      m = p.match(/^\/api\/chep-loi\/([A-Za-z0-9_-]{4,80})$/);
      if (m) {
        if (!env.SUPADATA_KEY) return err('Chưa gắn khoá lấy lời video.');
        try { return json(await hoiTranscript(env, m[1])); } catch (e) { return err(String(e.message || e), 422); }
      }
      if (p === '/api/mau-truong') {
        const r = await rawFile(env, 'KICH_BAN_TRUONG_MAU.txt');
        return new Response(r.ok ? await r.text() : '', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
      }
      if (p === '/api/phatam' && req.method === 'GET') return json((await phatAm(env)).map);
      if (p === '/api/phatam' && req.method === 'POST') {
        const body = await req.json();
        const { map, sha } = await phatAm(env);
        for (const [k, v] of Object.entries(body.add || {})) {
          const kk = String(k).trim(), vv = String(v).trim();
          if (kk && vv) map[kk] = vv;
        }
        for (const k of body.remove || []) delete map[k];
        const r = await gh(env, '/contents/engine/phat_am.json', {
          method: 'PUT',
          body: JSON.stringify({ message: 'Từ điển phát âm: cập nhật', content: b64utf8(JSON.stringify(map, null, 2) + '\n'), sha }),
        });
        if (!r.ok) return err('Không lưu được từ điển: ' + r.status, 500);
        return json({ ok: true, map });
      }
      if (p === '/api/tao' && req.method === 'POST') {
        const { script, voice, phone, cta, nhac, nhac_vol, mau, khung, giong_vai } = await req.json();
        if (!script || script.trim().length < 20) return err('Kịch bản quá ngắn.');
        if (script.length > 60000) return err('Kịch bản quá dài (tối đa khoảng 15 phút).');
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const job = JSON.stringify({ id, script, voice: voice || 'auto:nam', phone: String(phone || '').slice(0, 60), cta: cta !== false,
          nhac: String(nhac ?? 'nhe_nhang').replace(/[^a-z0-9_]/g, '').slice(0, 50) || 'tat', nhac_vol: Math.max(0, Math.min(100, Number(nhac_vol ?? 50) || 0)),
          mau: mau === 'het' ? 'het' : 'it', khung: ['doc','ngang','ca_hai'].includes(khung)?khung:'ca_hai', giong_vai: (giong_vai&&typeof giong_vai==='object')?Object.fromEntries(Object.entries(giong_vai).slice(0,30).map(([k,v])=>[String(k).slice(0,40),String(v).slice(0,60)])):{} });
        const r = await gh(env, `/actions/workflows/${WF}/dispatches`, {
          method: 'POST', body: JSON.stringify({ ref: 'main', inputs: { job_id: id, job: (job) } }),
        });
        if (!r.ok) return err('GitHub không nhận lệnh dựng (' + r.status + '): ' + (await r.text()).slice(0, 200), 502);
        await acc(env, { op: 'ghi_phim', id, chu: nd.u, loai: p, phut: reqPhut }); return json({ ok: true, id });
      }
      m = p.match(/^\/api\/trangthai\/([a-z0-9][a-z0-9_-]*)$/);
      if (m) return json(await status(env, m[1]));
      m = p.match(/^\/v\/([a-z0-9][a-z0-9_-]*)(?:\/(tai|bia|xem))?$/);
      if (m) return videoProxy(req, env, m[1], m[2] === 'tai' ? '1' : (m[2] === 'bia' ? 'bia' : ''));
      if (p === '/api/ds') return json(await dsPhim(env, new URL(req.url), 'job-', i => ({}), nd));
      if (p === '/api/xoa' && req.method === 'POST') {
        const { id } = await req.json();
        if (!nd.admin && (await acc(env, { op: 'chu_phim' }))[id] !== nd.u) return err('Phim này không phải của bạn.', 403);
        const rel = await ghJson(env, `/releases/tags/job-${id}`);
        if (rel) {
          await gh(env, `/releases/${rel.id}`, { method: 'DELETE' });
          await gh(env, `/git/refs/tags/job-${id}`, { method: 'DELETE' });
        }
        return json({ ok: true });
      }
      return err('Không tìm thấy', 404);
    } catch (e) {
      const _em = String(e && e.message || e); return err(e && e.status ? e.message : (/promise|cross-request/i.test(_em) ? 'Máy chủ vừa bận, bấm Thử lại để tải danh sách phim.' : 'Lỗi máy chủ: ' + _em), (e && e.status) || 500);
    }
  },
};

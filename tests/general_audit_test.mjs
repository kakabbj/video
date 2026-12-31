// Rà soát tổng quát mọi tab: biểu cảm/cử chỉ lạ diễn gần nhất không bỏ qua,
// cảnh/đạo cụ thiếu ghi thieu (tự vẽ khi Dựng) thay vì cảnh báo, tên nối tách
// hai người, thú không nói giọng người, cùng tuổi cao gần bằng, nhắc tương
// lai/quá khứ không diễn ngay, khung dọc/ngang.
// Chạy: node tests/general_audit_test.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';
import { execFileSync } from 'node:child_process';

const doc = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const grad = { addColorStop() {} };
const ctx2d = new Proxy({}, {
  get: (o, k) => {
    if (k in o) return o[k];
    if (k === 'measureText') return s => ({ width: String(s).length * 10 });
    if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => grad;
    return () => {};
  },
  set: (o, k, v) => { o[k] = v; return true; },
});
const canvas = () => ({ width: 1080, height: 1920, style: {}, getContext: () => ctx2d, toDataURL: () => 'data:image/jpeg;base64,x' });
function hop(extra = {}) {
  const store = {};
  const sb = {
    console, Math, JSON, Object, Array, String, Number, Boolean, RegExp, Error, Set, Map, Promise, Date,
    document: { getElementById: () => canvas(), createElement: () => canvas(), fonts: { load: async () => {} } },
    localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    Image: class { async decode() {} },
    Path2D: class { constructor(d) { this.d = d; } },
    performance: { now: () => 0 },
    ...extra,
  };
  sb.window = sb; sb.globalThis = sb;
  vm.createContext(sb);
  sb.run = code => vm.runInContext(code, sb);
  sb.nap = files => { for (const f of files) vm.runInContext(doc(f), sb, { filename: f }); };
  return sb;
}
const khongBao = (kb, ten) => assert.deepEqual([...(kb.bao || [])], [], ten + ' bao: ' + (kb.bao || []).join(' | '));

// ================= ANIME (gồm Làng quê + Cổ tích) =================
const am = hop();
am.nap(['anime/nguoi3d.js', 'anime/mat.js', 'anime/canh.js', 'anime/phong.js', 'anime/phongtro.js', 'anime/nha.js',
  'anime/dien.js', 'anime/vai.js', 'anime/quanmi.js', 'anime/do_vat.js', 'anime/kho.js', 'anime/canh_duhoc.js',
  'anime/canh_cotich.js', 'anime/canh_cu.js', 'anime/canh_them.js', 'anime/cam_tay.js', 'anime/hinh_do.js',
  'anime/dien_vien.js', 'anime/hanh_dong.js', 'anime/may.js', 'anime/kho_lang_que.js', 'anime/ve_them.js']);

// cụm biểu cảm/cử chỉ lạ: không bao giờ vào la, luôn có nét hoặc cử chỉ gần nhất
for (const p of ['bẽn lẽn', 'rụt rè', 'e thẹn', 'hồn nhiên', 'tỉnh queo', 'mặt lạnh tanh', 'hầm hầm', 'tủm tỉm',
  'chạnh lòng', 'xót xa', 'ngơ ngác', 'đắc chí', 'vênh váo', 'sụt sùi', 'rơm rớm', 'thờ ơ', 'dửng dưng',
  'vừa cười vừa gãi tai', 'mím môi', 'nhíu mày suy nghĩ', 'gật gù tán thành', 'xua tay từ chối', 'bắt tay chào']) {
  am.__p = p;
  const g = am.run('docNgoac(__p)');
  assert.deepEqual([...g.la], [], 'Anime docNgoac la: ' + p);
  assert.ok(g.e || g.cu.length, 'Anime docNgoac không diễn: ' + p);
}

const kbQue = am.run(`docKB(\`TÊN: Sân nhà buổi sáng
VAI: Bố Tèo = bố quê, 40 tuổi; Cu Tèo = bé trai quê, 9 tuổi; Bống = bé gái, 9 tuổi; Con trâu = con trâu; Chó mực = chó mực
CẢNH: sân nhà quê, sáng | Bố Tèo và Cu Tèo, Bống
ĐẠO CỤ: gầu sòng tre
Bố Tèo (hầm hầm, chống nạnh): Cu Tèo, con lại nghịch nước ở giếng à?
Cu Tèo (bẽn lẽn, gãi tai): Con chỉ múc một gáo thôi bố ạ.
Bống (tủm tỉm): Mai con sẽ thả diều với anh Tèo.
[Con trâu: gặm cỏ cạnh bờ đê, kêu be be]
[Chó mực: vẫy đuôi, cọ chân Bố Tèo]
CẢNH: bãi chăn trâu bên sông lạ | Cu Tèo, Bống
Cu Tèo (hồn nhiên): Hôm qua con chạy nhanh hơn cả gió đấy!
KẾT: Sân nhà | Hết\`)`);
khongBao(kbQue, 'Anime làng quê');
assert.ok(kbQue.vai['Bố Tèo'] && kbQue.vai['Cu Tèo'], 'Anime tên nối Bố Tèo/Cu Tèo tách hai người');
assert.notEqual(kbQue.vai['Bố Tèo'], kbQue.vai['Cu Tèo'], 'Anime Bố Tèo khác kiểu Cu Tèo');
assert.equal(kbQue.tuoi['Cu Tèo'], 9); assert.equal(kbQue.tuoi['Bống'], 9);
am.__kb = kbQue;
assert.equal(am.run('caoTheoTuoi(__kb.tuoi["Cu Tèo"], false)'), am.run('caoTheoTuoi(__kb.tuoi["Bống"], true)'), 'Anime cùng tuổi cao bằng nhau');
assert.ok(kbQue.thieu.some(x => x.loai === 'do'), 'Anime đạo cụ thiếu ghi thieu: ' + JSON.stringify(kbQue.thieu));
assert.ok(!kbQue.loi.some(l => /trâu|mực/i.test(l.ai || '')), 'Anime thú không nói giọng người');
// thoại nhắc tương lai/quá khứ không sinh cử chỉ chạy/thả diều ngay
const mucNoi = kbQue.canh.flatMap(c => c.muc).filter(x => x.k === 'noi');
assert.ok(!mucNoi.some(x => (x.cu || []).includes('chạy') || (x.cu || []).includes('thả diều')), 'Anime tương lai/quá khứ không diễn ngay');

const kbCoTich = am.run(`docKB(\`TÊN: Cây khế thần
VAI: Anh hai = phú ông; Em út = trai nghèo; Chim thần = con chim
CẢNH: gốc đa đầu làng | Anh hai, Em út
Anh hai (vênh váo, khoanh tay): Khế nhà chú thì chim ăn hết, còn gì mà giữ!
Em út (chạnh lòng): Anh thương em thì cho em xin ít thóc giống.
[Chim thần: bay vòng quanh, kêu vang]
CẢNH: đảo ngọc giữa biển khơi | Em út
Em út (ngơ ngác): Vàng ở đâu ra nhiều thế này?
KẾT: Cây khế | Hết\`, { kieu: 'cotich' })`);
khongBao(kbCoTich, 'Anime cổ tích');
assert.ok(kbCoTich.thieu.some(x => x.loai === 'canh'), 'Anime cổ tích cảnh thiếu ghi thieu');

// khung dọc/ngang: datKhung đổi W/H, dungKB chạy được cả hai
for (const ng of [0, 1]) {
  am.__ng = ng;
  const tl = am.run('datKhung(__ng); dungKB(docKB(`TÊN: Khung\\nCẢNH: sân nhà quê | Bố Tèo và Cu Tèo\\nBố Tèo (ôn tồn): Vào ăn cơm đi con.\\nCu Tèo (hớn hở): Dạ bố!\\nKẾT: Khung | Hết`), [2, 2])');
  assert.ok(tl.T > 0 && tl.shots.length, 'Anime dungKB khung ' + (ng ? 'ngang' : 'dọc'));
  assert.equal(am.run('W > H'), !!ng, 'Anime datKhung ' + ng);
}
console.log('OK Anime/Làng quê/Cổ tích: bao 0, thieu cảnh/đạo cụ, tên nối, thú, cùng tuổi, dọc/ngang');

// ================= KỊCH TÍNH / LÀNG QUÊ / LỊCH SỬ =================
const kt = hop();
kt.nap(['web/src/kt/nhan_vat.js', 'web/src/kt/kho.js', 'web/src/kt/do_vat.js', 'web/src/kt/may.js']);
for (const p of ['bẽn lẽn', 'hầm hầm', 'tủm tỉm', 'chạnh lòng', 'vênh váo', 'tỉnh queo', 'xót xa', 'ngơ ngác',
  'vừa cười vừa gãi tai; xua tay', 'mím môi + gật gù']) {
  kt.__p = p;
  const g = kt.run('ngoac(__p)');
  assert.ok(g.e || g.cu.length, 'KT ngoac không diễn: ' + p);
  assert.ok(!g.la, 'KT ngoac la: ' + p);
}
// tương lai/quá khứ/phủ định không sinh hành động/di chuyển từ lời kể
assert.deepEqual([...kt.run(`cuTuLoi('Ngày mai mẹ sẽ nấu cơm cho con')`)], [], 'KT tương lai cuTuLoi');
assert.equal(kt.run(`diTuLoi('Hôm qua anh ấy đã bỏ đi rồi')`), null, 'KT quá khứ diTuLoi');
assert.deepEqual([...kt.run(`cuTuLoi('Con không khóc đâu')`)], [], 'KT phủ định cuTuLoi');
assert.ok(kt.run(`cuTuLoi('Mẹ đang nấu cơm trong bếp').length`), 'KT hiện tại vẫn diễn');

const kbKt = kt.run(`doc(\`TÊN: Bữa cơm quê
KHUNG: dọc | ngang
VAI: Bố Tèo = bố quê, 40 tuổi; Cu Tèo = bé trai, 9 tuổi; Bống = bé gái, 9 tuổi; Con trâu = con trâu
CẢNH 1: sân nhà quê | Bố Tèo và Cu Tèo
CÓ: Bố Tèo (hầm hầm), Cu Tèo (bẽn lẽn), Bống (tủm tỉm), Con trâu
ĐẠO CỤ: gầu sòng tre
Bố Tèo và Cu Tèo (ôn tồn): Vào ăn cơm đi con.
Cu Tèo (gãi tai): Dạ, con rửa tay ngay đây bố.
KỂ: Ngày mai cả nhà sẽ gánh nước ra đồng.
CẢNH: bãi chăn trâu bên sông lạ
Bống (hồn nhiên): Con trâu gặm cỏ trông hiền quá!
KẾT: Bữa cơm | Hết tập\`)`);
khongBao(kbKt, 'KT làng quê');
assert.deepEqual([...kbKt.khung], ['dọc', 'ngang'], 'KT KHUNG đọc được');
assert.ok(kbKt.canh[0].co['Bố Tèo'] && kbKt.canh[0].co['Cu Tèo'], 'KT tên nối trong CÓ tách hai người');
assert.ok(!Object.keys(kbKt.canh[0].co).some(t => /và/.test(t)), 'KT không còn vai tên nối');
assert.ok(kbKt.thieu && kbKt.thieu.some(x => x.loai === 'do'), 'KT đạo cụ thiếu ghi thieu: ' + JSON.stringify(kbKt.thieu));
assert.ok(kbKt.thieu.some(x => x.loai === 'canh'), 'KT cảnh thiếu ghi thieu');
assert.equal(kbKt.tuoiSo && kbKt.tuoiSo['Cu Tèo'], 9, 'KT tuổi explicit Cu Tèo');
assert.equal(kbKt.tuoiSo && kbKt.tuoiSo['Bống'], 9, 'KT tuổi explicit Bống');
assert.ok(!kbKt.loi.some(l => /trâu/i.test(l.ai || '')), 'KT thú không nói giọng người');
assert.ok(kbKt.canh[0].vai['Con trâu'] && kbKt.canh[0].vai['Con trâu'].startsWith('thu_'), 'KT trâu là thú, không phải kiểu người: ' + kbKt.canh[0].vai['Con trâu']);
// Con Vện + Bác Tư: Vện là chó thật, khác hẳn Bác Tư 50 tuổi, không bảng tạo hình người
const kbVen = kt.run(`doc(\`TÊN: Con Vện
VAI: Bác Tư = bác hàng xóm, 50 tuổi; Con Vện = chó nhà
CẢNH: sân nhà quê
CÓ: Bác Tư, Con Vện
Bác Tư (ôn tồn): Vện ơi, ra sân chơi đi.
Con Vện: Gâu gâu!
Bác Tư (tủm tỉm): Ngoan lắm, lát bác cho ăn cơm.
KẾT: Con Vện | Hết\`)`);
khongBao(kbVen, 'KT Con Vện');
assert.equal(kbVen.canh[0].vai['Con Vện'], 'thu_cho', 'KT Con Vện là chó: ' + kbVen.canh[0].vai['Con Vện']);
assert.notEqual(kbVen.canh[0].vai['Bác Tư'], kbVen.canh[0].vai['Con Vện'], 'KT Bác Tư khác Con Vện');
assert.equal(kbVen.giongVai['Con Vện'].thu, 'cho', 'KT Con Vện chỉ tiếng sủa');
assert.ok(!kbVen.loi.some(l => l.ai === 'Con Vện'), 'KT Con Vện không thoại giọng người');
kt.__kbVen = kbVen;
const tlVen = kt.run('dung(__kbVen, __kbVen.loi.map(() => 2))');
const pVen = tlVen.cu.flatMap(s => Object.entries(s.P || {})).find(([a]) => a === 'Con Vện');
assert.ok(pVen && pVen[1].ma === 'thu_cho', 'KT dung Con Vện vẽ chó: ' + JSON.stringify(pVen));
const pBac = tlVen.cu.flatMap(s => Object.entries(s.P || {})).find(([a]) => a === 'Bác Tư');
assert.ok(pBac && !String(pBac[1].ma).startsWith('thu_'), 'KT Bác Tư vẫn là người');

const kbLs = kt.run(`doc(\`TÊN: Dời đô
VAI: Lý Công Uẩn = hoàng đế; Quan văn = quan; Dân phu = dân thường
CẢNH: đại điện
CÓ: Lý Công Uẩn (uy nghiêm), Quan văn (kính cẩn), Dân phu (rụt rè)
Lý Công Uẩn (sang sảng, chỉ tay): Ta quyết dời đô về thành Đại La!
Quan văn (bàng hoàng): Muôn tâu bệ hạ, việc này hệ trọng lắm ạ.
ĐẠO CỤ: chiếu chỉ, ấn vàng, trống đồng lạ
KẾT: Dời đô | Hết\`)`);
khongBao(kbLs, 'KT lịch sử');
assert.ok(kbLs.thieu.some(x => x.loai === 'do' && /trống/.test(x.ten)), 'KT lịch sử đạo cụ thiếu ghi thieu');
console.log('OK Kịch tính/Làng quê/Lịch sử: bao 0, thieu, tên nối, thú, tuổi, khung, tương lai/quá khứ');

// ================= KỂ CHUYỆN =================
const kc = hop();
kc.nap(['ke_chuyen/may_dien.js']);
const kbKc = kc.run(`KC.parse(\`TÊN: Chiều quê
VAI: Bố Tèo = bố, 40 tuổi; Cu Tèo = em trai, 9 tuổi; Bống = em gái, 9 tuổi; Con mèo = mèo mướp
CẢNH: sân nhà quê | Bố Tèo và Cu Tèo, Bống
KỂ: Chiều xuống, sân nhà thơm mùi rơm mới.
Bố Tèo (hầm hầm): Cu Tèo, con lại trèo cây ổi à?
Cu Tèo (bẽn lẽn, gãi tai): Con hái cho Bống một quả thôi bố.
Bống (tủm tỉm): Mai anh Tèo sẽ thả diều với em nhé.
CẬN: gầu sòng tre
KỂ: Con mèo nằm cuộn tròn bên bếp lửa.
CẢNH: bãi chăn trâu bên sông lạ | Cu Tèo, Bống
Cu Tèo (hồn nhiên): Hôm qua con chạy nhanh hơn gió!
KẾT: Chiều quê | Hết\`)`);
khongBao(kbKc, 'KC làng quê');
assert.ok(kbKc.vai['Bố Tèo'] && kbKc.vai['Cu Tèo'], 'KC tên nối tách hai người');
assert.ok(kbKc.thieu && kbKc.thieu.some(x => x.loai === 'canh'), 'KC cảnh thiếu ghi thieu: ' + JSON.stringify(kbKc.thieu));
assert.ok(kbKc.thieu.some(x => x.loai === 'do'), 'KC đạo cụ cận thiếu ghi thieu');
assert.equal(kbKc.vai['Cu Tèo'].tuoiSo, 9, 'KC tuổi explicit');
assert.equal(kbKc.vai['Cu Tèo'].be, kbKc.vai['Bống'].be, 'KC cùng tuổi cao bằng nhau');
kc.__kb = kbKc;
assert.ok(kc.run(`!!KC.DANG[__kb.vai['Con mèo'].dang].thu`), 'KC mèo là thú, không phải người');
assert.ok(!kbKc.canh.flatMap(c => c.y).some(y => y.ai === 'Con mèo'), 'KC thú không thoại giọng người');
// chỉ dẫn lạ trong ngoặc: diễn gần nhất, không bao bỏ qua
const kbKc2 = kc.run(`KC.parse(\`TÊN: Lớp học
CẢNH: lớp học | Lan, Tuấn
Lan (rụt rè, mím môi): Tuấn ơi, cậu cho tớ mượn vở nhé?
Tuấn (tỉnh queo, xua tay): Cậu cứ lấy đi, tớ chép xong rồi.
KẾT: Lớp học | Hết\`)`);
khongBao(kbKc2, 'KC học đường');
const yLan = kbKc2.canh[0].y.find(y => y.ai === 'Lan');
assert.ok(yLan.d.cam || yLan.d.hanh, 'KC chỉ dẫn lạ có diễn: ' + JSON.stringify(yLan.d));
console.log('OK Kể chuyện: bao 0, thieu cảnh/đạo cụ, tên nối, thú, cùng tuổi');

// ================= PHIM HAY (chuẩn hoá trong repo) =================
const phHtml = doc('web/src/phim_hay.html');
const phCode = phHtml.slice(phHtml.indexOf('const NU='), phHtml.indexOf("$('autoFix')"));
const ph = hop({
  catalog: {
    actor: ['Nam', 'Mẹ', 'Bố', 'Lan', 'Bé trai', 'Bé gái'], teller: 0,
    scene: ['Sân bay B7', 'Sân nhà', 'Phòng khách', 'Bếp nhà', 'Phòng ngủ', 'Máy bay', 'Đại học', 'Lớp học', 'Thư viện', 'Ký túc xá', 'Chợ đêm', 'Đường phố', 'Bệnh viện', 'Công viên', 'Chợ Tết'],
    pose: ['bình thường', 'vẫy tay', 'chỉ tay', 'tức giận', 'lo lắng', 'ngạc nhiên', 'cười', 'điện thoại', 'suy nghĩ'],
    motion: ['nhẹ nhàng', 'gật đầu', 'lắc đầu', 'nghiêng đầu', 'giật mình', 'nhún vai', 'cúi đầu', 'nhấn mạnh'],
    voices: ['Thanh niên nam clone', 'Trung niên nữ clone', 'Trung niên nam clone', 'Thanh niên nữ clone', 'Bé nam clone', 'Bé nữ clone'],
  },
  cast: [0, 1, 2, 3, 4, 5],
  scriptBox: { value: '' },
  $: () => ({ value: 'thoai' }),
  refresh: () => {},
});
ph.run(phCode);
ph.run(`scriptBox.value = \`TÊN: Về quê
CẢNH: sân nhà quê bên bờ đê
Bố Tèo và Cu Tèo (hầm hầm, chống nạnh): Con lại nghịch nước à?
Cu Tèo (bẽn lẽn, gãi tai): Con chỉ múc một gáo thôi bố.
Mẹ (chạnh lòng, thở dài): Mai cả nhà mình về quê giỗ ông nhé.
ĐẠO CỤ: gầu sòng tre, điện thoại
CẢNH: lớp học trường làng
Lan (tủm tỉm, vẫy gọi): Tuấn ơi, vào lớp thôi!
KẾT: Về quê\``);
ph.run('tuDongHoanThien()');
const phOut = ph.run('scriptBox.value');
assert.ok(!/và Cu Tèo \(/.test(phOut), 'PH tên nối đã tách: ' + phOut);
assert.ok(/CẢNH: Sân nhà/.test(phOut), 'PH cảnh làng quê về Sân nhà: ' + phOut);
assert.ok(/CẢNH: Lớp học/.test(phOut), 'PH cảnh học đường về Lớp học');
for (const l of phOut.split('\n')) {
  const m = l.match(/\(([^)]*)\)\s*:/);
  if (!m) continue;
  for (const p of m[1].split(',').map(x => x.trim()).filter(Boolean))
    assert.ok(ph.catalog.pose.includes(p) || ph.catalog.motion.includes(p) || /cảnh/.test(p), 'PH chỉ dẫn chưa chuẩn hoá: ' + p + ' trong: ' + l);
}
console.log('OK Phim hay: biểu cảm/cử chỉ chuẩn hoá pose/motion, tên nối, cảnh gần nhất');

// ================= VẼ TAY (JS + Python đồng bộ) =================
const vtHtml = doc('web/src/page.html');
const vtCode = vtHtml.slice(vtHtml.indexOf('const ITEM_RX'), vtHtml.indexOf('const CHUNG'));
const vt = hop({ donDep: s => s, khongDau: s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase(), META: { 'tieu de': 'title', nguon: 'source', giong: 'voice', truong: 'school' } });
vt.run(vtCode);
const vtIn = `TIÊU ĐỀ: Học bổng
NGUỒN: Trường công bố

Học bổng | giảm học phí @hinh_chua_co_trong_kho
Học bổng giúp giảm chi phí du học.

Bố Tèo và Cu Tèo: Mai mình đi nộp hồ sơ nhé con.
Mẹ: Ừ, mẹ chuẩn bị giấy tờ rồi.

@logo
Inbox ngay nhé!`;
vt.__in = vtIn;
const vtKb = vt.run('parse(__in)');
assert.ok(vtKb.thieu && vtKb.thieu.some(x => /hinh_chua_co/.test(x.ten)), 'VT JS hình thiếu ghi thieu: ' + JSON.stringify(vtKb.thieu));
const py = execFileSync('python3', ['-c', `
import sys, json
sys.path.insert(0, 'engine')
import kichban
d = kichban.parse(sys.stdin.read())
print(json.dumps({'thieu': d.get('thieu'), 'blocks': len(d['blocks']), 'warnings': d['warnings']}, ensure_ascii=False))
`], { input: vtIn, encoding: 'utf8', cwd: new URL('..', import.meta.url).pathname });
const pyKb = JSON.parse(py.trim().split('\n').pop());
assert.ok(pyKb.thieu && pyKb.thieu.some(x => /hinh_chua_co/.test(x.ten)), 'VT Python hình thiếu ghi thieu: ' + py);
console.log('OK Vẽ tay: thieu đồng bộ JS/Python');


// ================= THỂ LOẠI: cổ tích / học đường / đô thị / hài (KT + KC) =================
for (const [ten, kbText] of [
  ['cổ tích', `TÊN: Cô bé bán diêm quê\nVAI: Bà tiên = bà cụ, 70 tuổi; Cô bé = bé gái, 8 tuổi; Con mèo = mèo mướp\nCẢNH: cổng làng | Bà tiên và Cô bé, Con mèo\nĐẠO CỤ: đũa phép lạ\nBà tiên (trìu mến, chắp tay): Con ngoan lắm, bà cho con một điều ước.\nCô bé (ngơ ngác, há hốc mồm): Thật ạ bà?\nKẾT: Cô bé | Hết`],
  ['học đường', `TÊN: Lớp 5A\nVAI: Cô giáo = cô giáo, 30 tuổi; Lan = bé gái, 10 tuổi; Tuấn = bé trai, 10 tuổi\nCẢNH: lớp học | Cô giáo, Lan và Tuấn\nCô giáo (nghiêm nghị, chống nạnh): Ai chưa làm bài tập nào?\nLan (bẽn lẽn, gãi tai): Em quên vở ở nhà ạ.\nTuấn (tủm tỉm): Em cho Lan mượn vở của em ạ.\nKẾT: Lớp 5A | Hết`],
  ['đô thị', `TÊN: Phố đêm\nVAI: Anh Hùng = thanh niên, 28 tuổi; Chị Mai = thanh niên nữ, 26 tuổi; Con chó = chó nhà\nCẢNH: phố đêm | Anh Hùng và Chị Mai, Con chó\nAnh Hùng (tỉnh queo, xua tay): Mai anh sẽ đưa em đi ăn phở.\nChị Mai (khúc khích): Hôm qua anh cũng hứa thế mà!\nKẾT: Phố đêm | Hết`],
  ['hài', `TÊN: Trộm gà\nVAI: Bác Tư = bác hàng xóm, 50 tuổi; Con Vện = chó nhà; Con gà = gà mái\nCẢNH: sân nhà quê | Bác Tư, Con Vện, Con gà\nBác Tư (hầm hầm, chống nạnh): Vện! Ai trộm gà nhà bác?\nCon Vện: Gâu gâu!\nCon gà: Cục tác!\nBác Tư (phì cười): À, gà vẫn đây, bác nhầm.\nKẾT: Trộm gà | Hết`],
]) {
  const k1 = kt.run('doc(__t)'.replace('__t', JSON.stringify(kbText)));
  khongBao(k1, 'KT ' + ten);
  const k2 = kc.run('KC.parse(__t)'.replace('__t', JSON.stringify(kbText)));
  khongBao(k2, 'KC ' + ten);
}
console.log('OK thể loại cổ tích/học đường/đô thị/hài: KT+KC bao 0, chỉ thieu tự vẽ');

// ================= ĐÔNG NGƯỜI: mặt riêng, không trùng =================
const dongTen = ['Bác Tư', 'Cô Lan', 'Anh Hùng', 'Chị Mai', 'Ông Năm', 'Bà Sáu', 'Cu Tèo', 'Bống', 'Thầy giáo', 'Cô giáo', 'Chú Ba', 'Dì Bảy'];
kt.__dong = dongTen;
const khoaMat = kt.run(`__dong.map(ten => matRieng(ten, {}).khoa)`);
assert.equal(new Set(khoaMat).size, dongTen.length, 'KT đông người mặt không trùng: ' + khoaMat.join(' ; '));
const khoaMat2 = kt.run(`__dong.map(ten => matRieng(ten, {}).khoa)`);
assert.deepEqual([...khoaMat2], [...khoaMat], 'KT mặt nhất quán cả phim (cùng tên cùng mặt)');
console.log('OK đông người: 12 mặt riêng không trùng, nhất quán');

console.log('OK general_audit: 6 thể loại, mọi tab bao 0 hoặc chỉ thieu tự vẽ');

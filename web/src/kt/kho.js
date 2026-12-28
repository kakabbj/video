// KHO NHÂN VẬT: thêm kiểu tóc, trang phục, nét mặt và danh sách vai. Nạp sau nhan_vat.js
const KHO = [
  ['HIỆN ĐẠI · NAM', [
    ['tong_tai', 'Tổng tài', { ao: '#23283a', quan: '#1b1f2d', toc: 'nguoc', do: 'vest', cavat: '#7a1622' }, 'lanh'],
    ['thieu_gia', 'Thiếu gia ăn chơi', { ao: '#f3efe6', quan: '#e4ddcf', toc: 'roi', mau: '#c98a3a', do: 'vestmo', so: '#c3283a', giay: '#6b3d22' }, 'vua'],
    ['chang_re', 'Chàng rể bị khinh', { ao: '#8fa3b8', quan: '#4a5160', toc: 'nam', mau: '#2a2320', do: 'tapde', td: '#d9b36a' }, 'thuong'],
    ['tro_ly', 'Trợ lý', { ao: '#7d8798', quan: '#4a5160', toc: 'nam', do: 'vest', cavat: '#2f62b0', kinh: 1 }, 'n'],
    ['ve_si', 'Vệ sĩ', { ao: '#17171c', quan: '#111116', toc: 'cua', do: 'vest', cavat: '#17171c', kinhden: 1, tai: 1, to: 1.14 }, 'lanh'],
    ['quan_gia', 'Quản gia', { ao: '#2b2b33', quan: '#1c1c22', toc: 'nguoc', mau: '#a9a59d', do: 'vestno', gang: '#fff', ria: '#a9a59d' }, 'n'],
    ['lao_gia', 'Lão gia chủ tịch', { da: '#f6dfc6', ao: '#6b1d25', quan: '#2b2430', toc: 'hoi', do: 'tau', rau: 1, gay: 1 }, 'gian'],
    ['bac_si', 'Bác sĩ', { ao: '#fbfbf8', quan: '#4a5a6c', toc: 'nam', do: 'blouse', kinh: 1 }, 'n'],
    ['dai_ca', 'Đại ca xã hội', { ...AI.chuno, bung: 1.32 }, 'gian'],
  ]],
  ['DU HỌC', [
    ['dhs_nam', 'Du học sinh nam', { ao: '#e07b39', quan: '#3f5680', toc: 'roi', mau: '#231d1b', do: 'hoodie', balo: '#2f6f73', giay: '#f4f4f0' }, 'n'],
    ['dhs_nu', 'Du học sinh nữ', { nu: 1, ao: '#f2c14e', quan: '#4f6fa3', toc: 'duoi', do: 'hoodie', balo: '#c65b6b', giay: '#f4f4f0' }, 'n'],
    ['dhs_nam_nha', 'Du học sinh nam ở phòng', { ao: '#e07b39', quan: '#3f5680', toc: 'roi', mau: '#231d1b', do: 'hoodie', giay: '#f4f4f0' }, 'n'],
    ['dhs_nu_nha', 'Du học sinh nữ ở phòng', { nu: 1, ao: '#f2c14e', quan: '#4f6fa3', toc: 'duoi', do: 'hoodie', giay: '#f4f4f0' }, 'n'],
    ['ban_cung_phong', 'Bạn cùng phòng', { ao: '#5b8f6a', quan: '#4a4a55', toc: 'cua', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['tu_van_vien', 'Anh tư vấn', { ao: '#24458c', quan: '#1f2b44', toc: 'nguoc', do: 'vest', cavat: '#c8202c' }, 'cuoi'],
    ['chu_quan', 'Chủ quán Đài Loan', { ao: '#f3efe6', quan: '#3a3a42', toc: 'nguoc', mau: '#4b4643', do: 'tapde', td: '#c0392b', bung: 1.18, da: '#f8e3cb' }, 'gian'],
    ['bo_que', 'Bố quê', { da: '#efcfa8', ao: '#8b9a7a', quan: '#4a4338', toc: 'nam', mau: '#8d8780', do: 'nut', giay: '#7a4a2a' }, 'thuong'],
  ]],
  ['HIỆN ĐẠI · NỮ', [
    ['nu_ngheo', 'Nữ chính nghèo', { nu: 1, ao: '#a9c3d8', quan: '#4f6fa3', toc: 'duoi', do: 'nut', giay: '#f4f4f0' }, 'thuong'],
    ['nu_lot_xac', 'Nữ chính lột xác', { nu: 1, son: '#c8202c', ao: '#b3162a', vay: '#b3162a', toc: 'xoan', mau: '#2a1a18', do: 'dam', tay0: 1, khuyen: '#ffd24a', giay: '#b3162a' }, 'vua'],
    ['tra_xanh', 'Nữ phụ trà xanh', { nu: 1, son: '#e0607a', ao: '#f7c1d3', vay: '#f7c1d3', toc: 'dai', mau: '#5a3826', do: 'dam', no: '#fff', giay: '#fff' }, 'khoc'],
    ['nu_tong_tai', 'Nữ tổng tài', { nu: 1, son: '#b3162a', ao: '#f4f1ea', quan: '#f0ece2', toc: 'bob', do: 'vestmo', so: '#22222a', giay: '#17171c', khuyen: '#dfe6ee' }, 'lanh'],
    ['me_chong', 'Mẹ chồng phu nhân', { nu: 1, son: '#a3122a', da: '#fbe9d6', ao: '#3b2a55', vay: '#3b2a55', toc: 'bui', mau: '#2b2226', do: 'long', ngoc: 1, khuyen: '#f1eee8', giay: '#1c1c22' }, 'gian'],
    ['co_dau', 'Cô dâu', { nu: 1, son: '#d3405a', ao: '#ffffff', vay: '#ffffff', toc: 'dai', do: 'dam', tay0: 1, voan: 1, xoe: 1, ngoc: 1 }, 'cuoi'],
    ['bao_mau', 'Bảo mẫu', { nu: 1, ao: '#5f7fa8', vay: '#5f7fa8', toc: 'bui', do: 'tapde', td: '#fff', giay: '#222' }, 'n'],
    ['y_ta', 'Y tá', { nu: 1, ao: '#cfe8f2', quan: '#cfe8f2', toc: 'bob', mau: '#3b2a24', do: 'nut', muyta: 1, giay: '#fff' }, 'ngo'],
    ['me_que', 'Mẹ quê', { ...AI.me }, 'cuoi'],
  ]],
  ['TRẺ EM · CAO THỦ', [
    ['be_trai', 'Bé trai thiên tài', { be: .72, ao: '#2f4a7a', quan: '#8a6a45', toc: 'nam', do: 'vest', cavat: '#c8202c' }, 'vua'],
    ['be_gai', 'Bé gái', { be: .7, nu: 1, ao: '#f6c84a', vay: '#f6c84a', toc: 'haibim', do: 'dam', xoe: 1, giay: '#e0607a' }, 'yeu'],
    ['than_y', 'Thần y xuống núi', { ao: '#f3f0e4', vay: '#f3f0e4', vien: '#3f7a5c', toc: 'bui_nam', do: 'bao', gio: 1, giay: '#3b332f' }, 'vua'],
    ['su_phu', 'Sư phụ', { da: '#f6dfc6', ao: '#8fa7b8', vay: '#8fa7b8', vien: '#f4f1ea', toc: 'bui_nam', mau: '#e9e5dd', do: 'bao', rau: 1, giay: '#3b332f' }, 'cuoi'],
    ['chien_than', 'Chiến thần', { ao: '#3d4a37', quan: '#2f3a2b', toc: 'cua', do: 'linh', choang: '#1d231b', seo: 1, giay: '#17130f', to: 1.1 }, 'lanh'],
    ['sat_thu', 'Sát thủ', { ao: '#1c1c22', quan: '#17171c', toc: 'trum', do: 'dai', khau: 1, giay: '#111' }, 'gian'],
    ['bao_ve', 'Bảo vệ', { ao: '#7fa8cf', quan: '#26365a', toc: 'mu', do: 'nut', bung: 1.15 }, 'ngo'],
    ['co_hang_xom', 'Cô hàng xóm', { ...AI.colanh }, 'ngo'],
    ['ong_hang_xom', 'Ông hàng xóm', { ...AI.ongtu }, 'ngo'],
  ]],
  ['CỔ TRANG · XUYÊN KHÔNG', [
    ['hoang_de', 'Hoàng đế', { ao: '#e8b42e', vay: '#e8b42e', vien: '#a8201e', toc: 'vua', do: 'bao', theu: '#a8201e', ria: '#1d1816', rau2: 1 }, 'lanh'],
    ['hoang_hau', 'Hoàng hậu', { nu: 1, son: '#b3162a', ao: '#b01f2e', vay: '#b01f2e', vien: '#e8b42e', toc: 'phuong', do: 'bao', theu: '#e8b42e' }, 'vua'],
    ['vuong_gia', 'Vương gia lạnh lùng', { ao: '#262b4a', vay: '#262b4a', vien: '#9fb2d8', toc: 'dai_nam', do: 'bao' }, 'lanh'],
    ['tieu_thu', 'Tiểu thư xuyên không', { nu: 1, son: '#e0607a', ao: '#bfe0d2', vay: '#eaf5ee', vien: '#6fb39a', toc: 'co_nu', do: 'bao' }, 'soc'],
    ['quy_phi', 'Quý phi độc ác', { nu: 1, son: '#8a1030', ao: '#7a3a8c', vay: '#7a3a8c', vien: '#f0c0e0', toc: 'phuong', do: 'bao', bac: 1 }, 'gian'],
    ['cung_nu', 'Cung nữ', { nu: 1, ao: '#f0a9a0', vay: '#f7d9cf', vien: '#c65a5a', toc: 'haibui', do: 'bao' }, 'thuong'],
    ['thai_giam', 'Thái giám', { ao: '#3c5f6e', vay: '#3c5f6e', vien: '#1c2a32', toc: 'mu_quan', do: 'bao' }, 'cuoi'],
    ['tuong_quan', 'Tướng quân', { ao: '#8d99a8', vay: '#8f2a2a', vien: '#c9d2dc', toc: 'mu_tru', do: 'giap', choang: '#a8201e', to: 1.1 }, 'gian'],
    ['thai_tu', 'Thái tử', { ao: '#f1ead6', vay: '#f1ead6', vien: '#c79a2e', toc: 'bui_nam', do: 'bao', theu: '#c79a2e' }, 'vua'],
  ]],
  ['LỊCH SỬ', [
    ['quan', 'Quan', { ao: '#2e6e5e', vay: '#2e6e5e', vien: '#e8b42e', toc: 'mu_canh_chuon', do: 'bao', theu: '#e8b42e' }, 'binh_tinh'],
    ['dan_thuong', 'Dân thường', { da: '#f3d3ac', ao: '#7a5230', vay: '#6e4a2c', vien: '#4e341e', toc: 'khan_dong', do: 'bao', giay: '#3b332f' }, 'n'],
    ['dan_ba', 'Dân bà', { nu: 1, da: '#f6dfc6', ao: '#6e4a2c', vay: '#2e2a26', vien: '#4e341e', toc: 'bui', mau: '#2b2226', do: 'bao', giay: '#3b332f' }, 'thuong'],
    ['linh', 'Lính', { ao: '#5c6e4e', vay: '#54664a', vien: '#8a2f2a', toc: 'mu_tru', do: 'giap', giao: 1, to: 1.04 }, 'nghiem'],
    ['bo_doi', 'Bộ đội', { da: '#f3d3ac', ao: '#4a6a3a', quan: '#425f34', toc: 'mu_coi', do: 'linh', giay: '#2e2a22', to: 1.03 }, 'kien_quyet'],
  ]],
  ['LỊCH SỬ HOẠT HÌNH', [
    ['bo_doi', 'Bộ đội', { ao: '#4a6b3a', quan: '#3d5a30', toc: 'mu_coi', do: 'linh', giay: '#2e2a24' }, 'gian'],
    ['phao_binh', 'Pháo binh', { ao: '#55703f', quan: '#425c33', toc: 'mu_coi', do: 'linh', giay: '#2e2a24', to: 1.06 }, 'gian'],
    ['chi_huy', 'Chỉ huy', { ao: '#3d5a30', quan: '#33492a', toc: 'mu_coi', do: 'linh', giay: '#17130f', to: 1.08 }, 'lanh'],
    ['bo_doi_nu', 'Nữ bộ đội', { nu: 1, ao: '#4a6b3a', quan: '#3d5a30', toc: 'mu_coi', do: 'linh', giay: '#2e2a24' }, 'cuoi'],
    ['dan_cong', 'Dân công', { ao: '#8a6f4d', quan: '#5c4a33', toc: 'non', do: 'nut', giay: '#caa56a' }, 'cuoi'],
    ['dich', 'Địch', { ao: '#9a8a68', quan: '#7d7057', toc: 'mu_sat', do: 'linh', giay: '#3a332a' }, 'soc'],
    ['tuong_dich', 'Tướng địch', { ao: '#7d7057', quan: '#655a45', toc: 'mu_sat', do: 'linh', giay: '#17130f', bung: 1.18, ria: '#3a332a' }, 'soc'],
  ]],
];
KHO.forEach(([, L]) => L.forEach(([ma, ten, c, e]) => { AI[ma] = { da: '#fdf3e6', giay: '#17171c', ...c, ten, e }; if (AI[ma].tay === undefined) AI[ma].tay = c.tay0 ? 0 : c.do === 'tapde' ? c.ao : c.ao; }));

const _ts = tocSau, _tt = tocTruoc, _mat = mat, _ng = nguoi;
const M = (c, d) => c.mau || d;
tocSau = function (g, k, c = {}) {
  _ts(g, k); const m = M(c, '#211a18');
  if (c.voan) duong(g, 'M-120 -90C-190 40 -200 250 -170 330L170 330C200 250 190 40 120 -90Z', 'rgba(255,255,255,.78)', 6);
  if (k === 'dai' || k === 'co_nu' || k === 'dai_nam') duong(g, 'M-126 -40C-160 70 -150 170 -126 222L126 222C150 170 160 70 126 -40Z', m, 7);
  if (k === 'xoan') duong(g, 'M-122 -40C-176 0 -150 40 -168 80C-184 120 -146 140 -160 180C-150 214 -110 206 -92 190L92 190C110 206 150 214 160 180C146 140 184 120 168 80C150 40 176 0 122 -40Z', m, 7);
  if (k === 'duoi') duong(g, 'M-90 -100C-190 -130 -214 -20 -186 70C-172 30 -150 0 -112 -30Z', m, 7);
  if (k === 'bob' ) duong(g, 'M-124 -40C-152 40 -146 90 -122 112L122 112C146 90 152 40 124 -40Z', m, 7);
  if (k === 'haibim') [-1, 1].forEach(s => { duong(g, `M${s * 112} -20C${s * 176} 10 ${s * 170} 80 ${s * 150} 130C${s * 128} 110 ${s * 116} 60 ${s * 104} 20Z`, m, 7); elip(g, s * 134, 0, 13, 13, '#e0607a', 5); });
  if (k === 'haibui') [-1, 1].forEach(s => elip(g, s * 84, -132, 38, 38, m, 7));
  if (k === 'phuong') { duong(g, 'M-126 -40C-150 40 -140 90 -112 110L112 110C140 90 150 40 126 -40Z', m, 7); elip(g, 0, -150, 74, 56, m, 7); }
  if (k === 'trum') duong(g, 'M-150 110C-184 -110 -80 -176 0 -186C80 -176 184 -110 150 110Z', '#2a2a32', 8);
};
const maiNu = (g, m) => { duong(g, 'M-130 14C-150 -104 -80 -150 0 -146C82 -148 150 -104 130 14C120 -26 92 -60 34 -100C4 -64 -78 -52 -106 -34C-118 -18 -122 0 -130 14Z', m, 6); co(g, -76, -92, -36, -122, 16, -122, 6, 'rgba(255,255,255,.28)'); };
tocTruoc = function (g, k, c = {}) {
  const m = M(c, '#211a18'); if (['vuot', 'bui', 'hoi', 'troc', 'non'].includes(k)) { _tt(g, k); }
  if (k === 'nam') { if (c.mau) { duong(g, 'M-130 6C-150 -110 -80 -152 4 -148C92 -148 146 -100 128 6C118 -10 112 -34 108 -52L-100 -50C-112 -32 -118 -12 -130 6Z', m, 6); co(g, -60, -48, -40, -80, -16, -100, 6, '#6d5f57'); co(g, 30, -50, 48, -78, 66, -92, 6, '#6d5f57'); } else _tt(g, k); }
  if (k === 'nguoc') { duong(g, 'M-128 -6C-146 -120 -70 -164 10 -160C92 -160 146 -110 128 -6C118 -44 100 -84 70 -98C20 -84 -50 -84 -86 -92C-104 -72 -118 -40 -128 -6Z', m, 6);[-70, -30, 12, 52].forEach(x => co(g, x, -92, x - 8, -126, x + 14, -150, 5, 'rgba(255,255,255,.3)')); }
  if (k === 'roi') { duong(g, 'M-130 0C-160 -100 -96 -150 -60 -146C-50 -176 -10 -180 4 -158C34 -182 74 -168 74 -146C130 -140 150 -70 128 -4C112 -20 110 -44 98 -60C86 -46 70 -46 58 -72C44 -48 14 -44 -4 -74C-20 -44 -50 -40 -62 -66C-80 -40 -104 -42 -110 -20Z', m, 6); co(g, -60, -110, -30, -134, 0, -128, 6, 'rgba(255,255,255,.4)'); }
  if (k === 'cua') { duong(g, 'M-124 -26C-126 -108 -66 -138 0 -138C70 -138 126 -108 122 -26C112 -70 80 -96 0 -98C-80 -96 -112 -70 -124 -26Z', '#2b2624', 6); }
  if (['dai', 'xoan', 'duoi', 'haibim', 'haibui', 'co_nu', 'phuong'].includes(k)) maiNu(g, m);
  if (k === 'bob') { duong(g, 'M-132 60C-156 -100 -84 -150 0 -146C84 -150 156 -100 132 60C116 40 112 0 104 -46L-100 -46C-112 0 -116 40 -132 60Z', m, 6);[-54, -10, 40].forEach(x => co(g, x, -46, x + 4, -74, x + 14, -96, 5, 'rgba(255,255,255,.25)')); }
  if (k === 'bui_nam' || k === 'dai_nam') { elip(g, 0, -164, 34, 34, m, 7); duong(g, 'M-128 0C-146 -110 -70 -150 0 -146C76 -150 146 -110 128 0C116 -40 96 -84 40 -96L0 -84L-40 -96C-96 -84 -116 -40 -128 0Z', m, 6); duong(g, 'M-26 -150h52v-20h-52z', c.vien || '#c79a2e', 5); if (k === 'dai_nam') [-1, 1].forEach(s => duong(g, `M${s * 118} -40C${s * 138} 30 ${s * 132} 90 ${s * 124} 140C${s * 108} 100 ${s * 110} 30 ${s * 104} -40Z`, m, 6)); }
  if (k === 'co_nu') { elip(g, -40, -158, 32, 26, m, 7, -.3); elip(g, 40, -158, 32, 26, m, 7, .3); [[-62, -118], [62, -118]].forEach(([x, y]) => { for (let i = 0; i < 5; i++) elip(g, x + Math.cos(i * 1.257) * 11, y + Math.sin(i * 1.257) * 11, 8, 8, '#f7a8b8', 3); elip(g, x, y, 6, 6, '#ffd93b'); }); }
  if (k === 'haibui') [-1, 1].forEach(s => elip(g, s * 84, -108, 10, 10, '#c65a5a', 4));
  if (k === 'phuong') { const v = c.bac ? '#dfe3ee' : '#ffcf33', r = c.bac ? '#b06ad0' : '#d3222f'; duong(g, 'M-96 -116L-112 -176L-62 -150L-34 -206L0 -160L34 -206L62 -150L112 -176L96 -116Q0 -142 -96 -116Z', v, 6); [-62, 0, 62].forEach(x => elip(g, x, -142, 9, 9, r, 4)); [-1, 1].forEach(s => { g.lineWidth = 4; g.strokeStyle = v; g.beginPath(); g.moveTo(s * 104, -120); g.lineTo(s * 142, -40); g.stroke(); elip(g, s * 142, -34, 8, 11, r, 4); }); }
  if (k === 'vua') { duong(g, 'M-128 -4C-140 -80 -110 -120 -90 -126L90 -126C110 -120 140 -80 128 -4C114 -50 100 -86 80 -92L-80 -92C-100 -86 -114 -50 -128 -4Z', m, 6); duong(g, 'M-84 -108L-70 -176L70 -176L84 -108Z', '#ffcf33', 7); elip(g, 0, -140, 14, 14, '#d3222f', 5); duong(g, 'M-150 -196L150 -196L138 -172L-138 -172Z', '#17130f', 6); for (let i = 0; i < 7; i++) { const x = -126 + i * 42; g.lineWidth = 3; g.strokeStyle = '#ffcf33'; g.beginPath(); g.moveTo(x, -172); g.lineTo(x, -128); g.stroke(); for (let j = 0; j < 3; j++) elip(g, x, -162 + j * 16, 5, 5, j % 2 ? '#fff' : '#d3222f', 2); } }
  if (k === 'mu_canh_chuon') { duong(g, 'M-128 -30C-120 -76 -80 -100 0 -102C80 -100 120 -76 128 -30L112 -86L-112 -86Z', m, 6); duong(g, 'M-104 -78Q0 -104 104 -78L88 -168Q0 -190 -88 -168Z', '#1e2a26', 7); [-1, 1].forEach(s => { duong(g, `M${s * 92} -120C${s * 168} -150 ${s * 196} -128 ${s * 188} -96C${s * 150} -104 ${s * 118} -100 ${s * 96} -96Z`, '#1e2a26', 6); }); elip(g, 0, -128, 14, 14, '#e8b42e', 5); duong(g, 'M-88 -84Q0 -104 88 -84', 0, 8, '#e8b42e'); }
  if (k === 'khan_dong') { duong(g, 'M-128 -18C-138 -92 -76 -132 0 -130C76 -132 138 -92 128 -18C112 -56 76 -82 0 -84C-76 -82 -112 -56 -128 -18Z', m, 6); duong(g, 'M-124 -66Q0 -104 124 -66L118 -96Q0 -132 -118 -96Z', '#2e2620', 7); duong(g, 'M-118 -84Q0 -118 118 -84', 0, 7, '#57493a'); elip(g, 0, -104, 12, 10, '#3a2f26', 5); }
  if (k === 'mu_coi') { duong(g, 'M-128 -22C-136 -84 -80 -118 0 -118C80 -118 136 -84 128 -22C110 -52 70 -74 0 -76C-70 -74 -110 -52 -128 -22Z', m, 6); duong(g, 'M-106 -72C-100 -152 -52 -186 0 -186C52 -186 100 -152 106 -72Q0 -96 -106 -72Z', '#7a8a52', 7); duong(g, 'M-168 -58Q0 -92 168 -58Q168 -34 120 -40Q0 -62 -120 -40Q-168 -34 -168 -58Z', '#66754a', 7); elip(g, 0, -128, 13, 13, '#d3222f', 5); }
  if (k === 'mu_quan') { duong(g, 'M-128 -44C-120 -80 -90 -96 0 -98C90 -96 120 -80 128 -44L118 -104L-118 -104Z', m, 6); duong(g, 'M-122 -84Q0 -118 122 -84L104 -186Q0 -204 -104 -186Z', '#1c2a32', 7); elip(g, 0, -136, 15, 15, '#4fc0a0', 5); }
  if (k === 'mu_tru') { duong(g, 'M-138 20C-156 -120 -70 -160 0 -160C70 -160 156 -120 138 20L108 6C112 -50 96 -76 60 -80L0 -62L-60 -80C-96 -76 -112 -50 -108 6Z', '#aab4c0', 8); duong(g, 'M-12 -158L0 -200L12 -158Z', '#e8b42e', 6); duong(g, 'M0 -196C40 -250 90 -230 96 -190C70 -206 40 -196 0 -186Z', '#d3222f', 6); elip(g, 0, -106, 14, 18, '#e8b42e', 5); }
  if (k === 'trum') duong(g, 'M-134 60C-160 -96 -80 -158 0 -162C80 -158 160 -96 134 60C120 -40 90 -78 0 -84C-90 -78 -120 -40 -134 60Z', '#2a2a32', 8);
  if (k === 'mu') { duong(g, 'M-124 -20C-124 -60 -112 -78 -100 -84L100 -84C112 -78 124 -60 124 -20L108 -70L-108 -70Z', '#2a2320', 5); duong(g, 'M-122 -74Q-128 -160 0 -166Q128 -160 122 -74Z', '#26365a', 7); duong(g, 'M-116 -78Q20 -104 150 -62Q90 -50 -116 -62Z', '#17203a', 6); elip(g, 8, -124, 17, 17, '#ffcf33', 5); }
  if (k === 'mu_coi') { duong(g, 'M-132 -52Q-138 -150 0 -158Q138 -150 132 -52Q66 -78 0 -78Q-66 -78 -132 -52Z', '#4a6b3a', 7); duong(g, 'M-150 -52Q0 -86 150 -52Q150 -34 128 -36Q0 -62 -128 -36Q-150 -34 -150 -52Z', '#3d5a30', 6); g.save(); g.translate(0, -112); g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 11 : 26, a = i / 10 * TAU - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = '#ffd93b'; g.fill(); g.lineWidth = 4; g.strokeStyle = DEN; g.stroke(); g.restore(); }
  if (k === 'mu_sat') { duong(g, 'M-134 -46Q-140 -148 0 -156Q140 -148 134 -46Q70 -72 0 -72Q-70 -72 -134 -46Z', '#6b6f66', 7); duong(g, 'M-152 -46Q0 -78 152 -46Q152 -28 130 -30Q0 -56 -130 -30Q-152 -28 -152 -46Z', '#565a51', 6); co(g, -70, -120, 0, -140, 70, -120, 6, '#8a8f84'); }
  if (c.muyta) { duong(g, 'M-66 -116L-54 -170Q0 -184 54 -170L66 -116Q0 -134 -66 -116Z', '#fff', 6); g.fillStyle = '#d3222f'; g.fillRect(-6, -164, 12, 34); g.fillRect(-17, -153, 34, 12); }
  if (c.voan) { duong(g, 'M-72 -120Q0 -158 72 -120L58 -150L34 -138L0 -168L-34 -138L-58 -150Z', '#eef3f8', 5); [-34, 0, 34].forEach(x => elip(g, x, -138, 5, 5, '#8fd0f5', 2)); }
};
mat = function (g, e, m, c, t) {
  const L = { x: -26, y: -12 }, R = { x: 62, y: -12 };
  if (e === 'lanh' && !c.kinhden) { // lạnh lùng
    g.save(); g.translate(20, 6); for (const p of [{ x: -46, y: -16 }, { x: 42, y: -16 }]) { g.save(); g.beginPath(); g.rect(p.x - 40, p.y - 8, 80, 40); g.clip(); elip(g, p.x, p.y, 27, 19, '#fff', 6); elip(g, p.x + 2, p.y + 2, 11, 12, DEN); elip(g, p.x - 2, p.y - 2, 3.5, 3.5, '#fff'); g.restore(); co(g, p.x - 32, p.y - 5, p.x, p.y - 14, p.x + 32, p.y - 5, 10); } co(g, -82, -56, -50, -58, -16, -38, 16); co(g, 80, -56, 48, -58, 14, -38, 16); co(g, 4, 2, 20, 26, 2, 30, 7); if (m < .12) co(g, -18, 62, 6, 58, 30, 62, 9); g.restore(); if (m >= .12) _mieng(g, m); 
  } else if (e === 'khoc' || e === 'yeu' ) {
    g.save(); g.translate(20, 6); const y = e === 'yeu'; for (const x of [-46, 42]) { elip(g, x, -18, 27, 30, '#fff', 6); elip(g, x + 2, -14, 18, 21, DEN); elip(g, x - 5, -23, 7, 8, '#fff'); elip(g, x + 8, -6, 4, 4, '#fff'); if (!y) { duong(g, `M${x - 14} 14C${x - 18} 50 ${x - 14} 84 ${x - 12} 100L${x + 10} 100C${x + 12} 80 ${x + 14} 44 ${x + 12} 14Z`, '#8fd0f5', 4); } } if (y) { co(g, -76, -62, -48, -76, -20, -64, 9); co(g, 18, -64, 44, -76, 72, -62, 9); } else { co(g, -80, -46, -50, -72, -20, -74, 11); co(g, 18, -74, 46, -72, 76, -46, 11); } co(g, 4, 4, 18, 24, 2, 28, 6); if (m < .12) y ? co(g, -16, 54, 6, 74, 28, 54, 8) : co(g, -20, 68, 6, 46, 32, 68, 9); g.globalAlpha = .45; elip(g, -76, 26, 20, 12, '#f08a7c'); elip(g, 74, 26, 20, 12, '#f08a7c'); g.globalAlpha = 1; g.restore(); if (m >= .12) _mieng(g, m);
  } else if (['binh_tinh', 'kien_quyet', 'nghiem', 'xuc_dong', 'tu_hao', 'lo_lang'].includes(e)) {
    g.save(); g.translate(20, 6);
    const mat_ = (x, a, b, dx = 3, dy = 1) => { elip(g, x, -18, a, b, '#fff', 6); elip(g, x + dx, -18 + dy, 10, 11, DEN); elip(g, x + dx - 3, -22 + dy, 3.5, 3.5, '#fff'); };
    const mui_ = () => co(g, 4, 2, 20, 26, 2, 30, 7);
    if (e === 'binh_tinh') { mat_(-46, 23, 20); mat_(42, 23, 20); co(g, -78, -56, -48, -64, -18, -56, 10); co(g, 16, -56, 44, -64, 74, -56, 10); mui_(); if (m < .12) co(g, -16, 62, 6, 68, 28, 60, 8); }
    if (e === 'kien_quyet') { mat_(-46, 24, 19, 5, 0); mat_(42, 24, 19, 5, 0); duong(g, 'M-82 -58L-16 -40L-18 -54L-78 -72Z', DEN); duong(g, 'M80 -58L14 -40L16 -54L76 -72Z', DEN); mui_(); if (m < .12) co(g, -18, 64, 6, 62, 30, 64, 10); }
    if (e === 'nghiem') { mat_(-46, 23, 18); mat_(42, 23, 18); co(g, -80, -52, -48, -60, -16, -48, 13); co(g, 14, -48, 44, -60, 76, -52, 13); mui_(); if (m < .12) co(g, -16, 64, 6, 62, 28, 64, 9); }
    if (e === 'xuc_dong') { mat_(-46, 25, 27, 2, 3); mat_(42, 25, 27, 2, 3); co(g, -78, -50, -48, -72, -18, -68, 10); co(g, 16, -68, 44, -72, 74, -50, 10); mui_(); duong(g, 'M-58 16C-62 44 -60 66 -58 78L-42 78C-42 58 -42 36 -44 16Z', '#8fd0f5', 4); g.globalAlpha = .4; elip(g, -74, 28, 19, 11, '#f08a7c'); elip(g, 72, 28, 19, 11, '#f08a7c'); g.globalAlpha = 1; if (m < .12) co(g, -14, 66, 6, 54, 26, 66, 8); }
    if (e === 'tu_hao') { mat_(-46, 24, 21, 4, -2); mat_(42, 24, 21, 4, -2); co(g, -78, -62, -48, -72, -18, -62, 10); co(g, 16, -62, 44, -72, 74, -62, 10); mui_(); if (m < .12) co(g, -20, 56, 6, 74, 34, 54, 9); }
    if (e === 'lo_lang') { mat_(-46, 25, 26, 5, 3); mat_(42, 25, 26, 5, 3); co(g, -80, -46, -48, -68, -18, -66, 11); co(g, 16, -66, 44, -68, 76, -46, 11); mui_(); duong(g, 'M92 -64C82 -46 82 -34 92 -34C102 -34 102 -46 92 -64Z', '#8fd0f5', 4); if (m < .12) co(g, -14, 68, 6, 56, 26, 68, 8); }
    g.restore(); if (m >= .12) _mieng(g, m);
  } else _mat(g, e, m, c, t);
  if (c.nu && !['cuoi'].includes(e)) { for (const [x, s] of [[-26, -1], [62, 1]]) { co(g, x + s * 24, -18, x + s * 34, -24, x + s * 44, -38, 8); co(g, x + s * 26, -10, x + s * 38, -12, x + s * 46, -22, 7); } }
  if (c.son && m < .12 && ['lanh', 'n', 'vua', 'thuong'].includes(e)) { const v = e === 'vua' ? 4 : 0; duong(g, `M8 ${68 - v}Q18 ${60 - v} 26 ${65 - v}Q34 ${60 - v} 44 ${66 - v * 2}Q26 ${82 - v} 8 ${68 - v}Z`, c.son, 3); }
  if (c.khau) { duong(g, 'M-104 22Q20 6 122 20L100 84Q20 128 -76 92Z', '#2a2a32', 7); co(g, -60, 46, 20, 34, 96, 44, 5, '#4a4a55'); }
  if (c.ria) duong(g, 'M-22 50C-4 34 14 38 24 44C34 38 52 34 70 50C52 54 38 52 24 50C10 52 -4 54 -22 50Z', c.ria, 4); if (c.not !== undefined) elip(g, [-58, 66, 38][c.not], [38, 30, 52][c.not], 5, 5, '#3a2a20');
  if (c.seo) { co(g, 74, -62, 66, -30, 84, 30, 9, '#c2604f'); co(g, 64, -10, 74, -14, 86, -16, 5, '#c2604f'); }
};
function _mieng(g, m) { g.save(); g.translate(20, 6); const b = 6 + 28 * m; g.beginPath(); g.ellipse(6, 62, 27, b, 0, 0, TAU); g.fillStyle = '#5d1420'; g.fill(); g.save(); g.clip(); elip(g, 8, 62 + b * .95, 20, b * .6, '#e0616b'); g.fillStyle = '#fff'; g.fillRect(-21, 62 - b, 54, Math.min(9, b * .45)); g.restore(); g.beginPath(); g.ellipse(6, 62, 27, b, 0, 0, TAU); g.lineWidth = 6; g.strokeStyle = DEN; g.stroke(); g.restore(); }
function aoThem(g, c, bung) { // chạy khi đã cắt theo thân
  const V = c.vien || '#fff', cx = 6;
  if (c.do === 'vestmo') { duong(g, 'M-26 -224L6 -110L40 -224Z', c.so, 5); duong(g, 'M-10 -224L6 -180L24 -224Z', c.da, 4); duong(g, 'M6 -112L6 -70', 0, 5); co(g, -30, -214, -20, -160, 4, -112, 6); co(g, 44, -214, 34, -160, 8, -112, 6); }
  if (c.do === 'vestno') { duong(g, 'M-24 -224L6 -120L36 -224Z', '#fff', 5); duong(g, 'M6 -196L-16 -208L-16 -184ZM6 -196L28 -208L28 -184Z', '#17171c', 4); duong(g, 'M6 -120L6 -70', 0, 5); [-108, -92].forEach(y => elip(g, 16, y, 4, 4, '#e9c25a')); }
  if (c.do === 'tapde') { duong(g, 'M-16 -222L6 -198L28 -222', 0, 5); duong(g, 'M-34 -178L46 -178L56 -60L-46 -60Z', c.td, 6); duong(g, 'M-34 -178L-26 -222M46 -178L36 -222', 0, 7); duong(g, 'M-14 -132h40v30h-40z', 0, 4); }
  if (c.do === 'hoodie') { duong(g, 'M-50 -222Q6 -176 58 -222L50 -204Q6 -158 -42 -204Z', c.ao, 5); duong(g, 'M-6 -186L-8 -150', 0, 5, '#fff'); duong(g, 'M20 -186L22 -150', 0, 5, '#fff'); duong(g, 'M-30 -118L40 -118L52 -84L-42 -84Z', 0, 5); if (c.balo) { duong(g, 'M-46 -224L-52 -110', 0, 17); duong(g, 'M-46 -224L-52 -110', 0, 9, c.balo); duong(g, 'M54 -224L58 -110', 0, 17); duong(g, 'M54 -224L58 -110', 0, 9, c.balo); } }
  if (c.do === 'tau') { duong(g, 'M6 -222L6 -70', 0, 5); [-190, -160, -130, -100].forEach(y => duong(g, `M-10 ${y}h32`, 0, 6, '#e8b42e')); g.globalAlpha = .35; [[-34, -150], [44, -120], [-30, -100]].forEach(([x, y]) => { elip(g, x, y, 15, 15, '#e8b42e'); elip(g, x, y, 8, 8, c.ao); }); g.globalAlpha = 1; }
  if (c.do === 'blouse') { duong(g, 'M-20 -222L6 -150L32 -222Z', '#8fc4d8', 5); duong(g, 'M6 -150L6 -70', 0, 5); duong(g, 'M24 -130h28v26h-28z', 0, 4); duong(g, 'M-22 -214C-30 -150 -6 -140 -4 -124', 0, 6, '#33414f'); elip(g, -4, -118, 9, 9, '#aeb8c2', 4); }
  if (c.do === 'dam') { if (c.tay0) { duong(g, 'M-70 -230L-70 -178Q-30 -196 6 -172Q42 -196 76 -178L76 -230Z', c.da, 6); } else duong(g, 'M-24 -226Q6 -178 36 -226Z', c.da, 5); duong(g, 'M-70 -104Q6 -90 76 -104', 0, 9, 'rgba(0,0,0,.22)'); if (c.no) duong(g, 'M6 -166L-20 -180L-20 -152ZM6 -166L32 -180L32 -152Z', c.no, 5); }
  if (c.do === 'long') { duong(g, 'M-24 -226L6 -160L36 -226Z', c.da, 5); duong(g, 'M-24 -226L6 -160L36 -226', 0, 13, '#ffcf33'); duong(g, 'M6 -158L6 -100', 0, 4); elip(g, -34, -170, 9, 9, '#4fc0a0', 4); duong(g, 'M-70 -96Q6 -84 76 -96', 0, 8, '#ffcf33'); }
  if (c.do === 'linh') { duong(g, 'M-20 -222L6 -186L32 -222', 0, 6); duong(g, 'M6 -186L6 -70', 0, 5); [[-32, -164], [42, -164]].forEach(([x, y]) => duong(g, `M${x - 15} ${y}h30v26h-30z`, 0, 5)); ['#d3222f', '#ffcf33', '#5fa8d8'].forEach((m, i) => { g.fillStyle = m; g.fillRect(29 + i * 9, -182, 8, 10); }); duong(g, 'M-80 -100h170v18h-170z', '#17130f'); duong(g, 'M-6 -102h26v22h-26z', '#e8b42e', 4); }
  if (c.do === 'dai') { duong(g, 'M6 -222L6 -70', 0, 5, '#4a4a55'); duong(g, 'M-60 -212L58 -100', 0, 13, '#4a3a30'); duong(g, 'M-80 -100h170v16h-170z', '#4a3a30', 4); }
  if (c.do === 'bao') { duong(g, 'M-30 -230L10 -120L44 -230Z', '#fffdf6', 5); duong(g, 'M-36 -226L18 -104', 0, 20); duong(g, 'M-36 -226L18 -104', 0, 12, V); duong(g, 'M48 -226L4 -122', 0, 20); duong(g, 'M48 -226L4 -122', 0, 12, V); duong(g, 'M-90 -112h190v30h-190z', V, 5); elip(g, 6, -97, 10, 10, '#4fc0a0', 4); if (c.theu) [-46, 56].forEach(x => { elip(g, x, -150, 15, 15, c.theu, 3); elip(g, x, -150, 8, 8, c.ao, 2); }); }
  if (c.do === 'giap') { for (let y = -196; y < -80; y += 22) for (let x = -72 + ((y / 22) % 2 ? 11 : 0); x < 84; x += 22) duong(g, `M${x} ${y}h20v12q-10 12 -20 0z`, '#a5b0bd', 3); elip(g, 6, -158, 24, 24, '#e8b42e', 6); elip(g, 6, -158, 11, 11, '#a8201e', 4); duong(g, 'M-90 -104h190v22h-190z', '#6b2a1f', 5); }
  if (c.ngoc) for (let i = 0; i < 9; i++) elip(g, -30 + i * 9, -204 + Math.sin(i / 8 * Math.PI) * 24, 6, 6, '#fff', 3);
}
// LÍNH TRƯỞNG THÀNH nghiêng người (tỷ lệ ~5,7 đầu, nhìn nghiêng): kéo pháo/đào hầm/xung phong/cắm cờ/bắn/vác đạn.
// Cùng gốc bàn chân, cao ~475 như nhân vật thường để máy quay/phụ đề không đổi.
function veLinh(g, ten, p, c) {
  const t = p.t || 0, s = (p.s || 1) * (c.to || 1), hd = p.hanhDong || '', e = p.e || 'n', m = p.m || 0;
  const ao = c.ao, quan = c.quan || mauDam(ao, .8), da = c.da && c.da !== '#fdf3e6' ? c.da : '#f0c49c';
  g.save(); g.translate(p.x, p.y);
  if (!p.bay) { g.globalAlpha = .3; elip(g, 0, 5, 86 * s, 14 * s, '#000'); g.globalAlpha = 1; }
  g.scale(s * (p.lat ? -1 : 1), s);
  const di = p.di || 0, w = di ? Math.sin(t * di) : 0;
  g.translate(0, di ? -Math.abs(Math.cos(t * di)) * 6 : Math.sin(t * 1.8) * 1.4);
  let lean = p.nghieng || 0;
  if (hd === 'kéo pháo') lean = .38 + Math.sin(t * 2.6) * .05;
  else if (hd === 'đẩy pháo') lean = .38 + Math.sin(t * 2.6) * .04;
  else if (hd === 'đào hầm') lean = .42 + Math.sin(t * 3.4) * .08;
  else if (['chạy', 'xung phong', 'chạy tới', 'chạy ra'].includes(hd)) lean = .26;
  else if (hd === 'cắm cờ' || hd === 'hô vang') lean = -.05;
  else if (hd === 'bắn súng') lean = .12;
  else if (hd === 'vác đạn') lean = .17;
  const hipY = -232, shY = -356;
  // ---- chân dài, bước/choãi theo hành động
  let f1, f2;
  if (hd === 'kéo pháo' || hd === 'đẩy pháo') { const st = Math.sin(t * 5.2) * 15; f1 = [66 + st, 0]; f2 = [-82 - st, 0]; }
  else if (hd === 'đào hầm') { f1 = [60, 0]; f2 = [-54, 0]; }
  else if (di) { f1 = [w * 76, -Math.max(0, w) * 22]; f2 = [-w * 76, -Math.max(0, -w) * 22]; }
  else if (hd === 'cắm cờ' || hd === 'hô vang' || hd === 'bắn súng') { f1 = [46, 0]; f2 = [-40, 0]; }
  else { f1 = [30, 0]; f2 = [-27, 0]; }
  const chan = (f, mau) => {
    const kx = (f[0] - 2) / 2 + 20, ky = hipY / 2 - 4;
    g.lineCap = g.lineJoin = 'round';
    for (const [wd, cl] of [[43, DEN], [32, mau]]) { g.lineWidth = wd; g.strokeStyle = cl; g.beginPath(); g.moveTo(-2, hipY + 6); g.lineTo(kx, ky); g.lineTo(f[0], f[1] - 14); g.stroke(); }
    duong(g, `M${f[0] - 17} ${f[1] - 22}L${f[0] + 13} ${f[1] - 22}Q${f[0] + 38} ${f[1] - 16} ${f[0] + 36} ${f[1] - 2}L${f[0] - 19} ${f[1] - 2}Q${f[0] - 23} ${f[1] - 14} ${f[0] - 17} ${f[1] - 22}Z`, c.giay || '#2e2a22', 5);
  };
  chan(f2, mauDam(quan, .78)); chan(f1, quan);
  // ---- thân + đầu + tay, xoay quanh hông theo độ ngả
  g.save(); g.translate(0, hipY); g.rotate(lean); g.translate(0, -hipY);
  if (ten !== 'dan_cong') { // ba lô sau lưng
    duong(g, 'M-64 -348Q-70 -290 -62 -238L-30 -238Q-38 -296 -32 -348Z', mauDam(ao, .72), 6);
    duong(g, 'M-62 -318L-34 -318', 0, 6, mauDam(ao, .5));
    elip(g, -48, -262, 15, 20, mauDam(ao, .6), 4);
  }
  const than = `M-40 ${shY + 6}Q0 ${shY - 14} 44 ${shY + 4}Q50 -296 37 ${hipY + 10}L-35 ${hipY + 10}Q-48 -296 -40 ${shY + 6}Z`;
  duong(g, than, gradDoc(g, 0, shY, 0, hipY, ao), 6);
  g.save(); g.clip(new Path2D(than));
  g.globalAlpha = .22; duong(g, `M14 ${shY}L52 ${shY}L44 ${hipY + 12}L16 ${hipY + 12}Z`, '#000'); g.globalAlpha = 1; // bóng một bên thân
  duong(g, `M-4 ${shY + 2}L16 ${shY + 34}L36 ${shY + 2}`, 0, 6, mauDam(ao, .55)); // cổ áo
  duong(g, `M16 ${shY + 34}L16 ${hipY - 8}`, 0, 5, mauDam(ao, .55));
  [-312, -282].forEach(y => { duong(g, `M-24 ${y}h30v24h-30z`, 0, 4, mauDam(ao, .6)); duong(g, `M22 ${y}h26v24h-26z`, 0, 4, mauDam(ao, .6)); });
  if (c.do === 'linh') ['#d3222f', '#ffcf33', '#5fa8d8'].forEach((cl, i) => { g.fillStyle = cl; g.fillRect(24 + i * 9, shY + 40, 8, 10); });
  g.restore();
  duong(g, `M-34 ${hipY - 14}L36 ${hipY - 14}L35 ${hipY + 8}L-33 ${hipY + 8}Z`, '#26221c', 5); // thắt lưng
  duong(g, `M8 ${hipY - 12}h20v18h-20z`, '#c9a227', 4);
  // tay: vai -> khuỷu -> bàn tay nắm
  const tay = (vx, vy, hx, hy, mau) => {
    const ex = (vx + hx) / 2 + (hy < vy - 60 ? 26 : -14), ey = (vy + hy) / 2 + (hy < vy - 60 ? 6 : 30);
    g.lineCap = g.lineJoin = 'round';
    for (const [wd, cl] of [[34, DEN], [25, mau]]) { g.lineWidth = wd; g.strokeStyle = cl; g.beginPath(); g.moveTo(vx, vy); g.lineTo(ex, ey); g.lineTo(hx, hy); g.stroke(); }
    elip(g, hx, hy, 14, 13, DEN); elip(g, hx, hy, 10.5, 9.5, da);
    return [hx, hy];
  };
  const heave = Math.sin(t * 2.6) * 11, swing = Math.sin(t * 3.4);
  let hP, hT; // bàn tay trước / sau (toạ độ trong khung thân đã ngả)
  if (hd === 'kéo pháo') { hP = [-90, -330 + heave]; hT = [-76, -294 + heave]; }
  else if (hd === 'đẩy pháo') { hP = [104, -316 + heave * .6]; hT = [92, -282 + heave * .6]; }
  else if (hd === 'đào hầm') { hP = [86 + swing * 26, -282 + swing * 34]; hT = [52 + swing * 20, -322 + swing * 26]; }
  else if (hd === 'bắn súng' || hd === 'xung phong') { hP = [96, -330]; hT = [38, -318]; }
  else if (hd === 'vác đạn') { hP = [52, -416]; hT = [-6, -428]; }
  else if (hd === 'cắm cờ' || hd === 'hô vang') { hP = [72, -472 + Math.sin(t * 5) * 6]; hT = [-30, -258]; }
  else if (hd === 'chỉ tay') { hP = [126, -348]; hT = [-28, -256]; }
  else if (di) { hP = [Math.sin(t * di) * 44, -262]; hT = [-Math.sin(t * di) * 44, -262]; }
  else {
    const tp = p.tayP || [.24, .12], tt = p.tayT || [.24, .12];
    hP = [18 + Math.sin(tp[0]) * 112, shY + 16 + Math.cos(tp[0]) * 112];
    hT = [-16 - Math.sin(tt[0]) * 104, shY + 18 + Math.cos(tt[0]) * 104];
  }
  tay(-14, shY + 18, hT[0], hT[1], mauDam(ao, .8)); // tay sau
  // đạo cụ cầm tay (vẽ trước tay trước để bàn tay nắm lên trên)
  if (hd === 'đào hầm') { // xẻng bổ xuống đất trước mặt, đất văng
    const bx = 168 + swing * 34, by = -196 + swing * 52;
    duong(g, `M${hT[0] - 26} ${hT[1] - 30}L${bx} ${by}`, 0, 17, DEN); duong(g, `M${hT[0] - 26} ${hT[1] - 30}L${bx} ${by}`, 0, 10, '#8a5a2b');
    g.save(); g.translate(bx, by); g.rotate(.7 + swing * .35);
    duong(g, 'M-30 0L30 0L20 74Q0 96 -20 74Z', '#9aa3ad', 6); duong(g, 'M-30 0L30 0L26 26L-26 26Z', '#c3cad2', 4); g.restore();
    for (let i = 0; i < 7; i++) { const k = (t * 1.7 + i / 7) % 1; elip(g, bx - k * 190, by - Math.sin(k * Math.PI) * 150 - 10, 11, 9, '#6b543a'); }
  }
  if (hd === 'bắn súng' || hd === 'xung phong') { // súng trường chĩa trước, giật nhẹ khi bắn
    const giat = hd === 'bắn súng' ? Math.abs(Math.sin(t * 11)) * 5 : 0;
    g.save(); g.translate(-giat, 0); g.rotate(hd === 'xung phong' ? -.06 : 0);
    duong(g, 'M-46 -306L58 -330L62 -312L-30 -288Z', '#6b4a2a', 6); // báng gỗ
    duong(g, 'M48 -334L196 -348L196 -334L52 -318Z', '#33363d', 5); // nòng
    duong(g, 'M120 -342L138 -362L150 -358L136 -338Z', '#33363d', 4);
    if (hd === 'xung phong') duong(g, 'M196 -348L238 -352L198 -336Z', '#c9d2dc', 4); // lưỡi lê
    if (hd === 'bắn súng' && Math.sin(t * 11) > .72) { duong(g, 'M200 -352L252 -342L202 -330L226 -341Z', '#ffd93b', 4); elip(g, 208, -341, 15, 11, '#ff9a2e'); }
    g.restore();
  }
  if (hd === 'vác đạn') { // quả đạn pháo trên vai
    g.save(); g.translate(22, -428); g.rotate(-.5);
    duong(g, 'M-72 -21L34 -21Q78 -14 92 0Q78 14 34 21L-72 21Q-84 0 -72 -21Z', '#4a5540', 6);
    duong(g, 'M-72 -21L-52 -21L-52 21L-72 21Z', '#c9a227', 4); duong(g, 'M18 -21L30 -21L30 21L18 21Z', '#39462f', 3);
    g.restore();
  }
  // ---- đầu nhỏ, mặt nghiêng
  g.save(); g.translate(8, shY - 6); g.rotate((p.dau || 0) + (hd === 'kéo pháo' ? .16 : hd === 'cắm cờ' ? -.12 : 0));
  duong(g, 'M-14 -34L16 -34L18 6L-12 6Z', mauDam(da, .92), 5); // cổ
  if (c.nu) elip(g, -38, -52, 17, 20, '#2b2226', 5); // búi tóc sau
  const dauPath = 'M-44 -58C-46 -100 -20 -124 13 -124C43 -124 62 -100 60 -68C59 -55 54 -47 47 -41L56 -33Q58 -25 47 -24L45 -12Q43 3 25 9Q-9 15 -31 2Q-46 -9 -44 -58Z';
  duong(g, dauPath, gradDoc(g, 0, -118, 0, 10, da), 6);
  elip(g, -14, -52, 9, 12, mauDam(da, .94), 4); // tai
  g.globalAlpha = .16; elip(g, 30, -34, 16, 12, '#c2604f'); g.globalAlpha = 1; // má rám nắng
  const soc = e === 'soc', gian = ['gian', 'kien_quyet', 'nghiem'].includes(e) || hd === 'kéo pháo';
  elip(g, 30, -70, soc ? 11 : 9, soc ? 12 : 10, '#fff', 4);
  elip(g, 34, -69, 4.6, 5.2, DEN); elip(g, 32.4, -71.4, 1.7, 1.7, '#fff');
  if (c.nu) co(g, 38, -78, 46, -82, 52, -88, 4.5);
  co(g, 16, gian ? -84 : -88, 32, gian ? -90 : -92, 46, gian ? -80 : -88, 7); // lông mày
  co(g, 44, -58, 52, -46, 42, -42, 5, mauDam(da, .72)); // mũi
  if (m >= .12) { const b = 5 + 13 * m; elip(g, 36, -20, 11, b, '#5d1420', 4); elip(g, 37, -20 + b * .55, 7, b * .45, '#e0616b'); }
  else if (hd === 'kéo pháo' || hd === 'đẩy pháo') { duong(g, 'M24 -27h24v11h-24z', '#fff', 4); duong(g, 'M24 -21.5h24M32 -27v11M40 -27v11', 0, 2.4); } // nghiến răng gồng kéo
  else if (e === 'cuoi' || e === 'tu_hao') co(g, 22, -24, 36, -12, 48, -24, 5.5);
  else if (e === 'khoc' || e === 'thuong') co(g, 24, -14, 36, -24, 47, -15, 5);
  else co(g, 25, -20, 37, -16, 47, -21, 5);
  if (c.ria) duong(g, 'M18 -34Q34 -42 50 -32Q36 -27 24 -29Z', c.ria, 3.5);
  // mũ
  if (c.toc === 'non') {
    duong(g, 'M8 -150L118 -74Q8 -52 -104 -74Z', '#e6cf9a', 6);
    duong(g, 'M8 -150L58 -64M8 -150L-46 -64M8 -150L8 -60', 0, 3.5, '#b3975a');
    elip(g, 8, -150, 13, 9, '#c9a86a', 4);
  } else if (c.toc === 'mu_sat') {
    duong(g, 'M-52 -84Q-50 -132 8 -136Q64 -132 66 -84Q8 -98 -52 -84Z', '#6b6f66', 6);
    duong(g, 'M-64 -84Q8 -102 78 -84Q76 -70 58 -72Q8 -86 -48 -72Q-62 -72 -64 -84Z', '#565a51', 5);
    co(g, -30, -122, 8, -132, 44, -120, 5, '#8a8f84');
  } else { // mũ cối bộ đội
    duong(g, 'M-50 -86Q-46 -136 10 -140Q62 -136 64 -86Q8 -100 -50 -86Z', '#4a6b3a', 6);
    duong(g, 'M-66 -86Q8 -104 78 -86Q78 -71 58 -74Q8 -90 -50 -74Q-64 -73 -66 -86Z', '#3d5a30', 5);
    co(g, -28, -128, 10, -138, 44, -126, 5, '#6d8f52');
    g.save(); g.translate(30, -112); g.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 14, a = i / 10 * TAU - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    g.closePath(); g.fillStyle = '#ffd93b'; g.fill(); g.lineWidth = 3; g.strokeStyle = DEN; g.stroke(); g.restore();
  }
  g.restore(); // đầu
  tay(18, shY + 16, hP[0], hP[1], ao); // tay trước nắm lên trên đạo cụ
  g.restore(); // thân
  g.restore();
}
// bản mở rộng của nguoi(): cùng cách gọi, thêm váy, áo choàng, đạo cụ, cỡ người
const _bienThe = {}; // cùng một kiểu, khác tên -> khác mặt/áo/tóc theo băm tên, tên nào giữ nguyên dáng đó suốt phim
const _bam = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const _doiMau = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return '#' + [f(n >> 16 & 255), f(n >> 8 & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); };
nguoi = function (g, ten, p) {
  const c0 = AI[ten]; let c = c0;
  if ((c0.do === 'linh' || ten === 'dan_cong') && !p.bay) { veLinh(g, ten, p, c0); return; } // lính/dân công: dáng trưởng thành nghiêng người
  if (c0.giao) { const s0 = (p.s || 1) * (c0.to || 1); g.save(); g.translate(p.x + (p.lat ? -102 : 102) * s0, p.y); g.scale(s0 * (p.lat ? -1 : 1), s0); duong(g, 'M0 0L6 -430', 0, 13); duong(g, 'M0 0L6 -430', 0, 7, '#7a4a22'); duong(g, 'M-13 -428L7 -492L20 -426Z', '#c9d2dc', 6); duong(g, 'M-16 -430Q6 -408 24 -428L18 -398Q4 -412 -10 -400Z', '#d3222f', 5); g.restore(); }
  if (p.tenNV && p.tenNV !== c0.ten) {
    const key = ten + '|' + p.tenNV;
    if (!_bienThe[key]) { const h = _bam(p.tenNV), da = ['#fdf3e6', '#fbe9d6', '#f6dfc6', '#f3d3ac', '#eec39a'], toc = ['#211a18', '#2b2226', '#3b2a24', '#4b4643', '#5a4632'];
      c = { ...c0, da: c0.nu ? da[h % 3] : da[h % da.length], mau: c0.mau || toc[(h >>> 3) % toc.length] };
      if (c0.ao && /^#[0-9a-f]{6}$/i.test(c0.ao)) { const bang = ['#2e6e5e', '#7a2e3a', '#33526e', '#5e3a7a', '#8c5a2b', '#3a6e7a', '#6e2e4e', '#44546e']; c.ao = (c0.do === 'bao' && !['hoang_de', 'hoang_hau', 'dan_thuong', 'dan_ba'].includes(ten)) ? bang[h % bang.length] : _doiMau(c0.ao, [.82, .92, 1, 1.1, 1.2][(h >>> 5) % 5]); if (c.vay === c0.ao) c.vay = c.ao; c.tay = c0.tay0 ? 0 : c.ao; }
      if (!c0.nu && !c0.be && h % 3 === 0 && !c.ria) c.ria = toc[(h >>> 7) % toc.length]; if (h % 4 === 1) c.not = (h >>> 13) % 3;
      if (!c0.nu && !c0.be && h % 6 === 0 && !c.kinh && !c.kinhden && !['bao', 'giap'].includes(c0.do)) c.kinh = 1; // cổ trang không đeo kính hiện đại
      c._cao = [.97, 1, 1.03][(h >>> 9) % 3]; c.bung = (c0.bung === 1 ? 1.32 : c0.bung || 1) * [1, 1.07, .94][(h >>> 11) % 3];
      _bienThe[key] = c; } else c = _bienThe[key];
    AI[ten] = c; try { _ng(g, ten, { ...p, s: (p.s || 1) * (c.be || c.to || 1) * (c._cao || 1) }); } finally { AI[ten] = c0; } return;
  }
  _ng(g, ten, { ...p, s: (p.s || 1) * (c.be || c.to || 1) });
};

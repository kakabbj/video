// MÁY ĐỌC KỊCH BẢN: chữ -> cảnh, góc quay, cử chỉ, phụ đề. Dùng nhan_vat.js + kho.js. Khung ngang và dọc dùng chung.
const C = document.getElementById('c'), G = C.getContext('2d', { alpha: false }), BW = 2420, BH = 1351; let W = 1080, H = 1920, NG = 0, VU = 0; // VU: kiểu một người kể, khung dọc, hình nằm giữa hai dải tên phim
const CHU = (s, w = 900) => `${w} ${s}px T`;
const vien = (g, s, x, y, co_, f, w = 14, v = DEN, cn = 'center') => { g.font = CHU(co_); g.textAlign = cn; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = v; g.strokeText(s, x, y); g.fillStyle = f; g.fillText(s, x, y); };
const bo = s => s.normalize('NFC').toLowerCase().trim();
const themNoi = ds => (ds || []).forEach(n => { if (n && /^[a-z0-9_]+$/.test(n.id || '') && n.ten) NOI['cu/' + n.id] = [bo(n.ten)]; }); // hình nền anh tự tải lên (dùng chung kho với Kể chuyện)
const NOI = { ls_doi_phao: ['đồi pháo', 'kéo pháo', 'dốc pháo', 'pháo lên đồi'], ls_ham_hao: ['hầm hào', 'chiến hào', 'hào giao thông', 'công sự'], ls_dinh_doi: ['đỉnh đồi', 'cắm cờ', 'nóc hầm', 'đồi a1', 'đồi độc lập'], ls_nui_rung: ['núi rừng', 'đường rừng', 'trường sơn', 'đường mòn'], ls_chien_truong: ['chiến trường', 'trận địa', 'bãi chiến'], ls_lang_chien: ['làng chiến', 'làng kháng chiến'], // tên gọi trong kịch bản -> hình nền
  phong_tong_tai: ['phòng tổng tài', 'phòng làm việc', 'văn phòng'], biet_thu_trong: ['biệt thự', 'phòng khách biệt thự'], cong_biet_thu_mua: ['cổng biệt thự', 'đêm mưa'], phong_hop: ['phòng họp', 'công ty'],
  le_duong: ['lễ đường', 'đám cưới'], sanh_tiec: ['sảnh tiệc', 'tiệc'], phong_co_dau: ['phòng cô dâu', 'phòng trang điểm'], cua_khach_san: ['khách sạn', 'cửa khách sạn'],
  phong_benh_vip: ['phòng bệnh', 'bệnh viện'], quan_ca_phe: ['quán cà phê', 'cà phê'], ham_xe: ['hầm xe', 'hầm để xe'], nha_kho_hoang: ['nhà kho hoang', 'nhà kho'],
  dao_quan: ['đạo quán', 'trên núi'], hieu_thuoc_nam: ['hiệu thuốc'], dai_dien: ['đại điện', 'hoàng cung'], ngu_hoa_vien: ['ngự hoa viên'], khue_phong: ['khuê phòng', 'phòng cổ trang'], pho_co: ['phố cổ'], san_hoang_cung: ['sân hoàng cung', 'cổng hoàng cung'], nha_lao_co: ['nhà lao', 'ngục'],
  'cu/nha_que': ['nhà quê'], 'cu/lang_que': ['làng quê', 'cổng làng'], 'cu/cho': ['chợ'], 'cu/cong_truong': ['công trường'], 'cu/xom_tro': ['xóm trọ'], 'cu/pho_viet': ['phố', 'đường phố'], 'cu/san_thuong': ['sân thượng'], 'cu/ruong_lua': ['ruộng lúa'], 'cu/ngan_hang': ['ngân hàng'], 'cu/bep_nha': ['bếp'],
  'cu/san_bay': ['sân bay'], 'cu/ky_tuc_xa': ['ký túc xá'], 'cu/phong_tro_dai': ['phòng trọ'], 'cu/phong_tro_dai_dem': ['phòng trọ đêm', 'phòng trọ, đêm'], 'cu/lop_hoc': ['lớp học'], 'cu/cong_dai_hoc': ['cổng trường', 'trường đại học'], 'cu/thu_vien': ['thư viện'], 'cu/bep_quan': ['bếp quán', 'bếp nhà hàng'], 'cu/quan_an_dai': ['quán mì', 'quán ăn'], 'cu/quan_tra_sua': ['quán trà sữa'], 'cu/cua_hang': ['cửa hàng tiện lợi', 'siêu thị'], 'cu/kho_dong_hang': ['kho hàng', 'xưởng'], 'cu/cho_dem': ['chợ đêm'], 'cu/pho_dai': ['phố đêm đài loan', 'phố đêm'], 'cu/pho_dai_ngay': ['phố đài loan'], 'cu/san_ga': ['sân ga', 'ga tàu'] };
// VÙNG ĐỨNG của từng nền: [x trái, x phải, y bàn chân, cỡ người]. Chỉ gồm chỗ sàn trống (thảm, đường, sân), không có đồ đạc.
const DUNG = { ls_doi_phao: [1080, 1780, 1140, .92], ls_ham_hao: [700, 1860, 1160, .92], ls_dinh_doi: [760, 1800, 1180, .92], ls_nui_rung: [640, 1920, 1170, .86], ls_chien_truong: [640, 1920, 1160, .86], ls_lang_chien: [640, 1920, 1170, .86], biet_thu_trong: [660, 1760, 1080, .82], cong_biet_thu_mua: [640, 1780, 1100, .84], cua_khach_san: [730, 1690, 1110, .8], dai_dien: [690, 1730, 1120, .8], dao_quan: [560, 1860, 1120, .82], ham_xe: [640, 1780, 1080, .82], hieu_thuoc_nam: [640, 1800, 1150, .88], khue_phong: [660, 1720, 1140, .88], le_duong: [780, 1640, 1110, .78], ngu_hoa_vien: [600, 1820, 1140, .84], nha_kho_hoang: [640, 1780, 1110, .84], nha_lao_co: [640, 1780, 1100, .84], pho_co: [660, 1600, 1110, .82], phong_benh_vip: [1090, 1690, 1120, .84], phong_co_dau: [640, 1780, 1130, .86], phong_hop: [620, 1780, 1120, .84], phong_tong_tai: [620, 1800, 1120, .86], quan_ca_phe: [640, 1780, 1110, .85], san_hoang_cung: [600, 1820, 1130, .78], sanh_tiec: [720, 1700, 1110, .8],
  'cu/nha_que': [900, 1760, 1120, .84], 'cu/lang_que': [560, 1300, 1190, .8], 'cu/cho': [700, 1740, 1130, .84], 'cu/cong_truong': [520, 1800, 1130, .84], 'cu/xom_tro': [980, 1580, 1210, .92], 'cu/pho_viet': [580, 1840, 1130, .84], 'cu/san_thuong': [480, 1880, 1090, .84], 'cu/ruong_lua': [640, 1700, 1140, .8], 'cu/ngan_hang': [520, 1740, 1120, .84], 'cu/bep_nha': [540, 1760, 1130, .92],
  'cu/san_bay': [600, 1820, 1120, .84], 'cu/ky_tuc_xa': [860, 1560, 1200, .86], 'cu/phong_tro_dai': [900, 1800, 1150, .88], 'cu/phong_tro_dai_dem': [900, 1800, 1150, .88], 'cu/lop_hoc': [640, 1780, 1130, .84], 'cu/cong_dai_hoc': [620, 1800, 1140, .82], 'cu/thu_vien': [860, 1560, 1150, .82], 'cu/bep_quan': [640, 1780, 1130, .86], 'cu/quan_an_dai': [760, 1660, 1140, .86], 'cu/quan_tra_sua': [560, 1860, 1150, .86], 'cu/cua_hang': [660, 1700, 1130, .86], 'cu/kho_dong_hang': [700, 1720, 1130, .82], 'cu/cho_dem': [720, 1700, 1130, .82], 'cu/pho_dai': [640, 1780, 1140, .82], 'cu/pho_dai_ngay': [640, 1780, 1140, .82], 'cu/san_ga': [440, 1180, 1140, .82] };
const TOI = { cong_biet_thu_mua: .3, cua_khach_san: .16, ham_xe: .2, nha_kho_hoang: .24, nha_lao_co: .22, 'cu/san_thuong': .28 };
const TIENG = { cong_biet_thu_mua: 'mua', cua_khach_san: 'pho', 'cu/pho_viet': 'pho', pho_co: 'que', ngu_hoa_vien: 'que', dao_quan: 'que', 'cu/nha_que': 'que', 'cu/lang_que': 'que', 'cu/ruong_lua': 'que', 'cu/cho': 'pho', 'cu/cho_dem': 'pho', 'cu/pho_dai': 'pho', 'cu/pho_dai_ngay': 'pho', 'cu/cong_dai_hoc': 'que', 'cu/phong_tro_dai_dem': 'dem', 'cu/san_thuong': 'dem' };
const MAT = [['binh_tinh', ['bình tĩnh', 'điềm tĩnh', 'ôn hòa', 'thong thả']], ['kien_quyet', ['kiên quyết', 'quyết tâm', 'dứt khoát', 'quyết đoán']], ['xuc_dong', ['xúc động', 'nghẹn ngào', 'rưng rưng']], ['tu_hao', ['tự hào', 'hãnh diện', 'phấn khởi']], ['lo_lang', ['lo lắng', 'lo âu', 'bất an']], ['nghiem', ['nghiêm nghị', 'nghiêm']], ['soc', ['sốc', 'hoảng', 'giật mình', 'sợ', 'kinh ngạc']], ['gian', ['giận', 'tức', 'quát', 'gằn', 'độc ác']], ['khoc', ['khóc', 'đau', 'nức nở']], ['vua', ['vênh', 'nhếch', 'khinh', 'kiêu', 'mỉa', 'đắc ý']], ['cuoi', ['cười', 'vui']], ['lanh', ['lạnh', 'lạnh lùng']], ['ngo', ['ngơ', 'khó hiểu', 'ngạc nhiên']], ['thuong', ['ái ngại', 'lo', 'buồn', 'thương']], ['yeu', ['yêu', 'xao xuyến', 'dịu dàng']], ['n', ['bình thường']]];
const S_ = Math.sin;
const song = (t, f, a) => S_(t * f) * a * mem(t / .45); // dao động cử chỉ: vào êm, không giật đầu câu
const CU = { // cử chỉ: hàm theo giờ t, trả về dáng tay, thân
  'chỉ tay': t => ({ tayP: [tron(.3, 1.5, mem(t / .35)), .08], nghieng: .05 }), 'che miệng': t => ({ tayP: [.75, 2.15], dau: -.04 }), 'nhìn tay': t => ({ tayP: [.75, 1.55], tayT: [.75, 1.55], dau: .07 }), 'đưa tay': t => ({ tayP: [tron(.3, 1.15, mem(t / .3)), .35] }), 'đút túi': t => ({ tayP: [.45, -1.2], tayT: [.45, -1.2] }), 'khoanh tay': t => ({ tayP: [.5, -1.8], tayT: [.5, -1.8], tayTruoc: 1 }), 'chống nạnh': t => ({ tayP: [1, -1.75], tayT: [1, -1.75] }), 'giơ tay': t => ({ tayP: [tron(.3, 2.5, mem(t / .4)), .2], tayT: [tron(.3, 2.5, mem(t / .4)), .2] }), 'ôm đầu': t => ({ tayP: [tron(.3, 2.2, mem(t / .4)), 1], tayT: [tron(.3, 2.2, mem(t / .4)), 1], dau: .03 }), 'cúi chào': t => ({ nghieng: mem(t / .4) * .27, dau: .1 }), 'quỳ': t => ({ quy: mem(t / .3) }), 'nằm': t => ({ nam: 1 }), 'run': t => ({ rung: 1 }), 'nói': t => ({}),
  'giặt áo': t => ({ tayP: [.95 + song(t, 3.2, .12), .7], tayT: [.95 - song(t, 3.2, .12), .7], nghieng: .16, dau: .12 }),
  'nấu cơm': t => ({ tayP: [1 + song(t, 2.4, .1), .8 + Math.cos(t * 2.4) * .1 * mem(t / .45)], tayT: [.5, .4], nghieng: .08, dau: .1 }),
  'quét nhà': t => ({ tayP: [.65 + song(t, 2.2, .18), .5], tayT: [.65 + song(t, 2.2, .18), .9], nghieng: .2, dau: .14 }),
  'gọi điện': t => ({ tayP: [.8, 2.3], dau: -.05 }),
  'đưa thẻ': t => ({ tayP: [tron(.3, 1.35, mem(t / .3)), .15], nghieng: .04 }),
  'quỳ xin': t => ({ quy: mem(t / .3), tayP: [tron(.3, 1.5, mem(t / .45)), 1.6], tayT: [tron(.3, 1.5, mem(t / .45)), 1.6], dau: .12 }),
  'ôm': t => ({ tayP: [1.25, .55], tayT: [1.25, .55], nghieng: .07 }),
  'khóc': t => ({ tayP: [.8, 2.05], tayT: [.8, 2.05], dau: .16, rung: 1 }),
  'chạy': t => ({ tayP: [.82 + song(t, 6.4, .34), 1.18], tayT: [.82 - song(t, 6.4, .34), 1.18], nghieng: .17 + Math.sin(t * 12.8) * .02, dau: -.02 }), // chạy 8 tư thế: tay vung ngược chân, thân nhấp nhô
  'lái xe': t => ({ tayP: [1.05, .65], tayT: [1.05, .65], nghieng: .05 }),
  'vứt rác': t => ({ tayP: [tron(.4, 1.9, mem((t - .55) / .25)), .3], tayT: [.5, .5], nghieng: .1 }),
  'bỏ đi': t => ({ tayP: [.7 + song(t, 5, .14), .9], tayT: [.7 - song(t, 5, .14), .9], nghieng: .06 }),
  'đi vào': t => ({ tayP: [.7 + song(t, 5, .14), .9], tayT: [.7 - song(t, 5, .14), .9] }),
  'chạy ra': t => ({ tayP: [.8 + song(t, 7, .28), 1.1], tayT: [.8 - song(t, 7, .28), 1.1], nghieng: .16 }),
  'chạy tới': t => ({ tayP: [.8 + song(t, 7, .28), 1.1], tayT: [.8 - song(t, 7, .28), 1.1], nghieng: .14 }),
  'bước tới': t => ({ tayP: [.7 + song(t, 5, .13), .9], tayT: [.7 - song(t, 5, .13), .9], nghieng: .05 }),
  'lùi lại': t => ({ tayP: [1.1, .7], tayT: [1.1, .7], nghieng: -.07 }),
  'đứng dậy': t => ({ nghieng: tron(.24, 0, mem(t / .5)), tayP: [.6, .6], tayT: [.6, .6] }),
  'kéo pháo': t => { const v = Math.sin(t * 2.6); return { tayP: [1.18 + v * .17 * mem(t / .45), .5 + Math.cos(t * 2.6) * .12], tayT: [1.12 + v * .17 * mem(t / .45), .62], nghieng: .3 + v * .07, dau: .14 + v * .05 }; }, // chu kỳ gồng kéo: ngả trước, tay siết dây, đầu cúi theo nhịp
  'đào hầm': t => { const v = Math.sin(t * 3.4); return { tayP: [1.08 + v * .22 * mem(t / .45), .72 + Math.cos(t * 3.4) * .14], tayT: [.82 - v * .2 * mem(t / .45), .98], nghieng: .3 + v * .09, dau: .18 + v * .06 }; }, // chu kỳ bổ xẻng/hất đất
  'cắm cờ': t => ({ tayP: [tron(.4, 2.75, mem(t / .5)), .12], tayT: [.7, .7], nghieng: -.04, dau: -.08 }),
  'xung phong': t => ({ tayP: [.88 + song(t, 6.8, .36), 1.12], tayT: [.84 - song(t, 6.8, .36), 1.12], nghieng: .21 + Math.sin(t * 13.6) * .025, dau: -.04 }),
  'bắn súng': t => ({ tayP: [1.5 + song(t, 11, .035), .18], tayT: [1.32 + song(t, 11, .035), .42], nghieng: .06, dau: .03 }),
  'hô vang': t => ({ tayP: [2.7 + song(t, 5, .14), .1], tayT: [.4, .3], nghieng: -.03, dau: -.06 }),
  'vác đạn': t => ({ tayP: [2.45, .55], tayT: [2.45, .55], nghieng: .1, dau: .1 }),
  'ngồi xuống': t => ({ nghieng: tron(0, .2, mem(t / .5)), tayP: [.6, .7], tayT: [.6, .7] }) };
const DI_CHUYEN = ['vứt rác', 'bỏ đi', 'đi vào', 'chạy ra', 'chạy tới', 'bước tới', 'lùi lại', 'đứng dậy', 'ngồi xuống', 'kéo pháo', 'đào hầm', 'cắm cờ', 'xung phong', 'vác đạn']; // nhân vật thật sự di chuyển trên hình
const TIENG_CUE = [['pháo nổ', 'phao_no'], ['tiếng pháo', 'phao_no'], ['súng nổ', 'sung_no'], ['tiếng súng', 'sung_no'], ['reo hò', 'reo_ho'], ['hò reo chiến thắng', 'reo_ho'], ['máy bay qua', 'may_bay_qua'], ['máy bay gầm', 'may_bay_qua'],['ồ lên', 'o_len'], ['xôn xao', 'xon_xao'], ['cười ồ', 'cuoi_o'], ['cả phòng cười', 'cuoi_o'], ['cả sảnh cười', 'cuoi_o'], ['vỗ tay', 'vo_tay'], ['chuông điện thoại', 'chuong_dt'], ['điện thoại reo', 'chuong_dt'], ['sập cửa', 'sap_cua'], ['đóng sầm', 'sap_cua'], ['chuông cửa', 'chuong_cua'], ['tiếng mưa', 'mua_roi'], ['mưa rơi', 'mua_roi'], ['khóc nấc', 'khoc_nac'], ['nức nở', 'khoc_nac'], ['xe chạy qua', 'xe_chay'], ['tiếng xe', 'xe_chay'], ['vỡ tan', 'thuy_tinh_vo'], ['tiếng tát', 'tat'], ['còi xe', 'chuongxe'], ['trống trận', 'trong_tran'], ['trống giục', 'trong_tran'], ['ngựa hí', 'ngua_hi'], ['chuông chùa', 'chuong_chua'], ['chuông đồng', 'chuong_chua'], ['đám đông reo', 'o_len'], ['dân chúng reo', 'o_len'], ['hò reo', 'o_len']];
const maTieng = s => { s = bo(s || ''); const h = TIENG_CUE.find(([k]) => s.includes(k)); return h ? h[1] : null; };
const TIENG_DAI = { o_len: 1.5, xon_xao: 1.6, cuoi_o: 1.6, vo_tay: 1.8, chuong_dt: 1.7, sap_cua: .95, chuong_cua: 1.4, mua_roi: 1.6, khoc_nac: 1.5, xe_chay: 1.6, thuy_tinh_vo: 1.1, tat: .9, chuongxe: 1.2, trong_tran: 2.2, ngua_hi: 1.4, chuong_chua: 2.4, phao_no: 2.0, sung_no: 1.6, reo_ho: 2.2, may_bay_qua: 2.2 };
const DONG_TU = [['giặt', 'giặt áo'], ['nấu cơm', 'nấu cơm'], ['nấu ăn', 'nấu cơm'], ['quét', 'quét nhà'], ['gọi điện', 'gọi điện'], ['alô', 'gọi điện'], ['alo', 'gọi điện'], ['đưa thẻ', 'đưa thẻ'], ['cầm thẻ', 'đưa thẻ'], ['đưa tiền', 'đưa thẻ'], ['quỳ', 'quỳ xin'], ['ôm', 'ôm'], ['khóc', 'khóc'], ['chạy', 'chạy'], ['lái xe', 'lái xe'], ['kéo pháo', 'kéo pháo'], ['đào hầm', 'đào hầm'], ['đào hào', 'đào hầm'], ['cắm cờ', 'cắm cờ'], ['xung phong', 'xung phong'], ['bắn súng', 'bắn súng'], ['nổ súng', 'bắn súng'], ['hô vang', 'hô vang'], ['vác đạn', 'vác đạn']];
const cuTuLoi = loi => { const s = bo(loi || ''); const h = DONG_TU.find(([k]) => s.includes(k)); return h ? [h[1]] : []; };
const DI_TU = [['kéo pháo', 'kéo pháo'], ['đào hầm', 'đào hầm'], ['đào hào', 'đào hầm'], ['cắm cờ', 'cắm cờ'], ['xung phong', 'xung phong'], ['vác đạn', 'vác đạn'], ['vứt rác', 'vứt rác'], ['ném rác', 'vứt rác'], ['đổ rác', 'vứt rác'], ['quay lưng bỏ đi', 'bỏ đi'], ['bỏ đi', 'bỏ đi'], ['đi ra ngoài', 'bỏ đi'], ['rời khỏi', 'bỏ đi'], ['bước vào', 'đi vào'], ['đi vào', 'đi vào'], ['chạy ra', 'chạy ra'], ['chạy đi', 'chạy ra'], ['chạy tới', 'chạy tới'], ['chạy đến', 'chạy tới'], ['bước tới', 'bước tới'], ['tiến lại gần', 'bước tới'], ['đến gần', 'bước tới'], ['lùi lại', 'lùi lại'], ['lùi bước', 'lùi lại'], ['đứng dậy', 'đứng dậy'], ['đứng lên', 'đứng dậy'], ['ngồi xuống', 'ngồi xuống']];
const diTuLoi = loi => { const s = bo(loi || ''); const h = DI_TU.find(([k]) => s.includes(k)); return h ? h[1] : null; };
const NOI_TAY = [u => ({ tayP: [tron(.3, .62, mem(u / .55)), tron(.15, .82, mem(u / .55))] }), u => ({ tayP: [tron(.3, .52, mem(u / .55)), tron(.15, 1.05, mem(u / .55))], tayT: [.35, .35] }), u => ({ tayT: [tron(.3, .55, mem(u / .55)), tron(.15, .65, mem(u / .55))], tayP: [tron(.3, .55, mem(u / .55)), tron(.15, .65, mem(u / .55))] })]; // nói: tay nhấc một lần rồi giữ yên suốt câu, tuyệt đối không dao động
const GIONG = { dhs_nam: 'Hải Đăng', dhs_nu: 'Trúc Ly', dhs_nam_nha: 'Hải Đăng', dhs_nu_nha: 'Trúc Ly', ban_cung_phong: 'Quốc Tuấn', tu_van_vien: 'Minh Đức', chu_quan: 'Phạm Tuyên', bo_que: 'Thanh Bình', tong_tai: 'Thiện Minh', thieu_gia: 'Hải Đăng', chang_re: 'Quốc Tuấn', tro_ly: 'Minh Đức', ve_si: 'Phạm Tuyên', quan_gia: 'Xuân Vĩnh', lao_gia: 'Thanh Bình', bac_si: 'Minh Đức', dai_ca: 'Phạm Tuyên', nu_ngheo: 'Ngọc Huyền', nu_lot_xac: 'Ngọc Huyền', co_dau: 'Ngọc Huyền', tra_xanh: 'Trúc Ly', nu_tong_tai: 'Mai Anh', me_chong: 'Đoan Trang', bao_mau: 'Quỳnh Anh', y_ta: 'Quỳnh Anh', me_que: 'Đoan Trang', be_trai: 'Quỳnh Anh', be_gai: 'Quỳnh Anh', than_y: 'Quốc Tuấn', su_phu: 'Thanh Bình', chien_than: 'Thiện Minh', sat_thu: 'Phạm Tuyên', bao_ve: 'Adam bựa', co_hang_xom: 'Trúc Ly', ong_hang_xom: 'Xuân Vĩnh', hoang_de: 'Phạm Tuyên', hoang_hau: 'Mai Anh', vuong_gia: 'Thiện Minh', tieu_thu: 'Ngọc Huyền', quy_phi: 'Đoan Trang', cung_nu: 'Quỳnh Anh', thai_giam: 'Adam bựa', tuong_quan: 'Xuân Vĩnh', thai_tu: 'Hải Đăng', quan: 'Xuân Vĩnh', dan_thuong: 'Thanh Bình', dan_ba: 'Đoan Trang', linh: 'Quốc Tuấn', bo_doi: 'Hải Đăng' };
const BI_DANH = { 'vua': 'hoang_de', 'hoàng thượng': 'hoang_de', 'bệ hạ': 'hoang_de', 'quan văn': 'quan', 'quan lại': 'quan', 'đại thần': 'quan', 'dân': 'dan_thuong', 'dân chúng': 'dan_thuong', 'bà con': 'dan_thuong', 'nông dân': 'dan_thuong', 'quân lính': 'linh', 'binh lính': 'linh', 'chiến sĩ': 'bo_doi', 'anh bộ đội': 'bo_doi', 'tướng': 'tuong_quan' };
const maVai = s => { s = bo(s); if (BI_DANH[s]) return BI_DANH[s]; let b = null, d = 0; for (const [, L] of KHO) for (const [ma, ten] of L) { const n = bo(ten); if (n === s) return ma; const k = n.startsWith(s) || s.startsWith(n) || n.includes(s) ? s.length : 0; if (k > d) { d = k; b = ma; } } return b || taoKieu(s); };
const maNoi = s => { s = bo(s); let b = null, d = 0; for (const [ma, L] of Object.entries(NOI)) for (const n of [ma, ...L]) if (s.includes(n) && n.length > d) { d = n.length; b = ma; } return b; };

// TỰ THÊM kiểu nhân vật / nét mặt / cử chỉ chưa có trong kho: tạo từ thư viện biến thể theo băm tên.
// Máy dựng chạy cùng mã này nên tự tạo lại đúng dáng đó, không cần gửi kèm; trang web lưu thêm vào kho của tài khoản.
let TU_THEM = [];
const bamTen = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const slugTen = s => bo(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'vai_moi';
const luuKhoThem = (khoa, ten, gt) => { try { if (typeof localStorage === 'undefined') return; const kho = JSON.parse(localStorage.getItem(khoa) || '{}'); kho[ten] = gt; localStorage.setItem(khoa, JSON.stringify(kho)); } catch {} };
function dangKyKieu(ma, ten, c, e) {
  if (AI[ma]) return ma;
  AI[ma] = { da: '#fdf3e6', giay: '#17171c', ...c, ten, e: e || 'n' };
  if (AI[ma].tay === undefined) AI[ma].tay = c.tay0 ? 0 : c.ao;
  let nhom = KHO.find(x => x[0] === 'TỰ THÊM'); if (!nhom) { nhom = ['TỰ THÊM', []]; KHO.push(nhom); }
  nhom[1].push([ma, ten, c, e || 'n']);
  if (!GIONG[ma]) GIONG[ma] = c.nu ? 'Ngọc Huyền' : 'Hải Đăng';
  return ma;
}
function taoKieu(tenGoc) {
  const ten = tenGoc.trim().replace(/\s+/g, ' '), ma = 'them_' + slugTen(ten);
  if (AI[ma]) return ma;
  const h = bamTen(bo(ten)), s = bo(ten);
  const nu = /(^|\s)(cô|bà|chị|mẹ|nữ|tiểu thư|phu nhân|dì|thím|mợ|gái|nàng|hậu|phi)(\s|$)/.test(s);
  const coTrang = /(thầy|đồ|sư|quan|vua|hoàng|tướng|lính|dân|nông|phú ông|địa chủ|huyện|tổng|chánh|bá hộ|cường hào|nho|sĩ|tú tài|cử nhân|trạng)/.test(s);
  const aoMau = ['#2e6e5e', '#7a3a5e', '#33526e', '#8c5a2b', '#5e3a7a', '#7a2e2e', '#3a6e7a', '#6e5a2e', '#44546e', '#7a5230'];
  const ao = aoMau[h % aoMau.length], vien = ['#e8b42e', '#f4f1ea', '#c9d2dc', '#a8201e'][(h >>> 4) % 4];
  let c;
  if (coTrang) c = { ao, vay: ao, vien, toc: nu ? 'bui' : ['khan_dong', 'bui_nam', 'mu_canh_chuon'][(h >>> 6) % 3], do: 'bao', ...(nu ? { nu: 1 } : {}), ...((h >>> 8) % 3 === 0 && !nu ? { ria: '#3b332f' } : {}) };
  else if (nu) c = { nu: 1, ao, vay: ao, toc: ['dai', 'bob', 'duoi', 'bui'][(h >>> 6) % 4], do: ['dam', 'nut', 'hoodie'][(h >>> 8) % 3], giay: '#f4f4f0' };
  else c = { ao, quan: ['#2b2f3a', '#4a4338', '#33415c', '#3d3d45'][(h >>> 8) % 4], toc: ['nam', 'nguoc', 'roi', 'cua'][(h >>> 6) % 4], do: ['vest', 'nut', 'hoodie'][(h >>> 10) % 3], ...(h % 5 === 0 ? { kinh: 1 } : {}) };
  dangKyKieu(ma, ten.charAt(0).toUpperCase() + ten.slice(1), c, 'n');
  TU_THEM.push(`Đã tự thêm kiểu nhân vật "${ten}" vào kho`);
  luuKhoThem('nhan_vat_them', ten, { ma, c });
  return ma;
}
const MAT_GAN = [['binh_tinh', ['trầm', 'suy tư', 'ngẫm', 'nghĩ', 'thư thái', 'nhẹ nhàng', 'ôn tồn']], ['kien_quyet', ['quyết', 'cứng rắn', 'mạnh mẽ', 'dũng cảm', 'gan dạ']], ['nghiem', ['nghiêm túc', 'trang nghiêm', 'đứng đắn']], ['xuc_dong', ['cảm động', 'bùi ngùi', 'nghẹn', 'rưng']], ['tu_hao', ['hãnh', 'phấn chấn', 'rạng rỡ', 'hớn hở']], ['lo_lang', ['lo', 'sốt ruột', 'bồn chồn', 'hồi hộp', 'căng thẳng']], ['soc', ['sững', 'choáng', 'bàng hoàng', 'thảng thốt']], ['gian', ['bực', 'cáu', 'hằn học', 'khó chịu']], ['khoc', ['buồn', 'ủ rũ', 'sầu', 'thảm']], ['cuoi', ['vui', 'hài lòng', 'mỉm cười', 'tươi']], ['thuong', ['xót', 'cảm thông', 'ân cần']], ['yeu', ['say', 'mê', 'thẹn', 'ngượng']], ['ngo', ['bối rối', 'lúng túng', 'ngơ ngác', 'khó xử']], ['vua', ['tự đắc', 'ngạo', 'hống hách']], ['lanh', ['lạnh nhạt', 'thờ ơ', 'dửng dưng']]];
function taoNet(p) { // nét mặt lạ: gắn vào nét gần nhất, đăng ký bí danh để lần sau hiểu ngay
  const gan = MAT_GAN.find(([, L]) => L.some(x => p.includes(x)));
  const e = gan ? gan[0] : 'binh_tinh';
  const muc = MAT.find(x => x[0] === e); if (muc && !muc[1].includes(p)) muc[1].push(p);
  TU_THEM.push(`Đã tự thêm nét mặt "${p}" (vẽ gần nét ${e === 'binh_tinh' ? 'bình tĩnh' : e})`);
  luuKhoThem('net_mat_them', p, e);
  return e;
}
function taoCu(p) { // cử chỉ lạ: sinh dáng tay theo băm tên, giữ yên sau khi nhấc (không lắc)
  if (CU[p]) return p;
  const h = bamTen(p), a = .55 + (h % 5) * .22, b = .3 + ((h >>> 3) % 5) * .3, hai = h % 3 === 0;
  CU[p] = t => ({ tayP: [tron(.3, a, mem(t / .4)), b], ...(hai ? { tayT: [tron(.3, a, mem(t / .4)), b] } : {}), nghieng: ((h >>> 5) % 3 - 1) * .05 });
  TU_THEM.push(`Đã tự thêm cử chỉ "${p}" vào kho`);
  luuKhoThem('cu_chi_them', p, 1);
  return p;
}
const DONG_TU_CU = /^(vẫy|cầm|giơ|đưa|chỉ|ôm|cúi|ngẩng|gật|lắc|xua|vỗ|gãi|chống|khoanh|bắt|nắm|quỳ|lạy|chắp|phẩy|quạt|vuốt|che|bịt|nhún|dậm|đá|đấm|tát|hất|gõ|bưng|khuấy|múc|rót|gắp|xách|kéo|đẩy|ném|tung|hứng)/;
(function napKhoThem() { try { if (typeof localStorage === 'undefined') return;
  const nv = JSON.parse(localStorage.getItem('nhan_vat_them') || '{}'); for (const [ten, v] of Object.entries(nv)) if (v && v.ma && v.c) dangKyKieu(v.ma, ten, v.c, 'n');
  const nm = JSON.parse(localStorage.getItem('net_mat_them') || '{}'); for (const [p, e] of Object.entries(nm)) { const muc = MAT.find(x => x[0] === e); if (muc && !muc[1].includes(p)) muc[1].push(p); }
  const cc = JSON.parse(localStorage.getItem('cu_chi_them') || '{}'); for (const p of Object.keys(cc)) { const giu = TU_THEM; TU_THEM = []; taoCu(p); TU_THEM = giu; }
} catch {} })();

function ngoac(s) { const r = { cu: [] }; for (const p of (s || '').split(',').map(bo).filter(Boolean)) { const m = MAT.find(([, L]) => L.some(x => p.startsWith(x) || p.includes(x))); if (DI_CHUYEN.includes(p)) { r.move = p; r.cu.push(p); } else if (CU[p]) r.cu.push(p); else if (m) r.e = m[0]; else if (DONG_TU_CU.test(p)) r.cu.push(taoCu(p)); else r.e = taoNet(p); } return r; }

const NAM_ = ['Quốc Tuấn', 'Hải Đăng', 'Thiện Minh', 'Minh Đức', 'Xuân Vĩnh', 'Phạm Tuyên', 'Thanh Bình', 'Adam bựa'], NU_ = ['Ngọc Huyền', 'Trúc Ly', 'Mai Anh', 'Quỳnh Anh', 'Ngọc Linh', 'Đoan Trang'];
function doc(s) { // kịch bản chữ -> danh sách cảnh
  TU_THEM = [];
  s = s.normalize('NFC').replace(/\*\*|__|`{3}\w*|`/g, '').replace(/[“”]/g, '"'); const bd = s.search(/^\s*BÀI ĐĂNG\s*:/im); let bai = ''; if (bd >= 0) { bai = s.slice(bd).replace(/^\s*BÀI ĐĂNG\s*:\s*/i, '').trim(); s = s.slice(0, bd); }
  const giongCua = (ten, ma) => { if (giong[ten]) return giong[ten]; const g = GIONG[ma] || 'Thiện Minh', da = new Set(Object.values(giong)); return giong[ten] = da.has(g) ? (AI[ma].nu ? NU_ : NAM_).find(x => !da.has(x)) || g : g; }; // mỗi vai một giọng, đổi áo vẫn giữ giọng
  const kb = { bai, kieu: /^\s*KIỂU\s*:.*(một|1)\s*người/im.test(s) ? 'ke' : 'thoai', khung: null,  ten: 'Phim', nhac: 'tram_lang', canh: [], loi: [], bao: [] }; let vai = {}, giong = {}, c = null, cho = [], nguoiKe = null, giongKe = null, boKe = 0; const coNguoiKe = /^\s*NGƯỜI KỂ\s*:/im.test(s); // cho: dòng CHỮ, XOÁY viết trước CẢNH đầu tiên, để dành cho cảnh đó
  const tim = ten => { ten = ten.trim(); if (!vai[ten]) vai[ten] = maVai(ten); return ten; };
  const them = o => { if (!c && ['chu', 'xoay', 'ke1'].includes(o.k)) { cho.push(o); return; } if (!c) { kb.bao.push('Có câu nằm trước dòng CẢNH'); c = { nen: 'biet_thu_trong', muc: [], vai: { ...vai }, co: {} }; kb.canh.push(c); } c.muc.push(o); };
  const noi = (o, loi) => { o.i = kb.loi.length; kb.loi.push({ ai: o.ai || 'ke', ke: o.k === 'ke' ? 1 : 0, giong: o.ai ? giongCua(o.ai, vai[o.ai]) : 'Hải Đăng', loi: loi.replace(/\.\.\./g, ',').replace(/^\s*,/, '').trim(), hien: loi }); them(o); };
  s.split(/\r?\n/).forEach((l, n) => {
    l = l.trim().replace(/^(?:[-•–]|\d+[.)])\s+/, ''); if (!l || l.startsWith('#') || /^[-=_]{3,}$/.test(l)) return; let m;
    if (m = l.match(/^TÊN\s*:\s*(.+)/i)) kb.ten = m[1]; else if (m = l.match(/^NHẠC\s*:\s*(.+)/i)) kb.nhac = m[1].trim();
    else if (/^KIỂU\s*:/i.test(l)) ; else if (m = l.match(/^KHUNG\s*:\s*(.+)/i)) kb.khung = m[1].split('|').map(x => x.trim());
    else if (m = l.match(/^NGƯỜI KỂ\s*:\s*(.+)/i)) { const g = m[1].match(/giọng\s+(.+)/i); nguoiKe = g ? null : m[1].trim(); if (g) giongKe = g[1].trim(); }
    else if (kb.kieu === 'ke' && (m = l.match(/^KỂ\s*(?:\([^)]*\))?\s*:\s*([^|]+?)\s*(?:\|\s*(.+))?$/i))) {
      const o = { k: 'ke1', maKe: nguoiKe && vai[nguoiKe], i: kb.loi.length, tieng: maTieng(m[1]), move: diTuLoi(m[1]) }, h = m[2] || ''; let z;
      if (m[1].split(/\s+/).length > 20) kb.bao.push(`Dòng ${n + 1}: câu kể dài quá, nên tách làm hai để đổi hình`);
      if (nguoiKe) tim(nguoiKe); kb.loi.push({ ai: nguoiKe || 'ke', ke: 1, giong: giongKe || (nguoiKe ? giongCua(nguoiKe, vai[nguoiKe]) : 'Hải Đăng'), loi: m[1].replace(/\.\.\./g, ',').trim(), hien: m[1] });
      const nguoi_ = t => t.split(/;|,(?![^(]*\))/).map(p => p.match(/^\s*([^(]+?)\s*(?:\((.+)\))?\s*$/)).filter(Boolean).map(z => { const g = ngoac(z[2]); if (g.la) kb.bao.push(`Dòng ${n + 1}: chưa hiểu "${g.la}"`); tim(z[1]); return { ten: z[1].trim(), ma: vai[z[1].trim()], e: g.e, cu: g.cu }; });
      if (z = h.match(/^HÌNH\s*:\s*([^(]+?)\s*(?:\((.+)\))?$/i)) { o.hinh = maDo(z[1]); o.chu = z[2]; if (!o.hinh) { kb.bao.push(`Dòng ${n + 1}: chưa có hình "${z[1]}"`); o.hinh = 'giấy tờ'; } }
      else if (z = h.match(/^XOÁY\s*:\s*(.+)$/i)) o.xoay = z[1]; else if (z = h.match(/^NỔI BẬT\s*:\s*(.+)$/i)) { o.nguoi = nguoi_(z[1]).slice(0, 1); o.tia = 1; }
      else if (z = h.match(/^VÀO\s*:\s*(.+)$/i)) { o.nguoi = nguoi_(z[1]); o.vao = 1; } else if (z = h.match(/^\*?\s*(.+?)\s+tát\s+(.+)$/i)) { o.nguoi = [...nguoi_(z[1]), ...nguoi_(z[2])]; o.tat = 1; } else if (h) o.nguoi = nguoi_(h);
      if (o.nguoi && o.nguoi.length > 3) kb.bao.push(`Dòng ${n + 1}: ${o.nguoi.length} người trong một hình, chỉ nên tối đa 3`);
      them(o); }
    else if (m = l.match(/^VAI\s*:\s*(.+)/i)) m[1].split(';').forEach(p => { const [a, b = a] = p.split('=').map(x => x.trim()); if (!a) return; const gi = b.match(/giọng\s+([^,]+)/i), k = maVai(b.replace(/,?\s*giọng.*/i, '')); vai[a] = k; if (gi) giong[a] = gi[1].trim(); });
    else if (m = l.match(/^CẢNH\s*:\s*(.+)/i)) { const q = maNoi(m[1]); if (!q) kb.bao.push(`Dòng ${n + 1}: chưa có bối cảnh "${m[1]}"`); c = { nen: q || 'biet_thu_trong', muc: cho, vai: { ...vai }, co: {} }; cho = []; kb.canh.push(c); }
    else if (m = l.match(/^CÓ\s*:\s*(.+)/i)) m[1].split(/;|,(?![^(]*\))/).forEach(p => { const z = p.match(/^\s*([^(]+?)\s*(?:\((.+)\))?\s*$/); if (z && c) { c.co[tim(z[1])] = ngoac(z[2]); c.vai[z[1].trim()] = vai[z[1].trim()]; } });
    else if (m = l.match(/^(VÀO|RA)\s*:\s*(.+)/i)) m[2].split(',').forEach(p => them({ k: bo(m[1]) === 'ra' ? 'ra' : 'vao', ai: tim(p) }));
    else if (m = l.match(/^KỂ\s*(?:\(([^)]+)\))?\s*:\s*(.+)/i)) { if (kb.kieu !== 'ke' && !coNguoiKe) { boKe++; return; } const tn = maTieng(m[2]); if (tn && m[2].split(/\s+/).length <= 9) them({ k: 'tieng', ten: tn, s: m[2].trim() }); else noi({ k: 'ke', ai: m[1] ? tim(m[1]) : null, cu: cuTuLoi(m[2]), move: diTuLoi(m[2]), tieng: tn }, m[2]); }
    else if (m = l.match(/^TIẾNG\s*:\s*(.+)/i)) { const tn = maTieng(m[1]); if (!tn) kb.bao.push(`Dòng ${n + 1}: chưa có tiếng "${m[1].trim()}"`); them({ k: 'tieng', ten: tn || 'o_len', s: m[1].trim() }); }
    else if (m = l.match(/^(?:ĐẠO CỤ|HÌNH)\s*:\s*([^(]+?)\s*(?:\((.+)\))?$/i)) { const h = maDo(m[1]); if (!h) kb.bao.push(`Dòng ${n + 1}: chưa có đạo cụ "${m[1].trim()}" (dán khoá API ở bước 1, app tự vẽ khi dựng)`); them({ k: 'hinh', hinh: h || 'giấy tờ', chu: m[2] }); }
    else if (m = l.match(/^CHỮ\s*:\s*(.+)/i)) them({ k: 'chu', s: m[1] }); else if (m = l.match(/^XOÁY\s*:\s*(.+)/i)) them({ k: 'xoay', s: m[1] }); else if (m = l.match(/^KẾT\s*:\s*(.+)/i)) them({ k: 'ket', s: m[1].split('|').map(x => x.trim()) });
    else if (m = l.match(/^\*\s*(.+?)\s+tát\s+(.+)$/i)) them({ k: 'tat', ai: tim(m[1]), bi: tim(m[2]) });
    else if (m = l.match(/^([^:(]{1,30}?)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/)) { const g = ngoac(m[2]); if (g.la) kb.bao.push(`Dòng ${n + 1}: chưa hiểu "${g.la}"`); if (m[3].split(/\s+/).length > 32) kb.bao.push(`Dòng ${n + 1}: câu dài quá, nên tách làm hai`); if (!g.cu.length) g.cu = cuTuLoi(m[3]); if (!g.move) g.move = diTuLoi(m[3]); noi({ k: 'noi', ai: tim(m[1]), ...g, tieng: maTieng(m[3]) }, m[3].replace(/^"|"$/g, '')); }
    else if (m = l.match(/^([^:(]{1,30}?)\s*\(([^)]*)\)$/)) them({ k: 'mat', ai: tim(m[1]), ...ngoac(m[2]) }); else kb.bao.push(`Dòng ${n + 1}: không hiểu "${l.slice(0, 40)}"`);
    if (c) for (const o of c.muc) for (const a of [o.ai, o.bi]) if (a && !c.vai[a]) c.vai[a] = vai[a];
  }); for (const c of kb.canh) { const d = {}; for (const [a, m] of Object.entries(c.vai)) if (c.co[a] || c.muc.some(o => o.ai === a || o.bi === a)) { d[m] = a; } } if (boKe) kb.bao.push(`Đối thoại: đã bỏ ${boKe} dòng lời dẫn KỂ, không đọc`); 
  // PHIM LỊCH SỬ: trang phục cổ trang bắt buộc, kiểu hiện đại (vest/cà vạt/kính) tự đổi sang cổ trang
  const NEN_CO = ['dai_dien', 'san_hoang_cung', 'ngu_hoa_vien', 'pho_co', 'dao_quan', 'nha_lao_co', 'khue_phong', 'le_duong'];
  const laLichSu = kb.canh.some(c => NEN_CO.includes(c.nen)) || Object.values(vai).some(m => ['hoang_de', 'quan', 'tuong_quan', 'thai_giam', 'hoang_hau', 'quy_phi'].includes(m)) || /lịch sử|triều|hoàng đế|dời đô|khởi nghĩa/i.test(kb.ten + ' ' + s.slice(0, 400));
  kb.lichSu = laLichSu ? 1 : 0;
  if (laLichSu) {
    const DOI = { tong_tai: 'quan', thieu_gia: 'thai_tu', tro_ly: 'quan', ve_si: 'linh', quan_gia: 'thai_giam', lao_gia: 'quan', bac_si: 'than_y', dai_ca: 'tuong_quan', chang_re: 'dan_thuong', ban_cung_phong: 'dan_thuong', tu_van_vien: 'quan', chu_quan: 'dan_thuong', bo_que: 'dan_thuong', dhs_nam: 'dan_thuong', dhs_nam_nha: 'dan_thuong', dhs_nu: 'dan_ba', dhs_nu_nha: 'dan_ba', nu_ngheo: 'dan_ba', nu_lot_xac: 'quy_phi', tra_xanh: 'cung_nu', nu_tong_tai: 'hoang_hau', me_chong: 'hoang_hau', co_dau: 'tieu_thu', bao_mau: 'cung_nu', y_ta: 'cung_nu', me_que: 'dan_ba', bao_ve: 'linh', co_hang_xom: 'dan_ba', ong_hang_xom: 'dan_thuong', sat_thu: 'linh', chien_than: 'tuong_quan', be_trai: 'dan_thuong', be_gai: 'dan_ba' };
    const laVua = ten => /(vua|hoàng đế|hoàng thượng|bệ hạ|thái tổ|thái tông|nhân tông|thánh tông|anh tông|cao tông|thần tông|đại vương|quốc vương|trẫm)/i.test(ten) || /^(lý công uẩn|trần hưng đạo|quang trung|nguyễn huệ|lê lợi|đinh bộ lĩnh|ngô quyền|hai bà trưng|trưng trắc|trưng nhị|lý thường kiệt|trần nhân tông|lê thái tổ|gia long|minh mạng)$/i.test(ten.trim());
    let daDoi = 0;
    const doiMa = (ten, ma) => { let m2 = DOI[ma] || ma; const c = AI[m2]; if (c && (c.cavat || c.kinhden || c.do === 'hoodie' || c.do === 'vest' || c.do === 'vestmo')) m2 = c.nu ? 'dan_ba' : 'quan'; if (laVua(ten) && m2 !== 'hoang_hau' && !(AI[m2] && AI[m2].nu)) m2 = 'hoang_de'; if (m2 !== ma) daDoi++; return m2; };
    for (const a of Object.keys(vai)) vai[a] = doiMa(a, vai[a]);
    for (const c of kb.canh) { for (const a of Object.keys(c.vai)) c.vai[a] = doiMa(a, c.vai[a]); for (const o of c.muc) if (o.nguoi) o.nguoi.forEach(q => q.ma = doiMa(q.ten, q.ma)); }
    if (daDoi) TU_THEM.push('Phim lịch sử: đã đổi trang phục hiện đại sang cổ trang (vua áo bào vàng, quan áo gấm mũ cánh chuồn, dân áo nâu khăn đóng)');
  }
  kb.bao = [...new Set(kb.bao)]; kb.tuThem = [...new Set(TU_THEM)]; return kb;
}
let KB, TL, ENV = [];
const diDich = (move, x, giua, voiX, cs, V) => { // điểm bắt đầu/kết thúc của một lần di chuyển
  const kepV = z => V ? Math.max(V[0] + 90, Math.min(V[1] - 90, z)) : z;
  if (move === 'vứt rác') { const binX = kepV(x + (voiX !== undefined ? (x < voiX ? -1 : 1) : (x <= giua ? 1 : -1)) * 430 * cs); return { x0: x, x1: binX - Math.sign(binX - x || 1) * 185 * cs, binX }; }
  if (move === 'bỏ đi') return { x0: x, x1: x + (x >= giua ? 780 : -780) };
  if (move === 'chạy ra') return { x0: x, x1: x + (x >= giua ? 920 : -920) };
  if (move === 'đi vào') return { x0: x + (x >= giua ? 640 : -640), x1: x };
  if (move === 'bước tới' || move === 'chạy tới') return { x0: x, x1: voiX !== undefined ? x + (voiX - x) * .48 : kepV(x + (giua - x) * .5) };
  if (move === 'lùi lại') return { x0: x, x1: kepV(x - Math.sign((voiX !== undefined ? voiX : giua) - x || 1) * 210 * cs) };
  if (move === 'kéo pháo') return { x0: kepV(x - 300 * cs), x1: kepV(x + 210 * cs) };
  if (move === 'xung phong') return { x0: kepV(x - 460 * cs), x1: kepV(x + 300 * cs) };
  if (move === 'vác đạn') return { x0: kepV(x - 560 * cs), x1: x };
  if (move === 'cắm cờ') return { x0: kepV(x - 420 * cs), x1: x };
  if (move === 'đào hầm') return { x0: x, x1: kepV(x + 180 * cs) };
  return { x0: x, x1: x };
};
function dung(kb, dai) { // danh sách cú máy với giờ
  if (kb.kieu === 'ke') return dungKe(kb, dai); KB = kb; let t = 0; const tl = { canh: [], noi: [], am: [], shots: [], cu: [], phude: [] }, am = (t, ten, to = 1) => tl.am.push({ t, ten, to });
  kb.canh.forEach((c, ci) => {
    const t0 = t, vao = c.muc.filter(o => o.k === 'vao').map(o => o.ai), P = {}, ten = [...new Set([...Object.keys(c.co), ...c.muc.flatMap(o => [o.ai, o.bi]).filter(Boolean)])];
    // chỗ đứng: người nằm ở giường, người khác cách đều quanh giữa cảnh
    const nam = ten.filter(a => c.co[a]?.cu?.includes('nằm')), dung_ = ten.filter(a => !nam.includes(a)), V = DUNG[c.nen] || [640, 1780, 1110, .84], cs = V[3] * (kb.lichSu ? 1.18 : 1), giua = (V[0] + V[1]) / 2, sl = dung_.length;
    let kc = 345 * cs, hai = 0; if ((sl - 1) * kc + 250 * cs > V[1] - V[0]) { hai = 1; kc = Math.min(kc * .72, (V[1] - V[0] - 250 * cs) / (sl - 1)); } // đông quá thì đứng so le hai hàng, không tràn ra ngoài vùng trống
    dung_.forEach((a, i) => { const sau = hai && i % 2; P[a] = { x: giua + (i - (sl - 1) / 2) * kc, y: V[2] - (sau ? 85 : 0), s: cs * (sau ? .92 : 1) }; }); nam.forEach(a => P[a] = { x: 450, y: 1000, s: .8, nam: 1 });
    ten.forEach(a => { const d = AI[c.vai[a]].e; P[a] = { ...P[a], ma: c.vai[a], e: c.co[a]?.e || (['khoc', 'cuoi', 'soc', 'gian', 'yeu'].includes(d) ? 'n' : d), cu: c.co[a]?.cu || [], vao: vao.includes(a) ? 1e9 : -9, ra: 1e9, tg: 0 }; if (nam.includes(a)) P[a].e = c.co[a].e || 'thuong'; });
    let truoc = null, dem = 0, moi = 1;
    const conDay = a => P[a] && P[a].vao < t && P[a].ra > t, ban = a => truoc && truoc !== a && conDay(truoc) ? truoc : ten.find(b => b !== a && conDay(b)); // người còn trong phòng để nói chuyện cùng
    const chup = nn => { const o = {}; for (const a of ten) { const p = P[a]; let nhin = nn && nn !== a ? nn : ban(a); const bx = nhin ? P[nhin].x : giua; o[a] = { ...p, lat: p.nam ? 0 : bx < p.x ? 1 : 0 }; } return o; };
    const them = (d, o) => { tl.cu.push({ t0: t, t1: t + d, c, nen: c.nen, P: chup(o.ai), giua, cs, sanY: V[2], moi, ...o }); moi = 0; t += d; };
    if (ci) am(t, 'vut', .8);
    c.muc.forEach((o, oi) => {
      const p = o.ai && P[o.ai], d = o.i !== undefined ? dai[o.i] : 0, sau = c.muc[oi + 1], q = c.muc.slice(0, oi).reverse().find(z => z.k === 'noi' && z.ai !== o.ai);
      if (o.k === 'noi') {
        if (o.e) p.e = o.e; p.cu = o.cu.length ? o.cu : p.nam ? [] : p.cu.includes('quỳ') ? ['quỳ'] : []; p.tg = t; const manh = ['soc', 'gian', 'khoc'].includes(p.e); dem++;
        let kieu = moi || String(c.nen).startsWith('ls_') || (dem % 7 === 0 && sl + nam.length > 2) ? 'toan' : p.e === 'soc' || p.e === 'khoc' ? ['can', 'trung'][dem % 2] : ['doi', 'trung', 'doi'][dem % 3]; if (p.e === 'soc') am(t, 'dau', .7); else if (o.cu.includes('chỉ tay')) am(t, 'vut_nhe', 1.2);
        if (o.tieng) am(t + .05, o.tieng, 1);
        const mv = o.move && !p.nam ? diDich(o.move, p.x, giua, ban(o.ai) ? P[ban(o.ai)].x : undefined, cs, V) : null;
        if (mv) { kieu = 'toan'; if (!p.cu.includes(o.move)) p.cu = [o.move]; [0, .24, .48, .72].forEach(z => am(t + z * Math.min(d, 1.6), 'buoc', o.move.startsWith('chạy') ? 1.5 : 1.1)); if (o.move === 'vứt rác') am(t + Math.min(d + .3, 1.5) * .82, 'vut_rac', 1.1); if (o.move === 'bỏ đi') am(t + Math.min(d, 1.8), 'sap_cua', .55); }
        tl.noi.push({ i: o.i, t: t + .12 }); them(Math.max(d + .3, mv ? 1.5 : 0), { k: 'noi', ai: o.ai, voi: ban(o.ai), i: o.i, kieu: o.cu.some(q=>['giặt áo','nấu cơm','quét nhà','kéo pháo','đào hầm','cắm cờ','xung phong'].includes(q)) ? 'toan' : kieu, dem, move: o.move || o.cu.find(q=>['giặt áo','nấu cơm','quét nhà','kéo pháo','đào hầm','cắm cờ','xung phong','chạy'].includes(q)), ...(mv || {}) }); truoc = o.ai;
        if (mv) { p.x = mv.x1; if (o.move === 'bỏ đi' || o.move === 'chạy ra') p.ra = t; }
      } else if (o.k === 'ke') { const pp = o.ai && P[o.ai]; if (pp && o.cu && o.cu.length) { pp.cu = o.cu; pp.tg = t; } if (o.tieng) am(t + .05, o.tieng, 1);
        const mv = pp && o.move && !pp.nam ? diDich(o.move, pp.x, giua, ban(o.ai) ? P[ban(o.ai)].x : undefined, cs, V) : null;
        if (mv) { pp.cu = [o.move]; pp.tg = t; [0, .24, .48, .72].forEach(z => am(t + z * Math.min(d, 1.6), 'buoc', 1.1)); if (o.move === 'vứt rác') am(t + Math.min(d + .35, 1.5) * .82, 'vut_rac', 1.1); }
        tl.noi.push({ i: o.i, t: t + .15 }); them(Math.max(d + .35, mv ? 1.5 : 0), { k: 'ke', ai: o.ai, i: o.i, kieu: moi || mv ? 'toan' : 'trung', dem: ++dem, move: o.move, ...(mv || {}) });
        if (mv) { pp.x = mv.x1; if (o.move === 'bỏ đi' || o.move === 'chạy ra') pp.ra = t; } }
      else if (o.k === 'tieng') { am(t, o.ten, 1.15); const phan = { o_len: 'soc', xon_xao: 'ngo', cuoi_o: 'cuoi', vo_tay: 'cuoi', chuong_dt: 'ngo', sap_cua: 'soc', chuong_cua: 'ngo' }[o.ten]; if (phan) ten.forEach(a => { if (conDay(a)) P[a].e = phan; }); them(TIENG_DAI[o.ten] || 1.2, { k: 'tieng', ai: truoc && conDay(truoc) ? truoc : ten.find(a => conDay(a)), kieu: 'toan', dem: ++dem }); }
      else if (o.k === 'mat') { if (o.e) p.e = o.e; p.cu = o.cu; p.tg = t; am(t, 'dau', 1.1); them(1.0, { k: 'mat', ai: o.ai, kieu: 'can', dem: ++dem }); }
      else if (o.k === 'vao') { p.vao = t; [0, .22, .44, .66].forEach(z => am(t + z, 'buoc', 1.4)); them(1.05, { k: 'vao', ai: o.ai, voi: ban(o.ai), kieu: 'doi', dem: ++dem }); }
      else if (o.k === 'ra') { am(t, 'buoc'); p.ra = t; them(1, { k: 'ra', ai: o.ai, voi: ban(o.ai), kieu: 'doi', dem: ++dem }); }
      else if (o.k === 'tat') { p.e = 'gian'; p.cu = []; P[o.bi].cu = []; am(t + .1, 'vut', 1.2); am(t + .42, 'tat', 1.2); am(t + .42, 'dau', 1.5); am(t + .42, 'chot', .8); P[o.bi].e = 'soc'; them(1.45, { k: 'tat', ai: o.ai, voi: o.bi, kieu: 'doi', dem: ++dem }); P[o.bi].e = 'khoc'; P[o.bi].do_ = 1; truoc = o.bi; }
      else if (o.k === 'hinh') { am(t, 'bup', 1.3); tl.cu.push({ t0: t, t1: t + 1.6, k: 'hinh', hinh: o.hinh, chu: o.chu, nen: c.nen, dem: ++dem }); t += 1.6; }
      else if (o.k === 'chu') { tl.chuCho = o.s; }
      else if (o.k === 'xoay') { am(t, 'vut', 1.3); am(t + .6, 'vut', 1.2); am(t + 1.2, 'vut', 1.3); am(t + 2, 'tram', 1); them(2.3, { k: 'xoay', s: o.s, ma: ten.map(a => P[a]).find(z => z.nam)?.ma || (P[truoc] || P[ten[0]] || { ma: 'tro_ly' }).ma }); }
      else if (o.k === 'ket') { am(t, 'tram', 1.2); them(2.8, { k: 'ket', s: o.s, ai: tl.cu[tl.cu.length - 1].ai, kieu: 'can', dem: ++dem }); }
      const cuoi = tl.cu[tl.cu.length - 1]; if (tl.chuCho && o.k !== 'chu') { cuoi.chu = tl.chuCho; am(cuoi.t0 + .25, 'dau', 1); tl.chuCho = null; }
    });
    tl.canh.push({ t0, t1: t, amb: TIENG[c.nen] || 'phong' });
  });
  tl.T = t; TL = tl; chiaPhude(kb, tl, dai); return tl;
}
function chiaPhude(kb, tl, dai) {
  for (const q of tl.noi) { const L0 = kb.loi[q.i], tu = L0.hien.split(/\s+/), ve_ = []; let a = []; for (const w of tu) { a.push(w); if (/[.,!?]$/.test(w)) { ve_.push(a); a = []; } } if (a.length) ve_.push(a); for (let i = 0; i < ve_.length; i++) if (ve_[i].length < 3 && ve_[i + 1] && ve_[i + 1].length < 6) { ve_[i + 1].unshift(...ve_[i]); ve_.splice(i--, 1); } const cum = []; for (const x of ve_) { const n = Math.ceil(x.length / 7); let z = 0; for (let j = 1; j <= n; j++) { const y = Math.round(x.length * j / n); cum.push(x.slice(z, y)); z = y; } } const L = cum.reduce((z, x) => z + x.join(' ').length + 2, 0); let p = 0; for (const x of cum) { const n = x.join(' ').length + 2; tl.phude.push({ a: q.t + dai[q.i] * p / L, b: q.t + dai[q.i] * (p + n) / L, tu: x, ke: L0.ke }); p += n; } }
}
// KIỂU MỘT NGƯỜI KỂ: lời kể liền mạch, mỗi câu một hình, câu dài thì tự đổi góc giữa chừng
function dungKe(kb, dai) {
  KB = kb; let t = 0, dem = 0, cuoi = null; const tl = { canh: [], noi: [], am: [], shots: [], cu: [], phude: [] }, am = (t, ten, to = 1) => tl.am.push({ t, ten, to });
  kb.canh.forEach((c, ci) => { const t0 = t; if (ci) am(t, 'vut_nhe', 1.2);
    const V = DUNG[c.nen] || [640, 1780, 1110, .84], cs = V[3], giua = (V[0] + V[1]) / 2;
    c.muc.forEach((o, oi) => {
      if (o.k === 'tieng') { am(t, o.ten, 1.15); const N = cuoi || [{ ten: 'x', ma: 'tro_ly', cu: [] }], P = {}, kc2 = Math.min(345 * cs, (V[1] - V[0] - 250 * cs) / Math.max(1, N.length - 1));
        N.forEach((q, i) => P[q.ten] = { x: giua + (i - (N.length - 1) / 2) * kc2, y: V[2], s: cs, ma: q.ma, e: { o_len: 'soc', cuoi_o: 'cuoi', vo_tay: 'cuoi' }[o.ten] || 'ngo', cu: [], vao: -9, ra: 1e9, tg: t, lat: 0 });
        tl.cu.push({ c, nen: c.nen, P, giua, cs, sanY: V[2], ai: N[0].ten, voi: N[1]?.ten, dem: ++dem, t0: t, t1: t + (TIENG_DAI[o.ten] || 1.2), k: 'tieng', kieu: 'toan' }); t += TIENG_DAI[o.ten] || 1.2; return; }
      if (o.k === 'ket') { am(t, 'tram', 1.2); const z = tl.cu.findLast(q => q.P) || { nen: c.nen, giua, cs, sanY: V[2], ai: 'x', P: { x: { x: giua, y: V[2], s: cs, ma: cuoi ? cuoi[0].ma : 'nu_ngheo', e: 'n', cu: [], vao: -9, ra: 1e9, tg: t } } }; tl.cu.push({ ...z, t0: t, t1: t + 2.6, k: 'ket', s: o.s, kieu: 'can', tia: 0, hinh: 0, xoay: 0 }); t += 2.6; return; }
      if (o.k !== 'ke1') return; const d = dai[o.i] + .1; tl.noi.push({ i: o.i, t: t + .04 }); dem++;
      if (o.xoay) { am(t, 'vut', 1.2); am(t + .7, 'vut', 1.2); tl.cu.push({ t0: t, t1: t + d, k: 'xoay', s: o.xoay, ma: o.maKe || (cuoi ? cuoi[0].ma : 'nu_ngheo'), dai: d, nen: c.nen }); t += d; return; }
      if (o.hinh) { am(t, 'bup', 1.3); tl.cu.push({ t0: t, t1: t + d, k: 'hinh', hinh: o.hinh, chu: o.chu, nen: c.nen, dem }); t += d; return; }
      const N = o.nguoi || cuoi || [{ ten: 'x', ma: 'tro_ly', cu: [] }]; cuoi = N; const P = {}, dung_ = N.filter(p => !p.cu.includes('nằm')), nam = N.some(p => p.cu.includes('nằm')), x0 = nam ? V[0] + 160 : giua, kc = Math.min(345 * cs, (V[1] - V[0] - 250 * cs) / Math.max(1, dung_.length - 1));
      dung_.forEach((p, i) => P[p.ten] = { x: x0 + (nam ? i : i - (dung_.length - 1) / 2) * kc, y: V[2], s: cs }); N.forEach(p => { const nm = p.cu.includes('nằm'); P[p.ten] = { ...(P[p.ten] || { x: 450, y: 1000, s: .8 }), nam: nm ? 1 : 0, ma: p.ma, e: p.e || 'n', cu: p.cu.filter(x => x !== 'nằm'), noi: p.cu.includes('nói'), vao: o.vao ? t : -9, ra: 1e9, tg: t }; });
      N.forEach((p, i) => { const q = N[i ? 0 : 1]; P[p.ten].lat = q && !P[p.ten].nam ? (P[q.ten].x < P[p.ten].x ? 1 : 0) : 0; });
      if (N.every(p => p.cu.includes('cúi chào'))) N.forEach(p => P[p.ten].lat = 0); // cùng cúi về một phía
      const goc = { c, nen: c.nen, P, giua, cs, sanY: V[2], ai: N[0].ten, voi: N[1]?.ten, dem, i: o.i }, them = (a, b, q) => tl.cu.push({ ...goc, t0: a, t1: b, k: 'ke1', ...q }), soc = N.some(p => p.e === 'soc');
      if (soc) am(t, 'dau', .55); if (o.vao) [0, .22, .44, .66].forEach(z => am(t + z, 'buoc', 1.3)); if (o.tieng) am(t + .05, o.tieng, 1);
      const mvK = o.move && !nam && N[0] ? diDich(o.move, P[N[0].ten].x, giua, N[1] ? P[N[1].ten].x : undefined, cs, V) : null;
      if (mvK) { P[N[0].ten].cu = [o.move]; [0, .24, .48, .72].forEach(z => am(t + z * Math.min(d, 1.6), 'buoc', 1.1)); if (o.move === 'vứt rác') am(t + Math.min(d, 1.5) * .82, 'vut_rac', 1.1); goc.move = o.move; Object.assign(goc, mvK); }
      const rong = N.length > 1 && !nam ? (N.length > 2 ? 'toan' : 'doi') : nam && N.length > 1 ? 'toan' : 'trung';
      if (o.tia) { am(t, 'ting', .8); them(t, t + d, { tia: 1, kieu: 'trung' }); }
      else if (o.tat) { const m = Math.max(.35, d - 1.15); goc.P[N[0].ten].e = 'gian'; goc.P[N[1].ten].e = 'soc'; them(t, t + m, { kieu: 'doi' }); them(t + m, t + d + .12, { k: 'tat', kieu: 'doi' }); am(t + m + .1, 'vut', 1.2); am(t + m + .42, 'tat', 1.2); am(t + m + .42, 'dau', 1.5); am(t + m + .42, 'chot', .8); t += .12; }
      else if (o.vao) them(t, t + d, { k: 'vao', kieu: 'trung' });
      else if (d > 2.7) { const m = d * .54, k2 = N.length > 1 ? N[dem % 2].ten : N[0].ten; them(t, t + m, { kieu: oi || dem % 2 ? rong : 'toan' }); them(t + m, t + d, { kieu: N.length > 1 ? 'trung' : 'can', ai: k2, voi: N.find(p => p.ten !== k2)?.ten }); }
      else them(t, t + d, { kieu: dem % 3 === 2 && N.length === 1 ? 'toan' : rong });
      t += d; });
    tl.canh.push({ t0, t1: t, amb: TIENG[c.nen] || 'phong' }); });
  tl.T = t; TL = tl; chiaPhude(kb, tl, dai); return tl;
}

// ---- vẽ
const cap = s => s.kieu === 'doi' && s.voi && !s.P[s.ai].nam && !s.P[s.voi].nam; // cú đôi: hai người đứng sát lại giữa cảnh
const XX = (s, a) => { const P = s.P, x = P[a].x; if (!cap(s) || (a !== s.ai && a !== s.voi)) return x; const b = a === s.ai ? s.voi : s.ai, r = (NG ? 200 : 168) * s.cs; return s.giua + (x < P[b].x ? -r : r); };
const thay = (s, a) => ['can', 'trung'].includes(s.kieu) ? a === s.ai : cap(s) ? a === s.ai || a === s.voi : 1;
const ANH = {}; const LOP = document.createElement('canvas');
function quay(s, t) { // chọn khung: tính theo phần người chiếm trong màn hình, để luôn thấy bối cảnh
  const u = t - s.t0, k = u / (s.t1 - s.t0), P = s.P, min = Math.max(W / BW, H / BH) * 1.001;
  if (LS_NEN(s.nen) && s.kieu !== 'can' && s.k !== 'mat' && s.P) { // cảnh lịch sử: khung rộng cố định theo bố cục đội + pháo/cờ, lia/zoom rất chậm
    const rong = NG ? 2080 : 1560, z = W / rong * (1 + .035 * mem(k));
    return { z, cx: (s.nen === 'ls_doi_phao' ? 1010 : 1210) + (mem(k) - .5) * 60, cy: (s.nen === 'ls_dinh_doi' ? 690 : NG ? 680 : 770) - mem(k) * 22 };
  } let L = Object.keys(P).filter(a => P[a].vao <= s.t1 && P[a].ra > s.t0), kieu = s.kieu;
  if (kieu === 'doi') L = [s.ai, s.voi || L.filter(a => a !== s.ai).sort((a, b) => Math.abs(P[a].x - P[s.ai].x) - Math.abs(P[b].x - P[s.ai].x))[0]].filter(Boolean); if (['trung', 'can'].includes(kieu)) L = [s.ai || L[0]].filter(Boolean);
  if (!L.length) L = Object.keys(P); const RG = NG || VU, x = L.map(a => XX(s, a)); if (s.binX !== undefined) x.push(s.binX); const a = Math.min(...x), b = Math.max(...x), ph = P[s.ai] || P[L[0]], cs = s.cs || .84, cao = 470 * cs, le = (NG ? 310 : 335) * cs, vua = W / (b - a + le); let cx = (a + b) / 2;
  const tl = { toan: RG ? .46 : .32, doi: RG ? .56 : .42, trung: RG ? .66 : .47, can: RG ? .86 : .58 }[kieu] || .5; let z = tl * H / cao, chan = RG ? .86 : .76; if (kieu === 'toan' || kieu === 'doi') z = Math.min(z, vua);
  if (s.move && ['kéo pháo','đào hầm','cắm cờ','xung phong','giặt áo','nấu cơm','quét nhà'].includes(s.move)) { z = Math.max(z, min * 1.38); cx = s.giua; chan = .74; } // cảnh hành động: khung rộng thấy cả đội + đạo cụ lớn
  if (kieu === 'toan' && (b - a + le) * Math.max(z, min) > W * 1.05) cx = s.ai && !s.moi && !ph.nam ? XX(s, s.ai) :  tron(a + W / 2 / min - le / 2, b - W / 2 / min + le / 2, mem(k)); // khung dọc mà đông người: lia ngang
  z = Math.max(z, min); z *= 1 + (kieu === 'toan' ? .04 : .05) * mem(k); // zoom ease-in-out, không giật đầu/cuối cú if (kieu === 'trung' && NG && !s.tia) cx += (ph.lat ? -1 : 1) * 110;
  if (s.k === 'mat' || (s.k === 'noi' && ph.e === 'soc' && kieu === 'can')) z *= tron(1.12, 1, mem(u / .18));
  let cy = (ph.nam ? 1010 : cap(s) ? s.sanY : kieu === 'toan' ? Math.max(...L.map(a => P[a].y)) : ph.y) - (chan - .5) * H / z; if (kieu === 'can') cy = (ph.nam ? 740 : ph.y - 326 * ph.s) + (RG ? .06 : .1) * H / z; if (ph.nam && kieu !== 'toan') { cx = RG ? 600 : 540; if (!RG) { z = min * (1.12 + .05 * k); cy = 800; } }
  let rung = 0; if (s.k === 'tat' && u > .42 && u < .8) rung = 16 * (1 - (u - .42) / .38); if (s.k === 'mat' && u < .3) rung = 10 * (1 - u / .3);
  z = Math.max(z, min); const hx = W / 2 / z, hy = H / 2 / z; return { z, cx: kep(cx, hx, BW - hx) + S_(t * 91) * rung / z, cy: kep(cy, hy, BH - hy) + S_(t * 113) * rung / z };
}
function ngvai(g, s, a, t) { // một người trong cú máy
  const p = s.P[a], u = t - s.t0; if (!(s.k === 'ke' && a === s.ai) && (p.vao > t + .001 || p.ra + 1 < t) || !thay(s, a)) return; const lang = s.k !== 'ke1' && s.k !== 'vao' && (s.i === undefined || s.k === 'ke' || s.ai !== a), e = !lang || s.k === 'mat' || s.k === 'tat' ? p.e : p.e === 'cuoi' ? 'n' : p.e === 'soc' ? (s.k === 'ke' ? 'thuong' : t - p.tg > 5 ? 'ngo' : 'soc') : p.e, noi = (s.k === 'noi' && s.ai === a) || (s.k === 'ke1' && p.noi), m = noi ? kep((((ENV[Math.floor(t * 60) - 2] || 0) + 2 * (ENV[Math.floor(t * 60)] || 0) + (ENV[Math.floor(t * 60) + 2] || 0)) / 4) * 1.05) : 0; let d = {}, x = XX(s, a), y = cap(s) ? s.sanY : p.y, cs = cap(s) ? s.cs : p.s;
  if (noi && !p.cu.filter(q => q !== 'nói').length) d = NOI_TAY[s.dem % 3](u); for (const q of p.cu) d = { ...d, ...CU[q](t - p.tg) }; let di = 0;
  if (s.k === 'vao' && s.ai === a) { const v = mem(u / .85); x = XX(s, a) + (1 - v) * (p.lat ? 520 : -520); di = v < 1 ? 13 : 0; d = {}; } if (s.k === 'ra' && s.ai === a) { x = XX(s, a) + mem(u) * (p.x > s.giua ? 700 : -700); di = 13; }
  if (s.move && s.ai === a && s.x0 !== undefined) { const _raw = kep(u / Math.max(.45, (s.t1 - s.t0) * .8)); const v = _raw < .12 ? -Math.sin(_raw / .12 * Math.PI) * .035 : mem((_raw - .12) / .88) + Math.sin(kep((_raw - .82) / .18) * Math.PI) * .018 * kep((_raw - .82) / .18); x = tron(s.x0, s.x1, v); if (_raw < .16) y += Math.sin(_raw / .16 * Math.PI) * 9 * cs; if (s.move === 'đứng dậy') y += (1 - v) * 72 * cs; else if (s.move === 'ngồi xuống') y += v * 64 * cs; else di = v < 1 ? (s.move.startsWith('chạy') ? 17 : 13) : 0; }
  // đứng nghe: yên hoàn toàn, không đung đưa
  if (s.k === 'tat') { if (a === s.ai) d = u < .3 ? { tayP: [tron(.3, 2.3, mem(u / .3)), .5], nghieng: -.08 } : { tayP: [tron(2.3, 1.1, mem((u - .3) / .12)), tron(.5, .2, mem((u - .3) / .12))], nghieng: tron(-.08, .16, mem((u - .3) / .12)) }; else if (a === s.voi && u > .42) { const v = mem((u - .42) / .12); d = { dau: -.42 * v + .2 * mem((u - .9) / .4), nghieng: -.16 * v, tayP: [.5, 2.3 * v] }; } }
  if (d.rung) x += S_(t * 13) * .7;
  const _ma = AI[p.ma] || {}, _linh = _ma.do === 'linh' || p.ma === 'dan_cong';
  let hd = s.move && a === s.ai ? s.move : (p.cu || [])[0];
  if (_linh && s.nen === 'ls_doi_phao' && !(a === s.ai && ['bắn súng', 'vác đạn', 'hô vang', 'chỉ tay'].includes(hd))) hd = 'kéo pháo'; // cả đội cùng kéo, trừ người đang bắn/vác đạn
  else if (_linh && s.nen === 'ls_ham_hao' && !(a === s.ai && s.move)) hd = 'đào hầm';
  else if (_linh && s.nen === 'ls_dinh_doi' && !(a === s.ai && s.move) && !['dich', 'tuong_dich'].includes(p.ma)) hd = 'hô vang';
  if (hd === 'kéo pháo' && !di) di = 7; // bước ngắn gồng kéo tại chỗ
  const o = { x, y, s: cs, e: hd === 'kéo pháo' ? 'gian' : e, m, tenNV: a, t: t + p.x * .013, hanhDong: hd, lat: ['kéo pháo', 'đào hầm', 'xung phong', 'cắm cờ', 'bắn súng', 'vác đạn'].includes(hd) ? 0 : s.move && s.ai === a && s.x1 !== s.x0 ? (s.x1 < s.x0 ? 1 : 0) : p.lat, di, vung: d.tayP ? 0 : 1, ...d }; // cử chỉ đã có vung tay thì không cộng thêm vung bước chân, tránh hai nhịp chồng nhau gây lắc
  if (p.nam) { g.save(); g.translate(440, 700); g.rotate(-1.3); g.translate(0, 326 * .8); nguoi(g, p.ma, { ...o, x: 0, y: 0, s: .8, bay: 1, lat: 0, tayP: [.2, .1], tayT: [.2, .1] }); g.restore(); duong(g, 'M560 662C700 640 860 690 992 748L1010 862C860 884 690 866 580 838C556 780 548 720 560 662Z', '#f4f7fb', 8); co(g, 640, 700, 760, 726, 900, 744, 6, '#b9c4d2'); co(g, 650, 790, 780, 814, 910, 812, 6, '#b9c4d2'); return; }
  if (d.quy) { g.save(); g.beginPath(); g.rect(x - 400, 0, 800, y + 10); g.clip(); nguoi(g, p.ma, { ...o, y: y + 60 * cs * d.quy }); g.restore(); } else nguoi(g, p.ma, o);
  if (p.do_) { g.save(); g.globalAlpha = .55; g.translate(x + (p.lat ? 54 : -54) * cs, y - 304 * cs); g.scale(cs / 1.3, cs / 1.3); for (let i = 0; i < 4; i++) elip(g, -16 + i * 11, -14, 5, 17, '#e0485a'); elip(g, 0, 12, 21, 15, '#e0485a'); g.restore(); }
}
function vach(t, a = .7) { G.save(); G.globalAlpha = a; const R = Math.hypot(W, H); for (let i = 0; i < 46; i++) { const k = i / 46 * TAU + S_(i * 9 + Math.floor(t * 14) * 3) * .06, r = .36 + .08 * Math.abs(S_(i * 5 + Math.floor(t * 14))); G.fillStyle = i % 2 ? '#fff' : DEN; G.beginPath(); G.moveTo(W / 2 + Math.cos(k) * r * W * 1.15, H * .45 + S_(k) * r * H * 1.1); G.lineTo(W / 2 + Math.cos(k - .025) * R, H * .45 + S_(k - .025) * R); G.lineTo(W / 2 + Math.cos(k + .025) * R, H * .45 + S_(k + .025) * R); G.fill(); } G.restore(); }
function mua(t) { G.save(); G.strokeStyle = 'rgba(200,220,245,.4)'; G.lineWidth = 3; G.beginPath(); for (let i = 0; i < 110; i++) { const x = (i * 197.3) % (W + 200), y = ((i * 311.7 + t * 2300) % (H + 200)) - 100; G.moveTo(x - y * .1, y); G.lineTo(x - y * .1 - 7, y + 62); } G.stroke(); G.restore(); }
function dau(s, x, y, t, m = '#d3222f', co_ = 92, r = -.05) { if (t < 0) return; const k = tron(2.4, 1, mem(t / .16)); G.save(); G.translate(x, y); G.rotate(r); G.scale(k, k); G.globalAlpha = kep(t / .1); G.font = CHU(co_); let w = G.measureText(s).width + 70; if (w > W * .86) { co_ *= W * .86 / w; G.font = CHU(co_); w = G.measureText(s).width + 70; } G.fillStyle = '#fffdf4'; G.beginPath(); G.roundRect(-w / 2, -co_ * .78, w, co_ * 1.56, 18); G.fill(); G.lineWidth = 12; G.strokeStyle = m; G.stroke(); G.fillStyle = m; G.textAlign = 'center'; G.textBaseline = 'middle'; G.fillText(s, 0, 4); G.restore(); }
function viem(a) { const q = G.createRadialGradient(W / 2, H * .45, Math.min(W, H) * .35, W / 2, H * .45, Math.hypot(W, H) * .55); q.addColorStop(0, 'rgba(10,8,25,0)'); q.addColorStop(1, `rgba(10,8,25,${a})`); G.fillStyle = q; G.fillRect(0, 0, W, H); }
function xoay(s, t) { const u = t - s.t0; G.fillStyle = '#1a1046'; G.fillRect(0, 0, W, H); G.save(); G.translate(W / 2, H * .5); G.rotate(u * 2.4); for (let i = 26; i > 0; i--) { const r = i * i * 3.4; G.rotate(.33); G.fillStyle = ['#5b2bd6', '#ff5fa2', '#22c1ee', '#2a1878'][i % 4]; G.beginPath(); G.ellipse(0, 0, r, r * .82, 0, 0, TAU); G.fill(); } G.restore(); const z = tron(1.3, .3, kep(u / (s.dai || 2.3))) * (NG ? .8 : 1.1); nguoi(G, s.ma, { x: W / 2 + S_(u * 5) * 90, y: H * .5 + 230 * z, s: z, e: 'soc', t, bay: 1, xoay: u * 4.4, tayT: [2.3, .3], tayP: [2.3, .3], m: 1 }); const k = nay((u - .3) / .35); if (u > .3) { G.save(); G.translate(W / 2, H * (NG ? .2 : .24)); G.scale(k, k); let cx_ = 130; G.font = CHU(cx_); cx_ *= Math.min(1, W * .84 / G.measureText(s.s).width); vien(G, s.s, 0, 0, cx_, '#ffd93b', 28); G.restore(); } const het = (s.dai || 2.3) - .2; if (u > het) { G.fillStyle = `rgba(255,255,255,${kep((u - het) / .18)})`; G.fillRect(0, 0, W, H); } }
function phude(t) { const p = TL.phude.find(p => t >= p.a && t < p.b + .04); if (!p) return; const k = nay((t - p.a) / .14), co_ = NG ? 60 : VU ? 62 : 72, toi = NG ? 1500 : VU ? 1000 : 940; G.font = CHU(co_); let D = [p.tu]; if (G.measureText(p.tu.join(' ')).width > toi) { let b = 1e9; for (let i = 1; i < p.tu.length; i++) { const z = Math.max(G.measureText(p.tu.slice(0, i).join(' ')).width, G.measureText(p.tu.slice(i).join(' ')).width); if (z < b) { b = z; D = [p.tu.slice(0, i), p.tu.slice(i)]; } } } const tong = p.tu.join(' ').length, n_ = (t - p.a) / (p.b - p.a) * tong; let dem = 0; G.save(); G.translate(W / 2, NG ? 985 : VU ? H - 78 : 1580); if (VU && D.length > 1) G.translate(0, -34); G.scale(.88 + .12 * k, .88 + .12 * k); D.forEach((d, i) => { const y = (i - (D.length - 1) / 2) * co_ * 1.25; let x = -G.measureText(d.join(' ')).width / 2; for (const w of d) { const on = n_ >= dem && n_ < dem + w.length + 1; vien(G, w, x, y, co_, on ? (p.ke ? '#8fe3ff' : '#ffd93b') : '#fff', co_ * .24, DEN, 'left'); x += G.measureText(w + ' ').width; dem += w.length + 1; } }); G.restore(); }
function ve(t, ng) {
  NG = ng; VU = KB.kieu === 'ke' && !ng ? 1 : 0; W = ng ? 1920 : 1080; H = ng ? 1080 : VU ? 1240 : 1920; try { ve_(t, ng); } finally { if (VU) { const h = 1240; H = 1920; dai(h); } }
}
const DAI_T = 290;
function dai(h) { // hai dải tên phim trên và dưới
  G.resetTransform(); G.globalAlpha = 1; G.drawImage(C, 0, 0, W, h, 0, DAI_T, W, h); const K = KB.khung || [KB.ten, ''], ve1 = (y0, y1, s, f, yc) => { const q = G.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, '#2a1018'); q.addColorStop(1, '#5e0f1c'); G.fillStyle = y0 ? '#17130f' : q; if (y0) { const q2 = G.createLinearGradient(0, y0, 0, y1); q2.addColorStop(0, '#5e0f1c'); q2.addColorStop(1, '#17130f'); G.fillStyle = q2; } G.fillRect(0, y0, W, y1 - y0); if (!s) return; const tu = s.toUpperCase().split(' '); let D = [tu.join(' ')], z = 88; G.font = CHU(z); if (G.measureText(D[0]).width > W * 1.12 && tu.length > 3) { let b = 1e9; for (let i = 1; i < tu.length; i++) { const a = [tu.slice(0, i).join(' '), tu.slice(i).join(' ')], w = Math.max(...a.map(x => G.measureText(x).width)); if (w < b) { b = w; D = a; } } } const w = Math.max(...D.map(x => G.measureText(x).width)); z = Math.min(z, z * W * .93 / w); D.forEach((x, i) => vien(G, x, W / 2, yc + (i - (D.length - 1) / 2) * z * 1.16, z, f, 16)); };
  ve1(0, DAI_T, K[0], '#ffd93b', DAI_T - 104); ve1(DAI_T + h, 1920, K[1], '#fff', DAI_T + h + 118); G.fillStyle = '#ffd93b'; G.fillRect(0, DAI_T - 6, W, 6); G.fillRect(0, DAI_T + h, W, 6);
}
function ve_(t, ng) { t = Math.max(0, Math.min(t, TL.T - .001)); const s = TL.cu.find(s => t >= s.t0 && t < s.t1) || TL.cu[TL.cu.length - 1], u = t - s.t0; G.resetTransform(); G.globalAlpha = 1; if (s.k === 'xoay') { xoay(s, t); if (KB.kieu === 'ke') phude(t); return; }
  if (s.k === 'hinh') { G.save(); const z = 1.25 * Math.max(W / BW, H / BH); G.filter = 'blur(7px) brightness(.62)'; G.drawImage(ANH[s.nen], W / 2 - BW * z / 2, H / 2 - BH * z / 2, BW * z, BH * z); G.filter = 'none'; G.translate(W / 2, H * .43); for (let i = 0; i < 14; i++) { G.rotate(TAU / 14); G.fillStyle = 'rgba(255,225,130,.13)'; G.beginPath(); G.moveTo(0, 0); G.lineTo(-90, -1400); G.lineTo(90, -1400); G.fill(); } const k = nay(u / .32) * (H / 1240) * (NG ? 1.25 : 1.35) * (1 + .03 * u) * (s.hinh === 'pháo' ? .7 : s.hinh === 'cờ đỏ' ? .82 : 1); G.rotate(S_(t * 2.1) * .03); G.scale(k, k); DO[s.hinh](G, s.chu, u); G.restore(); phude(t); return; }
  const q = quay(s, t), T = g => g.setTransform(q.z, 0, 0, q.z, W / 2 - q.cx * q.z, H / 2 - q.cy * q.z); T(G); if (s.tia) { G.resetTransform(); G.fillStyle = '#b3162a'; G.fillRect(0, 0, W, H); G.save(); G.translate(W / 2, H * .5); G.rotate(t * .2); for (let i = 0; i < 16; i++) { G.rotate(TAU / 16); G.fillStyle = '#ffb52e'; G.beginPath(); G.moveTo(0, 0); G.lineTo(-170, -1800); G.lineTo(170, -1800); G.fill(); } G.restore(); T(G); } else if (LS_NEN(s.nen)) veNenLS(G, s.nen, t); else G.drawImage(ANH[s.nen], 0, 0, BW, BH);
  const A = Object.keys(s.P).sort((a, b) => s.P[a].y - s.P[b].y || (a === s.ai) - (b === s.ai)), toi = TOI[s.nen]; if (toi) { if (LOP.width !== W || LOP.height !== H) { LOP.width = W; LOP.height = H; } const g = LOP.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.resetTransform(); g.clearRect(0, 0, W, H); T(g); A.forEach(a => ngvai(g, s, a, t)); g.resetTransform(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(16,20,48,${toi})`; g.fillRect(0, 0, W, H); G.resetTransform(); G.drawImage(LOP, 0, 0); } else A.forEach(a => ngvai(G, s, a, t)); if (s.nen === 'ls_ham_hao') { T(G); lsBaoCat(G, 1335, .95); } lsHanhDong(s, t, T);
  if (LS_NEN(s.nen)) { T(G); // lớp tiền cảnh cỏ/đất chạy nhanh hơn nền -> chiều sâu parallax khi lia máy
    G.globalAlpha = .5; for (let i = 0; i < 26; i++) { const gx = ((i * 173 - q.cx * .55) % (BW + 240) + BW + 240) % (BW + 240) - 120, gy = BH - 26 - (i % 4) * 17, gh = 54 + (i % 5) * 15;
      duong(G, `M${gx} ${gy}Q${gx + 9} ${gy - gh} ${gx + 22} ${gy - gh - 16}Q${gx + 18} ${gy - gh * .45} ${gx + 30} ${gy}Z`, '#2e4a26'); }
    G.globalAlpha = 1; const _at = G.createLinearGradient(0, 0, 0, BH); _at.addColorStop(0, 'rgba(255,214,150,.10)'); _at.addColorStop(.6, 'rgba(255,255,255,0)'); _at.addColorStop(1, 'rgba(30,40,20,.14)'); G.fillStyle = _at; G.fillRect(0, 0, BW, BH); }
  if (s.k === 'tat' && u > .4 && u < .75) { const p = s.P[s.voi]; T(G); G.translate(XX(s, s.voi) + (p.lat ? -85 : 85) * s.cs, s.sanY - 323 * s.cs); G.scale(s.cs / 1.3, s.cs / 1.3); G.rotate(u * 3); const z = nay((u - .4) / .15); G.scale(z, z); G.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 52 : 120, k = i / 16 * TAU; G.lineTo(Math.cos(k) * r, S_(k) * r); } G.closePath(); G.fillStyle = '#ffd93b'; G.fill(); G.lineWidth = 9; G.strokeStyle = DEN; G.stroke(); }
  if (s.move === 'vứt rác' && s.binX !== undefined) { T(G); const bx = s.binX, by = s.sanY, k = s.cs;
    duong(G, `M${bx - 62 * k} ${by - 150 * k}L${bx + 62 * k} ${by - 150 * k}L${bx + 46 * k} ${by}L${bx - 46 * k} ${by}Z`, '#3d6b4f', 7);
    duong(G, `M${bx - 72 * k} ${by - 166 * k}L${bx + 72 * k} ${by - 166 * k}L${bx + 62 * k} ${by - 146 * k}L${bx - 62 * k} ${by - 146 * k}Z`, '#2c4f39', 6);
    const v = kep((u / (s.t1 - s.t0) - .52) / .34), hx = s.x1 + Math.sign(bx - s.x1) * 120 * k, hy = by - 300 * k;
    if (v > 0) { const px = tron(hx, bx, v), py = tron(hy, by - 158 * k, v) - Math.sin(v * Math.PI) * 130 * k;
      G.save(); G.translate(px, py); G.rotate(v * 5); G.scale(k, k); elip(G, 0, 0, 34, 30, '#9aa3ad', 6); elip(G, -12, -16, 16, 13, '#c3cad2', 5); duong(G, 'M-8 -26Q0 -44 12 -28', 0, 6); G.restore(); } }
  G.resetTransform(); if (s.nen === 'cong_biet_thu_mua') mua(t); if (s.k === 'ke') viem(.62); if (s.k === 'mat' || (s.k === 'tat' && u > .42 && u < 1) || (s.k === 'noi' && s.kieu !== 'toan' && ['soc', 'gian'].includes(s.P[s.ai].e) && u < .55)) vach(t, .6);
  if (s.moi && u < .22) { G.fillStyle = `rgba(255,255,255,${1 - u / .22})`; G.fillRect(0, 0, W, H); } if (s.chu) dau(s.chu, W / 2, NG ? 150 : 430, u - .25, '#d3222f', NG ? 84 : 100);
  if (s.k === 'ket') { const c = kep((u - .25) / .35); G.fillStyle = `rgba(12,10,26,${c * .7})`; G.fillRect(0, 0, W, H); G.save(); G.globalAlpha = c; s.s.forEach((x, i) => { let z = i ? (NG ? 54 : 52) : (NG ? 92 : 82); G.font = CHU(z); const w = G.measureText(x).width; if (w > W * .9) z *= W * .9 / w; vien(G, x, W / 2, H * .45 + i * (NG ? 110 : 120), z, i ? '#fff' : '#ffd93b', z * .2); }); G.restore(); }
  if (KB.ten.trim() && !VU) { G.save(); const z = NG ? 30 : 38; G.font = CHU(z); const w = G.measureText(KB.ten).width + 56, x = NG ? 40 + w / 2 : W / 2, y = NG ? 62 : 200; G.fillStyle = 'rgba(18,14,12,.78)'; G.beginPath(); G.roundRect(x - w / 2, y - z, w, z * 2, z); G.fill(); vien(G, KB.ten, x, y + 2, z, "#ffd93b", .1); G.restore(); } phude(t);
}

// PHÁO LỚN tiền cảnh nhìn nghiêng: bánh nan hoa quay, nòng có đai/miệng loe, càng pháo, cuộn dây. Gốc ở mặt đất dưới trục bánh.
function lsBanh(g, x, y, r, goc, mau) {
  elip(g, x, y, r, r, '#2c3626', 9);
  elip(g, x, y, r * .86, r * .86, mau);
  for (let i = 0; i < 10; i++) { const a = goc + i / 10 * TAU; co(g, x, y, x + Math.cos(a) * r * .45, y + Math.sin(a) * r * .45, x + Math.cos(a) * r * .84, y + Math.sin(a) * r * .84, r * .11, '#2c3626'); }
  elip(g, x, y, r * .24, r * .24, '#5a6b4a', 6); elip(g, x, y, r * .1, r * .1, '#c9a227', 4);
}
function lsPhao(g, x, y, s, t, tien) { // tien: 0..1 tiến trình lên dốc -> bánh quay + nhún
  g.save(); g.translate(x, y + Math.sin(t * 7) * 3 * s); g.scale(s, s); g.rotate(-.045);
  g.globalAlpha = .3; elip(g, 10, 8, 300, 26, '#000'); g.globalAlpha = 1;
  // càng pháo kéo dài xuống dốc phía sau + cuộn dây trên càng
  duong(g, 'M-30 -150L-330 6L-306 30L6 -96Z', '#3d4a33', 8);
  duong(g, 'M-30 -120L-268 14L-252 34L8 -78Z', '#46543a', 7);
  for (let i = 0; i < 3; i++) { g.lineWidth = 13; g.strokeStyle = i % 2 ? '#6b543a' : '#7d6547'; g.beginPath(); g.ellipse(-196 + i * 9, -62 + i * 13, 52 - i * 9, 30 - i * 5, -.42, 0, TAU); g.stroke(); }
  // bánh xa nhỏ hơn, lệch sau
  lsBanh(g, -58, -104, 92, tien * 4.4 + .5, '#43543a');
  // thân/bệ pháo + khiên chắn
  duong(g, 'M-96 -238L150 -196L138 -96L-72 -112Z', '#4a5a3d', 9);
  duong(g, 'M96 -292L168 -276L150 -92L92 -104Z', '#55684a', 8);
  duong(g, 'M112 -276L128 -120', 0, 6, '#39462f');
  [[122, -248], [118, -196], [114, -146]].forEach(([a, b]) => elip(g, a, b, 7, 7, '#2c3626'));
  // nòng dài chĩa lên dốc: đai, khoá nòng, miệng loe
  g.save(); g.translate(28, -238); g.rotate(-.58);
  duong(g, 'M-34 -26L330 -17L330 17L-34 26Z', '#39462f', 8);
  duong(g, 'M-34 -26L330 -17L330 -4L-34 -8Z', '#55684a');
  [30, 150, 262].forEach(a => duong(g, `M${a} -24L${a + 22} -23L${a + 22} 23L${a} 24Z`, '#2c3626', 5));
  duong(g, 'M318 -30L372 -24L372 24L318 30Z', '#2c3626', 7); elip(g, 372, 0, 9, 20, '#17130f', 5);
  duong(g, 'M-96 -34L-30 -28L-30 28L-96 34Q-112 0 -96 -34Z', '#46543a', 7); elip(g, -104, 0, 13, 17, '#2c3626', 5);
  g.restore();
  // bánh gần lớn, nan hoa quay theo tiến trình
  lsBanh(g, 26, -118, 118, tien * 5.2, '#4a5a3d');
  duong(g, 'M-120 -286Q30 -330 150 -300L142 -268Q26 -296 -108 -258Z', '#5a6b4a', 6); // chắn bùn trên bánh
  g.restore();
}
// CỜ ĐỎ tiền cảnh: cột + cờ gợn sóng từng đoạn, sao vàng theo sóng. Gốc ở chân cột, cao ~640*s, cờ rộng ~400*s về phải.
function lsCoDo(g, x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.globalAlpha = .28; elip(g, 30, 6, 190, 22, '#000'); g.globalAlpha = 1;
  elip(g, 0, 2, 150, 34, '#5c7a3e', 7); elip(g, 0, -8, 96, 26, '#67854a', 6); // ụ đất đỉnh đồi
  duong(g, 'M-9 0L-6 -640L7 -640L10 0Z', '#4a3a26', 6);
  duong(g, 'M-3 -640L-1 0', 0, 5, '#7d6547');
  elip(g, 0, -656, 16, 16, '#ffd93b', 6);
  const seg = 7, fw = 404, fh = 252, top = -636;
  for (let i = 0; i < seg; i++) {
    const x0 = 6 + fw * i / seg, x1 = 6 + fw * (i + 1) / seg;
    const y0 = top + Math.sin(t * 4.6 - i * .85) * 13 * (i / seg + .25), y1 = top + Math.sin(t * 4.6 - (i + 1) * .85) * 13 * ((i + 1) / seg + .25);
    const h0 = fh * (1 - i / seg * .16), h1 = fh * (1 - (i + 1) / seg * .16);
    duong(g, `M${x0} ${y0}L${x1} ${y1}L${x1} ${y1 + h1}L${x0} ${y0 + h0}Z`, i % 2 ? '#b3162a' : '#c8202c', 1.6);
  }
  const sx = 6 + fw * .46, sy = top + fh * .46 + Math.sin(t * 4.6 - 3.2) * 12;
  g.save(); g.translate(sx, sy); g.rotate(Math.sin(t * 4.6 - 3.2) * .07); g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 34 : 84, a = i / 10 * TAU - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.fillStyle = '#ffd93b'; g.fill(); g.lineWidth = 5; g.strokeStyle = DEN; g.stroke(); g.restore();
  g.restore();
}
function lsHanhDong(s, t, T) { // hành động lịch sử phải THẤY rõ: đội kéo pháo, đào hầm đất bay, cắm cờ, xung phong
  if (!s.P || !s.P[s.ai]) return;
  if (!['ls_doi_phao','ls_dinh_doi'].includes(s.nen) && (!s.move || !['kéo pháo','đào hầm','cắm cờ','xung phong','giặt áo','nấu cơm','quét nhà','chạy'].includes(s.move))) return;
  const u = t - s.t0, cs = s.cs || .95, dir = (s.x1 !== undefined && s.x0 !== undefined && s.x1 < s.x0) ? -1 : 1;
  const ax = s.x0 !== undefined ? tron(s.x0, s.x1, mem(u / Math.max(.45,(s.t1-s.t0)*.8))) : XX(s, s.ai), ay = s.sanY;
  T(G);
  if (s.nen === 'ls_doi_phao' || s.move === 'kéo pháo') {
    const tien = mem(kep(u / Math.max(.6, (s.t1 - s.t0) * .85))), px = 610 + tien * 150, py = s.sanY + 44 - tien * 58;
    // dây kéo căng từ càng pháo tới tay/vai từng người trong đội (vẽ trước pháo, tay người nắm lên trên)
    for (const a of Object.keys(s.P)) { const q = s.P[a]; if (!(AI[q.ma] && (AI[q.ma].do === 'linh' || q.ma === 'dan_cong'))) continue;
      const hx = (a === s.ai && s.x0 !== undefined ? ax : XX(s, a)) - 86 * cs, hy = s.sanY - 296 * cs + Math.sin(t * 2.6) * 8 * cs;
      duong(G, `M${px + 120} ${py - 196}Q${(px + hx) / 2} ${(py - 196 + hy) / 2 + 26} ${hx} ${hy}`, 0, 13, '#4a3a26');
      duong(G, `M${px + 120} ${py - 196}Q${(px + hx) / 2} ${(py - 196 + hy) / 2 + 26} ${hx} ${hy}`, 0, 6, '#7d6547');
    }
    lsPhao(G, px, py, 1.02, t, tien + s.t0 * .04);
    nguoi(G, 'phao_binh', { x: px - 338, y: py - 6, s: cs, e: 'gian', m: 0, tenNV: 'day_phao', t: t + 3, lat: 0, di: 7, vung: 0, hanhDong: 'đẩy pháo' }); // người đẩy sau càng pháo
    for (let i = 0; i < 8; i++) { const k = (t * 1.4 + i / 8) % 1; elip(G, px - 260 - k * 170, py - 8 - k * 64, 17, 12, 'rgba(120,96,64,.65)'); }
  } else if (s.move === 'đào hầm') {
    const v = kep(u / Math.max(1,(s.t1-s.t0)));
    elip(G, ax + dir*320*cs, ay-4, (210+120*v)*cs, (40+26*v)*cs, '#6b543a', 6); // gờ hào
    elip(G, ax + dir*320*cs, ay-10*cs, (178+104*v)*cs, (30+20*v)*cs, '#2e2114'); // lòng hào tối sâu dần
    elip(G, ax + dir*320*cs, ay-16*cs, (120+70*v)*cs, (17+12*v)*cs, '#1d1409');
    duong(G, `M${ax - dir*430*cs} ${ay}Q${ax - dir*300*cs} ${ay-(120+80*v)*cs} ${ax - dir*150*cs} ${ay}Z`, '#7d6a48', 6); // đống đất cao dần
    for (let i = 0; i < 9; i++) elip(G, ax - dir*(380-i*26)*cs, ay-(26+((i*37)%50))*cs, 13*cs, 10*cs, i%2?'#5c4a33':'#96835e');
    for (let i=0;i<10;i++){ const k=(t*1.8+i/10)%1; elip(G, ax+dir*(300-k*520)*cs, ay-(40+Math.sin(k*Math.PI)*300)*cs, 15*cs,13*cs,'#6b543a'); } // đất bay
  } else if (s.nen === 'ls_dinh_doi' || s.move === 'cắm cờ') {
    const fx = 1240; lsCoDo(G, fx, s.sanY + 16, .96, t);
    for (let i = 0; i < 5; i++) { const k = (t * .8 + i / 5) % 1; elip(G, fx - 260 + k * 620, s.sanY - 520 - Math.sin(k * Math.PI) * 90, 13, 10, 'rgba(255,217,59,.8)'); } // pháo giấy ăn mừng
  } else if (s.move === 'xung phong') {
    for (const [dx, ma] of [[-380, 'bo_doi'], [-720, 'phao_binh']]) {
      nguoi(G, ma, { x: ax + dir * dx * cs, y: ay, s: cs * .94, e: 'gian', m: 0, tenNV: ma + dx, t: t + dx, lat: dir < 0 ? 1 : 0, di: 17, vung: 0, hanhDong: 'xung phong' });
    }
    for (let i = 0; i < 6; i++) duong(G, `M${ax - dir * (120 + i * 90) * cs} ${ay - (180 + i * 55) * cs}l${-dir * 130 * cs} 0`, 0, 7, 'rgba(255,255,255,.65)');
  } else if (s.move === 'giặt áo') {
    elip(G, ax + dir*280*cs, ay-60*cs, 210*cs, 90*cs, '#3d7ea6', 8); elip(G, ax + dir*280*cs, ay-120*cs, 190*cs, 52*cs, '#bfe3f5', 6);
    for (let i=0;i<9;i++){ const k=(t*1.6+i/9)%1; elip(G, ax+dir*(150+k*260)*cs, ay-(150+Math.sin(k*Math.PI)*150)*cs, 22*cs,20*cs,'rgba(255,255,255,.9)',4); }
    duong(G, `M${ax+dir*180*cs} ${ay-190*cs}Q${ax+dir*280*cs} ${ay-(280+Math.sin(t*6)*40)*cs} ${ax+dir*390*cs} ${ay-190*cs}L${ax+dir*360*cs} ${ay-110*cs}L${ax+dir*210*cs} ${ay-110*cs}Z`, '#e8f2fb', 7);
  } else if (s.move === 'nấu cơm') {
    duong(G, `M${ax+dir*130*cs} ${ay-40*cs}L${ax+dir*430*cs} ${ay-40*cs}L${ax+dir*400*cs} ${ay-230*cs}L${ax+dir*160*cs} ${ay-230*cs}Z`, '#33363d', 8);
    elip(G, ax+dir*280*cs, ay-235*cs, 140*cs, 34*cs, '#f5f0e0', 6);
    for (let i=0;i<6;i++){ const k=(t*.9+i/6)%1; G.globalAlpha=.5*(1-k); elip(G, ax+dir*(230+Math.sin(k*7+i)*60)*cs, ay-(300+k*260)*cs, (34+k*50)*cs,(26+k*40)*cs,'#ffffff'); } G.globalAlpha=1;
    for (let i=0;i<5;i++) duong(G, `M${ax+dir*(190+i*45)*cs} ${ay-10*cs}Q${ax+dir*(215+i*45)*cs} ${ay-(90+Math.sin(t*9+i)*26)*cs} ${ax+dir*(240+i*45)*cs} ${ay-10*cs}Z`, i%2?'#f07818':'#ffb52e', 5);
  } else if (s.move === 'quét nhà') {
    const goc = Math.sin(t*3.2)*.5;
    G.save(); G.translate(ax + dir*180*cs, ay-320*cs); G.rotate(dir*(0.55+goc)); duong(G,'M-14 0h28v300h-28z','#8a5a2b',7); duong(G,'M-90 300L90 300L130 430L-130 430Z','#d8b25a',7); for(let i=-4;i<=4;i++) duong(G,`M${i*18} 310L${i*30} 425`,0,5,'#a8843a'); G.restore();
    for (let i=0;i<8;i++){ const k=(t*1.5+i/8)%1; elip(G, ax+dir*(320+k*260)*cs, ay-(20+k*90)*cs, 20*cs,15*cs,'rgba(190,170,140,.75)'); }
  } else if (s.move === 'chạy') {
    for (let i=0;i<6;i++) duong(G, `M${ax-dir*(140+i*95)*cs} ${ay-(170+i*60)*cs}l${-dir*140*cs} 0`, 0, 7, 'rgba(255,255,255,.65)');
    for (let i=0;i<7;i++){ const k=(t*2+i/7)%1; elip(G, ax-dir*(80+k*300)*cs, ay-8-k*60*cs, 17*cs,13*cs,'rgba(160,140,110,.7)'); }
  }
}
// NỀN LỊCH SỬ HOẠT HÌNH: vẽ hoàn toàn bằng mã, không ảnh, không AI
const LS_NEN = n => typeof n === 'string' && n.startsWith('ls_');
// Nền lịch sử vẽ tràn ngoài khung gốc (-900..3320 x, -1500..3000 y) để khung dọc rộng không lộ mép/cắt pháo-cờ.
const lsRand = hat => { let h = hat * 2654435761 >>> 0; return () => { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; }; };
function lsNui(g, y, mau, cao, hat) { // dãy núi nhiều lớp: mặt sáng/tối, rừng thông li ti, sương
  const r = lsRand(hat * 97 + 13), dinh = [];
  for (let x = -900; x <= BW + 900;) { const buoc = 250 + r() * 260; dinh.push([x + buoc / 2, y - cao * (.3 + r() * .55), buoc]); x += buoc; }
  const q = g.createLinearGradient(0, y - cao, 0, y + 300); q.addColorStop(0, mauSang(mau, .38)); q.addColorStop(1, mauDam(mau, .62));
  g.fillStyle = q; g.beginPath(); g.moveTo(-900, y);
  dinh.forEach(([x, yy, buoc], i) => { g.quadraticCurveTo(x - buoc * .34, yy + cao * .18, x, yy); g.quadraticCurveTo(x + buoc * .34, yy + cao * .16, x + buoc / 2, y - cao * (.08 + ((i * 37 + hat) % 10) / 40)); });
  g.lineTo(BW + 900, y); g.lineTo(BW + 900, BH + 1700); g.lineTo(-900, BH + 1700); g.closePath(); g.fill();
  dinh.forEach(([x, yy], i) => { // mặt núi khuất nắng
    g.globalAlpha = .12; duong(g, `M${x} ${yy}L${x + 130} ${y - cao * .3}L${x + 40} ${y + 60}Z`, '#16301e'); g.globalAlpha = 1;
    g.globalAlpha = .16; duong(g, `M${x} ${yy}L${x - 110} ${y - cao * .34}L${x - 20} ${y + 40}Z`, '#ffffff'); g.globalAlpha = 1;
  });
  for (let i = 0; i < 110; i++) { // rừng thông trên sườn
    const x = -860 + r() * (BW + 1720), yy = y - cao * .1 - r() * cao * .42, s = 5 + r() * 9;
    g.globalAlpha = .16 + r() * .26; duong(g, `M${x} ${yy - s * 2.1}L${x + s * .62} ${yy}L${x - s * .62} ${yy}Z`, mauDam(mau, .52)); g.globalAlpha = 1;
  }
  g.globalAlpha = .13; elip(g, 700, y - cao * .3, 900, 54, '#ffffff'); elip(g, 1900, y - cao * .44, 760, 44, '#ffffff'); g.globalAlpha = 1; // sương núi
}
function lsCay(g, x, y, s, hat = 1) { // cây thật: thân cong có cành, tán nhiều cụm lá đậm/nhạt, không kẹo mút
  const r = lsRand(hat * 131 + Math.round(x));
  g.globalAlpha = .25; elip(g, x + 16 * s, y + 4 * s, 92 * s, 15 * s, '#000'); g.globalAlpha = 1;
  duong(g, `M${x - 15 * s} ${y}Q${x - 8 * s} ${y - 92 * s} ${x - 4 * s} ${y - 150 * s}L${x + 9 * s} ${y - 150 * s}Q${x + 13 * s} ${y - 80 * s} ${x + 19 * s} ${y}Z`, '#5a4028', 5);
  duong(g, `M${x} ${y - 118 * s}Q${x - 52 * s} ${y - 152 * s} ${x - 84 * s} ${y - 196 * s}`, 0, 11 * s, '#5a4028');
  duong(g, `M${x + 4 * s} ${y - 132 * s}Q${x + 56 * s} ${y - 164 * s} ${x + 88 * s} ${y - 204 * s}`, 0, 10 * s, '#4e3822');
  duong(g, `M${x - 6 * s} ${y - 40 * s}Q${x - 2 * s} ${y - 96 * s} ${x + 2 * s} ${y - 146 * s}`, 0, 5 * s, '#7d5a36');
  const cum = [[0, -238, 96, 80], [-78, -196, 66, 56], [80, -200, 70, 58], [-40, -266, 62, 50], [46, -270, 60, 48], [0, -196, 76, 58]];
  cum.forEach(([dx, dy, a, b], i) => {
    const mau = ['#3f6b35', '#4a7a3e', '#355e2e', '#55854a', '#446f3a', '#3a6331'][i];
    elip(g, x + dx * s, y + dy * s, a * s, b * s, gradDoc(g, 0, y + (dy - b) * s, 0, y + (dy + b) * s, mau), 5);
  });
  for (let i = 0; i < 26; i++) { const a = r() * TAU, d = r() * 92 * s; g.globalAlpha = .25 + r() * .35; elip(g, x + Math.cos(a) * d, y - 228 * s + Math.sin(a) * d * .72, (7 + r() * 13) * s, (5 + r() * 8) * s, r() > .5 ? '#7fae5c' : '#2c4f26'); g.globalAlpha = 1; }
}
function lsDa(g, x, y, s, hat = 1) { const r = lsRand(hat * 57 + Math.round(x));
  duong(g, `M${x - 52 * s} ${y}L${x - 30 * s} ${y - 38 * s}L${x + 8 * s} ${y - 52 * s}L${x + 48 * s} ${y - 26 * s}L${x + 56 * s} ${y}Z`, '#8a8f84', 5);
  duong(g, `M${x - 30 * s} ${y - 38 * s}L${x + 8 * s} ${y - 52 * s}L${x + 20 * s} ${y - 8 * s}L${x - 14 * s} ${y - 6 * s}Z`, '#a8ada0');
  duong(g, `M${x + 8 * s} ${y - 52 * s}L${x + 48 * s} ${y - 26 * s}L${x + 56 * s} ${y}L${x + 20 * s} ${y - 8 * s}Z`, '#6e7368');
}
function lsCoTu(g, x, y, s, mau = '#4a7a3e') { for (let i = -2; i <= 2; i++) co(g, x, y, x + i * 9 * s, y - 30 * s, x + i * 17 * s, y - (44 + Math.abs(i) * -6) * s, 5 * s, mau); }
function lsBaoCat(g, y, s = 1) { for (let r = 0; r < 2; r++) for (let x = -760 + r * 95; x < BW + 820; x += 190) { const bx = x, by = y + r * 62 * s; duong(g, `M${bx - 98 * s} ${by}Q${bx - 100 * s} ${by - 56 * s} ${bx - 42 * s} ${by - 62 * s}L${bx + 46 * s} ${by - 62 * s}Q${bx + 100 * s} ${by - 54 * s} ${bx + 98 * s} ${by}Q${bx} ${by + 30 * s} ${bx - 98 * s} ${by}Z`, gradDoc(g, 0, by - 62 * s, 0, by + 30 * s, r ? '#96835e' : '#a8936a'), 6); co(g, bx - 58 * s, by - 34 * s, bx, by - 44 * s, bx + 58 * s, by - 34 * s, 4, 'rgba(90,70,45,.55)'); } }
function lsKhoi(g, x, y, t, s = 1) { for (let i = 0; i < 5; i++) { const k = ((t * .22 + i / 5) % 1); g.globalAlpha = .32 * (1 - k); elip(g, x + Math.sin(k * 6 + i) * 34 * s, y - k * 330 * s, (42 + k * 90) * s, (34 + k * 70) * s, '#5a5a60'); } g.globalAlpha = 1; }
function veNenLS(g, nen, t) {
  const troi = g.createLinearGradient(0, -1500, 0, 1100);
  troi.addColorStop(0, '#5f9fd0'); troi.addColorStop(.42, '#9fd0e8'); troi.addColorStop(.72, '#d9e8c8'); troi.addColorStop(1, '#f2dfae');
  g.fillStyle = troi; g.fillRect(-900, -1500, BW + 1800, 2600);
  const nang = g.createRadialGradient(1660, 130, 40, 1820, 130, 560); nang.addColorStop(0, 'rgba(255,236,170,.95)'); nang.addColorStop(.22, 'rgba(255,217,59,.55)'); nang.addColorStop(1, 'rgba(255,217,59,0)');
  g.fillStyle = nang; g.fillRect(1150, -540, 1400, 1400); elip(g, 1660, 130, 88, 88, '#ffd93b', 7);
  [[620, -190], [760, -140], [1500, -230]].forEach(([x, y]) => { co(g, x - 34, y, x - 10, y - 16, x + 2, y, 5, 'rgba(40,60,80,.65)'); co(g, x + 2, y, x + 16, y - 16, x + 38, y, 5, 'rgba(40,60,80,.65)'); }); // chim xa
  g.globalAlpha = .88; [[360, 170, 1.1], [1120, 96, .85], [1760, 300, .7], [-260, 330, .8], [2620, 210, .9], [700, -260, .95], [1500, -330, .8]].forEach(([x, y, s]) => { elip(g, x, y, 176 * s, 50 * s, '#ffffff'); elip(g, x - 96 * s, y + 18 * s, 112 * s, 38 * s, '#f4f8fb'); elip(g, x + 104 * s, y + 15 * s, 124 * s, 40 * s, '#ffffff'); elip(g, x + 8 * s, y - 30 * s, 96 * s, 40 * s, '#ffffff'); }); g.globalAlpha = 1;
  lsNui(g, 790, '#7fa8b0', 540, 2); lsNui(g, 925, '#5d8f6c', 410, 7); lsNui(g, 1035, '#47784a', 300, 13);
  const dat = g.createLinearGradient(0, 840, 0, BH + 1600); dat.addColorStop(0, '#84a85c'); dat.addColorStop(.34, '#6d8f4c'); dat.addColorStop(.68, '#55703c'); dat.addColorStop(1, '#3d552c');
  g.fillStyle = dat; g.fillRect(-900, 900, BW + 1800, BH + 800);
  const r = lsRand(41);
  for (let i = 0; i < 340; i++) { const x = -860 + r() * (BW + 1720), y = 920 + r() * 1500; g.globalAlpha = .1 + r() * .16; elip(g, x, y, 16 + r() * 52, 5 + r() * 14, r() > .42 ? '#3f612e' : '#a8c078'); g.globalAlpha = 1; }
  const doc = (pts, mau) => { g.fillStyle = mau; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  if (nen === 'ls_doi_phao') {
    doc([[-900, 1420], [-900, 1260], [500, 1010], [1500, 800], [2480, 680], [3320, 620], [3320, 3000], [-900, 3000]], '#67854a'); // sườn đồi
    doc([[-900, 3000], [-900, 1560], [620, 1180], [1560, 920], [2100, 980], [1180, 1280], [240, 3000]], '#9a825e'); // đường đất kéo pháo
    for (const [off, mau, wd] of [[-52, 'rgba(90,70,45,.75)', 17], [58, 'rgba(90,70,45,.75)', 17], [0, 'rgba(190,165,120,.5)', 44]]) // vệt bánh pháo + đất xới
      duong(g, `M-240 ${1900 + off}Q700 ${1240 + off} 1580 ${952 + off}`, 0, wd, mau);
    [[240, 1080, 1.05], [2050, 820, .95], [2320, 960, 1.15], [-120, 1220, 1.2], [1860, 700, .7]].forEach(([x, y, s], i) => lsCay(g, x, y, s, i + 3));
    [[420, 1240, 1], [1760, 1020, .8], [980, 1330, .7], [2220, 1140, 1.1]].forEach(([x, y, s], i) => lsDa(g, x, y, s, i + 5));
    for (let i = 0; i < 42; i++) lsCoTu(g, -500 + r() * 3300, 1040 + r() * 760, .8 + r() * .9);
    lsKhoi(g, 2280, 760, t, 1.1);
  } else if (nen === 'ls_ham_hao') {
    [[180, 980, 1], [760, 930, .85], [1680, 940, .9], [2280, 990, 1.1], [-320, 1040, 1.15]].forEach(([x, y, s], i) => lsCay(g, x, y, s, i + 8));
    lsKhoi(g, 500, 880, t); lsKhoi(g, 2050, 850, t + 2, 1.2);
    doc([[-900, 3000], [-900, 1180], [900, 1080], [3320, 1180], [3320, 3000]], '#7d6a48'); // mặt đất chiến hào
    for (let i = 0; i < 130; i++) { const x = -820 + r() * (BW + 1640), y = 1120 + r() * 900; g.globalAlpha = .14 + r() * .18; elip(g, x, y, 22 + r() * 60, 7 + r() * 16, r() > .5 ? '#5c4a33' : '#a08b62'); g.globalAlpha = 1; }
    for (let i = 0; i < 9; i++) { const x = -420 + i * 400; duong(g, `M${x} 1160L${x + 66} 980L${x + 104} 1160Z`, '#5a4028', 6); duong(g, `M${x + 66} 980L${x + 104} 1160L${x + 66} 1160Z`, '#4a3421'); } // cọc rào
    [[300, 1260, .9], [1980, 1240, 1]].forEach(([x, y, s], i) => lsDa(g, x, y, s, i + 9));
  } else if (nen === 'ls_dinh_doi') {
    doc([[-900, 3000], [-900, 1500], [300, 1050], [1080, 760], [1600, 720], [2400, 1010], [3320, 1400], [3320, 3000]], '#67854a'); // đỉnh đồi (cờ tiền cảnh vẽ ở lsHanhDong)
    doc([[420, 3000], [860, 1180], [1300, 880], [1520, 930], [1120, 1240], [900, 3000]], '#9a825e'); // đường lên đỉnh
    duong(g, 'M700 1900Q1020 1240 1400 940', 0, 15, 'rgba(90,70,45,.7)');
    [[200, 1120, 1.05], [2180, 980, 1.1], [-260, 1280, 1.2], [2480, 1180, .9]].forEach(([x, y, s], i) => lsCay(g, x, y, s, i + 14));
    [[560, 1260, .9], [1960, 1160, 1]].forEach(([x, y, s], i) => lsDa(g, x, y, s, i + 15));
    for (let i = 0; i < 36; i++) lsCoTu(g, -500 + r() * 3300, 1020 + r() * 820, .8 + r() * .9);
    lsBaoCat(g, 1310, .92); lsKhoi(g, 320, 940, t);
  } else if (nen === 'ls_nui_rung') {
    for (let i = 0; i < 13; i++) lsCay(g, -420 + i * 300, 1040 + (i % 3) * 70, .95 + (i % 3) * .24, i + 20);
    doc([[700, 3000], [980, 1160], [880, 980], [1180, 920], [1540, 840], [1680, 900], [1300, 1010], [1180, 1120], [1420, 3000]], '#9a825e');
    for (let i = 0; i < 30; i++) lsCoTu(g, -600 + r() * 3500, 1080 + r() * 700, .9 + r());
  } else if (nen === 'ls_chien_truong') {
    [[380, 1170], [1080, 1260], [1780, 1180], [700, 1330], [2150, 1300]].forEach(([x, y]) => { elip(g, x, y, 205, 46, '#5c4a33', 6); elip(g, x, y - 9, 138, 31, '#40301f'); elip(g, x - 60, y - 22, 52, 18, '#7d6a48'); });
    g.save(); g.translate(1960, 1000); g.scale(1.3, 1.3); DO['xe tăng'](g, '', t); g.restore();
    const px = ((t * 260) % 3600) - 700; g.save(); g.translate(px, 300 + Math.sin(t * 2) * 24); g.scale(.85, .85); DO['máy bay'](g, '', t); g.restore();
    [[160, 1040, .95], [2380, 1060, 1.05]].forEach(([x, y, s], i) => lsCay(g, x, y, s, i + 30));
    lsKhoi(g, 420, 1100, t, 1.2); lsKhoi(g, 1560, 1040, t + 1.4);
  } else { // làng chiến
    [[360, 1010], [1200, 950], [2020, 1020]].forEach(([x, y]) => {
      duong(g, `M${x - 235} ${y}L${x - 235} ${y - 195}L${x + 235} ${y - 195}L${x + 235} ${y}Z`, gradDoc(g, 0, y - 195, 0, y, '#e8dcc0'), 8);
      duong(g, `M${x - 300} ${y - 185}L${x} ${y - 365}L${x + 300} ${y - 185}L${x + 250} ${y - 160}L${x} ${y - 318}L${x - 250} ${y - 160}Z`, '#8a5a3a', 8);
      duong(g, `M${x - 64} ${y}L${x - 64} ${y - 145}L${x + 64} ${y - 145}L${x + 64} ${y}Z`, '#5a4028', 6);
      duong(g, `M${x - 180} ${y - 150}h76v66h-76zM${x + 104} ${y - 150}h76v66h-76z`, '#bfe3f5', 6);
    });
    for (let i = 0; i < 8; i++) lsCay(g, -300 + i * 420, 1120, .9, i + 36);
    lsCoDo(g, 1200, 980, .62, t);
  }
  // sương/khí quyển phủ nhẹ toàn cảnh
  g.globalAlpha = .1; elip(g, 500, 860, 1100, 70, '#ffffff'); elip(g, 2000, 940, 900, 60, '#ffffff'); g.globalAlpha = 1;
}
let DUONG = n => n.startsWith('cu/') ? `../ke_chuyen/nen/${n.slice(3)}.jpg` : `nen/${n}.jpg`;
function bia(ng) { const s = TL.cu.find(s => s.k === 'tat') || TL.cu.find(s => s.k === 'mat') || TL.cu.find(s => s.k === 'noi' && s.P[s.ai].e === 'soc' && s.t0 > 3) || TL.cu.find(s => s.P) || TL.cu[0], pd = TL.phude, ten = KB.ten; TL.phude = []; KB.ten = ' '; ve(s.t0 + Math.min(.62, (s.t1 - s.t0) * .5), ng); TL.phude = pd; KB.ten = ten; if (KB.kieu === 'ke' && !ng) return; const q = G.createLinearGradient(0, H * .55, 0, H); q.addColorStop(0, 'rgba(10,8,20,0)'); q.addColorStop(1, 'rgba(10,8,20,.9)'); G.fillStyle = q; G.fillRect(0, 0, W, H); const co_ = ng ? 130 : 124; G.font = CHU(co_); const tu = ten.toUpperCase().split(' '), D = []; for (const w of tu) { const d = D[D.length - 1]; if (d && G.measureText([...d, w].join(' ')).width < W * .88) d.push(w); else D.push([w]); } D.forEach((d, i) => vien(G, d.join(' '), W / 2, H * (ng ? .9 : .84) - (D.length - 1 - i) * co_ * 1.15, co_, i % 2 ? '#fff' : '#ffd93b', 30)); }
async function nap(kb) { await document.fonts.load('900 40px T', 'Ắ'); for (const n of new Set(kb.canh.map(c => c.nen))) { if (ANH[n]) continue; if (LS_NEN(n)) { const cv = document.createElement('canvas'); cv.width = BW; cv.height = BH; veNenLS(cv.getContext('2d'), n, 1); ANH[n] = cv; continue; } const i = new Image(); i.src = DUONG(n); await i.decode(); ANH[n] = i; } }

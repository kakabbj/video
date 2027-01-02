// MÁY ĐỌC KỊCH BẢN: chữ -> cảnh, góc quay, cử chỉ, phụ đề. Dùng nhan_vat.js + kho.js. Khung ngang và dọc dùng chung.
const C = document.getElementById('c'), G = C.getContext('2d', { alpha: false }), BW = 2420, BH = 1351; let W = 1080, H = 1920, NG = 0, VU = 0; // VU: kiểu một người kể, khung dọc, hình nằm giữa hai dải tên phim
const CHU = (s, w = 900) => `${w} ${s}px T`;
const vien = (g, s, x, y, co_, f, w = 14, v = DEN, cn = 'center') => { g.font = CHU(co_); g.textAlign = cn; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = v; g.strokeText(s, x, y); g.fillStyle = f; g.fillText(s, x, y); };
const bo = s => s.normalize('NFC').toLowerCase().trim();
const themNoi = ds => (ds || []).forEach(n => { if (n && /^[a-z0-9_]+$/.test(n.id || '') && n.ten) NOI['cu/' + n.id] = [bo(n.ten)]; }); // hình nền anh tự tải lên (dùng chung kho với Kể chuyện)
const NOI = { ls_doi_phao: ['đồi pháo', 'kéo pháo', 'dốc pháo', 'pháo lên đồi'], ls_ham_hao: ['hầm hào', 'chiến hào', 'hào giao thông', 'công sự'], ls_dinh_doi: ['đỉnh đồi', 'cắm cờ', 'nóc hầm', 'đồi a1', 'đồi độc lập'], ls_nui_rung: ['núi rừng', 'đường rừng', 'trường sơn', 'đường mòn'], ls_chien_truong: ['chiến trường', 'trận địa', 'bãi chiến'], ls_lang_chien: ['làng chiến', 'làng kháng chiến'], // tên gọi trong kịch bản -> hình nền
  phong_tong_tai: ['phòng tổng tài', 'phòng làm việc', 'văn phòng'], biet_thu_trong: ['biệt thự', 'phòng khách biệt thự'], cong_biet_thu_mua: ['cổng biệt thự đêm mưa', 'cổng biệt thự'], phong_hop: ['phòng họp', 'công ty'],
  le_duong: ['lễ đường', 'đám cưới'], sanh_tiec: ['sảnh tiệc', 'tiệc'], phong_co_dau: ['phòng cô dâu', 'phòng trang điểm'], cua_khach_san: ['khách sạn', 'cửa khách sạn'],
  phong_benh_vip: ['phòng bệnh', 'bệnh viện', 'phòng khám', 'trạm y tế', 'phòng cấp cứu'], quan_ca_phe: ['quán cà phê', 'cà phê'], ham_xe: ['hầm xe', 'hầm để xe'], nha_kho_hoang: ['nhà kho hoang', 'nhà kho'],
  dao_quan: ['đạo quán', 'trên núi', 'chùa làng', 'đình làng', 'miếu'], hieu_thuoc_nam: ['hiệu thuốc', 'tiệm thuốc'], dai_dien: ['đại điện', 'hoàng cung', 'cung điện', 'triều đình', 'điện vàng'], ngu_hoa_vien: ['ngự hoa viên'], khue_phong: ['khuê phòng', 'phòng cổ trang'], pho_co: ['phố cổ'], san_hoang_cung: ['sân hoàng cung', 'cổng hoàng cung'], nha_lao_co: ['nhà lao', 'ngục'],
  'cu/nha_que': ['sân nhà quê', 'hiên nhà quê', 'nhà quê', 'hiên nhà', 'sân nhà', 'trong nhà', 'gian nhà', 'nhà tranh', 'gian giữa', 'bờ ao', 'giếng làng', 'sân gạch', 'nhà'], 'cu/lang_que': ['làng quê', 'cổng làng quê', 'cổng làng', 'đầu làng', 'đường làng', 'bến đò', 'bến sông', 'lũy tre'], 'cu/cho': ['chợ quê', 'chợ làng', 'chợ phiên', 'chợ'], 'cu/cong_truong': ['công trường'], 'cu/xom_tro': ['hành lang nhà trọ', 'hành lang dãy trọ', 'dãy nhà trọ', 'xóm trọ'], 'cu/pho_viet': ['phố huyện', 'thị trấn', 'đường phố', 'phố'], 'cu/san_thuong': ['sân thượng'], 'cu/ruong_lua': ['ruộng lúa', 'cánh đồng lúa', 'cánh đồng', 'bờ đê', 'ruộng', 'đồng lúa'], 'cu/ngan_hang': ['ngân hàng'], 'cu/bep_nha': ['bếp củi', 'gian bếp', 'nhà bếp', 'bếp'],
  'cu/san_bay': ['sân bay'], 'cu/ky_tuc_xa': ['ký túc xá'], 'cu/phong_tro_dai': ['phòng trọ'], 'cu/phong_tro_dai_dem': ['phòng trọ nhỏ, đêm', 'phòng trọ đêm mưa', 'phòng trọ đêm', 'phòng trọ, đêm'], 'cu/lop_hoc': ['lớp học', 'phòng học', 'lớp'], 'cu/cong_dai_hoc': ['cổng trường làng', 'trường làng', 'sân trường', 'cổng trường', 'trường đại học', 'trường học'], 'cu/thu_vien': ['thư viện'], 'cu/bep_quan': ['bếp quán', 'bếp nhà hàng'], 'cu/quan_an_dai': ['quán mì', 'quán ăn'], 'cu/quan_tra_sua': ['quán trà sữa'], 'cu/cua_hang': ['cửa hàng tiện lợi', 'siêu thị'], 'cu/kho_dong_hang': ['kho hàng', 'xưởng'], 'cu/cho_dem': ['chợ đêm'], 'cu/pho_dai': ['phố đêm đài loan', 'phố đêm'], 'cu/pho_dai_ngay': ['phố đài loan'], 'cu/san_ga': ['sân ga', 'ga tàu'] };
// VÙNG ĐỨNG của từng nền: [x trái, x phải, y bàn chân, cỡ người]. Chỉ gồm chỗ sàn trống (thảm, đường, sân), không có đồ đạc.
const DUNG = { ls_doi_phao: [820, 1600, 1140, .62], ls_ham_hao: [820, 1600, 1160, .62], ls_dinh_doi: [820, 1600, 1180, .62], ls_nui_rung: [820, 1600, 1170, .62], ls_chien_truong: [820, 1600, 1160, .62], ls_lang_chien: [820, 1600, 1170, .62], biet_thu_trong: [660, 1760, 1080, .82], cong_biet_thu_mua: [640, 1780, 1100, .84], cua_khach_san: [730, 1690, 1110, .8], dai_dien: [690, 1730, 1120, .8], dao_quan: [560, 1860, 1120, .82], ham_xe: [640, 1780, 1080, .82], hieu_thuoc_nam: [640, 1800, 1150, .88], khue_phong: [660, 1720, 1140, .88], le_duong: [780, 1640, 1110, .78], ngu_hoa_vien: [600, 1820, 1140, .84], nha_kho_hoang: [640, 1780, 1110, .84], nha_lao_co: [640, 1780, 1100, .84], pho_co: [660, 1600, 1110, .82], phong_benh_vip: [1090, 1690, 1120, .84], phong_co_dau: [640, 1780, 1130, .86], phong_hop: [620, 1780, 1120, .84], phong_tong_tai: [620, 1800, 1120, .86], quan_ca_phe: [640, 1780, 1110, .85], san_hoang_cung: [600, 1820, 1130, .78], sanh_tiec: [720, 1700, 1110, .8],
  'cu/nha_que': [900, 1760, 1120, .84], 'cu/lang_que': [560, 1300, 1190, .8], 'cu/cho': [700, 1740, 1130, .84], 'cu/cong_truong': [520, 1800, 1130, .84], 'cu/xom_tro': [980, 1580, 1210, .92], 'cu/pho_viet': [580, 1840, 1130, .84], 'cu/san_thuong': [480, 1880, 1090, .84], 'cu/ruong_lua': [640, 1700, 1140, .8], 'cu/ngan_hang': [520, 1740, 1120, .84], 'cu/bep_nha': [540, 1760, 1130, .92],
  'cu/san_bay': [600, 1820, 1120, .84], 'cu/ky_tuc_xa': [860, 1560, 1200, .86], 'cu/phong_tro_dai': [900, 1800, 1150, .88], 'cu/phong_tro_dai_dem': [900, 1800, 1150, .88], 'cu/lop_hoc': [640, 1780, 1130, .84], 'cu/cong_dai_hoc': [620, 1800, 1140, .82], 'cu/thu_vien': [860, 1560, 1150, .82], 'cu/bep_quan': [640, 1780, 1130, .86], 'cu/quan_an_dai': [760, 1660, 1140, .86], 'cu/quan_tra_sua': [560, 1860, 1150, .86], 'cu/cua_hang': [660, 1700, 1130, .86], 'cu/kho_dong_hang': [700, 1720, 1130, .82], 'cu/cho_dem': [720, 1700, 1130, .82], 'cu/pho_dai': [640, 1780, 1140, .82], 'cu/pho_dai_ngay': [640, 1780, 1140, .82], 'cu/san_ga': [440, 1180, 1140, .82] };
const TOI = { cong_biet_thu_mua: .3, cua_khach_san: .16, ham_xe: .2, nha_kho_hoang: .24, nha_lao_co: .22, 'cu/san_thuong': .28 };
const TIENG = { cong_biet_thu_mua: 'mua', cua_khach_san: 'pho', 'cu/pho_viet': 'pho', pho_co: 'que', ngu_hoa_vien: 'que', dao_quan: 'que', 'cu/nha_que': 'que', 'cu/lang_que': 'que', 'cu/ruong_lua': 'que', 'cu/cho': 'pho', 'cu/cho_dem': 'pho', 'cu/pho_dai': 'pho', 'cu/pho_dai_ngay': 'pho', 'cu/cong_dai_hoc': 'que', 'cu/phong_tro_dai_dem': 'dem', 'cu/san_thuong': 'dem' };
const MAT = [['binh_tinh', ['bình tĩnh', 'điềm tĩnh', 'ôn hòa', 'thong thả']], ['kien_quyet', ['kiên quyết', 'quyết tâm', 'dứt khoát', 'quyết đoán']], ['xuc_dong', ['xúc động', 'nghẹn ngào', 'rưng rưng']], ['tu_hao', ['tự hào', 'hãnh diện', 'phấn khởi', 'hào hứng', 'sĩ diện', 'tự tin', 'oai phong', 'ngẩng cao đầu']], ['lo_lang', ['lo lắng', 'lo âu', 'bất an']], ['nghiem', ['nghiêm nghị', 'nghiêm']], ['soc', ['biến sắc', 'mặt biến sắc', 'sốc', 'hoảng', 'giật mình', 'sợ', 'kinh ngạc', 'mặt tái mét', 'tái mét', 'mặt tái', 'trắng bệch']], ['gian', ['giận', 'tức', 'quát', 'gằn', 'độc ác']], ['khoc', ['khóc', 'đau', 'nức nở']], ['vua', ['vênh', 'nhếch', 'khinh', 'kiêu', 'mỉa', 'đắc ý']], ['cuoi', ['cười', 'vui']], ['lanh', ['lạnh', 'lạnh lùng']], ['ngo', ['ngơ', 'khó hiểu', 'ngạc nhiên']], ['thuong', ['xịu xuống', 'xịu', 'nhăn mặt', 'nhăn tít', 'ái ngại', 'lo', 'buồn', 'thương']], ['yeu', ['yêu', 'xao xuyến', 'dịu dàng', 'bẽn lẽn', 'e thẹn', 'thẹn thùng', 'ngượng ngùng', 'rụt rè']], ['n', ['bình thường', 'hồn nhiên', 'hiền lành', 'trìu mến', 'âu yếm', 'lạnh tanh', 'tỉnh queo', 'dửng dưng', 'thờ ơ', 'lạnh nhạt']], ['cuoi', ['tủm tỉm', 'khúc khích', 'phì cười', 'tươi rói', 'rạng ngời', 'mím môi cười']], ['khoc', ['sụt sùi', 'rơm rớm', 'chạnh lòng', 'xót xa', 'đau lòng', 'u sầu', 'sầu não', 'não nề', 'mệt nhoài', 'rã rời', 'ấm ức', 'tủi thân', 'dỗi']], ['ngo', ['ngơ ngác', 'chết lặng', 'há hốc mồm', 'mắt tròn xoe', 'sững sờ']], ['gian', ['hầm hầm', 'hằm hằm', 'gầm gừ', 'quát tháo', 'đe dọa', 'ra lệnh', 'gằn giọng']], ['vua', ['kênh kiệu', 'vênh váo', 'đắc chí', 'hách dịch', 'trịch thượng']]];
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
  'chạy': t => ({ tayP: [.8 + song(t, 6, .25), 1.1], tayT: [.8 - song(t, 6, .25), 1.1], nghieng: .14 }),
  'lái xe': t => ({ tayP: [1.05, .65], tayT: [1.05, .65], nghieng: .05 }),
  'vứt rác': t => ({ tayP: [tron(.4, 1.9, mem((t - .55) / .25)), .3], tayT: [.5, .5], nghieng: .1 }),
  'bỏ đi': t => ({ tayP: [.7 + song(t, 5, .14), .9], tayT: [.7 - song(t, 5, .14), .9], nghieng: .06 }),
  'đi vào': t => ({ tayP: [.7 + song(t, 5, .14), .9], tayT: [.7 - song(t, 5, .14), .9] }),
  'chạy ra': t => ({ tayP: [.8 + song(t, 7, .28), 1.1], tayT: [.8 - song(t, 7, .28), 1.1], nghieng: .16 }),
  'chạy tới': t => ({ tayP: [.8 + song(t, 7, .28), 1.1], tayT: [.8 - song(t, 7, .28), 1.1], nghieng: .14 }),
  'bước tới': t => ({ tayP: [.7 + song(t, 5, .13), .9], tayT: [.7 - song(t, 5, .13), .9], nghieng: .05 }),
  'lùi lại': t => ({ tayP: [1.1, .7], tayT: [1.1, .7], nghieng: -.07 }),
  'đứng dậy': t => ({ nghieng: tron(.24, 0, mem(t / .5)), tayP: [.6, .6], tayT: [.6, .6] }),
  'kéo pháo': t => ({ tayP: [1.15 + song(t, 2.6, .16), .55], tayT: [1.15 + song(t, 2.6, .16), .55], nghieng: .24, dau: .08 }),
  'đào hầm': t => ({ tayP: [1.05 + song(t, 3.4, .2), .75], tayT: [.85 - song(t, 3.4, .2), .95], nghieng: .26, dau: .16 }),
  'cắm cờ': t => ({ tayP: [tron(.4, 2.75, mem(t / .5)), .12], tayT: [.7, .7], nghieng: -.04, dau: -.08 }),
  'xung phong': t => ({ tayP: [.85 + song(t, 6.5, .3), 1.05], tayT: [.85 - song(t, 6.5, .3), 1.05], nghieng: .18 }),
  'bắn súng': t => ({ tayP: [1.5 + song(t, 11, .035), .18], tayT: [1.32 + song(t, 11, .035), .42], nghieng: .06, dau: .03 }),
  'hô vang': t => ({ tayP: [2.7 + song(t, 5, .14), .1], tayT: [.4, .3], nghieng: -.03, dau: -.06 }),
  'vác đạn': t => ({ tayP: [2.45, .55], tayT: [2.45, .55], nghieng: .1, dau: .1 }),
  'dội nước': t => ({ tayP: [1.9 + song(t, 2.6, .18), .45], tayT: [.7, .7], nghieng: .12, dau: .1 }),
  'kỳ lưng': t => ({ tayP: [1.15 + song(t, 4.2, .14), .85], tayT: [.6, .6], nghieng: .16, dau: .12 }),
  'tắm': t => ({ tayP: [1.1 + song(t, 3.6, .16), 1.2], tayT: [.9 - song(t, 3.6, .16), 1.1], nghieng: .08, rung: 1 }),
  'rót nước': t => ({ tayP: [1.35 + song(t, 1.9, .1), .55], tayT: [.8, .8], nghieng: .1, dau: .12 }),
  'tưới cây': t => ({ tayP: [1.25 + song(t, 2.2, .12), .6], tayT: [.5, .5], nghieng: .1, dau: .1 }),
  'thả diều': t => ({ tayP: [2.1 + song(t, 1.8, .12), .35], tayT: [.8, .8], nghieng: -.05, dau: -.14 }),
  'đạp xe': t => ({ tayP: [1.05, .65], tayT: [1.05, .65], nghieng: .12, dau: -.04 }),
  'gánh': t => ({ tayP: [2.3, .5], tayT: [2.3, .5], nghieng: .08, dau: .06 }),
  'bưng mâm': t => ({ tayP: [1.05, .8], tayT: [1.05, .8], nghieng: .05, dau: .08 }),
  'thổi lửa': t => ({ tayP: [.9, .8], tayT: [.9, .8], nghieng: .3, dau: .18 }),
  'chui chăn': t => ({ tayP: [.8, 1.1], tayT: [.8, 1.1], nghieng: .14, dau: .1 }),
  'đeo cặp': t => ({ tayP: [.7 + song(t, 5, .14), .9], tayT: [.7 - song(t, 5, .14), .9], nghieng: .06 }),
  'rửa bát': t => ({ tayP: [.95 + song(t, 3.4, .12), .75], tayT: [.95 - song(t, 3.4, .12), .75], nghieng: .16, dau: .13 }),
  'ngồi xuống': t => ({ nghieng: tron(0, .2, mem(t / .5)), tayP: [.6, .7], tayT: [.6, .7] }),
  'vẫy tay': t => ({ tayP: [2.3 + song(t, 5, .18), .25], dau: -.04 }), 'xua tay': t => ({ tayP: [1.15 + song(t, 5.5, .16), .7], nghieng: -.03 }),
  'gật đầu': t => ({ dau: .1 + song(t, 3.4, .07) }), 'lắc đầu': t => ({ dau: song(t, 4.2, .12), nghieng: song(t, 4.2, .03) }),
  'chắp tay': t => ({ tayP: [.72, 1.95], tayT: [.72, 1.95], dau: .08, nghieng: .06 }), 'thở dài': t => ({ nghieng: .09, dau: .14, tayP: [.42, .5], tayT: [.42, .5] }),
  'ôm vai': t => ({ tayP: [.62, 1.7], tayT: [.62, 1.7], nghieng: .04 }), 'nhìn xa': t => ({ dau: -.08, nghieng: -.02, tayP: [1.9, 1.15] }),
  'giảng giải': t => ({ tayP: [.85 + song(t, 2.6, .1), .85], tayT: [.6, .7], nghieng: .03 }), 'suy nghĩ': t => ({ tayP: [.78, 2.2], dau: .06, nghieng: .04 }),
  'gãi tai': t => ({ tayP: [1.85, 1.7 + song(t, 6, .08)], dau: .05 }), 'bắt tay': t => ({ tayP: [1.2, .45], nghieng: .05 }),
  'cúi đầu': t => ({ dau: .18, nghieng: .1 }), 'ngẩng đầu': t => ({ dau: -.14, nghieng: -.04 }), 'đứng im': t => ({}), 'ngồi': t => ({ nghieng: .16, tayP: [.6, .7], tayT: [.6, .7] }) };
const DI_CHUYEN = ['vứt rác', 'bỏ đi', 'đi vào', 'chạy ra', 'chạy tới', 'bước tới', 'lùi lại', 'đứng dậy', 'ngồi xuống', 'kéo pháo', 'đào hầm', 'cắm cờ', 'xung phong', 'vác đạn']; // nhân vật thật sự di chuyển trên hình
const TIENG_CUE = [['chó sủa', 'cho_sua'], ['gâu gâu', 'cho_sua'], ['mèo kêu', 'meo_keu'], ['meo meo', 'meo_keu'], ['ủn ỉn', 'heo_un'], ['gà cục tác', 'ga_cuc'], ['chim hót', 'chim_hot'], ['pháo nổ', 'phao_no'], ['tiếng pháo', 'phao_no'], ['súng nổ', 'sung_no'], ['tiếng súng', 'sung_no'], ['reo hò', 'reo_ho'], ['hò reo chiến thắng', 'reo_ho'], ['máy bay qua', 'may_bay_qua'], ['máy bay gầm', 'may_bay_qua'],['ồ lên', 'o_len'], ['xôn xao', 'xon_xao'], ['cười ồ', 'cuoi_o'], ['cả phòng cười', 'cuoi_o'], ['cả sảnh cười', 'cuoi_o'], ['vỗ tay', 'vo_tay'], ['chuông điện thoại', 'chuong_dt'], ['điện thoại reo', 'chuong_dt'], ['sập cửa', 'sap_cua'], ['đóng sầm', 'sap_cua'], ['chuông cửa', 'chuong_cua'], ['tiếng mưa', 'mua_roi'], ['mưa rơi', 'mua_roi'], ['khóc nấc', 'khoc_nac'], ['nức nở', 'khoc_nac'], ['xe chạy qua', 'xe_chay'], ['tiếng xe', 'xe_chay'], ['vỡ tan', 'thuy_tinh_vo'], ['tiếng tát', 'tat'], ['còi xe', 'chuongxe'], ['trống trận', 'trong_tran'], ['trống giục', 'trong_tran'], ['ngựa hí', 'ngua_hi'], ['chuông chùa', 'chuong_chua'], ['chuông đồng', 'chuong_chua'], ['đám đông reo', 'o_len'], ['dân chúng reo', 'o_len'], ['hò reo', 'o_len'], ['gió rít', 'mua_roi'], ['tiếng gió', 'mua_roi'], ['củi lửa', 'xon_xao'], ['lửa tí tách', 'xon_xao'], ['tiếng nhạc', 'o_len'], ['nhạc cắt', 'o_len'], ['kẹt', 'sap_cua']];
const maTieng = s => { s = bo(s || ''); const h = TIENG_CUE.find(([k]) => s.includes(k)); return h ? h[1] : null; };
const TIENG_DAI = { o_len: 1.5, xon_xao: 1.6, cuoi_o: 1.6, vo_tay: 1.8, chuong_dt: 1.7, sap_cua: .95, chuong_cua: 1.4, mua_roi: 1.6, khoc_nac: 1.5, xe_chay: 1.6, thuy_tinh_vo: 1.1, tat: .9, chuongxe: 1.2, trong_tran: 2.2, ngua_hi: 1.4, chuong_chua: 2.4, phao_no: 2.0, sung_no: 1.6, reo_ho: 2.2, may_bay_qua: 2.2 };
const DONG_TU = [['dội nước', 'dội nước'], ['múc gáo', 'dội nước'], ['kỳ lưng', 'kỳ lưng'], ['chà lưng', 'kỳ lưng'], ['tắm', 'tắm'], ['rót nước', 'rót nước'], ['pha trà', 'rót nước'], ['tưới cây', 'tưới cây'], ['tưới rau', 'tưới cây'], ['thả diều', 'thả diều'], ['đạp xe', 'đạp xe'], ['đi xe đạp', 'đạp xe'], ['gánh hàng', 'gánh'], ['gánh nước', 'gánh'], ['bưng mâm', 'bưng mâm'], ['bê mâm', 'bưng mâm'], ['thổi lửa', 'thổi lửa'], ['nhóm bếp', 'thổi lửa'], ['chui chăn', 'chui chăn'], ['đắp chăn', 'chui chăn'], ['đeo cặp', 'đeo cặp'], ['rửa bát', 'rửa bát'], ['rửa chén', 'rửa bát'], ['giặt', 'giặt áo'], ['nấu cơm', 'nấu cơm'], ['nấu ăn', 'nấu cơm'], ['quét', 'quét nhà'], ['gọi điện', 'gọi điện'], ['alô', 'gọi điện'], ['alo', 'gọi điện'], ['đưa thẻ', 'đưa thẻ'], ['cầm thẻ', 'đưa thẻ'], ['đưa tiền', 'đưa thẻ'], ['quỳ', 'quỳ xin'], ['ôm', 'ôm'], ['khóc', 'khóc'], ['chạy', 'chạy'], ['lái xe', 'lái xe'], ['kéo pháo', 'kéo pháo'], ['đào hầm', 'đào hầm'], ['đào hào', 'đào hầm'], ['cắm cờ', 'cắm cờ'], ['xung phong', 'xung phong'], ['bắn súng', 'bắn súng'], ['nổ súng', 'bắn súng'], ['hô vang', 'hô vang'], ['vác đạn', 'vác đạn']];
const KHONG_DIEN_NGAY = /(ngày mai|mai này|hôm sau|tuần sau|tháng sau|năm sau|sắp tới|tương lai|sẽ |sắp |định |dự định|muốn |hôm qua|hôm trước|tuần trước|năm ngoái|ngày xưa|hồi đó|lúc trước|đã |từng |không |chẳng |chưa |đừng |khỏi )/;
const loiHienTaiKT = loi => String(loi || '').split(/(?<=[.!?…])\s+/).filter(c => !KHONG_DIEN_NGAY.test(bo(c))).join(' ');
const cuTuLoi = loi => { const s = bo(loiHienTaiKT(loi)); const h = DONG_TU.find(([k]) => s.includes(k)); return h ? [h[1]] : []; };
const DI_TU = [['kéo pháo', 'kéo pháo'], ['đào hầm', 'đào hầm'], ['đào hào', 'đào hầm'], ['cắm cờ', 'cắm cờ'], ['xung phong', 'xung phong'], ['vác đạn', 'vác đạn'], ['vứt rác', 'vứt rác'], ['ném rác', 'vứt rác'], ['đổ rác', 'vứt rác'], ['quay lưng bỏ đi', 'bỏ đi'], ['bỏ đi', 'bỏ đi'], ['đi ra ngoài', 'bỏ đi'], ['rời khỏi', 'bỏ đi'], ['bước vào', 'đi vào'], ['đi vào', 'đi vào'], ['chạy ra', 'chạy ra'], ['chạy đi', 'chạy ra'], ['chạy tới', 'chạy tới'], ['chạy đến', 'chạy tới'], ['bước tới', 'bước tới'], ['tiến lại gần', 'bước tới'], ['đến gần', 'bước tới'], ['lùi lại', 'lùi lại'], ['lùi bước', 'lùi lại'], ['đứng dậy', 'đứng dậy'], ['đứng lên', 'đứng dậy'], ['ngồi xuống', 'ngồi xuống']];
const diTuLoi = loi => { const s = bo(loiHienTaiKT(loi)); const h = DI_TU.find(([k]) => s.includes(k)); return h ? h[1] : null; };
const NOI_TAY = [u => ({ tayP: [tron(.3, .62, mem(u / .55)), tron(.15, .82, mem(u / .55))] }), u => ({ tayP: [tron(.3, .52, mem(u / .55)), tron(.15, 1.05, mem(u / .55))], tayT: [.35, .35] }), u => ({ tayT: [tron(.3, .55, mem(u / .55)), tron(.15, .65, mem(u / .55))], tayP: [tron(.3, .55, mem(u / .55)), tron(.15, .65, mem(u / .55))] })]; // nói: tay nhấc một lần rồi giữ yên suốt câu, tuyệt đối không dao động
const GIONG = { dhs_nam: 'Hải Đăng', dhs_nu: 'Quỳnh Anh', dhs_nam_nha: 'Hải Đăng', dhs_nu_nha: 'Quỳnh Anh', ban_cung_phong: 'Minh Đức', tu_van_vien: 'Minh Đức', chu_quan: 'Thiện Minh', bo_que: 'Xuân Vĩnh', tong_tai: 'Thiện Minh', thieu_gia: 'Minh Đức', chang_re: 'Hải Đăng', tro_ly: 'Minh Đức', ve_si: 'Phạm Tuyên', quan_gia: 'Quốc Tuấn', lao_gia: 'Thanh Bình', bac_si: 'Quốc Tuấn', dai_ca: 'Phạm Tuyên', nu_ngheo: 'Quỳnh Anh', nu_lot_xac: 'Mai Anh', co_dau: 'Quỳnh Anh', tra_xanh: 'Đoan Trang', nu_tong_tai: 'Mai Anh', me_chong: 'Mai Anh', bao_mau: 'Quỳnh Anh', y_ta: 'Quỳnh Anh', me_que: 'Mai Anh', be_trai: 'Adam bựa', be_gai: 'Trúc Ly', than_y: 'Quốc Tuấn', su_phu: 'Thanh Bình', chien_than: 'Thiện Minh', sat_thu: 'Phạm Tuyên', bao_ve: 'Xuân Vĩnh', co_hang_xom: 'Quỳnh Anh', ong_hang_xom: 'Thanh Bình', hoang_de: 'Xuân Vĩnh', hoang_hau: 'Quỳnh Anh', vuong_gia: 'Thiện Minh', tieu_thu: 'Trúc Ly', quy_phi: 'Đoan Trang', cung_nu: 'Quỳnh Anh', thai_giam: 'Xuân Vĩnh', tuong_quan: 'Thiện Minh', thai_tu: 'Minh Đức', quan: 'Xuân Vĩnh', dan_thuong: 'Minh Đức', dan_ba: 'Ngọc Linh', linh: 'Quốc Tuấn', bo_doi: 'Quốc Tuấn' };
const BI_DANH = { 'vua': 'hoang_de', 'hoàng thượng': 'hoang_de', 'bệ hạ': 'hoang_de', 'quan văn': 'quan', 'quan lại': 'quan', 'đại thần': 'quan', 'dân': 'dan_thuong', 'dân chúng': 'dan_thuong', 'bà con': 'dan_thuong', 'nông dân': 'dan_thuong', 'quân lính': 'linh', 'binh lính': 'linh', 'chiến sĩ': 'bo_doi', 'anh bộ đội': 'bo_doi', 'tướng': 'tuong_quan' };

// Tên rác từ dòng meta kịch bản điện ảnh: TUYỆT ĐỐI không tạo vai/kiểu nhân vật từ các dòng này.
const TEN_RAC = /^(nhân vật( chính)?|ảnh|thể loại|thời lượng( dự kiến)?|bối cảnh|logline|tóm tắt|giới thiệu|tiêu đề|tên phim|đạo diễn|tác giả|biên kịch|ghi chú|chú thích|kết thúc|hết|the end|super|title card|cắt sang|cut to|chuyển cảnh|mở cảnh|fade( in| out| to black)?|màn hình( đen| tối| tối dần| sáng dần| trắng)?|dòng chữ( trên màn hình)?|chữ( trắng| đen| vàng| đỏ)?( hiện lên| hiện| trên màn hình)?|hàng (nghìn|ngàn) (nghĩa quân|quân|người)|nghĩa quân|đám đông|dân chúng|mọi người|máy quay|camera|góc máy|crane|drone|nội|ngoại|int|ext|cảnh|kiểu|người kể|kể|tiếng|đạo cụ|có|vai|tên)$|^cảnh\s*\d+(\s*[—\-–:]\s*[\d:]+)?$|^(tập|chương|phần|hồi)\s*\d*$|^\d{1,3}$|^\d{1,2}:\d{2}(:\d{2})?$/;
const laTenRac = ten => TEN_RAC.test(bo(String(ten||'')).replace(/\s+/g,' ').replace(/[:.]+$/,''));
const KIEU_TEN_THAT = {'trưng trắc':'dan_ba','trưng nhị':'dan_ba','lê chân':'dan_ba','bà man thiện':'me_que','man thiện':'me_que','thi sách':'quan','tô định':'quan','dân phu':'dan_thuong'};

const loaiThuTen = ten => { const s = bo(ten); return /^(con vện|vện|con mực|mực|con vàng|con phèn|phèn|con lu|chó|con chó|cún|con ki|con cún)(\s|$)/.test(s) ? 'cho' : /^(con đốm|đốm|con ủn|heo|lợn|con heo|con lợn)(\s|$)/.test(s) ? 'heo' : /^(con mèo|mèo|con mướp|mướp|con mun|mun)(\s|$)/.test(s) ? 'meo' : /^(con gà|gà mái|gà trống|gà)(\s|$)/.test(s) ? 'ga' : /^(chim sẻ|con chim|chim)(\s|$)/.test(s) ? 'chim' : /^(con trâu|trâu|con nghé|nghé)(\s|$)/.test(s) ? 'trau' : /^(con bò|bò|con bê|bê)(\s|$)/.test(s) ? 'bo' : /^(con vịt|vịt|con ngan|ngan)(\s|$)/.test(s) ? 'vit' : /^(con thỏ|thỏ)(\s|$)/.test(s) ? 'tho' : /^(con dê|dê|con cừu|cừu)(\s|$)/.test(s) ? 'de' : /^(con ngựa|ngựa)(\s|$)/.test(s) ? 'ngua' : /^(con cá|cá)(\s|$)/.test(s) ? 'ca' : /^(con bướm|bướm|con ong|ong)(\s|$)/.test(s) ? 'buom' : /^(con hổ|hổ|con cọp)(\s|$)/.test(s) ? 'ho' : /^(con voi|voi)(\s|$)/.test(s) ? 'voi' : /^(con khỉ|khỉ)(\s|$)/.test(s) ? 'khi' : /^(con rắn|rắn)(\s|$)/.test(s) ? 'ran' : /^(con ếch|ếch)(\s|$)/.test(s) ? 'ech' : null; };
const loaiThuMoTa = s => { const x = bo(s); const m = x.match(/(?:^|[\s,=])(chó|mèo|heo|lợn|gà|chim|trâu|bò|vịt|ngan|thỏ|dê|cừu|ngựa|cá|bướm|ong|hổ|voi|khỉ|rắn|ếch)(\s+(nhà|mực|vàng|mướp|mun|mái|trống|con|nuôi|kiểng|cảnh))?(\s|,|$)/); return m ? { 'chó': 'cho', 'mèo': 'meo', 'heo': 'heo', 'lợn': 'heo', 'gà': 'ga', 'chim': 'chim', 'trâu': 'trau', 'bò': 'bo', 'vịt': 'vit', 'ngan': 'vit', 'thỏ': 'tho', 'dê': 'de', 'cừu': 'de', 'ngựa': 'ngua', 'cá': 'ca', 'bướm': 'buom', 'ong': 'buom', 'hổ': 'ho', 'voi': 'voi', 'khỉ': 'khi', 'rắn': 'ran', 'ếch': 'ech' }[m[1]] : null; };
const TIENG_THU = { cho: ['cho_sua', 'tiếng chó sủa gâu gâu'], meo: ['meo_keu', 'tiếng mèo kêu meo meo'], heo: ['heo_un', 'tiếng heo ủn ỉn'], ga: ['ga_cuc', 'tiếng gà cục tác'], chim: ['chim_hot', 'tiếng chim hót'], trau: ['o_len', 'tiếng trâu nghé ọ'], bo: ['o_len', 'tiếng bò rống'], vit: ['ga_cuc', 'tiếng vịt kêu quác quác'], tho: ['o_len', 'tiếng thỏ kêu chít chít'], de: ['o_len', 'tiếng dê kêu be be'], ngua: ['ngua_hi', 'tiếng ngựa hí'], ca: ['o_len', 'tiếng cá quẫy nước'], buom: ['o_len', 'tiếng ong vo ve'], ho: ['o_len', 'tiếng hổ gầm'], voi: ['o_len', 'tiếng voi rống'], khi: ['o_len', 'tiếng khỉ kêu'], ran: ['o_len', 'tiếng rắn xì xì'], ech: ['o_len', 'tiếng ếch kêu ộp ộp'] };
const maVai = s => { s = bo(s).replace(/,?\s*\d{1,3}\s*tuổi/g, '').trim(); const th = loaiThuTen(s) || loaiThuMoTa(s); if (th) return 'thu_' + th;
  if (/(bác|chú|cậu).*hàng xóm|hàng xóm.*(bác|chú|cậu)/.test(s)) return 'bo_que'; if (/cô.*hàng xóm/.test(s)) return 'co_hang_xom'; if (/(bà|dì|thím).*hàng xóm/.test(s)) return 'me_que'; if (/^(bác|chú|cậu)(\s|$)/.test(s)) return 'bo_que'; if (/^(dì|thím|mợ)(\s|$)/.test(s)) return 'me_que';
  if (/^cu\s/.test(s)) return 'be_trai';
  if (/^(mẹ|má)(\s|$)/.test(s) && !/chồng/.test(s)) return 'me_que';
  if (/^(bố|ba|cha)(\s|$)/.test(s)) return 'bo_que';
  if (/^(bà nội|bà ngoại|cụ bà|bà)(\s|$)/.test(s)) return 'dan_ba';
  if (/^(ông nội|ông ngoại|cụ ông|ông)(\s|$)/.test(s)) return 'ong_hang_xom'; if (/^(be gai|em gai|co be)\b/.test(s)) return 'be_gai'; if (/^(be trai|cau be|thang be|nhoc)\b/.test(s)) return 'be_trai'; if (laTenRac(s)) return 'dan_thuong'; if (KIEU_TEN_THAT[s]) return KIEU_TEN_THAT[s]; if (BI_DANH[s]) return BI_DANH[s]; let b = null, d = 0; for (const [, L] of KHO) for (const [ma, ten] of L) { const n = bo(ten); if (n === s) return ma; const k = n.startsWith(s) || s.startsWith(n) || n.includes(s) ? s.length : 0; if (k > d) { d = k; b = ma; } } return b || taoKieu(s); };
const maNoi = s => { s = bo(s); let b = null, d = 0, bn = ''; for (const [ma, L] of Object.entries(NOI)) for (const n of [ma, ...L]) if (s.includes(n) && n.length > d) { d = n.length; b = ma; bn = n; }
  // phòng chức năng (tắm/ngủ/vệ sinh/giặt) mà nền khớp không đúng chức năng -> coi như chưa có, để app tự vẽ, không thay cảnh sai
  for (const f of ['tắm', 'vệ sinh', 'ngủ', 'giặt']) if (s.includes(f) && !bn.includes(f)) return null;
  return b; };
// ---- AI TEXT VIẾT CODE VẼ CẢNH / ĐẠO CỤ THIẾU (không cần AI vẽ ảnh) ----
// Cảnh thêm: hàm (g,W,H,t)=>{...} vẽ TOÀN BỘ nền 2420x1351 (W,H), sàn trống ở giữa dưới cho nhân vật đứng.
// Đạo cụ thêm: hàm (g,c,t)=>{...} như do_vat.js. Code AI viết phải qua kiemTraCodeVe trước khi chạy/lưu.
const CANH_THEM = {}; // 'them/<slug>' -> {ten, code, f}
const CODE_VE_CAM = /\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|eval|Function|import|require|process|document|window|globalThis|self|location|cookie|localStorage|sessionStorage|indexedDB|navigator|history|alert|Worker|Blob|URL|Image|Audio|Reflect|Proxy|setTimeout|setInterval|requestAnimationFrame|postMessage|constructor|__proto__|prototype)\b|\\[xu]/;
function kiemTraCodeVe(code) {
  code = String(code || '').trim();
  if (!code || code.length > 16000) throw Error('Code vẽ trống hoặc quá dài.');
  if (CODE_VE_CAM.test(code)) throw Error('Code vẽ có lệnh bị chặn (mạng/eval/import/cookie/storage/location...).');
  let f; try { f = eval('(' + code + ')'); } catch (e) { throw Error('Code vẽ lỗi cú pháp: ' + e.message); }
  if (typeof f !== 'function') throw Error('AI trả về không phải hàm vẽ.');
  return f;
}
function trichHamVe(text) { // bóc hàm vẽ từ câu trả lời AI (khối mã hoặc chữ thừa quanh hàm), kiểm an toàn + cú pháp
  let t = String(text || '').trim(); const m = t.match(/```(?:js|javascript)?\s*([\s\S]*?)```/i); if (m) t = m[1].trim();
  const i = t.indexOf('('), j = t.lastIndexOf('}'); if (i < 0 || j < i) throw Error('AI trả về không đúng dạng hàm vẽ.');
  t = t.slice(i, j + 1).trim(); kiemTraCodeVe(t); return t;
}
function dangKyDoVat(ten, code) { ten = bo(ten); const f = kiemTraCodeVe(code); DO[ten] = f; if (!TEN_DO.includes(ten)) TEN_DO.push(ten); return f; }
function dangKyCanh(ten, code) {
  ten = bo(ten); const f = kiemTraCodeVe(code), ma = 'them/' + slugTen(ten);
  CANH_THEM[ma] = { ten, code: String(code).trim(), f }; NOI[ma] = [ten]; DUNG[ma] = DUNG[ma] || [640, 1780, 1110, .84];
  try { delete ANH[ma]; } catch {} // vẽ lại xem thử bằng code mới
  return ma;
}
function veCanhThem(g, ma, t) { const c = CANH_THEM[ma]; if (!c) return false; g.save(); try { c.f(g, BW, BH, t || 0); } finally { g.restore(); } return true; }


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
  if (!GIONG[ma]) GIONG[ma] = c.nu ? 'Quỳnh Anh' : 'Hải Đăng'; // kiểu tự thêm: nữ thanh niên Quỳnh Anh, nam thanh niên Hải Đăng
  return ma;
}
function taoKieu(tenGoc) {
  const thK = loaiThuTen(tenGoc) || loaiThuMoTa(tenGoc); if (thK) return 'thu_' + thK; // thú nuôi không bao giờ thành kiểu người
  if (laTenRac(tenGoc)) return 'dan_thuong';
  const kieuThat = KIEU_TEN_THAT[bo(tenGoc)]; if (kieuThat) return kieuThat;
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
const MAT_GAN = [['binh_tinh', ['trầm', 'suy tư', 'ngẫm', 'nghĩ', 'thư thái', 'nhẹ nhàng', 'ôn tồn', 'hồn nhiên', 'hiền', 'trìu mến', 'âu yếm', 'tỉnh queo', 'dửng dưng', 'thờ ơ', 'lạnh tanh', 'lạnh nhạt', 'thật thà', 'chân thành', 'ôn hòa']], ['cuoi', ['tủm tỉm', 'khúc khích', 'phì cười', 'tươi rói', 'rạng ngời', 'mím môi']], ['khoc', ['sụt sùi', 'rơm rớm', 'chạnh lòng', 'xót xa', 'đau lòng', 'u sầu', 'sầu não', 'não nề', 'mệt nhoài', 'rã rời', 'ấm ức', 'tủi', 'dỗi', 'thương hại', 'tội nghiệp']], ['ngo', ['ngơ ngác', 'chết lặng', 'há hốc', 'mắt tròn', 'sững sờ', 'bối rối']], ['gian', ['hầm hầm', 'hằm hằm', 'gầm gừ', 'quát tháo', 'đe dọa', 'ra lệnh', 'dọa']], ['vua', ['kênh kiệu', 'vênh váo', 'đắc chí', 'hách dịch', 'trịch thượng', 'che bai', 'chê bai']], ['yeu', ['bẽn lẽn', 'e thẹn', 'thẹn thùng', 'ngượng', 'rụt rè', 'thông cảm']], ['kien_quyet', ['quyết', 'cứng rắn', 'mạnh mẽ', 'dũng cảm', 'gan dạ']], ['nghiem', ['nghiêm túc', 'trang nghiêm', 'đứng đắn']], ['xuc_dong', ['cảm động', 'bùi ngùi', 'nghẹn', 'rưng']], ['tu_hao', ['hãnh', 'phấn chấn', 'rạng rỡ', 'hớn hở']], ['lo_lang', ['lo', 'sốt ruột', 'bồn chồn', 'hồi hộp', 'căng thẳng']], ['soc', ['sững', 'choáng', 'bàng hoàng', 'thảng thốt']], ['gian', ['bực', 'cáu', 'hằn học', 'khó chịu']], ['khoc', ['buồn', 'ủ rũ', 'sầu', 'thảm']], ['cuoi', ['vui', 'hài lòng', 'mỉm cười', 'tươi']], ['thuong', ['xót', 'cảm thông', 'ân cần']], ['yeu', ['say', 'mê', 'thẹn', 'ngượng']], ['ngo', ['bối rối', 'lúng túng', 'ngơ ngác', 'khó xử']], ['vua', ['tự đắc', 'ngạo', 'hống hách', 'hách dịch', 'quan tham', 'trịch thượng', 'khinh khỉnh']], ['lanh', ['lạnh nhạt', 'thờ ơ', 'dửng dưng']]];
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
const DONG_TU_CU = /^(chống nạnh|nạnh|chặt lấy chân|cầm ra vẻ|gáo nước|ngoái|hít|phi|hơ|đặt|vẫy|cầm|giơ|đưa|chỉ|ôm|cúi|ngẩng|gật|lắc|xua|vỗ|gãi|chống|khoanh|bắt|nắm|quỳ|lạy|chắp|phẩy|quạt|vuốt|che|bịt|nhún|dậm|đá|đấm|tát|hất|gõ|bưng|khuấy|múc|rót|gắp|xách|kéo|đẩy|ném|tung|hứng)/;
(function napKhoThem() { try { if (typeof localStorage === 'undefined') return;
  const nv = JSON.parse(localStorage.getItem('nhan_vat_them') || '{}'); let donRac = 0; for (const [ten, v] of Object.entries(nv)) { if (laTenRac(ten) || KIEU_TEN_THAT[bo(ten)]) { delete nv[ten]; donRac++; continue; } if (v && v.ma && v.c) dangKyKieu(v.ma, ten, v.c, 'n'); } if (donRac) localStorage.setItem('nhan_vat_them', JSON.stringify(nv));
  const nm = JSON.parse(localStorage.getItem('net_mat_them') || '{}'); for (const [p, e] of Object.entries(nm)) { const muc = MAT.find(x => x[0] === e); if (muc && !muc[1].includes(p)) muc[1].push(p); }
  const cc = JSON.parse(localStorage.getItem('cu_chi_them') || '{}'); for (const p of Object.keys(cc)) { const giu = TU_THEM; TU_THEM = []; taoCu(p); TU_THEM = giu; }
  const dv = JSON.parse(localStorage.getItem('do_vat_them') || '{}'); for (const [ten, code] of Object.entries(dv)) { try { dangKyDoVat(ten, code); } catch {} }
  const ct = JSON.parse(localStorage.getItem('canh_them') || '{}'); for (const [ten, code] of Object.entries(ct)) { try { dangKyCanh(ten, code); } catch {} }
} catch {} })();

const CU_GAN_KT = [['chống nạnh', 'chống nạnh'], ['khoanh tay', 'khoanh tay'], ['che miệng', 'che miệng'], ['ôm đầu', 'ôm đầu'], ['bứt tai', 'ôm đầu'], ['gãi tai', 'gãi tai'], ['gãi đầu', 'gãi tai'], ['vẫy gọi', 'vẫy tay'], ['ngoắc tay', 'vẫy tay'], ['vẫy tay', 'vẫy tay'], ['xua tay', 'xua tay'], ['từ chối', 'xua tay'], ['gật gù', 'gật đầu'], ['đồng tình', 'gật đầu'], ['tán thành', 'gật đầu'], ['gật đầu', 'gật đầu'], ['phản đối', 'lắc đầu'], ['lắc đầu', 'lắc đầu'], ['bắt tay', 'bắt tay'], ['chìa tay', 'đưa tay'], ['đưa tay', 'đưa tay'], ['chỉ tay', 'chỉ tay'], ['cúi rạp', 'cúi chào'], ['vái chào', 'cúi chào'], ['kính cẩn', 'cúi chào'], ['cúi chào', 'cúi chào'], ['van nài', 'chắp tay'], ['nài nỉ', 'chắp tay'], ['chắp tay', 'chắp tay'], ['thở dài', 'thở dài'], ['ôm vai', 'ôm vai'], ['nhìn xa', 'nhìn xa'], ['giảng giải', 'giảng giải'], ['giải thích', 'giảng giải'], ['suy nghĩ', 'suy nghĩ'], ['cúi đầu', 'cúi đầu'], ['ngẩng đầu', 'ngẩng đầu'], ['đứng im', 'đứng im'], ['quỳ', 'quỳ xin'], ['nằm', 'nằm'], ['run', 'run'], ['cầm', 'bưng mâm'], ['bưng', 'bưng mâm'], ['xách', 'bưng mâm'], ['ôm', 'ôm'], ['giơ tay', 'giơ tay'], ['đút túi', 'đút túi']];
function ngoac(s) { const r = { cu: [] }; s = String(s || '').replace(/\b\d{1,3}\s*tuổi\b/gi, '').replace(/giọng vang rền|giọng nhỏ xíu đầy lý trí|hạ giọng trầm|khúc nhạc dạo bên bếp lửa|con chó mực cuộn tròn ngủ khò cạnh đống tro/gi, '').replace(/\bvừa\s+/gi, ',');
  for (const p of (s || '').split(/[,;+]/).map(bo).filter(Boolean)) {
    const m = MAT.find(([, L]) => L.some(x => p.startsWith(x) || p.includes(x)));
    const cg = CU_GAN_KT.filter(([k]) => p.includes(k)).sort((a, b) => b[0].length - a[0].length)[0];
    if (DI_CHUYEN.includes(p)) { r.move = p; r.cu.push(p); }
    else if (CU[p]) r.cu.push(p);
    else if (cg && (DONG_TU_CU.test(p) || !m || p.length > 14)) { r.cu.push(cg[1]); if (m) r.e = m[0]; }
    else if (m) r.e = m[0];
    else if (DONG_TU_CU.test(p)) r.cu.push(taoCu(p));
    else { // cụm lạ: diễn gần nhất, không bỏ qua, không cảnh báo
      r.e = taoNet(p);
      r.cu.push(/tay|chỉ|vẫy|giơ|ngoắc/.test(p) ? 'đưa tay' : /miệng|môi|mím/.test(p) ? 'che miệng' : /mắt|nhìn|liếc|ngó/.test(p) ? 'nhìn xa' : /đầu|gật/.test(p) ? 'gật đầu' : /vai/.test(p) ? 'ôm vai' : /chân|bước|đi/.test(p) ? 'bước tới' : /lưng|cúi/.test(p) ? 'cúi chào' : /ngồi/.test(p) ? 'ngồi' : /đứng/.test(p) ? 'đứng im' : r.e === 'gian' ? 'chỉ tay' : r.e === 'cuoi' ? 'vẫy tay' : r.e === 'khoc' ? 'thở dài' : 'giảng giải');
    }
  } return r; }

// GIỌNG NHÂN VẬT theo giới tính + tuổi + vai (bộ giọng mẫu Tom gửi 30/12/2026): ông Thanh Bình, nam thanh niên Hải Đăng, nữ thanh niên Quỳnh Anh, bác sĩ Quốc Tuấn; chú Thiện Minh, thiếu nữ Đoan Trang, mẹ Mai Anh riêng. Ngọc Huyền để dành người kể.
const GIONG_KE = ['Ngọc Huyền'];
const POOL_GIONG = {nam:{be:['Adam bựa','Khánh clone','Quốc Tuấn','Minh Đức'],thieu:['Adam bựa','Quốc Tuấn','Minh Đức'],thanh:['Hải Đăng','Nam thanh niên clone','Tuấn clone','Minh Đức','Xuân Vĩnh'],trung:['Quốc Tuấn','Bác sĩ clone','Bác sĩ clone 2','Thiện Minh','Xuân Vĩnh','Phạm Tuyên'],gia:['Thanh Bình','Ông clone','Phạm Tuyên','Thiền Tâm Đức','Xuân Vĩnh']},nu:{be:['Trúc Ly','Mít clone','Quỳnh Anh','Đoan Trang'],thieu:['Đoan Trang','Cô em clone','Quỳnh Anh'],thanh:['Quỳnh Anh','Hương clone','Cô em clone','Trúc Ly','Ngọc Huyền'],trung:['Mai Anh','Thoa clone','Hương clone','Ngọc Linh','Đoan Trang'],gia:['Ngọc Linh','Bà Ú clone','Mai Anh','Đoan Trang']}};
const NAM_ = POOL_GIONG.nam.thanh, NU_ = POOL_GIONG.nu.thanh;
const TEN_NU = /(trưng trắc|trưng nhị|lê chân|bà trưng|hai bà|thị sách|man thiện|bích hoài|bích uyên|huyền khanh)/;
const TEN_NAM = /(tô định|thi sách|dân phu|lạc tướng|đội trưởng)/;
function doanGioiTuoi(ten, ma, moTa) { // -> {nu, tuoi: be|thieu|thanh|trung|gia}
  const t = bo(ten || ''), d = bo(moTa || ''), gop = t + ' ' + d;
  let nu = null;
  if (TEN_NU.test(t)) nu = 1; else if (TEN_NAM.test(t)) nu = 0;
  else if (AI[ma] && AI[ma].nu) nu = 1;
  else if (/(^|\s)(bà|cô|chị|mẹ|dì|thím|mợ|nàng|tiểu thư|phu nhân|hoàng hậu|quý phi|công chúa|nữ|gái|em gái|con gái|vợ|dâu)(\s|$)/.test(gop)) nu = 1;
  else if (/(^|\s)(ông|anh|chú|bác|cậu|bố|ba|cha|dượng|nam|trai|em trai|con trai|chồng|quan|tướng|lính|vua|hoàng đế|thái tử|thiếu gia|tổng tài|dân phu|phu)(\s|$)/.test(gop)) nu = 0;
  else if (AI[ma]) nu = 0;
  else nu = /(linh|hoa|lan|ngọc|mai|hương|thảo|trang|huyền|vy|hà|thu|hằng|nga|yến|nhung|ngân|chi|quỳnh|trâm|thủy|thúy|hạnh|loan|phương|như|diệp|châu|ánh|tuyết|bích|dung|oanh|nhi|hiền|đào|cúc|uyên|hoài|khanh)$/.test(t.split(' ').pop()) ? 1 : 0;
  let tuoi = null; const mTuoi = gop.match(/(\d{1,3})\s*tuổi/);
  if (mTuoi) { const a = +mTuoi[1]; tuoi = a <= 11 ? 'be' : a <= 17 ? 'thieu' : a <= 39 ? 'thanh' : a <= 59 ? 'trung' : 'gia'; }
  else if (/^(be_|em_gai)/.test(ma || '') || /(^|\s)(bé|em bé|con nít|trẻ con|nhóc)(\s|$)/.test(gop)) tuoi = 'be';
  else if (/(thiếu niên|học sinh|sinh viên|thái tử|cung nữ|tiểu thư)/.test(gop)) tuoi = 'thieu';
  else if (/(lao_gia|su_phu|ong_hang_xom)/.test(ma || '') || /(^|\s)(cụ|ông|bà nội|bà ngoại|ông cụ|bà cụ|ông lão|bà lão|lão|già)(\s|$)/.test(gop)) tuoi = 'gia';
  else if (/(me_chong|me_que|bao_mau|bo_que|chu_quan|quan_gia|hoang_de|hoang_hau|quan|tuong_quan)/.test(ma || '') || /(^|\s)(bà|mẹ|bố|ba|cha|bác|chú|dì|thím|mợ|quan|thái thú|tướng|vua|hoàng đế|hoàng hậu|phu nhân|man thiện)(\s|$)/.test(gop)) tuoi = 'trung';
  else tuoi = 'thanh';
  // Trưng Trắc/Nhị, Lê Chân, Thi Sách, Dân Phu: thanh niên; Tô Định: quan trung niên
  if (/(trưng trắc|trưng nhị|lê chân|thi sách|dân phu)/.test(t)) tuoi = 'thanh';
  if (/tô định/.test(t)) tuoi = 'trung';
  return { nu, tuoi };
}
const CAO_TOC = { be: [0, 1], thieu: [0, 1], thanh: [0, 1], trung: [0, 1], gia: [0, 1] }; // KHÔNG đổi cao độ: hạ giọng làm tiếng ồm, giữ giọng tự nhiên theo tuổi/giới
// Tự chuyển kịch bản dạng điện ảnh (LOGLINE, NỘI./NGOẠI., CUT TO, TÊN HOA + thoại dòng sau)
// thành kịch bản app (TÊN/VAI/CẢNH/CÓ/Tên: thoại/KỂ/TIẾNG). Không phải dạng điện ảnh thì giữ nguyên.
function chuyenDienAnh(s0) {
  const s = String(s0 || '').normalize('NFC');
  const soApp = (s.match(/^\s*(TÊN|VAI|CẢNH|CÓ|KỂ|TIẾNG|ĐẠO CỤ|CHỮ|ẢNH|NHÂN VẬT|KIỂU|NGƯỜI KỂ|KẾT)\s*:/gim) || []).length;
  const dauManh = /(^|\n)\s*(LOGLINE|NHÂN VẬT CHÍNH|NGOẠI\.|NỘI\.|INT\.|EXT\.|CẮT SANG|CUT TO)\b/i.test(s) && !(/^\s*VAI\s*:/im.test(s) && /^\s*CẢNH\s*:/im.test(s));
  const dau = dauManh || soApp < 2 && (/(^|\n)\s*(LOGLINE|NHÂN VẬT CHÍNH|NGOẠI\.|NỘI\.|INT\.|EXT\.|CẮT SANG|CUT TO|FADE IN|Mở cảnh|CHUYỂN CẢNH)\b/i.test(s)
    || (s.match(/^[A-ZÀ-Ỹ][A-ZÀ-Ỹ ]{2,28}(\([^)]*\))?:?\s*$/gm) || []).length >= 2 && !/^\s*CẢNH\s*:/im.test(s)); // kịch bản dạng app (>=2 dòng TÊN/VAI/CẢNH/KỂ/ẢNH...) không bao giờ chuyển điện ảnh
  const laMayQuay = t => /^(máy quay|camera|góc máy|crane|drone|zoom|pan|tilt|tracking|dolly)\b/i.test(t) || /\((crane|drone|zoom|pan|tilt)[^)]*\)/i.test(t);
  const laFade = t => /^màn hình (tối dần|tối|đen|sáng dần|trắng)\b/i.test(t) || /\b(fade (to black|out|in)|mờ dần|tối dần)\b/i.test(t) && t.split(/\s+/).length <= 8;
  const chuManHinh = t => { const m = t.match(/^(?:dòng chữ(?: trên màn hình)?|chữ(?: trắng| đen| vàng| đỏ)?(?: hiện lên| hiện| trên màn hình)?|super|title card)\s*:\s*(.+)$/i); return m ? m[1].trim() : null; };
  if (!dau && soApp >= 1) { // dạng app: chỉ dọn tại chỗ (meta/máy quay/fade, KỂ chồng, thoại bị bọc KỂ), không chuyển lại
    const coTen = /^\s*TÊN\s*:/im.test(s);
    const sach = s.split(/\r?\n/).map(l0 => { const l = l0.trim();
        const td = l.match(/^(?:TẬP|CHƯƠNG|PHẦN|HỒI)\s*\d*\s*[:\-–]\s*(.+)$/i); if (td) return coTen ? null : 'TÊN: ' + td[1].trim();
        const ke = l.match(/^(?:KỂ\s*:\s*)+(.+)$/i), noi = ke ? ke[1].trim() : l;
        if (ke && /^(CẢNH|ẢNH|TIẾNG|CHỮ|ĐẠO CỤ|CÓ)\s*:/i.test(noi)) return noi.replace(/^Cảnh\s*:/i, 'CẢNH:').replace(/^Ảnh\s*:/i, 'ẢNH:');
        if (ke && /^[^:(]{1,30}?(\s*\([^)]*\))?\s*:\s*.+$/.test(noi) && !/^(thể loại|thời lượng|bối cảnh|logline|tóm tắt|cảnh \d|màn hình)\b/i.test(noi)) return noi; // KỂ: Mẹ (ngạc nhiên): ... -> thoại thật
        if (/^CẢNH\s*\d+\s*:/i.test(l)) return l.replace(/^CẢNH\s*\d+\s*:/i, 'CẢNH:');
        if (/^VAI\s*:/i.test(l)) { const giu = l.replace(/^VAI\s*:\s*/i,'').split(';').map(x=>x.trim()).filter(x=>x && !laTenRac(x.split('=')[0])); return giu.length ? 'VAI: ' + giu.join('; ') : null; }
        if (/^CÓ\s*:/i.test(l)) { const giu = l.replace(/^CÓ\s*:\s*/i,'').split(',').map(x=>x.trim()).filter(x=>x && !laTenRac(x)); return giu.length ? 'CÓ: ' + giu.join(', ') : null; }
        if (/^[^:(]{1,40}?(\s*\([^)]*\))?\s*:\s*.+$/.test(l) && laTenRac(l.split(':')[0].replace(/\([^)]*\)/g,'')) && !/^(TÊN|CẢNH|ẢNH|TIẾNG|CHỮ|ĐẠO CỤ|KỂ|KIỂU|NGƯỜI KỂ|KHUNG|NHẠC|KẾT|VAI|CÓ)\s*:/i.test(l)) return null;
        const chu = chuManHinh(noi); if (chu) return 'CHỮ: ' + chu;
        if (ke && (laMayQuay(noi) || laFade(noi) || /^(Thể loại|Thời lượng|Bối cảnh|CẢNH \d|Màn hình đen|-)/i.test(noi))) return null;
        if (!ke && (laMayQuay(l) || laFade(l))) return null;
        return (ke ? 'KỂ: ' + noi : l0).replace(/Trưng (Trắc|Nhị) = quan/g, 'Trưng $1 = dân bà').replace(/Thi Sách = dân bà/g, 'Thi Sách = quan').replace(/Tô Định = dân thường/g, 'Tô Định = quan')
          .replace(/;?\s*(Dòng Chữ Trên Màn Hình|Chữ Trắng Hiện Lên|Chữ Hiện Lên|Hàng Nghìn Nghĩa Quân|Đám Đông|Nghĩa Quân) = [^;]+/g, ''); })
      .filter(l => l !== null).join('\n');
    if (sach !== s) return { text: sach, doi: 1, tomTat: 'Đã dọn dòng máy quay/màn hình tối/giới thiệu thừa, chữ trên màn hình thành dòng CHỮ.' }; }
  if (!dau) { if (/^\s*(?:TẬP|CHƯƠNG|PHẦN|HỒI)\s*\d*\s*[:\-–]/im.test(s)) { const coTen = /^\s*TÊN\s*:/im.test(s);
      const sach = s.split(/\r?\n/).map(l0 => { const td = l0.trim().match(/^(?:TẬP|CHƯƠNG|PHẦN|HỒI)\s*\d*\s*[:\-–]\s*(.+)$/i); return td ? (coTen ? null : 'TÊN: ' + td[1].trim()) : l0; }).filter(l => l !== null).join('\n');
      if (sach !== s) return { text: sach, doi: 1, tomTat: 'Dòng tiêu đề tập đã thành dòng TÊN, không thành nhân vật.' }; }
    return { text: s0, doi: 0, tomTat: '' }; }
  const hoa = t => t.trim().split(/\s+/).map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(' ');
  const laHoa = t => { const c = t.replace(/[^A-Za-zÀ-ỹ]/g, ''); return c.length >= 3 && c === c.toUpperCase() && c !== c.toLowerCase(); };
  const kieuVai = (ten, mo) => { const x = (ten + ' ' + (mo || '')).toLowerCase();
    if (/vua|hoàng đế|bệ hạ|thái tổ/.test(x)) return 'hoàng đế';
    if (/thi sách|tô định/.test(ten.toLowerCase())) return 'quan';
    if (/trưng trắc|trưng nhị|hai bà|lê chân/.test(ten.toLowerCase())) return 'dân bà';
    if (/thái thú|quan|huyện|tổng đốc|đại thần/.test(x)) return 'quan';
    if (/tướng|lạc tướng|chỉ huy/.test(x)) return 'tướng quân';
    if (/lính|binh|vệ sĩ|bảo vệ/.test(x)) return 'lính';
    if (/bộ đội|chiến sĩ/.test(x)) return 'bộ đội';
    if (/hoàng hậu/.test(x)) return 'hoàng hậu';
    if (/dân|nông|lão|phu\b|bà con/.test(x)) return 'dân thường';
    if (/^(mẹ|má)(\s|$)/.test(ten.toLowerCase()) && !/chồng/.test(x)) return 'mẹ quê';
    if (/^(bố|ba|cha)(\s|$)/.test(ten.toLowerCase())) return 'bố quê';
    if (/bà|mẹ|cô|chị|nàng|tiểu thư|phu nhân|gái|nữ/.test(x)) return 'dân bà';
    return 'dân thường'; };
  const nenGan = noi => { const x = noi.toLowerCase();
    const bang = [[/phòng thái thú|phòng.*thành|nội.*thành|thái thú/, 'đại điện'], [/đường làng|làng|mê linh|quê/, 'làng quê'], [/thành|hoàng cung|cung/, 'sân hoàng cung'], [/sông|bờ sông|bến/, 'ruộng lúa'], [/ruộng|đồng/, 'ruộng lúa'],
      [/chợ/, 'chợ'], [/phố|đường phố/, 'phố cổ'], [/nhà lao|ngục|tù/, 'nhà lao'], [/rừng|núi|đồi/, 'núi rừng'],
      [/chiến trường|trận|bãi chiến/, 'chiến trường'], [/hầm|hào/, 'hầm hào'], [/nhà|phòng|bếp/, 'nhà quê'], [/sân/, 'làng quê']];
    const h = bang.find(([r]) => r.test(x)); return h ? h[1] : 'làng quê'; };
  const tiengCua = t => { const x = t.toLowerCase();
    if (/trống/.test(x)) return 'trống trận'; if (/chuông chùa|chuông đồng/.test(x)) return 'chuông chùa';
    if (/pháo nổ|tiếng pháo/.test(x)) return 'pháo nổ'; if (/súng/.test(x)) return 'súng nổ';
    if (/reo|hò reo|ồ lên/.test(x)) return 'đám đông reo'; if (/ngựa/.test(x)) return 'ngựa hí';
    if (/mưa/.test(x)) return 'tiếng mưa'; if (/khóc|nức nở/.test(x)) return 'khóc nấc'; return null; };
  const vai = new Map(), canhDs = []; let tenPhim = '', canh = null, nguoiCho = null, camCho = '', dangCast = 0, boMeta = 0, soThoai = 0, soKe = 0, soTieng = 0;
  const themVai = (ten, mo) => { if (laTenRac(ten) || laDong(ten)) return null; ten = hoa(ten.replace(/\s+/g, ' ')); if (!vai.has(ten)) vai.set(ten, kieuVai(ten, mo)); return ten; };
  const moCanh = noi => { const nen = nenGan(noi), truoc = canhDs[canhDs.length - 1];
    if (truoc && truoc.nen === nen && !truoc.dong.some(d => !d.startsWith('KỂ:'))) { canh = truoc; return; }
    canh = { nen, noi: noi.trim(), co: new Set(), dong: [] }; canhDs.push(canh); };
  const canCanh = () => { if (!canh) moCanh('làng quê'); return canh; };
  const themKe = t => { t = t.trim(); if (!t || laMayQuay(t) || laFade(t)) return; if (/^[^:(]{1,40}:\s*.+$/.test(t) && laTenRac(t.split(':')[0])) { boMeta++; return; } const chu = chuManHinh(t); if (chu) { canCanh().dong.push('CHỮ: ' + chu); return; } const c = canCanh();
    for (const ten of vai.keys()) if (t.toUpperCase().includes(ten.toUpperCase())) c.co.add(ten);
    const tn = tiengCua(t); if (tn && t.split(/\s+/).length <= 14) { c.dong.push('TIẾNG: ' + tn); soTieng++; }
    c.dong.push('KỂ: ' + t); soKe++; };
  const laDong = t => /nghĩa quân|đám đông|dân chúng|hàng nghìn|hàng ngàn|mọi người|cả sảnh|quân sĩ|binh sĩ|dân làng|dòng chữ|chữ trắng|chữ hiện/.test(String(t).toLowerCase());
  const themThoai = (ten, cam, loi) => { if (!ten || laTenRac(ten)) { boMeta++; return; } if (laDong(ten)) { canCanh().dong.push('TIẾNG: đám đông reo'); soTieng++; return; } loi = loi.trim().replace(/^["“]|["”]$/g, ''); if (!loi) return;
    const c = canCanh(); c.co.add(ten);
    const cau = loi.match(/[^.!?…]+[.!?…]*/g) || [loi]; let gom = '';
    for (const p of cau) { if ((gom + p).split(/\s+/).length > 30 && gom) { c.dong.push(ten + (cam ? ' (' + cam + ')' : '') + ': ' + gom.trim()); soThoai++; gom = ''; } gom += p; }
    if (gom.trim()) { c.dong.push(ten + (cam ? ' (' + cam + ')' : '') + ': ' + gom.trim()); soThoai++; } };
  const dong = s.split(/\r?\n/);
  for (let i = 0; i < dong.length; i++) {
    let l = dong[i].trim().replace(/^\*\*|\*\*$/g, '').replace(/^[-•–]\s+/, ''); if (!l || /^[-=_]{3,}$/.test(l)) { if (dangCast) dangCast = 0; continue; }
    let m;
    if (/^(LOGLINE|TÓM TẮT|GIỚI THIỆU)\s*:/i.test(l)) { boMeta++; dangCast = 0;
      while (i + 1 < dong.length && dong[i + 1].trim() && !/^(NHÂN VẬT|NỘI\.|NGOẠI\.|INT\.|EXT\.|CẮT|CUT|Mở cảnh)/i.test(dong[i + 1].trim())) { i++; boMeta++; } continue; }
    if (/^(THỂ LOẠI|THỜI LƯỢNG|BỐI CẢNH|ĐẠO DIỄN|TÁC GIẢ|BIÊN KỊCH|GHI CHÚ|CHÚ THÍCH)\b[^:]{0,40}:/i.test(l)) { boMeta++; continue; }
    if (/^CẢNH\s*\d+\s*[—\-–:]/.test(l) && /\d{1,2}:\d{2}|phút|giây/.test(l)) { boMeta++; continue; }
    if (m = l.match(/^(?:DÒNG CHỮ(?: TRÊN MÀN HÌNH)?|CHỮ TRÊN MÀN HÌNH|SUPER)\s*:\s*(.+)$/i)) { canCanh().dong.push('CHỮ: ' + m[1].trim()); boMeta++; continue; }
    { const chu = chuManHinh(l); if (chu) { canCanh().dong.push('CHỮ: ' + chu); boMeta++; continue; } }
    if (laMayQuay(l) || laFade(l)) { const tn = tiengCua(l); if (tn) { canCanh().dong.push('TIẾNG: ' + tn); soTieng++; } boMeta++; continue; }
    if (/^MÀN HÌNH ĐEN\b/i.test(l)) { const tn = tiengCua(l); if (tn) { canCanh().dong.push('TIẾNG: ' + tn); soTieng++; } boMeta++; continue; }
    if (/^NHÂN VẬT( CHÍNH)?\s*:?\s*$/i.test(l)) { dangCast = 1; boMeta++; continue; }
    if (m = l.match(/^(?:TÊN PHIM|TIÊU ĐỀ|TÊN|(?:TẬP|CHƯƠNG|PHẦN|HỒI)\s*\d*)\s*[:\-–]\s*(.+)/i)) { tenPhim = m[1].trim(); continue; }
    if (!tenPhim && !canh && laHoa(l) && l.split(/\s+/).length <= 8 && !l.includes(':')) { tenPhim = hoa(l); boMeta++; continue; }
    if (m = l.match(/^(?:CẮT SANG\s*\(CUT TO\)|CUT TO|CHUYỂN CẢNH|Mở cảnh\s*\(Fade in\)|FADE IN|MỞ CẢNH)\s*[:.]?\s*(.*)$/i)) {
      dangCast = 0; const rest = m[1].trim();
      const h = rest.match(/^(?:NỘI|NGOẠI|INT|EXT)[.\s]+(.+)$/i);
      if (h) moCanh(h[1]); else if (rest && rest.split(/\s+/).length <= 6) moCanh(rest); else if (rest) { if (!canh) moCanh(rest); themKe(rest); } else if (!canh) moCanh('làng quê');
      continue; }
    if (m = l.match(/^(?:NỘI|NGOẠI|INT|EXT)[.\s]+(.+)$/i)) { dangCast = 0; moCanh(m[1]); continue; }
    if (/^(HẾT|KẾT THÚC|THE END)\.?$/i.test(l)) { boMeta++; continue; }
    // Dòng giới thiệu nhân vật: TÊN (25 tuổi) mô tả... / trong mục NHÂN VẬT CHÍNH
    if ((m = l.match(/^([A-ZÀ-Ỹ][A-ZÀ-Ỹ ]{1,28}?)\s*\(([^)]*)\)\s*(.*)$/)) && (dangCast || /tuổi/.test(m[2]))) {
      const ten = themVai(m[1], m[2] + ' ' + m[3]); boMeta++;
      if (ten && !dangCast && m[3] && !/^(cùng|và|với)\b/i.test(m[3].trim())) themKe(ten + ' ' + m[3]); continue; }
    if (dangCast && (m = l.match(/^[-•]?\s*([A-ZÀ-Ỹ][^:,(]{1,30}?)\s*(?:\(([^)]*)\))?\s*[:\-–]\s*(.+)$/))) { if (!laDong(m[1])) themVai(m[1], m[2] + ' ' + m[3]); boMeta++; continue; }
    // TÊN (cảm xúc): thoại  |  TÊN: thoại (tên viết hoa)
    if ((m = l.match(/^([A-ZÀ-Ỹ][A-ZÀ-Ỹ ]{1,28}?)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/)) && laHoa(m[1])) {
      themThoai(laDong(m[1]) ? m[1] : themVai(m[1], ''), (m[2] || '').trim(), m[3]); nguoiCho = null; continue; }
    // TÊN HOA đứng riêng / TÊN (hét) đứng riêng -> dòng sau là thoại
    if ((m = l.match(/^([A-ZÀ-Ỹ][A-ZÀ-Ỹ ]{1,28}?)\s*(?:\(([^)]*)\))?\s*:?\s*$/)) && laHoa(m[1]) && m[1].trim().split(/\s+/).length <= 4) {
      nguoiCho = laDong(m[1]) ? m[1] : themVai(m[1], ''); camCho = (m[2] || '').trim(); continue; }
    if (m = l.match(/^\(([^)]*)\)$/)) { camCho = m[1].trim(); continue; } // ngoặc cảm xúc riêng dòng
    if (nguoiCho) { themThoai(nguoiCho, camCho, l); nguoiCho = null; camCho = ''; continue; }
    themKe(l); // dòng hành động/mô tả còn lại
  }
  if (!canhDs.length || !soThoai) return { text: s0, doi: 0, tomTat: '' };
  const out = [];
  if (tenPhim) out.push('TÊN: ' + tenPhim);
  if (vai.size) out.push('VAI: ' + [...vai.entries()].map(([t, k]) => t + ' = ' + k).join('; '));
  for (const c of canhDs.filter(c => c.dong.length)) { out.push('', 'CẢNH: ' + c.nen);
    if (c.co.size) out.push('CÓ: ' + [...c.co].slice(0, 6).join(', '));
    out.push(...c.dong); }
  const tomTat = 'Đã tự chuyển kịch bản điện ảnh thành dạng app: ' + canhDs.length + ' cảnh, ' + soThoai + ' câu thoại, '
    + vai.size + ' nhân vật' + (soTieng ? ', ' + soTieng + ' tiếng động' : '') + (boMeta ? ', bỏ ' + boMeta + ' dòng tiêu đề/logline/giới thiệu' : '')
    + '. Dòng mô tả thành lời kể (chế độ đối thoại sẽ tự bỏ lời kể).';
  return { text: out.join('\n'), doi: 1, tomTat };
}

// Kịch bản tự do (AI viết kiểu điện ảnh lẫn dạng app): TUYẾN NHÂN VẬT, Ngoại/Nội - nơi - lúc,
// (Âm thanh: ...), mô tả (ngoặc đơn), Cảnh 1:, [Hết Tập] -> dạng app hiểu, giữ thoại/ý.
function chuanTuDoKT(s0) {
  let cast = 0; const out = [];
  for (const l0 of String(s0 || '').split(/\r?\n/)) {
    const l = l0.trim(); let m;
    if (/^(TUYẾN NHÂN VẬT|NHÂN VẬT CHÍNH|DANH SÁCH NHÂN VẬT|NHÂN VẬT)\s*:?\s*$/i.test(l)) { cast = 1; continue; }
    if (cast && (m = l.match(/^[-•]?\s*([^:(\-–]{1,30}?)\s*(?:\(([^)]*)\))?\s*[-–:]\s*(.+)$/)) && !/^(cảnh|ngoại|nội)\b/i.test(l)) { out.push('VAI: ' + m[1].trim() + ' = ' + ((m[2] ? m[2] + ', ' : '') + m[3]).trim()); continue; }
    if (!l) { cast = 0; out.push(l0); continue; }
    cast = 0;
    if (/^\[?\s*(Hết|Kết thúc|THE END)\b[^\]]*\]?\.?$/i.test(l)) continue;
    if (m = l.match(/^(?:TẬP|CHƯƠNG|PHẦN|HỒI)\s*\d*\s*[:\-–]\s*(.+)$/i)) { out.push('TÊN: ' + m[1].trim()); continue; }
    if (m = l.match(/^(?:NGOẠI|NỘI|INT|EXT)(?:\s*\/\s*(?:NGOẠI|NỘI))?\s*[.\-–—:]\s*(.+)$/i)) { out.push('CẢNH: ' + m[1].replace(/\s*[-–—]\s*/g, ', ')); continue; }
    if (m = l.match(/^CẢNH\s*\d+\s*[:.\-–—]\s*(.+)$/i)) { out.push('CẢNH: ' + m[1].replace(/\s*[-–—]\s*/g, ', ')); continue; }
    if (m = l.match(/^\(?\s*(?:Âm thanh|Tiếng động|SFX)\s*:\s*([^)]+)\)?\.?$/i)) { out.push('TIẾNG: ' + m[1].trim()); continue; }
    if (m = l.match(/^\((.+)\)\.?$/)) { const t = m[1].trim();
      if (/^(âm thanh|tiếng)\b/i.test(t)) out.push('TIẾNG: ' + t.replace(/^(âm thanh|tiếng động)\s*:\s*/i, ''));
      else out.push('MÔ TẢ: ' + t);
      continue; }
    out.push(l0);
  }
  return out.join('\n');
}

function doc(s) { // kịch bản chữ -> danh sách cảnh
  TU_THEM = [];
  const _ch = chuyenDienAnh(s); if (_ch.doi) s = _ch.text; s = chuanTuDoKT(s);
  s = s.normalize('NFC').replace(/\*\*|__|`{3}\w*|`/g, '').replace(/[“”]/g, '"'); const bd = s.search(/^\s*BÀI ĐĂNG\s*:/im); let bai = ''; if (bd >= 0) { bai = s.slice(bd).replace(/^\s*BÀI ĐĂNG\s*:\s*/i, '').trim(); s = s.slice(0, bd); }
{ const L=s.split(/\r?\n/),R=[];for(let i=0;i<L.length;i++){const l=L[i];
   const ng=x=>x&&x.trim().match(/^(?:Ngoại|Nội)\s*[-–—.]\s*(.+?)\s*[-–—]\s*(.+)$/i);
   if(/^\s*CẢNH\s*(?:\d+)?\s*[:.]/i.test(l)){let j=i+1;while(j<L.length&&!L[j].trim())j++;const m=ng(L[j]);
    if(m){R.push('CẢNH: '+m[1].trim()+', '+m[2].trim());i=j;continue}
    if(L[j]&&/^\s*CẢNH\s*(?:\d+)?\s*[:.]/i.test(L[j]))continue}
   const m2=ng(l);if(m2){R.push('CẢNH: '+m2[1].trim()+', '+m2[2].trim());continue}
   R.push(l)}s=R.join('\n'); }
  const giongMeta = {};
  const giongCua = (ten, ma, moTa) => { const th = loaiThuTen(ten) || (String(ma || vai[ten] || '').startsWith('thu_') ? String(ma || vai[ten]).slice(4) : null) || loaiThuMoTa(moTa || moTaVai[ten] || ''); if (th) { giongMeta[ten] = { thu: th, tieng: (TIENG_THU[th] || TIENG_THU.cho)[1] }; return null; } if (giong[ten]) { if (!giongMeta[ten]) { const gt = doanGioiTuoi(ten, ma, moTa || moTaVai[ten]); giongMeta[ten] = { giong: giong[ten], nu: !!gt.nu, tuoi: gt.tuoi, cao: 0, toc: 1 }; } return giong[ten]; }
    const { nu, tuoi } = doanGioiTuoi(ten, ma, moTa || moTaVai[ten]);
    const pool = POOL_GIONG[nu ? 'nu' : 'nam'][tuoi];
    const da = new Set(Object.values(giong));
    // giọng mặc định của kiểu chỉ dùng khi đúng giới/tuổi của nhân vật này
    const tenG = {'hương':'Hương clone','mít':'Mít clone','khánh':'Khánh clone','tuấn':'Tuấn clone','thoa':'Thoa clone','ú':'Bà Ú clone'}[ten.normalize('NFC').toLowerCase().trim().split(' ').pop()];
    const gop = (ten + ' ' + (moTa || moTaVai[ten] || '')).normalize('NFC').toLowerCase();
    // Clone dung nam/nu/tuoi/vai theo kich ban, danh rieng dung vai (Tom 30/12)
    const vaiG = /bac_si|than_y/.test(ma || '') || /bác sĩ|thần y/.test(gop) ? ['Bác sĩ clone', 'Bác sĩ clone 2', 'Quốc Tuấn', 'Minh Đức']
      : /^me_|^me$/.test(ma || '') || /(^|\s)(mẹ|má)(\s|$)/.test(gop) ? (tuoi === 'gia' ? ['Bà Ú clone', 'Ngọc Linh', 'Mai Anh'] : ['Thoa clone', 'Mai Anh', 'Hương clone', 'Ngọc Linh'])
      : /bo_que|^bo$/.test(ma || '') || /(^|\s)(bố|cha)(\s|$)/.test(gop) ? ['Tuấn clone', 'Xuân Vĩnh', 'Thiện Minh', 'Minh Đức']
      : tuoi === 'gia' && !nu ? ['Ông clone', 'Thanh Bình', 'Phạm Tuyên', 'Thiền Tâm Đức', 'Xuân Vĩnh']
      : tuoi === 'gia' && nu ? ['Bà Ú clone', 'Ngọc Linh', 'Mai Anh', 'Đoan Trang']
      : tuoi === 'be' && nu ? ['Mít clone', 'Trúc Ly', 'Quỳnh Anh', 'Đoan Trang']
      : tuoi === 'be' ? ['Khánh clone', 'Adam bựa', 'Quốc Tuấn', 'Minh Đức']
      : tuoi === 'thieu' && nu ? ['Đoan Trang', 'Cô em clone', 'Quỳnh Anh']
      : tuoi === 'thieu' ? ['Adam bựa', 'Khánh clone', 'Quốc Tuấn', 'Minh Đức']
      : tuoi === 'thanh' && !nu ? ['Nam thanh niên clone', 'Hải Đăng', 'Minh Đức', 'Xuân Vĩnh']
      : tuoi === 'thanh' && nu ? ['Quỳnh Anh', 'Hương clone', 'Cô em clone', 'Trúc Ly']
      : tuoi === 'trung' && !nu ? ['Thiện Minh', 'Quốc Tuấn', 'Xuân Vĩnh', 'Phạm Tuyên']
      : tuoi === 'trung' && nu ? ['Hương clone', 'Mai Anh', 'Cô em clone', 'Ngọc Linh', 'Đoan Trang']
      : pool;
    const thuTu = [...(tenG ? [tenG] : []), ...vaiG, ...pool.filter(x => !vaiG.includes(x))];
    const chon = thuTu.find(x => !da.has(x) && !GIONG_KE.includes(x)) || thuTu[0];
    giong[ten] = chon; const hach = ['quan','tong_tai','dai_ca'].includes(ma); giongMeta[ten] = { giong: chon, nu: !!nu, tuoi, cao: 0, toc: 1 }; // quan/tổng tài hách dịch bằng nét mặt/lời thoại, không hạ cao độ (ồm)
    return chon; }; // mỗi nhân vật một giọng cố định suốt phim, đúng giới/tuổi/vai
  const caoTocCua = ten => giongMeta[ten] ? { cao: giongMeta[ten].cao, toc: giongMeta[ten].toc } : { cao: 0, toc: 1 };
  const kb = { bai, kieu: /^\s*KIỂU\s*:.*(một|1)\s*người/im.test(s) ? 'ke' : 'thoai', khung: null,  ten: 'Phim', nhac: 'tram_lang', canh: [], loi: [], bao: [], thieu: [], tuoiSo: {}, chuyen: _ch.doi ? _ch : null }; kb.giongVai = giongMeta; let vai = {}, giong = {}, moTaVai = {}, c = null, cho = [], nguoiKe = null, giongKe = null, boKe = 0; const coNguoiKe = /^\s*NGƯỜI KỂ\s*:/im.test(s); // cho: dòng CHỮ, XOÁY viết trước CẢNH đầu tiên, để dành cho cảnh đó
  const themThieu = (loai, ten) => { ten = String(ten || '').trim().replace(/[.\s]+$/, ''); if (ten && !kb.thieu.some(x => x.loai === loai && bo(x.ten) === bo(ten))) kb.thieu.push({ loai, ten }); };
  const tachTenKT = s => String(s || '').split(/\s+và\s+|\s*&\s*/i).map(x => x.trim()).filter(Boolean);
  const ghiTuoi = (ten, s) => { const m = String(s || '').match(/(\d{1,3})\s*tuổi/); if (m && ten) kb.tuoiSo[ten.trim()] = +m[1]; };
  const tim = ten => { ten = tachTenKT(ten)[0] || String(ten).trim(); ten = ten.trim(); if (!vai[ten]) vai[ten] = maVai(ten); return ten; };
  const timHet = s => tachTenKT(s).map(x => tim(x));
  const them = o => { if (!c && ['chu', 'xoay', 'ke1'].includes(o.k)) { cho.push(o); return; } if (!c) { c = { nen: 'cu/nha_que', muc: [], vai: { ...vai }, co: {} }; kb.canh.push(c); } c.muc.push(o); };
  const tachCauDai=(l,toi)=>{const R=[];let s=String(l).trim();while(s.split(/\s+/).length>toi){const w=s.split(/\s+/);let cat=-1,diem=1e9;for(let i=8;i<w.length-6;i++){if(/[,;:]$/.test(w[i])||/^(và|nhưng|rồi|thì|nên|vì|khi|mà)$/i.test(w[i+1]||'')){const d=Math.abs(i-w.length/2);if(d<diem){diem=d;cat=i;}}}if(cat<0)cat=Math.floor(w.length/2);let a=w.slice(0,cat+1).join(' ').replace(/[,;:]$/,'').trim(),b=w.slice(cat+1).join(' ').trim();if(!/[.!?…]$/.test(a))a+='.';b=b.charAt(0).toUpperCase()+b.slice(1);R.push(a);s=b;}if(s)R.push(s);return R;};
  const noi = (o, loi) => { const thN = o.ai && (loaiThuTen(o.ai) || (String(vai[o.ai] || '').startsWith('thu_') ? vai[o.ai].slice(4) : null)); if (thN) { giongCua(o.ai); them({ k: 'tieng', ten: (TIENG_THU[thN] || TIENG_THU.cho)[0], s: loi }); return; } const phan = tachCauDai(loi, o.k === 'ke' ? 20 : 32); if (phan.length > 1) { phan.forEach(p => noi({ ...o }, p)); return; } o.i = kb.loi.length; const ct = o.ai ? caoTocCua(o.ai) : { cao: 0, toc: 1 }; if (o.e === 'vua') { ct.cao = 0; ct.toc = 1; } kb.loi.push({ ai: o.ai || 'ke', ke: o.k === 'ke' ? 1 : 0, giong: o.ai ? giongCua(o.ai, vai[o.ai]) : 'Ngọc Huyền', ...ct, loi: loi.replace(/\.\.\./g, ',').replace(/^\s*,/, '').trim(), hien: loi }); them(o); };
  s.split(/\r?\n/).forEach((l, n) => {
    l = l.trim().replace(/^(?:[-•–]|\d+[.)])\s+/, ''); if (!l || l.startsWith('#') || /^[-=_]{3,}$/.test(l)) return; let m;
    if (m = l.match(/^(?:TẬP|CHƯƠNG|PHẦN|HỒI)\s*\d*\s*[:\-–]\s*(.+)$/i)) { if (kb.ten === 'Phim') kb.ten = m[1].trim(); }
    else if (/^(THỂ LOẠI|THỜI LƯỢNG|BỐI CẢNH|ĐẠO CỤ CHÍNH|TUYẾN|LOGline|TÓM TẮT|TIÊU ĐỀ|TÊN PHIM)\b[^:]{0,40}:/i.test(l)) {}
    else if (m = l.match(/^TÊN\s*:\s*(.+)/i)) kb.ten = m[1]; else if (m = l.match(/^NHẠC\s*:\s*(.+)/i)) kb.nhac = m[1].trim();
    else if (m = l.match(/^KHUNG\s*:\s*(.+)/i)) kb.khung = m[1].split('|').map(x => x.trim());
    else if (/^(KIỂU|NHÂN VẬT|ẢNH)\s*:/i.test(l)) ; // dòng mô tả làng quê, không phải người nói
    else if (m = l.match(/^NGƯỜI KỂ\s*:\s*(.+)/i)) { const g = m[1].match(/giọng\s+(.+)/i); nguoiKe = g ? null : m[1].trim(); if (g) giongKe = g[1].trim(); }
    else if (kb.kieu === 'ke' && (m = l.match(/^KỂ\s*(?:\([^)]*\))?\s*:\s*([^|]+?)\s*(?:\|\s*(.+))?$/i))) {
      const o = { k: 'ke1', maKe: nguoiKe && vai[nguoiKe], i: kb.loi.length, tieng: maTieng(m[1]), move: diTuLoi(m[1]) }, h = m[2] || ''; let z;
      if (nguoiKe) tim(nguoiKe);
      const nguoi_ = t => t.split(/;|,(?![^(]*\))/).flatMap(p => { const z = p.match(/^\s*([^(]+?)\s*(?:\((.+)\))?\s*$/); if (!z) return []; const g = ngoac(z[2]); return tachTenKT(z[1]).map(ten => { tim(ten); ghiTuoi(ten, z[2]); return { ten, ma: vai[ten], e: g.e, cu: g.cu }; }); });
      if (z = h.match(/^HÌNH\s*:\s*([^(]+?)\s*(?:\((.+)\))?$/i)) { o.hinh = maDo(z[1]); o.chu = z[2]; if (!o.hinh) { themThieu('do', z[1]); o.hinh = 'giấy tờ'; } }
      else if (z = h.match(/^XOÁY\s*:\s*(.+)$/i)) o.xoay = z[1]; else if (z = h.match(/^NỔI BẬT\s*:\s*(.+)$/i)) { o.nguoi = nguoi_(z[1]).slice(0, 1); o.tia = 1; }
      else if (z = h.match(/^VÀO\s*:\s*(.+)$/i)) { o.nguoi = nguoi_(z[1]); o.vao = 1; } else if (z = h.match(/^\*?\s*(.+?)\s+tát\s+(.+)$/i)) { o.nguoi = [...nguoi_(z[1]), ...nguoi_(z[2])]; o.tat = 1; } else if (h) o.nguoi = nguoi_(h);
      tachCauDai(m[1], 20).forEach((p, j) => { const q = j ? { ...o } : o; q.i = kb.loi.length; kb.loi.push({ ai: nguoiKe || 'ke', ke: 1, giong: giongKe || (nguoiKe ? giongCua(nguoiKe, vai[nguoiKe]) : 'Ngọc Huyền'), loi: p.replace(/\.\.\./g, ',').trim(), hien: p }); them(q); }); }
    else if (m = l.match(/^VAI\s*:\s*(.+)/i)) m[1].split(';').forEach(p => { const [a0, b = a0] = p.split('=').map(x => x.trim()); tachTenKT(a0).forEach(a => { if (!a || laTenRac(a)) return; const gi = b.match(/giọng\s+([^,]+)/i); let k = maVai(b.replace(/,?\s*giọng.*/i, '')); const thV = loaiThuTen(a) || loaiThuMoTa(b); if (thV) k = 'thu_' + thV; let bb = b; ghiTuoi(a, b);
      if (/^(mẹ|má)(\s|$)/i.test(a) && !/chồng/i.test(a) && /mẹ chồng|phu nhân/i.test(b)) { k = 'me_que'; bb = b.replace(/mẹ chồng phu nhân|mẹ chồng|phu nhân/i, 'Mẹ quê'); } // kich ban cu gan nham me chong cho Me
      vai[a] = k; moTaVai[a] = bb; if (thV) { giongCua(a, k, bb); return; } if (gi && ['Hải Đăng','Quốc Tuấn','Minh Đức','Thiện Minh','Thanh Bình','Xuân Vĩnh','Phạm Tuyên','Thiền Tâm Đức','Adam bựa','Trúc Ly','Ngọc Huyền','Ngọc Linh','Mai Anh','Quỳnh Anh','Đoan Trang','Ông clone','Nam thanh niên clone','Bác sĩ clone','Bác sĩ clone 2','Bà Ú clone','Hương clone','Cô em clone','Mít clone','Khánh clone','Tuấn clone','Thoa clone'].includes(gi[1].trim())) giong[a] = gi[1].trim(); }); });
    else if (m = l.match(/^CẢNH\s*(?:\d+)?\s*:\s*(.+)/i)) { const [noiC, nguoiC] = m[1].split('|').map(x => x.trim()); const q = maNoi(noiC); if (!q) themThieu('canh', noiC); c = { nen: q || 'cu/nha_que', muc: cho, vai: { ...vai }, co: {}, demMua: /đêm mưa|mưa đêm|nửa đêm/.test(bo(noiC)) ? 1 : 0 }; cho = []; kb.canh.push(c);
      if (nguoiC) nguoiC.split(/;|,(?![^(]*\))/).forEach(p => { const z = p.match(/^\s*([^(]+?)\s*(?:\((.+)\))?\s*$/); if (z) tachTenKT(z[1]).forEach(ten => { if (!laTenRac(ten)) { c.co[tim(ten)] = ngoac(z[2]); c.vai[ten] = vai[ten]; ghiTuoi(ten, z[2]); } }); }); }
    else if (m = l.match(/^CÓ\s*:\s*(.+)/i)) m[1].split(/;|,(?![^(]*\))/).forEach(p => { const z = p.match(/^\s*([^(]+?)\s*(?:\((.+)\))?\s*$/); if (z && c) tachTenKT(z[1]).forEach(ten => { if (laTenRac(ten)) return; c.co[tim(ten)] = ngoac(z[2]); c.vai[ten] = vai[ten]; ghiTuoi(ten, z[2]);
      const camM = String(z[2] || '').match(/(?:cầm|bưng|xách|ôm)\s+([^,;+)]+)/i); if (camM && !maDo(camM[1])) themThieu('do', camM[1]); }); });
    else if (m = l.match(/^(VÀO|RA)\s*:\s*(.+)/i)) m[2].split(',').flatMap(p => tachTenKT(p)).forEach(p => { if (!laTenRac(p)) them({ k: bo(m[1]) === 'ra' ? 'ra' : 'vao', ai: tim(p) }); });
    else if (m = l.match(/^KỂ\s*(?:\(([^)]+)\))?\s*:\s*(.+)/i)) { if (kb.kieu !== 'ke' && !coNguoiKe) { boKe++; return; } const tn = maTieng(loiHienTaiKT(m[2])); if (tn && m[2].split(/\s+/).length <= 9) them({ k: 'tieng', ten: tn, s: m[2].trim() }); else noi({ k: 'ke', ai: m[1] ? tim(m[1]) : null, cu: cuTuLoi(m[2]), move: diTuLoi(m[2]), tieng: tn }, m[2]); }
    else if (m = l.match(/^TIẾNG\s*:\s*(.+)/i)) { const tn = maTieng(m[1]); them({ k: 'tieng', ten: tn || 'o_len', s: m[1].trim() }); }
    else if (m = l.match(/^(?:ĐẠO CỤ|HÌNH)\s*:\s*([^(]+?)\s*(?:\((.+)\))?$/i)) { let h = null; m[1].split(/[,;]/).map(x => x.trim()).filter(Boolean).forEach(x => { const hx = maDo(x); if (hx) h = h || hx; else themThieu('do', x); }); them({ k: 'hinh', hinh: h || 'giấy tờ', chu: m[2] }); }
    else if (m = l.match(/^CHỮ\s*:\s*(.+)/i)) them({ k: 'chu', s: m[1] }); else if (m = l.match(/^XOÁY\s*:\s*(.+)/i)) them({ k: 'xoay', s: m[1] }); else if (m = l.match(/^KẾT\s*:\s*(.+)/i)) them({ k: 'ket', s: m[1].split('|').map(x => x.trim()) });
    else if (m = l.match(/^\*\s*(.+?)\s+tát\s+(.+)$/i)) { them({ k: 'tat', ai: tim(m[1]), bi: tim(m[2]) }); tachTenKT(m[1]).slice(1).concat(tachTenKT(m[2]).slice(1)).forEach(ten => { if (c) { c.co[tim(ten)] = ngoac(''); c.vai[ten] = vai[ten]; } }); }
    else if (m = l.match(/^MÔ TẢ\s*:\s*(.+)$/i)) { const t = m[1]; const tn = maTieng(loiHienTaiKT(t)); if (tn) them({ k: 'tieng', ten: tn, s: t });
      const ai = Object.keys(vai).find(x => t.includes(x)) || (kb.loi.length ? kb.loi[kb.loi.length - 1].ai : null);
      if (ai && vai[ai]) { const g = ngoac(t.split(/[.,;]/).map(x => x.trim()).filter(Boolean).join(', ')); them({ k: 'mat', ai: tim(ai), e: g.e, cu: [...(g.cu || []), ...cuTuLoi(t)], move: diTuLoi(t) }); }
      else if (kb.kieu === 'ke' || coNguoiKe) noi({ k: 'ke', ai: null, cu: cuTuLoi(t), move: diTuLoi(t), tieng: tn }, t); }
    else if ((m = l.match(/^([^:(]{1,40}?)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/)) && !laTenRac(m[1])) { const g = ngoac(m[2]); const dsTen = tachTenKT(m[1]); dsTen.slice(1).forEach(ten => { if (c && !laTenRac(ten)) { c.co[tim(ten)] = ngoac(''); c.vai[ten] = vai[ten]; } }); ghiTuoi(dsTen[0], m[2]);
      const camM2 = String(m[2] || '').match(/(?:cầm|bưng|xách|ôm)\s+([^,;+)]+)/i); if (camM2 && !maDo(camM2[1])) themThieu('do', camM2[1]);
      /* thoại chỉ nhắc việc không sinh hành động/tiếng; hành động chỉ từ ngoặc chỉ đạo hoặc dòng KỂ mô tả hiện tại */ noi({ k: 'noi', ai: tim(m[1]), ...g, tieng: maTieng(loiHienTaiKT(m[3])) }, m[3].replace(/^"|"$/g, '')); }
    else if (m = l.match(/^([^:(]{1,40}?)\s*\(([^)]*)\)$/)) { const ds2 = tachTenKT(m[1]); ds2.slice(1).forEach(ten => { if (c && !laTenRac(ten)) { c.co[tim(ten)] = ngoac(''); c.vai[ten] = vai[ten]; } }); them({ k: 'mat', ai: tim(m[1]), ...ngoac(m[2]) }); }
    else if (/^(TẬP|THỂ LOẠI|THỜI LƯỢNG|BỐI CẢNH|ĐẠO CỤ CHÍNH|TUYẾN|LOGline|TÓM TẮT)/i.test(l)) { const t = l.match(/^TẬP\s*\d*\s*[:\-–]\s*(.+)$/i); if (t && kb.ten === 'Phim') kb.ten = t[1]; }
    else { const t = l; const tn = maTieng(t); if (tn && t.split(/\s+/).length <= 14) them({ k: 'tieng', ten: tn, s: t });
      const ai = Object.keys(vai).find(x => t.includes(x)) || (kb.loi.length ? kb.loi[kb.loi.length - 1].ai : null);
      if (ai && vai[ai] && /(ngồi|đứng|chạy|đi|bước|xách|bưng|cầm|đưa|ôm|nhìn|cúi|ngẩng|buộc|nấu|quét|hơ|vào|ra|về|khóc|cười)/i.test(t)) { const g = ngoac(t.split(/[.,;]/).map(x => x.trim()).filter(Boolean).join(', ')); them({ k: 'mat', ai: tim(ai), e: g.e, cu: [...(g.cu || []), ...cuTuLoi(t)], move: diTuLoi(t) }); }
      else if (kb.kieu === 'ke' || coNguoiKe) noi({ k: 'ke', ai: null, cu: cuTuLoi(t), move: diTuLoi(t), tieng: tn }, t);
      else if (!c) { c = { nen: maNoi(t) || 'cu/nha_que', muc: cho, vai: { ...vai }, co: {} }; cho = []; kb.canh.push(c); } }
    if (c) for (const o of c.muc) for (const a of [o.ai, o.bi]) if (a && !c.vai[a]) c.vai[a] = vai[a];
  }); for (const c of kb.canh) { const d = {}; for (const [a, m] of Object.entries(c.vai)) if (c.co[a] || c.muc.some(o => o.ai === a || o.bi === a)) { d[m] = a; } } if (boKe) TU_THEM.push(`Đối thoại: đã bỏ ${boKe} dòng lời dẫn KỂ, không đọc`); // thông tin, không phải cảnh báo chặn dựng 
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
  if (kb.canh.length > 1) kb.canh = kb.canh.filter(c => c.muc.length);
  for (const a of Object.keys(vai)) giongCua(a, vai[a], moTaVai[a]); kb.bao = [...new Set((Array.isArray(kb.bao)?kb.bao:[kb.bao]).filter(x=>x!=null&&String(x).trim()).map(String))]; kb.tuThem = [...new Set((Array.isArray(TU_THEM)?TU_THEM:[]).filter(Boolean).map(String))]; return kb;
}
let KB, TL, ENV = [];
const diDich = (move, x, giua, voiX, cs, V, khac = []) => { // điểm bắt đầu/kết thúc; đích không đè lên người khác
  const tranh = z => { for (const q of khac) if (Math.abs(z - q) < 315 * cs) z = q + (z >= q ? 315 : -315) * cs; return z; };
  const kepV = z => V ? Math.max(V[0] + 90, Math.min(V[1] - 90, z)) : z;
  if (move === 'vứt rác') { const binX = kepV(x + (voiX !== undefined ? (x < voiX ? -1 : 1) : (x <= giua ? 1 : -1)) * 430 * cs); return { x0: x, x1: tranh(binX - Math.sign(binX - x || 1) * 185 * cs), binX }; }
  if (move === 'bỏ đi') return { x0: x, x1: x + (x >= giua ? 780 : -780) };
  if (move === 'chạy ra') return { x0: x, x1: x + (x >= giua ? 920 : -920) };
  if (move === 'đi vào') return { x0: x + (x >= giua ? 640 : -640), x1: tranh(x) };
  if (move === 'bước tới' || move === 'chạy tới') return { x0: x, x1: tranh(voiX !== undefined ? voiX - Math.sign(voiX - x || 1) * 330 * cs : kepV(x + (giua - x) * .5)) };
  if (move === 'lùi lại') return { x0: x, x1: tranh(kepV(x - Math.sign((voiX !== undefined ? voiX : giua) - x || 1) * 210 * cs)) };
  if (move === 'kéo pháo') return { x0: kepV(x - 520 * cs), x1: kepV(x + 260 * cs) };
  if (move === 'xung phong') return { x0: kepV(x - 620 * cs), x1: kepV(x + 380 * cs) };
  if (move === 'vác đạn') return { x0: kepV(x - 560 * cs), x1: x };
  if (move === 'cắm cờ') return { x0: kepV(x - 420 * cs), x1: x };
  if (move === 'đào hầm') return { x0: x, x1: tranh(kepV(x + 180 * cs)) };
  return { x0: x, x1: x };
};
function dung(kb, dai) { // danh sách cú máy với giờ
  if (kb.kieu === 'ke') return dungKe(kb, dai); KB = kb; let t = 0; const tl = { canh: [], noi: [], am: [], shots: [], cu: [], phude: [] }, am = (t, ten, to = 1) => tl.am.push({ t, ten, to });
  kb.canh.forEach((c, ci) => {
    const t0 = t, vao = c.muc.filter(o => o.k === 'vao').map(o => o.ai), P = {}, ten = [...new Set([...Object.keys(c.co), ...c.muc.flatMap(o => [o.ai, o.bi]).filter(Boolean)])];
    // chỗ đứng: người nằm ở giường, người khác cách đều quanh giữa cảnh
    const nam = ten.filter(a => c.co[a]?.cu?.includes('nằm')), dung_ = ten.filter(a => !nam.includes(a)), V = DUNG[c.nen] || [640, 1780, 1110, .84], cs = V[3] * (kb.lichSu ? 1.18 : 1), giua = (V[0] + V[1]) / 2, sl = dung_.length;
    let kc = 345 * cs, hai = 0; if ((sl - 1) * kc + 250 * cs > V[1] - V[0]) { hai = 1; kc = Math.min(kc * .72, (V[1] - V[0] - 250 * cs) / (sl - 1)); } // đông quá thì đứng so le hai hàng, không tràn ra ngoài vùng trống
    dung_.forEach((a, i) => { const sau = hai && i % 2; P[a] = { x: giua + (i - (sl - 1) / 2) * kc, y: V[2] - (sau ? 135 : 0), s: cs * (sau ? .9 : 1) }; }); nam.forEach(a => P[a] = { x: 450, y: 1000, s: .8, nam: 1 });
    ten.forEach(a => { const maA = c.vai[a], thuA = String(maA || '').startsWith('thu_') ? maA.slice(4) : null; const d = thuA ? 'n' : (AI[maA] || AI.dan_thuong).e;
      P[a] = { ...P[a], ma: maA, thu: thuA, tuoiSo: kb.tuoiSo[a], e: thuA ? 'n' : c.co[a]?.e || (['khoc', 'cuoi', 'soc', 'gian', 'yeu'].includes(d) ? 'n' : d), cu: thuA ? [] : c.co[a]?.cu || [], vao: vao.includes(a) ? 1e9 : -9, ra: 1e9, tg: 0 };
      if (thuA) P[a].s = cs * ({ cho: .42, meo: .3, heo: .45, ga: .3, chim: .25, trau: .95, bo: .95, vit: .3, tho: .28, de: .55, ngua: 1, ca: .3, buom: .25, ho: .7, voi: 1.2, khi: .5, ran: .3, ech: .22 }[thuA] || .4);
      else if (kb.tuoiSo[a] != null) { const tSo = kb.tuoiSo[a], dich = tSo <= 5 ? .58 : tSo === 6 ? .64 : tSo === 7 ? .68 : tSo === 8 ? .72 : tSo === 9 ? .76 : tSo === 10 ? .8 : tSo === 11 ? .84 : tSo === 12 ? .88 : tSo === 13 ? .91 : tSo === 14 ? .94 : tSo === 15 ? .96 : tSo === 16 ? .98 : tSo >= 65 ? .96 : 1; P[a].s = P[a].s / cs * cs * dich / ((AI[maA] && (AI[maA].be || AI[maA].to)) || 1); }
      if (nam.includes(a) && !thuA) P[a].e = c.co[a].e || 'thuong'; });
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
        const mv = o.move && !p.nam ? diDich(o.move, p.x, giua, ban(o.ai) ? P[ban(o.ai)].x : undefined, cs, V, ten.filter(b=>b!==o.ai&&conDay(b)).map(b=>P[b].x)) : null;
        if (mv) { kieu = 'toan'; if (!p.cu.includes(o.move)) p.cu = [o.move]; [0, .24, .48, .72].forEach(z => am(t + z * Math.min(d, 1.6), 'buoc', o.move.startsWith('chạy') ? 1.5 : 1.1)); if (o.move === 'vứt rác') am(t + Math.min(d + .3, 1.5) * .82, 'vut_rac', 1.1); if (o.move === 'bỏ đi') am(t + Math.min(d, 1.8), 'sap_cua', .55); }
        tl.noi.push({ i: o.i, t: t + .12 }); them(Math.max(d + .3, mv ? 1.5 : 0), { k: 'noi', ai: o.ai, voi: ban(o.ai), i: o.i, kieu: o.cu.some(q=>['giặt áo','nấu cơm','quét nhà','kéo pháo','đào hầm','cắm cờ','xung phong','dội nước','kỳ lưng','tắm','rót nước','tưới cây','thả diều','đạp xe','gánh','bưng mâm','thổi lửa','chui chăn','đeo cặp','rửa bát'].includes(q)) ? 'toan' : kieu, dem, move: o.move || o.cu.find(q=>['giặt áo','nấu cơm','quét nhà','kéo pháo','đào hầm','cắm cờ','xung phong','chạy','dội nước','kỳ lưng','tắm','rót nước','tưới cây','thả diều','đạp xe','gánh','bưng mâm','thổi lửa','chui chăn','đeo cặp','rửa bát'].includes(q)), ...(mv || {}) }); truoc = o.ai;
        if (mv) { p.x = mv.x1; if (o.move === 'bỏ đi' || o.move === 'chạy ra') p.ra = t; }
      } else if (o.k === 'ke') { const pp = o.ai && P[o.ai]; if (pp && o.cu && o.cu.length) { pp.cu = o.cu; pp.tg = t; } if (o.tieng) am(t + .05, o.tieng, 1);
        const mv = pp && o.move && !pp.nam ? diDich(o.move, pp.x, giua, ban(o.ai) ? P[ban(o.ai)].x : undefined, cs, V, ten.filter(b=>b!==o.ai&&conDay(b)).map(b=>P[b].x)) : null;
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
      const mvK = o.move && !nam && N[0] ? diDich(o.move, P[N[0].ten].x, giua, N[1] ? P[N[1].ten].x : undefined, cs, V, N.slice(1).map(q=>P[q.ten].x)) : null;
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
  const u = t - s.t0, k = u / (s.t1 - s.t0), P = s.P, min = (NG || VU) ? Math.max(W / BW, H / BH) * 1.001 : W / BW * 1.001; let L = Object.keys(P).filter(a => P[a].vao <= s.t1 && P[a].ra > s.t0), kieu = s.kieu; // dọc: vừa bề ngang cảnh, phần thừa lấp nền mờ (không phóng to cắt hình)
  if (kieu === 'doi') L = [s.ai, s.voi || L.filter(a => a !== s.ai).sort((a, b) => Math.abs(P[a].x - P[s.ai].x) - Math.abs(P[b].x - P[s.ai].x))[0]].filter(Boolean); if (['trung', 'can'].includes(kieu)) L = [s.ai || L[0]].filter(Boolean);
  if (!L.length) L = Object.keys(P); const RG = NG || VU, x = L.map(a => XX(s, a)); if (s.binX !== undefined) x.push(s.binX); const a = Math.min(...x), b = Math.max(...x), ph = P[s.ai] || P[L[0]], cs = s.cs || .84, cao = 470 * cs, le = (NG ? 310 : 335) * cs, vua = W / (b - a + le); let cx = (a + b) / 2;
  const tl = { toan: RG ? .46 : .20, doi: RG ? .56 : .26, trung: RG ? .66 : .32, can: RG ? .86 : .42 }[kieu] || .5; let z = tl * H / cao, chan = RG ? .86 : .80; if (kieu === 'toan' || kieu === 'doi' || !NG) z = Math.min(z, NG ? vua : vua * .94); // dọc: nhân vật nhỏ lại, không tràn mép
  if (s.move && ['kéo pháo','đào hầm','cắm cờ','xung phong','giặt áo','nấu cơm','quét nhà'].includes(s.move)) { z = Math.min(z, min * 1.03); cx = s.giua; chan = .8; } // cảnh hành động: khung rộng thấy cả đội + đạo cụ lớn
  if (kieu === 'toan' && (b - a + le) * Math.max(z, min) > W * 1.05) cx = s.ai && !s.moi && !ph.nam ? XX(s, s.ai) :  tron(a + W / 2 / min - le / 2, b - W / 2 / min + le / 2, mem(k)); // khung dọc mà đông người: lia ngang
  z = Math.max(z, min); z *= 1 + (kieu === 'toan' ? .04 : .05) * k; if (kieu === 'trung' && NG && !s.tia) cx += (ph.lat ? -1 : 1) * 110;
  if (s.k === 'mat' || (s.k === 'noi' && ph.e === 'soc' && kieu === 'can')) z *= tron(1.12, 1, mem(u / .18));
  let cy = (ph.nam ? 1010 : cap(s) ? s.sanY : kieu === 'toan' ? Math.max(...L.map(a => P[a].y)) : ph.y) - (chan - .5) * H / z; if (kieu === 'can') cy = (ph.nam ? 740 : ph.y - 326 * ph.s) + (RG ? .06 : .1) * H / z; if (ph.nam && kieu !== 'toan') { cx = RG ? 600 : 540; if (!RG) { z = min * (1.12 + .05 * k); cy = 800; } }
  let rung = 0; if (s.k === 'tat' && u > .42 && u < .8) rung = 16 * (1 - (u - .42) / .38); if (s.k === 'mat' && u < .3) rung = 10 * (1 - u / .3);
  z = Math.max(z, min); const hx = W / 2 / z, hy = H / 2 / z; return { z, cx: (hx >= BW / 2 ? BW / 2 : kep(cx, hx, BW - hx)) + S_(t * 91) * rung / z, cy: (hy >= BH / 2 ? BH / 2 : kep(cy, hy, BH - hy)) + S_(t * 113) * rung / z }; // cảnh nhỏ hơn khung: căn giữa, nền mờ lấp quanh
}
function ngvai(g, s, a, t) { // một người trong cú máy
  const p = s.P[a], u = t - s.t0; if (!(s.k === 'ke' && a === s.ai) && (p.vao > t + .001 || p.ra + 1 < t) || !thay(s, a)) return; const lang = s.k !== 'ke1' && s.k !== 'vao' && (s.i === undefined || s.k === 'ke' || s.ai !== a), e = !lang || s.k === 'mat' || s.k === 'tat' ? p.e : p.e === 'cuoi' ? 'n' : p.e === 'soc' ? (s.k === 'ke' ? 'thuong' : t - p.tg > 5 ? 'ngo' : 'soc') : p.e, noi = (s.k === 'noi' && s.ai === a) || (s.k === 'ke1' && p.noi), m = noi ? kep((((ENV[Math.floor(t * 60) - 2] || 0) + 2 * (ENV[Math.floor(t * 60)] || 0) + (ENV[Math.floor(t * 60) + 2] || 0)) / 4) * 1.05) : 0; let d = {}, x = XX(s, a), y = cap(s) ? s.sanY : p.y, cs = cap(s) ? s.cs : p.s;
  if (noi && !p.cu.filter(q => q !== 'nói').length) d = NOI_TAY[s.dem % 3](u); for (const q of p.cu) d = { ...d, ...CU[q](t - p.tg) }; let di = 0;
  if (s.k === 'vao' && s.ai === a) { const v = mem(u / .85); x = XX(s, a) + (1 - v) * (p.lat ? 520 : -520); di = v < 1 ? 13 : 0; d = {}; } if (s.k === 'ra' && s.ai === a) { x = XX(s, a) + mem(u) * (p.x > s.giua ? 700 : -700); di = 13; }
  if (s.move && s.ai === a && s.x0 !== undefined) { const v = mem(u / Math.max(.45, (s.t1 - s.t0) * .8)); x = tron(s.x0, s.x1, v); if (s.move === 'đứng dậy') y += (1 - v) * 72 * cs; else if (s.move === 'ngồi xuống') y += v * 64 * cs; else di = v < 1 ? (s.move.startsWith('chạy') ? 17 : 13) : 0; }
  // làn đi riêng: người đang đi ở hàng trước, người đứng tự lùi tránh, không đè lên nhau
  const dangDi = (s.k === 'vao' || s.k === 'ra') && s.ai === a || s.move && s.ai === a && s.x0 !== undefined && di > 0;
  if (dangDi) { y += 52 * cs; cs *= 1.045; }
  else if (s.ai && s.ai !== a && s.P[s.ai] && !p.nam) { let mx = null; const q = s.P[s.ai];
    if ((s.k === 'vao' || s.k === 'ra')) mx = XX(s, s.ai) + (s.k === 'vao' ? (1 - mem(u / .85)) * (q.lat ? 520 : -520) : mem(u) * (q.x > s.giua ? 700 : -700));
    else if (s.move && s.x0 !== undefined) mx = tron(s.x0, s.x1, mem(u / Math.max(.45, (s.t1 - s.t0) * .8)));
    if (mx !== null && Math.abs(x - mx) < 345 * cs) { x += Math.sign(x - mx || (x >= s.giua ? 1 : -1)) * (345 * cs - Math.abs(x - mx)) * .72; y -= 26 * cs; } }
  // đứng nghe: yên hoàn toàn, không đung đưa
  if (s.k === 'tat') { if (a === s.ai) d = u < .3 ? { tayP: [tron(.3, 2.3, mem(u / .3)), .5], nghieng: -.08 } : { tayP: [tron(2.3, 1.1, mem((u - .3) / .12)), tron(.5, .2, mem((u - .3) / .12))], nghieng: tron(-.08, .16, mem((u - .3) / .12)) }; else if (a === s.voi && u > .42) { const v = mem((u - .42) / .12); d = { dau: -.42 * v + .2 * mem((u - .9) / .4), nghieng: -.16 * v, tayP: [.5, 2.3 * v] }; } }
  if (d.rung) x += S_(t * 13) * .7;
  const o = { x, y, s: cs, e, m: p.thu ? 0 : m, tenNV: a, tuoiSo: p.tuoiSo, t: t + p.x * .013, lat: s.move && s.ai === a && s.x1 !== s.x0 ? (s.x1 < s.x0 ? 1 : 0) : p.lat, di, vung: d.tayP ? 0 : 1, ...d }; // cử chỉ đã có vung tay thì không cộng thêm vung bước chân, tránh hai nhịp chồng nhau gây lắc
  if (p.nam) { g.save(); g.translate(440, 700); g.rotate(-1.3); g.translate(0, 326 * .8); nguoi(g, p.ma, { ...o, x: 0, y: 0, s: .8, bay: 1, lat: 0, tayP: [.2, .1], tayT: [.2, .1] }); g.restore(); duong(g, 'M560 662C700 640 860 690 992 748L1010 862C860 884 690 866 580 838C556 780 548 720 560 662Z', '#f4f7fb', 8); co(g, 640, 700, 760, 726, 900, 744, 6, '#b9c4d2'); co(g, 650, 790, 780, 814, 910, 812, 6, '#b9c4d2'); return; }
  if (p.thu) nguoi(g, p.ma, o); else if (d.quy) { g.save(); g.beginPath(); g.rect(x - 400, 0, 800, y + 10); g.clip(); nguoi(g, p.ma, { ...o, y: y + 60 * cs * d.quy }); g.restore(); } else nguoi(g, p.ma, o);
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
  if (s.k === 'hinh') { G.save(); const z = 1.25 * Math.max(W / BW, H / BH); G.filter = 'blur(7px) brightness(.62)'; G.drawImage(ANH[s.nen], W / 2 - BW * z / 2, H / 2 - BH * z / 2, BW * z, BH * z); G.filter = 'none'; G.translate(W / 2, H * .43); for (let i = 0; i < 14; i++) { G.rotate(TAU / 14); G.fillStyle = 'rgba(255,225,130,.13)'; G.beginPath(); G.moveTo(0, 0); G.lineTo(-90, -1400); G.lineTo(90, -1400); G.fill(); } const k = nay(u / .32) * (H / 1240) * (NG ? 1.25 : 1.35) * (1 + .03 * u); G.rotate(S_(t * 2.1) * .03); G.scale(k, k); DO[s.hinh](G, s.chu, u); G.restore(); phude(t); return; }
  const q = quay(s, t), T = g => g.setTransform(q.z, 0, 0, q.z, W / 2 - q.cx * q.z, H / 2 - q.cy * q.z);
  if (!NG && ANH[s.nen]) { const zb = Math.max(W / BW, H / BH) * 1.05; G.save(); G.filter = 'blur(18px) brightness(.55)'; G.drawImage(ANH[s.nen], W / 2 - BW * zb / 2, H / 2 - BH * zb / 2, BW * zb, BH * zb); G.restore(); } // dọc: nền mờ lấp đầy, cảnh chính vừa khung không cắt
  T(G); if (s.tia) { G.resetTransform(); G.fillStyle = '#b3162a'; G.fillRect(0, 0, W, H); G.save(); G.translate(W / 2, H * .5); G.rotate(t * .2); for (let i = 0; i < 16; i++) { G.rotate(TAU / 16); G.fillStyle = '#ffb52e'; G.beginPath(); G.moveTo(0, 0); G.lineTo(-170, -1800); G.lineTo(170, -1800); G.fill(); } G.restore(); T(G); } else if (LS_NEN(s.nen)) veNenLS(G, s.nen, t); else if (CANH_THEM[s.nen]) veCanhThem(G, s.nen, t); else G.drawImage(ANH[s.nen], 0, 0, BW, BH);
  const A = Object.keys(s.P).sort((a, b) => s.P[a].y - s.P[b].y || (a === s.ai) - (b === s.ai)), toi = TOI[s.nen] || (s.c && s.c.demMua ? .42 : 0); if (toi) { if (LOP.width !== W || LOP.height !== H) { LOP.width = W; LOP.height = H; } const g = LOP.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.resetTransform(); g.clearRect(0, 0, W, H); T(g); A.forEach(a => ngvai(g, s, a, t)); g.resetTransform(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(16,20,48,${toi})`; g.fillRect(0, 0, W, H); G.resetTransform(); G.drawImage(LOP, 0, 0); } else A.forEach(a => ngvai(G, s, a, t)); if (s.nen === 'ls_ham_hao') { T(G); lsBaoCat(G, 1265, 1); } lsHanhDong(s, t, T);
  if (s.k === 'tat' && u > .4 && u < .75) { const p = s.P[s.voi]; T(G); G.translate(XX(s, s.voi) + (p.lat ? -85 : 85) * s.cs, s.sanY - 323 * s.cs); G.scale(s.cs / 1.3, s.cs / 1.3); G.rotate(u * 3); const z = nay((u - .4) / .15); G.scale(z, z); G.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 52 : 120, k = i / 16 * TAU; G.lineTo(Math.cos(k) * r, S_(k) * r); } G.closePath(); G.fillStyle = '#ffd93b'; G.fill(); G.lineWidth = 9; G.strokeStyle = DEN; G.stroke(); }
  if (s.move === 'vứt rác' && s.binX !== undefined) { T(G); const bx = s.binX, by = s.sanY, k = s.cs;
    duong(G, `M${bx - 62 * k} ${by - 150 * k}L${bx + 62 * k} ${by - 150 * k}L${bx + 46 * k} ${by}L${bx - 46 * k} ${by}Z`, '#3d6b4f', 7);
    duong(G, `M${bx - 72 * k} ${by - 166 * k}L${bx + 72 * k} ${by - 166 * k}L${bx + 62 * k} ${by - 146 * k}L${bx - 62 * k} ${by - 146 * k}Z`, '#2c4f39', 6);
    const v = kep((u / (s.t1 - s.t0) - .52) / .34), hx = s.x1 + Math.sign(bx - s.x1) * 120 * k, hy = by - 300 * k;
    if (v > 0) { const px = tron(hx, bx, v), py = tron(hy, by - 158 * k, v) - Math.sin(v * Math.PI) * 130 * k;
      G.save(); G.translate(px, py); G.rotate(v * 5); G.scale(k, k); elip(G, 0, 0, 34, 30, '#9aa3ad', 6); elip(G, -12, -16, 16, 13, '#c3cad2', 5); duong(G, 'M-8 -26Q0 -44 12 -28', 0, 6); G.restore(); } }
  G.resetTransform(); if (s.c && s.c.demMua) { G.fillStyle = 'rgba(10,14,42,.40)'; G.fillRect(0, 0, W, H); } if (s.nen === 'cong_biet_thu_mua' || (s.c && s.c.demMua && !/phong|ky_tuc|lop_hoc|thu_vien/.test(s.nen))) mua(t); if (s.k === 'ke') viem(.62); if (s.k === 'mat' || (s.k === 'tat' && u > .42 && u < 1) || (s.k === 'noi' && s.kieu !== 'toan' && ['soc', 'gian'].includes(s.P[s.ai].e) && u < .55)) vach(t, .6);
  if (s.moi && u < .22) { G.fillStyle = `rgba(255,255,255,${1 - u / .22})`; G.fillRect(0, 0, W, H); } if (s.chu) dau(s.chu, W / 2, NG ? 150 : 430, u - .25, '#d3222f', NG ? 84 : 100);
  if (s.k === 'ket') { const c = kep((u - .25) / .35); G.fillStyle = `rgba(12,10,26,${c * .7})`; G.fillRect(0, 0, W, H); G.save(); G.globalAlpha = c; s.s.forEach((x, i) => { let z = i ? (NG ? 54 : 52) : (NG ? 92 : 82); G.font = CHU(z); const w = G.measureText(x).width; if (w > W * .9) z *= W * .9 / w; vien(G, x, W / 2, H * .45 + i * (NG ? 110 : 120), z, i ? '#fff' : '#ffd93b', z * .2); }); G.restore(); }
  if (KB.ten.trim() && !VU) { G.save(); const z = NG ? 30 : 38; G.font = CHU(z); const w = G.measureText(KB.ten).width + 56, x = NG ? 40 + w / 2 : W / 2, y = NG ? 62 : 200; G.fillStyle = 'rgba(18,14,12,.78)'; G.beginPath(); G.roundRect(x - w / 2, y - z, w, z * 2, z); G.fill(); vien(G, KB.ten, x, y + 2, z, "#ffd93b", .1); G.restore(); } phude(t);
}

function lsHanhDong(s, t, T) { // hành động lịch sử phải THẤY rõ: đội kéo pháo, đào hầm đất bay, cắm cờ, xung phong
  if (!s.move || !['kéo pháo','đào hầm','cắm cờ','xung phong','giặt áo','nấu cơm','quét nhà','chạy','dội nước','kỳ lưng','tắm','rót nước','tưới cây','thả diều','đạp xe','gánh','bưng mâm','thổi lửa','chui chăn','đeo cặp','rửa bát'].includes(s.move) || !s.P[s.ai]) return;
  const u = t - s.t0, cs = s.cs || .95, dir = (s.x1 !== undefined && s.x0 !== undefined && s.x1 < s.x0) ? -1 : 1;
  const ax = s.x0 !== undefined ? tron(s.x0, s.x1, mem(u / Math.max(.45,(s.t1-s.t0)*.8))) : XX(s, s.ai), ay = s.sanY;
  T(G);
  if (s.move === 'kéo pháo') {
    const px = ax - dir * 540 * cs, py = ay - 230 * cs + Math.sin(t * 7) * 6;
    // dây kéo từ pháo tới tay đội kéo
    duong(G, `M${px + dir*240*cs} ${py+40*cs}L${ax + dir*330*cs} ${ay-300*cs}`, 0, 15, '#4a3a26');
    duong(G, `M${px + dir*220*cs} ${py+110*cs}L${ax + dir*300*cs} ${ay-210*cs}`, 0, 12, '#5a4630');
    G.save(); G.translate(px, py); G.scale(dir * 1.25 * cs, 1.25 * cs); DO['pháo'](G, '', t); G.restore();
    // hai bộ đội nữa cùng kéo, ngả người ra trước, bước chân
    for (const [dx, ma] of [[300,'phao_binh'],[-320,'bo_doi']]) {
      const d = CU['kéo pháo'](t - s.t0);
      nguoi(G, ma, { x: ax + dir*dx*cs, y: ay, s: cs, e:'gian', m:0, tenNV: ma+dx, t: t+dx, lat: dir<0?1:0, di: 13, vung:0, ...d });
    }
    for (let i=0;i<8;i++){ const k=(t*1.4+i/8)%1; elip(G, px-dir*(180+k*160)*cs, ay-10-k*70*cs, 16*cs,12*cs,'rgba(120,96,64,.7)'); }
  } else if (s.move === 'đào hầm') {
    const v = kep(u / Math.max(1,(s.t1-s.t0)));
    elip(G, ax + dir*300*cs, ay-6, (180+140*v)*cs, (34+30*v)*cs, '#4a3a26', 7); // hố sâu dần
    elip(G, ax - dir*260*cs, ay-30*cs, (120+90*v)*cs, (52+40*v)*cs, '#7d6a48', 7); // đống đất cao dần
    const goc = Math.sin(t*3.4)*.75;
    G.save(); G.translate(ax + dir*150*cs, ay-300*cs); G.rotate(dir*(0.7+goc)); G.scale(cs*.58, cs*.58); DO['xẻng'](G,'',t); G.restore();
    for (let i=0;i<10;i++){ const k=(t*1.8+i/10)%1; elip(G, ax+dir*(300-k*520)*cs, ay-(40+Math.sin(k*Math.PI)*300)*cs, 15*cs,13*cs,'#6b543a'); } // đất bay
  } else if (s.move === 'cắm cờ') {
    const v = mem(u / Math.max(.8,(s.t1-s.t0)*.7)), fx = ax + dir*330*cs;
    G.save(); G.translate(fx, ay - 250*cs*v); G.scale(cs*.72, cs*.72); DO['cờ đỏ'](G,'',t); G.restore();
    elip(G, fx-170*cs, ay-4, 150*cs, 30*cs, '#5c7a3e', 6);
  } else if (s.move === 'xung phong') {
    G.save(); G.translate(ax + dir*190*cs, ay-300*cs); G.scale(dir*cs*.9, cs*.9); DO['súng'](G,'',t); G.restore();
    for (const [dx,ma] of [[-360,'bo_doi'],[-680,'phao_binh']]) {
      const d = CU['xung phong'](t - s.t0 + dx);
      nguoi(G, ma, { x: ax + dir*dx*cs, y: ay, s: cs*.94, e:'gian', m:0, tenNV: ma+dx, t: t+dx, lat: dir<0?1:0, di: 17, vung:0, ...d });
      G.save(); G.translate(ax + dir*(dx+190)*cs, ay-300*cs); G.scale(dir*cs*.85, cs*.85); DO['súng'](G,'',t); G.restore();
    }
    for (let i=0;i<6;i++) duong(G, `M${ax-dir*(120+i*90)*cs} ${ay-(180+i*55)*cs}l${-dir*130*cs} 0`, 0, 7, 'rgba(255,255,255,.65)');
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
  } else if (['dội nước','kỳ lưng','tắm','rót nước','tưới cây','rửa bát'].includes(s.move)) {
    // nước/bọt nhìn thấy thật: chậu + dòng nước cong + giọt bắn + hơi nước
    const cx = ax + dir*300*cs;
    elip(G, cx, ay-46*cs, 200*cs, 86*cs, '#b84a3a', 8); elip(G, cx, ay-108*cs, 186*cs, 50*cs, '#a8d8c8', 6);
    if (s.move === 'dội nước' || s.move === 'rót nước' || s.move === 'tưới cây') {
      const hx = ax + dir*230*cs, hy = ay - 560*cs;
      duong(G, `M${hx} ${hy}Q${(hx+cx)/2+dir*70*cs} ${hy+120*cs} ${cx} ${ay-130*cs}`, 0, 17*cs, 'rgba(150,215,255,.8)');
      duong(G, `M${hx} ${hy}Q${(hx+cx)/2+dir*70*cs} ${hy+120*cs} ${cx} ${ay-130*cs}`, 0, 8*cs, 'rgba(210,242,255,.95)');
      for (let i=0;i<12;i++){ const k=(t*1.7+i/12)%1; elip(G, hx+(cx-hx)*k, hy+(ay-130*cs-hy)*k*k, 11*cs,15*cs,'rgba(170,225,255,.95)'); }
      for (let i=0;i<9;i++){ const k=(t*2.1+i/9)%1; elip(G, cx+Math.sin(i*7)*170*cs*k, ay-(130+Math.sin(k*Math.PI)*90)*cs, 10*cs,13*cs,'rgba(190,235,255,.9)'); }
    }
    if (s.move === 'kỳ lưng' || s.move === 'tắm' || s.move === 'rửa bát')
      for (let i=0;i<14;i++){ const k=(t*1.3+i/14)%1; elip(G, cx+Math.sin(i*5.3)*170*cs, ay-(120+Math.sin(k*Math.PI)*130)*cs, (16+((i*37)%18))*cs,(16+((i*37)%18))*cs,'rgba(255,255,255,.92)',4); }
    for (let i=0;i<5;i++){ const k=(t*.8+i/5)%1; G.globalAlpha=.45*(1-k); elip(G, cx+Math.sin(k*7+i)*70*cs, ay-(240+k*300)*cs, (40+k*60)*cs,(30+k*46)*cs,'#ffffff'); } G.globalAlpha=1;
  } else if (s.move === 'thả diều') {
    const kx = ax + dir*560*cs + Math.sin(t*1.3)*50*cs, ky = ay - 980*cs + Math.cos(t*1.7)*36*cs;
    duong(G, `M${ax+dir*230*cs} ${ay-520*cs}Q${(ax+kx)/2} ${(ay+ky)/2} ${kx} ${ky+70*cs}`, 0, 5, 'rgba(60,50,70,.8)');
    duong(G, `M${kx} ${ky-120*cs}L${kx+88*cs} ${ky}L${kx} ${ky+46*cs}L${kx-88*cs} ${ky}Z`, '#e2483a', 7);
    duong(G, `M${kx} ${ky+46*cs}L${kx+88*cs} ${ky}L${kx} ${ky+150*cs}L${kx-88*cs} ${ky}Z`, '#3f8fd0', 7);
    for (let i=0;i<5;i++) elip(G, kx+(i%2?26:-26)*cs, ky+(180+i*52)*cs, 24*cs,16*cs,['#e2483a','#ffd35a','#3f8fd0'][i%3],5);
  } else if (s.move === 'đạp xe') {
    const cy = ay - 105*cs, r = 105*cs, dx = 200*cs;
    for (const bx of [ax-dx, ax+dx]) { G.save(); G.strokeStyle='#2a2830'; G.lineWidth=13*cs; G.beginPath(); G.arc(bx,cy,r,0,7); G.stroke();
      G.lineWidth=5*cs; G.strokeStyle='#b8bcc8'; for(let i=0;i<6;i++){const a=t*7+i*1.047;G.beginPath();G.moveTo(bx,cy);G.lineTo(bx+Math.cos(a)*r,cy+Math.sin(a)*r);G.stroke();} G.restore(); }
    duong(G, `M${ax-dx} ${cy}L${ax-26*cs} ${cy-98*cs}L${ax+dx-24*cs} ${cy-164*cs}L${ax+dx} ${cy}M${ax-26*cs} ${cy-98*cs}L${ax+58*cs} ${cy-10*cs}L${ax+dx} ${cy}M${ax-26*cs} ${cy-98*cs}L${ax-58*cs} ${cy-178*cs}`, 0, 14*cs, '#2f8f8a');
    elip(G, ax-68*cs, cy-186*cs, 52*cs, 15*cs, '#2a2632', 6);
  } else if (s.move === 'gánh') {
    duong(G, `M${ax-560*cs} ${ay-640*cs}Q${ax} ${ay-560*cs} ${ax+560*cs} ${ay-640*cs}`, 0, 16*cs, '#8a5a30');
    for (const sd of [-1,1]) { const bx = ax + sd*520*cs;
      duong(G, `M${bx} ${ay-630*cs}L${bx-110*cs} ${ay-330*cs}M${bx} ${ay-630*cs}L${bx+110*cs} ${ay-330*cs}`, 0, 7, '#6a4226');
      duong(G, `M${bx-150*cs} ${ay-330*cs}L${bx+150*cs} ${ay-330*cs}L${bx+110*cs} ${ay-90*cs}L${bx-110*cs} ${ay-90*cs}Z`, '#c98c4a', 8);
      for (let i=0;i<5;i++) elip(G, bx+(i-2)*52*cs, ay-345*cs, 34*cs,30*cs,['#6fb04a','#e8a23a','#e8453a'][i%3],5); }
  } else if (s.move === 'bưng mâm') {
    elip(G, ax+dir*40*cs, ay-430*cs, 250*cs, 42*cs, '#c9ccd6', 8);
    for (const [dx,c] of [[-150,'#6fb04a'],[0,'#fbf6ec'],[150,'#e8a24a']]) { elip(G, ax+dir*40*cs+dx*cs, ay-462*cs, 62*cs, 34*cs, '#f5f2ea', 6); elip(G, ax+dir*40*cs+dx*cs, ay-478*cs, 52*cs, 20*cs, c, 5); }
    for (let i=0;i<5;i++){ const k=(t*.9+i/5)%1; G.globalAlpha=.5*(1-k); elip(G, ax+Math.sin(k*7+i)*90*cs, ay-(540+k*260)*cs, (36+k*54)*cs,(28+k*42)*cs,'#ffffff'); } G.globalAlpha=1;
  } else if (s.move === 'thổi lửa') {
    const fx = ax + dir*320*cs;
    for (let i=0;i<7;i++) duong(G, `M${fx+(i-3)*44*cs} ${ay-16*cs}Q${fx+(i-3)*44*cs+Math.sin(t*9+i)*26*cs} ${ay-(130+Math.sin(t*7+i*2)*36)*cs} ${fx+(i-2.5)*44*cs} ${ay-16*cs}Z`, i%2?'#f07818':'#ffb52e', 5);
    for (let i=0;i<10;i++){ const k=(t*1.5+i/10)%1; elip(G, fx+Math.sin(i*7+k*6)*80*cs, ay-(60+k*280)*cs, 8*cs,8*cs,'rgba(255,210,110,.95)'); }
    elip(G, fx, ay-14*cs, 190*cs, 30*cs, '#4a3a26', 6);
  } else if (s.move === 'chui chăn') {
    duong(G, `M${ax-210*cs} ${ay}L${ax-210*cs} ${ay-330*cs}Q${ax} ${ay-420*cs} ${ax+210*cs} ${ay-330*cs}L${ax+210*cs} ${ay}Z`, '#c96a7a', 8);
    for (const dx of [-120,0,120]) duong(G, `M${ax+dx*cs} ${ay-350*cs}L${ax+dx*cs} ${ay-10*cs}`, 0, 16*cs, '#e8a8b4');
  } else if (s.move === 'đeo cặp') {
    duong(G, `M${ax-150*cs} ${ay-560*cs}h300l0 330h-300Z`.replace(/(\d+)l/g,(m,n)=>n*cs+'l').replace(/h300/g,'h'+300*cs).replace(/h-300/g,'h'+(-300*cs)), '#2f6fb8', 8);
    elip(G, ax, ay-330*cs, 92*cs, 78*cs, '#e2483a', 7);
  } else if (s.move === 'chạy') {
    for (let i=0;i<6;i++) duong(G, `M${ax-dir*(140+i*95)*cs} ${ay-(170+i*60)*cs}l${-dir*140*cs} 0`, 0, 7, 'rgba(255,255,255,.65)');
    for (let i=0;i<7;i++){ const k=(t*2+i/7)%1; elip(G, ax-dir*(80+k*300)*cs, ay-8-k*60*cs, 17*cs,13*cs,'rgba(160,140,110,.7)'); }
  }
}
// NỀN LỊCH SỬ HOẠT HÌNH: vẽ hoàn toàn bằng mã, không ảnh, không AI
const LS_NEN = n => typeof n === 'string' && n.startsWith('ls_');
function lsNui(g, y, mau, cao, hat) { g.fillStyle = mau; g.beginPath(); g.moveTo(-60, y); for (let x = -60; x <= BW + 60; x += 240) { const h = cao * (.55 + .45 * Math.abs(Math.sin(x * .011 + hat))); g.lineTo(x + 120, y - h); g.lineTo(x + 240, y - cao * .3 * Math.abs(Math.cos(x * .007 + hat))); } g.lineTo(BW + 60, BH); g.lineTo(-60, BH); g.closePath(); g.fill(); }
function lsCay(g, x, y, s) { duong(g, `M${x - 9 * s} ${y}L${x - 6 * s} ${y - 90 * s}L${x + 7 * s} ${y - 90 * s}L${x + 10 * s} ${y}Z`, '#5a4028', 5); elip(g, x, y - 150 * s, 78 * s, 72 * s, '#3f6b35', 6); elip(g, x - 52 * s, y - 108 * s, 50 * s, 44 * s, '#4a7a3e', 5); elip(g, x + 54 * s, y - 110 * s, 52 * s, 46 * s, '#355e2e', 5); }
function lsBaoCat(g, y, s = 1) { for (let r = 0; r < 2; r++) for (let x = -40 + r * 95; x < BW + 80; x += 190) { const bx = x, by = y + r * 62 * s; duong(g, `M${bx - 98 * s} ${by}Q${bx - 100 * s} ${by - 56 * s} ${bx - 42 * s} ${by - 62 * s}L${bx + 46 * s} ${by - 62 * s}Q${bx + 100 * s} ${by - 54 * s} ${bx + 98 * s} ${by}Q${bx} ${by + 30 * s} ${bx - 98 * s} ${by}Z`, r ? '#96835e' : '#a8936a', 7); } }
function lsKhoi(g, x, y, t, s = 1) { for (let i = 0; i < 5; i++) { const k = ((t * .22 + i / 5) % 1); g.globalAlpha = .34 * (1 - k); elip(g, x + Math.sin(k * 6 + i) * 34 * s, y - k * 330 * s, (42 + k * 90) * s, (34 + k * 70) * s, '#5a5a60'); } g.globalAlpha = 1; }
function veNenLS(g, nen, t) {
  const troi = g.createLinearGradient(0, 0, 0, BH); troi.addColorStop(0, '#8ec9e8'); troi.addColorStop(.55, '#cfe8d8'); troi.addColorStop(1, '#e8e0bc'); g.fillStyle = troi; g.fillRect(0, 0, BW, BH);
  elip(g, 2050, 190, 105, 105, '#ffd93b', 8); g.globalAlpha = .85; [[420, 190, 1], [1150, 130, .8], [1750, 300, .65]].forEach(([x, y, s]) => { elip(g, x, y, 170 * s, 52 * s, '#ffffff'); elip(g, x - 90 * s, y + 18 * s, 110 * s, 40 * s, '#ffffff'); elip(g, x + 100 * s, y + 16 * s, 120 * s, 42 * s, '#ffffff'); }); g.globalAlpha = 1;
  lsNui(g, 760, '#7fae7d', 430, 2); lsNui(g, 900, '#5d8f5c', 340, 7);
  const dat = g.createLinearGradient(0, 820, 0, BH); dat.addColorStop(0, '#7a9a52'); dat.addColorStop(1, '#5c7a3e'); g.fillStyle = dat; g.fillRect(0, 880, BW, BH - 880);
  if (nen === 'ls_doi_phao') { duong(g, 'M-60 1351L-60 1180Q900 760 1700 620L2480 540L2480 1351Z', '#6d8a4a', 0); duong(g, 'M120 1351Q760 900 1560 700L1760 760Q1020 980 560 1351Z', '#a08b62', 0); for (let i = 0; i < 9; i++) lsCay(g, 180 + i * 270, 1010 - i * 34, .8); lsKhoi(g, 2150, 700, t, 1.1); }
  else if (nen === 'ls_ham_hao') { for (let i = 0; i < 8; i++) lsCay(g, 150 + i * 320, 940, .9); lsKhoi(g, 500, 860, t); lsKhoi(g, 1950, 820, t + 2, 1.2); duong(g, 'M-60 1351L-60 1120Q1200 1020 2480 1120L2480 1351Z', '#7d6a48', 0); for (let i = 0; i < 7; i++) { const x = 220 + i * 340; duong(g, `M${x} 1120L${x + 60} 960L${x + 96} 1120Z`, '#5a4028', 6); } }
  else if (nen === 'ls_dinh_doi') { duong(g, 'M-60 1351L-60 1240Q700 640 1420 560Q2050 640 2480 1180L2480 1351Z', '#67854a', 0); duong(g, 'M420 1351Q900 820 1420 700L1560 760Q1120 940 820 1351Z', '#a08b62', 0); g.save(); g.translate(1450, 460); g.scale(1.55, 1.55); DO['cờ đỏ'](g, '', t); g.restore(); lsBaoCat(g, 1250, .9); lsKhoi(g, 350, 900, t); }
  else if (nen === 'ls_nui_rung') { for (let i = 0; i < 11; i++) lsCay(g, 90 + i * 230, 1010 + (i % 3) * 60, 1 + (i % 3) * .22); duong(g, 'M760 1351Q1050 1080 900 940Q1180 900 1500 820L1640 880Q1300 990 1180 1080Q1400 1200 1500 1351Z', '#a08b62', 0); }
  else if (nen === 'ls_chien_truong') { [[380, 1150], [1050, 1240], [1750, 1160], [700, 1300]].forEach(([x, y]) => { elip(g, x, y, 190, 44, '#5c4a33', 6); elip(g, x, y - 8, 130, 30, '#4a3a26'); }); g.save(); g.translate(1880, 980); g.scale(1.25, 1.25); DO['xe tăng'](g, '', t); g.restore(); const px = ((t * 260) % 3200) - 400; g.save(); g.translate(px, 300 + Math.sin(t * 2) * 24); g.scale(.85, .85); DO['máy bay'](g, '', t); g.restore(); lsKhoi(g, 420, 1080, t, 1.2); lsKhoi(g, 1500, 1020, t + 1.4); }
  else { [[360, 980], [1180, 920], [1980, 990]].forEach(([x, y], i) => { duong(g, `M${x - 230} ${y}L${x - 230} ${y - 190}L${x + 230} ${y - 190}L${x + 230} ${y}Z`, '#e8dcc0', 8); duong(g, `M${x - 290} ${y - 180}L${x} ${y - 350}L${x + 290} ${y - 180}Z`, '#8a5a3a', 8); duong(g, `M${x - 62} ${y}L${x - 62} ${y - 140}L${x + 62} ${y - 140}L${x + 62} ${y}Z`, '#5a4028', 6); }); for (let i = 0; i < 7; i++) lsCay(g, 120 + i * 360, 1080, .85); g.save(); g.translate(1180, 560); g.scale(.9, .9); DO['cờ đỏ'](g, '', t); g.restore(); }
}

let DUONG = n => n.startsWith('cu/') ? `../ke_chuyen/nen/${n.slice(3)}.jpg` : `nen/${n}.jpg`;
function bia(ng) { const s = TL.cu.find(s => s.k === 'tat') || TL.cu.find(s => s.k === 'mat') || TL.cu.find(s => s.k === 'noi' && s.P[s.ai].e === 'soc' && s.t0 > 3) || TL.cu.find(s => s.P) || TL.cu[0], pd = TL.phude, ten = KB.ten; TL.phude = []; KB.ten = ' '; ve(s.t0 + Math.min(.62, (s.t1 - s.t0) * .5), ng); TL.phude = pd; KB.ten = ten; if (KB.kieu === 'ke' && !ng) return; const q = G.createLinearGradient(0, H * .55, 0, H); q.addColorStop(0, 'rgba(10,8,20,0)'); q.addColorStop(1, 'rgba(10,8,20,.9)'); G.fillStyle = q; G.fillRect(0, 0, W, H); const co_ = ng ? 130 : 124; G.font = CHU(co_); const tu = ten.toUpperCase().split(' '), D = []; for (const w of tu) { const d = D[D.length - 1]; if (d && G.measureText([...d, w].join(' ')).width < W * .88) d.push(w); else D.push([w]); } D.forEach((d, i) => vien(G, d.join(' '), W / 2, H * (ng ? .9 : .84) - (D.length - 1 - i) * co_ * 1.15, co_, i % 2 ? '#fff' : '#ffd93b', 30)); }
async function nap(kb) { await document.fonts.load('900 40px T', 'Ắ'); for (const n of new Set(kb.canh.map(c => c.nen))) { if (ANH[n]) continue; if (LS_NEN(n) || CANH_THEM[n]) { const cv = document.createElement('canvas'); cv.width = BW; cv.height = BH; if (CANH_THEM[n]) veCanhThem(cv.getContext('2d'), n, 1); else veNenLS(cv.getContext('2d'), n, 1); ANH[n] = cv; continue; } const i = new Image(); i.src = DUONG(n); await i.decode(); ANH[n] = i; } }

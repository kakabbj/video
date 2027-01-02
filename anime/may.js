// MÁY ĐỌC KỊCH BẢN + ĐẠO DIỄN: chữ -> cảnh, nhân vật, cử chỉ, góc máy, phụ đề.
// docKB(chữ, {kieu, giongKe}) -> kb;  dungKB(kb, độ dài từng câu) -> TL;  veKB(giây) vẽ khung hình lên canvas C.
const bo=s=>s.normalize('NFC').toLowerCase().trim(),coTu=(()=>{const C=new Map();return(s,w)=>{let r=C.get(w);if(!r){r=new RegExp('(^|[^\\p{L}])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^\\p{L}])','u');if(C.size>4000)C.clear();C.set(w,r)}return r.test(s)}})();
const NOI_={ // tên gọi trong kịch bản
 san_nha_que:['sân nhà quê','sân nhà ở quê','sân nhà','sân gạch','sân đất','nhà quê','ngoài sân','quê nhà','ở quê','về quê','vào sân','ra sân','giữa sân','sân'],nha_que_trong:['trong nhà','phòng khách quê','phòng khách nhà quê','nhà quê, trong nhà','mâm cơm','bữa cơm','trong nhà quê','nhà mẹ'],hien_nha_que:['hiên nhà quê','hiên nhà','ngoài hiên','trước hiên','mái hiên','thềm nhà','bậc thềm','trước cửa nhà','hiên'],san_que_mua:['sân nhà quê mưa','sân mưa','sân nhà mưa','ngoài sân mưa'],nha_que_mat_dien:['trong nhà mất điện','nhà mất điện','mất điện','đêm mất điện'],bep_que:['bếp nhà quê','bếp quê nhà','gian bếp nhà quê','bếp quê','bếp lửa nhà quê','gian bếp củi','gian bếp','bếp củi','bếp lửa'],van_phong:['văn phòng','phòng tư vấn','trung tâm tư vấn','trung tâm du học','công ty','phòng họp','phòng phỏng vấn','phòng làm việc'],san_bay:['sân bay','nhà ga sân bay'],may_bay:['máy bay','trên máy bay'],pho_dem:['phố đêm','phố đài loan','chợ đêm','đường phố','phố','ngoài đường','đài bắc'],cua_hang:['cửa hàng tiện lợi','cửa hàng','siêu thị','quán trà sữa'],ga_tau:['ga tàu','sân ga','ga tàu điện','tàu điện','chuyến tàu','bến xe'],phong_doc_sach:['phòng đọc sách','góc đọc sách','phòng sách','thư viện','phòng đọc'],lop_hoc:['lớp học','phòng học','giảng đường'],cong_truong_mua:['cổng trường chiều mưa','cổng trường mưa','cổng trường tan học mưa','sân trường mưa'],cong_truong:['cổng trường','trường đại học','sân trường','trường học','khuôn viên trường'],xuong_ve:['xưởng vẽ anime','xưởng vẽ','xưởng anime','phòng vẽ','studio vẽ','xưởng tranh','phòng tranh'],xuong:['xưởng','nhà máy','kho hàng','xưởng làm việc','xưởng đài loan'],
 phong_giat:['phòng giặt','máy giặt','tiệm giặt','chỗ giặt đồ','nhà giặt'],nha_ba_chu:['nhà bà chủ','nhà bà chủ nhà','nhà chủ nhà','phòng khách','nhà cô chủ'],
 canh_dong:['cánh đồng','ruộng lúa','đồng lúa','ngoài đồng','đường làng'],phong_tro:['phòng trọ','ký túc xá','nhà trọ','phòng trọ đài loan'],nha_tam_que:['nhà tắm quê','nhà tắm','phòng tắm quê','phòng tắm','trong nhà tắm','chỗ tắm','nhà vệ sinh','phòng vệ sinh','buồng tắm'],phong_ngu_que:['phòng ngủ quê','phòng ngủ nhà quê','phòng ngủ','buồng ngủ','trước giờ ngủ','phòng ngủ của bà','phòng ngủ của mẹ'],quan_mi:['quán mì','quán ăn','bếp quán','nhà hàng','quán mì bò','quán cơm','quán cà phê','quán'],
 lang_da:['làng cổ','đầu làng','cổng làng','làng quê','trong làng','ngôi làng'],ngo_lang:['trước cổng sắt','trước cổng nhà','ngoài cổng nhà','cổng sắt','cổng nhà','trước cổng','ngõ làng','ngõ nhỏ','trong ngõ','đầu ngõ','ngoài ngõ','ngõ'],truong_lang:['trường làng','trường quê','sân trường làng'],bo_de:['bờ đê','trên đê','đê làng'],gieng_nuoc:['giếng nước','bên giếng','giếng làng'],ruong_lua:['ruộng lúa','bờ ruộng','ngoài ruộng'],goc_da:['gốc đa','cây đa','dưới gốc đa'],cau_ao:['cầu ao','bờ ao làng'],nha_tranh:['nhà tranh','túp lều','căn nhà tranh','sân nhà tranh','lều tranh'],trong_nha_tranh:['trong nhà tranh','bếp lửa','trong lều','trong túp lều','bếp xưa'],rung_than:['rừng thần','rừng','khu rừng','rừng sâu','trong rừng'],ao_ca_day:['ao cá đầy nước','ao cá','bờ ao cá','ao nuôi cá','đáy ao','ao nhà'],ao_ca_can:['ao cá phơi đáy','ao phơi đáy','đáy ao nứt nẻ','ao cạn','ao khô','phơi ao'],ao_ca_mua:['ao cá đêm mưa','ao đêm mưa','ao mưa'],ao_ca_trong:['ao cá nước trong','ao nước trong','ao cá khỏe'],ao_sen:['ao sen','đầm sen','bờ ao','ao'],ben_song:['bến sông','bờ sông','dòng sông','sông'],cho_que:['chợ quê','phiên chợ','chợ'],cung_vua:['cung vua','ngai vàng','trong cung','đại điện','hoàng cung'],san_rong:['sân rồng','trước cung điện','cung điện','sân đình','kinh thành','lễ hội'],hang_kho_bau:['hang kho báu','hang đá','hang động','hang','kho báu'],thuy_cung:['thủy cung','long cung','dưới biển','dưới nước','đáy biển'],san_dau_nui:['sân đấu trên núi','đấu trường trên núi','sân đấu kiếm','sân đấu','đấu trường','đỉnh núi đấu'],vuon_sach:['vườn nhà','vườn rau','vườn hoa','khu vườn','ngoài vườn','ra vườn','vườn'],nui_tien:['núi tiên','trên núi','cõi tiên','thiên đình','trên mây','đỉnh núi','tiên giới']};
const NOI_GAN={'bệnh viện':'van_phong','phòng bệnh':'van_phong','ngân hàng':'van_phong','khách sạn':'van_phong','biệt thự':'nha_ba_chu','công trường':'xuong','xóm trọ':'phong_tro','sân thượng':'pho_dem','công viên':'cong_truong','hầm xe':'xuong','xe khách':'may_bay','taxi':'pho_dem','ô tô':'pho_dem','biển':'ben_song','suối':'ben_song','đền':'lang_da','chùa':'lang_da','miếu':'lang_da'};
const AMB={ngo_lang:'que',truong_lang:'que',bo_de:'que',gieng_nuoc:'que',ruong_lua:'que',goc_da:'que',cau_ao:'que',san_nha_que:'que',hien_nha_que:'dem',san_que_mua:'mua',nha_que_mat_dien:'dem',bep_que:'bep',canh_dong:'que',lang_da:'que',nha_tranh:'que',ao_ca_day:'que',ao_ca_can:'que',ao_ca_mua:'mua',ao_ca_trong:'que',ao_sen:'que',ben_song:'que',rung_than:'dem',nui_tien:'que',san_bay:'san_bay',may_bay:'may_bay',pho_dem:'pho',cho_que:'pho',ga_tau:'pho',cong_truong:'que',xuong:'xuong',quan_mi:'bep',phong_tro:'mua',nha_tam_que:'nuoc',phong_ngu_que:'dem',phong_giat:'xuong',trong_nha_tranh:'dem',san_dau_nui:'que',phong_doc_sach:'phong',vuon_sach:'que',xuong_ve:'phong',cong_truong_mua:'mua'};
function timNoi(s){s=bo(s);if(KHO[s])return{id:s,khop:s};let b=null,d=0,bn='';for(const[id,L]of Object.entries(NOI_))for(const n of[bo(KHO[id].ten),...L])if(n.length>d&&coTu(s,n)){d=n.length;b=id;bn=n;}if(b)return{id:b,khop:bn};for(const[n,id]of Object.entries(NOI_GAN))if(coTu(s,n))return{id,gan:n,khop:n};return null;}
function timNoiSom(s){s=bo(s);let b=null,bi=1e9,d=0;for(const[id,L]of Object.entries(NOI_))for(const n of[bo(KHO[id].ten),...L]){const m=s.match(new RegExp('(^|[^\\p{L}])'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^\\p{L}])','u'));if(m){const i=m.index+m[1].length;if(i<bi||i===bi&&n.length>d){bi=i;d=n.length;b=id;}}}return b?{id:b}:null;}
const timBuoi=(s,id)=>{s=bo(s);const w=/chập tối|nhá nhem|xế chiều|chiều tà|hoàng hôn|chiều/.test(s)?'chieu':/đêm|tối|khuya/.test(s)?'dem':/sáng|trưa|ban ngày|bình minh/.test(s)?'sang':null,B=KHO[id].buoi;return w&&B.includes(w)?w:B[0];};
// đoán nét mặt, cử chỉ từ lời khi kịch bản không ghi
const DOAN_E=[['khoc',/khóc|nước mắt|nức nở|òa lên/],['ngac',/giật mình|bất ngờ|hóa ra|không ngờ|bỗng|đột nhiên|sững|hoảng|sốc|\?!|cái gì/],['gian',/tức giận|nổi giận|quát|mắng|đuổi|độc ác|cút/],['buon',/buồn|nhớ nhà|nhớ mẹ|một mình|cô đơn|lo lắng|mệt|tủi|đói|rét|thở dài|xin lỗi|trượt|nợ|hối hận|nghèo/],['cuoi',/cười|vui|mừng|hạnh phúc|cảm ơn|thành công|đậu rồi|đỗ|tuyệt|thích quá/]];
const DOAN_C=[['gọi điện',/gọi điện|gọi về|điện thoại reo|nghe máy|a ?lô|alo|mẹ gọi/],['xem điện thoại',/nhắn tin|tin nhắn|điện thoại|mở máy|zalo|facebook/],['lắc đầu',/tôi lắc đầu/],['ăn',/bát mì|ăn mì|ăn cơm|bữa tối|gói mì|bát cơm|húp/],['cầm hộ chiếu',/hộ chiếu|visa|vé máy bay|tấm vé|cầm vé/],['quỳ',/quỳ/],['chắp tay',/van xin|cầu xin|khấn|lạy/],['cúi chào',/cúi đầu|xin lỗi|cảm ơn|dạ thưa|xin chào|chào /],['ôm',/ôm chầm|ôm lấy|ôm mẹ|ôm con/],['nhảy mừng',/reo lên|nhảy lên|sung sướng/],['lau mồ hôi',/mồ hôi|mệt lả|kiệt sức/],['làm việc',/làm thêm|rửa bát|dọn dẹp|lau bàn|đi làm|cấy lúa|quét nhà|nấu cơm|tan ca|ca làm/],['suy nghĩ',/nghĩ|tính toán|tự hỏi|phân vân|học bài|đếm lại/],['chạy',/chạy/],['đi',/bước đi|lên đường|đi bộ|đi mãi|bước xuống|bước ra|cuốc bộ/],['chỉ tay',/chỉ tay|chỉ vào|kia kìa/],['vẫy tay',/vẫy|tạm biệt/],['lau nước mắt',/khóc|nước mắt/],['ngồi',/ngồi/],['lắc đầu',/không được|lắc đầu|không phải/],['gật đầu',/gật đầu|đồng ý|vâng/]];
// LUẬT THỜI GIAN (Tom 31/12): thoại/lời kể nhắc việc TƯƠNG LAI (ngày mai/sẽ/lát nữa/hứa/định/muốn/nếu...)
// hay QUÁ KHỨ (hôm qua/ngày xưa/đã/từng/lúc nãy...xong), phủ định (không/chưa/đừng) thì KHÔNG diễn
// hành động/hiệu ứng ngay ở cảnh hiện tại, chỉ cử chỉ nói/kể nhẹ. Chỉ mệnh đề đang xảy ra mới diễn.
// Hành động ghi trong ngoặc [Tên: ...]/(...) không qua bộ lọc này nên vẫn diễn thật.
const KHONG_DIEN_NGAY=/(^|[^\p{L}])(ngày mai|sáng mai|chiều mai|tối mai|mai này|mai sau|ngày kia|ngày mốt|tuần sau|tháng sau|năm sau|tối nay|đêm nay|chiều nay|lát nữa|tí nữa|chốc nữa|sẽ|sắp(?! xếp)|dự định|định là|hứa|muốn|mong|ước|nếu|giá mà|hôm qua|hôm kia|hôm trước|ngày xưa|ngày ấy|hồi đó|hồi ấy|hồi xưa|khi xưa|lúc nãy|vừa rồi|vừa mới|đã từng|từng|đã|tuần trước|tháng trước|năm ngoái|năm xưa|trước đây|dạo trước|xong|không|chẳng|chưa|đừng|khỏi)([^\p{L}]|$)|(?<!hoa )(^|[^\p{L}])mai([^\p{L}]|$)|nhớ[^\p{L}].*\bnhé\b/u;
const loiHienTai=s=>bo(s||'').split(/[,;.!?…]+/).filter(c=>c.trim()&&!KHONG_DIEN_NGAY.test(c)).join(', ');
const doanE=s=>{s=bo(s);const m=DOAN_E.find(([,r])=>r.test(s));return m&&m[0];},doanC=s=>{s=loiHienTai(s);const m=DOAN_C.find(([,r])=>r.test(s));return m&&m[0];};
/* Preset VieNeu that (25 giong, do 30/12/2026, metadata gender/region + cao do): KHONG co preset be trai/be gai. Be trai dung giong NAM Bac tre/cao nhat Adam bua 158Hz, Quoc Tuan 146Hz (Hai Dang 167Hz de danh nguoi ke); be gai Truc Ly 242Hz nu Bac; thieu nu Doan Trang 232Hz; me Mai Anh 196Hz; ba Ngoc Linh 185Hz (nu Bac tram nhat); chu Thien Minh 113Hz. Cam dung giong nu cho vai nam va nguoc lai. */
/* Bo giong theo vai (mau Tom gui 30/12/2026, hoc phong cach/thong so): ong gia Thanh Binh, nam thanh nien Hai Dang, nu thanh nien Quynh Anh (+hien dien), bac si Quoc Tuan; chu hang xom Thien Minh, thieu nu Doan Trang, me Mai Anh, ba Ngoc Linh rieng, khong trung. Nhip/nghi/EQ rieng tung giong o ke_chuyen/dung_phim.py GIONG_VAI. */
const G_POOL={nam:{be:['Adam bựa','Khánh clone','Quốc Tuấn','Minh Đức'],thieu:['Adam bựa','Quốc Tuấn','Minh Đức'],thanh:['Hải Đăng','Nam thanh niên clone','Tuấn clone','Minh Đức','Xuân Vĩnh','vieneu:hung-cuong','vieneu:hai-phong'],trung:['Quốc Tuấn','Bác sĩ clone','Bác sĩ clone 2','Thiện Minh','Xuân Vĩnh','Phạm Tuyên','vieneu:chi-hung','vieneu:cuong-minh'],gia:['Thanh Bình','Ông clone','Phạm Tuyên','Thiền Tâm Đức','Xuân Vĩnh','vieneu:ha-quan','vieneu:ky-sang']},nu:{be:['Trúc Ly','Mít clone','Quỳnh Anh','Đoan Trang'],thieu:['Đoan Trang','Cô em clone','Quỳnh Anh'],thanh:['Quỳnh Anh','Hương clone','Cô em clone','Trúc Ly','Ngọc Huyền','vieneu:ha-loan','vieneu:huong-tien'],trung:['Mai Anh','Thoa clone','Hương clone','Ngọc Linh','Đoan Trang','vieneu:bich-ngoc','vieneu:ha-ky-yen'],gia:['Ngọc Linh','Bà Ú clone','Mai Anh','Đoan Trang','vieneu:ha-ky','vieneu:huong-anh']}};
const G_NAM=G_POOL.nam.thanh,G_NU=G_POOL.nu.thanh,G_KE=['Ngọc Huyền'];
const caoTheoTuoi=(tuoi,nu)=>tuoi==null?null:tuoi<=4?.55:tuoi<=7?.62:tuoi<=10?.69:tuoi<=12?.76:tuoi<=14?.83:tuoi<=17?.90:tuoi<=59?(nu?.96:1.0):tuoi<=69?(nu?.91:.95):(nu?.87:.91);
const caoNhom=(nhom,nu)=>({be:.69,thieu:.84,thanh:nu?.96:1.0,trung:nu?.95:1.0,gia:nu?.88:.93}[nhom]||1);
const tuoiVai=(t,id)=>{const s=bo(t);if(/^(be_|nhan_vat_anime)/.test(id)||/(^|\s)(bé|nhóc)(\s|$)/.test(s))return'be';if(/^(ba|ba_tu|ong|ong_noi|but)$/.test(id)||/(cụ|ông lão|bà lão|lão)/.test(s))return'gia';if(/^(me|bo|bo_teo|ba_chu|di_ghe|me_ngheo|chu_quan|chu_hang_xom|co_hang_xom|thay_giao|vua|hoang_hau|phu_ong|bac_si)$/.test(id)||/(^|\s)(bà|mẹ|bố|bác|chú|dì|quan|vua)(\s|$)/.test(s))return'trung';if(/^(cong_chua|hoang_tu|chi_gai_que|ban_lua|hoc_sinh_nu|hoc_sinh_nam)$/.test(id)||/(thiếu niên|học sinh|sinh viên)/.test(s))return'thieu';return'thanh';};
const LENH=/^\s*(TÊN|KIỂU|KHUNG|NHẠC|VAI|NGƯỜI KỂ|CẢNH|KỂ|TIẾNG|ĐẠO CỤ|VÀO|RA|CHỮ|XOÁY|KẾT|BẢNG|NGUỒN|DẤU|NGHĨ|BÀI ĐĂNG)\s*(\([^)]*\))?\s*:/i;

// Kịch bản tự do người dùng tự dán (TẬP/Thể loại/Bối cảnh/Nhân vật: tên - tuổi,
// mô tả cảnh/hành động viết thường, thoại "Tên: ...") -> định dạng máy hiểu:
// dòng mô tả KHÔNG thành nhân vật nói/lời dẫn, cảnh đổi theo bối cảnh trong mô
// tả, hành động trong mô tả thành [Tên: hành động] diễn thật, nhân vật đúng
// nam/nữ/tuổi từ khai báo. Kịch bản đã đúng định dạng app đi qua nguyên vẹn.
const META_TD=/^(tập\s*\d+|tiêu đề|tên phim|thể loại|thời lượng( dự kiến)?|tóm tắt|nội dung( chính)?|thông điệp|bối cảnh|đạo cụ( chính)?|nhân vật( chính)?|dàn nhân vật|giới thiệu|mở đầu|kết thúc|ghi chú|phong cách|định dạng)\s*[:\-–]/i;
function loaiTuMoTa(ten,mo){
 const s=bo(ten+' '+(mo||'')),tuoi=(s.match(/(\d{1,3})\s*tuổi/)||[])[1]*1||null;
 const nu=/bé gái|con gái|cô bé|chị gái|thiếu nữ|phụ nữ|nữ/.test(s)||/^(mẹ|bà|chị|cô|dì|thím|vợ|má)(?=\s|$)/.test(bo(ten));
 const que=/quê|làng|ngõ|xóm|hàng xóm|sân nhà|bếp lửa|đèn dầu/.test(s);
 if(/^(thú nuôi|con vật|thú cưng)$/.test(bo(ten))){if(coTu(s,'mèo'))return'meo_muop';if(coTu(s,'heo')||coTu(s,'lợn'))return'heo_con';if(coTu(s,'gà'))return'ga_mai';if(coTu(s,'chim'))return'chim_se';return'cho_vang';}
 const tenB=bo(ten),moB=bo(mo||'');
 const laThuKhai=/^(thú nuôi|con vật|thú cưng)$/.test(tenB)||/^(con\s+)?(mực|vện|đốm|mướp|mun|phèn|vàng|lu|ki|chó|mèo|heo|lợn|gà|chim|cún)(\s|$)/.test(tenB)&&!(tuoi&&!/^con\s/.test(tenB))||/^(là\s+)?(chó|mèo|heo|lợn|gà|chim|cún|con chó|con mèo|con heo|con lợn|con gà|con chim)(\s|,|$)/.test(moB);
 if(laThuKhai&&/heo con|lợn con|con đốm(?! chó)|^đốm$|con ủn|ủn ỉn/.test(s))return'heo_con';if(laThuKhai&&/con vện|^vện$|con mực|^mực$|chó mực|chó nhà|con chó|con vàng|con phèn|^phèn$|con lu$|chó đốm/.test(s))return'cho_vang';if(laThuKhai&&/chó con|cún|con ki/.test(s))return'cho_con';if(laThuKhai&&/mèo|con mướp|^mướp$|con mun|^mun$/.test(s))return'meo_con';if(laThuKhai&&/con gà|gà mái/.test(s))return'ga_mai';if(laThuKhai&&/chim sẻ|con chim/.test(s))return'chim_se';
 if(laThuKhai&&/con trâu|trâu nhà|trâu cày|con nghé/.test(s))return'con_trau';if(laThuKhai&&/con bò|bò nhà|bò sữa|con bê/.test(s))return'con_bo';if(laThuKhai&&/con vịt|vịt nhà|vịt con|con ngan|ngan nhà/.test(s))return'con_vit';if(laThuKhai&&/con thỏ|thỏ nhà|thỏ con/.test(s))return'con_tho';if(laThuKhai&&/con dê|dê nhà|dê con/.test(s))return'con_de';if(laThuKhai&&/con ngựa|ngựa nhà/.test(s))return'con_ngua';if(laThuKhai&&/con cá|cá chép|cá rô/.test(s))return'con_ca';if(laThuKhai&&/con bướm|con ong|ong mật/.test(s))return'con_buom';
 if(/^(bà|bà nội|bà ngoại|cụ bà)(?=\s|$)/.test(bo(ten))||tuoi>=60&&nu)return /lưng còng|tóc bạc/.test(s)?'ba_tu':'ba';
 if(/^(ông|ông nội|ông ngoại|cụ ông)(?=\s|$)/.test(bo(ten))||tuoi>=60)return /râu bạc/.test(s)?'ong_noi':'ong';
 if(/^(mẹ|má)(?=\s|$)/.test(bo(ten)))return'me';
 if(/^(bố|ba|cha)(?=\s|$)/.test(bo(ten)))return que||/(^|\s)(tèo|tí|sún)(\s|$)/.test(bo(ten))?'bo_teo':'bo';
 if(/bác sĩ|thần y/.test(s))return'bac_si';
 if(/^(sún|tí|tý|tèo|tũn|bống|mít|khánh)(?=$|\s)/.test(bo(ten))&&!/bố|mẹ|bà|ông/.test(bo(ten)))return bo(ten).startsWith('sún')?'be_sun':/bống|mít/.test(bo(ten))?'be_gai':'be_trai_que';
 if(/cô gái|nữ thanh niên|thanh niên nữ/.test(s))return'nu';
 if(/chàng trai|nam thanh niên|thanh niên nam/.test(s))return'nam';
 if(/cô giáo/.test(s))return que?'co_giao_tre':'co_giao';
 if(/thầy giáo/.test(s))return'thay_giao';
 if((tuoi&&tuoi<=11)||(!tuoi&&/^(cu|bé|nhóc|thằng)(?=\s|$)/.test(bo(ten)))||/bé trai|bé gái|cậu bé|cô bé|thằng bé|con bé/.test(s))
   return nu?'be_gai':/gầy|răng sún|áo vàng/.test(s)?'be_sun':(que||/^(cu|thằng|bé|nhóc)(\s|$)/.test(bo(ten)))?'be_trai_que':'be_trai';
 if(tuoi&&tuoi<=17||/^(chị|anh)(?=\s|$)/.test(bo(ten))||/thiếu niên|học sinh/.test(s))
   return nu?(que?'chi_gai_que':'ban_nu'):'ban_nam';
 if(/^(chú|bác)(?=\s|$)/.test(bo(ten)))return'chu_hang_xom';
 if(/^(cô|dì|thím)(?=\s|$)/.test(bo(ten)))return'co_hang_xom';
 return timVai(ten)||timVai(mo||'')||(nu?'nu':'ban_nam');}
function chuanTuDo(s){
 const D=s.split(/\r?\n/);
 const laThoai=l=>{l=l.trim().replace(/^(?:[-•*]\s+)/,'');if(/^\[/.test(l))return null;const m=l.match(/^([^:("]{1,30}?)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/);
   return m&&!META_TD.test(l)&&!LENH.test(l)&&!/^(cảnh|phân cảnh|âm thanh|tiếng động|sfx|nhạc nền|hiệu ứng)\b/i.test(l)&&tachTenNoi(m[1]).every(x=>x.split(/\s+/).length<=4)?m:null;};
 const coThoai=D.some(l=>laThoai(l)||/^\s*[-–]\s*\S/.test(l)&&/["“]/.test(l));
 // khai báo nhân vật + người nói
 const khai={},khaiTuoi={},speakers=[],dongKhai=new Set();
 let trongNV=false;
 // Dong khai vai: "Ten (tuoi): mo ta" / "Ten: mo ta" / mot dong khai nhieu vai
 // "Hai dien vien bon chan: Con Muc (cho nha Teo - ...) va Con Ven (cho nha bac Tu - ...)"
 // -> chi khai vai/tuoi/thu, mo ta khong bao gio thanh thoai.
 const tachKhaiNV=l=>{
  const cap=[...l.matchAll(/(?:^|[:;,]\s*|\s+và\s+)(\p{Lu}[\p{L}]+(?:\s+(?:\p{Lu}[\p{L}]+|nội|ngoại)){0,2})\s*\(([^)]*)\)/gu)]
   .map(m=>({ten:m[1].trim(),mo:m[2].trim(),ngoac:m[2].trim()})).filter(x=>x.ten.split(/\s+/).length<=4&&!/^(cảnh|phân cảnh|ngoại|nội)$/i.test(x.ten));
  if(cap.length>=2)return cap;
  const m=l.match(/^([A-ZÀ-Ỹ][^:(\-–—]{0,28}?)\s*(?:\(([^)]*)\))?\s*(?:[:\-–—]\s*(.*))?$/);
  return m&&(m[2]||m[3])&&!/^(cảnh|phân cảnh|ngoại|nội|int|ext)\b/i.test(m[1])?[{ten:m[1].trim(),mo:((m[2]||'')+' '+(m[3]||'')).trim(),ngoac:(m[2]||'').trim()}]:null;};
 const ghiKhai=(ten,mo)=>{for(const t of tachTenNoi(ten)){if(t.split(/\s+/).length>4)continue;if(!khai[t])khai[t]=loaiTuMoTa(t,mo);const tg=(mo||'').match(/(\d{1,3})\s*tuổi/);if(tg)khaiTuoi[t]=+tg[1];}};
 const daoCuKhai=[];
 for(let di=0;di<D.length;di++){const raw=D[di],l=raw.trim().replace(/^(?:[-•*]\s+)/,'');if(!l)continue;
  if(/^(tuyến nhân vật|nhân vật|dàn nhân vật|danh sách nhân vật|nhân vật chính)\s*:?\s*$/i.test(l)){trongNV=true;continue;}
  let mNV;if(mNV=l.match(/^(?:nhân vật|dàn nhân vật|nhân vật chính)\s*:\s*(.+)$/i)){for(const phan of mNV[1].split(/[,;]/)){const ten=phan.trim().replace(/\s*\d+\s*tuổi.*$/,'').replace(/\s*[-–—].*$/,'').trim();for(const t of tachTenNoi(ten))if(t&&t.split(/\s+/).length<=4&&!khai[t])khai[t]=loaiTuMoTa(t,phan);}continue;}
  let mDC;if(mDC=l.match(/^đạo cụ(?: chính)?\s*:\s*(.+)$/i)){for(const phan of mDC[1].split(/[,;]/)){const t=phan.trim().replace(/\([^)]*\)/g,'').trim();if(t)daoCuKhai.push(t);}continue;}
  if(META_TD.test(l))continue; // Thể loại/Bối cảnh/Đạo cụ chính... không bao giờ là nhân vật
  const dsKhai=tachKhaiNV(l);
  const laKhai=dsKhai&&(trongNV?dsKhai.some(x=>!khai[x.ten]):dsKhai.length===1&&/\d+\s*tuổi/.test(dsKhai[0].ngoac||''));
  if(laKhai){dongKhai.add(di);dsKhai.forEach(x=>ghiKhai(x.ten,x.mo));continue;}
  if(/^(cảnh|phân cảnh)\b/i.test(l)||laThoai(l))trongNV=false;
  const m=laThoai(l);if(m)for(const t of tachTenNoi(m[1]))if(!speakers.includes(t))speakers.push(t);}
 for(const ten of speakers)if(!khai[ten]&&!/^(kể|người kể)$/i.test(ten))khai[ten]=loaiTuMoTa(ten,'');
 for(const raw of D){const mm=raw.match(/^\s*(?:[-•*]\s*)?([^:(\-–—,]{1,30}?)\s*(?:\(|[-–—:,])[^\n]*?(\d{1,3})\s*tuổi/i);if(mm&&khai[mm[1].trim()])khaiTuoi[mm[1].trim()]=+mm[2];}
 const tenDs=Object.keys(khai);
 const KIN_TD=[['mẹ','me'],['má','me'],['bố','bo'],['cha','bo'],['bà','ba'],['ông','ong'],['chị','chi_gai_que'],['anh','ban_nam'],['chú','chu_hang_xom'],['cô','co_hang_xom'],['dì','co_hang_xom'],['bác','chu_hang_xom'],['con','be_trai'],['cháu','be_trai']];
 const nguoiTrong=(txt,tru)=>{const x=bo(txt),R=[],span=[];
  const tim=w=>{const kq=[],re=new RegExp('(^|[^\\p{L}])('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=$|[^\\p{L}])','gu');let m;while(m=re.exec(x))kq.push(m.index+m[1].length);return kq;};
  const trongSpan=i=>span.some(([a,b])=>i>=a&&i<b);
  for(const ten of tenDs)for(const i of tim(bo(ten))){span.push([i,i+bo(ten).length]);if(ten!==tru&&!R.some(y=>y[1]===ten))R.push([i,ten]);}
  for(const ten of tenDs){const cuoi=bo(ten).split(' ').pop(),cung=tenDs.filter(t=>bo(t).split(' ').pop()===cuoi);
   if(ten!==tru&&cuoi.length>1&&(cung.length===1||/^(cu|bé|nhóc|thằng|con) /.test(bo(ten)))&&!R.some(y=>y[1]===ten))
    for(const i of tim(cuoi))if(!trongSpan(i)){R.push([i,ten]);break;}}
  for(const[w,v]of KIN_TD){const t=tenDs.find(t=>t!==tru&&(khai[t]===v||(v==='ba'&&khai[t]==='ba_tu')||(v==='bo'&&khai[t]==='bo_teo')||bo(t)===w||bo(t).startsWith(w+' ')));
   if(t&&!R.some(y=>y[1]===t))for(const i of tim(w))if(!trongSpan(i)){R.push([i,t]);break;}}
  return R.sort((a,b)=>a[0]-b[0]).map(y=>y[1]);};
 const DONG=/chạy|đi |bước|vào |ra |tới|theo|ôm|cầm|bưng|bê|đưa|trao|múc|rót|nấu|nhóm|thổi|nướng|rửa|quét|ngồi|đứng|nằm|ngủ|cúi|vuốt|nắm tay|dắt|đạp xe|thả diều|gánh|nhặt|ăn |uống|bật|mở|đóng|thắp|xếp|gom|phơi|giặt|chẻ|hái|trồng|tưới|đánh|tát|khóc|cười|vẫy|chỉ|kéo|đẩy|leo|trèo|bơi|tắm|học|viết|đọc|chơi|nhảy|quỳ|lạy|chắp tay|lau|dụi|gọi điện|xem điện thoại|nhắn tin|chống nạnh|dội|kỳ lưng|quấn|chui|ngửi|hít|đeo|ngoái|vẫy tay|run|ôm vai|khoác vai|hơ tay|pha nước|múc nước|run cầm cập|tiến sát|tiến tới|áp sát|phóng|phi\s|lao|tót|tụt|khuất|nấp|trốn|đu\s|bám|khựng|giật|rụt|thụt|ngáp|mở mắt|sủa|kêu|gâu|meo|ngoạm|gặm|liếm|cụp|húc|quay|vẫy đuôi|gật đầu|lắc đầu|nghe|thấy|nhìn|lườm|liếc|ngước|xách|chuồn|lủi|nuốt|gõ|thò|dựng|thè|co giò|vứt|quăng|ném|đặt|giơ|nâng|chống|pha|hơ|khoác|thở|hét|gào|mếu|chép miệng|hắng giọng|vênh|ngẩng|đạp|đá|chồm|vồ|đuổi|rượt|bò|trườn|lăn|cuộn|đổi chỗ|đứng dậy|ngồi xuống|nằm xuống|bước ra|bước vào|chạy ra|chạy vào|chạy tới|đi ra|đi vào|về nhà|về sân/;
 const R=[];let noiHien=null,nguoiCanh=[],chuCu=null,chuCuDs=null,boiCanh=null,daCanh=false;
 const tenNoi=id=>NOI_[id]?NOI_[id][0]:id;
 const moCanh=(id,txt,nguoi,tenLa)=>{if(!tenLa&&id===noiHien&&daCanh)return;noiHien=id;daCanh=true;
   const bu=/chập tối|nhá nhem|xế chiều|chiều tà|hoàng hôn|chiều/.test(bo(txt))?', chiều':/đêm|tối|khuya/.test(bo(txt))?', đêm':/sáng|bình minh/.test(bo(txt))?', sáng':'';
   const ds=nguoi||nguoiCanh;nguoiCanh=[...ds];
   const ten=tenLa||tenNoi(id),bu2=bu&&!/(chiều|đêm|tối|sáng|chập tối|xế chiều)/.test(bo(ten))?bu:'';
   R.push(`CẢNH: ${ten}${bu2}${ds.length?' | '+ds.join('; '):''}`);};
 const MANH_NOI=/^(nhà tắm|phòng tắm|phòng ngủ|sau khi tắm|trước giờ ngủ|sáng hôm sau|tối hôm đó|hôm sau|trong nhà|ngoài sân|sân nhà|bếp nhà|hơi nước|mù mịt|gió mùa|đèn dầu|mâm cơm|ngõ làng|bếp lửa)(\s|$)/;
 const hanhDong=(txt)=>{ // mô tả -> [Tên: hành động] từng mệnh đề, chủ thể đúng người/thú
  for(const cau of txt.split(/(?<=[.!?…])\s+/)){
   for(const md0 of cau.split(/,\s*|;\s*/)){
    for(let md of md0.split(/\s+thì\s+(?=[\p{Lu}])/u)){md=md.trim().replace(/[.!?…]+$/,'');if(md.length<3)continue;
     if(MANH_NOI.test(bo(md))&&!nguoiTrong(md).length)continue; // mảnh tiêu đề cảnh, không phải cử chỉ
     let mTen=md.match(/^(\p{Lu}[\p{L}]+(?: \p{Lu}[\p{L}]+)?)\s+(chạy|đi|bước|ôm|ngồi|đứng|nằm|ngửi|vẫy|nhảy|cười|khóc|ăn|uống|cầm|bưng|đưa|kéo|đẩy|leo|trèo|bơi|tắm|học|chơi|dắt|đạp|thả|gánh|quét|rửa|nấu|nhặt|hít|run|ngoái|đeo|quấn|chui|múc|dội|kỳ|phóng|lao|sủa|kêu|ngáp)\b/u);
     if(mTen&&!khai[mTen[1]]&&!tenDs.some(t=>bo(t).split(' ').pop()===bo(mTen[1]))&&!/^(Cả|Mọi|Sáng|Tối|Đêm|Chiều|Trời|Gió|Mưa|Nước|Bếp|Sân|Nhà|Phòng|Ngõ|Trong|Ngoài|Sau|Trước|Khi|Lúc|Rồi|Thế|Hôm|Âm|Tiếng|Cánh|Một|Hai|Dưới|Trên|Từ|Vừa|Đúng|Chỉ|Thay|Nó|Hắn|Cậu|Cô|Anh|Chị|Ông|Bà|Em)$/.test(mTen[1])){khai[mTen[1]]=loaiTuMoTa(mTen[1],md);tenDs.push(mTen[1]);}
     const x=bo(md),ng=nguoiTrong(md);
     if(/^(cả nhà|mọi người|cả gia đình)/.test(x)&&DONG.test(x)){chuCuDs=tenDs.filter(t=>!(VAI[khai[t]]||{}).thu);chuCu=chuCuDs[0]||null;
      for(const t of chuCuDs){R.push(`[${t}: ${md}]`);if(!nguoiCanh.includes(t))nguoiCanh=[...nguoiCanh,t];}continue;}
     // chủ thể vô tri (cánh cổng/tiếng nhạc/chiếc dép...) không gán cho người trước đó
     if(/^(cánh|cái|chiếc|tiếng|âm thanh|cửa|cổng|gió|mưa|nắng|ánh nắng|trời|đèn|nụ cười|một chiếc|một cái|bóng|hơi nước|khói|lửa|dưới gốc|trên cành)(\s|$)/.test(x)
       &&!(ng.length&&x.indexOf(bo(ng[0]))>=0&&x.indexOf(bo(ng[0]))<14)){chuCu=null;chuCuDs=null;continue;}
     let chuDs=[];
     const timVaiDs=(f)=>nguoiCanh.find(f)||tenDs.find(f);
     if(/^(hai bố con|hai mẹ con|hai bà cháu|hai ông cháu)(\s|,|$)/.test(x)){
      const lon=/bố/.test(x)?timVaiDs(t=>/^(bo|bo_teo)$/.test(khai[t])||/^bố(\s|$)/.test(bo(t)))
       :/mẹ/.test(x)?timVaiDs(t=>/^(me|me_ngheo)$/.test(khai[t])||/^mẹ(\s|$)/.test(bo(t)))
       :/bà/.test(x)?timVaiDs(t=>/^(ba|ba_tu)$/.test(khai[t])||/^bà(\s|$)/.test(bo(t)))
       :timVaiDs(t=>/^(ong|ong_noi)$/.test(khai[t])||/^ông(\s|$)/.test(bo(t)));
      const be=timVaiDs(t=>/^be_/.test(khai[t]||''));
      chuDs=[lon,be].filter(Boolean);}
     else if(/^(hai đứa|hai anh em|hai chị em|cả hai)(\s|,|$)/.test(x)){
      chuDs=nguoiCanh.filter(t=>!(VAI[khai[t]]||{}).thu).slice(-2);
      if(chuDs.length<2)chuDs=[...new Set([...tenDs.filter(t=>/^be_/.test(khai[t]||'')),...chuDs])].slice(0,2);}
     else if(/^(nó|hắn|cậu ấy|cô ấy|anh ấy|chị ấy|ông ấy|bà ấy|em ấy|cháu ấy)(\s|$)/.test(x)&&chuCu){
      const thuCanh=nguoiCanh.filter(t=>(VAI[khai[t]]||{}).thu).pop();
      chuDs=[thuCanh&&!/^(hắn|cậu ấy|cô ấy|anh ấy|chị ấy|ông ấy|bà ấy)$/.test(x.split(' ')[0]+(x.includes(' ấy')?' ấy':''))&&/ngửi|vẫy đuôi|sủa|gâu|meo|liếm|dụi|ngoạm|gặm|cụp tai|dựng tai|ủn|kêu/.test(x)?thuCanh:chuCu];}
     else if(ng.length>=2&&(x.startsWith(bo(ng[0])+' và ')||x.startsWith(bo(ng[0]).split(' ').pop()+' và ')))chuDs=ng.slice(0,2);
     else{let chu=ng[0]||null;
      const batDong=/^(tay|chân|mắt|miệng|đầu|tai|lưỡi|mặt|một tay|hai tay|lại|liền|vừa|lập tức|ngoan ngoãn|nhẹ nhàng|thong thả|lững thững|chậm rãi|rón rén|tất tả|hoảng hồn|vội|vội vàng|cầm|bưng|bê|đưa|trao|chạy|đi|bước|ôm|ngồi|đứng|nắm|vuốt|bật|mở|đóng|ăn|uống|rửa|quét|nấu|dắt|quấn|chui|ngửi|hít|đeo|ngoái|vẫy|run|múc|dội|kỳ|chống|pha|hơ|khoác|nằm|ngủ|cúi|nhảy|cười|khóc|phóng|phi|lao|tót|tụt|leo|trèo|nấp|trốn|bám|khựng|giật|rụt|thụt|ngáp|sủa|kêu|ngoạm|gặm|liếm|cụp|húc|quay|gật|lắc|nghe|thấy|nhìn|lườm|liếc|ngước|xách|chuồn|lủi|nuốt|gõ|thò|dựng|thè|co giò|vứt|quăng|ném|đặt|giơ|nâng|thở|hét|gào|mếu|vênh|ngẩng|đạp|đá|chồm|vồ|đuổi|rượt|bò|trườn|lăn|cuộn|chỉ tay|chỉ vào|tiến|áp sát|khuất|đu)(\s|$)/.test(x);
      const thanThe=/^(tay|chân|mắt|miệng|đầu|tai|lưỡi|mặt|một tay|hai tay)(\s|$)/.test(x);
      let iChu=chu?x.indexOf(bo(chu)):-1;if(chu&&iChu<0)iChu=x.indexOf(bo(chu).split(' ').pop());
      if(batDong&&(chuCuDs&&chuCuDs.length||chuCu)&&(!chu||iChu>0&&!(thanThe&&iChu<14)))chuDs=chuCuDs&&chuCuDs.length?chuCuDs:[chuCu];
      else if(chu)chuDs=[chu];}
     if(chuDs.length){chuCu=chuDs[0];chuCuDs=chuDs.length>1?chuDs:null;}
     if(chuDs.length&&DONG.test(x))for(const chu of chuDs){R.push(`[${chu}: ${md}]`);if(!nguoiCanh.includes(chu))nguoiCanh=[...nguoiCanh,chu];}
     // thú nhắc trong mô tả kèm hành động của nó thì có mặt trong cảnh, dù là tân ngữ
     for(const t of ng)if(!chuDs.includes(t)&&(VAI[khai[t]]||{}).thu&&!nguoiCanh.includes(t)){
      const i=x.indexOf(bo(t)),sau=i>=0?x.slice(i+bo(t).length):'';
      if(/đang|nằm|ngủ|đứng|chạy|sủa|liếm|ăn|ngoạm|cuộn|phi|lao|đuổi|theo|kêu|gâu|vẫy|mở mắt|ngáp|gặm|uống|nhảy|bơi|bay|mổ|dụi|cọ|khựng|cụp/.test(sau)){
       R.push(`[${t}: ${md}]`);nguoiCanh=[...nguoiCanh,t];}}
    }}}};
 const nguoiTrongDesc=desc=>{let x=desc; // "sân nhà Tèo/cổng nhà bác Tư": chủ nhà không tự có mặt
  for(const ten of tenDs)for(const w of[ten,ten.split(' ').pop()])
   x=x.replace(new RegExp('(nhà|cổng|sân|phòng|ngõ|bếp|hiên|vườn)\\s+(của\\s+)?'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=$|[^\\p{L}])','giu'),'$1');
  return nguoiTrong(x);};
 const locDauCau=(txt)=>{ // chỉ đổi cảnh khi địa điểm mở đầu câu (sau mốc thời gian/giới từ),
  // nhắc địa điểm giữa mệnh đề chủ thể-hành động (bậc thềm, cổng...) thì không đổi cảnh
  let dau=bo(txt).trim().replace(/^(sáng hôm sau|tối hôm đó|hôm sau|sáng|trưa|chiều|tối|đêm|buổi sáng|buổi chiều|buổi tối|chập tối|xế chiều|hoàng hôn|bình minh|rồi|thế là|sau đó|lúc này|khi ấy|đúng lúc ấy)[,\s]+/,'');
  const m=dau.match(/^(?:ở|tại|trong|ngoài|trước|sau|bên|trên|dưới|về|đến|tới|ra|vào)\s+(.+)$/);
  const phan=(m?m[1]:dau).split(/,|\./)[0];
  let best=null,d=0;
  for(const[id,L]of Object.entries(NOI_))for(const n of[bo(KHO[id].ten),...L])
   if(n.length>d&&phan.startsWith(n)&&!/[\p{L}]/u.test(phan[n.length]||'')){d=n.length;best=id;}
  if(best)return best;
  const clause=dau.split(/,|\./)[0]; // "hơi nước mù mịt trong nhà tắm": không chủ thể + giới từ + nơi
  if(!nguoiTrong(clause).length){const m2=clause.match(/(?:trong|ngoài|ở|tại|trước|sau|bên|dưới)\s+(.+)$/);
   if(m2){let b2=null,d2=0;for(const[id,L]of Object.entries(NOI_))for(const n of[bo(KHO[id].ten),...L])
    if(n.length>d2&&m2[1].startsWith(n)&&!/[\p{L}]/u.test(m2[1][n.length]||'')){d2=n.length;b2=id;}return b2;}}
  return null;};
 const xuLyMoTa=(txt)=>{ // cắt cảnh/đổi địa điểm trong mô tả thì tách cảnh thật
  for(let part of txt.split(/(?=(?:cắt cảnh|chuyển cảnh|cảnh chuyển|cắt sang|chuyển sang)\b)/i)){
   part=part.trim();if(!part)continue;
   const mCut=part.match(/^(?:cắt cảnh|chuyển cảnh|cảnh chuyển|cắt sang|chuyển sang)\s*(?:về|đến|tới|sang|ra|vào)?\s*([^.,;]+)[.,;]?\s*([\s\S]*)$/i);
   if(mCut){const q=timNoi(mCut[1]);if(q&&!q.gan){nguoiCanh=[];chuCu=null;chuCuDs=null;noiHien=null;moCanh(q.id,mCut[1],[],mCut[1].trim());}
    part=(mCut[2]||'').trim();if(!part)continue;}
   for(const cau of part.split(/(?<=[.!?…])\s+/)){
    const loc=locDauCau(cau);
    if(!daCanh){const id=loc||boiCanh;if(id)moCanh(id,cau,nguoiTrongDesc(cau));}
    else if(loc&&loc!==noiHien){chuCu=null;chuCuDs=null;noiHien=null;moCanh(loc,cau,nguoiTrongDesc(cau));}
    hanhDong(cau);}}};
 trongNV=false;
 for(let di=0;di<D.length;di++){const raw=D[di],l=raw.trim().replace(/^(?:[-•–]\s+|\d+[.)]\s+)/,'');if(!l){continue;}
  if(dongKhai.has(di))continue; // dòng khai vai: không thoại, không cảnh giả
  if(/^[-=_*~]{3,}$/.test(l))continue;
  if(/^(tuyến nhân vật|nhân vật|dàn nhân vật|danh sách nhân vật|nhân vật chính)\s*:?\s*$/i.test(l)){trongNV=true;continue;}
  if(trongNV)trongNV=false;
  let m;
  if(m=l.match(/^(?:tập\s*\d+|tiêu đề|tên phim)\s*[:\-–]\s*(.+)/i)){R.push('TÊN: '+m[1].trim());continue;}
  if(m=l.match(/^bối cảnh\s*[:\-–]\s*(.+)/i)){const q=timNoiSom(m[1]);if(q&&!q.gan)boiCanh=q.id;else R.push('CẢNH: '+m[1].split(/[,|]/)[0].trim());continue;}
  if(m=l.match(/^\(?\s*(?:âm thanh|tiếng động|sfx|hiệu ứng)\s*:\s*([^)]+)\)?\.?$/i)){R.push('TIẾNG: '+m[1].trim());continue;}
  if(/^đạo cụ(?: chính)?\s*:/i.test(l))continue;
  if(m=l.match(/^\[?\s*(hết(?:\s+tập(?:\s+\d+)?)?|kết thúc|the end)\s*\]?\.?$/i)){R.push('KẾT: '+l.replace(/^\[|\]\.?$/g,'').trim());continue;}
  if(META_TD.test(l))continue;
  if(LENH.test(l)&&!/^cảnh\s*\d+\s*[:.]/i.test(l)){R.push(l);if(/^cảnh\s*:/i.test(l))daCanh=true;continue;}
  if(/^\[.*\]$/.test(l)){R.push(l);continue;}
  if(m=l.match(/^(?:cảnh|phân cảnh)\s*(?:\d+)?\s*[:\-–.]\s*(.+)/i)||l.match(/^(?:ngoại|nội|int|ext)(?:\s*\/\s*(?:ngoại|nội))?\s*[.\-–—:]\s*(.+)$/i)){
    const laSlug=/^(ngoại|nội|int|ext)\b/i.test(l);
    if(!laSlug){let j=di+1;while(j<D.length&&!D[j].trim())j++;
     if(j<D.length&&/^(ngoại|nội|int|ext)(\s*\/\s*(ngoại|nội))?\s*[.\-–—:]/i.test(D[j].trim()))continue;} // tiêu đề cảnh, slugline dòng sau mới mở cảnh
    const desc=m[1],q=timNoi(desc),id=q&&!q.gan?q.id:boiCanh||'san_nha_que';
    const nguoi=/cả nhà|mọi người/.test(bo(desc))?tenDs.filter(t=>!(VAI[khai[t]]||{}).thu):nguoiTrongDesc(desc);
    nguoiCanh=nguoi;chuCu=null;chuCuDs=null; // cảnh mới: người của cảnh trước không tự theo sang
    noiHien=null;moCanh(id,desc,nguoiCanh,desc.split('|')[0].split(/\s[-–—]\s/)[0].trim());if(coThoai&&!laSlug&&!/^(sân|ngõ|trước|trong|ngoài|hiên|bếp|phòng)/i.test(bo(desc)))hanhDong(desc);continue;}
  const mT=laThoai(l);
  if(mT&&!daCanh&&khai[mT[1].trim()]&&/tuổi|bé trai|bé gái|mẹ quê|bố quê|bà nội|ông nội|thiếu niên|học sinh|tính cách|ngoại hình/i.test(mT[3]))continue; // dòng giới thiệu nhân vật, không phải thoại
  if(mT){if(!daCanh&&boiCanh)moCanh(boiCanh,'',[]);chuCuDs=null;
    const dsNoi=tachTenNoi(mT[1]);chuCu=dsNoi[0];for(const t of dsNoi)if(!nguoiCanh.includes(t))nguoiCanh=[...nguoiCanh,t];
    R.push(l);continue;}
  if(m=l.match(/^([^:"]{1,30}?)\s+(?:nói|hỏi|bảo|đáp|kêu|thì thầm|quát)\s*:\s*"?(.+?)"?$/i)&&khai[m[1].trim()]){
    if(!daCanh&&boiCanh)moCanh(boiCanh,'',[]);chuCu=m[1].trim();chuCuDs=null;R.push(`${chuCu}: ${m[2]}`);continue;}
  if(m=l.match(/^\((.+)\)\.?$/)){const t=m[1].trim();
    if(/^(âm thanh|tiếng động|sfx|hiệu ứng)\s*:/i.test(t))R.push('TIẾNG: '+t.replace(/^(âm thanh|tiếng động|sfx|hiệu ứng)\s*:\s*/i,''));
    else xuLyMoTa(t);continue;}
  if(m=l.match(/^(?:âm thanh|tiếng động|sfx)\s*:\s*(.+)$/i)){R.push('TIẾNG: '+m[1]);continue;}
  if(!coThoai){R.push(l);continue;} // truyện kể: giữ nguyên cho tuChia
  // dòng mô tả tự do: cắt cảnh/địa điểm mở đầu câu thì tách cảnh, còn lại diễn hành động
  xuLyMoTa(l);}
 // dòng VAI cho nhân vật đã nhận diện, chèn sau TÊN nếu có
 if(daoCuKhai.length)R.push('ĐẠO CỤ: '+daoCuKhai.join(', '));
 const vaiLines=tenDs.map(t=>`VAI: ${t} = ${(VAI[khai[t]]||{}).ten||khai[t]}${khaiTuoi[t]?', '+khaiTuoi[t]+' tuổi':''}`);
 const iTen=R.findIndex(x=>/^TÊN\s*:/i.test(x));
 R.splice(iTen>=0?iTen+1:0,0,...vaiLines);
 return R.join('\n');}

// Chu thich [NET MAT: lo lang]/[CU CHI: ...] trong ten vai (AI hay viet kieu
// "[Me que [NET MAT: lo lang]]: thoai") -> ngoac don de may doc dung nguoi +
// net mat/cu chi, khong cat ten o dau hai cham thanh nhan vat la Ban nam.
const chuanNetMat=s=>s.replace(/\[\s*(?:NÉT MẶT|BIỂU CẢM|CỬ CHỈ|HÀNH ĐỘNG)\s*:\s*([^\]]*)\]/gi,'($1)')
 .replace(/^\s*\[([^\]:]{1,40}(?:\([^)]*\))?)\]\s*:/gm,'$1:');
const sachTen=t=>String(t||'').replace(/[“”"]/g,'').replace(/\[[^\]]*\]/g,' ').replace(/\[[^\]]*$/,' ').replace(/\([^)]*\)/g,' ').replace(/[\[\]]/g,' ').replace(/\s+/g,' ').trim();
// Ten noi hai nguoi "Bo Teo va Cu Teo" / "Me va be" / "A + B" -> hai nhan vat rieng, dung vai tung nguoi.
const tachTenNoi=t=>{const p=String(t||'').split(/\s+(?:và|với|cùng|&|\+)\s+/i).map(x=>sachTen(x)).filter(Boolean);return p.length>1&&p.every(x=>x.length>1&&x.split(/\s+/).length<=4)?p:[sachTen(t)];};
// Ten goi quan he dung dau ten -> kieu vai (Bo Teo=bo, Cu Teo=be trai, Me Teo=me...), khoi bao chua biet.
const doanVaiTen=t=>{const x=bo(t);if(/^(bà nội|bà ngoại|cụ bà|bà)(\s|$)/.test(x))return'ba';if(/^(ông nội|ông ngoại|cụ ông|ông)(\s|$)/.test(x))return'ong';if(/^(mẹ|má)(\s|$)/.test(x))return'me';if(/^(bố|cha|ba)(\s|$)/.test(x))return'bo';if(/^(cu|bé|nhóc|thằng bé|cậu bé)(\s|$)/.test(x))return/gái/.test(x)?'be_gai':'be_trai_que';if(/^chị(\s|$)/.test(x))return'chi_gai_que';if(/^(chú|bác)(\s|$)/.test(x))return'chu_hang_xom';if(/^(cô|dì|thím)(\s|$)/.test(x))return'co_hang_xom';if(/^anh(\s|$)/.test(x))return'ban_nam';if(/^(sún|tí|tèo|tũn|khánh)(\s|$)/.test(x))return/^sún/.test(x)?'be_sun':'be_trai_que';if(/^(bống|mít)(\s|$)/.test(x))return'be_gai';return null;};
// Bien the cung mot nhan vat: Ba/Ba noi, Be trai/Cu Teo, Bo Teo/Bo que ao so mi cu,
// Me que/Hanh... Ten chung chung/mo ta ngoai hinh gop vao ten rieng cung nhom
// vai, tru khi kich ban ghi ro hai nguoi rieng (cung xuat hien trong mot danh
// sach canh) hoac co hai ten rieng cung nhom (khong biet gop vao ai).
function biDanhVai(s){
 const FAM={ba:'ba',ba_tu:'ba',bo:'bo',bo_teo:'bo',me:'me',me_ngheo:'me',ong:'ong',ong_noi:'ong',be_trai:'be_trai',be_trai_que:'be_trai',be_sun:'be_trai',be_gai:'be_gai',em_be_hang_xom:'be_gai',chi_gai_que:'chi',ban_lua:'chi'};
 const nhom=(ten,id)=>{const x=bo(ten);
   if(/^bà chủ|^ông chủ|^bà mẹ/.test(x))return FAM[id]||null;
   if(/^(bé trai|cậu bé|thằng bé)( |$)/.test(x))return'be_trai';
   if(/^(bé gái|cô bé)( |$)/.test(x))return'be_gai';
   if(/^chị( |$)/.test(x)&&(id==='chi_gai_que'||id==='nu'||id==='ban_nu'||id==='ban_lua'))return'chi';
   if(/^bà( |$)/.test(x))return'ba';if(/^ông( |$)/.test(x))return'ong';
   if(/^(mẹ|má)( |$)/.test(x))return'me';if(/^(bố|cha)( |$)/.test(x))return'bo';
   return FAM[id]||null;};
 const diem=ten=>{const x=bo(ten);
   if(/^(bà|ông|mẹ|má|bố|cha|bé trai|bé gái|cậu bé|cô bé|chị gái|anh trai)$/.test(x))return 0;
   if(/^(bà|ông) (nội|ngoại)$/.test(x))return 2;
   if(/^(mẹ|bố|bà|ông|bé trai|bé gái|chị gái) (quê|áo|tóc|lưng|gầy|nhà|đi làm|hiền|thương)/.test(x))return 1;
   if(/^(cu|bé|chị|anh|bà|ông|mẹ|bố|chú|cô|dì) \S+$/.test(x))return 4;
   return 5;};
 const tenMap=new Map(),cung=[];
 const them=(ten,id,uu)=>{const ds=tachTenNoi(ten);if(ds.length>1){ds.forEach(t=>them(t,null,uu));return;}ten=sachTen(ten);if(!ten||ten.split(/\s+/).length>6||LENH.test(ten+':'))return;
   const k=bo(ten),cu=tenMap.get(k);if(!cu)tenMap.set(k,{ten,id:id||timVai(ten)||doanVaiTen(ten)});else if(uu&&id)cu.id=id;};
 for(const raw of s.split(/\r?\n/)){const l=raw.trim();let m;
  if(m=l.match(/^VAI\s*:\s*(.+)/i)){for(const p of m[1].split(/;/)){const[a,b=a]=p.split('=').map(x=>x.trim());if(a)them(a,timVai(b)||timVai(a),1);}continue;}
  if(m=l.match(/^(?:CẢNH\s*(?:\d+)?\s*[:.]\s*[^|]*\||VÀO\s*:|RA\s*:|CÓ\s*:)\s*(.+)/i)){
    const ds=m[1].split(/;/).flatMap(p=>tachTenNoi(p.split('(')[0])).filter(Boolean);
    ds.forEach(t=>them(t));if(ds.length>1)cung.push(ds.map(bo));continue;}
  if(m=l.match(/^\[\s*([^:\]]{1,30}?)\s*:/)){them(m[1]);continue;}
  if(m=l.match(/^([^:("]{1,30}?)\s*(?:\([^)]*\))?\s*:\s*\S/)){if(!META_TD.test(l)&&!/^(cảnh|phân cảnh)\b/i.test(l))them(m[1]);}}
 const R={};
 for(const[k,v]of tenMap){const d=diem(v.ten);if(d>2)continue;const g=nhom(v.ten,v.id);if(!g)continue;
  const ung=[...tenMap.entries()].filter(([k2,v2])=>k2!==k&&diem(v2.ten)>d&&nhom(v2.ten,v2.id)===g&&!cung.some(ds=>ds.includes(k)&&ds.includes(k2)));
  if(!ung.length)continue;const cao=Math.max(...ung.map(([,v2])=>diem(v2.ten)));
  const tot=ung.filter(([,v2])=>diem(v2.ten)===cao);
  if(tot.length===1)R[k]=tot[0][1].ten;}
 return R;}
function docKB(s,o={}){
 s=s.normalize('NFC').replace(/`{3}\w*|`|\*\*|__/g,'').replace(/[“”]/g,'"');const V_=docVe(s),kb={thieu:[],tuVe:V_.ten,ten:'',kieu:null,khung:[],nhac:'tram_lang',nguon:'',canh:[],loi:[],bao:[],bai:'',vai:{},tuoi:{},doan:0};
 s=chuanTuDo(chuanNetMat(V_.con));const BI=biDanhVai(s);kb.bao.push(...V_.loi);const bd=s.search(/^\s*BÀI ĐĂNG\s*:/im);if(bd>=0){kb.bai=s.slice(bd).replace(/^\s*BÀI ĐĂNG\s*:\s*/i,'').trim();s=s.slice(0,bd);}
 const doiThoai=o.kieu!=='cotich'&&!/^\s*NGƯỜI KỂ\s*:/im.test(s)&&!/^\s*KIỂU\s*:.*(một|1)\s*người/im.test(s)&&/^[^:\n]{1,30}(\([^)]*\))?\s*:\s*\S/m.test(s.replace(/^\s*(TÊN|KIỂU|KHUNG|NHẠC|VAI|CẢNH|KỂ|TIẾNG|ĐẠO CỤ|VÀO|RA|CHỮ|KẾT|BÀI ĐĂNG)[^\n]*$/gim,''));
 if(doiThoai){let boKe=0;s=s.split(/\r?\n/).filter(l=>{if(/^\s*KỂ\s*(\([^)]*\))?\s*:/i.test(l)){boKe++;return false}return true}).join('\n');if(boKe)kb.bao.push(`Đối thoại nhiều vai: đã bỏ ${boKe} dòng lời dẫn KỂ, không đọc`);}
 const coCanh=/^\s*CẢNH\s*(\d+)?\s*[:.]/im.test(s);if(!coCanh)s=tuChia(s,kb);
{ const L=s.split(/\r?\n/),R=[];for(let i=0;i<L.length;i++){const l=L[i];
   const ng=x=>x&&x.trim().match(/^(?:Ngoại|Nội)\s*[-–—.]\s*(.+?)\s*[-–—]\s*(.+)$/i);
   if(/^\s*CẢNH\s*(?:\d+)?\s*[:.]/i.test(l)){let j=i+1;while(j<L.length&&!L[j].trim())j++;const m=ng(L[j]);
    if(m){R.push('CẢNH: '+m[1].trim()+', '+m[2].trim());i=j;continue}
    if(L[j]&&/^\s*CẢNH\s*(?:\d+)?\s*[:.]/i.test(L[j]))continue}
   const m2=ng(l);if(m2){R.push('CẢNH: '+m2[1].trim()+', '+m2[2].trim());continue}
   R.push(l)}s=R.join('\n'); }
 const vai=kb.vai,giong={};let c=null,cho=null,ke=null,gKe=o.giongKe||null,n=0;const bao=(x)=>kb.bao.push(`Dòng ${n+1}: ${x}`);
 const giongMeta={};kb.giongVai=giongMeta;
 const giongCua=t=>{const vThu=VAI[vai[t]];if(vThu&&vThu.thu){giongMeta[t]={thu:vThu.thu,tieng:{cho:'tiếng chó sủa gâu gâu',meo:'tiếng mèo kêu meo meo',heo:'tiếng heo ủn ỉn',ga:'tiếng gà cục tác',chim:'tiếng chim hót'}[vThu.thu]||'tiếng kêu của thú nuôi'};return null;}if(giong[t]){if(!giongMeta[t]&&VAI[vai[t]]){const v=VAI[vai[t]],tuoi=tuoiVai(t,vai[t]);giongMeta[t]={giong:giong[t],nu:!!v.nu,tuoi,cao:{be:2,thieu:1,thanh:0,trung:-1,gia:-2}[tuoi],toc:{be:1.06,thieu:1.03,thanh:1,trung:.97,gia:.92}[tuoi]};}return giong[t];}const v=VAI[vai[t]],id=vai[t],tuoi=tuoiVai(t,id),pool=G_POOL[v.nu?'nu':'nam'][tuoi],da=new Set(Object.values(giong));
  // Giong clone dung nam/nu/tuoi/vai theo kich ban (Tom 30/12): be gai Mit, be trai Khanh,
  // nam thanh nien Nam thanh nien clone, nu thanh nien Quynh Anh, Huong/co em nu truong thanh tre,
  // me Thoa, bo Tuan, bac si Bac si clone, ong Ong clone, ba Ba U clone. Clone danh rieng dung vai,
  // vai chung (chu/co) khong lay clone cua bo/bac si/me de khong trung/sai vai.
  const tenG={'hương':'Hương clone','mít':'Mít clone','khánh':'Khánh clone','tuấn':'Tuấn clone','thoa':'Thoa clone','ú':'Bà Ú clone'}[bo(t).split(' ').pop()];
  const vaiG=id==='bac_si'?['Bác sĩ clone','Bác sĩ clone 2','Quốc Tuấn','Minh Đức']
   :/^(me|me_ngheo|ba_chu)$/.test(id)?(tuoi==='gia'?['Bà Ú clone','Ngọc Linh','Mai Anh']:['Thoa clone','Mai Anh','Hương clone','Ngọc Linh'])
   :/^(bo|bo_teo)$/.test(id)?['Tuấn clone','Xuân Vĩnh','Thiện Minh','Minh Đức']
   :/^(ong|ong_noi)$/.test(id)||tuoi==='gia'&&!v.nu?['Ông clone','Thanh Bình','Phạm Tuyên','Thiền Tâm Đức','Xuân Vĩnh']
   :/^(ba|ba_tu)$/.test(id)||tuoi==='gia'&&v.nu?['Bà Ú clone','Ngọc Linh','Mai Anh','Đoan Trang']
   :tuoi==='be'&&v.nu?['Mít clone','Trúc Ly','Quỳnh Anh','Đoan Trang']
   :tuoi==='be'?['Khánh clone','Adam bựa','Quốc Tuấn','Minh Đức']
   :tuoi==='thieu'&&v.nu?['Đoan Trang','Cô em clone','Quỳnh Anh']
   :tuoi==='thieu'?['Adam bựa','Khánh clone','Quốc Tuấn','Minh Đức']
   :tuoi==='thanh'&&!v.nu?['Nam thanh niên clone','Hải Đăng','Minh Đức','Xuân Vĩnh']
   :tuoi==='thanh'&&v.nu?['Quỳnh Anh','Hương clone','Cô em clone','Trúc Ly']
   :tuoi==='trung'&&!v.nu?['Thiện Minh','Quốc Tuấn','Xuân Vĩnh','Phạm Tuyên']
   :tuoi==='trung'&&v.nu?['Hương clone','Mai Anh','Cô em clone','Ngọc Linh','Đoan Trang']
   :pool;
  const thuTu=[...(tenG?[tenG]:[]),...vaiG,...pool.filter(x=>!vaiG.includes(x))];
  const chon=thuTu.find(x=>!da.has(x)&&!G_KE.includes(x))||thuTu[0];giong[t]=chon;
  giongMeta[t]={giong:chon,nu:!!v.nu,tuoi,cao:{be:2,thieu:1,thanh:0,trung:-1,gia:-2}[tuoi],toc:{be:1.06,thieu:1.03,thanh:1,trung:.97,gia:.92}[tuoi]};return chon;};
 const THAY=[['nam','ban_nam','ban_nam2','tong_tai','tu_van'],['nu','ban_nu','ban_nu2','y_ta','co_giao'],['be_trai','be_trai_que','be_sun'],['be_gai','em_be_hang_xom'],['ba','ba_tu'],['ong','ong_noi'],['bo','bo_teo','chu_hang_xom','thay_giao'],['me','me_ngheo','co_hang_xom','ba_chu'],['chi_gai_que','ban_lua','ban_nu'],['trai_ngheo','hoang_tu','linh'],['co_tam','co_cam','cong_chua']],doiKieu=(m,t)=>{const da=Object.entries(vai).filter(([k])=>k!==t).map(x=>x[1]);if(!da.includes(m))return m;const L=THAY.find(L=>L.includes(m));return L&&L.find(x=>!da.includes(x))||m;};
 const thieu=(loai,ten)=>{ten=ten.normalize('NFC').toLowerCase().trim();const bu=loai==='canh'?(/chập tối|nhá nhem|xế chiều|chiều|hoàng hôn/.test(ten)?'chiều':/đêm|tối/.test(ten)?'đêm':'sáng'):'';ten=ten.replace(/[,.]?\s*(ban )?(chập tối|nhá nhem|xế chiều|sáng|trưa|chiều|tối|đêm|đêm mưa|ban ngày|hoàng hôn)(?=$|,).*$/,'').replace(/[(),"]/g,' ').replace(/\s+/g,' ').trim().slice(0,40);if(loai==='do'&&!/^(mặt nạ|tay cầm|đầu máy|người máy|chân vịt|kính thiên văn|kính viễn vọng)(\s|$)/.test(ten)&&/^(tóc|nạnh|cao|thấp|vẻ|ra vẻ|từng trải|chặt|chân|tay|đầu|mặt|người|dáng|giọng|tuổi|liên minh|sụp đổ|hơi nước|mù mịt|âm thanh|tiếng|cầm|ôm|kéo|khoác)(\s|$)/.test(ten))return;if(loai==='do'&&ten.split(/\s+/).length>4)ten=ten.split(/\s+/).slice(0,4).join(' ');if(loai==='do'&&(/chạy|biến|ra vẻ|sụp đổ|tràn|đầy ắp|mù mịt|bước vào|bước ra|đi vào|đi ra|nhẹ tay|cho (cu |bé |anh |chị |em |mẹ|bố|bà|ông)|^(nước|sún|tèo|mẹ|bố|bà|ông|anh|chị|em)$/.test(ten)||Object.keys(kb.vai||{}).some(v=>bo(v)===ten)))return;if(ten.length>1&&!kb.thieu.some(x=>x.ten===ten&&x.loai===loai))kb.thieu.push({loai,ten,bu});},gan=(o,g)=>{if(g.tuoi&&(o.ten||o.ai))kb.tuoi[o.ten||o.ai]=g.tuoi;for(const k of['do','doc','kinh','non','sac','tuoi','nhac','thu'])if(g[k]!==undefined)o[k]=g[k];(g.thieu||[]).forEach(t=>thieu('do',t));return o;};
 const lay=t=>{const ds=tachTenNoi(t);if(ds.length>1){ds.forEach(x=>lay(x));return ds[0];}t=sachTen(t);t=BI[bo(t)]||t;const k=Object.keys(vai).find(x=>bo(x)===bo(t));if(k)return k;let m=timVai(t)||doanVaiTen(t)||loaiTuMoTa(t,'');vai[t]=doiKieu(m,t);return t;};
 const tach=t=>t.split(/;|,(?![^(]*\))/).map(p=>p.match(/^\s*([^(]+?)\s*(?:\((.*)\))?\s*$/)).filter(Boolean).flatMap(z=>{const g=docNgoac(z[2]);return tachTenNoi(z[1]).map(ten=>gan({ten:lay(ten),e:g.e,cu:g.cu,tx:z[2]||''},g));});
 const laThu=t=>!!(VAI[vai[t]]||{}).thu,loaiThu=t=>(VAI[vai[t]]||{}).thu;
 const hdThu=(ten,txt)=>{const x=bo(txt||'');const neo=Object.keys(vai).find(k=>k!==ten&&coTu(x,bo(k)))||null;
  const hd=/dụi đầu|dụi|cọ chân|cọ vào|vẫy đuôi|ăn|uống|gặm|mổ thóc|mổ|liếm/.test(x)?'dui':/nhảy quanh|chạy quanh|quanh chân|vòng quanh|bơi|bay vòng|bay/.test(x)?'chay_quanh':/nhảy/.test(x)?'nhay':/nằm|ngủ|cuộn tròn|nằm cuộn/.test(x)?'nam_canh':/chạy theo|đuổi theo/.test(x)?'theo':/chạy vào|chạy tới|chạy đến|chạy lại/.test(x)?'chay_vao':'dung_canh';
  return{k:'thu',ten,hd,neo,tx:txt,keu:/kêu|ủn|sủa|gâu|meo|cục tác|hót|hí|be be|quác|ò ó o|gáy|rống|nghiến/.test(x)};};
 const canh=()=>{if(!c){c={id:o.kieu==='cotich'?'lang_da':'phong_tro',ds:[],muc:[]};c.b=KHO[c.id].buoi[0];kb.canh.push(c);}return c;},them=x=>canh().muc.push(x);
 const tachCauDai=l=>{const R=[];let s=l.trim();while(s.split(/\s+/).length>34){const w=s.split(/\s+/);let cat=-1,diem=1e9;for(let i=12;i<w.length-8;i++){const t=w[i];if(/[,;:]$/.test(t)||/^(và|nhưng|rồi|thì|nên|vì|khi|mà)$/i.test(w[i+1]||'')){const d=Math.abs(i-w.length/2);if(d<diem){diem=d;cat=i;}}}if(cat<0)cat=Math.floor(w.length/2);let a=w.slice(0,cat+1).join(' ').replace(/[,;:]$/,'').trim(),b=w.slice(cat+1).join(' ').trim();if(!/[.!?…]$/.test(a))a+='.';b=b.charAt(0).toUpperCase()+b.slice(1);R.push(a);s=b;}if(s)R.push(s);return R;};
 const noi=(x,l)=>{l=l.trim().replace(/^"(.*)"$/,'$1').trim();const phan=tachCauDai(l);phan.forEach((p,j)=>{const y=j?{...x}:x;y.i=kb.loi.length;const hien=p.replace(/\*/g,'');kb.loi.push({ai:y.ai||'ke',ke:y.k==='ke'?1:0,sac:y.sac||null,e:y.e||null,loi:hien.replace(/…|\.\.\./g,',').replace(/^\s*,/,'').trim(),hien});y.hien=hien;them(y);});};
 const D=s.split(/\r?\n/);for(n=0;n<D.length;n++){let l=D[n].trim().replace(/^(?:[-•–]\s+|\d+[.)]\s+)/,''),m;if(!l||l.startsWith('#')||/^[-=_*]{3,}$/.test(l))continue;
  if(m=l.match(/^TÊN(?: PHIM)?\s*:\s*(.+)/i))kb.ten=m[1].trim();
  else if(m=l.match(/^KIỂU\s*:\s*(.+)/i)){if(/người/i.test(m[1])&&/một|1/i.test(m[1]))kb.kieu='ke';}
  else if(m=l.match(/^KHUNG\s*:\s*(.+)/i))kb.khung=m[1].split('|').map(x=>x.trim()).filter(Boolean).slice(0,2);
  else if(m=l.match(/^NHẠC\s*:\s*(.+)/i)){const x=bo(m[1]);kb.nhac=/tươi|vui|sáng/.test(x)?'tuoi_sang':/nhẹ/.test(x)?'nhe_nhang':/trầm|buồn|kịch/.test(x)?'tram_lang':/^[a-z0-9_]+$/.test(x)?x:'tram_lang';}
  else if(m=l.match(/^NGUỒN\s*:\s*(.+)/i))kb.nguon=m[1].trim();
  else if(m=l.match(/^VAI\s*:\s*(.+)/i))m[1].split(/;/).forEach(p=>{let[a0,b=a0]=p.split('=').map(x=>x.trim());for(let a of tachTenNoi(a0.replace(/^[-•*]\s*/,''))){a=BI[bo(a)]||a;if(!a||META_TD.test(a+':'))continue;const g=b.match(/giọng\s+([^,]+)/i),v=(tachTenNoi(a0).length>1?(timVai(a)||doanVaiTen(a)):null)||timVai(b)||timVai(a)||doanVaiTen(a),tg=b.match(/(\d{1,3})\s*tuổi/);if(tg&&tachTenNoi(a0).length===1)kb.tuoi[a]=+tg[1];vai[a]=doiKieu(v||loaiTuMoTa(a,b),a);if(g&&(/^vieneu:[a-z0-9-]+$/.test(g[1].trim())||['Hải Đăng','Quốc Tuấn','Minh Đức','Thiện Minh','Thanh Bình','Xuân Vĩnh','Phạm Tuyên','Thiền Tâm Đức','Adam bựa','Trúc Ly','Ngọc Huyền','Ngọc Linh','Mai Anh','Quỳnh Anh','Đoan Trang','Ông clone','Nam thanh niên clone','Bác sĩ clone','Bác sĩ clone 2','Bà Ú clone','Hương clone','Cô em clone','Mít clone','Khánh clone','Tuấn clone','Thoa clone'].includes(g[1].trim())))giong[a]=g[1].trim();if(c)c.doi=1;}});
  else if(m=l.match(/^NGƯỜI KỂ\s*:\s*(.+)/i)){const g=m[1].match(/giọng\s+([^,)]+)/i);if(g)gKe=g[1].trim();const t=m[1].replace(/,?\s*\(?giọng.*/i,'').trim();if(t&&!/^(lời dẫn|dẫn chuyện)$/i.test(t))ke=t;}
  else if(m=l.match(/^CẢNH\s*(?:\d+)?\s*[:.]\s*(.+)/i)){const[noi_,nguoi]=m[1].split('|');let q=timNoi(noi_.split('+')[0]);if(!q){q={id:c?c.id:o.kieu==='cotich'?'lang_da':'phong_tro'};thieu('canh',noi_.split('+')[0]);}else{const conLai=bo(noi_.split('+')[0]).replace(q.khop||'',' ').replace(/(ban )?(sáng|trưa|chiều|tối|đêm|khuya|hoàng hôn|chập tối|nhá nhem|xế chiều|bình minh|mưa|nắng|mùa đông|mùa hè|ven sông|bên sông|gần|xa|ở|tại|trong|ngoài|trên|dưới|giữa|cạnh|trước|sau|lúc|khi|trời|buổi)/g,' ').replace(/[^\p{L}\s]/gu,' ').split(/\s+/).filter(w=>w.length>1);if((q.gan||conLai.length>=1&&bo(noi_.split('+')[0]).split(/\s+/).length>=(q.khop||'').split(/\s+/).length+2)&&bo(noi_.split('+')[0]).split(/\s+/).length<=9)thieu('canh',noi_.split('+')[0]);}
   c={id:q.id,b:timBuoi(noi_,q.id),ds:[],muc:[],hai:/\+/.test(noi_)?timNoi(noi_.split('+')[1]):null};kb.canh.push(c);cho=null;if(nguoi)tach(nguoi).forEach(p=>{c.ds.push(p.ten);if(p.e||p.cu.length||p.do||p.kinh)c.muc.push({k:'lam',...p});});}
  else if(m=l.match(/^CÓ\s*:\s*(.+)/i))tach(m[1]).forEach(p=>{canh().ds.push(p.ten);if(p.e||p.cu.length)c.muc.push({k:'lam',...p});});
  else if(m=l.match(/^(VÀO|RA)\s*:\s*(.+)/i))tach(m[2]).forEach(p=>them({k:bo(m[1])==='ra'?'ra':'vao',...p}));
  else if(m=l.match(/^TIẾNG\s*:\s*(.+)/i)){if(/nhạc|bếp lửa/.test(bo(m[1])))kb.nhac='nhe_nhang';them({k:'tieng',s:m[1]});}
  else if(m=l.match(/^\(?\s*(?:Âm thanh|Tiếng động|SFX|Hiệu ứng)\s*:\s*([^)]+)\)?\.?$/i))them({k:'tieng',s:m[1].trim()});
  else if(m=l.match(/^ĐẠO CỤ(?: chính)?\s*:\s*(.+)/i)){for(const t of m[1].split(/[,;]/)){const x=t.trim().replace(/\([^)]*\)/g,'').trim();if(x&&!timDo(x))thieu('do',x);}}
  else if(m=l.match(/^(?:CHỮ|DẤU)\s*:\s*(.+)/i))them({k:'chu',s:m[1]});else if(m=l.match(/^XOÁY\s*:\s*(.+)/i))them({k:'xoay',s:m[1]});
  else if(m=l.match(/^KẾT\s*:\s*(.+)/i))them({k:'ket',s:m[1].split('|').map(x=>x.trim()).filter(Boolean)});
  else if(m=l.match(/^NGHĨ\s*(?:\(([^)]*)\))?\s*:\s*(.+)/i))them({k:'nghi',ten:m[1]?lay(m[1]):null,s:m[2]});
  else if(m=l.match(/^BẢNG\s*:\s*([^|]+)(?:\|\s*(?:ghi chú\s*:)?\s*(.+))?/i)){cho={k:'bang',ten:m[1].trim(),ghi:(m[2]||'').trim(),hang:[]};them(cho);}
  else if((m=l.match(/^\+\s*(.+?)\s*=\s*(.+)$/))&&cho){cho.hang.push([m[1],m[2]]);them({k:'hang',b:cho,j:cho.hang.length-1});}
  else if(m=l.match(/^KỂ\s*(?:\(([^)]*)\))?\s*:\s*([^|]+?)\s*(?:\|\s*(.+))?$/i)){const x={k:'ke'},h=m[3]||'';let z;if(m[1])x.ai=lay(m[1]);
   if(z=h.match(/^HÌNH\s*:\s*([^(]+?)\s*(?:\((.+)\))?$/i)){x.hinh=timDo(z[1],0)&&!DO_VAT.ten.includes(bo(z[1]))?null:DO_VAT.ma(z[1]);x.chu=z[2]||'';if(!x.hinh&&(x.vat=timDo(z[1])))x.hinh='3d';if(!x.hinh)thieu('do',z[1]);}
   else if(z=h.match(/^XOÁY\s*:\s*(.+)$/i))x.xoay=z[1];else if(z=h.match(/^NỔI BẬT\s*:\s*(.+)$/i)){x.nguoi=tach(z[1]).slice(0,1);x.tia=1;}
   else if(z=h.match(/^VÀO\s*:\s*(.+)$/i)){x.nguoi=tach(z[1]);x.vao=1;}else if(z=h.match(/^\*?\s*(.+?)\s+tát\s+(.+)$/i)){x.nguoi=[...tach(z[1]),...tach(z[2])];x.nguoi[0].cu=['tát'];x.nguoi[1].e='ngac';}
   else if(h)x.nguoi=tach(h);noi(x,m[2]);}
  else if(m=l.match(/^\*\s*(.+?)\s+tát\s+(.+)$/i)){them({k:'lam',ten:lay(m[1]),cu:['tát'],e:'gian'});them({k:'lam',ten:lay(m[2]),cu:[],e:'ngac',cung:1});}
  else if(m=l.match(/^\[\s*([^:\]]+?)\s*:\s*([^\]]+)\]$/)){const ten=lay(m[1]);let txt=m[2];const phu=[];for(const k of Object.keys(vai))if(k!==ten){const re=new RegExp(',\\s*'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s+([^,]+)','i');const mm=txt.match(re);if(mm){phu.push([k,mm[1]]);txt=txt.replace(mm[0],'');}}
   const lamMot=(a,tx)=>{if(laThu(a))them(hdThu(a,tx));else{const g=docNgoac(tx);them(gan({k:'lam',ten:a,e:g.e,cu:g.cu,tx},g));}};
   for(const t of tachTenNoi(m[1]))lamMot(lay(t),txt);for(const[a,tx]of phu)lamMot(a,tx);}
  else if(m=l.match(/^ĐẶT\s*:\s*(.+)/i))m[1].split(/[;,]/).forEach(t=>{t=t.trim();if(!t)return;const id=timDo(t);if(id)(canh().dat=c.dat||[]).push(id);else thieu('do',t);});
  else if(META_TD.test(l))continue;
  else if(m=l.match(/^([^:("]{1,30}?)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/)){const dsTen=tachTenNoi(m[1]),ten=lay(dsTen[0]);for(const t of dsTen.slice(1)){const o=lay(t);if(laThu(o))them(hdThu(o,m[2]||''));else if(!canh().ds.includes(o))canh().ds.push(o);}if(laThu(ten)){const x=hdThu(ten,(m[2]||'')+' '+m[3]);x.keu=1;them(x);}else{const g=docNgoac(m[2]);noi(gan({k:'noi',ai:ten,e:g.e,cu:g.cu,tx:m[2]||''},g),m[3]);
   // đạo cụ lạ nhắc trong thoại hiện tại (cầm/mang/xách... + đồ chưa có) -> ghi thiếu để Dựng tự vẽ vào kho
   const ht=loiHienTai(m[3]),mm=ht.match(/(?:cầm|mang|xách|bưng|bê|ôm|giữ|đeo|vác)\s+(?:cái |chiếc |cuốn |quyển |bộ |đôi )?(\p{L}+(?:\s+\p{L}+){0,2})/u);
   if(mm){const tenDo=mm[1].replace(/\s+(lên|xuống|ra|vào|tới|cho|đi|về|ở|trên|dưới|cạnh|này|kia|đây|đó).*$/,'').trim();
    if(tenDo&&tenDo.split(/\s+/).length<=2&&!/^(tay|chân|đầu|mặt|vai|lưng|áo|quần|người|em|anh|chị|con|mẹ|bố|bà|ông|ô|dù|đây|này|kia|đó|nó|gì|thế|bát|khoảng|trong|nay|lấy)$/.test(tenDo)&&!/(^|\s)(trong|khoảng|nay|lấy|đứng|ngồi|chạy|đi|về|sang|ra|vào|lên|xuống|làm|ăn|uống|nóng|lạnh|ấm|mới|cũ|nhỏ|to|lớn)(\s|$)/.test(tenDo)&&!timDo(tenDo))thieu('do',tenDo);}}}
  else if(m=l.match(/^([^:(]{1,30}?)\s*\(([^)]*)\)$/)){const g=docNgoac(m[2]);them(gan({k:'lam',ten:lay(m[1]),e:g.e,cu:g.cu,tx:m[2]},g));}
  else noi({k:'ke'},l);}
 // ai kể
 const coThoai=kb.canh.some(c=>c.muc.some(x=>x.k==='noi'));if(!kb.kieu)kb.kieu=coThoai?'thoai':'ke';const toi=kb.loi.some(l=>l.ke&&/(^|\s)(tôi|mình|tớ)(\s|,|$)/i.test(l.loi));
 if(ke)ke=lay(ke);else if(toi)ke=Object.keys(vai).find(k=>/^(tôi|mình)$/i.test(k))||(Object.keys(vai)[0]||(vai['Tôi']='nam','Tôi'));kb.ke=ke;if(gKe===null)gKe=ke?giongCua(ke):o.kieu==='cotich'?'Thiền Tâm Đức':'Minh Đức';
 for(const c of kb.canh)for(const x of c.muc)if(x.i!==undefined){const L=kb.loi[x.i];L.giong=x.k==='ke'?(x.ai?giongCua(x.ai):gKe):giongCua(x.ai);const gm=giongMeta[x.ai];L.e=x.e||doanE(x.hien)||'n';if(gm&&x.k!=='ke'){L.cao=gm.cao;L.toc=gm.toc;}}
 for(const c of kb.canh){const d=new Set(c.ds);for(const x of c.muc){for(const a of[x.k==='noi'?x.ai:null,x.k==='bang'?null:x.ten,...(x.nguoi||[]).map(p=>p.ten)])if(a)d.add(a);}if(!d.size&&ke)d.add(ke);if(!d.size&&Object.keys(vai).length)d.add(Object.keys(vai)[0]);c.ds=[...d];}
 kb.canh=kb.canh.filter(c=>c.muc.length);if(kb.doan)kb.canh=kb.canh.reduce((R,c)=>{const q=R[R.length-1];if(q&&q.id===c.id&&q.b===c.b){q.muc.push(...c.muc);q.ds=[...new Set([...q.ds,...c.ds])];}else R.push(c);return R;},[]);/* hai người cùng kiểu: doiKieu đổi kiểu gần nhất + biến thể áo/tóc khi dựng, không báo giống hệt */
 for(const c of kb.canh)if(c.dat)c.id=canhCoDo(c.id,c.dat);tachDauDay(kb);if(!kb.ten)kb.ten=(kb.loi[0]?kb.loi[0].hien.split(/\s+/).slice(0,8).join(' '):'Phim');{const coMat=new Set([...kb.canh.flatMap(c=>c.ds),...kb.loi.map(l=>l.ai),ke].filter(Boolean));for(const a of Object.keys(vai))if(!coMat.has(a)||META_TD.test(a+':'))delete vai[a];}for(const a of Object.keys(vai))giongCua(a);kb.bao=[...new Set(kb.bao)];return kb;}

// Gọi điện: người ở đầu dây bên kia phải ở nơi của họ, không đứng chung phòng với người gọi.
const NHA={me:'nha_que_trong',bo:'nha_que_trong',ba:'nha_que_trong',ong:'nha_que_trong',me_ngheo:'nha_que_trong',ba_chu:'nha_ba_chu',chu_quan:'quan_mi',co_giao:'van_phong',thay_giao:'van_phong',tu_van:'van_phong',bac_si:'van_phong',tong_tai:'van_phong'};
function canhCoDo(id,dat){const G=KHO[id],ma='tu_dat_'+id+'_'+dat.join('_');if(KHO[ma])return ma;KHO[ma]={...G,tu:1,goc:G.goc||id,luoi:null,anh(g,b){G.anh&&G.anh(g,b);},dung(L,b){let M=L;if(G.luoi){const q=G.luoi();for(let i=0;i<q.v.length;i++)L.v.push(q.v[i]);L.b.push(...q.b);L.s.push(...q.s);}else G.dung(L,b);const[,X,Z]=G.thu||[0,0,3];dat.slice(0,4).forEach((d,i)=>{let best=[1e9,0,0];for(const x of i%2?[1.05,1.35,-1.05,-1.35,.7,-.7]:[-1.05,-1.35,1.05,1.35,-.7,.7])for(const z of[Z+.75,Z+.45,Z+1.1]){let p=Math.abs(x-(i%2?1.05:-1.05))*.6+Math.abs(z-Z-.75);for(const[a,e]of L.b)if(e[1]>.12&&a[1]<1.4&&x>a[0]-.35&&x<e[0]+.35&&z>a[2]-.3&&z<e[2]+.3)p+=5;if(p<best[0])best=[p,x,z];}
  const[,x,z]=best,P=new Luoi(),D=VAT[d],up=D.cam==='dat'||D.cam==='keo'?0:D.cam==='xach'?.45:.10,q=x>0?.35:-.35,c=Math.cos(q),s_=Math.sin(q),k=D.co||1;D.ve(P,()=>[0,0,.001,.001]);for(let i=0;i<P.v.length;i+=12){const[a,e,f]=P.v.slice(i,i+3),[m,n,o]=P.v.slice(i+3,i+6);P.v[i]=x+(a*c+f*s_)*k;P.v[i+1]=e*k+up;P.v[i+2]=z+(-a*s_+f*c)*k;P.v[i+3]=m*c+o*s_;P.v[i+5]=-m*s_+o*c;}for(let i=0;i<P.v.length;i++)L.v.push(P.v[i]);L.b.unshift([[x-.4*k,0,z-.28],[x+.4*k,.8,z+.28]]);});}};return ma;}
const gocCanh=id=>(KHO[id]||{}).goc||id;
const DTHOAI=p=>p.cu&&p.cu.some(k=>k==='gọi điện'||k==='xem điện thoại');
function tachDauDay(kb){if(kb.kieu!=='ke')return;const xa=(p,c)=>{const n=NHA[kb.vai[p.ten]];return n&&p.ten!==kb.ke&&n!==c.id&&!(n==='nha_que_trong'&&c.id==='san_nha_que')?n:null;},co=kb.canh.some(c=>c.muc.some(x=>(x.nguoi||[]).some(DTHOAI)||/gọi điện|điện thoại|nhắn tin|cuộc gọi|đầu dây|gọi video/i.test(x.hien||'')));if(!co)return;const R=[];
 for(const c of kb.canh){const gap=new Set();for(const x of c.muc)if(x.nguoi&&x.nguoi.length>1&&!x.nguoi.some(DTHOAI))x.nguoi.forEach(p=>gap.add(p.ten)); // đã đứng cùng nhau ngoài đời trong cảnh này
  const goi=new Set();for(const x of c.muc)for(const p of x.nguoi||[])if(DTHOAI(p)&&xa(p,c)&&!gap.has(p.ten))goi.add(p.ten);const rieng=/^(phong_tro|phong_giat|lop_hoc|may_bay|xuong)$/.test(c.id);
  let q=null;const mo=(id,b,m)=>{if(!q||q.id!==id){q={...c,id,b,muc:[],ds:[],noi:m};R.push(q);}return q;};
  for(const x of c.muc){let n=null;if(x.nguoi&&x.nguoi.length){const X=x.nguoi.filter(p=>goi.has(p.ten)||rieng&&x.nguoi.length===1&&xa(p,c)&&!gap.has(p.ten)),G=x.nguoi.filter(p=>!X.includes(p));if(X.length){const noiX=X.some(p=>p.cu.includes('nói')),noiG=G.some(p=>p.cu.includes('nói'));if(!G.length||noiX&&!noiG){n=xa(X[0],c);x.nguoi=X;for(const p of X)if(!DTHOAI(p))p.cu=['gọi điện',...p.cu.filter(k=>k==='nói')];}else x.nguoi=G;}}
   const Q=n?mo(n,KHO[n].buoi[0],1):mo(c.id,c.b,R.length&&q?1:0);Q.muc.push(x);for(const p of x.nguoi||[])if(!Q.ds.includes(p.ten))Q.ds.push(p.ten);}
  for(const Q of R)if(!Q.ds.length&&kb.ke)Q.ds.push(kb.ke);}
 kb.canh=R;}

// Truyện viết thường (không có dòng CẢNH): tự chia câu, tự đoán nơi, người, cử chỉ
function tuChia(s,kb){kb.doan=1;const R=[],D=s.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);let dau=[];const cotich=/ngày xửa|ngày xưa|nhà vua|công chúa|ông bụt|tấm cám|thạch sanh|phú ông|hoàng tử/i.test(s);
 if(D.length>1&&D[0].split(/\s+/).length<=12&&!/[.!?:"]$/.test(D[0])&&!LENH.test(D[0]))R.push('TÊN: '+D.shift());
 let noi_=null,cuoi_=null;const theo=t=>{const q=timNoi(t.replace(/^.*?:/,''))||null;let id=q&&!q.gan?q.id:null;if(id&&cotich!==(KHO[id].kenh==='cotich')&&!(cotich&&id==='canh_dong')){const L=Object.entries(NOI_).filter(([k])=>(KHO[k].kenh==='cotich')===cotich).find(([,L])=>L.some(n=>n.length>2&&coTu(bo(t),n)));id=L?L[0]:null;}const dem=/đêm|khuya|tối hôm/i.test(t)?', đêm':/chiều/i.test(t)?', chiều':/sáng/i.test(t)?', sáng':'';if(!noi_&&!id)id=cotich?'lang_da':'phong_tro';if(id&&id!==noi_){noi_=id;R.push(`CẢNH: ${id==='phong_tro'?'phòng trọ':NOI_[id][0]}${dem}`);}};
 for(const l of D){if(LENH.test(l)){(noi_||/^(TÊN|KIỂU|VAI|NHẠC|KHUNG|NGƯỜI KỂ)/i.test(l)?R:R).push(l);continue;}
  const m=l.match(/^([^:"]{1,24}?)\s*(\([^)]*\))?\s*:\s*(.+)$/);if(m&&m[1].split(/\s+/).length<=4&&(timVai(m[1])||/^\p{Lu}/u.test(m[1]))&&!/(nói|hỏi|bảo|rằng)$/i.test(m[1])){theo(m[3]);R.push(l);continue;}
  for(let c of l.match(/[^.!?…]+[.!?…]*["”]?/g)||[l]){c=c.trim();if(c.length<2)continue;const P=[];const w=c.split(/\s+/).length;if(w>22){let q='';for(const x of c.split(/(?<=[,;:])\s+/)){if(q&&(q+' '+x).split(/\s+/).length>18){P.push(q);q=x;}else q=q?q+' '+x:x;}P.push(q);}else P.push(c);
   for(const x of P){theo(x);const ng=[];if(cotich||/mẹ|bố|chủ|thầy|cô|bà|bác sĩ|tư vấn/i.test(x))for(const[id,v]of Object.entries(VAI)){if(!v.goi)continue;const g=v.goi.find(g=>(g.length>2||g==='mẹ'||g==='bố')&&coTu(bo(x),g));if(g&&!ng.some(y=>y[1]===id)&&(cotich?/trai_ngheo|co_|di_ghe|but|vua|hoang|cong_chua|linh|phu_ong|me_ngheo|yeu/.test(id):/^(me|bo|chu_quan|ba_chu|co_giao|thay_giao|tu_van|bac_si)$/.test(id)))ng.push([g[0].toUpperCase()+g.slice(1),id]);}
    const toi=/(^|\s)(tôi|mình)(\s|,|\.|$)/i.test(x);let h=ng.slice(0,2).map(y=>y[0]);const que=/^(san_nha_que|nha_que_trong|canh_dong|lang_da)$/.test(noi_),nhaMe=!cotich&&h.some(a=>/^(Mẹ|Bố)$/.test(a));if(h.length)cuoi_=h[0];else if(!toi&&cuoi_&&/^(rồi |thế là |lúc ấy,? )?(ông|bà|anh|cô|chú|thầy|mẹ)(\s)/i.test(x))h=[cuoi_];if(nhaMe&&!que){const chu_=/^(rồi |đúng lúc đó,? |lúc ấy,? |hôm ấy,? |thế là )?(mẹ|bố)\s/i.test(x);h=h.filter(a=>!/^(Mẹ|Bố)$/.test(a));if(chu_){const a=/^.{0,16}bố/i.test(x)?'Bố':'Mẹ';R.push('CẢNH: trong nhà quê','KỂ: '+x.replace(/\|/g,',')+` | ${a} (gọi điện${/hỏi|nói|bảo|dặn/i.test(x)?', nói':''})`,`CẢNH: ${noi_==='phong_tro'?'phòng trọ':NOI_[noi_][0]}`);continue;}}if(toi)h=['Tôi',...h.filter(a=>a!=='Tôi')].slice(0,2);R.push('KỂ: '+x.replace(/\|/g,',')+(h.length?' | '+h.join('; '):''));}}}
 return R.join('\n');}

// ---------- ĐẠO DIỄN ----------
let KB_,TL_,ENV_=[];const ENVs=t=>{const i=t*60,a=i|0;return tr(ENV_[a]||0,ENV_[a+1]||0,i-a);};
const RONG=1080;
// tìm chỗ đứng trống trong cảnh
function choDung(S,n){const thu=S.thu||[0,0,3],[,X,Z]=thu,V=(S.vat||[]).filter(([a,b])=>b[1]>.12&&a[1]<1.5&&(b[0]-a[0])<5),cz=(S.cam&&S.cam.z)??-1,f=(S.cam&&S.cam.f)||1330;const dung_=(x,z,r=.24)=>{let p=0;for(const[a,b]of V){const dx=Math.max(a[0]-x,0,x-b[0]),dz=Math.max(a[2]-z,0,z-b[2]),q=Math.hypot(dx,dz);if(q<r)p+=6+(r-q)*20;}for(const[a,b]of V)if(b[1]>.75&&b[2]<z&&a[2]>cz+.5){const k=(z-cz)/((a[2]+b[2])/2-cz),l=cz===0?0:0,x0=a[0]*k,x1=b[0]*k;if(x>x0-.12&&x<x1+.12)p+=5;}return p;};
 const kc=(n===1?0:n===2?1.10:n===3?.98:n===4?.80:n===5?.66:n===6?.56:.48)*(W>H?1.45:1);let best=null;for(let cx=-1;cx<=1.01;cx+=.1)for(let dz=-.5;dz<=.51;dz+=.1){const P=[];let c=Math.abs(cx-(n===1?X:X*.4))*1.3+Math.abs(dz)*1.2;for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*kc,z0=Z+dz+(n===3&&i===1?.30:n>3?(i%2?.28:0):0);let b=null;for(const e of[0,.2,-.2,.4]){const q=dung_(x,z0+e)+Math.abs(e)*2;if(!b||q<b[0])b=[q,z0+e];}const ria=(b[1]-cz)*W/2/f*.98-.36;if(Math.abs(x)>ria)c+=(Math.abs(x)-ria)*14;c+=b[0];P.push({x,z:b[1]});}if(!best||c<best[0])best=[c,P];}
 // khoảng đi ngang được
 return best[1].map(p=>{const di_=s=>{let d=0;while(d<1.5&&dung_(p.x+s*(d+.1),p.z,.2)<.5)d+=.1;return p.x+s*d;};const ria=(p.z-cz)*W/2/f*.9-.30;return{...p,tr:Math.min(p.x,Math.max(-ria,di_(-1))),ph:Math.max(p.x,Math.min(ria,di_(1)))};});}
const CANH_={};function layCanh(id,b){const k=id+':'+b;if(CANH_[k]){CANH_[k].dung_=performance.now();return CANH_[k];}const L=Object.entries(CANH_);if(L.length>=3){const[x,S]=L.sort((a,b)=>a[1].dung_-b[1].dung_)[0],g=S.P.g;for(const q of[S.P.tC,S.P.tN,S.P.tA])g.deleteTexture(q);g.deleteFramebuffer(S.P.fb);g.deleteVertexArray(S.P.vao);g.deleteProgram(S.P.p);g.deleteProgram(S.P.e);delete CANH_[x];}const S=moCanh(id,b);S.dung_=performance.now();return CANH_[k]=S;}
const hopCanh={};function choCua(id,n){const k=id+n+(W>H?'_ngang':'');if(hopCanh[k])return hopCanh[k];
 // Vi tri dung tinh mot lan roi nho o trinh duyet: load lai trang khong dung lai hinh hoc ca canh (viec nang nhat luc mo trang).
 try{const nho=JSON.parse(localStorage.getItem('choCua3')||'{}');if(nho[k])return hopCanh[k]=nho[k];
 const D=KHO[id];let L;if(D.luoi)L=D.luoi();else{L=new Luoi();if(!L_||!L_.hoa){L_=L_||{};L_.hoa=L_.hoa||(R=>[...Array(34)].map(()=>[R(),R(),R(),R()]))(sr(77));}D.dung(L,D.buoi[0]);}
 const Q=choDung({...D,vat:L.b},n);nho[k]=Q;try{localStorage.setItem('choCua3',JSON.stringify(nho))}catch{}return hopCanh[k]=Q;
 }catch{const D=KHO[id];let L;if(D.luoi)L=D.luoi();else{L=new Luoi();D.dung(L,D.buoi[0]);}return hopCanh[k]=choDung({...D,vat:L.b},n);}}
const PHAN=(s,max=24)=>{const w=String(s||'').split(/\s+/).filter(Boolean),D=[];let l='';for(const x of w){if(l&&(l+' '+x).length>max){D.push(l);l=x;}else l=l?l+' '+x:x;}if(l)D.push(l);const R=[];let i=0;while(i<D.length){const con=D.length-i;R.push(D.slice(i,i+(con===3?3:2)).join('|'));i+=con===3?3:2;}return R;};
// ai là người đeo kính trong câu kể: người được nhắc gần nhất trước chữ "đeo kính"
function aiDeo(s,T,ke){const f=x=>x.normalize('NFC').toLowerCase().replace(/[^\p{L}\d]+/gu,' ').trim(),m=(' '+f(s)).match(/^(.*?) (đeo|mang) (cặp )?kính( |$)/);if(!m)return null;let r=null,i=-1;for(const t of T)for(const q of t===ke?['tôi','mình',f(t)]:[f(t),f(t).split(' ')[0]]){const k=(m[1]+' ').lastIndexOf(' '+q+' ');if(k>i){i=k;r=t;}}return r;}
const LAY=x=>{const o={};for(const k of['do','doc','kinh','non'])if(x[k]!==undefined)o[k]=x[k];return o;};
// Cử chỉ theo cảm xúc + hành động nhắc trong lời thoại: người nói không đứng im như tranh.
const CU_CAM={het:['giơ tay','vỗ tay'],ngac:['giật mình','che miệng'],gian:['chống nạnh','chỉ tay'],vua:['chống nạnh','chỉ tay'],cuoi:['che miệng','vỗ tay'],buon:['thở dài','cúi chào'],khoc:['lau nước mắt','che miệng'],lanh:['khoanh tay','chỉ tay'],n:['đưa tay','gật đầu']};
const CU_LOI=[['khiên lửa',/khiên lửa/],['mưa lửa',/mưa lửa/],['vung kiếm',/kiếm gió|vung kiếm|chém xuống|chém cả|chém hết/],
['xoay kiếm',/xoay kiếm/],['thở dốc',/thở dốc|thở hổn hển/],['lao tới',/lao tới|lao vào/],['lùi tránh',/lùi lại|lùi tránh/],
['che cặp',/che cặp/],['đưa ô',/đưa ô|cầm ô|che ô/],['tô màu',/tô màu|tô cho/],['xoay vòng',/xoay một vòng|xoay vòng/],
['bước ra tranh',/bước ra khỏi (bản vẽ|tranh|giấy)/],['đọc sách',/cầm sách|đọc sách|mở sách/],['dội nước',/dội nước|dội lên đầu|múc gáo/],['kỳ lưng',/kỳ lưng|chà lưng/],['quấn khăn',/quấn khăn|trùm khăn/],['chui chăn',/chui (vào )?chăn|đắp chăn/],['ngửi áo',/ngửi (cổ )?áo|ngửi ngửi/],['hít hà',/hít hà/],['ôm vai',/ôm vai|khoác vai/],['đeo cặp',/đeo cặp|khoác cặp/],['chống nạnh',/chống nạnh/],['run',/run cầm cập|run rẩy|đứng run/],['vẫy tay',/vẫy tay|ngoái lại vẫy/],['quét sân',/quét sân|quét nhà|phụ .* quét/],['đạp xe',/đạp xe|tập xe|đi xe đạp/],['thả diều',/thả diều|chơi diều/],['gánh',/gánh hàng|gánh nước|quang gánh/],['bê bát',/bưng bát|bê bát|cầm bát|múc chè|rót nước/],['ăn',/ăn chè|ăn khoai|ăn cơm|ăn bánh|ăn đi|uống nước/],['cúi nhặt',/nhặt|cúi xuống|vớt lên/],['đứng dậy',/đứng dậy|đứng lên|bật dậy/],['ngồi',/ngồi xuống|ngồi đây|ngồi đi|ngồi cạnh/],['rót nước',/rót nước|rót trà|pha trà|pha nước/],['khuấy nồi',/khuấy|đun nước|nấu chè|nấu cơm|nấu canh|nấu cháo/],['thổi lửa',/thổi lửa|nhóm bếp|nhóm lửa/],['rửa bát',/rửa bát|rửa chén|rửa rau/],['giặt đồ',/giặt đồ|giặt quần áo|giặt áo/],['tưới cây',/tưới cây|tưới rau|tưới hoa/],['câu cá',/câu cá|ngồi câu/],['chẻ củi',/chẻ củi|bổ củi|chặt củi/],['tắm',/đi tắm|ngồi tắm|tắm rửa/],['bưng mâm',/bưng mâm|bê mâm|dọn mâm/],['đưa tay',/đưa đây|đưa cho|đưa đài|bật đài|bật thử|bật lên|mở đài|vặn|thay pin|lắp pin|đóng cửa|đóng chặt|chốt cửa|khóa cửa|cửa nhà tắm|cửa phòng tắm|thắp đèn|cầm rổ|bưng|trao|đắp khăn|đắp chăn|vuốt tóc|xoa đầu|kéo tay/],['làm việc',/gom quần áo|gom đồ|gom áo|gom ngay|gom đây|phụ .* một tay|nấu|dọn|rửa|nhóm bếp|thổi lửa|thổi nhẹ|nướng|nhặt rau|phơi|giặt|chẻ củi|xếp khoai|dắt xe/],['chỉ tay',/kia kìa|chỉ tay|nhìn kìa|đấy đấy/],['ôm',/ôm đài|ôm lấy|ôm chầm|ôm vào|ôm bố|ôm mẹ|nắm tay/],['vẫy tay',/tạm biệt|vẫy tay/],['nhảy mừng',/reo lên|nhảy lên|tỉnh rồi|kêu rồi/],['bước tới',/chạy vào nhà|chạy ra sân|chạy theo|bước vào|đi vào|ra đóng|vào đóng/],
['làm việc',/đang hàn|hàn khung|tia lửa|đang sơn|sơn lại|đang mài|mài gỉ|vặn ốc|siết ốc|sửa máy|sửa chữa|lắp ráp|tháo lắp|đóng đinh|khoan|cưa gỗ|chèo thuyền|chèo đò|lái phà|lái thuyền|kiểm tra máy|đang sửa|đang lắp|đang làm/],
['leo thang',/leo thang|trèo thang|leo lên|trèo lên|leo cây|trèo cây/],
['đưa tay',/bám lan can|vịn lan can|bám vào|giữ chặt|giữ ô|giữ cho/],
['bưng mâm',/mang hộp|bưng hộp|xách hộp|ôm hộp|cầm hộp|mang cơm|đưa cơm/]];
// Ai diễn động từ trong lời: người được gọi tên/mệnh lệnh trong câu thì người đó diễn,
// không phải người nói. Trả {cu, ai} hoặc null.
const hanhDongLoi=(loi,aiNoi,P)=>{const s=loiHienTai(loi),m=CU_LOI.find(([,r])=>r.test(s));if(!m)return null;let ai=aiNoi;for(const ten of Object.keys(P)){if(ten===aiNoi)continue;const t=bo(ten);if(new RegExp('(^|[,\\s])'+t+'([,\\s]|$)').test(s)){ai=ten;break;}}return{cu:m[0],ai};};
const cuTheoCam=(e,loi,dem)=>{const s=loiHienTai(loi),m=CU_LOI.find(([,r])=>r.test(s));if(m)return[m[0]];const L=CU_CAM[e]||CU_CAM.n;return[L[dem%L.length]];};
const PHAN_UNG={het:['gật đầu','che miệng'],ngac:['che miệng','giật mình'],gian:['lắc đầu','gật đầu'],vua:['che miệng','lắc đầu'],cuoi:['gật đầu','che miệng'],buon:['gật đầu','thở dài'],khoc:['che miệng','gật đầu'],lanh:['gật đầu','suy nghĩ'],n:['gật đầu','suy nghĩ']};
function dungKB(kb,dai){KB_=kb;const kinh={},non={};const tl={canh:[],shots:[],noi:[],am:[],phude:[],nguoi:[]};let t=0;const am=(t,ten,to=1)=>tl.am.push({t:Math.max(0,t),ten,to}),ke=kb.kieu==='ke';
 kb.canh.forEach((c,ci)=>{if(c.id==='cong_truong'&&/mưa/.test((kb.ten||'')+' '+c.muc.map(x=>(x.tx||'')+' '+(x.hien||'')).join(' ')))c.id='cong_truong_mua';
 const t0=t,P={},D=KHO[c.id],nhom=ke?null:c.ds.filter(a=>!(VAI[kb.vai[a]]||{}).thu).slice(0,8),thuDs=c.ds.filter(a=>(VAI[kb.vai[a]]||{}).thu),thuEv=[],QUE=/^(me|bo|ba|ong|me_ngheo)$/,maXa=c.ds.find(a=>{const n=NHA[kb.vai[a]];return n&&n!==c.id&&!QUE.test(kb.vai[a])&&c.muc.some(x=>(x.ten===a||x.ai===a)&&DTHOAI(x));}),goi=c.muc.some(x=>(x.cu||[]).includes('gọi điện')||(x.nguoi||[]).some(p=>p.cu.includes('gọi điện')))||c.muc.some(x=>x.hien&&/gọi điện|a ?lô|gọi video/i.test(x.hien)),coQ=c.ds.some(a=>QUE.test(kb.vai[a])),haiNoi=c.hai&&c.hai.id!==c.id?c.hai:goi&&coQ&&c.ds.some(a=>!QUE.test(kb.vai[a]))&&!/que|dong|nha_tranh/.test(c.id)?{id:'nha_que_trong'}:!ke&&maXa&&c.ds.length>1?{id:NHA[kb.vai[maXa]]}:null,benB=a=>!!haiNoi&&(c.hai&&c.hai.id!==c.id?(coQ?QUE.test(kb.vai[a]):a!==c.ds[0]):maXa&&haiNoi.id!=='nha_que_trong'?a===maXa:QUE.test(kb.vai[a]));const them=(a,x)=>{if(P[a])return P[a];let vid=kb.vai[a]||'nam';const goc=VAI[vid]||VAI.nam;
  if(!goc.thu){const trung=Object.keys(kb.vai).filter(t=>t!==a&&kb.vai[t]===vid);const idx=Object.keys(kb.vai).indexOf(a);
   if(trung.length&&idx>Object.keys(kb.vai).findIndex(t=>kb.vai[t]===vid)){const n=trung.filter(t=>Object.keys(kb.vai).indexOf(t)<idx).length;const mauAo=['#c85a3a','#3a7ac8','#4c9a6a','#9a6ac8','#d8a03a','#3aa8a0','#c84a7a','#6a7a3a'],mauToc=[['#281d24','#110d18'],['#5a3828','#2c1a1c'],['#6a4226','#3a2418'],['#3a3238','#1e1824']];
    vid=vid+'__'+a.replace(/[^\p{L}\d]+/gu,'_');if(!VAI[vid])VAI[vid]={...goc,id:vid,ao:[mauAo[(n+idx)%mauAo.length],goc.ao?goc.ao[1]:'#2a1a5a'],quan:[mauAo[(n+idx+3)%mauAo.length],goc.quan?goc.quan[1]:'#2a1a5a'],toc:goc.nu?[1,3,1,3][n%4]:[0,5,0,5][n%4],toc_:mauToc[(n+idx)%4],bung:[-.04,.08,0,.13,-.02][n%5],mat:{...(goc.mat||{}),kinh:n%3===1?1:(goc.mat||{}).kinh}};}}
  const tuoi=kb.tuoi[a],sc=goc.thu?(goc.sc||1):(caoTheoTuoi(tuoi,goc.nu)??caoNhom(tuoiVai(a,vid),goc.nu));
  return P[a]={ten:a,vat:[],kinhT:[[-1,kinh[a]||0]],nonT:[[-1,non[a]||0]],ben:benB(a)?1:0,vai:vid,sc,tuoi,s:(a.length*7+a.charCodeAt(0)*3+ci)%19,ev:[],mat:[],hien:[],di:[],noi:[],...x};};
  const xepNhom=L=>{if(haiNoi&&L.length>1&&L.some(a=>benB(a))&&L.some(a=>!benB(a))){xepNhom(L.filter(benB));xepNhom(L.filter(a=>!benB(a)));return;}const n=Math.min(8,L.length),Q=choCua(L.length&&benB(L[0])?haiNoi.id:c.id,Math.max(n,3));L.slice(0,8).forEach((a,i)=>{them(a);if(P[a].cho)return;const da=Object.values(P).filter(q=>q.cho&&q.ben===P[a].ben);let q=Q[i]||Q[0];if(da.some(d=>Math.abs(d.cho.x-q.x)<.55&&Math.abs(d.cho.z-q.z)<.4)){const trong=Q.filter(u=>!da.some(d=>Math.abs(d.cho.x-u.x)<.55&&Math.abs(d.cho.z-u.z)<.4));if(trong.length)q=trong.sort((u,v)=>Math.abs(u.x-q.x)-Math.abs(v.x-q.x))[0];}P[a].cho={...q};P[a].cho0={...q};P[a].huong=q.x<-.05?-.52:q.x>.05?.52:0;});};
  const vaoSau=new Set(c.muc.filter(x=>x.k==='vao').map(x=>x.ten));if(!ke){xepNhom(nhom);nhom.forEach(a=>{if(!vaoSau.has(a))P[a].hien.push([t0,1e9]);});}thuDs.forEach(ten=>am(t0+.35,TIENG_THU[(VAI[kb.vai[ten]]||{}).thu]||'heo_un',.7));
  const shot=(a,b,x)=>{const s={t0:a,t1:b,ci,...x};tl.shots.push(s);return s;},cu=(a,t,g,cat)=>{const p=P[a];if(!p)return;if(g.do!==undefined||cat)p.vat.push([t,g.do||null,g.doc,cat]);if(g.kinh)p.kinhT.push([t,kinh[a]=g.kinh]);if(g.non)p.nonT.push([t,non[a]=g.non]);if(g.cu&&g.cu.length||cat){const le=p.ev[p.ev.length-1];if(le&&Math.abs(le.t-t)<.01&&g.cu&&g.cu.length)le.cu=[...new Set([...le.cu,...g.cu])];else p.ev.push({t,cu:g.cu||[],cat});}if(g.e)p.mat.push([t,g.e]);};
  let dem=0,truoc='',cuoiKe=null;t+=.12;const co_=()=>Object.values(P).filter(p=>p.hien.some(([a,b])=>a<=t+.01&&b>t));
  // LUẬT ĐI CÓ MỤC ĐÍCH (Tom 30/12): chỉ di chuyển khi kịch bản/lời thoại ghi rõ
  // đi tới người/vật/cửa/bếp/sân, vào/ra cảnh, đuổi theo, tránh mưa. Không mục
  // đích thì đứng/ngồi yên tại chỗ. Đi một lần tới đích rồi ở yên vị trí mới,
  // tuyệt đối không đi qua đi lại, không bước tới-lui mỗi câu, không nhảy ngược về.
  const KIN=[['mẹ','me'],['bố','bo'],['cha','bo'],['bà','ba'],['ông','ong'],['chú','chu_hang_xom'],['cô','co_hang_xom'],['dì','di_ghe'],['bác','chu_hang_xom']];
  const nguoiDich=(p,tx)=>{const s=bo(tx||'');
    for(const q of Object.values(P))if(q.ten!==p.ten&&q.cho&&q.ben===p.ben&&coTu(s,bo(q.ten)))return q;
    for(const[w,v]of KIN)if(coTu(s,w)){const q=Object.values(P).find(q=>q.ten!==p.ten&&q.cho&&q.ben===p.ben&&q.vai===v);if(q)return q;}
    return null;};
  // hành động lên người khác (ôm/kỳ lưng/dội nước/ôm vai): bước tới đúng người đích rồi diễn, ở yên đó
  const toiDich=(p,cu,tx,t)=>{const hd=(cu||[]).find(k=>['ôm','kỳ lưng','dội nước','ôm vai'].includes(k));if(!hd||!p||!p.cho)return;
    let b=nguoiDich(p,tx);
    if(!b){const khac=Object.values(P).filter(q=>q.ten!==p.ten&&q.cho&&q.hien.length&&q.ben===p.ben);
      b=khac.find(q=>q.ev.some(e=>(e.cu||[]).some(k=>['tắm','run','ngồi','chui chăn'].includes(k))))||khac.sort((a,z)=>((VAI[a.vai]||{}).sc||1)-((VAI[z.vai]||{}).sc||1))[0];}
    if(!b)return;const sg=p.cho.x<b.cho.x?-1:1,x1o=b.cho.x+sg*(hd==='ôm'?.62:.58);
    if(Math.abs(x1o-p.cho.x)>=.18){p.di.push({t,d:.9,x0:p.cho.x,x1:x1o,dich:'tới '+hd+' '+b.ten,het:t+.9});p.cho.x=x1o;}
    (p.huongT=p.huongT||[]).push([t+.9,sg*1.15]);p.huong=sg*1.15;(b.huongT=b.huongT||[]).push([t+.9,-sg*.8]);b.huong=-sg*.8;
    if(hd==='ôm')b.ev.push({t:t+.5,cu:['ôm']});};
  const dichDi=(p,tx,cu,goi)=>{
    if(!p||!p.cho)return null;
    const s=bo(tx||''),coCu=(cu||[]).some(k=>['đi','chạy','bước tới','đi vào','lao tới','lùi tránh'].includes(k));
    const dongTu=/(lao tới|lao vào|lùi lại|lùi tránh|chạy đi|chạy mất|chui vào chăn|ngồi cạnh|quấn khăn ngồi|chạy ra ngõ|đeo cặp chạy|bước tới|bước lại gần|tiến lại|đi tới|đi lại gần|chạy tới|chạy lại|chạy theo|đuổi theo|chạy vào|chạy ra|bước vào|bước ra|đi vào|đi ra|vào nhà|ra sân|ra đóng|vào đóng|tới cho|tới ngồi cạnh|ngồi cạnh|bưng[^,]*tới|mang[^,]*tới|đưa[^,]*tới|tránh mưa|rời đi|bỏ đi|đi khỏi|đội mưa|lên đường|đi bộ|cuốc bộ|đi mãi|bước đi)/.test(s);
    if(!dongTu&&!coCu)return null;
    if(!s&&coCu){ // kịch bản cũ chỉ ghi cử chỉ: bước tới = tới người gần nhất, đi/chạy trần thì đứng yên
      if(!(cu||[]).includes('bước tới'))return null;
      const q=Object.values(P).filter(q=>q.ten!==p.ten&&q.cho&&q.ben===p.ben).sort((a,b)=>Math.abs(a.cho.x-p.cho.x)-Math.abs(b.cho.x-p.cho.x))[0];
      return q?{x:q.cho.x+(p.cho.x<q.cho.x?-.58:.58),dich:'tới '+q.ten,nguoi:q}:null;}
    if(!dongTu)return null; // chữ trong ngoặc không có động từ đi thật (vd "cầm áo vào ngực") thì không đi
    if(/(lùi lại|lùi tránh)/.test(s)){const kh=Object.values(P).filter(z=>z.ten!==p.ten&&z.cho&&z.ben===p.ben)
      .sort((a,b)=>Math.abs(a.cho.x-p.cho.x)-Math.abs(b.cho.x-p.cho.x))[0];
      const sg=kh?(p.cho.x<kh.cho.x?-1:1):(p.cho.ph?-1:1);
      return{x:Math.max(p.cho.tr,Math.min(p.cho.ph,p.cho.x+sg*.55)),dich:'lùi tránh',nguoi:kh};}
    const q=nguoiDich(p,s);
    if(/(ngồi cạnh|chui vào chăn cạnh|quấn khăn ngồi cạnh)/.test(s)&&!q){const khac=Object.values(P).filter(z=>z.ten!==p.ten&&z.cho&&z.ben===p.ben).sort((a,b)=>Math.abs(a.cho.x-p.cho.x)-Math.abs(b.cho.x-p.cho.x));const m=khac[0];return m?{x:m.cho.x+(p.cho.x<m.cho.x?-.58:.58),dich:'ngồi cạnh '+m.ten,nguoi:m}:null;}
    if(q&&!/(cửa sổ|cửa|cổng|bếp|sân)(\s|,|$)/.test(s.split(q.ten.toLowerCase())[0].slice(-24)))
      return{x:q.cho.x+(p.cho.x<q.cho.x?-.58:.58),dich:'tới '+q.ten,nguoi:q};
    if(coTu(s,'cửa sổ')||coTu(s,'cửa')||coTu(s,'cổng'))return{x:p.cho.x<0?p.cho.tr+.12:p.cho.ph-.12,dich:'tới cửa'};
    if(coTu(s,'bếp'))return{x:p.cho.tr+.25,dich:'tới bếp'};
    if(coTu(s,'sân')&&/(chạy|bước|đi|ra)/.test(s))return{x:p.cho.x<0?p.cho.tr+.3:p.cho.ph-.3,dich:'ra sân'};
    if(/(ngõ|cổng|đường|chợ|trường|giếng|bờ ao|bờ đê|bến)/.test(s)&&/(chạy|bước|đi|ra|tới|về)/.test(s))return{x:p.cho.x<0?p.cho.tr+.25:p.cho.ph-.25,dich:'ra ngõ'};
    if(/(vào nhà|vào trong|tránh mưa|chạy vào|đi vào nhà)/.test(s)){
      const khac=Object.values(P).filter(z=>z.ten!==p.ten&&z.cho&&z.ben===p.ben);
      if(khac.length){const cx=khac.reduce((a,z)=>a+z.cho.x,0)/khac.length;return{x:cx,dich:'vào nhà'};}
      return{x:0,dich:'vào nhà'};}
    if(/(theo|đuổi)/.test(s)){
      const khac=Object.values(P).filter(z=>z.ten!==p.ten&&z.cho&&z.ben===p.ben);
      const m=khac.find(z=>z.di.length&&z.di[z.di.length-1].t>t-6)||khac[0];
      return m?{x:m.cho.x+(p.cho.x<m.cho.x?-.58:.58),dich:'theo '+m.ten,nguoi:m}:null;}
    if(/(chạy đi|chạy mất|rời đi|bỏ đi|đi khỏi|đi ra ngoài|bước ra)/.test(s)){const kh=Object.values(P).filter(z=>z.ten!==p.ten&&z.cho);const sg=kh.length&&kh.reduce((a,z)=>a+z.cho.x,0)/kh.length>p.cho.x?-1:1;return{ra:1,x:p.cho.x+sg*2.1,dich:'rời đi'};}
    if(/(bước vào|đi vào|chạy vào|đội mưa)/.test(s))return{vao:1,x:p.cho.x,dich:'bước vào'};
    if(/(lên đường|đi bộ|cuốc bộ|đi mãi|bước đi)/.test(s)){const kh=Object.values(P).filter(z=>z.ten!==p.ten&&z.cho);const sg=kh.length&&kh.reduce((a,z)=>a+z.cho.x,0)/kh.length>p.cho.x?-1:1;return{ra:1,x:p.cho.x+sg*2.1,dich:'lên đường'};}
    if(/(lao tới|lao vào|bước tới|bước lại gần|tiến lại|đi tới|chạy tới|chạy lại|ngồi cạnh|tới cho)/.test(s)){
      const khac=Object.values(P).filter(z=>z.ten!==p.ten&&z.cho&&z.ben===p.ben).sort((a,b)=>Math.abs(a.cho.x-p.cho.x)-Math.abs(b.cho.x-p.cho.x));
      const m=goi&&goi.ten!==p.ten&&goi.cho?goi:khac[0];const kc=/lao/.test(s)?.90:.58;return m?{x:m.cho.x+(p.cho.x<m.cho.x?-kc:kc),dich:'tới '+m.ten,nguoi:m}:null;}
    return null;};
  const diCoMucDich=(p,t,d,tx,cu,goi)=>{
    const D=dichDi(p,tx,cu,goi);if(!D)return false;
    const chay=/chạy|đuổi|lao/.test(bo(tx||''))||(cu||[]).some(k=>['chạy','lao tới'].includes(k));
    let x0=p.cho.x,x1=D.x;
    const vaoCanh=D.vao||(/(bước vào|đội mưa)/.test(bo(tx||''))&&t-t0<3);
    if(vaoCanh){const sg=(D.vao?p.cho.x:x1)<0?-1:1;x0=x1+sg*1.9;if(D.vao)x1=p.cho.x;
      p.hien=p.hien.map(([a,b,c])=>a<=t&&b>t?[t,b,c]:[a,b,c]);}
    if(!D.ra){x1=Math.max(p.cho.tr,Math.min(p.cho.ph,x1));
      const khac=Object.values(P).filter(z=>z.ten!==p.ten&&z.cho&&z.ben===p.ben);
      if(khac.some(z=>Math.abs(z.cho.x-x1)<.62)){let best=x1,bs=-1e9;
        for(let o=-.6;o<=.61;o+=.07){const cx=Math.max(p.cho.tr,Math.min(p.cho.ph,x1+o));
          const md=Math.min(...khac.map(z=>Math.abs(z.cho.x-cx))),sc=(Math.abs(cx-x0)<.3&&Math.abs(x1-x0)>=.3)?-1e9:md>=.60?10-Math.abs(o):md-Math.abs(o);
          if(sc>bs){bs=sc;best=cx;}}
        x1=best;}}
    const dist=Math.abs(x1-x0);
    if(!vaoCanh&&dist<.18){if(!chay)return false;x0=x1+(x1<0?.85:-.85);} // đã ở đúng đích rồi thì đứng yên, trừ chạy tới phải thấy chạy
    const dur=vaoCanh?1.6:Math.max(.8,Math.min(Math.max(d,.8),dist/(chay?1.35:.72)));
    p.di.push({t,d:dur,x0,x1,chay,dich:D.dich,het:t+dur});
    if(D.ra)p.hien=p.hien.map(([a,b,c])=>a<=t&&b>t?[a,t+dur,c]:[a,b,c]);
    p.cho.x=x1; // ở yên vị trí mới cho tới khi kịch bản bảo đi tiếp
    const face=D.nguoi?(x1<D.nguoi.cho.x?-.52:.52):(x1>x0?-.52:.52);
    (p.huongT=p.huongT||[]).push([t+dur,face]);p.huong=face;
    for(let k=0;k*.42<dur;k++)am(t+k*(chay?.26:.42),'buoc',.6);
    return true;};

  const choThoai=(x,i)=>{for(let j=i+1;j<c.muc.length;j++){const y=c.muc[j];if(y.i!==undefined)return y;if(y.k==='ket'||y.k==='xoay'||y.k==='chu')return null;}return null;};
  if(ci&&!c.noi)am(t0-.05,'vut_nhe',.6);
  let bang=null,lam=[],lamCho=[],lastAi=null,lastLam=null;
  c.muc.forEach((x,i)=>{const d=x.i!==undefined?dai[x.i]:0,nghi=ke?.16:.24;
   if(x.k==='thu'){thuEv.push({t:t+.15,ten:x.ten,hd:x.hd,neo:x.neo||lastLam||lastAi||c.ds.find(a=>a!==x.ten&&!(VAI[kb.vai[a]]||{}).thu)});if(x.keu)am(t+.2,TIENG_THU[(VAI[kb.vai[x.ten]]||{}).thu]||'heo_un',.9);return;}
   if(x.k==='lam'){lastLam=x.ten;if(!ke){if(!P[x.ten]){them(x.ten);}const y=choThoai(x,i);if(y&&(x.cu||[]).length&&!(x.cu||[]).includes('tát')){lamCho.push({ten:x.ten,cu:x.cu,do:x.do,doc:x.doc,e:x.e,tx:x.tx});return;}cu(x.ten,t+(x.cung?.15:0),{...LAY(x),e:x.e,cu:x.cu});if(!P[x.ten].cho)xepNhom([x.ten]);diCoMucDich(P[x.ten],t,1.6,x.tx,x.cu);if((x.cu||[]).includes('đưa tay')&&x.do&&P[x.ten].cho){const b=Object.values(P).find(q=>q.ten!==x.ten&&q.cho&&q.hien.length&&q.ben===P[x.ten].ben);if(b){b.vat.push([t+.65,x.do,x.doc]);P[x.ten].vat.push([t+.65,null]);b.ev.push({t:t+.55,cu:['đưa tay']});}}{const hdDich=(x.cu||[]).find(k=>['ôm','kỳ lưng','dội nước','ôm vai'].includes(k));if(hdDich&&P[x.ten].cho){const b=nguoiDich(P[x.ten],x.tx)||Object.values(P).find(p=>p.ten!==x.ten&&p.cho&&p.hien.length&&p.ben===P[x.ten].ben);if(b){const p=P[x.ten],s=p.cho.x<b.cho.x?-1:1;const x1o=b.cho.x+s*(hdDich==='ôm'?.62:.80);if(Math.abs(x1o-p.cho.x)>=.18){p.di.push({t,d:.9,x0:p.cho.x,x1:x1o,dich:'tới '+hdDich+' '+b.ten,het:t+.9});p.cho.x=x1o;}(p.huongT=p.huongT||[]).push([t+.9,s*1.15]);p.huong=s*1.15;(b.huongT=b.huongT||[]).push([t+.9,-s*.8]);b.huong=-s*.8;if(hdDich==='ôm')b.ev.push({t:t+.5,cu:['ôm']});if(hdDich==='kỳ lưng'||hdDich==='dội nước')b.ev.push({t:t+.5,cu:['run']});}}}if((x.cu||[]).includes('tát'))am(t+.2,'dau',1.2);{const e=x.cung?.9:1.3;shot(t,t+e,{k:(x.cu||[]).some(k=>['nhảy mừng','giơ tay','quỳ','đi','chạy','lao tới','nhảy chém','mưa lửa','vung kiếm','xoay kiếm','khiên lửa','xoay vòng','bước ra tranh'].includes(k))?'rong':'can',ai:[x.ten],rung:(x.cu||[]).includes('nhảy chém')?.7:0});t+=e;}}else lam.push(x);return;}
   if(x.k==='vao'){if(P[x.ten]){const p=P[x.ten],s=p.cho.x<0?-1:1;p.hien.push([t,1e9]);p.di.push({t,d:1.7,x0:p.cho.x+s*1.9,x1:p.cho.x,dich:'vào cảnh',het:t+1.7});cu(x.ten,t+1.5,{...LAY(x),e:x.e,cu:x.cu});for(let k=0;k<4;k++)am(t+.2+k*.4,'buoc',.7);const e=choThoai(x,i)?1.5:1.9;shot(t,t+e,{k:'rong'});t+=e;dem++;}return;}
   if(x.k==='ra'){if(P[x.ten]){const p=P[x.ten],s=p.cho.x<0?-1:1;p.di.push({t,d:1.9,x0:p.cho.x,x1:p.cho.x+s*2.1,dich:'rời cảnh',het:t+1.9});p.cho.x=p.cho.x+s*2.1;p.hien[p.hien.length-1][1]=t+1.9;shot(t,t+1.7,{k:'rong'});t+=1.7;}return;}
   if(x.k==='tieng'){const s=bo(x.s||'');const DS=[[/nước dội|dội nước|nước ào|tắm|gáo nước|nước chảy|suối|sông/,['nuoc',.9]],[/gió|bão/,['vut',.7]],[/bếp lửa|lửa nổ|tí tách/,['bep_lua',.8]],[/đồng hồ|tích tắc/,['dong_ho',.8]],[/gà gáy/,['ga_gay',.9]],[/gà/,['ga_cuc',.8]],[/chim/,['chim_hot',.8]],[/chó|sủa/,['cho_sua',.8]],[/mèo/,['meo_keu',.8]],[/chuông/,['ting',.8]],[/cửa/,['dong_cua',.7]],[/mưa/,['mua_roi',.8]],[/kêu oai oái|kêu la/,['vut_nhe',.5]],[/kiếm|khiên/,['dau',1.15]],[/nổ|bùng/,['tram',1.3]],[/giấy|sột soạt/,['giay',.95]],[/lửa/,['bep_lua',.9]]];let da=0;for(const[re,[ten,to]]of DS)if(re.test(s)){am(t+da*.35,ten,to);da++;}if(!da)am(t,'vut_nhe',.6);
    if(c.id==='san_dau_nui'){const ds2=Object.values(P).filter(p=>p.cho&&p.hien.length);
     const ks=ds2.find(p=>p.vai==='kiem_si')||ds2[0],ps=ds2.find(p=>p!==ks);
     if(/kiếm|khiên/.test(s)){if(ks)ks.ev.push({t:t+.05,cu:['vung kiếm']});
      if(ps)ps.ev.push({t:t+.05,cu:['khiên lửa']});
      if(ks)ks.ev.push({t:t+.12,cu:['tia lửa']});}
     if(/nổ|bùng/.test(s)){if(ps)ps.ev.push({t:t+.05,cu:['tia lửa']});
      if(ks)ks.ev.push({t:t+.05,cu:['nhảy chém']});}
     shot(t,t+.9,{k:'rong',rung:/nổ|bùng/.test(s)?1:.55});t+=.9;return;}
    shot(t,t+.9,{k:'rong'});t+=.9;return;}
   if(x.k==='bang'){bang=x;x.t=t;am(t,'giay',1);return;}if(x.k==='hang'){x.b.hien=x.b.hien||[];x.b.hien[x.j]=t+.1;am(t+.1,'tach',.8);const y=c.muc[i+1];if(!y||y.i===undefined&&y.k!=='hang'){shot(t,t+1.1,{k:'bang',b:x.b});t+=1.1;}return;}
   if(x.k==='chu'||x.k==='nghi'){const L=x.k==='nghi'?`“${x.s}”`:x.s;if(bang){shot(t,t+1.5,{k:'bang',b:bang,dau:L});am(t,'dau',.8);t+=1.5;return;}shot(t,t+1.8,{k:x.ten&&P[x.ten]?'can':'rong',ai:x.ten?[x.ten]:undefined,chu:L});t+=1.8;return;}
   if(x.k==='xoay'){shot(t,t+1.5,{k:'xoay',chu:x.s});am(t,'vut',1);t+=1.5;return;}
   if(x.k==='ket'){shot(t,t+3.4,{k:'ket',s:x.s});am(t,'ting',.8);t+=3.4;return;}
   if(x.i===undefined||!x.hien)return; // muc la (tieng/chu...) khong co loi doc thi bo qua, khong sap
   // câu có tiếng
   const v=t+(i===0||c.muc.slice(0,i).every(y=>y.i===undefined)?.22:.05),het=v+d+nghi,y0=t;tl.noi.push({t:v,i:x.i});const ph=PHAN(x.hien),tong=ph.reduce((a,p)=>a+p.length+4,0);let q=v;ph.forEach((p,k)=>{const e=k===ph.length-1?v+d+.12:q+d*(p.length+4)/tong;tl.phude.push({t0:q-(k?0:.06),t1:e,s:x.k==='noi'?(k?'':'“')+p+(k===ph.length-1?'”':''):p,noi:x.k==='noi'});q=e;});
   if(x.k==='noi'){lastAi=x.ai;if(!P[x.ai])them(x.ai);const p=P[x.ai];if(!p.cho)xepNhom([x.ai]);if(ke){const ds=[x.ai,...(cuoiKe||[]).map(q=>q.ten).filter(a=>a!==x.ai)];xepNhom([...ds].sort((a,b)=>Object.keys(kb.vai).indexOf(a)-Object.keys(kb.vai).indexOf(b)));ds.forEach(a=>{const q=P[a];if(q&&q.cho)q.hien.push([y0,het+.001,{cho:{...q.cho},huong:q.huong}]);});cuoiKe=ds.map(ten=>({ten,cu:[]}));}p.noi.push([v,v+d]);const e=x.e||doanE(x.hien)||'n';
     let hd=hanhDongLoi(x.hien,x.ai,P);if(hd&&['dội nước','kỳ lưng','tắm'].includes(hd.cu)&&c.id!=='nha_tam_que')hd=null; // nhắc tắm/dội trong thoại ngoài nhà tắm không diễn thật
     const cho=lamCho.splice(0);
     const gCho=[...new Set(cho.filter(lc=>lc.ten===x.ai).flatMap(lc=>lc.cu||[]))];
     const g0=gCho.length?gCho:x.cu&&x.cu.length?x.cu:hd&&hd.ai===x.ai?[hd.cu]:cuTheoCam(e,x.hien,dem),g=[...g0.filter(k=>k!=='nói'),'nói'];
     cu(x.ai,v-.05,{...LAY(x),...(hd&&hd.ai===x.ai&&LAY(x).do===undefined?{do:({'dội nước':'gao_nuoc','rót nước':'am_nuoc','khuấy nồi':'noi_','quét sân':'choi_rom','tưới cây':'xo','xách nước':'xo','bưng mâm':'mam_com_que','bê bát':'bat_che','câu cá':'can_cau','chẻ củi':'riu','gánh':'quang_ganh','đeo cặp':'cap_sach'}[hd.cu]||null)}:{}),e,cu:g});diCoMucDich(p,v,d,x.tx,g0);toiDich(p,g0,x.tx||x.hien,v);
     // hành động trong ngoặc vuông diễn CÙNG lúc câu thoại, kéo dài suốt câu
     for(const lc of cho){if(!P[lc.ten])continue;const q=P[lc.ten];if(lc.ten!==x.ai&&lc.cu&&lc.cu.length)q.ev.push({t:v,cu:lc.cu});if(lc.do!==undefined&&lc.do)q.vat.push([v,lc.do,lc.doc]);diCoMucDich(q,v,d,lc.tx,lc.cu,p);toiDich(q,lc.cu,lc.tx,v);if(lc.cu.includes('đưa tay')&&lc.do&&q.cho){const b=Object.values(P).find(z=>z.ten!==lc.ten&&z.cho&&z.hien.length&&z.ben===q.ben);if(b){const tg=v+Math.min(d*.6,1.6);b.vat.push([tg,lc.do,lc.doc]);q.vat.push([tg,null]);b.ev.push({t:tg-.1,cu:['đưa tay']});}}if(lc.ten!==x.ai)q.ev.push({t:v+d+.15,cu:[]});}
     // động từ nhắc người khác: người đó diễn suốt câu, người nói chỉ tay/đưa tay
     if(hd&&hd.ai!==x.ai&&P[hd.ai]){const q=P[hd.ai];q.ev.push({t:v,cu:[hd.cu]});if(hd.cu==='bước tới'||/(ra đóng|vào đóng|chạy vào nhà|chạy ra sân|chạy theo)/.test(bo(x.hien)))diCoMucDich(q,v,d,x.hien,['bước tới']);q.ev.push({t:v+d+.15,cu:[]});}
     if(g0.some(q=>['đưa ô','đưa tay'].includes(q))&&(LAY(x).do||g0.includes('đưa ô'))&&p.cho){
      const doDua=LAY(x).do||'o',b=Object.values(P).find(q=>q.ten!==x.ai&&q.cho&&q.hien.length&&q.ben===p.ben);
      if(b&&doDua!=='kiem'){const tg=v+Math.min(d*.55,1.5);
       b.vat.push([tg,doDua,null]);p.vat.push([tg,null]);
       b.ev.push({t:tg-.1,cu:[doDua==='o'?'cầm ô':'đưa tay']});}}
     const giu=['vung kiếm','xoay kiếm','nhảy chém','khiên lửa','mưa lửa','lao tới','lùi tránh','thở dốc','thủ thế','che cặp','đưa ô','cầm ô','vẽ tranh','tô màu','xoay vòng','bước ra tranh','đọc sách','gọi điện','quỳ','ngồi','bê bát','ăn','xem điện thoại','làm việc','khoanh tay','đạp xe','thả diều','gánh','quét sân','dội nước','kỳ lưng','quấn khăn','chui chăn','ngửi áo','hít hà','ôm','ôm vai','chống nạnh','run','đeo cặp','rót nước','khuấy nồi','thổi lửa','rửa bát','giặt đồ','tưới cây','câu cá','chẻ củi','tắm','bưng mâm'];
     if(d>2.6&&!hd&&!cho.length&&!giu.includes(g0[0])){const g2=cuTheoCam(e,x.hien,dem+1);p.ev.push({t:v+d*.55,cu:[...g2.filter(k=>k!==g0[0]),'nói']});}
     if(!giu.includes(g0[0]))p.ev.push({t:v+d+.15,cu:[]});
     // người nghe phản ứng + quay nhìn người nói, không đứng im
     const nghe=co_().filter(q=>q.ten!==x.ai&&q.cho&&q.ben===p.ben&&!cho.some(lc=>lc.ten===q.ten)&&!((q.ev[q.ev.length-1]||{}).cu||[]).some(k=>giu.includes(k)));
     nghe.forEach((q,j)=>{const L=PHAN_UNG[e]||PHAN_UNG.n;q.ev.push({t:v+.35+j*.22,cu:[L[(dem+j)%L.length]]});q.mat.push([v+.3,e==='cuoi'?'cuoi':e==='ngac'?'ngac':'n']);(q.nhinT=q.nhinT||[]).push([v+.25,Math.max(-.3,Math.min(.3,(p.cho.x-q.cho.x)*.35))]);q.ev.push({t:v+d+.2,cu:[]});});
     // không bước tới-lui mỗi câu: chỉ đi khi lời/ngoặc vuông có hành động đi thật
     const sl=co_().length;let k=sl>1?(dem===0?'rong':['rong','nhom','trung','nhom'][dem%4]):['rong','trung'][dem%2];if(g0.some(q=>['làm việc','leo thang','chạy','đạp xe','thả diều','gánh','quét sân','chẻ củi','đào đất','vung kiếm','nhảy chém','lao tới'].includes(q)))k=sl>1?'nhom':'rong';if(['khoc','gian'].includes(e)&&dem>0&&dem%3===0)k='can';if(k==='can'&&truoc==='can'+x.ai)k='trung';truoc=k+x.ai;
     if(c.id==='san_dau_nui'){const don=g0.some(q=>['vung kiếm','xoay kiếm','nhảy chém','khiên lửa','mưa lửa','lao tới'].includes(q));
      k=don?(dem%2?'can':'rong'):['trung','can','nhom'][dem%3];}
     else if(c.id==='phong_doc_sach'||c.id==='vuon_sach')k=['nhom','trung','nhom','can'][dem%4];
     else if(c.id==='xuong_ve')k=['nhom','trung','can','nhom'][dem%4];
     else if(c.id==='cong_truong_mua')k=['rong','nhom','trung','nhom'][dem%4];
     if(c.id==='san_dau_nui'&&d>2.3){const m=v+d*.5;shot(y0,m,{k,ai:[x.ai]});shot(m,het,{k:k==='rong'?'can':'rong',ai:[x.ai]});}
     else if(d>4.6&&k!=='can'){const m=v+d*.52;shot(y0,m,{k,ai:[x.ai]});shot(m,het,{k:'trung',ai:[x.ai]});truoc='trung'+x.ai;}else shot(y0,het,{k,ai:[x.ai]});dem++;t=het;
     if(e==='ngac')am(y0,'dau',.6);return;}
   // lời kể
   if(bang&&!x.nguoi&&!x.hinh){shot(y0,het,{k:'bang',b:bang});t=het;return;}bang=null;
   if(x.xoay){shot(y0,Math.min(het,y0+1.5),{k:'xoay',chu:x.xoay});am(y0,'vut',1);if(het>y0+1.6)shot(y0+1.5,het,{k:'rong'});t=het;return;}
   if(x.hinh){shot(y0,het,{k:'hinh',hinh:x.hinh,chu:x.chu,vat:x.vat});am(y0,'ting',.6);t=het;return;}
   if(ke){let N=x.nguoi;if(!N){N=lam.length?lam.map(l=>({...LAY(l),ten:l.ten,e:l.e,cu:l.cu||[]})):cuoiKe&&!/(^|\s)(tôi|mình)(\s|,|\.|$)/i.test(x.hien)&&dem%3?cuoiKe.map(p=>({ten:p.ten,cu:[]})):[{ten:kb.ke||c.ds[0],cu:[]}].filter(p=>p.ten);}lam=[];
     N=N.filter((p,k)=>N.findIndex(q=>q.ten===p.ten)===k).slice(0,3);{const c0=N.find(p=>coTu(bo(x.hien),bo(p.ten)))||N[0];if(c0){if(!N.some(p=>p.do)&&!(c0.cu||[]).some(k=>/điện|ăn|bát|hộ chiếu/.test(k))){const d=doanDo(x.hien);if(d)c0.do=d;}{const d_=aiDeo(x.hien,Object.keys(kb.vai),kb.ke),n_=d_&&N.find(p=>p.ten===d_);if(n_)n_.kinh=1;else if(d_)kinh[d_]=1;}}}const tu=doanC(x.hien),te=doanE(x.hien);N.forEach((p,k)=>{if(!p.cu)p.cu=[];if(!p.cu.length&&k===0&&tu)p.cu=[tu];if(!p.e)p.e=k===0?te||(p.cu.some(q=>/lau nước mắt/.test(q))?'khoc':'n'):te==='cuoi'?'cuoi':'n';});
     const ten=N.map(p=>p.ten),cungNhom=cuoiKe&&cuoiKe.length===N.length&&cuoiKe.every(p=>ten.includes(p.ten));if(!cungNhom)xepNhom([...ten].sort((a,b)=>Object.keys(kb.vai).indexOf(a)-Object.keys(kb.vai).indexOf(b)));else{const g={};ten.forEach(a=>g[a]=P[a].cho);}
     N.forEach(p=>{const q=P[p.ten];const cho={cho:{...q.cho},huong:q.huong};q.hien.push([y0,het+.001,cho]);if(x.vao){const s=q.cho.x<0?-1:1;q.di.push({t:y0,d:Math.min(1.6,Math.max(1.1,(het-y0)*.7)),x0:q.cho.x+s*1.7,x1:q.cho.x,dich:'vào cảnh',het:y0+Math.min(1.6,Math.max(1.1,(het-y0)*.7))});for(let k=0;k<3;k++)am(y0+.2+k*.4,'buoc',.6);}const kn=p.cu.includes('nói');cu(p.ten,y0,{...LAY(p),e:p.e,cu:p.cu.length?p.cu:[]},1);if(kn)q.noi.push([v,v+d]);if(!p.cu.length&&d>1.5)q.ev.push({t:v+.35,cu:[N.length>1&&p===N[0]?'nói':['nói','suy nghĩ','thở dài','gật đầu'][(dem+q.s)%4]]});if(!x.vao)diCoMucDich(q,y0,het-y0,x.hien,p.cu);});
     const e=N[0]&&N[0].e;let k=(c.id==='phong_doc_sach'||c.id==='vuon_sach')&&!x.tia?['nhom','trung','nhom','can'][dem%4]:x.tia?'tia':x.vao||N.some(p=>p.cu.some(k=>['đi','chạy','nhảy mừng','quỳ'].includes(k)))?'rong':dem===0?'rong':N.length>1?['nhom','rong','nhom'][dem%3]:['trung','can','rong','can'][dem%4];if(N.length===1&&['khoc','ngac'].includes(e)&&k==='trung')k='can';if(x.tia){am(y0,'dau',.9);am(y0,'vut',.8);}
     if(d>4.8&&k!=='tia'){const m=v+d*.5;shot(y0,m,{k,ai:ten});shot(m,het,{k:k==='can'?'trung':N.length>1?'nhom':'can',ai:ten});}else shot(y0,het,{k,ai:ten});cuoiKe=N;}
   else{const e=doanE(x.hien),ai=x.ai&&P[x.ai]?x.ai:null,H=co_(),chinh=ai||(H.find(p=>coTu(bo(x.hien),bo(p.ten)))||{}).ten||(kb.ke&&P[kb.ke]&&H.includes(P[kb.ke])?kb.ke:H[0]&&H[0].ten);if(chinh&&!x.ai){const d=doanDo(x.hien);if(d&&!P[chinh].vat.some(q=>q[0]>t-3))cu(chinh,v,{do:d});const d_=aiDeo(x.hien,Object.keys(kb.vai),kb.ke);if(d_)P[d_]?cu(d_,v,{kinh:1}):kinh[d_]=1;}if(chinh){const p=P[chinh],l=p.ev[p.ev.length-1];if(!l||l.t<t-1.4){const g=doanC(x.hien);if(g&&g!=='đi'&&g!=='chạy')cu(chinh,v,{cu:[g],e});else if(e)cu(chinh,v,{e});}}
     let k=dem===0?'rong':H.length>1?['nhom','rong','can'][dem%3]:['trung','rong','can'][dem%3];shot(y0,het,{k,ai:k==='nhom'?undefined:chinh?[chinh]:undefined});}
   dem++;t=het;});
  if(t<t0+1.2){shot(t,t0+1.2,{k:'rong'});t=t0+1.2;}t+=ci===kb.canh.length-1?.5:(kb.canh[ci+1]||{}).noi?.02:.12;tl.shots[tl.shots.length-1].t1=t;tl.shots.find(s=>s.ci===ci).t0=t0;
  for(const p of Object.values(P)){if(ke){const h=p.hien[p.hien.length-1],L=tl.shots[tl.shots.length-1];if(h&&h[1]>=L.t0+.05)h[1]=1e9;const h0=p.hien[0];if(h0&&h0[0]<t0+.2)h0[0]=t0;}p.ev.sort((a,b)=>a.t-b.t);p.mat.sort((a,b)=>a[0]-b[0]);if(!p.ev.length)p.ev.push({t:t0-1,cu:[]});}
  for(const s of tl.shots)if(s.ci===ci&&haiNoi){const a=(s.ai||[]).find(a=>P[a]);s.ben=a&&benB(a)?1:0;if(s.ai)s.ai=s.ai.filter(a=>!P[a]||benB(a)===!!s.ben);}if(haiNoi)for(const p of Object.values(P))if(!p.ev.some(e=>e.cu.includes('gọi điện')))p.ev=[{t:t0-1,cu:['gọi điện']}];else p.ev=p.ev.filter(e=>e.cu.length&&!e.cu.includes('nói'));

  // ---- DÀN CẢNH CHUYÊN + TRẠNG THÁI GIỮ SUỐT CẢNH (Tom 31/12) ----
  // Cảnh tắm: chỉ người tắm (ngồi trong chậu) + người dội/kỳ đứng cạnh cầm gáo,
  // người khác (bà...) không đứng thừa trong nhà tắm, chỉ nghe tiếng ngoài cửa.
  // Cảnh ngủ: người chui chăn + người nằm cạnh NẰM trên giường chăn phủ,
  // người còn lại đứng cạnh giường so le, không đứng hàng ngang.
  // Trạng thái tắm/nằm/chui chăn/quấn khăn/dội/kỳ giữ suốt cảnh: thoại/phản ứng
  // không xoá mất tư thế đang diễn.
  if(!ke&&!haiNoi){
   const coCu=(p,k)=>p.ev.some(e=>(e.cu||[]).includes(k));
   const hienDs=Object.values(P).filter(p=>p.cho&&p.hien.length);
   const datCho=(p,x,z,huong)=>{p.cho={x,z,tr:-1.6,ph:1.6};p.cho0={x,z,tr:-1.6,ph:1.6};p.di=[];p.huong=huong;p.huongT=[[t0,huong]];p.hien=[[t0,1e9]];};
   const canhTam=c.id==='nha_tam_que'||hienDs.some(p=>coCu(p,'tắm')||coCu(p,'dội nước')||coCu(p,'kỳ lưng'));
   const canhNgu=c.id==='phong_ngu_que'||hienDs.some(p=>coCu(p,'chui chăn')||coCu(p,'nằm'));
   if(canhTam&&hienDs.length){
    const giup=hienDs.find(p=>coCu(p,'dội nước')||coCu(p,'kỳ lưng'))||(c.id==='nha_tam_que'?hienDs.filter(p=>/^(me|ba|bo|ong)/.test(p.vai||'')).sort((a,b)=>((VAI[b.vai]||{}).sc||1)-((VAI[a.vai]||{}).sc||1))[0]||hienDs[1]:null);
    let tam=hienDs.find(p=>p!==giup&&coCu(p,'tắm'))||hienDs.filter(p=>p!==giup).sort((a,b)=>((VAI[a.vai]||{}).sc||1)-((VAI[b.vai]||{}).sc||1))[0];
    if(tam){
     for(const p of hienDs)if(p!==tam&&p!==giup)p.hien=[]; // thừa trong nhà tắm: ra ngoài cửa, chỉ còn tiếng
     datCho(tam,-.50,3.52,-.30);
     tam.ev.unshift({t:t0,cu:['tắm','run']});tam.vat=tam.vat.filter(v=>v[1]!=='khan');
     let eKy=giup&&giup.ev.find(e=>(e.cu||[]).includes('kỳ lưng'));
     if(giup&&!eKy){eKy={t:t0+(t-t0)*.45,cu:['kỳ lưng']};giup.ev.push(eKy);} // cảnh tắm luôn có shot kỳ lưng sau dội nước, không phụ thuộc câu chữ
     if(eKy){tam.ev.push({t:eKy.t,cu:['tắm','run','quay lưng']});giup.vat.push([eKy.t,null]);} // kỳ lưng: quay lưng, bỏ gáo, tay chà lưng
     if(giup){datCho(giup,.30,3.28,1.02);
      giup.ev.unshift({t:t0,cu:['dội nước']}); // shot dội rõ ngay đầu cảnh tắm, kỳ lưng mới chuyển sau
      giup.vat=[[t0,'gao_nuoc'],...giup.vat.filter(v=>v[0]>t0)];}
     for(const s of tl.shots)if(s.ci===ci&&!['ket','chu','xoay','bang','hinh'].includes(s.k)){s.k='nhom';s.ai=[tam.ten,...(giup?[giup.ten]:[])];}
    }
   }else if(canhNgu&&hienDs.length){
    const txAll=c.muc.map(x=>(x.tx||'')+' '+(x.hien||'')).join(' ');
    let nam=hienDs.filter(p=>coCu(p,'chui chăn')||coCu(p,'nằm'));
    if(!nam.length)nam=[hienDs.slice().sort((a,b)=>((VAI[a.vai]||{}).sc||1)-((VAI[b.vai]||{}).sc||1))[0]];
    // người nằm cạnh: tên/kinship nhắc sau "cạnh" trong mô tả chui chăn
    const mCanh=txAll.match(/chui[^.]*cạnh\s+([^\s,.]+(?:\s+[^\s,.]+)?)/i);
    if(mCanh){const q=hienDs.find(p=>!nam.includes(p)&&(coTu(bo(mCanh[1]),bo(p.ten))||bo(p.ten).startsWith(bo(mCanh[1]).split(' ')[0])));if(q)nam.push(q);}
    if(c.id==='phong_ngu_que'&&nam.length<2){const q=hienDs.find(p=>!nam.includes(p)&&/^(ba|ong)/.test(p.vai||''));if(q)nam.push(q);}
    nam=nam.slice(0,2);
    nam.forEach((p,i)=>{datCho(p,i?1.78:.88,3.82,0);p.ev.unshift({t:t0,cu:['nằm','chui chăn']});p.vat=[];}); // nằm giường: bỏ mọi đạo cụ cầm tay (cặp/xe...) tránh vật lạ
    const conLai=hienDs.filter(p=>!nam.includes(p));
    conLai.forEach((p,i)=>{datCho(p,-.42-i*.88,3.45+i*.22,-.55);p.vat=p.vat.filter(v=>!['cap_sach','xe_dap'].includes(v[1]));p.ev=p.ev.map(e=>({...e,cu:(e.cu||[]).filter(k=>k!=='chui chăn'&&k!=='nằm')}));});
    for(const s of tl.shots)if(s.ci===ci&&!['ket','chu','xoay','bang','hinh'].includes(s.k)){s.k='nhom';s.ai=hienDs.map(p=>p.ten);}
   }
   // trạng thái giữ suốt cảnh
   const GIU_TT=['tắm','nằm','chui chăn','quấn khăn','quay lưng'],GIU_HD=['dội nước','kỳ lưng'];
   const TRAI=['đứng dậy','đi','chạy','bước tới','nhảy mừng','đạp xe'];
   for(const p of Object.values(P)){p.vat.sort((a,b)=>a[0]-b[0]);let tt=new Set(),hd=null;
    p.ev.sort((a,b)=>a.t-b.t);
    for(const e of p.ev){const cu=e.cu||[];
     if(cu.some(k=>TRAI.includes(k))){tt=new Set();hd=null;continue;}
     for(const k of GIU_TT)if(cu.includes(k))tt.add(k); // giữ CẢ tắm + quay lưng, thoại sau không xoá quay lưng
     const hdMoi=GIU_HD.find(k=>cu.includes(k));if(hdMoi)hd=hdMoi;
     if(tt.size)e.cu=[...tt,...cu.filter(k=>!tt.has(k)&&(k==='nói'||k==='run'))];
     if(hd&&!e.cu.includes(hd)&&(cu.includes('nói')||!cu.length))e.cu=cu.includes('nói')?[hd,'nói']:[hd]; // đang dội/kỳ thì thoại vẫn dội/kỳ, không vẫy tay ngẫu nhiên
    }}
  }
  // ---- DÀN CẢNH PHIM TEST (02/01): combat / xưởng vẽ / vườn mầm / cổng trường mưa ----
  {const dsP=Object.values(P).filter(p=>p.cho&&p.hien.length);
   const txC=c.muc.map(x=>(x.tx||'')+' '+(x.hien||'')).join(' ');
   const coCu2=(p,k)=>p.ev.some(e=>(e.cu||[]).includes(k));
   if(c.id==='san_dau_nui'&&dsP.length){
    const ks=dsP.find(p=>p.vai==='kiem_si')||dsP.find(p=>coCu2(p,'vung kiếm')||coCu2(p,'nhảy chém'))||dsP[0];
    const ps=dsP.find(p=>p!==ks);
    if(ks){ks.vat=[[t0,'kiem'],...ks.vat.filter(v=>v[1]&&v[1]!=='kiem'&&v[0]>t0)];
     ks.ev.unshift({t:t0,cu:['thủ thế']});
     for(const e of ks.ev)e.cu=(e.cu||[]).map(k=>k==='nhảy mừng'?'nhảy chém':k);}
    if(ps){ps.vat=ps.vat.filter(v=>!['cap_sach','tui','o'].includes(v[1]));
     ps.ev.unshift({t:t0,cu:['khiên lửa']});
     for(const e of ps.ev)e.cu=(e.cu||[]).map(k=>k==='nhảy mừng'?'mưa lửa':k==='giơ tay'&&/khiên lửa/.test(txC)?'khiên lửa':k);}}
   if(c.id==='xuong_ve'&&/bước ra khỏi/.test(txC)){
    const pk=dsP.find(p=>p.vai==='nhan_vat_anime')||dsP[1];
    if(pk){const tF=pk.noi.length?pk.noi[0][0]:Math.min(...pk.ev.map(e=>e.t).filter(x=>x>t0));
     if(isFinite(tF)&&tF>t0+1){const tV=tF-.9;
      pk.hien=[[tV,1e9]];pk.ev=pk.ev.filter(e=>e.t>=tF-.1);
      pk.di=pk.di.filter(d=>d.t>=tF);
      pk.di.unshift({t:tV,d:.9,x0:1.02,x1:pk.cho.x,chay:0,dich:'bước ra khỏi tranh',het:tV+.9});
      pk.ev.push({t:tV,cu:['bước ra tranh']});pk.ev.sort((a,b)=>a.t-b.t);}}}
   if(c.id==='vuon_sach'){
    const m=c.muc.find(x=>x.i!==undefined&&/mầm[^.]*?(đội đất|chui lên|mọc|nhú)|đội đất chui/.test(x.hien||''));
    if(m){const nn=tl.noi.find(n=>n.i===m.i),be=dsP.find(p=>p.vai==='be_gai')||dsP[0];
     if(nn&&be){be.ev.push({t:nn.t+.15,cu:['mầm mọc','ngắm mầm']});be.ev.sort((a,b)=>a.t-b.t);}}}
   if(c.id==='phong_doc_sach'&&/cầm sách|đọc sách|mở sách/.test(txC)){
    const be=dsP.find(p=>p.vai==='be_gai')||dsP[0];
    if(be&&!be.vat.some(v=>v[1]==='sach'))be.vat.unshift([t0,'sach']);}
   if(c.id==='cong_truong_mua'){
    const nguoiO=dsP.find(p=>coCu2(p,'đưa ô'));
    if(nguoiO){nguoiO.vat=[[t0,'o'],...nguoiO.vat.filter(v=>v[0]>t0||v[1]!=='o')];
     nguoiO.ev.unshift({t:t0,cu:['cầm ô']});}}}
  tl.canh.push({thu:thuDs.map(ten=>({ten,loai:(VAI[kb.vai[ten]]||{}).thu,ev:thuEv.filter(e=>e.ten===ten)})),noi:c.noi,noiSau:(kb.canh[ci+1]||{}).noi,t0,t1:t,id:c.id,b:c.b,hai:haiNoi&&{id:haiNoi.id,b:KHO[haiNoi.id].buoi[0]},P,amb:c.b==='dem'&&AMB[gocCanh(c.id)]==='que'?'dem':AMB[gocCanh(c.id)]||(D.ngoaiTroi?c.b==='dem'?'dem':'que':'phong')});});
 tl.shots.forEach((s,i)=>{s.i=i;s.co=s.k==='ket'?'chu':s.k;s.x0=s.k!=='rong'&&s.k!=='xoay'?0:(i%2?-1:1);});tl.T=Math.round(t*1000)/1000;return TL_=tl;}
const viTri=(p,t)=>{const h=p.hien.find(([a,b,c])=>c&&a<=t+.001&&b>t);return h?h[2]:{cho:p.cho0||p.cho,huong:p.huong};};
const posX=(p,t)=>{let x=(p.cho0||p.cho).x;for(const d of p.di){if(t<d.t)break;const k=kep((t-d.t)/d.d),e=k<.8?k/.8*.9:.9+.1*(1-Math.pow(1-(k-.8)/.2,2));x=tr(d.x0,d.x1,e);}return x;};
function dien_(p,t){const v=viTri(p,t);let yaw=v.huong;for(const[tt,hh]of p.huongT||[]){if(tt>t)break;yaw=hh;}
 const q={x:posX(p,t),z:v.cho.z,yaw,vai:p.vai,sc:p.sc,s:p.s,ev:p.ev};
 if(p.vat.length)q.vat=t=>{let m=null;for(const x of p.vat){if(x[0]>t)break;m=x;}if(!m||!m[1]||!VAT[m[1]])return null;const D=VAT[m[1]],C=CAM_TAY[D.cam]||{},w=m[3]?1:mem((t-m[0])/.35),L=(a,b)=>a.map((v,i)=>tr(b[i],v,w)),tay={};if(C.T)tay.T=L(C.T,NGHI_T);if(C.P)tay.P=L(C.P,NGHI_P);return{id:m[1],cam:D.cam,doc:m[2],tay};};
 q.noi=t=>{const n=p.noi.find(([a,b])=>t>=a-.05&&t<=b+.1);if(!n)return{mo:0,gat:0};const e=Math.min(1,ENVs(t));return{mo:e,gat:.02*Math.sin((t-n[0])*7.3+p.s)*mem((t-n[0])/.2)*(1-mem((t-n[1]+.1)/.2))+.018*e};};
 const D=[...p.di].reverse().find(d=>t>=d.t-.3&&t<=d.t+d.d+.3);if(D)q.van=t=>{const u=t-D.t,T=D.d,L=Math.abs(D.x1-D.x0),s=D.x1>D.x0?-1:1;const x=posX(p,t),w=mem((u+.3)/.3)*(1-mem((u-T)/.3));return{x,z:q.z,w:L<.05?0:w,phi:Math.abs(x-D.x0)/(D.chay?1.0:.71),yaw:s*1.38,chay:D.chay};};return q;}
const LEN={khoc:'buon'};
function matCua(p,t,noi_,deo){let e='n',t0=-9;for(const[a,x]of p.mat){if(a>t)break;if(x!==e){e=x;t0=a;}}const R=sr(p.s*7+3),L=[];let x=R()*2;while(x<t+1){L.push(x);x+=1.9+R()*2.6;}const nh=Math.max(chop(t,L.slice(-4)),t0>0?chop(t,[t0]):0),kh=e==='khoc';return matVai(p.vai,LEN[e]||e,{ten:p.ten,...(deo?{kinh:deo>0?1:0}:{}),nham:kh?Math.max(nh,.25):nh,m:noi_>.04?Math.min(1,noi_*1.05):undefined,nx:.22*nhe(t*.5,p.s+11)-((p.nhinT||[]).reduce((a,[tt,vv])=>tt<=t?vv:a,p.nhin||0)),ny:e==='buon'||kh?.35:.1*nhe(t*.4,p.s+13),may:e==='buon'||kh?.5+.4*nhe(t*.6,p.s):e==='n'?.25*Math.max(0,nhe(t*.7,p.s+1)):0,le:kh?kep((t-t0)/1.5)*.85:undefined});}
const BALO=new Set(['san_bay','cong_truong','cong_truong_mua','ga_tau','pho_dem']);
function camGoc(D){const ng=W>H,c=D.cam||{};return{x:0,y:1.35,z:-1,...c,f:ng?(c.f||1330)*820/1330:(c.f||1330),hor:ng?(c.hor??930)*H/1920:(c.hor??930)};}
function mayQuay(s,c,D,P,t){const k=mem((t-s.t0)/Math.max(.8,s.t1-s.t0)),goc=camGoc(D);const dau=p=>{const v=dien_(p,s.k==='rong'?t:Math.min(s.t1-.05,s.t0+1.2));let g=0;for(const e of p.ev){if(e.t>s.t1-.2)break;g=e.cu.includes('quỳ')?.31:e.cu.includes('ngồi')||e.cu.includes('tắm')?.42:e.cu.includes('nằm')||e.cu.includes('chui chăn')?.72:g;}return{x:v.x,z:v.z,y:(1.50-g)*(p.sc||(VAI[p.vai]||{}).sc||1)};};
 const ng=W>H;
 // Chot khung theo TUNG nguoi (nguoi gan may quay to hon nguoi trung binh):
 // dinh dau (+toc/mu) khong sat/cat mep tren, chan khong tut qua phu de.
 // Thieu cho thi lui may (giam f) roi can lai, ap moi shot rong/trung/can/nhom, doc+ngang.
 const chot=(cam,hs)=>{if(!hs.length)return cam;const tren=ng?86:176,chan=ng?922:1506;
  for(let i=0;i<10;i++){let top=1e9,bot=-1e9;for(const h of hs){const sc=cam.f/Math.max(.35,h.z-cam.z);top=Math.min(top,cam.hor-(h.y+.36-cam.y)*sc);bot=Math.max(bot,cam.hor+cam.y*sc);}
   if(top>=tren&&bot<=chan)break;
   if(bot-top>chan-tren){cam.f*=(chan-tren)/(bot-top)*.995;continue;}
   if(top<tren)cam.hor+=tren-top;else cam.hor-=bot-chan;}
  return cam;};
 if(s.k==='rong'||!P.length){const h=P.map(dau);if(!h.length)return{...goc,z:goc.z+.16+.40*k};
  const xa=Math.min(...h.map(q=>q.x)),xb=Math.max(...h.map(q=>q.x)),mx=(xa+xb)/2;
  // lùi máy cho đủ mọi người trong khung, dọc lẫn ngang không cắt ai
  const canDz=(xb-xa+1.15)*goc.f/W,zTB=h.reduce((a,b)=>a+b.z,0)/h.length;
  if(ng){const sc=Math.min(360,W/(xb-xa+1.65)),dz=3.4;return chot({x:mx,y:goc.y,z:zTB-dz,f:sc*dz,hor:850-goc.y*sc},h);}
  return chot({...goc,x:goc.x+mx*.55+s.x0*.06*(k-.5),z:Math.min(goc.z+.16+.40*k,zTB-canDz),f:goc.f},h);}
 // cận/trung/nhóm đều tính khung theo TẤT CẢ người đang hiện: không cắt mất ai
 const H_=P.map(dau),xa=Math.min(...H_.map(h=>h.x)),xb=Math.max(...H_.map(h=>h.x)),x=(xa+xb)/2,z=H_.reduce((a,b)=>a+b.z,0)/H_.length,yy=H_.reduce((a,b)=>a+b.y,0)/H_.length;
 const tran=ng?360:520,muon=s.k==='can'?640:s.k==='trung'?560:500;
 let sc_=Math.min(tran,muon*(ng?.58:1),W/(xb-xa+1.65));const Y=ng?270:740,dz=2.45,f=sc_*dz,cy=1.28,hor=Y+(yy-cy)*sc_;
 return chot({x,y:cy,z:z-dz,f,hor,tinh:1},H_);}
const hopDen=(g,a)=>{if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);g.fillStyle='#0b0616';g.fillRect(0,0,W,H);g.restore();};
function veThuKB(g,cam,c,P,t){for(const th of c.thu||[]){
  const evs=th.ev||[],ei=evs.map((e,i)=>[e,i]).filter(([e])=>e.t<=t).pop();
  const ev=ei?ei[0]:{hd:'dung_canh'},prev=ei&&ei[1]>0?evs[ei[1]-1]:null;
  const neoCua=e=>{const n=(e&&e.neo&&P[e.neo]&&P[e.neo].cho)?e.neo:Object.keys(P).find(a=>P[a].cho);return n?dien_(P[n],t).x:0;};
  const neoZ=(()=>{const n=(ev.neo&&P[ev.neo]&&P[ev.neo].cho)?ev.neo:Object.keys(P).find(a=>P[a].cho);return n?P[n].cho.z:3;})();
  const qx=neoCua(ev),px=prev?neoCua(prev):qx+.58;
  let x=qx+.58,z=neoZ+.06,huong=-1,nhay=0,nam=0,chay=0;const u=t-(ev.t||0);
  // Đốm chỉ chạy tới neo/dụi đầu/nhảy/nằm khi kịch bản ghi, mỗi hành động một lúc rồi đứng yên cạnh neo
  if(ev.hd==='chay_quanh'&&u<2.2){const a=u*2.6;x=qx+Math.cos(a)*.52;z=neoZ+Math.sin(a)*.17;huong=-Math.sin(a)>=0?1:-1;chay=1;nhay=Math.abs(Math.sin(u*9))*.25;}
  else if(ev.hd==='nhay'&&u<1.6){x=qx+.5;nhay=Math.abs(Math.sin(u*5.2))*(1-u/1.6);chay=1;}
  else if(ev.hd==='nam_canh'){nam=1;x=qx+.62;}
  else if(ev.hd==='dui'){const k=Math.min(1,Math.max(0,u/1.2));x=tr(px+.58,qx+.44,k)+(u<2.5?Math.sin(u*3.4)*.035:0);z=neoZ+.10;huong=-1;nhay=u<2.5?Math.abs(Math.sin(u*3.4))*.18:0;chay=k<1&&Math.abs(qx-px)>.2?1:0;}
  else if(ev.hd==='theo'||ev.hd==='chay_vao'){const k=Math.min(1,Math.max(0,u/1.5)),x0=ev.hd==='theo'?px+.58:qx+1.7;x=tr(x0,qx+.58,k);huong=x0>qx+.58?-1:1;chay=k<1?1:0;nhay=chay?Math.abs(Math.sin(u*9))*.25:0;}
  const p=pj(cam,[x,0,z]);if(p[2]<=0)continue;
  g.save();g.globalAlpha=.32;g.fillStyle='#1a1026';g.beginPath();g.ellipse(p[0],p[1]+4,p[2]*.30,p[2]*.055,0,0,7);g.fill();g.restore();
  veThuNuoi(g,th.loai,p[0],p[1],p[2]*.62,huong,t,{nhay,nam,chay});}}
function veKB(t){const g=G0,tl=TL_;if(KN&&KN.N.g.isContextLost())throw Error('mất bộ vẽ 3D');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';const s=tl.shots.find(s=>t<s.t1)||tl.shots[tl.shots.length-1],c=tl.canh[s.ci],u=t-s.t0,Q_n=s.ben?c.hai:c,S=layCanh(Q_n.id,Q_n.b),D=KHO[Q_n.id];
 const P=Object.values(c.P).filter(p=>p.cho&&(!c.hai||p.ben===(s.ben||0))&&p.hien.some(([a,b])=>a<=t+.001&&b>t)),NOISE={};
 const dongNguoi=(L,o={})=>L.map(p=>{const q=dien_(p,t),d=dien(x=>tuThe(q,x),t),v=VAI[p.vai]||VAI.nam;const cv_=q.vat&&q.vat(t),mk=(L=>{let r=0;for(const x of L){if(x[0]>t)break;r=x[1];}return r;});const cuN=(()=>{let r=[];for(const e of p.ev){if(e.t>t)break;r=e.cu||[];}return r;})();
  const ng=cuN.includes('che cặp')?2.85:cuN.includes('vung kiếm')||cuN.includes('nhảy chém')?-.78:
   cuN.includes('lao tới')?-1.18:cuN.includes('thủ thế')?-.58:cuN.includes('xoay kiếm')?-.2:
   cuN.includes('đưa ô')?.55:cuN.includes('cầm ô')?.30:cuN.includes('vẽ tranh')||cuN.includes('tô màu')||(cv_&&cv_.id==='but')?.62:undefined;
  return{d,p,vai:p.vai,do:cv_&&cv_.id,ng,non:mk(p.nonT)>0?1:mk(p.nonT)<0?0:undefined,balo:BALO.has(gocCanh(Q_n.id))&&/^(nam|ban_nam|nu)$/.test(p.vai),mat:()=>matCua(p,t,q.noi(t).mo,mk(p.kinhT))};});
 const phep=(cam,L)=>{for(const n of L){const k=n.d.J&&tuThe(dien_(n.p,t),t).phep;if(!k)continue;const h=raNgoai(n.d,n.d.J[8]),q=pj(cam,h);g.save();g.globalCompositeOperation='screen';for(let i=0;i<26;i++){const R=sr(i+((t*2.2+i/26)|0)*41),w=(t*2.2+i/26)%1,a=R()*6.28,r=w*(120+R()*190),X=q[0]+Math.cos(a)*r,Y=q[1]+Math.sin(a)*r+w*w*90,z=(1-w)*20+3,G=g.createRadialGradient(X,Y,0,X,Y,z*2);G.addColorStop(0,'rgba(255,250,200,.95)');G.addColorStop(.3,'rgba(255,220,110,.6)');G.addColorStop(1,'rgba(255,190,60,0)');g.fillStyle=G;g.fillRect(X-z*2,Y-z*2,z*4,z*4);}g.restore();}};
 const nenMo=(m=16)=>{const cam=camGoc(D);veCanh(S,g,cam,[],t,{mo:m,giu:'nen'+s.ci});};
 if(s.k==='tia'||s.k==='xoay'){const M=s.k==='xoay'?['#2a1450','#4a2a8a','#7a4fd0','#f0b8ff','#1a0c38']:['#c8281e','#ff9a2e','#ffd24a','#fff0a8','#8a1420'];tia(g,W/2,H*.42,t,M,150,s.k==='xoay'?120:330);if(s.k==='tia'&&P.length){const L=dongNguoi(P.filter(p=>s.ai.includes(p.ten)).slice(0,1));for(const n of L){const z=1+.10*Math.exp(-u*7);n.d.vt=[0,n.d.vt[1],3];const cam={x:0,y:1.28,z:0,f:2250*z*(W>H?.56:1),hor:H*.42+(1.5*n.d.sc-1.28)*750*z*(W>H?.56:1)};KN.N.anh(KN.N.tS,aoCua(n.vai));g.drawImage(KN.N.ve(cam,n.d,n.mat(),{vien:8,khongBaLo:1,vai:VAI[n.vai],L:[-.35,.72,-.6],MS:[1,.98,.95],MB:[.95,.85,1],RIM:[1,.9,.5]}),0,0);}}else{const z=1+.5*Math.exp(-u*9);chuTo(g,s.chu||'',W/2,H*.44,120*z,'#fff3c8',W-150);}}
 else if(s.k==='hinh'){nenMo(18);g.fillStyle='rgba(24,12,52,.38)';g.fillRect(0,0,W,H);const k=1-Math.exp(-u*9)*Math.cos(u*17);const G=g.createRadialGradient(W/2,800,30,W/2,800,620);G.addColorStop(0,'rgba(255,240,190,.55)');G.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=G;g.fillRect(0,0,W,H);g.save();g.translate(W/2,800+Math.sin(t*1.6)*9);g.rotate(Math.sin(t*1.1)*.025);g.scale(1.55*k,1.55*k);if(!s.vat)DO_VAT.DO[s.hinh](g,s.chu||'',u);g.restore();if(s.vat){const V=KN.V||(KN.V=new VeVat(KN.N)),v=V.luoi(s.vat);let a=[1e9,1e9],b=[-1e9,-1e9];for(let i=0;i<v.length;i+=12)for(let j=0;j<2;j++){a[j]=Math.min(a[j],v[i+j]);b[j]=Math.max(b[j],v[i+j]);}const cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2,q=1.15/Math.max(b[0]-a[0],b[1]-a[1])*k,an=-.45+.35*Math.sin(t*1.1),c1=Math.cos(an),s1=Math.sin(an),R=p=>[p[0]*c1+p[2]*s1,p[1],-p[0]*s1+p[2]*c1],f=p=>{const r=R([(p[0]-cx)*q,(p[1]-cy)*q,p[2]*q]);return[r[0],r[1]+.015*Math.sin(t*2),r[2]];},r=V.ve({x:0,y:.35,z:-3,f:1900,hor:560},v,f,R,{vien:7,B:{MS:[1,1,.97],MB:[.86,.86,1]}});if(r)g.drawImage(r,0,0);if(s.chu)chuVien(g,s.chu,W/2,1270,74,'#ffe27a');}}
 else if(s.k==='bang'){nenMo(18);bangTien(g,s.b,t,s.dau,u);}
 else{const cam=mayQuay(s,c,D,s.k==='rong'?P:P.length?P:[],t),L=dongNguoi(P);g.save();let z=1;
  const dayCan=(Q_n.id==='phong_doc_sach'||Q_n.id==='vuon_sach')?.075:Q_n.id==='xuong_ve'?.05:Q_n.id==='san_dau_nui'?.015:.03;
  if(cam.tinh){z=1.0+dayCan*mem(u/Math.max(1.4,s.t1-s.t0));g.translate(W/2,H*.46);g.scale(z,z);g.translate(-W/2,-H*.46);}
  if(s.rung){const rr=s.rung*Math.exp(-u*4.5);g.translate(Math.sin(u*55)*13*rr,Math.cos(u*47)*9*rr);}
  veCanh(S,g,cam,L,t,{mo:s.k==='can'?7:s.k==='trung'?2.5:0,vien:s.k==='can'?6.5:5,giu:cam.tinh?'s'+s.i+'_'+Math.floor(u*10):undefined});veThuKB(g,cam,c,P,t);if(typeof veHanhDong==='function')veHanhDong(g,cam,L,t,Q_n.id);phep(cam,L);g.restore();
  if(s.rung>=1&&u<.22){g.save();g.globalAlpha=.5*(1-u/.22);g.fillStyle='#fff3d8';g.fillRect(0,0,W,H);g.restore();}}
 if(S.b==='dem'||D.toi)phuDem(g);else phu(g);
 if(s.k==='ket'){g.fillStyle='rgba(14,7,32,.55)';g.fillRect(0,0,W,H);const k=1-Math.exp(-u*8)*Math.cos(u*14);g.save();g.translate(W/2,H*.43);g.scale(k,k);const L=s.s.length>1?s.s:[s.s[0]||'',''],A=L.slice(0,-1).flatMap(x=>goiDong(g,x,84,W-150));A.forEach((x,i)=>chuVien(g,x,0,(i-(A.length-1)/2)*108,84,'#ffe9a8'));if(L[L.length-1])goiDong(g,L[L.length-1],50,W-190).forEach((x,i)=>chuVien(g,x,0,(A.length+1)/2*108+28+i*64,50,'#fff'));g.restore();if(KB_.nguon)goiDong(g,KB_.nguon,30,W-160,500).forEach((x,i)=>chuVien(g,x,W/2,(H-220)+i*40,30,'#e8e0f0'));}
 if(s.chu&&!['hinh','xoay','bang'].includes(s.k)){const k=1-Math.exp(-u*10)*Math.cos(u*16);g.save();g.translate(W/2,H*.78);g.scale(k,k);goiDong(g,s.chu,78,W-140).forEach((x,i,A)=>chuVien(g,x,0,(i-(A.length-1)/2)*98,78,'#ffe27a'));g.restore();}
 if(KB_.khung.length&&s.k!=='ket'){const K=KB_.khung;K.forEach((x,i)=>{let q=58;g.font=`900 ${q}px T`;const w=g.measureText(x).width;if(w>W-120)q*=(W-120)/w;chuVien(g,x,W/2,150+i*76,q,i?'#ffe27a':'#fff');});}
 const p=tl.phude.find(p=>t>=p.t0&&t<p.t1);if(p&&s.k!=='ket'){const L=p.s.split('|'),k=mem((t-p.t0+.04)/.10);let q=66;g.font=`800 ${q}px T`;const w=Math.max(...L.map(x=>g.measureText(x).width));if(w>W-110)q*=(W-110)/w;g.save();g.globalAlpha=k;L.forEach((x,i)=>chuVien(g,x,W/2,(W>H?H-105:1560)+(i-(L.length-1)/2)*q*1.27,q,p.noi?'#fff':'#fff6dc',800));g.restore();}
 // watermark mờ hai góc: trên trái + dưới phải, không che phụ đề
 g.save();g.font='700 40px T';g.shadowColor='rgba(10,6,26,.45)';g.shadowBlur=6;g.fillStyle='rgba(255,255,255,.38)';
 g.textAlign='left';g.textBaseline='alphabetic';g.fillText('by thb.id.vn',30,60);
 g.textAlign='right';g.fillText('by thb.id.vn',W-30,H-32);g.restore();
 const dau=t-c.t0,cuoi=c.t1-t;if(s.ci&&!c.noi&&dau<.16)hopDen(g,1-dau/.16);if(!c.noiSau&&cuoi<.12)hopDen(g,1-cuoi/.12);if(tl.T-t<.45)hopDen(g,1-(tl.T-t)/.45);if(KN.N.g.isContextLost())throw Error('mất bộ vẽ 3D');return C;}
const chuVien=(g,s,x,y,co_,mau,d=900)=>{g.font=`${d} ${co_}px T`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=co_*.25;g.strokeStyle='#0e0826';g.strokeText(s,x,y);g.fillStyle=mau;g.fillText(s,x,y);};
const goiDong=(g,s,co_,rong,d=900)=>{g.font=`${d} ${co_}px T`;const R=[];let l='';for(const w of s.split(/\s+/)){const q=l?l+' '+w:w;if(l&&g.measureText(q).width>rong){R.push(l);l=w;}else l=q;}if(l)R.push(l);return R;};
const chuTo=(g,s,x,y,co_,mau,rong)=>{const L=goiDong(g,s,co_,rong);L.forEach((q,i)=>chuVien(g,q,x,y+(i-(L.length-1)/2)*co_*1.2,co_,mau));};
function bangTien(g,b,t,dau,u){const n=b.hang.length,h=Math.min(112,860/Math.max(1,n)),y0=Math.max(300,820-(n*h+230)/2),HH=n*h+210+(b.ghi?70:0),k=1-Math.exp(-Math.max(0,t-b.t)*9)*Math.cos(Math.max(0,t-b.t)*15);g.save();g.translate(W/2,y0+HH/2);g.scale(k,k);g.translate(-W/2,-y0-HH/2);g.fillStyle='rgba(10,5,30,.45)';g.beginPath();g.roundRect(84,y0+18,W-150,HH,34);g.fill();g.fillStyle='#fff8e8';g.strokeStyle='#1b1030';g.lineWidth=9;g.beginPath();g.roundRect(70,y0,W-140,HH,34);g.fill();g.stroke();g.save();g.clip();g.fillStyle='#e2483a';g.fillRect(70,y0,W-140,138);g.restore();g.stroke();let q=60;g.font=`900 ${q}px T`;const w=g.measureText(b.ten).width;if(w>W-230)q*=(W-230)/w;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font=`900 ${q}px T`;g.fillText(b.ten,W/2,y0+72);
 b.hang.forEach(([a,v],i)=>{const t0=(b.hien||[])[i];if(t0===undefined||t<t0)return;const z=mem((t-t0)/.22),y=y0+138+h*(i+.5)+14,am_=/^\s*[-−–]/.test(v),cuoi=/còn lại|tổng/i.test(a);g.save();g.globalAlpha=z;g.translate((1-z)*-60,0);if(cuoi){g.fillStyle='#ffe28a';g.fillRect(88,y-h/2+6,W-176,h-12);}let s1=Math.min(44,h*.42);g.font=`700 ${s1}px T`;g.fillStyle='#2a1c38';g.textAlign='left';const rv=Math.min(52,h*.48);g.font=`900 ${rv}px T`;const wv=g.measureText(v).width;g.font=`700 ${s1}px T`;const wa=g.measureText(a).width,mx=W-260-wv;if(wa>mx){s1*=mx/wa;g.font=`700 ${s1}px T`;}g.fillText(a,108,y);g.textAlign='right';g.font=`900 ${rv}px T`;g.fillStyle=am_?'#d0342a':'#1f8a4c';g.fillText(v,W-108,y);g.restore();});if(b.ghi){g.font='600 30px T';g.textAlign='center';g.fillStyle='#7a6a80';let s=30;const w=g.measureText(b.ghi).width;if(w>W-220)g.font=`600 ${30*(W-220)/w}px T`;g.fillText(b.ghi,W/2,y0+HH-42);}g.restore();
 if(dau){const z=1+1.2*Math.exp(-u*11);g.save();g.translate(W/2,y0+HH*.62);g.rotate(-.14);g.scale(z,z);g.font='900 74px T';const w=g.measureText(dau.toUpperCase()).width,m=Math.min(1,(W-240)/w);g.scale(m,m);g.lineWidth=10;g.strokeStyle='#d0241c';g.fillStyle='rgba(255,245,235,.9)';g.beginPath();g.roundRect(-w/2-34,-66,w+68,132,18);g.fill();g.stroke();g.fillStyle='#d0241c';g.textAlign='center';g.textBaseline='middle';g.fillText(dau.toUpperCase(),0,4);g.restore();}}
// ảnh bìa: khung đẹp nhất + tên phim
function biaKB(){const tl=TL_,s=tl.shots.find(s=>s.k==='nhom'&&s.t1-s.t0>1)||tl.shots.find(s=>(s.k==='can'||s.k==='tia')&&s.t1-s.t0>.8)||tl.shots[0],k=KB_.khung,p=tl.phude;KB_.khung=[];tl.phude=[];const c=s.chu;s.chu=null;veKB(Math.min(s.t1-.2,(s.t0+s.t1)/2+.1));s.chu=c;KB_.khung=k;tl.phude=p;const g=G0,G=g.createLinearGradient(0,H*.56,0,H);G.addColorStop(0,'rgba(12,5,30,0)');G.addColorStop(1,'rgba(12,5,30,.85)');g.fillStyle=G;g.fillRect(0,H*.56,W,H*.44);let co_=124,L;do{L=goiDong(g,KB_.ten.toUpperCase(),co_,W-130);co_-=6;}while(L.length>4&&co_>60);L.forEach((x,i)=>chuVien(g,x,W/2,(H-310)-(L.length-1-i)*co_*1.18,co_,i%2?'#ffe27a':'#fff'));return C;}

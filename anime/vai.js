// DÀN NHÂN VẬT. Mỗi vai một dòng: tóc, quần áo, màu, giọng đọc. Thêm vai mới chỉ cần thêm một dòng.
// CHIỀU CAO sc theo tuổi (người lớn nam = 1.0): em bé ~.55, bé 8-10 tuổi ~.68-.70 (cùng tuổi chênh tối đa .02, gầy thấp hơn chút), thiếu niên 13 ~.82, nữ trưởng thành .94-.98, nam trưởng thành 1.0-1.05, già .86-.94 kèm cong lưng. Bằng tuổi phải cao gần bằng nhau.
// toc: 0 tóc xù, 1 búi sau, 2 khăn đầu bếp, 3 tóc dài, 4 búi tó, 5 tóc chải, 6 hói, tóc hai bên
{const da=['#fac299','#b87075'],daNau=['#e6ab7c','#9c5a60'],daGia=['#efb890','#a8686c'],den=['#281d24','#110d18'],bac=['#d8d8e0','#8a88a8'],nau=['#5a3828','#2c1a1c'];
const m=(a,b)=>[a,b||mix(a,'#2a1a5a',.42)];
const V=(id,ten,goi,o)=>VAI[id]={...(VAI[id]||{}),id,ten,goi,da,toc_:den,co:m('#d8dcdc'),giay:m('#4a4458'),quan:m('#3a3f5a'),...o};
Object.assign(VAI.nam,{id:'nam',ten:'Nam du học sinh',goi:['nam','du học sinh nam','du học sinh','sinh viên','tôi','con trai','cậu','em trai','chàng trai'],aoK:'nam',giong:'Hải Đăng'});
Object.assign(VAI.me,{id:'me',ten:'Mẹ quê',goi:['mẹ','mẹ quê','bà mẹ','má'],aoK:'me',giong:'Mai Anh',sc:.95,mat:{kieu:'me',nu:1},nu:1});
Object.assign(VAI.chu_quan,{id:'chu_quan',ten:'Chủ quán',goi:['chủ quán','ông chủ','chú chủ quán','chủ quán đài loan','đầu bếp'],aoK:'tron',giong:'Phạm Tuyên',sc:1.05,mat:{kieu:'chu'}});
VAI.nam_lam.id='nam_lam';VAI.nam_lam.aoK='nam';VAI.nam_lam.giong='Hải Đăng';VAI.nam_lam.ten='Nam đi làm thêm';VAI.nam_lam.goi=['nam đi làm','nam làm thêm','nhân viên','phục vụ'];
V('ban_nam','Bạn nam',['bạn cùng phòng','bạn nam','bạn thân','tuấn','hùng'],{toc:5,toc_:nau,ao:m('#4c9a6a'),aoK:'so_mi',quan:m('#8a7a5a'),giay:m('#e8e4da'),giong:'Minh Đức'});
V('ban_nam2','Bạn nam tóc vàng',['bạn nam tóc vàng','thiếu gia ăn chơi','thiếu gia','anh lạ','anh khóa trên','đàn anh'],{toc:0,toc_:['#c98a3a','#7a4a2a'],ao:m('#f2f0ea','#a3a0cc'),aoK:'so_mi',quan:m('#e4ddcb','#9a92b8'),giay:m('#3a3040'),giong:'Thiện Minh',sc:1.03});
V('ban_nu2','Bạn nữ tóc ngắn',['bạn nữ tóc ngắn','chị khóa trên','đàn chị'],{toc:1,nu:1,ao:m('#8fd0c0','#4a7a98'),aoK:'tron',quan:m('#4a4a6a'),giay:m('#f0e8e0'),giong:'Quỳnh Anh',sc:.96,mat:{nu:1}});
V('nu','Nữ du học sinh',['nữ','du học sinh nữ','cô gái','em gái','chị gái','con gái','nữ chính','nữ chính nghèo','nữ chính lột xác','cô bé'],{toc:3,nu:1,ao:m('#ffb3c6','#b06a9a'),aoK:'tron',quan:m('#4a68a8'),giay:m('#ffffff','#a8a4cc'),giong:'Quỳnh Anh',sc:.95,mat:{nu:1}});
V('ban_nu','Bạn nữ',['bạn nữ','nữ phụ','nữ phụ trà xanh','trà xanh','em họ'],{toc:3,nu:1,toc_:nau,ao:m('#ffe08a','#b8894a'),aoK:'so_mi',quan:m('#6a4a7a'),vay:.42,giay:m('#d8607a'),giong:'Quỳnh Anh',sc:.95,mat:{nu:1}});
V('bo','Bố quê',['bố','ba','bố quê','ông bố','cha'],{toc:5,toc_:['#4a4048','#1e1824'],da:daNau,ao:m('#8fa8c8'),aoK:'so_mi',quan:m('#4a4a52'),giay:m('#6a4a3a'),giong:'Xuân Vĩnh',mat:{gia:1}});
V('ba','Bà',['bà','bà nội','bà ngoại','bà cụ','bà lão'],{toc:1,nu:1,toc_:bac,da:daGia,taydai:1,ao:m('#8a5a4a'),aoK:'cai_giua',quan:m('#2c2a3c'),giong:'Ngọc Linh',sc:.88,mat:{gia:1,nu:1}});
V('ong','Ông',['ông','ông nội','ông ngoại','ông cụ','ông lão','lão gia','lão gia chủ tịch','sư phụ'],{toc:6,toc_:bac,da:daGia,rau:.16,taydai:1,ao:m('#7a8a9a'),aoK:'cai_giua',quan:m('#3a3a4a'),giong:'Thanh Bình',sc:.94,mat:{gia:1,mep:'#d0d0da'}});
V('co_hang_xom','Cô hàng xóm',['cô hàng xóm','cô tám','cô tư','hàng xóm','thím','dì','bác gái','cô'],{toc:1,nu:1,da:daNau,ao:m('#e8804a'),aoK:'hoa',taydai:1,quan:m('#3a2a3a'),giong:'Mai Anh',sc:.96,bung:.06,mat:{kieu:'me',nu:1}});
V('chu_hang_xom','Chú hàng xóm',['chú hàng xóm','ông hàng xóm','chú ba','chú','bác','bác trai'],{toc:5,toc_:['#5a525a','#28222c'],da:daNau,bung:.14,ao:m('#f0ece0','#a09cc0'),aoK:'tron',quan:m('#5a6a5a'),giong:'Thiện Minh',mat:{gia:1,mep:'#4a4048'}});
V('ba_chu','Bà chủ nhà',['bà chủ','chủ nhà','bà chủ nhà','bà chủ quán','mẹ chồng','mẹ chồng phu nhân','phu nhân'],{toc:1,nu:1,toc_:nau,ao:m('#5a8a8a'),aoK:'hoa',taydai:1,quan:m('#2c2a3c'),vay:.40,giong:'Đoan Trang',sc:.98,mat:{gia:1,nu:1}});
V('tu_van','Anh tư vấn',['anh tư vấn','tư vấn viên','tư vấn','anh bắc','trợ lý','quản gia','quản lý'],{toc:5,ao:m('#f4f6fa','#9aa0cc'),aoK:'ca_vat',taydai:1,quan:m('#2a3a5a'),giay:m('#3a2a2a'),giong:'Minh Đức'});
V('co_giao','Cô giáo',['cô giáo','giáo viên','nữ tổng tài','cô nhân viên','lễ tân'],{toc:3,nu:1,toc_:nau,ao:m('#5a6ab0'),aoK:'vest',taydai:1,quan:m('#3a3f6a'),vay:.42,giong:'Quỳnh Anh',sc:.98,mat:{nu:1,kinh:1}});
V('thay_giao','Thầy giáo',['thầy giáo','thầy','giáo sư','hiệu trưởng'],{toc:6,toc_:bac,ao:m('#8a6a4a'),aoK:'vest',taydai:1,quan:m('#4a4238'),giong:'Xuân Vĩnh',sc:.97,mat:{gia:1,kinh:1}});
V('tong_tai','Tổng tài',['tổng tài','giám đốc','sếp','chủ tịch','chú rể','chàng rể','chàng rể bị khinh'],{toc:5,ao:m('#2f3350','#14152c'),aoK:'vest',taydai:1,quan:m('#2a2d48','#12132a'),giay:m('#2a2030'),giong:'Thiện Minh',sc:1.05});
V('nu_tong_tai','Quý cô',['quý cô','tiểu thư','cô dâu','cô chủ','bà hoàng'],{toc:3,nu:1,ao:m('#c23a5a'),aoK:'tron',vay:.14,taydai:1,quan:m('#c23a5a'),giay:m('#8a1f3a'),giong:'Mai Anh',sc:.96,mat:{nu:1}});
V('bac_si','Bác sĩ',['bác sĩ','thần y','thần y xuống núi'],{toc:5,ao:m('#fbfdff','#a4acd8'),aoK:'so_mi',taydai:1,vay:.42,quan:m('#5a7a9a'),giong:'Quốc Tuấn',mat:{kinh:1}});
V('y_ta','Y tá',['y tá','bảo mẫu'],{toc:1,nu:1,ao:m('#c8e8f0','#7a90c0'),aoK:'so_mi',quan:m('#c8e8f0','#7a90c0'),giay:m('#ffffff','#a8a4cc'),giong:'Quỳnh Anh',sc:.95,mat:{nu:1}});
V('bao_ve','Bảo vệ',['bảo vệ','công an','cảnh sát','vệ sĩ','sát thủ','chiến thần','đại ca xã hội','đại ca','nhân viên sân bay','hải quan'],{toc:5,ao:m('#4a6a9a'),aoK:'so_mi',taydai:1,quan:m('#2a3448'),giay:m('#20202c'),giong:'Phạm Tuyên',sc:1.05});
V('be_trai','Bé trai',['bé trai','cậu bé','em bé','thằng bé','bé trai thiên tài','cháu trai'],{toc:0,ao:m('#58b368'),aoK:'nam',quan:m('#c8803c'),giay:m('#ed4033'),giong:'Adam bựa',sc:.70});
// ---- seri làng quê ngày xưa (Tèo Con Và Ngõ Nhỏ Ngày Xưa) ----
V('be_trai_que','Bé trai quê áo xanh',['bé trai quê','bé trai áo xanh','cậu bé quê','thằng bé quê'],{toc:0,ao:m('#2f8fd0'),aoK:'tron',quan:m('#6a4a34'),giay:m('#8a5a3a'),giong:'Adam bựa',sc:.70});
V('be_sun','Bé trai gầy áo vàng răng sún',['bé trai áo vàng','bé gầy','bạn gầy','bé răng sún','cậu bé gầy'],{toc:0,toc_:['#6a4226','#3a2418'],da:daNau,ao:m('#f2c93c'),aoK:'tron',quan:m('#4a7a4a'),giay:m('#5a4632'),giong:'Quốc Tuấn',sc:.69,bung:-.05,mat:{sun:1}});
V('chi_gai_que','Chị gái quê tóc dài áo hồng',['chị gái quê','chị gái tóc dài','chị cả','cô chị'],{toc:3,nu:1,ao:m('#f28bb4'),aoK:'tron',quan:m('#3a4a8a'),giay:m('#f5f2ea'),giong:'Đoan Trang',sc:.82,mat:{nu:1}});
V('ba_tu','Bà Tư tóc bạc lưng còng',['bà tư','bà tóc bạc','bà lưng còng','bà nội quê'],{toc:1,nu:1,toc_:bac,da:daGia,taydai:1,ao:m('#6a4a6a'),aoK:'cai_giua',quan:m('#2c2a3c'),giong:'Ngọc Linh',sc:.86,cong:.20,mat:{gia:1,nu:1}});
V('heo_con','Heo con hồng đốm đen',['heo con','lợn con','heo đốm','lợn đốm','thú nuôi heo','con đốm','đốm','con ủn','ủn ỉn','con lợn','lợn nhà'],{thu:'heo',sc:.34});
V('cho_con','Chó con',['chó con','cún con','cún','con cún','con ki','ki ki'],{thu:'cho',sc:.36});
V('meo_con','Mèo con',['mèo con','mèo nhỏ','con mèo con'],{thu:'meo',sc:.30});
V('bo_teo','Bố quê áo sơ mi cũ',['bố quê áo sơ mi','bố đi làm xa','anh bố quê'],{toc:5,toc_:['#3a3238','#1e1824'],da:daNau,ao:m('#b8c4c8'),aoK:'so_mi',quan:m('#4a4a52'),giay:m('#6a4a3a'),giong:'Xuân Vĩnh',sc:1.0,mat:{gia:1}});
V('ong_noi','Ông nội râu bạc',['ông nội râu bạc','ông già quê','ông nội quê'],{toc:6,toc_:bac,da:daGia,rau:.22,taydai:1,ao:m('#7a6a50'),aoK:'cai_giua',quan:m('#3a3a3a'),giong:'Thanh Bình',sc:.92,cong:.14,mat:{gia:1,mep:'#e8e8f0'}});
V('co_giao_tre','Cô giáo trẻ áo dài',['cô giáo trẻ','cô giáo làng','cô giáo áo dài'],{toc:3,nu:1,ao:m('#f5f0e8','#c8b8d8'),aoK:'tron',vay:.14,taydai:1,quan:m('#f5f0e8'),giay:m('#8a4a5a'),giong:'Quỳnh Anh',sc:.96,mat:{nu:1}});
V('bac_ban_hang','Bác bán hàng chợ',['bác bán hàng','bà bán hàng','cô bán hàng chợ','bác hàng xén'],{toc:1,nu:1,da:daNau,ao:m('#c85a3a'),aoK:'hoa',taydai:1,quan:m('#3a2a3a'),giong:'Đoan Trang',sc:.94,bung:.10,mat:{kieu:'me',nu:1}});
V('ban_lua','Bạn gái cùng lớp áo tím',['bạn cùng lớp','bạn gái cùng lớp','bạn học của chị'],{toc:1,nu:1,toc_:nau,ao:m('#9a6ac8'),aoK:'tron',quan:m('#3a3f6a'),giay:m('#f5f2ea'),giong:'Quỳnh Anh',sc:.82,mat:{nu:1}});
V('em_be_hang_xom','Em bé hàng xóm',['em bé','bé hàng xóm','em nhỏ'],{toc:0,ao:m('#8fd0a0'),aoK:'tron',quan:m('#f2c93c'),giay:m('#e86a7a'),giong:'Trúc Ly',sc:.55,mat:{nu:1}});
V('meo_muop','Mèo mướp',['mèo mướp','con mèo','mèo nhà','con mướp','mướp','con mun','mun','con mèo mun'],{thu:'meo',sc:.30});
V('ga_mai','Gà mái',['gà mái','con gà','gà nhà'],{thu:'ga',sc:.32});
V('cho_vang','Chó vàng nhỏ',['chó vàng','con chó','chó nhà','con vện','vện','con mực','mực','chó mực','con vàng','con phèn','phèn','con lu','con đốm chó','chó đốm','con vện vện'],{thu:'cho',sc:.38});
V('chim_se','Chim sẻ',['chim sẻ','con chim','chim nhỏ'],{thu:'chim',sc:.18});
V('be_gai','Bé gái',['bé gái','cô bé con','cháu gái','con bé'],{toc:3,nu:1,ao:m('#ffd35a'),aoK:'tron',vay:.36,quan:m('#ffd35a'),giay:m('#d8607a'),giong:'Trúc Ly',sc:.68,mat:{nu:1}});
// ---- cổ tích ----
V('trai_ngheo','Chàng trai nghèo',['chàng trai nghèo','thạch sanh','tiều phu','chàng tiều phu','anh nông dân','nông dân','người em','khoai','anh khoai','chử đồng tử'],{toc:4,da:daNau,khan:m('#8a5a34'),ao:m('#a8703f'),aoK:'co_trang',quan:m('#6a4a34'),giay:m('#8a6a44'),giong:'Quốc Tuấn'});
V('co_tam','Cô Tấm',['tấm','cô tấm','cô gái nghèo','thiếu nữ','nàng'],{toc:3,nu:1,taydai:1,ao:m('#b87a5a'),aoK:'co_trang',vay:.16,quan:m('#5a3a3a'),giay:m('#8a5a44'),khan:m('#4a7a5a'),bang:0,giong:'Trúc Ly',sc:.95,mat:{nu:1}});
V('co_cam','Cô Cám',['cám','cô cám','người chị','cô em'],{toc:1,nu:1,taydai:1,ao:m('#d8b03a','#9a5a3a'),aoK:'co_trang',vay:.16,quan:m('#6a3a4a'),giay:m('#8a3a44'),giong:'Ngọc Linh',sc:.95,mat:{nu:1}});
V('di_ghe','Dì ghẻ',['dì ghẻ','mụ dì ghẻ','mẹ ghẻ','mụ phù thủy','mụ'],{toc:1,nu:1,taydai:1,ao:m('#6a2f5a'),aoK:'co_trang',vay:.14,quan:m('#3a1f3a'),giong:'Đoan Trang',sc:.96,mat:{gia:1,nu:1}});
V('but','Ông Bụt',['bụt','ông bụt','ông tiên','thần','thần tiên','tiên ông','lão tiên'],{toc:4,toc_:['#f4f4fa','#a8a8d0'],da:daGia,rau:.30,taydai:1,khan:m('#e8c25a'),ao:m('#fbf4dc','#b0a4d0'),aoK:'co_trang',vay:.12,quan:m('#e8dcc0'),giay:m('#a8864c'),giong:'Thanh Bình',mat:{gia:1,mep:'#eeeef6'}});
V('vua','Nhà vua',['vua','nhà vua','hoàng đế','đức vua','ngọc hoàng','diêm vương','long vương'],{toc:4,bang:1,khan:m('#f0c03a','#a86a2a'),rau:.14,taydai:1,ao:m('#f0b83a','#b0662a'),aoK:'long_bao',vay:.12,quan:m('#c8362c'),giay:m('#5a2a24'),giong:'Phạm Tuyên',sc:1.04,mat:{mep:'#281d24'}});
V('hoang_hau','Hoàng hậu',['hoàng hậu','quý phi','quý phi độc ác','công nương'],{toc:1,nu:1,bang:1,khan:m('#f0c03a','#a86a2a'),taydai:1,ao:m('#c8362c'),aoK:'long_bao',vay:.12,quan:m('#c8362c'),giong:'Mai Anh',sc:.97,mat:{nu:1}});
V('hoang_tu','Hoàng tử',['hoàng tử','thái tử','vương gia','vương gia lạnh lùng','chàng hoàng tử'],{toc:4,khan:m('#f0c03a','#a86a2a'),taydai:1,ao:m('#3f7fc0'),aoK:'long_bao',vay:.16,quan:m('#2a4a7a'),giay:m('#3a2a2a'),giong:'Thiện Minh'});
V('cong_chua','Công chúa',['công chúa','tiên nữ','nàng tiên','cô tiên','tiểu thư xuyên không','cung nữ'],{toc:3,nu:1,bang:1,khan:m('#ffd76a','#b0803a'),taydai:1,ao:m('#f5a8c8','#a8629a'),aoK:'co_trang',vay:.12,quan:m('#f5a8c8'),giong:'Mai Anh',sc:.95,mat:{nu:1}});
V('linh','Lính hầu',['lính','lính hầu','quan','quan lại','tướng quân','thái giám','lính canh'],{toc:5,bang:1,khan:m('#c8362c'),taydai:1,ao:m('#a8402f'),aoK:'co_trang',vay:.36,quan:m('#3a3f5a'),giay:m('#2a2030'),giong:'Xuân Vĩnh'});
V('phu_ong','Phú ông',['phú ông','địa chủ','lý thông','bá hộ','lão nhà giàu','người anh'],{toc:4,bang:1,khan:m('#2f4a8a'),bung:.18,taydai:1,ao:m('#6a3f8a'),aoK:'long_bao',vay:.16,quan:m('#3a2a4a'),giong:'Xuân Vĩnh',mat:{mep:'#281d24'}});
V('me_ngheo','Mẹ nghèo',['mẹ nghèo','bà mẹ nghèo','bà lão nghèo','người mẹ'],{toc:1,nu:1,toc_:['#8a828a','#4a4458'],da:daNau,taydai:1,ao:m('#8a6a50'),aoK:'co_trang',vay:.18,quan:m('#4a3a34'),giong:'Đoan Trang',sc:.92,mat:{gia:1,nu:1}});
V('anh_nong_dan','Anh nông dân mập áo vàng',['anh nông dân','nông dân mập','anh mập áo vàng','anh hàng xóm mập','người nuôi cá'],{toc:0,da:daNau,bung:.17,ao:m('#f2c93c'),aoK:'tron',quan:m('#3a5a8a'),giay:m('#6a4a2c'),giong:'Thiện Minh',sc:1.0,mat:{gia:0}});
V('ba_que_tim','Bà quê áo tím tóc bạc',['bà quê áo tím','bà áo tím','bà vợ ông','bà hàng xóm quê'],{toc:1,nu:1,toc_:bac,da:daGia,taydai:1,ao:m('#8a4a8a'),aoK:'cai_giua',quan:m('#2c2a3c'),giong:'Ngọc Linh',sc:.88,cong:.12,mat:{gia:1,nu:1}});
V('yeu_quai','Yêu quái',['yêu quái','chằn tinh','quỷ','đại bàng','yêu tinh','hồ ly'],{toc:0,toc_:m('#c8362c'),da:['#9fc07a','#4f7a5a'],ao:m('#4a3a5a'),aoK:'co_trang',vay:.36,quan:m('#3a2a3a'),giay:m('#4f7a5a'),giong:'Xuân Vĩnh',sc:1.12,bung:.10});
// ---- vai Phim test: combat / học sinh / xưởng vẽ (02/01) ----
V('kiem_si','Kiếm sĩ trẻ',['kiếm sĩ','kiếm sĩ trẻ','hiệp sĩ','võ sĩ','cao thủ kiếm','đại hiệp'],{toc:0,toc_:['#2a3a6a','#141c3a'],ao:m('#2f6fb8'),aoK:'co_trang',vay:.20,taydai:1,quan:m('#26324e'),giay:m('#3a2a2a'),giong:'Minh Đức',sc:1.0});
V('phap_su_lua','Nữ pháp sư lửa',['pháp sư lửa','nữ pháp sư','pháp sư','phù thủy lửa','ma pháp sư'],{toc:3,nu:1,toc_:['#c83a2a','#6a1a2a'],ao:m('#e2483a'),aoK:'co_trang',vay:.30,taydai:1,quan:m('#7a2430'),giay:m('#8a2a3a'),giong:'Quỳnh Anh',sc:.96,mat:{nu:1}});
V('hoc_sinh_nu','Học sinh nữ',['học sinh nữ','nữ sinh','học trò nữ'],{toc:3,nu:1,ao:m('#ffffff','#b8c4dc'),aoK:'so_mi',vay:.40,quan:m('#2f4a8a'),giay:m('#ffffff','#a8a4cc'),giong:'Đoan Trang',sc:.88,mat:{nu:1}});
V('hoc_sinh_nam','Học sinh nam',['học sinh nam','nam sinh','học trò nam','học sinh'],{toc:5,ao:m('#ffffff','#b8c4dc'),aoK:'so_mi',quan:m('#2f4a8a'),giay:m('#3a3f5a'),giong:'Adam bựa',sc:.90});
V('hoa_si','Họa sĩ trẻ',['họa sĩ','họa sĩ trẻ','họa sĩ anime','người vẽ tranh'],{toc:1,nu:1,toc_:['#5a3828','#2c1a1c'],ao:m('#f2b84b'),aoK:'tron',quan:m('#4a5a7a'),giay:m('#e8e4da'),giong:'Quỳnh Anh',sc:.95,mat:{nu:1}});
V('nhan_vat_anime','Nhân vật anime nhỏ',['nhân vật anime','nhân vật anime nhỏ','nhân vật chưa tô màu','nhân vật trong tranh'],{toc:0,toc_:['#3f8fd0','#1f4a7a'],ao:m('#e2483a'),aoK:'tron',quan:m('#ffd35a'),giay:m('#e2483a'),giong:'Mít clone',sc:.72});}
const NU_TEN=/^(linh|hoa|lan|ngọc|mai|hương|thảo|trang|huyền|vy|vi|my|hà|thu|hằng|nga|yến|nhung|ngân|chi|quỳnh|trâm|thủy|thúy|hạnh|loan|phương|như|diệp|châu|minh châu|ánh|tuyết|bích|dung|oanh|xuân|nhi|hiền|đào|cúc)$/;
// tên hoặc kiểu nhân vật -> mã vai. Trả null nếu không đoán được
function timVai(s){s=s.normalize('NFC').toLowerCase().replace(/giọng\s+.*/,'').replace(/[.,]/g,' ').replace(/\s+/g,' ').trim();let b=null,d=0;for(const[id,v]of Object.entries(VAI)){if(!v.goi)continue;for(const g of[v.ten.toLowerCase(),...v.goi]){if(g===s)return id;if(g.length>2&&g.length>d&&new RegExp('(^|\\s)'+g+'($|\\s)').test(s)){d=g.length;b=id;}}}if(b)return b;const cuoi=s.split(' ').pop();return NU_TEN.test(cuoi)||NU_TEN.test(s)?'nu':null;}
const _AO={};function aoCua(id){const k=(VAI[id]||VAI.nam).aoK||'tron';if(_AO[k])return _AO[k];if(k==='nam')return _AO[k]=aoNguoi(0);if(k==='nam_balo')return _AO[k]=aoNguoi(1);if(k==='me')return _AO[k]=aoVai('me');
 const c=cvs(2048,1024),g=c.getContext('2d'),M='rgba(50,34,80,.72)';g.save();const nep=()=>{net(g,[[330,900],[400,830],[430,720]],15,M);net(g,[[700,910],[640,840],[620,740]],15,M);net(g,[[250,700],[330,712],[390,672]],12,M);net(g,[[470,960],[500,900],[490,820]],11,M);};
 if(k==='so_mi'){net(g,[[512,170],[515,560],[512,980]],8,M);for(const y of[300,450,600,750,890]){g.fillStyle='#fff';g.beginPath();g.arc(536,y,12,0,7);g.fill();g.lineWidth=4;g.strokeStyle=M;g.stroke();}for(const s of[-1,1]){g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(512,240);g.lineTo(512+s*120,120);g.lineTo(512+s*170,250);g.fill();net(g,[[512,240],[512+s*90,262],[512+s*170,250]],8,M);}g.lineWidth=7;g.strokeStyle=M;g.strokeRect(640,400,130,130);}
 if(k==='ca_vat'){net(g,[[512,220],[515,560],[512,980]],6,M);g.fillStyle='#c8362c';g.beginPath();g.moveTo(482,214);g.lineTo(542,214);g.lineTo(530,270);g.lineTo(566,700);g.lineTo(512,770);g.lineTo(458,700);g.lineTo(494,270);g.fill();g.lineWidth=7;g.strokeStyle='#3a1020';g.stroke();g.fillStyle='#2f6fb8';g.fillRect(650,430,120,84);g.fillStyle='#fff';g.fillRect(662,452,96,14);g.fillRect(662,478,64,12);}
 if(k==='vest'){g.fillStyle='#fbfbff';g.beginPath();g.moveTo(400,110);g.lineTo(624,110);g.lineTo(512,620);g.fill();g.fillStyle='#a8283a';g.beginPath();g.moveTo(488,190);g.lineTo(536,190);g.lineTo(546,480);g.lineTo(512,590);g.lineTo(478,480);g.fill();for(const s of[-1,1]){g.fillStyle='rgba(20,16,40,.42)';g.beginPath();g.moveTo(512+s*110,110);g.lineTo(512+s*200,330);g.lineTo(512+s*140,360);g.lineTo(512+s*160,430);g.lineTo(512,650);g.fill();g.lineWidth=8;g.strokeStyle='rgba(16,12,30,.9)';g.beginPath();g.moveTo(512+s*110,110);g.lineTo(512,630);g.stroke();}net(g,[[512,630],[514,800],[512,980]],8,'#14101e');for(const y of[700,820]){g.fillStyle='#d8b04a';g.beginPath();g.arc(540,y,15,0,7);g.fill();}}
 if(k==='hoa'){const R=sr(6);for(let i=0;i<52;i++){const x=190+R()*650,y=140+R()*800;g.fillStyle='rgba(255,240,200,.8)';for(let j=0;j<5;j++){g.beginPath();g.arc(x+Math.cos(j*1.257)*14,y+Math.sin(j*1.257)*14,9,0,7);g.fill();}g.fillStyle='#c8362c';g.beginPath();g.arc(x,y,7,0,7);g.fill();}net(g,[[512,150],[516,500],[512,960]],8,M);}
 if(k==='cai_giua'){net(g,[[512,150],[516,500],[512,980]],9,M);for(const y of[260,400,540,680,820]){g.fillStyle='#3a2430';g.fillRect(476,y,74,13);g.beginPath();g.arc(550,y+6,13,0,7);g.fill();}}
 if(k==='co_trang'||k==='long_bao'){const B=k==='long_bao'?'#e8b84a':'rgba(255,246,220,.75)';for(const[p,w]of[[[[330,90],[470,330],[640,560]],70],[[[694,90],[600,260],[520,370]],70]]){net(g,p,w+16,'rgba(40,24,50,.85)');net(g,p,w,B);}g.fillStyle='rgba(40,24,50,.9)';g.fillRect(150,690,730,96);g.fillStyle=k==='long_bao'?'#c8362c':'#6a4a3a';g.fillRect(150,700,730,76);if(k==='long_bao'){g.fillStyle='#ffe08a';g.fillRect(462,690,100,96);g.lineWidth=12;g.strokeStyle='#e8b84a';g.beginPath();g.arc(560,500,96,0,7);g.stroke();for(let i=0;i<34;i++){const a=i*.21,r=16+i*1.9;g.fillStyle='#ffe08a';g.beginPath();g.arc(560+Math.cos(a)*r,500+Math.sin(a)*r,11-i*.2,0,7);g.fill();}}}
 nep();g.restore();return _AO[k]=c;}
const matVai=(id,e,o={})=>matNguoi(e,{...((VAI[id]||{}).mat||{}),...o});

// ---- THÚ NUÔI: vẽ 2D cạnh chân người, không nói tiếng người ----
// veThuNuoi(g, loai, x, yDat, s, huong, t, o): s = số px của 1 mét; huong 1 quay phải, -1 quay trái
// o: {nhay:0..1 độ cao nhảy, nam:1 nằm, chay:1 đang chạy (chân động)}
function veThuNuoi(g,loai,x,y,s,huong,t,o={}){
 const M='#2a1420',nhay=(o.nhay||0)*.16*s,nam=o.nam?1:0,chay=o.chay?1:0;
 g.save();g.translate(x,y-nhay);g.scale((huong<0?-1:1)*s/100,s/100);g.lineJoin='round';g.lineCap='round';
 const el=(cx,cy,rx,ry,c,rot=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(cx,cy,rx,ry,rot,0,7);g.fill();g.lineWidth=3.2;g.strokeStyle=M;g.stroke();};
 const chan=(cx,cy,len,c,pha)=>{const d=chay?Math.sin(t*16+pha)*9:0;g.strokeStyle=c;g.lineWidth=8;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+d,cy+len);g.stroke();g.strokeStyle=M;g.lineWidth=2;g.beginPath();g.moveTo(cx+d-4,cy+len+1);g.lineTo(cx+d+5,cy+len+1);g.stroke();};
 if(loai==='heo'){
  const hong='#f7a8b8',hongDam='#ee7f9c',den='#3a2a34',thanY=(nam?-13:-22)+(nam?Math.sin(t*2.1)*.8:chay?Math.abs(Math.sin(t*16))*2.2:Math.sin(t*2.6)*1.6);
  // đuôi xoăn
  g.strokeStyle=hongDam;g.lineWidth=4.5;g.beginPath();g.arc(-31,thanY-4+Math.sin(t*(chay?16:7))*2.2,6,2.6,8.6);g.stroke();
  if(!nam){chan(-17,-12,12,hongDam,0);chan(14,-12,12,hongDam,3.1);}
  el(0,thanY,32,nam?15:19,hong);
  g.globalAlpha=.35;el(2,thanY+9,24,9,'#d86a88');g.globalAlpha=.5;el(-6,thanY-10,17,7,'#ffd0dc');g.globalAlpha=1;
  // đốm đen
  el(-13,thanY-6,7.5,5.5,den,.4);el(9,thanY+5,6,4.5,den,-.3);el(-24,thanY+6,4.5,3.8,den,.2);
  if(!nam){chan(-8,-11,11,hong,3.1);chan(22,-11,11,hong,0);}
  // đầu + tai + mõm
  el(29,thanY-7,16,15,hong);
  g.fillStyle=hongDam;g.beginPath();g.moveTo(18,thanY-19);g.quadraticCurveTo(24,thanY-31,31,thanY-20);g.quadraticCurveTo(24,thanY-15,18,thanY-19);g.fill();g.lineWidth=3;g.strokeStyle=M;g.stroke();
  el(43,thanY-3,8.5,7,'#fbc2cf');
  el(40.5,thanY-3,1.8,2.6,M);el(46,thanY-3,1.8,2.6,M);
  el(31,thanY-11,3.4,4.2,'#fff');el(32,thanY-11,2,2.8,M);
  g.globalAlpha=.55;el(24,thanY+1,5,3.4,'#f0708c');g.globalAlpha=1;
 }else if(loai==='cho'){
  const nau='#c98c50',dam='#8a5a30',thanY=(nam?-12:-24)+(nam?Math.sin(t*2)*.8:chay?Math.abs(Math.sin(t*16))*2.4:Math.sin(t*2.8)*1.5);
  g.strokeStyle=dam;g.lineWidth=6;g.beginPath();g.moveTo(-28,thanY-4);g.quadraticCurveTo(-42,thanY-16,-38,thanY-26+(chay?Math.sin(t*14)*4:0));g.stroke();
  if(!nam){chan(-16,-13,13,dam,0);chan(15,-13,13,dam,3.1);}
  el(0,thanY,30,nam?13:16,nau);el(-6,thanY+2,17,10,'#f2e2c8');
  if(!nam){chan(-7,-12,12,nau,3.1);chan(23,-12,12,nau,0);}
  el(28,thanY-10,15,14,nau);
  el(20,thanY-12,7,13,dam,.5); // tai cụp
  el(41,thanY-4,9,6.5,'#f2e2c8');el(48,thanY-6,3.4,3,M);
  el(32,thanY-14,3.2,4,'#fff');el(33,thanY-14,1.9,2.7,M);
 }else{ // mèo
  const cam='#f0a04a',dam='#c97a2c',thanY=(nam?-10:-20)+(nam?Math.sin(t*2.2)*.7:chay?Math.abs(Math.sin(t*16))*2.2:Math.sin(t*2.4)*1.4);
  g.strokeStyle=cam;g.lineWidth=6;g.beginPath();g.moveTo(-26,thanY-2);g.quadraticCurveTo(-44,thanY-8,-40,thanY-30+Math.sin(t*3)*4);g.stroke();
  if(!nam){chan(-14,-11,11,dam,0);chan(14,-11,11,dam,3.1);}
  el(0,thanY,28,nam?12:15,cam);
  g.strokeStyle=dam;g.lineWidth=4;for(const dx of[-14,-4,6]){g.beginPath();g.moveTo(dx,thanY-13);g.lineTo(dx+2,thanY-4);g.stroke();}
  if(!nam){chan(-6,-10,10,cam,3.1);chan(21,-10,10,cam,0);}
  el(27,thanY-9,14,13,cam);
  for(const dx of[-8,7]){g.fillStyle=cam;g.beginPath();g.moveTo(27+dx-6,thanY-18);g.lineTo(27+dx,thanY-31);g.lineTo(27+dx+7,thanY-17);g.fill();g.lineWidth=3;g.strokeStyle=M;g.stroke();}
  el(31,thanY-11,3,3.8,'#fff');el(32,thanY-11,1.7,2.6,M);
  el(40,thanY-4,2.6,2,'#e86a7a');
  g.strokeStyle=M;g.lineWidth=1.8;for(const dy of[-3,0,3]){g.beginPath();g.moveTo(38,thanY-3+dy*.6);g.lineTo(52,thanY-5+dy*1.6);g.stroke();}
 }
 g.restore();
}
const TIENG_THU={heo:'heo_un',cho:'cho_sua',meo:'meo_keu'};
// ảnh xem trước thú nuôi (kho / xuất ảnh)
function anhThu(loai,co_=512){const c=cvs(co_,co_),g=c.getContext('2d');g.fillStyle='#efe6d2';g.fillRect(0,0,co_,co_);
 g.fillStyle='#cfe3b8';g.fillRect(0,co_*.78,co_,co_*.22);veThuNuoi(g,loai,co_/2,co_*.80,co_*.82,1,1,{});return c;}
// gà mái + chim sẻ (thú nuôi thêm)
const _veThuNuoiGoc=veThuNuoi;
veThuNuoi=function(g,loai,x,y,s,huong,t,o={}){
 if(loai!=='ga'&&loai!=='chim')return _veThuNuoiGoc(g,loai,x,y,s,huong,t,o);
 const M='#2a1420',nhay=(o.nhay||0)*.16*s,nam=o.nam?1:0,chay=o.chay?1:0;
 g.save();g.translate(x,y-nhay);g.scale((huong<0?-1:1)*s/100,s/100);g.lineJoin='round';g.lineCap='round';
 const el=(cx,cy,rx,ry,c,rot=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(cx,cy,rx,ry,rot,0,7);g.fill();g.lineWidth=3.2;g.strokeStyle=M;g.stroke();};
 if(loai==='ga'){
  const nau='#b8703a',dam='#8a4a26',thanY=nam?-12:-24,moc=chay?Math.sin(t*14)*3:Math.sin(t*2.2)*1.5;
  g.fillStyle=dam;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-24,thanY-4);g.quadraticCurveTo(-44,thanY-22-i*7,-34+i*7,thanY-30-i*4);g.quadraticCurveTo(-26,thanY-16,-18,thanY-8);g.fill();g.lineWidth=2.6;g.strokeStyle=M;g.stroke();}
  if(!nam)for(const dx of[-8,10]){g.strokeStyle='#e8a83a';g.lineWidth=4.5;g.beginPath();g.moveTo(dx,-12);g.lineTo(dx+(chay?Math.sin(t*16+dx)*7:0),0);g.stroke();}
  el(0,thanY,29,nam?13:18,nau,-.25);el(-2,thanY+3,19,11,'#d89a58',-.25);
  el(24,thanY-16+moc*.4,11,11,'#c98c50');
  g.fillStyle='#e2483a';for(let i=0;i<3;i++)el(18+i*6,thanY-27+moc*.4,4.5,6,'#e2483a');
  g.fillStyle='#f2b83a';g.beginPath();g.moveTo(33,thanY-17+moc*.4);g.lineTo(45,thanY-13+moc*.4);g.lineTo(33,thanY-9+moc*.4);g.fill();g.lineWidth=2.6;g.strokeStyle=M;g.stroke();
  el(27,thanY-18+moc*.4,2.8,3.4,'#fff');el(28,thanY-18+moc*.4,1.7,2.4,M);
  el(30,thanY-6+moc*.4,4,6,'#e2483a');
 }else{
  const nau='#9a7a58',dam='#6a4a34',thanY=nam?-8:-16,vo=chay||nhay>2?Math.sin(t*26)*.7:0;
  g.fillStyle=dam;g.beginPath();g.moveTo(-18,thanY+2);g.lineTo(-36,thanY+10);g.lineTo(-32,thanY+16);g.lineTo(-14,thanY+8);g.fill();g.lineWidth=2.4;g.strokeStyle=M;g.stroke();
  if(!nam)for(const dx of[-4,7]){g.strokeStyle='#c98c50';g.lineWidth=3.4;g.beginPath();g.moveTo(dx,-8);g.lineTo(dx,0);g.stroke();}
  el(0,thanY,21,nam?10:14,nau,-.2);el(2,thanY+4,13,8,'#f2e6d0',-.2);
  el(-2,thanY-3,14,8,dam,-.5+vo*.5);
  el(19,thanY-11,10,9.5,nau);el(21,thanY-6,6,5,'#3a2a24');
  g.fillStyle='#e8a83a';g.beginPath();g.moveTo(28,thanY-12);g.lineTo(38,thanY-9);g.lineTo(28,thanY-6);g.fill();g.lineWidth=2.4;g.strokeStyle=M;g.stroke();
  el(22,thanY-13,2.6,3.2,'#fff');el(23,thanY-13,1.6,2.2,M);
 }
 g.restore();
};
TIENG_THU.ga='ga_cuc';TIENG_THU.chim='chim_hot';

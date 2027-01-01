// KHO LÀNG QUÊ TỰ HỌC (31/12/2026): rà soát truyện gia đình làng quê thường gặp còn thiếu
// -> thêm cảnh/đạo cụ/nhân vật/thú/biểu cảm/hành động vào kho thật. Mục vẽ thô chưa đạt
// xem trước để ở danh sách TEST cuối file, không đưa vào kho thật.
// Nạp sau may.js: bổ sung vào KHO/NOI_/VAT/VAI/NET/CUCHI/CU_KHAC/BANG_HD dùng chung mọi phim.

// ---------- CẢNH làng quê (dựng trên nền đã đạt, đổi tên/buổi/ánh sáng/điểm nhấn) ----------
const _canhQue=(id,goc,ten,buoi,o={})=>{KHO[id]={...KHO[goc],ten,buoi:buoi||KHO[goc].buoi,...o};};
_canhQue('san_phoi_thoc','san_nha_que','Sân phơi thóc nhà quê',['sang','chieu'],{hat:{sang:['bui'],chieu:['canh']}});
_canhQue('chuong_ga','san_nha_que','Chuồng gà sau nhà',['sang','chieu']);
_canhQue('vuon_rau','canh_dong','Vườn rau sau nhà',['sang','chieu'],{hat:['canh']});
_canhQue('tram_xa','lop_hoc','Trạm xá xã',['nhaSang']);
_canhQue('ben_do','ben_song','Bến đò ngang',['sang','chieu'],{hat:['canh']});
_canhQue('dinh_lang','lang_da','Đình làng, lễ hội',['sang','chieu','dem'],{hat:{sang:['canh'],chieu:['canh'],dem:['dom']}});
_canhQue('ruong_ma','ruong_lua','Ruộng mạ xanh',['sang','chieu']);
_canhQue('bai_chan_trau','canh_dong','Bãi chăn trâu',['sang','chieu']);
_canhQue('duong_dat_lang','ngo_lang','Đường đất làng',['sang','chieu','dem']);
_canhQue('nha_van_hoa','lang_da','Nhà văn hóa thôn',['sang','chieu','dem']);
_canhQue('bo_muong','cau_ao','Bờ mương, cầu tre',['sang','chieu']);
_canhQue('tiem_tap_hoa','cua_hang','Tiệm tạp hóa đầu làng',['nhaSang','nha']);
_canhQue('quan_nuoc','quan_mi','Quán nước đầu làng',['nhaSang','nha']);
_canhQue('san_kho_htx','san_nha_que','Sân kho hợp tác xã',['sang','chieu']);
_canhQue('lo_gach','xuong','Lò gạch ven sông',['nhaSang']);
_canhQue('cong_chao_thon','lang_da','Cổng chào thôn',['sang','chieu','dem']);
Object.assign(NOI_,{
 san_phoi_thoc:['sân phơi thóc','sân phơi lúa','sân phơi','chỗ phơi thóc'],
 chuong_ga:['chuồng gà','chuồng vịt','chuồng lợn','chuồng heo','chuồng trâu','chuồng bò','sau chuồng'],
 vuon_rau:['vườn rau','vườn sau nhà','vườn nhà','ngoài vườn','vườn cây','vườn chuối','vườn'],
 tram_xa:['trạm xá','trạm y tế','phòng khám xã','bệnh xá'],
 ben_do:['bến đò','bến đò ngang','bến thuyền','trên thuyền','trên đò','con đò'],
 dinh_lang:['đình làng','sân đình làng','trước đình','hội làng','lễ hội làng','chùa làng','sân chùa'],
 ruong_ma:['ruộng mạ','ruộng cấy','đồng mạ','ruộng đang cấy'],
 bai_chan_trau:['bãi chăn trâu','bãi cỏ','đồng cỏ','bãi chăn bò'],
 duong_dat_lang:['đường đất','đường làng đất','lối mòn','đường đê đất'],
 nha_van_hoa:['nhà văn hóa','nhà văn hoá','hội trường thôn','sân nhà văn hóa'],
 bo_muong:['bờ mương','mương nước','kênh mương','cầu tre','bờ kênh'],
 tiem_tap_hoa:['tiệm tạp hóa','tiệm tạp hoá','quán tạp hóa','cửa hàng tạp hóa','hàng xén'],
 quan_nuoc:['quán nước','quán nước đầu làng','quán chè chén','hàng nước'],
 san_kho_htx:['sân kho','sân kho hợp tác xã','kho thóc','sân hợp tác xã'],
 lo_gach:['lò gạch','bãi gạch','xưởng gạch'],
 cong_chao_thon:['cổng chào','cổng thôn','cổng xóm','đầu thôn']});
Object.assign(AMB,{san_phoi_thoc:'que',chuong_ga:'que',vuon_rau:'que',tram_xa:'phong',ben_do:'que',dinh_lang:'que',ruong_ma:'que',bai_chan_trau:'que',duong_dat_lang:'que',nha_van_hoa:'que',bo_muong:'que',tiem_tap_hoa:'pho',quan_nuoc:'bep',san_kho_htx:'que',lo_gach:'xuong',cong_chao_thon:'que'});
delete NOI_GAN['vườn'];

// ---------- ĐẠO CỤ làng quê (vẽ khối thật, cầm tay/đặt đất) ----------
vat('cao_thoc','cào thóc',['cái cào','cào phơi thóc'],'dai',L=>{L.ong([0,-.55,0],[0,.62,0],.02,.02,'#9a6638',3,8);L.hop(-.30,-.62,-.03,.30,-.55,.03,'#8a5a30',3);for(let i=-4;i<=4;i++)L.ong([i*.07,-.55,0],[i*.07,-.72,0],.008,.005,'#6a4226',3,5);});
vat('thung_thoc','thúng thóc',['thúng lúa','thúng gạo đầy'],'xach',L=>{L.tien(0,-.42,0,[[.20,0],[.30,.34],[.31,.36],[.29,.36]],'#d8b06a',4,{n:28});L.tien(0,-.10,0,[[.27,0],[0,.05]],'#e8c25a',0,{n:24});for(const s of[-1,1])L.ong([s*.29,-.10,0],[s*.10,.02,0],.008,.008,'#8a5a30',0,6);});
vat('ro_trung','rổ trứng',['rổ trứng gà','giỏ trứng'],'hai',L=>{L.tien(0,-.20,0,[[.13,0],[.22,.16],[.23,.18]],'#c98c4a',4,{n:24});for(const[x,z]of[[0,0],[-.11,.05],[.11,.05],[-.06,-.09],[.07,-.09],[0,.12]])L.mem(x,-.02,z,.055,.07,.055,'#f7ead0',0,.9);});
vat('trung_ga','trứng gà',['quả trứng','trứng'],'mot',L=>{L.mem(0,0,0,.055,.07,.055,'#f7ead0',0,.9);});
vat('gio_rau','giỏ rau',['rổ rau','giỏ rau muống'],'xach',L=>{L.tien(0,-.40,0,[[.16,0],[.24,.30],[.25,.32]],'#b8843c',4,{n:24});const R=sr(9);for(let i=0;i<9;i++)L.mem((R()-.5)*.3,-.06+R()*.06,(R()-.5)*.3,.09,.05,.09,['#4d9a4c','#6fb04a','#2f7a4a'][i%3],8,.8);for(const s of[-1,1])L.ong([s*.23,-.10,0],[0,.04,0],.008,.008,'#8a5a30',0,6);});
vat('may_do_huyet_ap','máy đo huyết áp',['bao đo huyết áp','máy đo áp huyết'],'hai',L=>{L.hop(-.16,-.10,-.05,.02,.10,.05,'#3a4a6a');L.mem(-.07,0,-.055,.055,.055,.012,'#fbf6ec',0,.8);L.ong([.02,.06,0],[.22,.02,0],.012,.012,'#2a2c40',0,6);L.hop(.18,-.12,-.07,.30,.10,.07,'#5a7a9a');});
vat('thuyen_nan','thuyền nan',['con thuyền','thuyền gỗ','đò ngang'],'dat',L=>{L.mem(0,.18,0,1.15,.20,.34,'#8a5a34',3,.45);L.mem(0,.34,0,1.02,.08,.27,'#6a4226',3,.5);for(const x of[-.55,0,.55])L.hop(x-.16,.36,-.26,x+.16,.42,.26,'#c98c50',3);for(const s of[-1,1])L.mem(s*1.12,.34,0,.16,.10,.20,'#a86a3a',3,.6);});
vat('mai_cheo','mái chèo',['cây chèo','chèo thuyền'],'dai',L=>{L.ong([0,-.55,0],[0,.55,0],.022,.018,'#9a6638',3,8);L.mem(0,-.68,0,.075,.20,.02,'#b8843c',3,.5);});
vat('trong_hoi','trống hội',['cái trống','trống đình','trống làng'],'dat',L=>{L.tien(0,0,0,[[.34,0],[.40,.22],[.40,.48],[.34,.70]],'#b8322c',0,{n:30});L.tien(0,.68,0,[[.34,0],[0,.02]],'#f2e2c8',0,{n:26});for(let i=0;i<10;i++){const a=i/10*6.283;L.mem(Math.cos(a)*.40,.35,Math.sin(a)*.40,.025,.025,.025,'#e8c25a',0,.8);}for(const s of[-1,1])L.ong([s*.30,0,.18],[s*.18,.30,.10],.03,.03,'#6a4226',3,7);});
vat('bo_ma','bó mạ',['bó lúa','mạ non','cây mạ','mạ'],'hai',L=>{const R=sr(4);for(let i=0;i<14;i++){const x=(R()-.5)*.16,z=(R()-.5)*.16;L.ong([x,-.22,z],[x*2.2,.26+R()*.1,z*2.2],.008,.004,['#4d9a4c','#6fb04a','#86bd58'][i%3],8,5);}L.hop(-.07,-.16,-.07,.07,-.10,.07,'#c9a45a');});
vat('quat_nan','quạt nan',['quạt tre','quạt giấy'],'mot',L=>{L.mem(0,.10,0,.24,.20,.015,'#e8d098',4,.55);for(let i=-3;i<=3;i++)L.ong([0,-.16,0],[i*.07,.26,0],.006,.004,'#b8843c',3,5);L.ong([0,-.24,0],[0,-.10,0],.014,.014,'#8a5a30',3,7);});
vat('quat_mo','quạt mo',['quạt mo cau'],'mot',L=>{L.mem(0,.08,0,.17,.24,.018,'#d8b06a',4,.6);L.ong([0,-.26,0],[0,-.08,0],.016,.013,'#a87a3a',3,7);});
vat('choi_dot','chổi đót',['chổi quét nhà'],'dai',L=>{L.ong([0,-.05,0],[0,.60,0],.016,.016,'#c98c50',3,8);L.tien(0,-.60,0,[[.15,0],[.10,.24],[.04,.42]],'#d8b06a',11,{n:18});L.hop(-.05,-.22,-.045,.05,-.17,.045,'#8a5a30');});
vat('met_tre','mẹt tre',['cái mẹt','mẹt phơi'],'hai',L=>{L.tien(0,-.04,0,[[.34,0],[.36,.05],[.34,.07]],'#d8b06a',4,{n:32});L.tien(0,.02,0,[[.30,0],[0,.02]],'#e8c25a',0,{n:26});});
vat('nia_phoi','nia phơi',['cái nia','nia thóc'],'hai',L=>{L.tien(0,-.05,0,[[.38,0],[.42,.07],[.40,.10]],'#c9a45a',4,{n:34});L.tien(0,.03,0,[[.36,0],[0,.025]],'#e8c25a',0,{n:28});});
vat('sang_gao','sàng gạo',['cái sàng','sàng thóc'],'hai',L=>{L.tien(0,-.09,0,[[.32,0],[.34,.16],[.32,.18]],'#b8843c',4,{n:30});L.tien(0,.06,0,[[.30,0],[0,.02]],'#f5f2ea',0,{n:26});});
vat('coi_xay','cối xay',['cối xay lúa','cối đá'],'dat',L=>{L.tien(0,0,0,[[.34,0],[.38,.30],[.34,.34]],'#9a9486',12,{n:28});L.tien(0,.34,0,[[.30,0],[.26,.16],[.10,.20]],'#b0aca4',12,{n:24});L.ong([.10,.52,0],[.55,.62,0],.025,.02,'#8a5a30',3,8);});
vat('chay_gia','chày giã',['cái chày','chày giã gạo'],'dai',L=>{L.ong([0,-.50,0],[0,.45,0],.035,.028,'#9a6638',3,10);L.mem(0,-.56,0,.07,.09,.07,'#7a4a26',3,.7);});
vat('liem_gat','liềm gặt',['cái liềm','liềm cắt lúa','hái lúa','cái hái'],'mot',L=>{L.ong([0,-.22,0],[0,.04,0],.018,.016,'#8a5a30',3,8);const P=[[0,.04],[.10,.16],[.21,.20],[.29,.15],[.31,.03]];for(let i=0;i<P.length-1;i++)L.ong([...P[i],0],[...P[i+1],0],.020,.013,'#c9ccd6',0,7);});
vat('ung_cao_su','ủng cao su',['đôi ủng','ủng đi ruộng'],'hai',L=>{for(const s of[-1,1]){L.hop(s*.11-.07,-.30,-.06,s*.11+.07,.16,.06,'#2f4a3a');L.hop(s*.11-.07,-.34,-.06,s*.11+.07,-.26,.16,'#24402f');}});
vat('dep_to_ong','dép tổ ong',['đôi dép','dép nhựa'],'hai',L=>{for(const s of[-1,1]){L.mem(s*.11,-.05,0,.075,.03,.16,'#e8dcc0',0,.6);L.ong([s*.11,-.02,-.10],[s*.06,.03,.02],.012,.012,'#c9b890',0,6);L.ong([s*.11,-.02,-.10],[s*.16,.03,.02],.012,.012,'#c9b890',0,6);}});
vat('binh_tich','bình tích nước',['bình tích','ấm tích','tích nước chè'],'xach',L=>{L.tien(0,-.34,0,[[.15,0],[.19,.24],[.13,.42],[.15,.46]],'#7a8a9a',0,{n:24});L.ong([.15,-.06,0],[.26,.06,0],.026,.013,'#6a7a8a',0,9);L.ong([-.15,-.02,0],[-.22,.14,0],.013,.013,'#5a4632',0,7);L.ong([-.22,.14,0],[-.05,.24,0],.013,.013,'#5a4632',0,7);});
vat('dia_trau','đĩa trầu',['cơi trầu','đĩa trầu cau'],'hai',L=>{L.tien(0,-.04,0,[[.20,0],[.22,.035]],'#c9ccd6',0,{n:28});for(let i=0;i<6;i++){const a=i/6*6.283;L.mem(Math.cos(a)*.11,.02,Math.sin(a)*.11,.05,.025,.07,'#2f7a4a',8,.7);}L.mem(0,.04,0,.045,.04,.045,'#c98c50',0,.9);});
vat('ong_nho','ống nhổ',['ống nhổ trầu'],'xach',L=>{L.tien(0,-.30,0,[[.11,0],[.14,.16],[.09,.30],[.12,.34]],'#a86a3a',0,{n:22});});
vat('den_pin','đèn pin',['đèn pin cầm tay'],'mot',L=>{L.ong([0,-.16,0],[0,.10,0],.045,.055,'#3a4a6a',0,16);L.tien(0,.10,0,[[.075,0],[.085,.07]],'#5a6a8a',0,{n:18});L.mem(0,.18,0,.06,.015,.06,'#fff2c0',6,.9);});
vat('vong_day','võng đay',['cái võng','võng mắc'],'dat',L=>{for(const s of[-1,1])L.ong([s*1.05,.95,0],[s*.85,.42,0],.02,.02,'#8a6a38',0,7);for(let i=0;i<9;i++){const x=-.85+i*.2125,y=.42-Math.sin(i/8*Math.PI)*.22;L.hop(x-.10,y,-.30,x+.10,y+.035,.30,i%2?'#c9a45a':'#b8843c',4);}});
vat('chieu_coi','chiếu cói',['chiếc chiếu','chiếu trải'],'dat',L=>{L.hop(-.95,0,-.55,.95,.035,.55,'#e2c48e',4);for(let i=-4;i<=4;i++)L.hop(i*.2-.015,.035,-.55,i*.2+.015,.045,.55,i%2?'#c85a3a':'#4d9a4c');});
vat('men_bong','mền bông',['chăn bông','mền đắp'],'hai',L=>{L.mem(0,-.05,0,.30,.20,.09,'#7a9ac8',4,.4);L.hop(-.30,.08,-.095,.30,.15,.095,'#f2e6d0');});
vat('goi_om','gối ôm',['chiếc gối','gối nằm'],'hai',L=>{L.ong([-.34,0,0],[.34,0,0],.11,.11,'#e8a8b4',4,18);for(const s of[-1,1])L.mem(s*.36,0,0,.035,.09,.09,'#c96a7a',4,.8);});
vat('bo_huong','bó hương',['nén hương','cây hương','hương thắp'],'mot',L=>{for(let i=-2;i<=2;i++)L.ong([i*.018,-.26,0],[i*.03,.30,0],.006,.004,'#a84a3a',0,5);L.hop(-.05,-.30,-.03,.05,-.22,.03,'#e8c25a');});
vat('ao_ba_ba','áo bà ba',['chiếc áo bà ba'],'hai',L=>{L.hop(-.18,-.28,-.02,.18,.16,.02,'#8a5a7a');for(const s of[-1,1])L.hop(s*.18-.02,-.04,-.02,s*.32,.14,.02,'#7a4a6a');L.hop(-.04,.12,-.025,.04,.18,.025,'#6a3a5a');});
vat('khan_ran','khăn rằn',['khăn rằn quàng cổ'],'hai',L=>{L.hop(-.26,-.08,-.02,.26,.08,.02,'#3a3f5a');for(let i=-3;i<=3;i++)L.hop(i*.07-.012,-.08,-.025,i*.07+.012,.08,.025,'#f2e6d0');});
vat('gay_chong','gậy chống',['gậy tre chống','cây gậy chống'],'dai',L=>{L.ong([0,-.62,0],[0,.55,0],.022,.018,'#8a5a30',3,9);L.mem(0,.58,0,.05,.04,.05,'#6a4226',3,.8);});
VAT_GOC.push(...Object.keys(VAT).filter(k=>!VAT_GOC.includes(k)));

// ---------- NHÂN VẬT làng quê (khác mặt/tóc/tuổi/dáng/quần áo, giọng Bắc đúng nam/nữ/tuổi) ----------
const _vaiQue=(id,goc,ten,goi,o={})=>{VAI[id]={...VAI[goc],id,ten,goi,...o};};
const _m=(a,b)=>[a,b||mix(a,'#2a1a5a',.42)];
_vaiQue('truong_thon','chu_hang_xom','Bác trưởng thôn',['trưởng thôn','bác trưởng thôn','ông trưởng thôn','trưởng xóm'],{ao:_m('#5a6a8a'),aoK:'so_mi',giong:'Thiện Minh',sc:1.02});
_vaiQue('lai_do','chu_hang_xom','Chú lái đò',['lái đò','chú lái đò','ông lái đò','người chèo đò'],{ao:_m('#7a8a5a'),aoK:'tron',giong:'Xuân Vĩnh',da:['#e6ab7c','#9c5a60']});
_vaiQue('ba_ban_trau','ba','Bà bán trầu',['bà bán trầu','bà hàng trầu','bà cụ bán trầu'],{ao:_m('#6a4a3a'),giong:'Bà Ú clone',sc:.86,cong:.16});
_vaiQue('tho_moc','chu_hang_xom','Ông thợ mộc',['thợ mộc','ông thợ mộc','chú thợ mộc'],{ao:_m('#a8703f'),giong:'Phạm Tuyên',sc:.98});
_vaiQue('bo_doi','ban_nam','Anh bộ đội',['bộ đội','anh bộ đội','chú bộ đội','người lính'],{ao:_m('#4a6a4a'),aoK:'so_mi',quan:_m('#3a5a3a'),giong:'Quốc Tuấn',sc:1.03});
_vaiQue('thanh_nien_xung_phong','ban_nu','Chị thanh niên xung phong',['thanh niên xung phong','chị xung phong','nữ thanh niên xung phong'],{nu:1,ao:_m('#4a6a8a'),giong:'Đoan Trang',sc:.95,mat:{nu:1}});
_vaiQue('cu_do','ong_noi','Cụ đồ',['cụ đồ','ông đồ','thầy đồ','cụ đồ già'],{ao:_m('#5a4a6a'),aoK:'cai_giua',giong:'Ông clone',sc:.90,cong:.14});
_vaiQue('thay_lang','ong','Thầy lang',['thầy lang','ông lang','thầy thuốc nam','lang y'],{ao:_m('#8a7a5a'),aoK:'cai_giua',giong:'Thanh Bình',sc:.95});
_vaiQue('dua_thu','ban_nam','Bác đưa thư',['đưa thư','bác đưa thư','anh bưu tá','bưu tá'],{ao:_m('#3f7fc0'),aoK:'so_mi',giong:'Minh Đức'});
_vaiQue('phat_thanh_vien','nu','Cô phát thanh viên',['phát thanh viên','cô phát thanh','loa phát thanh'],{nu:1,ao:_m('#c85a7a'),giong:'Hương clone',sc:.95,mat:{nu:1}});
_vaiQue('tho_dien','ban_nam','Chú thợ điện',['thợ điện','chú thợ điện','anh thợ điện'],{ao:_m('#e8a23a'),aoK:'tron',giong:'Hải Đăng'});
_vaiQue('lai_may_cay','ban_nam','Anh lái máy cày',['lái máy cày','anh máy cày','chú lái máy cày'],{ao:_m('#6a8a4a'),giong:'Nam thanh niên clone',da:['#e6ab7c','#9c5a60']});
_vaiQue('ba_do','ba','Bà đỡ',['bà đỡ','bà mụ','bà đỡ đẻ'],{nu:1,ao:_m('#7a5a6a'),giong:'Ngọc Linh',sc:.90,mat:{gia:1,nu:1}});
_vaiQue('ong_tu_dinh','ong_noi','Ông từ đình',['ông từ','từ đình','ông giữ đình','người giữ đình'],{ao:_m('#6a5a4a'),aoK:'cai_giua',giong:'Phạm Tuyên',sc:.92,cong:.12});
_vaiQue('ba_hang_xen','bac_ban_hang','Bà hàng xén',['bà hàng xén','cô hàng xén','bà tạp hóa'],{nu:1,ao:_m('#a85a8a'),giong:'Thoa clone',sc:.94,mat:{kieu:'me',nu:1}});

// ---------- THÚ nuôi/nhà quê thêm (chỉ tiếng kêu, không giọng người) ----------
const _thuQue=(id,ten,goi,thu,sc)=>{VAI[id]={id,ten,goi,thu,sc};};
_thuQue('con_trau','Con trâu',['con trâu','trâu nhà','trâu cày','con nghé'],'trau',.62);
_thuQue('con_bo','Con bò',['con bò','bò nhà','bò sữa','con bê'],'bo',.58);
_thuQue('con_vit','Con vịt',['con vịt','vịt nhà','vịt con','con ngan','ngan nhà'],'vit',.30);
_thuQue('con_tho','Con thỏ',['con thỏ','thỏ nhà','thỏ con'],'tho',.28);
_thuQue('con_de','Con dê',['con dê','dê nhà','dê con'],'de',.42);
_thuQue('con_ngua','Con ngựa',['con ngựa','ngựa nhà'],'ngua',.66);
_thuQue('con_ca','Con cá chép',['con cá','cá chép','cá rô','cá quả'],'ca',.26);
_thuQue('con_buom','Con bướm',['con bướm','bướm bay','con ong','ong mật'],'buom',.16);
Object.assign(TIENG_THU,{trau:'trau_re',bo:'bo_re',vit:'vit_keu',tho:'bup',de:'de_keu',ngua:'ngua_hi',ca:'nuoc',buom:'vut_nhe'});
// vẽ thú mới: bốn chân (trâu/bò/dê/ngựa/thỏ), vịt, cá, bướm — cùng nét với thú cũ
const _veThuCu=veThuNuoi;
veThuNuoi=function(g,loai,x,y,s,huong,t,o={}){
 if(!['trau','bo','vit','tho','de','ngua','ca','buom'].includes(loai))return _veThuCu(g,loai,x,y,s,huong,t,o);
 const M='#2a1420',nhay=(o.nhay||0)*.16*s,nam=o.nam?1:0,chay=o.chay?1:0;
 g.save();g.translate(x,y-nhay);g.scale((huong<0?-1:1)*s/100,s/100);g.lineJoin='round';g.lineCap='round';
 const el=(cx,cy,rx,ry,c,rot=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(cx,cy,rx,ry,rot,0,7);g.fill();g.lineWidth=3.2;g.strokeStyle=M;g.stroke();};
 const chan=(cx,len,c,pha)=>{if(nam)return;const d=chay?Math.sin(t*14+pha)*8:0;g.strokeStyle=c;g.lineWidth=8;g.beginPath();g.moveTo(cx,-14);g.lineTo(cx+d,-14+len);g.stroke();};
 const mat=(cx,cy)=>{el(cx,cy,3.2,4,'#fff');el(cx+1,cy,1.9,2.7,M);};
 if(loai==='vit'){
  const thanY=nam?-11:-20+Math.sin(t*3)*1.4;
  if(!nam)for(const dx of[-8,10]){g.strokeStyle='#e8a83a';g.lineWidth=4.5;g.beginPath();g.moveTo(dx,-10);g.lineTo(dx+(chay?Math.sin(t*16+dx)*6:0),0);g.stroke();}
  el(0,thanY,30,nam?12:17,'#f5f2ea',-.15);el(-4,thanY+2,19,11,'#e2d8c8',-.2);
  el(25,thanY-14,12,11,'#f5f2ea');el(27,thanY-16,8,7,'#4a7a5a');
  g.fillStyle='#f2a83a';g.beginPath();g.ellipse(39,thanY-10,9,4.5,0,0,7);g.fill();g.lineWidth=2.6;g.strokeStyle=M;g.stroke();mat(28,thanY-16);
 }else if(loai==='ca'){
  const yy=-16+Math.sin(t*2.4)*3;
  el(0,yy,30,14,'#e88a3a');el(-4,yy+3,20,9,'#f5c86a');
  g.fillStyle='#d86a2c';g.beginPath();g.moveTo(-26,yy);g.lineTo(-44,yy-13);g.lineTo(-40,yy);g.lineTo(-44,yy+13);g.closePath();g.fill();g.lineWidth=3;g.strokeStyle=M;g.stroke();
  el(2,yy-12,12,6,'#d86a2c',-.4);mat(20,yy-4);
  g.strokeStyle='rgba(120,200,240,.8)';g.lineWidth=3;g.beginPath();g.ellipse(0,2,38,6,0,0,7);g.stroke();
 }else if(loai==='buom'){
  const yy=-34+Math.sin(t*3.2)*6,vo=Math.sin(t*18)*.55;
  for(const sd of[-1,1]){el(sd*16,yy-8,17,10,sd<0?'#f2a8c8':'#ffb3c8',sd*(.5+vo));el(sd*13,yy+7,13,8,'#c9a6ff',sd*(-.4-vo*.6));}
  el(0,yy,5,15,'#3a2a3a');mat(2,yy-13);
  g.strokeStyle=M;g.lineWidth=2.4;for(const sd of[-1,1]){g.beginPath();g.moveTo(0,yy-14);g.quadraticCurveTo(sd*8,yy-26,sd*13,yy-28);g.stroke();}
 }else{ // bốn chân
  const P={trau:['#5a5a66','#3f3f4a',34,19,-27],bo:['#c98c50','#8a5a30',32,18,-26],de:['#f2e6d0','#c9b890',27,15,-23],ngua:['#a86a3a','#7a4a26',34,17,-28],tho:['#f5f2ea','#d8c8b8',24,14,-19]}[loai];
  const thanY=(nam?-13:P[4])+(chay?Math.abs(Math.sin(t*14))*2.2:Math.sin(t*2.4)*1.3);
  g.strokeStyle=P[1];g.lineWidth=loai==='ngua'?9:6;g.beginPath();g.moveTo(-P[2]+2,thanY-6);
  g.quadraticCurveTo(-P[2]-13,thanY+(loai==='ngua'?16:-14),-P[2]-9,thanY+(loai==='ngua'?30:2));g.stroke();
  chan(-P[2]*.55,14,P[1],0);chan(P[2]*.5,14,P[1],3.1);
  el(0,thanY,P[2],nam?P[3]*.72:P[3],P[0]);
  if(loai==='bo'){el(-10,thanY-4,13,9,'#f5f2ea',.4);el(12,thanY+6,10,7,'#f5f2ea',-.3);}
  chan(-P[2]*.3,13,P[0],3.1);chan(P[2]*.78,13,P[0],0);
  const hx=P[2]+8,hy=thanY-(loai==='ngua'?20:loai==='tho'?8:13);
  if(loai==='ngua'){g.strokeStyle=P[1];g.lineWidth=13;g.beginPath();g.moveTo(P[2]-8,thanY-8);g.lineTo(hx-4,hy+8);g.stroke();
   g.strokeStyle='#4a2f1c';g.lineWidth=7;g.beginPath();g.moveTo(P[2]-14,thanY-14);g.quadraticCurveTo(hx-12,hy-6,hx-2,hy+2);g.stroke();}
  el(hx,hy,loai==='tho'?12:15,loai==='tho'?11:13,P[0],loai==='ngua'?.5:0);
  el(hx+13,hy+5,8,6,loai==='trau'?'#8a8a96':'#f2e2c8');mat(hx+4,hy-4);
  if(loai==='trau'||loai==='bo')for(const sd of[-1,1]){g.strokeStyle='#e8dcc0';g.lineWidth=6;g.beginPath();g.moveTo(hx-4,hy-10);g.quadraticCurveTo(hx-16,hy-24,hx+(sd<0?-24:2),hy-26);g.stroke();}
  if(loai==='de')for(const sd of[-1,1]){g.strokeStyle='#c9b890';g.lineWidth=5;g.beginPath();g.moveTo(hx-3,hy-10);g.quadraticCurveTo(hx-14,hy-22,hx-6,hy-28);g.stroke();}
  if(loai==='tho')for(const dx of[-5,6])el(hx+dx,hy-24,5,17,'#f5f2ea',dx*.03),el(hx+dx,hy-24,2.4,12,'#f2a8b8',dx*.03);
  if(loai==='ngua')for(const dx of[-6,5]){g.fillStyle=P[0];g.beginPath();g.moveTo(hx+dx-5,hy-10);g.lineTo(hx+dx,hy-22);g.lineTo(hx+dx+6,hy-9);g.fill();g.lineWidth=2.6;g.strokeStyle=M;g.stroke();}
 }
 g.restore();
};

// ---------- BIỂU CẢM làng quê thêm ----------
const _themNet=(e,ds)=>{const m=NET.find(x=>x[0]===e);if(m)for(const x of ds)if(!m[1].includes(x))m[1].push(x);};
_themNet('buon',['bẽn lẽn','e thẹn','ngượng ngùng','mắt rưng rưng','rưng rưng','thút thít','sụt sịt','nghẹn ngào','mếu máo','xụt xịt','ủi thân','chạnh lòng','se lòng','đau đáu']);
_themNet('cuoi',['móm mém','móm mém cười','toe toét','cười khì','cười híp mắt','tủm tỉm','khúc khích','rạng ngời','tươi rói']);
_themNet('n',['lườm yêu','trìu mến','âu yếm','dịu hiền','hiền hậu','chân chất','mộc mạc']);
_themNet('gian',['lườm','trừng mắt','hầm hầm','sầm mặt','mặt sầm','gắt gỏng','cau có']);
_themNet('ngac',['há hốc mồm','tròn mắt','ngớ người','sững sờ','chết lặng','đứng hình']);
_themNet('het',['reo hò','hò hét','tung tăng','nhảy chân sáo','phấn chấn']);
_themNet('lanh',['lầm lì','trầm ngâm','lặng thinh','im lặng','nặng trĩu']);
Y_NGHIA.unshift(
 [/bẽn lẽn|e thẹn|ngượng/,{cu:'che miệng',e:'buon'}],
 [/rưng rưng|thút thít|sụt sịt|nghẹn ngào|mếu/,{cu:'lau nước mắt',e:'khoc'}],
 [/móm mém|toe toét|cười khì|tủm tỉm/,{cu:'che miệng',e:'cuoi'}],
 [/lườm yêu|trìu mến|âu yếm/,{cu:'ôm vai',e:'n'}],
 [/trừng mắt|hầm hầm|sầm mặt|cau có/,{cu:'chống nạnh',e:'gian'}],
 [/há hốc|tròn mắt|ngớ người|sững sờ/,{cu:'giật mình',e:'ngac'}],
 [/trầm ngâm|lặng thinh|im lặng/,{cu:'suy nghĩ',e:'lanh'}]);

// ---------- HÀNH ĐỘNG làng quê thêm: tư thế + đạo cụ + hiệu ứng ----------
Object.assign(CUCHI,{
 'cào thóc':u=>({than:[.30+.06*S1(u*3.6),0,.04*S1(u*3.6)],T:[-.18+.08*S1(u*3.6),.20,.40,-.9,-.4,-.1],P:[.12+.08*S1(u*3.6),.34,.38,.9,-.4,-.1],dau:[.26,0,0]}),
 'nhổ cỏ':u=>({hong:.44,gh:1,bT:[-.11,.09,.30,0],bP:[.11,.09,.30,0],than:[.44,0,.05*S1(u*4)],P:[.14,.10+.10*Math.abs(S1(u*4)),.40,.9,-.5,-.1],T:[-.14,.16,.34,-.9,-.5,-.1],dau:[.30,0,0]}),
 'đo huyết áp':u=>({P:[.26,.42,.40,.9,-.5,-.1],T:[-.20,.30,.36,-.9,-.5,-.1],than:[.14,-.10,0],dau:[.18,-.08,0]}),
 'dìu':u=>({di:1,P:[.34,.44,.26,1,-.4,-.2],T:[-.20,.16,.16,-.9,-.4,-.1],than:[.08,-.12,0],dau:[.04,-.10,0]}),
 'chèo thuyền':u=>{const k=S1(u*2.8);return{hong:.45,gh:1,bT:[-.11,.09,.30,0],bP:[.11,.09,.30,0],than:[.16+.14*k,-.10,0],P:[.30,.36+.10*k,.36,1,-.5,-.2],T:[-.08,.30-.06*k,.38,-.9,-.5,-.1],dau:[.10,-.06,0]};},
 'thắp hương':u=>({T:[-.05,.50,.34,-.9,-.5,-.1],P:[.05,.50,.34,.9,-.5,-.1],than:[.14,0,0],dau:[.20,0,0]}),
 'gõ trống':u=>{const k=Math.abs(S1(u*7));return{P:[.24,.52+.16*k,.40,.9,-.6,-.1],T:[-.24,.52+.16*(1-k),.40,-.9,-.6,-.1],than:[.08,0,.03*S1(u*7)],dau:[-.04,0,0]};},
 'cấy mạ':u=>({than:[.52,0,.06*S1(u*3.4)],P:[.14,.08+.14*Math.abs(S1(u*3.4)),.42,.9,-.5,-.1],T:[-.14,.20,.36,-.9,-.5,-.1],dau:[.34,0,0]}),
 'quạt':u=>({P:[.28+.05*S1(u*6),.48+.03*Math.cos(u*6),.34,1,-.6,-.1],T:[-.18,.14,.18,-.9,-.4,-.1],than:[.03,-.05,0],dau:[-.02,.04*S1(u*3),0]}),
 'rắc thóc':u=>{const k=S1(u*3.8);return{P:[.28+.10*k,.34+.14*Math.abs(k),.40,1,-.6,-.1],T:[-.16,.24,.32,-.9,-.5,-.1],than:[.14,.08*k,0],dau:[.18,.05*k,0]};},
 'nhặt trứng':u=>{const k=mem(u/.55)*(1-mem((u-1.15)/.55));return{than:[.50*k,0,0],dau:[.20*k,0,0],hong:.668-.08*k,P:[.15,.30-.34*k,.38,.9,-.5,-.1],T:[-.20,.10,.20,-.9,-.4,-.1]};},
 'gặt lúa':u=>({than:[.46,0,.07*S1(u*3.8)],P:[.22+.10*S1(u*3.8),.16,.42,.9,-.5,-.1],T:[-.16,.24,.38,-.9,-.5,-.1],dau:[.32,0,0]}),
 'sàng gạo':u=>({T:[-.24+.05*S1(u*5),.30,.38,-.9,-.5,-.1],P:[.24+.05*S1(u*5+3),.30,.38,.9,-.5,-.1],than:[.16,0,.04*S1(u*5)],dau:[.24,0,0]}),
 'dắt trâu':u=>({di:1,P:[.34,.40,.30,1,-.5,-.2],T:[-.24,.10,.14,-.9,-.4,-.1],than:[.06,-.08,0]}),
 'tát nước':u=>{const k=S1(u*3.2);return{than:[.34+.10*k,0,0],P:[.24,.30+.12*k,.42,.9,-.5,-.1],T:[-.20,.26-.08*k,.40,-.9,-.5,-.1],dau:[.26,0,0]};},
 'bắt cá':u=>({than:[.48,0,0],T:[-.20,.12,.42,-.9,-.5,-.1],P:[.20,.12,.42,.9,-.5,-.1],dau:[.34,0,0]}),
 'bế em':u=>({T:[-.16,.30,.34,-.9,-.5,.15],P:[.16,.30,.34,.9,-.5,.15],than:[.08+.015*S1(u*2.6),0,.02*S1(u*2.6)],dau:[.14,0,.03]}),
 'cõng':u=>({di:1,than:[.30,0,0],T:[-.26,.16,.10,-1,-.3,-.3],P:[.26,.16,.10,1,-.3,-.3],dau:[.10,0,0]}),
});
Object.assign(CU_KHAC,{
 'cào thóc':['cào thóc','cào lúa','phơi thóc','đảo thóc'],
 'nhổ cỏ':['nhổ cỏ','làm cỏ','nhặt cỏ'],
 'đo huyết áp':['đo huyết áp','đo áp huyết','bắt mạch','khám bệnh'],
 'dìu':['dìu bà','dìu ông','dìu mẹ','dìu đi','đỡ bà đi','nâng đỡ'],
 'chèo thuyền':['chèo thuyền','chèo đò','lái đò','đẩy thuyền'],
 'thắp hương':['thắp hương','đốt hương','dâng hương','cắm hương'],
 'gõ trống':['gõ trống','đánh trống','gõ trống hội','đánh trống hội'],
 'cấy mạ':['cấy mạ','cấy lúa','cấy ruộng'],
 'quạt':['quạt nan','quạt mo','quạt cho bà','quạt mát','phe phẩy quạt'],
 'rắc thóc':['rắc thóc','rắc thóc cho gà','cho gà ăn','vãi thóc'],
 'nhặt trứng':['nhặt trứng','nhặt trứng gà','lượm trứng'],
 'gặt lúa':['gặt lúa','cắt lúa','gặt hái'],
 'sàng gạo':['sàng gạo','sàng thóc','sảy gạo','sàng sảy'],
 'dắt trâu':['dắt trâu','dắt bò','chăn trâu','chăn bò','thả trâu'],
 'tát nước':['tát nước','bơm nước','gầu sòng','tát gầu'],
 'bắt cá':['bắt cá','mò cá','đánh cá','thả lưới','kéo lưới'],
 'bế em':['bế em','bế con','ẵm em','ẵm con','bồng em'],
 'cõng':['cõng em','cõng con','cõng bà','cõng trên lưng'],
});
BANG_HD.unshift(
 [/cào thóc|cào lúa|phơi thóc|đảo thóc/,{cu:['cào thóc'],do:'cao_thoc',hieu:'bui_quet'}],
 [/rắc thóc|vãi thóc|cho gà ăn/,{cu:['rắc thóc'],hieu:'thuc_an_ca'}],
 [/nhặt trứng|lượm trứng/,{cu:['nhặt trứng'],do:'trung_ga'}],
 [/nhổ cỏ|làm cỏ/,{cu:['nhổ cỏ']}],
 [/đo huyết áp|đo áp huyết|bắt mạch/,{cu:['đo huyết áp'],do:'may_do_huyet_ap'}],
 [/dìu (bà|ông|mẹ|cha|bố)|dìu đi/,{cu:['dìu']}],
 [/chèo thuyền|chèo đò|lái đò/,{cu:['chèo thuyền'],do:'mai_cheo',hieu:'nuoc_sanh'}],
 [/thắp hương|đốt hương|dâng hương/,{cu:['thắp hương'],do:'bo_huong',hieu:'hoi_nong'}],
 [/gõ trống|đánh trống/,{cu:['gõ trống']}],
 [/cấy mạ|cấy lúa/,{cu:['cấy mạ'],do:'bo_ma'}],
 [/gặt lúa|cắt lúa/,{cu:['gặt lúa'],do:'liem_gat',hieu:'dat_ban'}],
 [/sàng gạo|sàng thóc|sảy gạo/,{cu:['sàng gạo'],do:'sang_gao',hieu:'bui_quet'}],
 [/dắt trâu|dắt bò|chăn trâu|chăn bò/,{cu:['dắt trâu']}],
 [/tát nước|gầu sòng/,{cu:['tát nước'],hieu:'tuoi_nuoc'}],
 [/bắt cá|mò cá|thả lưới|kéo lưới/,{cu:['bắt cá']}],
 [/quạt nan|quạt mo|quạt cho|phe phẩy quạt/,{cu:['quạt'],do:'quat_nan'}],
 [/bế em|bế con|ẵm em|ẵm con/,{cu:['bế em']}],
 [/cõng em|cõng con|cõng bà/,{cu:['cõng']}],
);
Object.assign(HIEU_CU,{'cào thóc':'bui_quet','rắc thóc':'thuc_an_ca','chèo thuyền':'nuoc_sanh','thắp hương':'hoi_nong','gặt lúa':'dat_ban','sàng gạo':'bui_quet','tát nước':'tuoi_nuoc'});

// Mục THÔ chưa đạt xem trước -> để test, KHÔNG vào kho thật (rà 31/12/2026):
// - con ong vẽ riêng (tạm dùng bướm), cá chép dưới nước sâu, trâu cày ruộng có cày,
// - cảnh lò gạch cận cảnh, sân kho hợp tác xã cận cảnh (đang dùng nền gần giống),
// - máy cày, xe bò, gầu sòng, cối giã gạo đạp chân (chưa vẽ đạt).
const KHO_LANG_QUE_TEST=['con ong vẽ riêng','trâu cày có cày','máy cày','xe bò','gầu sòng','cối giã gạo đạp chân','lò gạch cận cảnh'];

// ---------- TRÊU CHÓ / SÂN QUÊ: đạo cụ thật trong tay + hành động tổng quát ----------
// Rổ nhựa cầm như khiên: miệng rổ quay ra trước ngực; combo rổ+que khi hai tay hai đồ
// (hệ thống 1 người 1 đạo cụ nên gộp thành 1 vật vẽ đủ cả hai, không mất rổ khi gõ cổng).
const _xoayX=(L,n0,cy,cz,goc)=>{const c=Math.cos(goc),s=Math.sin(goc);
 for(let i=n0;i<L.v.length;i+=12){const y=L.v[i+1]-cy,z=L.v[i+2]-cz;L.v[i+1]=cy+y*c-z*s;L.v[i+2]=cz+y*s+z*c;
  const ny=L.v[i+4],nz=L.v[i+5];L.v[i+4]=ny*c-nz*s;L.v[i+5]=ny*s+nz*c;}};
const _roNhua=(L,cx,cy)=>{const n0=L.v.length;
 L.tien(cx,cy-.20,0,[[.115,0],[.20,.17],[.235,.24],[.245,.26]],'#2f8fd0',0,{n:28});
 L.tien(cx,cy+.045,0,[[.245,0],[.25,.035]],'#e2483a',0,{n:28});
 L.tien(cx,cy-.10,0,[[.205,0],[.215,.03]],'#1f6fb8',0,{n:28});
 L.tien(cx,cy-.175,0,[[.155,0],[.165,.028]],'#1f6fb8',0,{n:24});
 for(let i=0;i<12;i++){const a=i/12*6.283;L.ong([cx+Math.cos(a)*.13,cy-.19,Math.sin(a)*.13],[cx+Math.cos(a)*.235,cy+.05,Math.sin(a)*.235],.009,.009,'#bfe0f2',0,5);}
 _xoayX(L,n0,cy,0,-1.25);};
const _queTre=(L,x0,y0,x1,y1)=>{L.ong([x0,y0,0],[x1,y1,-.02],.016,.010,'#5fae4a',0,8);
 for(const f of[.3,.55,.8]){const nx=x0+(x1-x0)*f,ny=y0+(y1-y0)*f;L.hop(nx-.02,ny-.016,-.03,nx+.02,ny+.016,.01,'#3f7a34');}
 L.hop(x1-.055,y1-.02,-.035,x1+.055,y1+.02,-.005,'#6fbf58');L.hop(x1-.075,y1+.02,-.035,x1+.015,y1+.055,-.005,'#86cf6a');};
const _depDon=(L,cx,cy,rz=0)=>{L.mem(cx,cy,0,.075,.026,.165,'#e8dcc0',0,.55);
 for(let i=0;i<7;i++)for(const dx of[-.038,.038])L.hop(cx+dx-.013,cy+.018,-.11+i*.037-.013,cx+dx+.013,cy+.032,-.11+i*.037+.013,'#c9b890');
 L.ong([cx,cy+.01,-.13],[cx-.055,cy+.075,.02],.013,.013,'#d8c8a0',0,6);
 L.ong([cx,cy+.01,-.13],[cx+.055,cy+.075,.02],.013,.013,'#d8c8a0',0,6);
 L.hop(cx-.02,cy-.008,-.155,cx+.02,cy+.032,-.115,'#c9b890');};
vat('que_tre','que tre',['que tre nhỏ','cành tre','cành tre nhỏ','que nhỏ','que tre khều','cành cây nhỏ'],'mot',L=>_queTre(L,-.06,-.20,.34,.44));
vat('ro_nhua','rổ nhựa',['rổ nhựa cũ','cái rổ nhựa','rổ làm khiên','rổ khiên','rổ che ngực'],'hai',L=>_roNhua(L,0,0));
vat('ro_khien_que','rổ khiên và que tre',['rổ và que tre','rổ nhựa và cành tre'],'hai',L=>{_roNhua(L,-.17,.01);_queTre(L,.10,-.10,.54,.40);});
vat('choi_re','chổi rễ',['cây chổi rễ','chổi rễ giơ cao'],'dai',L=>{L.ong([0,-.58,0],[0,.10,0],.019,.017,'#8a5a30',3,8);
 for(let i=0;i<27;i++){const f=(i-13)/13;L.ong([f*.03,.06,((i*7)%5-2)*.012],[f*.20,.56+((i*11)%7)*.012,((i*5)%5-2)*.02],.007,.003,i%3?'#c9a45a':'#8a6a38',11,4);}
 L.hop(-.055,-.02,-.05,.055,.07,.05,'#c8362c');L.hop(-.045,.07,-.045,.045,.12,.045,'#8a5a30');});
vat('goi_banh_quy','gói bánh quy',['gói bánh','bánh quy','gói bánh quy dở','gói bánh dở','hộp bánh quy'],'hai',L=>{
 L.hop(-.15,-.17,-.055,.15,.17,.055,'#e2483a');L.hop(-.15,.05,-.06,.15,.17,.06,'#ffd35a');
 L.hop(-.15,-.17,-.06,.15,-.11,.06,'#2f8fd0');
 for(const[x,y]of[[-.07,-.02],[.06,-.03],[0,.09]])L.ong([x,y,-.048],[x,y,-.076],.052,.052,'#e8b45a',0,18);
 for(const[x,y]of[[-.07,-.02],[.06,-.03],[0,.09]])for(const[dx,dy]of[[-.02,.015],[.018,-.01],[0,-.028]])
  L.hop(x+dx-.009,y+dy-.009,-.084,x+dx+.009,y+dy+.009,-.072,'#7a4a26');});
vat('dep_don','chiếc dép',['dép còn lại','một chiếc dép','chiếc dép tổ ong','dép tổ ong chiếc còn lại','cái dép'],'mot',L=>_depDon(L,0,0));
vat('dep_va_ro','dép và rổ nhựa',['đôi dép và cái rổ','dép tổ ong và rổ nhựa','dép và rổ'],'xach',L=>{
 L.tien(0,-.64,0,[[.115,0],[.20,.22],[.235,.28],[.245,.30]],'#2f8fd0',0,{n:26});
 L.tien(0,-.36,0,[[.245,0],[.25,.035]],'#e2483a',0,{n:26});
 for(const s of[-1,1])L.ong([s*.23,-.35,0],[0,-.02,0],.009,.009,'#1f6fb8',0,6);
 _depDon(L,-.10,-.16);_depDon(L,.11,-.20);
 for(const s of[-1,1])L.ong([s*.10,-.12,-.10],[0,0,0],.008,.008,'#c9b890',0,5);});
vat('hon_soi','hòn sỏi',['sỏi','hòn đá nhỏ','nắm sỏi'],'mot',L=>{for(const[x,y,z,r,c]of[[0,.02,0,.055,'#a9a9a9'],[-.06,0,.02,.042,'#c0c0c0'],[.06,.005,-.015,.046,'#8f8f8f'],[.01,.065,.01,.038,'#d3d3d3'],[-.035,.05,-.03,.034,'#b8b8b8']])
 L.ong([x,y-r*.7,z],[x,y+r*.7,z],r,r*.82,c,12,9);});
vat('thang_tre','thang tre',['cái thang tre','thang dựng sát tường','cột thang'],'dat',L=>thangTre(L,0,0,2.35));
vat('cong_sat','cổng sắt',['cánh cổng sắt','cổng song sắt','song cổng','cánh cổng','cổng nhà bác tư'],'dat',L=>congSat(L,0,0,1.7,1.85));
VAT_GOC.push(...Object.keys(VAT).filter(k=>!VAT_GOC.includes(k)));

Object.assign(CUCHI,{
 'khều que':u=>({hong:.50,gh:1,bT:[-.12,.09,.30,0],bP:[.12,.09,.30,0],P:[.24,.16+.05*S1(u*5.2),.44+.04*Math.cos(u*5.2),.9,-.6,-.1],T:[-.16,.10,.30,-.9,-.4,-.1],than:[.30,0,0],dau:[.30,.08*S1(u*2.6),0]}),
 'cầm khiên':u=>({T:[-.16,.42,.40,-.9,-.5,-.1],P:[.28,.58+.02*S1(u*6),.34,.9,-.6,-.1],than:[-.04,-.08,0],dau:[-.05,0,0]}),
 'gõ cổng':u=>({T:[-.16,.42,.40,-.9,-.5,-.1],P:[.26,.44+.035*S1(u*9),.40+.07*Math.max(0,S1(u*9)),.9,-.6,-.1],than:[.10,-.06,0],dau:[.02,0,0]}),
 'giả vờ bốc':u=>{const k1=mem(u/.7),k2=mem((u-1.0)/.6),b=k1*(1-k2);
  return{hong:.668-.08*b,T:[-.18,.30,.34,-.9,-.5,-.1],P:[.18,.34-.40*b+.48*k2+.015*S1(u*10)*k2,.38,.9,-.6,-.1],than:[.58*b-.06*k2,0,0],dau:[.20*b-.10*k2,0,0],hz:-.03*b};},
 'cúi nhặt sỏi':u=>{const k1=mem(u/.55),k2=mem((u-.95)/.55),b=k1*(1-k2);
  return{hong:.668-.08*b,T:[-.20,.08,.18,-.9,-.4,-.1],P:[.16,.36-.42*b+.06*k2,.40,.9,-.5,-.1],than:[.56*b+.06*k2,0,0],dau:[.22*b+.10*k2,0,0],hz:-.03*b};},
 'chạy trốn':u=>({di:2,than:[.34,0,.04*S1(u*11)],dau:[-.04,.28,0],
  T:[-.26,.34+.16*S1(u*11),.22,-.9,-.5,-.3],P:[.26,.34-.16*S1(u*11),.22,.9,-.5,-.3]}),
 'leo thang':u=>{const k=S1(u*5.6);return{y:.42,hong:.62,bT:[-.12,.15+.09*k,.26,0],bP:[.12,.24-.09*k,.26,0],
  T:[-.24,.78+.07*k,.30,-1,-.4,-.1],P:[.24,.86-.07*k,.30,1,-.4,-.1],than:[.26,0,.03*k],dau:[-.12,0,0]};},
 'đu thang':u=>({y:.78,hong:.62,bT:[-.11,.03+.02*S1(u*7),.20,0],bP:[.11,.10+.02*Math.cos(u*7),.22,0],
  T:[-.23,.84,.28,-1,-.4,-.1],P:[.23,.84,.28,1,-.4,-.1],
  than:[.20+.012*S1(u*37),0,.05*S1(u*3.4)+.012*S1(u*33)],dau:[.22,.10*S1(u*2.8),.04]}),
 'leo tường':u=>({y:.55,hong:.50,gh:0,bT:[-.13,.10,.30,0],bP:[.13,.16,.26,0],
  T:[-.34,.52,.18,-1,-.4,-.2],P:[.34,.58,.18,1,-.4,-.2],than:[.22,0,.05*S1(u*4)],dau:[.06,.16,0]}),
 'giơ chổi':u=>({P:[.36,.62+.02*S1(u*5),.20,1,-.4,0],T:[-.215,.05,.05,-1,0,-.35],than:[-.05,0,0],dau:[-.08,0,0]}),
 'nhặt rau':u=>({hong:.45,gh:1,bT:[-.11,.09,.30,0],bP:[.11,.09,.30,0],than:[.36,0,.03*S1(u*4.4)],dau:[.34,0,0],
  P:[.12+.05*S1(u*4.4),.20+.09*Math.abs(S1(u*4.4)),.42,.9,-.5,-.1],
  T:[-.12+.05*S1(u*4.4+3.1),.20+.09*Math.abs(Math.cos(u*4.4)),.42,-.9,-.5,-.1]}),
 'xách dép rổ':u=>({di:1,P:[.30,-.02,.08,1,-.2,-.5],T:[-.26,.16+.08*S1(u*4),.16,-.9,-.4,-.3],than:[.08,0,.02*S1(u*4)],dau:[.06,0,0]}),
 'ôm gói bánh':u=>({T:[-.10,.40,.34,-.9,-.5,.15],P:[.10,.40,.34,.9,-.5,.15],than:[.16+.01*S1(u*31),0,.01*S1(u*29)],dau:[.14,0,.03]}),
 'kéo mũ':u=>({T:[-.30,.80,.18,-1,-.3,.1],P:[.30,.80,.18,1,-.3,.1],than:[.12,0,0],dau:[.24,0,.03]}),
 'bịt mắt':u=>({T:[-.31,.78,.10,-1,-.2,.15],P:[.31,.78,.10,1,-.2,.15],than:[.06,0,0],dau:[.10,.05*S1(u*3),0]}),
 'nhận đồ':u=>({T:[-.14,.34,.40,-.9,-.5,-.1],P:[.14,.34,.40,.9,-.5,-.1],than:[.10,0,0],dau:[.10,0,0]}),
 'nấp sau lưng':u=>({hong:.58,than:[.28,0,.04],dau:[.10,.32,0],T:[-.12,.34,.32,-.9,-.5,-.1],P:[.12,.34,.32,.9,-.5,-.1]}),
 'vỗ ngực':u=>({P:[.10,.48,.30+.05*Math.abs(S1(u*7)),.9,-.6,.2],T:[-.215,.05,.05,-1,0,-.35],than:[-.08,0,0],dau:[-.14,0,0]}),
 'gõ bàn':u=>({hong:.45,gh:1,bT:[-.11,.09,.30,0],bP:[.11,.09,.30,0],P:[.18,.26+.045*Math.abs(S1(u*8)),.40,.9,-.5,-.1],T:[-.16,.14,.32,-.9,-.4,-.1],than:[.16,0,0],dau:[.08,0,0]}),
});
Object.assign(CU_KHAC,{
 'khều que':['khều đuôi','khều que','cầm que khều','chọc que'],
 'cầm khiên':['cầm rổ làm khiên','rổ che trước ngực','che trước ngực như khiên','cầm khiên'],
 'gõ cổng':['gõ cổng','gõ vào song cổng','gõ song sắt','gõ lạch cạch'],
 'giả vờ bốc':['giả vờ bốc','bốc nắm không khí','giả vờ nhặt sỏi','làm bộ nhặt hòn sỏi','giơ nắm tay không khí'],
 'cúi nhặt sỏi':['cúi nhặt sỏi','nhặt hòn sỏi','cúi xuống nhặt sỏi'],
 'chạy trốn':['chạy trốn','cắm cổ chạy','co giò chạy','chạy vụt đi','chạy tót','quay đầu chạy'],
 'leo thang':['leo thang','leo lên thang','leo tót lên thang','tụt xuống thang','leo bám thang'],
 'đu thang':['đu thang','đu cứng trên thang','ôm chặt cột thang','đu trên thang'],
 'leo tường':['leo bờ tường','tót lên bờ tường','leo tường','trèo tường'],
 'giơ chổi':['giơ chổi','cầm chổi giơ cao','giơ cao ngang vai'],
 'nhặt rau':['nhặt rau','vào bếp nhặt rau','lặt rau'],
 'xách dép rổ':['xách dép và rổ','xách đôi dép và cái rổ'],
 'ôm gói bánh':['ôm gói bánh','nắm chặt gói bánh','ôm chặt gói bánh quy'],
 'kéo mũ':['kéo mũ áo len','kéo mũ che nửa mặt','trùm mũ áo'],
 'bịt mắt':['bịt mắt','che mắt','băng mắt'],
 'nhận đồ':['đón chiếc dép','nhận đồ','đón lấy đồ'],
 'nấp sau lưng':['nấp sau lưng','trốn sau lưng','nấp sau'],
 'vỗ ngực':['vỗ ngực','đấm ngực'],
 'gõ bàn':['gõ tay xuống bàn','gõ gõ tay xuống bàn','gõ bàn'],
});
BANG_HD.unshift(
 [/vứt (cả )?.*(rổ|que|cành tre|đồ).*chạy|quay đầu cắm cổ chạy/,{cu:['chạy trốn'],do:null}],
 [/rớt (cái )?rổ|làm rơi (gói bánh|đồ|rổ)|đánh rơi/,{cu:['giật mình'],do:null}],
 [/xách.*dép.*rổ|xách.*rổ.*dép|cầm.*dép.*và.*rổ/,{cu:['xách dép rổ'],do:'dep_va_ro'}],
 [/cầm.*dép.*(chạy|vụt)|co giò chạy/,{cu:['chạy trốn'],do:'dep_don'}],
 [/đón (chiếc |cái )?dép|nhận (chiếc |cái )?dép/,{cu:['nhận đồ'],do:'dep_don'}],
 [/cầm (cái |chiếc )?dép( còn lại)?|xách (đôi |chiếc |cái )?dép/,{cu:['đưa tay'],do:'dep_don'}],
 [/gõ.*(song cổng|song sắt|cổng sắt|cánh cổng)|gõ lạch cạch.*cổng/,{cu:['gõ cổng'],do:'+que_tre'}],
 [/rổ.*(che trước ngực|như khiên|làm khiên)|cầm khiên/,{cu:['cầm khiên'],do:'ro_nhua'}],
 [/nhặt (cái )?rổ lên|cầm (cái )?rổ nhựa|cầm (cái )?rổ( lên)?\s*$/,{cu:['cúi nhặt'],do:'ro_nhua'}],
 [/khều (đuôi|que)|cầm que tre khều|chọc que/,{cu:['khều que'],do:'que_tre'}],
 [/cầm (que tre|cành tre|que nhỏ)/,{cu:['khều que'],do:'que_tre'}],
 [/giả vờ (bốc|cúi.*nhặt|nhặt)|bốc nắm không khí|làm bộ nhặt|giơ nắm tay không khí|bốc không khí/,{cu:['giả vờ bốc'],do:null}],
 [/cúi.*nhặt (hòn )?sỏi|nhặt hòn sỏi|cúi nhặt sỏi/,{cu:['cúi nhặt sỏi'],do:'hon_soi'}],
 [/^(?!.*nhìn.*(đu|leo)).*(đu (cứng )?(trên |cứng trên )?(cái )?thang|ôm chặt cột thang|đu thang)/,{cu:['đu thang'],do:null}],
 [/^(?!.*nhìn.*(đu|leo)).*(leo.*thang|tụt xuống.*thang|leo bám|phi.*lên.*thang)/,{cu:['leo thang'],do:null}],
 [/leo (bờ )?tường|tót lên bờ tường|trèo tường/,{cu:['leo tường'],do:null}],
 [/(cầm.*)?chổi rễ.*giơ|giơ (cây )?chổi( rễ)?|chổi.*giơ cao/,{cu:['giơ chổi'],do:'choi_re'}],
 [/quét (sạch )?(cái )?(sân|nhà|ngõ|bếp)|cầm.*chổi.*quét/,{cu:['quét sân'],do:'choi_rom'}],
 [/cầm (cây )?chổi( rễ)?\s*$/,{cu:['đưa tay'],do:'choi_rom'}],
 [/nhặt rau|lặt rau/,{cu:['nhặt rau'],do:'gio_rau'}],
 [/ôm (chặt )?gói bánh|nắm chặt gói bánh|cầm gói bánh|tay.*nắm.*bánh quy/,{cu:['ôm gói bánh'],do:'goi_banh_quy'}],
 [/kéo mũ|trùm mũ áo|mũ áo len che/,{cu:['kéo mũ']}],
 [/bịt mắt|che mắt|băng mắt/,{cu:['bịt mắt']}],
 [/không thấy mặt|nói vọng|giọng vọng/,{cu:['đứng im']}],
 [/che mặt|giấu mặt|úp mặt/,{cu:['che mặt']}],
 [/đội (chiếc |cái )?mũ/,{cu:[],non:1}],
 [/(bỏ|cởi|tháo) (chiếc |cái )?mũ/,{cu:[],non:-1}],
 [/đội (chiếc |cái )?nón/,{cu:[],non:1}],
 [/(bỏ|cởi|tháo) (chiếc |cái )?nón/,{cu:[],non:-1}],
 [/chạy trốn|cắm cổ chạy|chạy vụt|chạy tót|quay đầu chạy|chạy như tên lửa/,{cu:['chạy trốn']}],
 [/nấp sau lưng|trốn sau lưng|nấp sau/,{cu:['nấp sau lưng']}],
 [/vỗ ngực|đấm ngực/,{cu:['vỗ ngực']}],
 [/gõ (gõ )?tay xuống bàn|gõ bàn/,{cu:['gõ bàn']}],
 [/pha ấm chè|ngồi pha chè|pha chè/,{cu:['ngồi','rót nước'],do:'am_nuoc'}],
 [/đặt (chén|ấm|cốc).*xuống/,{cu:['đưa tay'],do:null}],
 [/thở hồng hộc|thở hổn hển/,{cu:['thở dài','run']}],
 [/mặt tái mét|tái mét|mặt cắt không còn giọt máu|run bần bật|chân run/,{cu:['run']}],
 [/giật nảy người|giật nảy|khựng cứng/,{cu:['giật mình']}],
 [/chống nạnh.*ngước|ngước lên nhìn/,{cu:['chống nạnh','ngẩng đầu']}],
 [/lườm thẳng|lườm vào/,{cu:['chống nạnh']}],
);
Object.assign(HIEU_CU,{'leo thang':'thang_tre','đu thang':'thang_tre','gõ cổng':'cong_sat','kéo mũ':'mu_ao_len','bịt mắt':'bit_mat','khều que':'khieu','giả vờ bốc':'boc_khong_khi','chạy trốn':'chay_tron'});
Y_NGHIA.unshift(
 [/khều đuôi|khều que/,{cu:'khều que'}],
 [/gõ cổng|gõ song/,{cu:'gõ cổng'}],
 [/giả vờ bốc|bốc không khí/,{cu:'giả vờ bốc'}],
 [/leo thang|đu thang|ôm cột thang/,{cu:'đu thang'}],
 [/kéo mũ|mũ áo len/,{cu:'kéo mũ'}],
 [/bịt mắt|che mắt/,{cu:'bịt mắt'}],
 [/cắm cổ chạy|chạy trốn|co giò chạy/,{cu:'chạy trốn',e:'ngac'}],
 [/nấp sau lưng/,{cu:'nấp sau lưng',e:'ngac'}],
 [/nhặt rau|lặt rau/,{cu:'nhặt rau'}],
 [/giơ chổi|chổi rễ/,{cu:'giơ chổi',e:'gian'}]);

// ---------- CHÓ: hành động thật theo câu (lao/húc cổng, đuổi, cụp tai về, ngoạm bánh, ngáp ngủ) ----------
const phanLoaiCho=tx=>{const x=(tx||'').normalize('NFC').toLowerCase();
 if(/húc.*cổng|lao.*cổng|lao xồ|lao ra húc/.test(x))return'huc_cong';
 if(/ngoạm|ngậm.*(bánh|gói)|ăn vụng|liếm mép/.test(x))return'ngoam_banh';
 if(/cụp.*tai|cụp đuôi|quay mông chạy|chạy tót ra|chạy về|đi về ngay/.test(x))return'cup_tai_ve';
 if(/đuổi theo|chạy đuổi|phóng thẳng|phi qua cổng|phóng tới|lao tới|rượt theo|chạy theo/.test(x))return'duoi';
 if(/tai dựng|lưỡi thè|đứng ngay khe|đứng.*khe cửa|sau song sắt/.test(x))return'dung_cong';
 if(/ngáp.*(ngủ|nằm)|lăn ra ngủ|cuộn tròn ngủ|ngủ tiếp|nằm tiếp|ngáp dài/.test(x))return'ngap_nam';
 if(/ngáp|mở (đúng một )?mắt/.test(x))return'ngap';
 if(/cuộn tròn|nằm ngủ|ngủ khò|nằm cuộn/.test(x))return'nam';
 if(/sủa|gâu/.test(x))return'sua';
 if(/chạy/.test(x))return'chay';
 if(/bước tới|lững thững|đổi chỗ|quay vào|đi vào/.test(x))return'di';
 return null;};
function veChoRieng(g,x,y,s,huong,t,hd,u,ten){
 const M='#2a1420',muc=/mực/i.test(ten||''),than=muc?'#3d3d48':'#c98c50',dam=muc?'#26262e':'#8a5a30',buc=muc?'#5a5a68':'#f2e2c8';
 const nam=hd==='nam'||hd==='ngap_nam',chay=['duoi','cup_tai_ve','chay'].includes(hd),di=hd==='di'||hd==='ngoam_banh';
 const lao=hd==='huc_cong'?Math.max(0,Math.sin(Math.min(u,2.4)*4.2))*.10:0;
 g.save();g.translate(x+huong*lao*s,y);g.scale((huong<0?-1:1)*s/100,s/100);g.lineJoin='round';g.lineCap='round';
 const el=(cx,cy,rx,ry,c,rot=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(cx,cy,rx,ry,rot,0,7);g.fill();g.lineWidth=3.2;g.strokeStyle=M;g.stroke();};
 const thanY=(nam?-12:-24)+(nam?Math.sin(t*2)*.8:chay?Math.abs(Math.sin(t*16))*2.6:di?Math.abs(Math.sin(t*9))*1.6:Math.sin(t*2.8)*1.5);
 const chan=(cx,pha)=>{if(nam)return;const d=chay?Math.sin(t*16+pha)*10:di?Math.sin(t*9+pha)*6:0;
  g.strokeStyle=dam;g.lineWidth=8;g.beginPath();g.moveTo(cx,-13);g.lineTo(cx+d,-1);g.stroke();
  g.strokeStyle=M;g.lineWidth=2;g.beginPath();g.moveTo(cx+d-4,0);g.lineTo(cx+d+5,0);g.stroke();};
 // đuôi: cụp khi sợ/chạy về, dựng vẫy khi ngoạm bánh/cảnh giác, cong thường
 g.strokeStyle=dam;g.lineWidth=6;g.beginPath();g.moveTo(-28,thanY-4);
 if(hd==='cup_tai_ve')g.quadraticCurveTo(-40,thanY+8,-30,thanY+14);
 else if(hd==='ngoam_banh'||hd==='dung_cong')g.quadraticCurveTo(-42,thanY-18,-36+Math.sin(t*13)*5,thanY-30);
 else g.quadraticCurveTo(-42,thanY-16,-38,thanY-26+(chay?Math.sin(t*14)*4:0));
 g.stroke();
 chan(-16,0);chan(15,3.1);
 el(0,thanY,chay?33:30,nam?13:16,than);el(-6,thanY+2,17,10,buc);
 if(!muc){el(-14,thanY-6,9,6,'#8a5a30',.4);el(10,thanY+6,7,5,'#8a5a30',-.3);}
 chan(-7,3.1);chan(23,0);
 const hx=hd==='huc_cong'||hd==='duoi'?34:28,hy=thanY-(hd==='sua'?16:hd==='cup_tai_ve'?4:nam?6:10);
 el(hx,hy,15,14,than);
 // tai: dựng nhọn khi cảnh giác/đuổi, cụp sát khi sợ, cụp thường còn lại
 if(hd==='dung_cong'||hd==='duoi'||hd==='sua'){
  for(const dx of[-7,5]){g.fillStyle=dam;g.beginPath();g.moveTo(hx+dx-6,hy-10);g.lineTo(hx+dx,hy-27);g.lineTo(hx+dx+7,hy-9);g.fill();g.lineWidth=2.8;g.strokeStyle=M;g.stroke();}
 }else el(hx-8,hy-2,7,hd==='cup_tai_ve'?15:13,dam,hd==='cup_tai_ve'?.9:.5);
 el(hx+13,hy+6,9,6.5,buc);el(hx+20,hy+4,3.4,3,M); // mõm + mũi
 if(hd==='ngoam_banh'){ // gói bánh quy ngoạm trong miệng, thấy rõ bao đỏ/vàng
  g.save();g.translate(hx+22,hy+12);g.rotate(.18+Math.sin(t*9)*.05);
  g.fillStyle='#e2483a';g.beginPath();g.roundRect(-16,-11,32,24,4);g.fill();g.lineWidth=2.8;g.strokeStyle=M;g.stroke();
  g.fillStyle='#ffd35a';g.fillRect(-16,-11,32,8);el(0,3,7,7,'#e8b45a');g.restore();}
 if(hd==='dung_cong'||hd==='duoi'){ // lưỡi thè
  g.fillStyle='#f28bb4';g.beginPath();g.ellipse(hx+16,hy+13+Math.sin(t*8)*1.5,5,8,.3,0,7);g.fill();g.lineWidth=2.4;g.strokeStyle=M;g.stroke();}
 if(hd==='ngap'||hd==='ngap_nam'){const mo=.5+.5*Math.sin(Math.min(u,3)*2.6); // ngáp dài: miệng há to rồi khép
  el(hx+14,hy+9,7,3+8*mo,'#7a2f3a');el(hx+14,hy+12,4.5,2+4*mo,'#f28bb4');}
 if(hd==='sua'){el(hx+15,hy+9,6.5,5+3*Math.abs(Math.sin(t*10)),'#7a2f3a');
  g.strokeStyle='rgba(90,110,170,.9)';g.lineWidth=4;
  for(let i=0;i<3;i++){g.beginPath();g.arc(hx+24,hy+2,14+i*11,-.8,.8);g.stroke();}}
 // mắt: ngủ/ngáp lim dim, còn lại mở
 if(nam||hd==='ngap'){g.strokeStyle=M;g.lineWidth=3;g.beginPath();g.moveTo(hx,hy-4);g.quadraticCurveTo(hx+4,hy-1,hx+8,hy-4);g.stroke();}
 else{el(hx+4,hy-4,3.2,4,'#fff');el(hx+5,hy-4,1.9,2.7,M);}
 if(chay){g.fillStyle='rgba(216,190,150,.75)'; // bụi chân khi chạy đuổi/về
  for(let i=0;i<6;i++){const uu=((t*2.8+i/6)%1);g.beginPath();g.ellipse(-34-uu*36,-3-uu*12,6+11*uu,4+6*uu,0,0,7);g.fill();}}
 if(nam){g.fillStyle='rgba(90,110,170,.9)';g.font='900 30px T';
  g.fillText('Z',hx+16,hy-26+Math.sin(t*2)*4);g.font='900 21px T';g.fillText('z',hx+36,hy-42+Math.cos(t*2)*4);}
 g.restore();
 if(hd==='huc_cong'||hd==='dung_cong'){ // song cổng sắt trước mặt chó, rung khi húc
  const gx=x+huong*s*.52+(hd==='huc_cong'?Math.sin(t*34)*s*.012:0),cao=s*.95,rw=s*.34;
  g.save();g.lineCap='round';g.strokeStyle='#3a4048';
  for(const f of[.06,.52,.96]){g.lineWidth=s*.022;g.beginPath();g.moveTo(gx-rw,y-cao*f);g.lineTo(gx+rw,y-cao*f);g.stroke();}
  g.lineWidth=s*.016;for(let i=0;i<=6;i++){const bx=gx-rw+2*rw*i/6;
   g.beginPath();g.moveTo(bx,y-cao*.04);g.lineTo(bx,y-cao*.98);g.stroke();
   g.fillStyle='#3a4048';g.beginPath();g.moveTo(bx-s*.014,y-cao*.98);g.lineTo(bx+s*.014,y-cao*.98);g.lineTo(bx,y-cao*1.05);g.fill();}
  if(hd==='huc_cong'){g.strokeStyle='rgba(255,210,90,.95)';g.lineWidth=s*.011;
   for(let i=0;i<6;i++){const a=i*1.047+.4;g.beginPath();
    g.moveTo(gx+Math.cos(a)*s*.05,y-cao*.45+Math.sin(a)*s*.05);
    g.lineTo(gx+Math.cos(a)*s*.11,y-cao*.45+Math.sin(a)*s*.11);g.stroke();}}
  g.restore();}}
// câu kể nhắc chó + hành động -> thêm sự kiện thú đúng lúc câu đó (không chờ thoại chó)
const _docKBQue=docKB;
docKB=function(s,o){const kb=_docKBQue(s,o);
 // chó có tên trong kịch bản mà chưa thành vai (chỉ xuất hiện trong câu kể) vẫn phải có mặt diễn
 for(const[goi,ten]of[['con mực','Con Mực'],['con vện','Con Vện']])
  if(new RegExp(goi,'i').test(s||'')&&!Object.keys(kb.vai||{}).some(a=>a.toLowerCase()===ten.toLowerCase()))kb.vai[ten]='cho_vang';
 const choDs=Object.keys(kb.vai||{}).filter(a=>(VAI[kb.vai[a]]||{}).thu==='cho');
 if(choDs.length)for(const c of kb.canh){const them=[];
  for(const x of c.muc){const tx=(x.k==='ke'||x.k==='lam')?(x.hien||x.tx||''):null;
   if(tx){const h=tx.normalize('NFC').toLowerCase();
    const ten=choDs.find(a=>h.includes(a.normalize('NFC').toLowerCase())||h.includes(a.trim().split(/\s+/).pop().toLowerCase()))
     ||(choDs.length===1&&/con chó|chó nhà/.test(h)?choDs[0]:null);
    const hd=ten&&phanLoaiCho(h);
    if(hd){them.push({k:'thu',ten,hd:'dung_canh',tx,choHd:hd});if(!c.ds.includes(ten))c.ds.push(ten);}}
   them.push(x);}
  c.muc=them;}
 return kb;};
// dựng xong: gắn trạng thái chó từ tx, gộp rổ+que qua các câu, bỏ kính ngẫu nhiên của biến thể trùng vai
const _dungKBQue=dungKB;
dungKB=function(kb,dai){const r=_dungKBQue(kb,dai);
 for(const id of Object.keys(VAI))if(id.includes('__')&&VAI[id].mat)delete VAI[id].mat.kinh; // kính chỉ khi kịch bản ghi đeo kính
 (TL_.canh||[]).forEach((c,ci)=>{
  const goc=(kb.canh[ci]||{}).muc||[];
  for(const th of c.thu||[]){const ds=goc.filter(x=>x.k==='thu'&&x.ten===th.ten);let i=0;
   for(const ev of th.ev||[]){const x=ds[i++];ev.choHd=(x&&(x.choHd||phanLoaiCho(x.tx)))||null;ev.ten=th.ten;}
   th.ev=(th.ev||[]).filter((e,j,L)=>!L.slice(0,j).some(q=>Math.abs(q.t-e.t)<.05&&q.choHd===e.choHd));} // bỏ sự kiện chó trùng lúc/trạng thái
  for(const p of Object.values(c.P||{})){let truoc=null;
   for(const v of p.vat||[]){if(v[1]==='+que_tre')v[1]=truoc==='ro_nhua'?'ro_khien_que':'que_tre';
    else if(v[1]==='que_tre'&&truoc==='ro_nhua')v[1]='ro_khien_que';
    else if(v[1]==='ro_nhua'&&truoc==='que_tre')v[1]='ro_khien_que';
    if(v[1]!==undefined)truoc=v[1];}}});
 return r;};
// vẽ thú: chó có trạng thái riêng thì diễn đúng trạng thái, còn lại giữ cách cũ
const _veThuKBQue=veThuKB;
veThuKB=function(g,cam,c,P,t){
 if(!(c.thu||[]).some(th=>(th.ev||[]).some(e=>e.t<=t&&e.choHd)))return _veThuKBQue(g,cam,c,P,t);
 for(const th of c.thu||[]){
  const evs=th.ev||[],ei=evs.map((e,i)=>[e,i]).filter(([e])=>e.t<=t).pop();
  const ev=ei?ei[0]:{hd:'dung_canh'},prev=ei&&ei[1]>0?evs[ei[1]-1]:null;
  const neoCua=e=>{const n=(e&&e.neo&&P[e.neo]&&P[e.neo].cho)?e.neo:Object.keys(P).find(a=>P[a].cho);return n?dien_(P[n],t).x:0;};
  const neoZ=(()=>{const n=(ev.neo&&P[ev.neo]&&P[ev.neo].cho)?ev.neo:Object.keys(P).find(a=>P[a].cho);return n?P[n].cho.z:3;})();
  const qx=neoCua(ev),px=prev?neoCua(prev):qx+.58,u=t-(ev.t||0);
  let x=qx+.58,z=neoZ+.06,huong=-1,nhay=0,nam=0,chay=0;
  if(ev.choHd&&th.loai==='cho'){
   const k=d=>Math.min(1,Math.max(0,u/d));
   if(ev.choHd==='huc_cong'||ev.choHd==='dung_cong')x=qx+.88;
   else if(ev.choHd==='duoi'){x=tr(qx+1.55,qx+.58,k(1.6));chay=k(1.6)<1?1:0;}
   else if(ev.choHd==='cup_tai_ve'){x=tr(qx+.58,qx+1.95,k(1.7));huong=1;chay=k(1.7)<1?1:0;}
   else if(ev.choHd==='ngoam_banh'){x=tr(qx+1.05,qx+.60,k(1.8));}
   else if(ev.choHd==='di'){x=tr(px+.58,qx+.58,k(1.6));huong=px>qx?-1:1;}
   else if(ev.choHd==='chay'){x=tr(qx+1.4,qx+.58,k(1.4));chay=k(1.4)<1?1:0;}
   else x=qx+.62;
   const p=pj(cam,[x,0,z]);if(p[2]<=0)continue;
   g.save();g.globalAlpha=.32;g.fillStyle='#1a1026';g.beginPath();g.ellipse(p[0],p[1]+4,p[2]*.30,p[2]*.055,0,0,7);g.fill();g.restore();
   veChoRieng(g,p[0],p[1],p[2]*.62,huong,t,ev.choHd,u,th.ten);continue;}
  if(ev.hd==='chay_quanh'&&u<2.2){const a=u*2.6;x=qx+Math.cos(a)*.52;z=neoZ+Math.sin(a)*.17;huong=-Math.sin(a)>=0?1:-1;chay=1;nhay=Math.abs(Math.sin(u*9))*.25;}
  else if(ev.hd==='nhay'&&u<1.6){x=qx+.5;nhay=Math.abs(Math.sin(u*5.2))*(1-u/1.6);chay=1;}
  else if(ev.hd==='nam_canh'){nam=1;x=qx+.62;}
  else if(ev.hd==='dui'){const k=Math.min(1,Math.max(0,u/1.2));x=tr(px+.58,qx+.44,k)+(u<2.5?Math.sin(u*3.4)*.035:0);z=neoZ+.10;huong=-1;nhay=u<2.5?Math.abs(Math.sin(u*3.4))*.18:0;chay=k<1&&Math.abs(qx-px)>.2?1:0;}
  else if(ev.hd==='theo'||ev.hd==='chay_vao'){const k=Math.min(1,Math.max(0,u/1.5)),x0=ev.hd==='theo'?px+.58:qx+1.7;x=tr(x0,qx+.58,k);huong=x0>qx+.58?-1:1;chay=k<1?1:0;nhay=chay?Math.abs(Math.sin(u*9))*.25:0;}
  const p=pj(cam,[x,0,z]);if(p[2]<=0)continue;
  g.save();g.globalAlpha=.32;g.fillStyle='#1a1026';g.beginPath();g.ellipse(p[0],p[1]+4,p[2]*.30,p[2]*.055,0,0,7);g.fill();g.restore();
  veThuNuoi(g,th.loai,p[0],p[1],p[2]*.62,huong,t,{nhay,nam,chay});}};

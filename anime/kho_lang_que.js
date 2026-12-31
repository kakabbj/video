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

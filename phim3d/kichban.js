// Đọc kịch bản phim 3D by thb.id.vn — nhiều cảnh, nhiều vai, thoại + hành động.
// Định dạng:
//   TÊN: Tên phim
//   VAI: Mẹ = mẹ quê, giọng Thoa clone, đạo cụ nón lá, thường trực
//   CẢNH 1: làng quê, sân nhà, buổi sáng | Mẹ, Cu Tèo
//   MẸ: (cầm gáo nước đi ra sân) Cu Tèo ơi, ra rửa mặt nào!
//   CU TÈO: Dạ, con ra ngay đây mẹ.
//   [Cu Tèo: chạy tới chậu nước, vẫy tay]
//   ÂM THANH: tiếng gà gáy xa
// Dòng không có tên người nói = lời kể (Người kể).
export const GIONG_DS=['Ngọc Huyền','Trúc Ly','Mai Anh','Ngọc Linh','Quỳnh Anh','Đoan Trang',
 'Hải Đăng','Quốc Tuấn','Minh Đức','Thiện Minh','Thanh Bình','Xuân Vĩnh','Phạm Tuyên','Thiền Tâm Đức',
 'Ông clone','Nam thanh niên clone','Bác sĩ clone','Bác sĩ clone 2','Bà Ú clone','Hương clone',
 'Cô em clone','Mít clone','Khánh clone','Tuấn clone','Thoa clone'];
export const boDau=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 .replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const chuanTen=s=>String(s||'').trim().replace(/\s+/g,' ')
 .split(' ').map(w=>w?w[0].toUpperCase()+w.slice(1).toLowerCase():w).join(' ');
export function giongTuDong(ten,vaiTro){
 const t=boDau(ten+' '+(vaiTro||''));
 if(/nguoi ke|ke chuyen|dan chuyen/.test(t))return'Ngọc Huyền';
 if(/\bba\b|ba noi|ba ngoai|ba gia|cu ba/.test(t))return'Bà Ú clone';
 if(/\bme\b|\bma\b|me que|me chong|phu nhan|chi gai|co giao|co chu|ba chu/.test(t))return'Thoa clone';
 if(/\bong\b|ong noi|ong ngoai|ong gia|cu ong/.test(t))return'Ông clone';
 if(/\bbo\b|\bba\b|cha |chu |bac trai|cau /.test(t)&&!/ba noi|ba ngoai/.test(t))return'Tuấn clone';
 if(/be gai|con gai|em gai|chau gai|ti hon|hoc sinh nu|thieu nu/.test(t))return'Mít clone';
 if(/be trai|con trai|em trai|chau trai|cu |teo|ti |hoc sinh nam|thieu nien/.test(t))return'Khánh clone';
 if(/nu|gai|chi|em gai|vo|ban gai|cong chua|nu hoang|ba |co /.test(t))return'Hương clone';
 if(/nam|anh|ban trai|hoang tu|vua|tuong|quan|linh|hoc sinh/.test(t))return'Nam thanh niên clone';
 return null;
}
const GIONG_XOAY=['Ngọc Huyền','Hải Đăng','Mai Anh','Quốc Tuấn','Trúc Ly','Minh Đức','Ngọc Linh','Thanh Bình'];
export function docKichBan(script,opts={}){
 const dong=String(script||'').split(/\r?\n/);
 const kb={tieuDe:opts.tieuDe||'',vai:{},canh:[]};
 let canh=null,soXoay=0;
 const themVai=(ten,thongTin={})=>{
  ten=chuanTen(ten);if(!ten)return null;
  if(!kb.vai[ten])kb.vai[ten]={ten,vaiTro:'',giong:'',doCu:'',loai:'tap'};
  Object.assign(kb.vai[ten],Object.fromEntries(Object.entries(thongTin).filter(([,v])=>v)));
  return kb.vai[ten];
 };
 const canhMoi=moTa=>{
  let coMat=[];
  const phan=String(moTa||'').split('|');
  moTa=phan[0].trim();
  if(phan[1])coMat=phan[1].split(/[,;]/).map(x=>chuanTen(x.replace(/^(nhân vật|có mặt)\s*:\s*/i,''))).filter(Boolean);
  canh={moTa:moTa||opts.canhMacDinh||'làng quê, sân nhà, buổi sáng',coMat,dong:[]};
  kb.canh.push(canh);return canh;
 };
 for(const raw of dong){
  const line=raw.trim();if(!line)continue;
  let m;
  if(m=line.match(/^(?:TÊN|TEN|TIÊU ĐỀ|TIEU DE)\s*:\s*(.+)$/i)){kb.tieuDe=m[1].trim();continue}
  if(m=line.match(/^(?:THỂ LOẠI|THE LOAI|THỜI LƯỢNG|TẬP|CHƯƠNG|PHẦN|HỒI)\b[^:]*:.*$/i))continue;
  if(m=line.match(/^VAI\s*:\s*(.+)$/i)){
   const ve=m[1],eq=ve.indexOf('=');
   const ten=eq>=0?ve.slice(0,eq):ve.split(',')[0];
   const rest=eq>=0?ve.slice(eq+1):ve.slice(ten.length);
   const info={};
   for(const phan of rest.split(/[,;]/)){
    const p=phan.trim();if(!p)continue;
    const g=p.match(/^giọng\s+(.+)$/i),d=p.match(/^đạo cụ\s+(.+)$/i);
    if(g)info.giong=g[1].trim();
    else if(d)info.doCu=d[1].trim();
    else if(/thường trực/i.test(p))info.loai='thuong';
    else if(/theo tập/i.test(p))info.loai='tap';
    else info.vaiTro=info.vaiTro?info.vaiTro+', '+p:p;
   }
   themVai(ten,info);continue;
  }
  if(m=line.match(/^(?:CẢNH|CANH)\s*\d*\s*[:.\-]\s*(.*)$/i)){canhMoi(m[1]);continue}
  if(m=line.match(/^(?:BỐI CẢNH|BOI CANH|NƠI|DIA DIEM|ĐỊA ĐIỂM)\s*:\s*(.+)$/i)){canhMoi(m[1]);continue}
  if(!canh)canhMoi(opts.canhMacDinh||'');
  if(m=line.match(/^(?:ÂM THANH|AM THANH|TIẾNG|TIENG|SFX)\s*:\s*(.+)$/i)){
   canh.dong.push({loai:'tieng',ai:'',loi:'',hanhDong:m[1].trim()});continue;
  }
  if(m=line.match(/^\[\s*([^:\]]{1,30})\s*:\s*(.+?)\s*\]$/)){
   const ten=chuanTen(m[1]);themVai(ten);
   canh.dong.push({loai:'hanhdong',ai:ten,loi:'',hanhDong:m[2].trim()});continue;
  }
  if(m=line.match(/^\((.+)\)$/)){
   canh.dong.push({loai:'hanhdong',ai:'',loi:'',hanhDong:m[1].trim()});continue;
  }
  // Tên (hành động): thoại  |  Tên: (hành động) thoại  |  Tên: thoại
  m=line.match(/^([A-ZÀ-ỸĐ][^:()]{0,29}?)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/);
  if(m&&m[1].trim().split(/\s+/).length<=4&&!/^(cảnh|vai|tên|âm thanh|tiếng)$/i.test(m[1].trim())){
   const ten=chuanTen(m[1]);let loi=m[3].trim(),hd=(m[2]||'').trim();
   const hm=loi.match(/^\(([^)]*)\)\s*(.*)$/);
   if(hm){hd=(hd?hd+', ':'')+hm[1].trim();loi=hm[2].trim()}
   themVai(ten);
   if(loi)canh.dong.push({loai:'thoai',ai:ten,loi,hanhDong:hd});
   else if(hd)canh.dong.push({loai:'hanhdong',ai:ten,loi:'',hanhDong:hd});
   continue;
  }
  // dòng thường = lời kể
  themVai('Người kể',{vaiTro:'người dẫn chuyện',loai:'thuong'});
  canh.dong.push({loai:'ke',ai:'Người kể',loi:line,hanhDong:''});
 }
 if(!kb.canh.length)canhMoi(opts.canhMacDinh||'');
 // nhân vật có mặt mỗi cảnh = khai báo + người nói trong cảnh (không tính Người kể)
 for(const c of kb.canh){
  const set=new Set(c.coMat.map(x=>chuanTen(x)));
  for(const d of c.dong)if(d.ai&&d.ai!=='Người kể')set.add(d.ai);
  c.coMat=[...set].slice(0,8);
  for(const ten of c.coMat)themVai(ten);
 }
 // giọng tự động đúng giới tính/tuổi khi chưa khai
 for(const v of Object.values(kb.vai)){
  if(!v.giong)v.giong=giongTuDong(v.ten,v.vaiTro)||GIONG_XOAY[soXoay++%GIONG_XOAY.length];
  if(!v.vaiTro)v.vaiTro=v.ten;
 }
 // khóa nhân vật từ panel (thường trực/đóng vai/đạo cụ) ghi đè
 if(opts.khoa)for(const[ten,k]of Object.entries(opts.khoa)){
  const v=themVai(ten);if(!v)continue;
  if(k.vaiTro)v.vaiTro=k.vaiTro;
  if(k.doCu)v.doCu=k.doCu;
  if(k.loai)v.loai=k.loai;
  if(k.giong)v.giong=k.giong;
 }
 kb.cau=[]; // mọi dòng có tiếng đọc, theo thứ tự, để máy dựng khớp thời lượng
 kb.canh.forEach((c,ci)=>c.dong.forEach((d,di)=>{
  if(d.loai==='thoai'||d.loai==='ke')
   kb.cau.push({canh:ci,dong:di,ai:d.ai,loi:d.loi,giong:(kb.vai[d.ai]||{}).giong||opts.giongKe||'Ngọc Huyền'});
 }));
 return kb;
}
export const CANH_MAU={
 lang_que:'làng quê, sân nhà, buổi sáng',
 pho:'phố Việt, vỉa hè, buổi chiều',
 pho_dem:'phố Việt đêm mưa neon',
 trong_nha:'trong nhà, phòng khách, buổi tối',
 bep:'trong nhà, nhà bếp, buổi sáng',
 cho:'chợ quê, buổi sáng',
 truong:'sân trường, buổi sáng',
 bien:'biển, bến thuyền, buổi chiều',
 nui:'núi rừng, buổi sáng',
 dong:'đồng ruộng, buổi chiều',
 lich_su:'sân đình, cổng thành, buổi sáng',
 van_phong:'văn phòng, buổi sáng',
};
export const KICH_BAN_MAU={
 gia_dinh:`TÊN: Gáo nước buổi sáng
VAI: Mẹ = mẹ quê, giọng Thoa clone, đạo cụ nón lá, thường trực
VAI: Cu Tèo = bé trai 8 tuổi, giọng Khánh clone, thường trực
VAI: Bà Nội = bà già, giọng Bà Ú clone, đạo cụ gậy
CẢNH 1: làng quê, sân nhà, buổi sáng | Mẹ, Cu Tèo
MẸ: (cầm gáo nước đi ra sân) Cu Tèo ơi, ra rửa mặt rồi ăn sáng nào con!
CU TÈO: (chạy tới chậu nước, vẫy tay) Dạ, con ra ngay đây mẹ!
MẸ: (ngồi xuống ghế, cười) Rửa sạch tay chân, mẹ múc cho bát cháo nóng.
CU TÈO: (cầm bát, ngạc nhiên) Cháo gà hả mẹ? Thơm quá!
CẢNH 2: trong nhà, nhà bếp, buổi sáng | Mẹ, Cu Tèo, Bà Nội
BÀ NỘI: (chống gậy đi vào, cười) Cháu bà ngoan quá, ăn hết bát rồi đi học nhé.
CU TÈO: (đeo cặp sách, vẫy tay) Dạ, con chào bà, chào mẹ, con đi học đây!`,
 lich_su:`TÊN: Cờ lau sân đình
VAI: Đinh Bộ Lĩnh = thiếu niên, giọng Khánh clone, đạo cụ cờ lau
VAI: Bạn Chăn Trâu = bé trai, giọng Nam thanh niên clone
VAI: Cụ Già = ông già, giọng Ông clone, đạo cụ gậy
CẢNH 1: đồng ruộng, buổi chiều | Đinh Bộ Lĩnh, Bạn Chăn Trâu
ĐINH BỘ LĨNH: (cầm cờ lau, chỉ tay ra đồng) Các bạn xếp hàng theo tớ, tập trận như quân thật!
BẠN CHĂN TRÂU: (chạy tới, ngạc nhiên) Cờ bằng bông lau mà trông oai như cờ trận vậy!
CẢNH 2: sân đình, cổng thành, buổi sáng | Đinh Bộ Lĩnh, Cụ Già
CỤ GIÀ: (chống gậy đi tới, cười) Thằng bé này có chí lớn, sau này làm nên nghiệp lớn.
ĐINH BỘ LĨNH: (quay đầu nhìn cụ, cúi đầu) Cháu cảm ơn cụ, cháu sẽ cố gắng ạ.`,
 cho:`TÊN: Buổi sáng ở chợ quê
VAI: Cô Bán Hàng = phụ nữ, giọng Thoa clone
VAI: Bé Na = bé gái, giọng Mít clone, đạo cụ giỏ
CẢNH 1: chợ quê, buổi sáng | Cô Bán Hàng, Bé Na
CÔ BÁN HÀNG: (vẫy tay, cười) Na ơi, hôm nay rau muống tươi lắm, mua về cho mẹ nấu canh nhé!
BÉ NA: (cầm giỏ đi tới) Dạ cô, mẹ cháu dặn mua thêm mấy quả trứng nữa ạ.
CÔ BÁN HÀNG: (cầm giỏ, gật đầu) Đây, cô bỏ thêm cho cháu một nắm hành, không tính tiền đâu.
BÉ NA: (cười, vẫy tay) Cháu cảm ơn cô nhiều ạ!`,
};

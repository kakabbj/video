// HỆ THỐNG HÀNH ĐỘNG TỔNG QUÁT: hành động = tư thế + đạo cụ trong tay + hiệu ứng vật lý nhìn thấy thật.
// Mọi phim/cảnh dùng chung: đọc từ ngoặc đơn/thoại -> cử chỉ (CUCHI) + đồ (VAT) + hiệu ứng vẽ đè (veHanhDong).
// Thêm hành động mới: thêm 1 dòng vào BANG_HD (mẫu chữ -> cử chỉ/đồ/hiệu ứng), thiếu tư thế thì thêm vào TU_THE_MOI.

// ---- tư thế mới (bổ sung vào CUCHI của dien_vien.js) ----
Object.assign(CUCHI,{
 'rót nước':u=>{const k=.5-.5*Math.cos(Math.min(u,9)*1.9);return{P:[.24,.52+.06*k,.38,1,-.7,-.1],T:[-.12,.30,.34,-.9,-.5,-.1],than:[.14,-.06,0],dau:[.20,0,0]};},
 'khuấy nồi':u=>({P:[.16+.07*Math.cos(u*5.2),.38+.03*Math.sin(u*5.2),.40,.9,-.6,-.1],T:[-.18,.28,.30,-.9,-.5,-.1],than:[.20,.04*Math.sin(u*2.6),0],dau:[.24,0,0]}),
 'rửa bát':u=>({T:[-.12+.04*S1(u*6.4),.30,.38,-.9,-.5,-.1],P:[.12+.04*S1(u*6.4+2),.32+.02*Math.cos(u*6.4),.38,.9,-.5,-.1],than:[.22,0,0],dau:[.26,0,0]}),
 'giặt đồ':u=>({T:[-.16+.06*S1(u*5.6),.26,.40,-.9,-.5,-.1],P:[.16+.06*S1(u*5.6+3.1),.26,.40,.9,-.5,-.1],than:[.30,0,.03*S1(u*2.8)],dau:[.28,0,0]}),
 'tưới cây':u=>({P:[.30,.44+.04*S1(u*2.2),.36,1,-.6,-.1],T:[-.16,.16,.18,-.9,-.4,-.1],than:[.12,-.08,0],dau:[.16,0,0]}),
 'câu cá':u=>({P:[.26,.40,.34,1,-.5,-.1],T:[-.06,.34,.36,-.9,-.5,-.1],than:[.06,-.06,0],dau:[.08,.10*S1(u*.8),0]}),
 'chẻ củi':u=>{const k=.5-.5*Math.cos(Math.min(u,9)*3.4);return{P:[.14,.86-.52*k,.30,1,-.5,-.1],T:[-.10,.80-.48*k,.30,-.9,-.5,-.1],than:[.08+.30*k,0,0],dau:[.06+.16*k,0,0]};},
 'tắm':u=>({hong:.37,gh:1,bT:[-.13,.10,.30,0],bP:[.13,.10,.30,0],T:[.10,.40,.28,-.9,-.5,.25],P:[-.10,.36,.30,.9,-.5,.25],than:[.16+.012*S1(u*37),0,.012*S1(u*33)],dau:[.12,.01*S1(u*41),.04]}),
 'xách nước':u=>({di:1,P:[.285,-.03,.06,1,-.2,-.5],T:[-.285,-.03,.06,-1,-.2,-.5],than:[.06,0,.02*S1(u*4)]}),
 'bưng mâm':u=>({T:[-.20,.30,.36,-.9,-.5,-.1],P:[.20,.30,.36,.9,-.5,-.1],than:[.08,0,0],dau:[.12,0,0]}),
 'thổi lửa':u=>({hong:.44,gh:1,bT:[-.11,.09,.30,0],bP:[.11,.09,.30,0],T:[-.16,.18,.36,-.9,-.4,-.1],P:[.16,.18,.36,.9,-.4,-.1],than:[.42+.03*S1(u*2.4),0,0],dau:[.30,0,0]}),
 'đào đất':u=>{const k=.5-.5*Math.cos(Math.min(u,9)*3.1);return{P:[.16,.88-.58*k,.34,1,-.5,-.1],T:[-.08,.82-.54*k,.34,-.9,-.5,-.1],than:[.10+.34*k,0,.02*S1(u*3.1)],dau:[.08+.18*k,0,0]};},
 'rắc vôi':u=>{const k=S1(u*3.4);return{P:[.30+.10*k,.40+.10*Math.abs(k),.38,1,-.6,-.1],T:[-.20,.14,.20,-.9,-.4,-.1],than:[.14,.10*k,0],dau:[.18,.06*k,0]};},
 'cho cá ăn':u=>{const k=S1(u*3.8);return{P:[.26+.12*k,.34+.16*Math.abs(k),.40,1,-.6,-.1],T:[-.16,.22,.30,-.9,-.5,-.1],than:[.16,.08*k,0],dau:[.20,.05*k,0]};},
 'nằm võng':u=>({y:.34+.015*S1(u*1.7),hong:.52,bT:[-.10,.34,.58,0],bP:[.10,.34,.58,0],T:[-.22,.20,.26,-.9,-.5,.15],P:[.22,.20,.26,.9,-.5,.15],than:[-.52,.03*S1(u*1.7),.05*S1(u*1.7)],dau:[.36,0,.03]}),
 'đan lát':u=>({hong:.425,gh:1,bT:[-.11,.09,.30,0],bP:[.11,.09,.30,0],T:[-.10+.05*S1(u*4.6),.34,.36,-.9,-.5,-.1],P:[.10+.05*S1(u*4.6+3),.34,.36,.9,-.5,-.1],than:[.16,0,0],dau:[.26,0,0]}),
});
Object.assign(CU_KHAC,{
 'rót nước':['rót nước','rót trà','pha nước','pha trà','châm trà','rót vào'],
 'khuấy nồi':['khuấy nồi','khuấy chè','nấu chè','nấu cơm','nấu ăn','nấu canh','nấu cháo','đun nước','nhóm bếp nấu'],
 'rửa bát':['rửa bát','rửa chén','rửa rau','rửa tay'],
 'giặt đồ':['giặt đồ','giặt quần áo','giặt áo','vò quần áo'],
 'tưới cây':['tưới cây','tưới rau','tưới hoa','tưới nước'],
 'câu cá':['câu cá','ngồi câu','thả câu'],
 'chẻ củi':['chẻ củi','bổ củi','đốn củi','chặt củi'],
 'tắm':['đi tắm','tắm rửa','ngồi tắm','tắm trong chậu','ngâm mình'],
 'xách nước':['xách nước','gánh nước về','xách xô'],
 'bưng mâm':['bưng mâm','bê mâm','dọn mâm','bưng cơm'],
 'thổi lửa':['thổi lửa','nhóm bếp','nhóm lửa','đun bếp','nướng khoai','nướng cá'],
 'đan lát':['đan rổ','đan lát','đan nón','khâu vá','may vá','thêu'],
 'quét sân':['quét sân','quét nhà','quét ngõ','quét bếp'],
 'đạp xe':['đạp xe','đi xe đạp','tập xe','chạy xe đạp','đạp xe đi học','đạp xe ra chợ'],
 'thả diều':['thả diều','chơi diều','thả diều giấy'],
 'đào đất':['đào bờ','phá bờ','cuốc đất','đào đất','vác cuốc','cuốc bờ','đào mương','xới đất'],
 'rắc vôi':['rắc vôi','rải vôi','vãi vôi','bón vôi'],
 'cho cá ăn':['cho cá ăn','vãi thức ăn','rắc thức ăn','cho ăn'],
 'nằm võng':['nằm võng','ngủ võng','đung đưa võng'],
 'gánh':['gánh hàng','gánh nước','quang gánh','gánh rau'],
});

// ---- bảng hành động: mẫu chữ -> {cu: cử chỉ, do: đạo cụ cầm tay, hieu: hiệu ứng vẽ đè} ----
// Thứ tự quan trọng: cụm cụ thể trước, cụm chung sau.
const BANG_HD=[
 [/đào bờ|phá bờ|cuốc đất|đào đất|vác cuốc|cuốc bờ|đào mương|xới đất/,{cu:['đào đất'],do:'cuoc',hieu:'dat_ban'}],
 [/rắc vôi|rải vôi|vãi vôi|bón vôi/,{cu:['rắc vôi'],do:'xo',hieu:'bot_voi'}],
 [/cho cá ăn|vãi thức ăn|rắc thức ăn/,{cu:['cho cá ăn'],do:'bao_thuc_an',hieu:'thuc_an_ca'}],
 [/nằm võng|ngủ võng|đung đưa võng/,{cu:['nằm võng'],hieu:'vong'}],
 [/dội nước|dội lên đầu|múc gáo|dội cho/,{cu:['dội nước'],do:'gao_nuoc',hieu:'doi_nuoc'}],
 [/kỳ lưng|chà lưng|kỳ cọ cho|tắm cho/,{cu:['kỳ lưng'],hieu:'ky_lung'}],
 [/ngồi tắm|tắm trong chậu|ngâm mình|đi tắm|tắm rửa/,{cu:['tắm'],hieu:'tam_chau'}],
 [/rót nước|rót trà|pha trà|châm trà|pha nước/,{cu:['rót nước'],do:'am_nuoc',hieu:'rot_nuoc'}],
 [/khuấy|nấu chè|nấu cơm|nấu canh|nấu cháo|nấu ăn|đun nước/,{cu:['khuấy nồi'],do:'noi_',hieu:'hoi_nong'}],
 [/thổi lửa|nhóm bếp|nhóm lửa|nướng khoai|nướng cá|nướng bánh/,{cu:['thổi lửa'],hieu:'lua_bep'}],
 [/rửa bát|rửa chén|rửa rau/,{cu:['rửa bát'],hieu:'bot_xa_phong'}],
 [/giặt đồ|giặt quần áo|giặt áo|vò quần áo/,{cu:['giặt đồ'],hieu:'bot_xa_phong'}],
 [/tưới cây|tưới rau|tưới hoa|tưới nước/,{cu:['tưới cây'],do:'xo',hieu:'tuoi_nuoc'}],
 [/quét sân|quét nhà|quét ngõ|quét bếp|quét sân nhà/,{cu:['quét sân'],do:'choi_rom',hieu:'bui_quet'}],
 [/đạp xe|đi xe đạp|tập xe|chạy xe đạp/,{cu:['đạp xe'],hieu:'xe_dap'}],
 [/thả diều|chơi diều/,{cu:['thả diều'],do:'dieu_giay',hieu:'dieu_bay'}],
 [/gánh hàng|gánh nước|gánh rau|quang gánh/,{cu:['gánh'],do:'quang_ganh'}],
 [/xách nước|xách xô/,{cu:['xách nước'],do:'xo',hieu:'nuoc_sanh'}],
 [/bưng mâm|bê mâm|dọn mâm/,{cu:['bưng mâm'],do:'mam_com_que',hieu:'hoi_nong'}],
 [/bưng bát|bê bát|cầm bát|múc chè/,{cu:['bê bát'],do:'bat_che',hieu:'hoi_nong'}],
 [/câu cá|ngồi câu|thả câu/,{cu:['câu cá'],do:'can_cau'}],
 [/chẻ củi|bổ củi|đốn củi|chặt củi/,{cu:['chẻ củi'],do:'riu',hieu:'mun_cui'}],
 [/đan rổ|đan lát|đan nón|khâu vá|may vá/,{cu:['đan lát']}],
 [/chui (vào )?chăn|đắp chăn|nằm ngủ|nằm xuống|nằm trên giường/,{cu:['chui chăn'],hieu:'chan_phu'}],
 [/quấn khăn|trùm khăn|khoác khăn/,{cu:['quấn khăn'],hieu:'khan_quan'}],
 [/đeo cặp|khoác cặp|mang cặp|đeo ba lô/,{cu:['đeo cặp'],do:'cap_sach',hieu:'cap_lung'}],
 [/ôm vai|khoác vai|bá vai/,{cu:['ôm vai']}],
 [/ăn chè|ăn khoai|ăn cơm|ăn bánh|húp cháo|uống nước/,{cu:['ăn'],hieu:'hoi_nong'}],
];
// câu không nhắc đồ thì GIỮ nguyên đạo cụ đang cầm (không tự biến mất/đổi giữa cảnh);
// chỉ vứt/rớt/đưa mới ghi do:null rõ ràng trong bảng.
const docHanhDong=p=>{for(const[re,v]of BANG_HD)if(re.test(p))return{cu:[...v.cu],...('do'in v?{do:v.do}:{}),...(v.non?{non:v.non}:{}),...(v.kinh?{kinh:v.kinh}:{})};return null;};
// bọc docCam cũ: bảng hành động tổng quát xét trước, không khớp mới rơi xuống cách cũ
const _docCamGoc=docCam;
docCam=function(p){return docHanhDong(p)||_docCamGoc(p);};

// ---- hiệu ứng vẽ đè theo cử chỉ đang diễn (gọi sau veCanh, trong cùng transform máy quay) ----
// L: [{d (dáng, có J khớp), p (người, có ev), vai, do}], t: giây, canhId: cảnh hiện tại
const HIEU_CU={'đào đất':'dat_ban','rắc vôi':'bot_voi','cho cá ăn':'thuc_an_ca','nằm võng':'vong','dội nước':'doi_nuoc','kỳ lưng':'ky_lung','tắm':'tam_chau','rót nước':'rot_nuoc','khuấy nồi':'hoi_nong','thổi lửa':'lua_bep','rửa bát':'bot_xa_phong','giặt đồ':'bot_xa_phong','tưới cây':'tuoi_nuoc','quét sân':'bui_quet','đạp xe':'xe_dap','thả diều':'dieu_bay','xách nước':'nuoc_sanh','bưng mâm':'hoi_nong','bê bát':'hoi_nong','chẻ củi':'mun_cui','chui chăn':'chan_phu','nằm':'chan_phu','quấn khăn':'khan_quan','đeo cặp':'cap_lung','ăn':'hoi_nong','leo thang':'thang_tre','đu thang':'thang_tre','gõ cổng':'cong_sat','kéo mũ':'mu_ao_len','bịt mắt':'bit_mat','khều que':'khieu','giả vờ bốc':'boc_khong_khi','chạy trốn':'chay_tron'};
function veHanhDong(g,cam,L,t,canhId){
 const cuHien=p=>{let r=[];for(const e of p.ev||[]){if(e.t>t)break;r=e.cu||[];}return r;};
 const uHien=p=>{let u=9;for(const e of p.ev||[]){if(e.t>t)break;u=t-e.t;}return u;};
 const diem=(n,j,dy=0)=>{const w=raNgoai(n.d,n.d.J[j]);w[1]+=dy;return pj(cam,w);};
 const ganNhat=n=>{const khac=L.filter(m=>m!==n); // đích dội/kỳ: người đang tắm/run/ngồi trước, rồi trẻ nhất, rồi gần nhất
  return khac.find(m=>cuHien(m.p).some(k=>['tắm','run','ngồi','chui chăn'].includes(k)))
   ||[...khac].sort((a,b)=>((a.d.sc||1)-(b.d.sc||1))||Math.abs(a.d.vt[0]-n.d.vt[0])-Math.abs(b.d.vt[0]-n.d.vt[0]))[0]||null;};
 const R=sr(7);
 const giot=(x,y,r,a)=>{g.save();g.globalAlpha=a;g.fillStyle='#bfe6ff';g.beginPath();g.ellipse(x,y,r*.62,r,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x-r*.25,y-r*.3,r*.22,0,7);g.fill();g.restore();};
 const dongNuoc=(a,b,rong)=>{ // dòng nước cong từ a xuống b + giọt bắn
  g.save();g.lineCap='round';
  for(const[w_,al]of[[rong,.5],[rong*.55,.85]]){g.strokeStyle=`rgba(150,215,255,${al})`;g.lineWidth=w_;g.beginPath();g.moveTo(a[0],a[1]);
   g.quadraticCurveTo((a[0]+b[0])/2+ (b[0]-a[0])*.18,Math.min(a[1],b[1])-Math.abs(b[0]-a[0])*.12,b[0],b[1]);g.stroke();}
  for(let i=0;i<14;i++){const u=((t*1.6+i/14)%1),x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u*u- Math.sin(u*Math.PI)*Math.abs(b[0]-a[0])*.10;giot(x,y,6+7*u,.9);}
  for(let i=0;i<10;i++){const a2=R()*6.28,r2=14+R()*46;giot(b[0]+Math.cos(a2)*r2,b[1]+Math.sin(a2)*r2*.4-8,3+R()*4,.8);}
  g.restore();};
 const hoi=(x,y,s)=>{g.save();for(let i=0;i<5;i++){const u=((t*.45+i/5)%1),xx=x+Math.sin(u*5+i*2)*16*s,yy=y-u*120*s,r=(16+u*30)*s;
   const G=g.createRadialGradient(xx,yy,2,xx,yy,r);G.addColorStop(0,`rgba(255,255,255,${.34*(1-u)})`);G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.beginPath();g.arc(xx,yy,r,0,7);g.fill();}g.restore();};
 const bot=(x,y,s)=>{g.save();for(let i=0;i<16;i++){const a=R()*6.28,r=R()*70*s,xx=x+Math.cos(a)*r,yy=y+Math.sin(a)*r*.42,rr=(7+R()*15)*s;
   g.strokeStyle='rgba(220,248,255,.9)';g.lineWidth=2.4;g.beginPath();g.arc(xx,yy,rr,0,7);g.stroke();g.fillStyle='rgba(200,244,255,.16)';g.fill();
   g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(xx-rr*.35,yy-rr*.35,rr*.2,0,7);g.fill();}g.restore();};
 for(const n of L){
  if(!n.d.J)continue;
  const cu=cuHien(n.p),s=diem(n,0)[2]/500,tay=diem(n,8),tayT=diem(n,5),dau=diem(n,2,.16),hong=diem(n,0),chan=diem(n,11);
  const hieu=new Set(cu.map(k=>HIEU_CU[k]).filter(Boolean));
  if(canhId==='nha_tam_que'&&(cu.includes('run')||cu.includes('tắm')||cu.includes('ngồi')))hieu.add('tam_chau');
  for(const h of hieu){
   if(h==='doi_nuoc'){const m=ganNhat(n),dich=m?diem(m,2,.24):[tay[0]+90*s,tay[1]+120*s];
    // gáo vẽ rõ nghiêng trên đầu người tắm + dòng nước dày, không núp sau đầu người dội
    const gx=dich[0]+(tay[0]>dich[0]?86:-86)*s,gy=dich[1]-118*s,mieng=[gx+(dich[0]>gx?30:-30)*s,gy+26*s];
    g.save();g.translate(gx,gy);g.rotate((dich[0]>gx?1:-1)*.85);
    g.strokeStyle='#7a4a26';g.lineWidth=13*s;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(96*s,-34*s);g.stroke();
    g.fillStyle='#8a5a30';g.beginPath();g.ellipse(0,0,52*s,40*s,0,0,7);g.fill();
    g.fillStyle='#c98c50';g.beginPath();g.ellipse(0,-8*s,44*s,30*s,0,0,7);g.fill();
    g.fillStyle='#8fd0f0';g.beginPath();g.ellipse(6*s,-12*s,36*s,22*s,0,0,7);g.fill();g.restore();
    dongNuoc(mieng,dich,36*s);hoi(dich[0],dich[1]-30*s,s*1.2);}
   else if(h==='ky_lung'){const m=ganNhat(n),lung=m?[diem(m,0)[0]+(hong[0]>diem(m,0)[0]?26:-26)*s,(diem(m,2)[1]+diem(m,0)[1])/2-14*s]:tay;
    // khăn kỳ chà vòng trên lưng quay ra + bọt xà phòng đúng lưng
    const kx=lung[0]+Math.cos(t*8)*30*s,ky=lung[1]+Math.sin(t*8)*22*s;
    g.save();g.translate(kx,ky);g.rotate(Math.sin(t*8)*.5);g.fillStyle='#ffe9a8';
    g.beginPath();g.roundRect(-54*s,-34*s,108*s,68*s,20*s);g.fill();
    g.fillStyle='#f2b84b';g.fillRect(-54*s,-8*s,108*s,14*s);
    g.strokeStyle='#c98a2e';g.lineWidth=6*s;g.beginPath();g.roundRect(-54*s,-34*s,108*s,68*s,20*s);g.stroke();g.restore();
    bot(lung[0],lung[1],s*1.25);
    g.save();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=6*s;g.beginPath();
    g.arc(lung[0],lung[1],52*s,t*8,t*8+4.2);g.stroke();g.restore();}
   else if(h==='tam_chau'){ // ngồi TRONG chậu: chậu rộng ôm ngang hông, khăn tắm che thân (không còn áo), thấy đầu+vai+thân trên
    const cx=hong[0],top=hong[1]-26*s,rw=196*s,rh=168*s,cy=top+rh*.62,nguc=diem(n,1);
    g.save(); // khăn tắm quấn thân trên, che áo thường
    g.fillStyle='#f4fbff';g.beginPath();g.roundRect(cx-92*s,nguc[1]-34*s,184*s,top-nguc[1]+58*s,30*s);g.fill();
    g.fillStyle='rgba(150,205,240,.85)';g.fillRect(cx-92*s,nguc[1]-34*s,184*s,18*s);
    g.strokeStyle='#b8d4e2';g.lineWidth=5*s;g.beginPath();g.roundRect(cx-92*s,nguc[1]-34*s,184*s,top-nguc[1]+58*s,30*s);g.stroke();g.restore();
    g.save();
    g.fillStyle='#9c3a2c';g.beginPath();g.moveTo(cx-rw,top);g.quadraticCurveTo(cx-rw*.92,cy+rh*.9,cx,cy+rh*.95);
    g.quadraticCurveTo(cx+rw*.92,cy+rh*.9,cx+rw,top);g.closePath();g.fill();
    g.fillStyle='#c0503c';g.beginPath();g.moveTo(cx-rw,top);g.quadraticCurveTo(cx-rw*.8,cy+rh*.55,cx-rw*.25,cy+rh*.8);
    g.lineTo(cx-rw*.25,top);g.closePath();g.fill();
    g.fillStyle='#8fd8c8';g.beginPath();g.ellipse(cx,top,rw,rh*.34,0,0,7);g.fill();
    g.fillStyle='#aee8d8';g.beginPath();g.ellipse(cx-rw*.25,top-rh*.06,rw*.55,rh*.2,0,0,7);g.fill();
    g.strokeStyle='#6e2a20';g.lineWidth=8*s;g.beginPath();g.ellipse(cx,top,rw,rh*.34,0,0,7);g.stroke();
    g.fillStyle='#4a8a3a';for(const dx of[-.55,-.15,.3,.62]){g.beginPath();g.ellipse(cx+dx*rw,top+((dx*37)%13)*s,26*s,9*s,dx,0,7);g.fill();}
    g.restore();bot(cx,top-8*s,s*1.7);hoi(cx,top-70*s,s*1.4);}
   else if(h==='rot_nuoc'){const m=ganNhat(n),dich=m?[diem(m,8)[0],diem(m,8)[1]+16*s]:[tay[0]+70*s,tay[1]+110*s];dongNuoc(tay,dich,7*s);hoi(dich[0],dich[1]-14*s,s*.7);}
   else if(h==='tuoi_nuoc'){dongNuoc(tay,[tay[0]+190*s,tay[1]+230*s],9*s);}
   else if(h==='hoi_nong'){hoi((tay[0]+tayT[0])/2,Math.min(tay[1],tayT[1])-26*s,s);}
   else if(h==='bot_xa_phong'){bot((tay[0]+tayT[0])/2,(tay[1]+tayT[1])/2+14*s,s*1.2);}
   else if(h==='lua_bep'){const x=(tay[0]+tayT[0])/2,y=chan[1]-6*s;
    g.save();for(let i=0;i<9;i++){const u=((t*2.2+i/9)%1),xx=x+(R()-.5)*90*s,yy=y-u*86*s,r=(12+u*22)*s;
     const G=g.createRadialGradient(xx,yy,2,xx,yy,r);G.addColorStop(0,`rgba(255,${170+((1-u)*70)|0},60,${.75*(1-u)})`);G.addColorStop(1,'rgba(255,90,20,0)');
     g.fillStyle=G;g.beginPath();g.arc(xx,yy,r,0,7);g.fill();}
    for(let i=0;i<12;i++){const u=((t*1.4+i/12)%1);g.fillStyle=`rgba(255,210,110,${.9*(1-u)})`;g.beginPath();g.arc(x+Math.sin(i*7+u*6)*46*s,y-u*150*s,3.2*s,0,7);g.fill();}
    g.restore();hoi(x,y-90*s,s);}
   else if(h==='bui_quet'){const x=(tay[0]+tayT[0])/2,y=chan[1];
    g.save();for(let i=0;i<10;i++){const u=((t*1.8+i/10)%1),xx=x+Math.sin(t*4.4)*70*s+(R()-.5)*70*s,yy=y-u*44*s,r=(14+u*30)*s;
     const G=g.createRadialGradient(xx,yy,2,xx,yy,r);G.addColorStop(0,`rgba(216,190,150,${.4*(1-u)})`);G.addColorStop(1,'rgba(216,190,150,0)');
     g.fillStyle=G;g.beginPath();g.arc(xx,yy,r,0,7);g.fill();}g.restore();}
   else if(h==='xe_dap'){ // xe đạp dưới người, bánh quay theo thời gian
    const cx=hong[0],cy=chan[1]+34*s,r=62*s,dx=118*s;
    g.save();g.lineWidth=7*s;g.strokeStyle='#2a2830';
    for(const bx of[cx-dx,cx+dx]){g.beginPath();g.arc(bx,cy,r,0,7);g.stroke();
     g.lineWidth=3*s;g.strokeStyle='#b8bcc8';for(let i=0;i<6;i++){const a=t*7+i*1.047;g.beginPath();g.moveTo(bx,cy);g.lineTo(bx+Math.cos(a)*r,cy+Math.sin(a)*r);g.stroke();}
     g.lineWidth=7*s;g.strokeStyle='#2a2830';}
    g.strokeStyle='#2f8f8a';g.lineWidth=8*s;g.lineCap='round';g.beginPath();
    g.moveTo(cx-dx,cy);g.lineTo(cx-16*s,cy-58*s);g.lineTo(cx+dx-14*s,cy-96*s);g.lineTo(cx+dx,cy);
    g.moveTo(cx-16*s,cy-58*s);g.lineTo(cx+34*s,cy-6*s);g.lineTo(cx+dx,cy);
    g.moveTo(cx-16*s,cy-58*s);g.lineTo(cx-34*s,cy-104*s);g.stroke();
    g.fillStyle='#2a2632';g.beginPath();g.ellipse(cx-40*s,cy-110*s,30*s,9*s,0,0,7);g.fill();
    g.strokeStyle='#8a8e9c';g.lineWidth=6*s;g.beginPath();g.moveTo(cx+dx-14*s,cy-96*s);g.lineTo(cx+dx-6*s,cy-122*s);
    g.moveTo(cx+dx-34*s,cy-122*s);g.lineTo(cx+dx+22*s,cy-122*s);g.stroke();g.restore();}
   else if(h==='dieu_bay'){const kx=tay[0]+330*s+Math.sin(t*1.3)*36*s,ky=tay[1]-430*s+Math.cos(t*1.7)*22*s;
    g.save();g.strokeStyle='rgba(60,50,70,.75)';g.lineWidth=2.6;g.beginPath();g.moveTo(tay[0],tay[1]);
    g.quadraticCurveTo((tay[0]+kx)/2+40*s,(tay[1]+ky)/2,kx,ky+40*s);g.stroke();
    g.translate(kx,ky);g.rotate(Math.sin(t*1.3)*.16);
    g.fillStyle='#e2483a';g.beginPath();g.moveTo(0,-72*s);g.lineTo(52*s,0);g.lineTo(0,26*s);g.lineTo(-52*s,0);g.closePath();g.fill();
    g.fillStyle='#3f8fd0';g.beginPath();g.moveTo(0,26*s);g.lineTo(52*s,0);g.lineTo(0,86*s);g.lineTo(-52*s,0);g.closePath();g.fill();
    g.strokeStyle='#8a5a30';g.lineWidth=4*s;g.beginPath();g.moveTo(0,-72*s);g.lineTo(0,86*s);g.moveTo(-52*s,0);g.lineTo(52*s,0);g.stroke();
    for(let i=0;i<5;i++){g.fillStyle=['#e2483a','#ffd35a','#3f8fd0'][i%3];g.beginPath();
     g.ellipse((i%2?1:-1)*16*s,(104+i*30)*s,15*s,10*s,i%2?.5:-.5,0,7);g.fill();}
    g.restore();}
   else if(h==='nuoc_sanh'){giot(tay[0]+40*s,chan[1]-30*s,5*s,.8);giot(tayT[0]-40*s,chan[1]-18*s,4*s,.7);}
   else if(h==='mun_cui'){const x=(tay[0]+tayT[0])/2,y=chan[1];
    g.save();g.fillStyle='#8a5a30';g.beginPath();g.ellipse(x,y-8*s,52*s,20*s,0,0,7);g.fill();
    g.fillStyle='#e8c898';g.beginPath();g.ellipse(x,y-22*s,46*s,15*s,0,0,7);g.fill();
    for(let i=0;i<8;i++){const u=((t*3.4+i/8)%1);g.fillStyle=`rgba(232,200,152,${.95*(1-u)})`;
     g.save();g.translate(x+Math.sin(i*9)*70*s*u,y-26*s-Math.sin(u*Math.PI)*66*s);g.rotate(i+u*5);g.fillRect(-9*s,-4*s,18*s,8*s);g.restore();}
    g.restore();}
   else if(h==='chan_phu'){ // nằm ngủ: gối thấp dưới đầu + chăn NGANG phủ thân, không khối nệm/chăn dọc che người
    const nguc=diem(n,1),cx=hong[0],top=hong[1]-34*s,bw=190*s,bh=156*s;
    g.save(); // gối nền đã có, không vẽ elip đè mặt
    // chăn: dải ngang bo góc từ ngực xuống, mép trên cong, nếp gấp ngang — thân dưới chăn, đầu/vai lộ rõ
    const grd=g.createLinearGradient(0,top,0,top+bh);grd.addColorStop(0,'#d87a8c');grd.addColorStop(1,'#b04a62');
    g.fillStyle=grd;g.beginPath();
    g.moveTo(cx-bw,top+26*s);g.quadraticCurveTo(cx,top-16*s,cx+bw,top+26*s);
    g.lineTo(cx+bw-14*s,top+bh);g.quadraticCurveTo(cx,top+bh+22*s,cx-bw+14*s,top+bh);g.closePath();g.fill();
    g.strokeStyle='#8a3a4a';g.lineWidth=6*s;g.stroke();
    g.strokeStyle='rgba(246,200,210,.85)';g.lineWidth=11*s;g.lineCap='round';
    for(const f of[.30,.58,.84]){g.beginPath();g.moveTo(cx-bw+26*s,top+bh*f);
     g.quadraticCurveTo(cx,top+bh*f-14*s,cx+bw-26*s,top+bh*f);g.stroke();}
    g.fillStyle='#f6e8ec';g.beginPath(); // mép gấp chăn sáng ngay dưới ngực
    g.moveTo(cx-bw+8*s,top+24*s);g.quadraticCurveTo(cx,top-12*s,cx+bw-8*s,top+24*s);
    g.lineTo(cx+bw-16*s,top+52*s);g.quadraticCurveTo(cx,top+20*s,cx-bw+16*s,top+52*s);g.closePath();g.fill();
    g.restore();}
   else if(h==='khan_quan'){const x=hong[0],y=dau[1]+66*s,w=128*s,hh=104*s;
    g.save();g.fillStyle='rgba(240,248,252,.94)';g.beginPath();g.roundRect(x-w/2,y,w,hh,22*s);g.fill();
    g.strokeStyle='#b8d4e2';g.lineWidth=5*s;g.beginPath();g.roundRect(x-w/2,y,w,hh,22*s);g.stroke();
    g.fillStyle='rgba(150,205,240,.8)';g.fillRect(x-w/2,y+hh-20*s,w,12*s);g.restore();hoi(x,y-16*s,s*.8);}
   else if(h==='cap_lung'){ // cặp đeo sau lưng, không cầm tay
    const x=hong[0]+((n.d.yaw&&Math.sin(n.d.yaw)>0)?-1:1)*0,y=dau[1]+78*s,w=112*s,hh=132*s;
    g.save();g.fillStyle='#2f6fb8';g.beginPath();g.roundRect(x-w/2,y,w,hh,24*s);g.fill();
    g.fillStyle='#e2483a';g.beginPath();g.roundRect(x-w*.34,y+hh*.34,w*.68,hh*.42,16*s);g.fill();
    g.fillStyle='#ffd35a';g.fillRect(x-w/2,y+8*s,w,13*s);
    g.strokeStyle='#1f4a7a';g.lineWidth=9*s;g.beginPath();
    g.moveTo(x-w*.34,y+6*s);g.quadraticCurveTo(x-w*.62,y+hh*.5,x-w*.34,y+hh-8*s);
    g.moveTo(x+w*.34,y+6*s);g.quadraticCurveTo(x+w*.62,y+hh*.5,x+w*.34,y+hh-8*s);g.stroke();g.restore();}
   else if(h==='dat_ban'){const x=(tay[0]+tayT[0])/2+60*s,y=chan[1];
    g.save();for(let i=0;i<12;i++){const u=((t*2.6+i/12)%1);g.fillStyle=`rgba(122,84,50,${.95*(1-u)})`;
     g.beginPath();g.ellipse(x+Math.sin(i*7)*90*s*u,y-20*s-Math.sin(u*Math.PI)*90*s,(7+9*u)*s,(5+6*u)*s,i,0,7);g.fill();}
    g.restore();dongNuoc([x+40*s,y-30*s],[x+210*s,y+10*s],10*s);}
   else if(h==='bot_voi'||h==='thuc_an_ca'){const v=h==='bot_voi';
    g.save();for(let i=0;i<26;i++){const u=((t*1.9+i/26)%1),xx=tay[0]+(120+190*u)*s,yy=tay[1]+(-40*u+230*u*u)*s;
     g.fillStyle=v?`rgba(255,255,250,${.9*(1-u*.6)})`:`rgba(196,140,70,${.95*(1-u*.5)})`;
     g.beginPath();g.arc(xx+Math.sin(i*9)*22*s,yy,(v?4+7*u:5)*s,0,7);g.fill();}
    if(!v)for(let i=0;i<7;i++){const u=((t*1.3+i/7)%1);g.strokeStyle=`rgba(220,248,255,${.75*(1-u)})`;g.lineWidth=3.4*s;
     g.beginPath();g.ellipse(tay[0]+300*s+Math.sin(i*5)*60*s,chan[1]+26*s,(14+64*u)*s,(5+20*u)*s,0,0,7);g.stroke();}
    g.restore();}
   else if(h==='thang_tre'){ // thang tre thật sau lưng, chân đạp bậc, người đu/leo trên thang
    const du=cu.includes('đu thang'),cx=hong[0]+34*s,dat=chan[1]+(du?210:120)*s,cao=680*s,rw=86*s,nghieng=54*s;
    g.save();g.lineCap='round';
    for(const sd of[-1,1]){g.strokeStyle='#5a7a3a';g.lineWidth=17*s;g.beginPath();g.moveTo(cx+sd*rw,dat);g.lineTo(cx+sd*rw-nghieng,dat-cao);g.stroke();
     g.strokeStyle='#7fa04c';g.lineWidth=11*s;g.beginPath();g.moveTo(cx+sd*rw,dat);g.lineTo(cx+sd*rw-nghieng,dat-cao);g.stroke();
     g.strokeStyle='#47632e';g.lineWidth=5*s;for(let i=1;i<7;i++){const y=dat-cao*i/7,x=cx+sd*rw-nghieng*i/7;g.beginPath();g.moveTo(x-8*s,y);g.lineTo(x+8*s,y);g.stroke();}}
    g.strokeStyle='#94b45a';g.lineWidth=13*s;
    for(let i=1;i<=7;i++){const y=dat-cao*i/7.6,x=cx-nghieng*i/7.6;g.beginPath();g.moveTo(x-rw,y);g.lineTo(x+rw,y);g.stroke();
     g.strokeStyle='rgba(70,100,45,.85)';g.lineWidth=4*s;g.beginPath();g.moveTo(x-rw,y+7*s);g.lineTo(x+rw,y+7*s);g.stroke();g.strokeStyle='#94b45a';g.lineWidth=13*s;}
    if(du){g.strokeStyle='rgba(90,110,170,.9)';g.font=`900 ${40*s}px T`; // run lẩy bẩy trên thang
     g.fillText('~',hong[0]-150*s,hong[1]-120*s+Math.sin(t*31)*5*s);g.fillText('~',hong[0]+130*s,hong[1]-60*s+Math.cos(t*29)*5*s);}
    g.restore();}
   else if(h==='cong_sat'){ // cổng song sắt thật bên tay gõ, rung + vòng tiếng lạch cạch đúng đầu que
    const u=uHien(n.p),rung=Math.sin(t*34)*3*s*Math.exp(-Math.min(u,3)*.4),gx=tay[0]+215*s+rung,dat=chan[1]+16*s,cao=560*s,rw=190*s;
    g.save();g.lineCap='round';
    for(const sd of[-1,1]){g.fillStyle='#6a4630';g.fillRect(gx+sd*rw-17*s,dat-cao-34*s,34*s,cao+34*s);
     g.fillStyle='#8a5a34';g.beginPath();g.ellipse(gx+sd*rw,dat-cao-42*s,24*s,17*s,0,0,7);g.fill();}
    g.strokeStyle='#3a4048';g.lineWidth=13*s;
    for(const f of[.04,.5,.94]){g.beginPath();g.moveTo(gx-rw,dat-cao*f);g.lineTo(gx+rw,dat-cao*f);g.stroke();}
    g.lineWidth=9*s;for(let i=0;i<=8;i++){const x=gx-rw+2*rw*i/8;g.beginPath();g.moveTo(x,dat-cao*.03);g.lineTo(x,dat-cao*.97);g.stroke();
     g.fillStyle='#3a4048';g.beginPath();g.moveTo(x-8*s,dat-cao*.97);g.lineTo(x+8*s,dat-cao*.97);g.lineTo(x,dat-cao*1.04);g.fill();}
    g.fillStyle='#8a94a4';g.fillRect(gx-8*s,dat-cao*.56,74*s,20*s);
    g.strokeStyle='rgba(255,210,90,.95)';g.lineWidth=6*s; // tia gõ ở song cổng gần tay nhất
    const kx=gx-rw+22*s,ky=tay[1]+Math.sin(t*9)*10*s;
    for(let i=0;i<6;i++){const a=i*1.047+.4,r1=16*s,r2=(34+12*Math.sin(t*9+i))*s;
     g.beginPath();g.moveTo(kx+Math.cos(a)*r1,ky+Math.sin(a)*r1);g.lineTo(kx+Math.cos(a)*r2,ky+Math.sin(a)*r2);g.stroke();}
    g.restore();}
   else if(h==='mu_ao_len'){ // mũ áo len kéo che nửa mặt: chỉ đúng câu này, không đội nón lá
    const x=hong[0],y=dau[1]+58*s,r=104*s;
    g.save();g.lineCap='round';
    g.strokeStyle='#2f7a8a';g.lineWidth=44*s;g.beginPath();g.arc(x,y,r,Math.PI*.95,Math.PI*2.05);g.stroke();
    g.strokeStyle='#3f9aaa';g.lineWidth=16*s;g.beginPath();g.arc(x,y,r+8*s,Math.PI*1.05,Math.PI*1.95);g.stroke();
    g.fillStyle='#2f7a8a';for(const sd of[-1,1]){g.beginPath();g.ellipse(x+sd*(r+4*s),y+52*s,27*s,74*s,sd*.12,0,7);g.fill();}
    g.strokeStyle='rgba(20,70,84,.8)';g.lineWidth=5*s;
    for(let i=0;i<7;i++){const a=Math.PI*(1.08+i*.14);g.beginPath();
     g.moveTo(x+Math.cos(a)*(r-18*s),y+Math.sin(a)*(r-18*s));g.lineTo(x+Math.cos(a)*(r+18*s),y+Math.sin(a)*(r+18*s));g.stroke();}
    g.restore();}
   else if(h==='bit_mat'){ // băng bịt mắt chỉ khi kịch bản ghi bịt/che mắt
    const x=hong[0],y=dau[1]+74*s;
    g.save();g.fillStyle='#2a2c3a';g.beginPath();g.roundRect(x-102*s,y-24*s,204*s,48*s,20*s);g.fill();
    g.strokeStyle='#171a26';g.lineWidth=6*s;g.beginPath();g.roundRect(x-102*s,y-24*s,204*s,48*s,20*s);g.stroke();
    g.strokeStyle='#2a2c3a';g.lineWidth=11*s;g.lineCap='round';
    g.beginPath();g.moveTo(x+96*s,y);g.quadraticCurveTo(x+150*s,y+16*s,x+142*s,y+64*s);g.stroke();g.restore();}
   else if(h==='khieu'){ // vạch khều ở đầu que tre, chạm đuôi chó
    const x=tay[0]+150*s,y=tay[1]+64*s+Math.sin(t*5.2)*16*s;
    g.save();g.strokeStyle='rgba(255,220,120,.95)';g.lineWidth=6*s;g.lineCap='round';
    for(let i=0;i<5;i++){const a=-.9+i*.45;g.beginPath();
     g.moveTo(x+Math.cos(a)*14*s,y+Math.sin(a)*14*s);g.lineTo(x+Math.cos(a)*38*s,y+Math.sin(a)*38*s);g.stroke();}
    g.restore();}
   else if(h==='boc_khong_khi'){ // nắm tay không khí giơ dọa: vòng chuyển động quanh nắm tay, không có sỏi thật
    const u=uHien(n.p);if(u>1.1){g.save();g.strokeStyle='rgba(120,190,255,.85)';g.lineWidth=6*s;g.lineCap='round';
     for(let i=0;i<3;i++){g.beginPath();g.arc(tay[0],tay[1],(38+i*20)*s,t*7+i*2.1,t*7+i*2.1+2.2);g.stroke();}g.restore();}}
   else if(h==='chay_tron'){ // bụi chân + vạch tốc độ sau lưng khi cắm cổ chạy
    const x=hong[0],y=chan[1]+8*s;
    g.save();for(let i=0;i<9;i++){const u=((t*2.6+i/9)%1),xx=x-(40+150*u)*s,yy=y-u*36*s,r=(13+30*u)*s;
     const G=g.createRadialGradient(xx,yy,2,xx,yy,r);G.addColorStop(0,`rgba(216,190,150,${.45*(1-u)})`);G.addColorStop(1,'rgba(216,190,150,0)');
     g.fillStyle=G;g.beginPath();g.arc(xx,yy,r,0,7);g.fill();}
    g.strokeStyle='rgba(90,110,170,.75)';g.lineWidth=6*s;g.lineCap='round';
    for(let i=0;i<4;i++){const yy=hong[1]-(90-i*62)*s,xx=x-(150+((t*420+i*70)%90))*s;
     g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+74*s,yy);g.stroke();}
    g.restore();}
   else if(h==='vong'){const cx=hong[0],cy=hong[1]+44*s,sw=Math.sin(t*1.7)*14*s;
    g.save();g.strokeStyle='#7a4a2c';g.lineWidth=9*s;g.lineCap='round';
    g.beginPath();g.moveTo(cx-215*s+sw,cy-118*s);g.quadraticCurveTo(cx+sw,cy+66*s,cx+215*s+sw,cy-118*s);g.stroke();
    g.fillStyle='rgba(240,220,180,.92)';g.beginPath();
    g.moveTo(cx-215*s+sw,cy-118*s);g.quadraticCurveTo(cx+sw,cy+66*s,cx+215*s+sw,cy-118*s);
    g.quadraticCurveTo(cx+sw,cy+6*s,cx-215*s+sw,cy-118*s);g.fill();
    g.strokeStyle='rgba(150,105,60,.8)';g.lineWidth=4*s;
    for(const f of[-.6,-.3,0,.3,.6]){g.beginPath();g.moveTo(cx+f*330*s+sw,cy-96*s+Math.abs(f)*40*s);
     g.quadraticCurveTo(cx+f*300*s+sw,cy+30*s,cx+f*330*s+sw,cy-96*s+Math.abs(f)*40*s);g.stroke();}
    g.strokeStyle='#7a4a2c';g.lineWidth=7*s;
    g.beginPath();g.moveTo(cx-215*s+sw,cy-118*s);g.lineTo(cx-300*s,cy-190*s);
    g.moveTo(cx+215*s+sw,cy-118*s);g.lineTo(cx+300*s,cy-190*s);g.stroke();
    g.fillStyle='rgba(90,110,170,.9)';g.font=`900 ${44*s}px T`;
    g.fillText('Z',cx+150*s,cy-190*s+Math.sin(t*2)*8*s);
    g.font=`900 ${32*s}px T`;g.fillText('z',cx+192*s,cy-232*s+Math.cos(t*2)*8*s);
    g.restore();}
  }
 }
}

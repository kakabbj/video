// MÁY TỰ VẼ THÊM: đọc khối "VẼ ĐỒ" và "VẼ CẢNH" trong kịch bản, dựng thành hình khối. Không chạy mã lạ, chỉ nhận vài lệnh vẽ.
const SO_=/[-+]?\d+(?:[.,]\d+)?/g,MAU_=/#[0-9a-f]{6}\b/gi,kep2=(v,a,b)=>Math.max(a,Math.min(b,v));
const HUONG_VE=`CÁCH VẼ (phần mềm đọc từng dòng, đơn vị là cm, nhân vật cao 190 cm):
Trục: x sang phải người xem, y lên trên, z ra xa người xem. Mỗi dòng một khối:
hộp x y z rộng cao sâu #màu            (x y z là TÂM khối)
cầu x y z rx ry rz #màu                (quả cầu hoặc hình bầu dục, r là bán kính)
trụ x y z bán_kính cao #màu            (trụ đứng, x y z là tâm ĐÁY)
nón x y z bán_kính cao #màu            (chóp đứng, x y z là tâm ĐÁY)
ống x1 y1 z1 x2 y2 z2 bán_kính #màu    (thanh nối hai điểm, dùng cho chân, quai, dây, cành)
chữ x y z rộng cao "NỘI DUNG" #màu_chữ #màu_nền   (bảng chữ quay về người xem, x y z là tâm)

VẼ ĐỒ: tên đồ | cách cầm
  cách cầm là một trong: một tay, hai tay, dài (dựng đứng như gậy), xách (treo dưới tay), đặt đất
  Gốc 0 0 0 là chỗ tay nắm. Đồ đặt đất thì gốc là giữa mặt đáy.
  Cỡ thật nhưng hơi to cho dễ nhìn: đồ một tay cao 15 đến 30, hai tay rộng 30 đến 50, đồ xách nằm từ y -45 đến 0, đồ dài từ y -60 đến 60.
VẼ CẢNH: tên cảnh | trong nhà hoặc ngoài trời | sáng, chiều hoặc đêm | tường #màu | sàn #màu gạch, gỗ, trơn, cỏ hoặc đất
  Trong nhà: phòng rộng x -270 đến 270, cao 300, tường sau ở z 500. Ngoài trời: x -400 đến 400, z đến 1200.
  Nhân vật đứng ở x -80 đến 80, z 220 đến 330: ĐỂ TRỐNG chỗ đó từ sàn lên. Đồ to đặt sát tường (z 400 đến 490) hoặc hai bên (x dưới -140 hoặc trên 140).
  Khung hình dọc, chỉ thấy rõ x -170 đến 170: món quan trọng nhất đặt trong khoảng này, cao hơn mặt đất 100 trở lên để không bị người che.
  Ngoài các khối trên còn dùng được:
  cửa sổ x y rộng cao                  (trên tường sau, x y là tâm)
  đồ "tên" x z xoay_độ                 (đặt một món có sẵn: cái bàn, cái ghế, chậu cây, cái giường, tủ lạnh, máy giặt, xe đạp, xe máy, đống thùng)
  cây x z cao                          (cây xanh)
  nhà x z rộng cao #màu_tường #màu_mái (nhà nhỏ có mái, chỉ ngoài trời)
Mỗi đồ dùng 6 đến 25 khối, mỗi cảnh 15 đến 45 dòng. Màu tươi, sạch, mỗi món 2 đến 4 màu đậm nhạt khác nhau. Khối phải chạm nhau, không lơ lửng.`;
const MAU_VE=`VẼ ĐỒ: cái quạt giấy | một tay
ống 0 -8 0 0 6 0 1.6 #7a4a2c
cầu 0 20 0 17 15 1.2 #e2483a
cầu 0 20 -1 13 11 1 #ffd35a
cầu 0 20 -2 5 4 1 #fff6e0

VẼ CẢNH: tiệm bánh | trong nhà | sáng | tường #ffe9d0 | sàn #d8b48a gỗ
chữ 0 235 494 260 46 "TIỆM BÁNH" #ffffff #c8483a
hộp -60 50 440 200 100 60 #a8683a
hộp -60 103 440 210 6 66 #f4e4c8
cầu -120 112 430 12 7 10 #d89a4a
cầu -90 112 430 12 7 10 #e0a850
trụ -40 106 435 14 12 #ffe6ee
hộp 110 170 485 120 4 26 #a8683a
trụ 80 172 480 8 20 #e2a04a
trụ 110 172 480 8 24 #c8803c
cửa sổ -190 170 100 110
đồ "chậu cây" 200 440 0
đồ "cái ghế" 170 330 -30`;
function khoiVe(L,cmd,l,A,o={}){l=l.replace(/#([0-9a-f])([0-9a-f])([0-9a-f])(?![0-9a-f])/gi,'#$1$1$2$2$3$3');const t=l.replace(/"[^"]*"/g,' '),c=(t.match(MAU_)||[]).map(x=>x.toLowerCase()),n=(t.replace(MAU_,' ').match(SO_)||[]).map(x=>parseFloat(x.replace(',','.'))),m=v=>v/100,mau_=c[0]||'#c9b8a0',du=k=>n.length>=k&&n.every(Number.isFinite);if(n.some(v=>Math.abs(v)>3000))return 0;
 if(o.canh&&/^(hộp|cầu|trụ|nón|chữ|đồ)$/.test(cmd)){const D=cmd==='đồ',x=n[0],y=D?0:n[1],z=D?n[1]:n[2],w=D?40:cmd==='hộp'||cmd==='chữ'?Math.abs(n[3])/2:Math.abs(n[3]),y0=D?0:cmd==='trụ'||cmd==='nón'?y:y-(cmd==='hộp'?Math.abs(n[4])/2:Math.abs(n[4]??n[3])),y1=D?90:cmd==='trụ'||cmd==='nón'?y+n[4]:2*y-y0;if(z<345&&y1>18&&y0<215&&x-w<(z<200?130:85)&&x+w>-(z<200?130:85))return 'bo';} // khối bị loại vì chừa chỗ nhân vật: không tính là đã vẽ
 const b=(x0,y0,z0,x1,y1,z1)=>{if(o.canh&&y0<1.5&&y1>.15&&Math.max(x1-x0,z1-z0)>.15&&L.b.length<40)L.b.push([[x0,y0,z0],[x1,y1,z1]]);};
 if(cmd==='hộp'&&du(6)){const[x,y,z,w,h,d]=n.map(m),[a,e,f]=[w,h,d].map(v=>Math.max(.004,Math.abs(v))/2);L.hop(x-a,y-e,z-f,x+a,y+e,z+f,mau_,/gỗ/.test(l)?3:/gạch/.test(l)?.5:/vải/.test(l)?4:0);b(x-a,y-e,z-f,x+a,y+e,z+f);return 1;}
 if(cmd==='cầu'&&du(4)){const[x,y,z,r1,r2=r1,r3=r1]=n.map(m);L.mem(x,y,z,...[r1,r2,r3].map(v=>Math.max(.004,Math.abs(v))),mau_,/sáng/.test(l)?6:0,1);b(x-r1,y-r2,z-r3,x+r1,y+r2,z+r3);return 1;}
 if((cmd==='trụ'||cmd==='nón')&&du(5)){const[x,y,z,r,h]=n.map(m),R=Math.max(.004,Math.abs(r));L.tien(x,y,z,cmd==='nón'?[[0,0],[R,.0001],[.002,h]]:[[0,0],[R,.0001],[R,h],[0,h+.0001]],mau_,/sáng/.test(l)?6:0,{n:24});b(x-R,y,z-R,x+R,y+h,z+R);return 1;}
 if(cmd==='ống'&&du(7)){const[x,y,z,a,e,f,r,r2=r]=n.map(m);L.ong([x,y,z],[a,e,f],Math.max(.003,Math.abs(r)),Math.max(.002,Math.abs(r2)),mau_,/gỗ/.test(l)?3:0,12);return 1;}
 if(cmd==='chữ'&&du(5)){const[x,y,z,w,h]=n.map(m),s=(l.match(/"([^"]*)"/)||[,''])[1].slice(0,28),ti=Math.abs(w/h)||1,u=A(g=>{g.fillStyle=c[1]||'#fffdf4';g.fillRect(0,0,256,256);g.save();g.translate(128,128);g.scale(1/Math.max(1,ti),1/Math.max(1,1/ti));let q=170;g.font=`900 ${q}px T,"Noto Sans CJK TC"`;const W_=g.measureText(s).width,mx=236*Math.max(1,ti);if(W_>mx)q*=mx/W_;q=Math.min(q,190*Math.max(1,1/ti));g.font=`900 ${q}px T,"Noto Sans CJK TC"`;g.fillStyle=c[0]||'#2a1c38';g.fillText(s,0,6);g.restore();});const a=Math.abs(w)/2,e=Math.abs(h)/2;L.hop(x-a,y-e,z,x+a,y+e,z+.012,c[1]||'#fffdf4');mpA(L,x-a,y-e,z-.004,x+a,y+e,u);return 1;}
 if(o.canh){if(cmd==='cửa sổ'&&du(4)){const[x,y,w,h]=n.map(m);cuaSo(L,x,y-Math.abs(h)/2,o.sau??4.995,Math.abs(w),Math.abs(h),{sang:o.dem?0:0,k:'#8a5a3a'});return 1;}
  if(cmd==='đồ'){const id=timDo((l.match(/"([^"]*)"/)||l.match(/^đồ\s+([^\d-]+)/i)||[,''])[1]);if(id&&du(2)){const[x,z]=n.map(m),q=(n[2]||0)*Math.PI/180,cs=Math.cos(q),sn=Math.sin(q),P=new Luoi();VAT[id].ve(P,A);const D=VAT[id],up=D.cam==='dat'||D.cam==='keo'?0:.62,k=D.cam==='dat'?1:1;for(let i=0;i<P.v.length;i+=12){const[a,e,f]=P.v.slice(i,i+3),[p,r,s]=P.v.slice(i+3,i+6);P.v[i]=x+(a*cs+f*sn)*k;P.v[i+1]=e*k+up;P.v[i+2]=z+(-a*sn+f*cs)*k;P.v[i+3]=p*cs+s*sn;P.v[i+5]=-p*sn+s*cs;}for(let i=0;i<P.v.length;i++)L.v.push(P.v[i]);b(x-.4,0,z-.3,x+.4,.8,z+.3);return 1;}return id?0:'chưa có';}
  if(cmd==='cây'&&du(2)){const[x,z,h=2.6]=n.map(m);cayTan(L,x,z,{h:kep2(h*.62,.6,4),r:kep2(h*.34,.3,2),n:60});return 1;}
  if(cmd==='nhà'&&du(4)){const[x,z,w,h]=n.map(m);nha3(L,{x,z,w:kep2(Math.abs(w),1,7),d:2.2,h:kep2(Math.abs(h)*.62,1,3),cao:kep2(Math.abs(h)*.38,.4,1.6),tuong:c[0]||'#ecca86',mai:c[1]||'#b9573c',hien:.35,cot:2});cuaGo(L,x,z,.85,1.55,'#8a4f2c');for(const s of[-1,1])if(w>2.4)cuaSo(L,x+s*w*.3,.75,z,.6,.7,{sang:o.dem});return 1;}}
 return 0;}
const LENH_VE=/^(hộp|cầu|trụ|nón|ống|chữ|cửa sổ|đồ|cây|nhà)(?=\s|"|$)/i,maBam=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36);};
// tách các khối VẼ ra khỏi kịch bản, đăng ký vào kho. Trả {con: kịch bản còn lại, ten: [...], loi: [...]}
function docVe(s){for(const k of Object.keys(VAT))if(VAT[k].tu)delete VAT[k];for(const k of Object.keys(KHO))if(KHO[k].tu){delete KHO[k];delete NOI_[k];}const loi=[],ten=[],D=s.split(/\r?\n/);let b=null;const B=[];
 for(let i=0;i<D.length;i++){const l=D[i].trim().replace(/^(?:[-•*]\s+)/,''),m=l.match(/^VẼ\s+(ĐỒ|CẢNH)\s*:\s*(.+)$/i);if(m){b={loai:/cảnh/i.test(m[1])?'canh':'do',dau:m[2].split('|').map(x=>x.trim()),L:[],n:i};B.push(b);D[i]='';continue;}if(!b)continue;if(!l||l.startsWith('#')&&!/^#[0-9a-f]{6}/i.test(l)){D[i]='';continue;}const c=l.normalize('NFC').match(LENH_VE);if(c){if(b.L.length<140)b.L.push([c[1].toLowerCase(),l.normalize('NFC'),i]);D[i]='';}else b=null;}
 for(const b of B){const t=(b.dau[0]||'').normalize('NFC').toLowerCase().replace(/["'<>]/g,'').slice(0,40),y=b.dau.slice(1).join(' | ').toLowerCase();if(/^(nạnh|tóc|vẻ|ra vẻ|từng trải|liên minh|sụp đổ|chiến trường|hơi nước|mù mịt|cầm|ôm|kéo|khoác|chạy|biến)(\s|$)/.test(t)||/sụp đổ|ra vẻ|mù mịt/.test(t))continue; // tên cụm hành động/cảm xúc: không phải đồ/bối cảnh thật, bỏ khối vẽ rác
  if(!t||b.L.length<2){loi.push(`Dòng ${b.n+1}: bản vẽ "${b.dau[0]||''}" trống`);continue;}
  const thu=new Luoi(),gia=()=>[0,0,1,1],opt={canh:b.loai==='canh'};let hong=0,that=0;for(const[c,l,i]of b.L){let k=0;try{k=khoiVe(thu,c,l,gia,opt);}catch(e){k=0;}if(k===1)that++;else hong++;}if(that<Math.min(6,b.L.length)||hong>b.L.length*.5){loi.push(`Dòng ${b.n+1}: bản vẽ "${t}" sai dạng, chưa dùng được`);continue;}
  const ma='tu_'+maBam(t+b.dau.join()+b.L.map(x=>x[1]).join());ten.push({loai:b.loai,ten:t,id:ma});
  if(b.loai==='do'){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<thu.v.length;i+=12){x0=Math.min(x0,thu.v[i]);x1=Math.max(x1,thu.v[i]);y0=Math.min(y0,thu.v[i+1]);y1=Math.max(y1,thu.v[i+1]);}const cam=/đặt|đất|sàn/.test(y)?'dat':/hai/.test(y)?'hai':/dài/.test(y)?'dai':/xách/.test(y)?'xach':'mot',to=Math.max(x1-x0,y1-y0),mx={mot:.42,hai:.62,dai:1.5,xach:.62,dat:2.2}[cam],mn={mot:.14,hai:.22,dai:.6,xach:.28,dat:.3}[cam];
   vat(ma,t,[t.replace(/^(cái|chiếc|con|cây|quả|tờ|bộ|đôi|tấm|bức) /,'')].filter(x=>x.length>2),cam,(L,A)=>{for(const[c,l]of b.L)try{khoiVe(L,c,l,A);}catch(e){}},{tu:1,co:to>mx?mx/to:to<mn?mn/to:1});}
  else{const ngoai=/ngoài/.test(y),buoi=/đêm|tối/.test(y)?'dem':/chiều|hoàng hôn/.test(y)?'chieu':'sang',tg=(y.match(/tường\s*(#[0-9a-f]{6})/)||[,'#eadfc8'])[1],sn=(y.match(/sàn\s*(#[0-9a-f]{6})/)||[,ngoai?'#7a9a5a':'#c9a27a'])[1],kieu=/gạch/.test(y)?.3:/gỗ/.test(y)?2:/cỏ|đất/.test(y)?13:0,co_=/cỏ/.test(y);
   KHO[ma]={tu:1,ten:t[0].toUpperCase()+t.slice(1),kenh:'tu',buoi:ngoai?[buoi]:[buoi==='dem'?'nha':'nhaSang'],ngoaiTroi:ngoai?1:0,troi:1,lang:ngoai&&co_?1:0,nui:ngoai?undefined:0,loc:buoi,dx:(ma.charCodeAt(4)*37)%1500,den:[.5,2.7,1.6],sang:ngoai?(buoi==='dem'?{dem:1.4}:undefined):buoi==='dem'?2.4:1.6,cs:.4,thu:['nam',0,2.75,-.1],cam:ngoai?{y:1.45,z:-1.6,hor:985}:{y:1.4},hat:ngoai?(buoi==='dem'?['dom']:['canh']):['bui'],
    anh(g){this.ve_=g;},dung(L){const S_=this,g=S_.ve_,A=f=>{const i=(S_.o_=(S_.o_||0)+1)-1,x=(i%8)*256,y=((i/8|0)%8)*256;if(g){g.save();g.translate(x,y);g.beginPath();g.rect(0,0,256,256);g.clip();g.textAlign='center';g.textBaseline='middle';f(g);g.restore();}return[(x+2)/2048,(y+2)/2048,(x+254)/2048,(y+254)/2048];};S_.o_=0;
     if(ngoai){datNen(L,sn,9,-1.6,14,kieu||13);if(co_)thamCo(L,-8,8,3.4,12,3600,{hoa:.03});}else phongHop(L,{x:2.7,z:5,h:3,t:tg,s:sn,sm:kieu,tr_:mix(tg,'#ffffff',.5)});
     for(const[c,l]of b.L)try{khoiVe(L,c,l,A,{canh:1,dem:buoi==='dem',sau:ngoai?6:4.995});}catch(e){}if(!ngoai)for(const x of[-1.2,1.2])if(buoi!=='dem')L.hop(x-.5,2.96,1.9,x+.5,3.0,2.15,'#ffffff',6);}};NOI_[ma]=[t];}}
 return{con:D.join('\n'),ten,loi};}
// câu lệnh nhờ AI vẽ những thứ còn thiếu
const lenhVe=(T,truyen='')=>`Bạn là họa sĩ dựng hình 3D bằng các khối đơn giản cho phim hoạt hình. Hãy vẽ những thứ sau:
${T.map(x=>`- ${x.loai==='canh'?'CẢNH':'ĐỒ'}: ${x.ten}${x.bu?` (buổi ${x.bu})`:''}`).join('\n')}
${truyen?`\nDùng trong câu chuyện: ${truyen.slice(0,600)}\n`:''}${T.some(x=>/tắm|vệ sinh/.test(x.ten))?'Cảnh tắm phải có bể/chậu nước, gáo, gương, móc khăn, sàn gạch ướt.\n':''}${T.some(x=>/ngủ|buồng/.test(x.ten))?'Cảnh ngủ phải có giường, chăn gối, màn, tủ quần áo, đèn ngủ.\n':''}${T.some(x=>/bếp/.test(x.ten))?'Cảnh bếp phải có bếp lửa/bếp ga, nồi, chạn bát, bàn ghế.\n':''}
${HUONG_VE}

VÍ DỤ ĐÚNG DẠNG:
${MAU_VE}

Giữ đúng tên như danh sách ở trên. Nghĩ kỹ món đó gồm những bộ phận nào, cái nào nhìn là nhận ra ngay, rồi mới đặt khối. CHỈ trả về các khối VẼ trong MỘT khối mã, không giải thích.`;
// lấy một bản vẽ từ câu trả lời của AI, ép đúng tên đã hỏi. Sai dạng thì trả null
function nhanVe(tl,x){const D=String(tl||'').normalize('NFC').split(/\r?\n/).map(l=>l.trim().replace(/^(?:[-•*>]\s+|\d+[.)]\s+|\*\*)/,'').replace(/\*\*$/,'').trim());let R=[],dau=null,ten=x.ten;const ra=[];
 const chot=()=>{if(dau&&R.length>1)ra.push([dau,R]);dau=null;R=[];};
 for(const l of D){const m=l.match(/^VẼ\s+(ĐỒ|CẢNH)\s*:\s*(.+)$/i);if(m){chot();dau={loai:/cảnh/i.test(m[1])?'canh':'do',c:m[2].split('|').map(s=>s.trim())};}else if(dau&&LENH_VE.test(l))R.push(l.slice(0,160));}chot();
 const q=ra.find(r=>r[0].loai===x.loai&&r[0].c[0].toLowerCase()===ten)||ra.find(r=>r[0].loai===x.loai);if(!q)return null;
 const s=`VẼ ${x.loai==='canh'?'CẢNH':'ĐỒ'}: ${[ten,...q[0].c.slice(1)].join(' | ')}\n`+q[1].slice(0,60).join('\n');const g=[0,0,1,1],L=new Luoi();let tot=0;for(const l of q[1].slice(0,60)){try{if(khoiVe(L,l.match(LENH_VE)[1].toLowerCase(),l,()=>g,{canh:x.loai==='canh'})===1)tot++;}catch(e){}}return tot>=Math.min(6,q[1].length)&&tot>=q[1].length*.5?s:null;}
// bỏ một bản vẽ khỏi kịch bản
function xoaVe(s,loai,ten){let bo_=0;return s.split(/\r?\n/).filter(l=>{const t=l.trim().normalize('NFC'),m=t.match(/^VẼ\s+(ĐỒ|CẢNH)\s*:\s*([^|]+)/i);if(m){bo_=(/cảnh/i.test(m[1])?'canh':'do')===loai&&m[2].trim().toLowerCase()===ten;return!bo_;}if(bo_&&LENH_VE.test(t))return false;if(t)bo_=0;return true;}).join('\n').trimEnd();}

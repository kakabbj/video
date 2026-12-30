// ĐỒ VẬT CẦM TAY VÀ ĐỒ TỰ VẼ.
// Mỗi đồ: {ten, goi[], cam, ve(L,A)}. Đơn vị mét, người cao 1,9. x: phải người xem, y: lên, z dương: ra xa người xem. Gốc (0,0,0) là chỗ tay nắm; đồ đặt đất thì gốc ở giữa đáy.
// cam: 'mot' một tay · 'hai' hai tay · 'dai' vật dài dựng đứng · 'xach' xách bên hông · 'keo' kéo dưới đất · 'dat' đặt dưới đất
class VeVat{constructor(N){const g=this.g=N.g;this.N=N;this.at=cvs(1024,1024);this.o=0;this.P=new Phong(N,{v:new Array(36).fill(0),b:[],s:[]},this.at,[-1.2,3.2,-1]);this.b=g.createBuffer();this.vao=g.createVertexArray();g.bindVertexArray(this.vao);g.bindBuffer(g.ARRAY_BUFFER,this.b);[[0,3,0],[1,3,12],[2,3,24],[3,2,36],[4,1,44]].forEach(q=>{g.enableVertexAttribArray(q[0]);g.vertexAttribPointer(q[0],q[1],g.FLOAT,false,48,q[2]);});g.bindVertexArray(null);this.kho={};}
 // ô chữ trên tấm chữ chung: trả về toạ độ để dán lên mặt phẳng
 o_(ve,w=1,h=1){const i=this.o++%16,x=(i%4)*256,y=(i/4|0)*256,g=this.at.getContext('2d');g.save();g.translate(x,y);g.beginPath();g.rect(0,0,256,256);g.clip();g.clearRect(0,0,256,256);g.fillStyle='#fff';g.fillRect(0,0,256,256);g.textAlign='center';g.textBaseline='middle';ve(g);g.restore();this.moi=1;const e=2;return[(x+e)/1024,(y+e)/1024,(x+256-e)/1024,(y+256-e)/1024];}
 luoi(id){if(this.kho[id])return this.kho[id];const D=VAT[id],L=new Luoi();D.ve(L,f=>this.o_(f));return this.kho[id]=Float32Array.from(L.v);}
 // v: lưới; f: điểm (x,y,z) -> thế giới; che: [vải sâu người, vải sâu phòng]
 ve(cam,v,f,fn,o={}){const g=this.g,w=this.N.c.width,h=this.N.c.height,P=this.P,n=v.length/12,q=new Float32Array(v.length);let b=[1e9,1e9,-1e9,-1e9];q.set(v);for(let i=0;i<n;i++){const k=i*12,p=f([v[k],v[k+1],v[k+2]]),m=fn([v[k+3],v[k+4],v[k+5]]);for(let j=0;j<3;j++){q[k+j]=p[j];q[k+3+j]=m[j];}const s=cam.f/Math.max(.15,p[2]-cam.z),X=w/2+(p[0]-cam.x)*s,Y=cam.hor-(p[1]-cam.y)*s;b=[Math.min(b[0],X),Math.min(b[1],Y),Math.max(b[2],X),Math.max(b[3],Y)];}
  const x0=Math.max(0,Math.floor(b[0]-8)),y0=Math.max(0,Math.floor(b[1]-8)),x1=Math.min(w,Math.ceil(b[2]+8)),y1=Math.min(h,Math.ceil(b[3]+8));if(x1<=x0||y1<=y0)return null;if(this.moi){this.N.anh(P.tA,this.at);this.moi=0;}
  const U=n=>g.getUniformLocation(P.p,n);g.useProgram(P.p);g.bindFramebuffer(g.FRAMEBUFFER,P.fb);g.viewport(0,0,w,h);g.disable(g.SCISSOR_TEST);g.enable(g.DEPTH_TEST);g.clearBufferfv(g.COLOR,0,[0,0,0,0]);g.clearBufferfv(g.COLOR,1,[.5,.5,.5,60]);g.clearBufferfv(g.DEPTH,0,[1]);g.enable(g.SCISSOR_TEST);g.scissor(x0,h-y1,x1-x0,y1-y0);const B=o.B||{};
  g.uniform3f(U('CAM'),cam.x,cam.y,cam.z);g.uniform1f(U('F'),cam.f);g.uniform1f(U('HOR'),cam.hor);g.uniform2f(U('R'),w,h);g.uniform3fv(U('LP'),[0,9,0]);for(const[k,x]of[['LS',0],['NEO',0],['CS',0],['T',0],['NG',.92],['FK',0]])g.uniform1f(U(k),x);g.uniform3fv(U('CW'),[0,9,0]);const M=B.MS||[1,1,1],m=B.MB||[.8,.8,1];for(const[k,x]of[['SD',chuan(B.huong||[-.4,.6,-.65])],['SUN',M.map((a,i)=>Math.max(.04,(a-m[i]*.86)*.9))],['AMB',m.map(a=>a*.97)],['FOG',[1,1,1]],['TROI',[1,1,1]]])g.uniform3fv(U(k),x);g.uniform1i(U('NB'),0);g.uniform1i(U('NS'),0);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,P.tA);g.uniform1i(U('AT'),0);
  g.bindVertexArray(this.vao);g.bindBuffer(g.ARRAY_BUFFER,this.b);g.bufferData(g.ARRAY_BUFFER,q,g.DYNAMIC_DRAW);g.drawArrays(g.TRIANGLES,0,n);g.bindVertexArray(null);g.disable(g.DEPTH_TEST);
  g.useProgram(P.e);g.bindFramebuffer(g.FRAMEBUFFER,null);const V=n=>g.getUniformLocation(P.e,n);g.disable(g.SCISSOR_TEST);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.SCISSOR_TEST);[['C',P.tC],['N',P.tN],['ND',o.nguoi||this.N.tN0],['NP',o.phong||this.N.tN0]].forEach(([k,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(V(k),i);});g.uniform2f(V('R'),w,h);g.uniform1f(V('W'),o.vien||4);g.uniform1f(V('OC'),o.nguoi?1:0);g.drawArrays(g.TRIANGLES,0,3);g.disable(g.SCISSOR_TEST);g.finish();return this.N.c;}}
const VAT={},vat=(id,ten,goi,cam,ve,o={})=>VAT[id]={id,ten,goi:[ten,...goi].map(s=>s.normalize('NFC').toLowerCase()),cam,ve,...o};
const mpA=(L,x0,y0,z,x1,y1,u,c='#ffffff')=>L.mat([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c,5,[[u[0],u[3]],[u[2],u[3]],[u[2],u[1]],[u[0],u[1]]]);
const dongKe=(g,n,c='#8a86a0')=>{g.fillStyle=c;for(let i=0;i<n;i++)g.fillRect(28,84+i*28,200-(i%3)*34,7);};
vat('giay','tờ giấy',['giấy','tờ đơn','đơn','hồ sơ','hợp đồng','giấy tờ','tờ hướng dẫn','bài thi','bài kiểm tra','danh sách','kịch bản','tờ lịch'],'hai',(L,A)=>{L.hop(-.16,-.10,-.004,.16,.34,.004,'#fffdf4');mpA(L,-.158,-.098,-.006,.158,.338,A(g=>{g.fillStyle='#c8362c';g.fillRect(56,30,144,20);dongKe(g,6);}));});
vat('sach','quyển sách',['sách','quyển vở','vở','giáo trình','từ điển','truyện','cuốn sách','sổ','quyển sổ','nhật ký'],'hai',(L,A)=>{const u=A(g=>{g.fillStyle='#2f6fb8';g.fillRect(0,0,256,256);g.fillStyle='#ffd35a';g.fillRect(40,56,176,14);g.fillRect(40,176,176,14);g.fillStyle='#fff';g.font='900 58px T';g.fillText('SÁCH',128,126);});for(const s of[-1,1]){L.mat([[0,-.08,-.03],[s*.21,-.08,.03],[s*.21,.22,.03],[0,.22,-.03]],'#ffffff',5,(m=>[[m,u[3]],[s>0?u[2]:u[0],u[3]],[s>0?u[2]:u[0],u[1]],[m,u[1]]])((u[0]+u[2])/2));L.mat([[0,-.07,-.012],[s*.20,-.07,.012],[s*.20,.23,.012],[0,.23,-.012]],'#fffdf4');}});
vat('tien','tiền',['tờ tiền','xấp tiền','tiền mặt','tiền lương','phong bao','lì xì','ví tiền','học phí'],'mot',(L,A)=>{const u=A(g=>{g.fillStyle='#8fd0a0';g.fillRect(0,0,256,256);g.lineWidth=14;g.strokeStyle='#3a8a5a';g.strokeRect(14,14,228,228);g.fillStyle='#fff';g.beginPath();g.ellipse(128,128,58,74,0,0,7);g.fill();g.fillStyle='#2a6a42';g.font='900 74px T';g.fillText('$',128,134);});[[-.34,-.02],[0,-.03],[.34,-.04]].forEach(([a,z],i)=>{const c=Math.cos(a),s=Math.sin(a),q=(x,y)=>[x*c+y*s,-x*s+y*c+.0,z];L.mat([q(-.085,-.02),q(.085,-.02),q(.085,.32),q(-.085,.32)],'#ffffff',5,[[u[0],u[1]],[u[0],u[3]],[u[2],u[3]],[u[2],u[1]]]);});});
vat('phong_bi','phong bì',['lá thư','bức thư','thư','thiệp','giấy mời','thư báo'],'mot',(L,A)=>{L.hop(-.17,-.05,-.008,.17,.17,.008,'#fbf0d8');mpA(L,-.168,-.048,-.010,.168,.168,A(g=>{g.fillStyle='#fbf0d8';g.fillRect(0,0,256,256);g.lineWidth=9;g.strokeStyle='#b08a5a';g.beginPath();g.moveTo(0,0);g.lineTo(128,140);g.lineTo(256,0);g.stroke();g.fillStyle='#d8362c';g.beginPath();g.arc(128,140,30,0,7);g.fill();}));});
vat('giay_khen','bằng khen',['bằng tốt nghiệp','tấm bằng','giấy khen','bằng','giấy báo','giấy báo nhập học','học bổng'],'hai',(L,A)=>{L.hop(-.27,-.08,-.01,.27,.30,.01,'#8a5a30');mpA(L,-.25,-.06,-.013,.25,.28,A(g=>{g.fillStyle='#fffbe8';g.fillRect(0,0,256,256);g.lineWidth=12;g.strokeStyle='#d8a83a';g.strokeRect(12,12,232,232);g.fillStyle='#c8362c';g.font='900 42px T';g.fillText('CHÚC MỪNG',128,74,216);dongKe(g,0);g.fillStyle='#6a6478';for(let i=0;i<3;i++)g.fillRect(48,112+i*26,160,8);g.fillStyle='#d8362c';g.beginPath();g.arc(190,206,22,0,7);g.fill();}));});
vat('buc_anh','bức ảnh',['tấm ảnh','ảnh','tranh','bức tranh','khung ảnh','tờ rơi','bản đồ'],'hai',(L,A)=>{L.hop(-.19,-.08,-.01,.19,.24,.01,'#7a4a2c');mpA(L,-.165,-.055,-.013,.165,.215,A(g=>{g.fillStyle='#9fd4ee';g.fillRect(0,0,256,256);g.fillStyle='#7dba5e';g.fillRect(0,176,256,80);[['#8f3f8a',86],['#3f6fb0',170]].forEach(([c,x])=>{g.fillStyle=c;g.fillRect(x-36,140,72,90);g.fillStyle='#f3c7a2';g.beginPath();g.arc(x,104,38,0,7);g.fill();g.fillStyle='#2a1c22';g.beginPath();g.arc(x,90,38,3.14,0);g.fill();});}));});
vat('tui','túi xách',['túi','cái túi','cặp','túi vải','túi quần áo','túi du lịch'],'xach',L=>{L.mem(0,-.36,0,.21,.19,.09,'#a8623a',0,.35);L.hop(-.20,-.26,-.095,.20,-.20,-.085,'#7a4226');L.mem(0,-.23,-.10,.03,.025,.012,'#f0c25a',0,.6);for(const z of[-.05,.05]){L.ong([-.11,-.19,z],[-.07,-.01,z*.3],.014,.014,'#7a4226',0,7);L.ong([.11,-.19,z],[.07,-.01,z*.3],.014,.014,'#7a4226',0,7);L.ong([-.07,-.01,z*.3],[.07,-.01,z*.3],.014,.014,'#7a4226',0,7);}});
vat('tui_do','túi đồ',['túi ni lông','túi ni-lông','bịch','túi thức ăn','túi rau','túi hoa quả','đồ ăn','đồ siêu thị','túi rác','cơm hộp'],'xach',L=>{L.mem(0,-.34,0,.18,.20,.13,'#f4f6fa',0,.6);for(const s of[-1,1])L.ong([s*.09,-.18,0],[s*.03,0,0],.022,.014,'#f4f6fa',0,8);L.mem(-.06,-.17,0,.05,.10,.05,'#5fae4a',0,.8);L.mem(.05,-.16,.02,.055,.055,.055,'#e8453a',0,1);L.mem(.09,-.20,-.03,.045,.045,.045,'#f0a23e',0,1);});
vat('vali','vali',['cái vali','hành lý','va li'],'keo',L=>vali(L,0,0,'#e08a2c',.66));
vat('riu','rìu',['cái rìu','chiếc rìu','lưỡi rìu','búa'],'dai',L=>{const n0=L.v.length;rin(L,'#c9ccd6');for(let i=n0;i<L.v.length;i+=12)L.v[i+1]-=.24;});
vat('riu_vang','rìu vàng',['chiếc rìu vàng','rìu bằng vàng','lưỡi rìu vàng'],'dai',L=>{const n0=L.v.length;rin(L,'#ffc72e','#ffe08a');for(let i=n0;i<L.v.length;i+=12)L.v[i+1]-=.24;});
vat('riu_bac','rìu bạc',['chiếc rìu bạc','rìu bằng bạc'],'dai',L=>{const n0=L.v.length;rin(L,'#e8eefa','#ffffff');for(let i=n0;i<L.v.length;i+=12)L.v[i+1]-=.24;});
function rin(L,c,c2){L.ong([0,-.42,0],[0,.52,0],.024,.028,'#9a6638',3,9);const q=(x,y,z)=>[x,y,z];for(const z of[-.028,.028])L.mat([q(-.03,.30,z),q(.24,.20,z*.15),q(.27,.52,z*.15),q(-.03,.46,z)],c);L.mat([q(-.03,.46,-.028),q(.27,.52,-.004),q(.27,.52,.004),q(-.03,.46,.028)],c2||c);L.mat([q(-.03,.30,-.028),q(.24,.20,-.004),q(.24,.20,.004),q(-.03,.30,.028)],c);L.hop(-.10,.33,-.035,.02,.44,.035,mix(c,'#2a2a44',.25));}
vat('gay','cây gậy',['gậy','gậy chống','khúc gỗ','cây sào','đòn gánh'],'dai',L=>{L.ong([0,-.62,0],[0,.50,0],.026,.032,'#8a5a30',3,9);L.mem(0,.54,0,.055,.055,.055,'#a8713f',3,.9);});
vat('gay_phep','gậy phép',['đũa thần','gậy thần','phất trần','quyền trượng'],'dai',L=>{L.ong([0,-.62,0],[0,.52,0],.022,.028,'#c98c50',3,9);L.mem(0,.62,0,.085,.085,.085,'#ffe27a',6,1);for(let i=0;i<4;i++){const a=i*1.571;L.ong([0,.50,0],[Math.cos(a)*.10,.60,Math.sin(a)*.10],.016,.008,'#e8b43a',0,7);}});
vat('choi','cây chổi',['cây lau nhà','cây lau'],'dai',L=>{L.ong([0,-.30,0],[0,.62,0],.018,.018,'#c98c50',3,8);L.tien(0,-.62,0,[[.15,0],[.11,.18],[.045,.32]],'#e8b84a',11,{n:18});L.hop(-.06,-.36,-.05,.06,-.32,.05,'#c8362c');});
vat('kiem','thanh kiếm',['kiếm','thanh gươm','gươm','đao'],'dai',L=>{L.hop(-.028,.08,-.008,.028,.72,.008,'#dfe6f2');L.mat([[-.028,.72,0],[.028,.72,0],[0,.80,0],[0,.80,0]],'#dfe6f2');L.hop(-.11,.05,-.03,.11,.09,.03,'#e8b43a');L.ong([0,-.14,0],[0,.06,0],.022,.022,'#7a2f2a',0,8);L.mem(0,-.16,0,.035,.035,.035,'#e8b43a',0,1);});
vat('o','cái ô',['ô','cây dù','dù','chiếc ô'],'dai',L=>{L.ong([0,-.10,0],[0,1.18,0],.014,.014,'#5a4038',0,8);const n=16,C=['#e2483a','#fff3dc'];for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(t,r,y)=>[Math.cos(t)*r,y,Math.sin(t)*r*.9],R=[[.0,1.16],[.36,1.06],[.62,.86]];for(let j=0;j<2;j++)L.mat([p(a,R[j+1][0],R[j+1][1]),p(b,R[j+1][0],R[j+1][1]),p(b,R[j][0]+.001,R[j][1]),p(a,R[j][0]+.001,R[j][1])],C[(i>>1)%2]);}L.ong([0,1.15,0],[0,1.25,0],.016,.004,'#5a4038',0,7);});
vat('can_cau','cần câu',['cần câu cá'],'dai',L=>{L.ong([0,-.30,0],[.30,1.05,-.1],.020,.006,'#b8864a',3,8);L.ong([.30,1.05,-.1],[.34,.10,-.2],.003,.003,'#e8ecf4',0,4);L.mem(.34,.08,-.2,.025,.035,.025,'#e2483a',0,1);});
vat('hoa','bó hoa',['hoa','bông hoa','bông hồng','hoa hồng'],'mot',L=>{const n0=L.v.length;L.tien(0,-.12,0,[[.03,0],[.14,.30]],'#ffd0dc',0,{n:16});const R=sr(4);for(let i=0;i<11;i++){const a=R()*6.28,q=R()*.13,x=Math.cos(a)*q,z=Math.sin(a)*q*.7,y=.24+R()*.08;L.mem(x,y,z,.055,.050,.055,['#e8365a','#ff8fb0','#ffd35a','#ffffff'][i%4],0,.8);L.mem(x,y+.035,z-.02,.022,.018,.022,'#fff0b0',0,1);}for(let i=0;i<7;i++){const a=i*.9;L.la([Math.cos(a)*.15,.18+R()*.05,Math.sin(a)*.1],[0,.3,-1],.13,'#4d9a4c',0,R,.5);}for(let i=n0;i<L.v.length;i+=12)for(let j=0;j<2;j++)L.v[i+j]=L.v[i+j]*.85-(j?.07:0);});
vat('hop_qua','hộp quà',['món quà','quà','gói quà','hộp','cái hộp','thùng','thùng hàng','bưu kiện','thùng giấy'],'hai',L=>{L.hop(-.19,-.08,-.14,.19,.20,.14,'#e2483a');L.hop(-.20,.18,-.15,.20,.24,.15,'#f0685a');L.hop(-.03,-.085,-.153,.03,.245,.153,'#ffd35a');for(const s of[-1,1])L.mem(s*.065,.285,0,.065,.04,.03,'#ffd35a',0,.9);});
vat('banh','bánh sinh nhật',['bánh kem','cái bánh','bánh','bánh ga tô'],'hai',L=>{L.tien(0,-.03,0,[[.22,0],[.24,.02],[0,.021]],'#e8ecf4',0,{n:30});L.tien(0,.0,0,[[.19,0],[.19,.14],[0,.14]],'#ffe6ee',0,{n:30});for(let i=0;i<10;i++){const a=i*.6283;L.mem(Math.cos(a)*.16,.15,Math.sin(a)*.16,.03,.025,.03,'#ff8fb0',0,1);}for(const x of[-.07,0,.07]){L.ong([x,.14,0],[x,.26,0],.011,.011,'#7fc4f0',0,7);L.mem(x,.29,0,.014,.028,.014,'#ffcf4a',6,1);}});
vat('coc','cốc nước',['cốc','ly nước','ly','chén trà','cốc trà','trà sữa','cà phê','cốc cà phê','lon nước','chai nước','thuốc','bình nước'],'mot',L=>{L.tien(0,-.06,0,[[.050,0],[.068,.20],[.060,.20],[0,.17]],['#ffffff','#ffffff','#b8794a','#b8794a'],0,{n:22});L.hop(-.004,.12,-.004,.012,.32,.008,'#e2483a');L.tien(0,.02,0,[[.058,0],[.064,.07]],'#e8a24a',0,{n:22});});
vat('chia_khoa','chìa khóa',['chùm chìa khóa','chiếc chìa khóa'],'mot',L=>{L.tien(0,.10,0,[[.055,-.015],[.055,.015]],'#f0b83a',0,{n:18});L.ong([0,.02,0],[0,.08,0],.004,.004,'#c9ccd6',0,5);L.ong([-.06,.12,-.02],[.06,.12,-.02],.05,.05,'#f0b83a',0,16);L.hop(.05,.105,-.03,.24,.135,-.01,'#f0b83a');for(const x of[.16,.21])L.hop(x,.06,-.03,x+.025,.11,-.01,'#f0b83a');});
vat('may_anh','máy ảnh',['camera','máy quay'],'hai',L=>{L.hop(-.14,-.05,-.05,.14,.13,.05,'#2a2c3a');L.hop(-.14,.06,-.052,.14,.13,.052,'#c9ccd6');L.hop(-.05,.13,-.04,.05,.17,.04,'#2a2c3a');L.ong([0,.03,-.05],[0,.03,-.13],.07,.065,'#3a3e50',0,20);L.ong([0,.03,-.128],[0,.03,-.134],.048,.048,'#6fb0e0',0,18);L.hop(.08,.13,-.02,.11,.15,.01,'#e2483a');});
vat('laptop','máy tính',['laptop','máy tính xách tay','máy tính bảng'],'hai',L=>{L.hop(-.22,-.02,-.02,.22,.005,.24,'#aeb6c4');L.mat([[-.22,0,-.02],[.22,0,-.02],[.22,.28,-.10],[-.22,.28,-.10]],'#c9d0dc');L.mem(0,.14,-.066,.03,.03,.006,'#ffffff',0,1);});
vat('gio','cái giỏ',['giỏ','cái rổ','rổ','giỏ hoa quả','cái rá','gánh','giỏ rau'],'xach',L=>{L.tien(0,-.40,0,[[.13,0],[.20,.20],[.21,.20],[.19,.20]],'#c98c4a',4,{n:24});const R=sr(9);for(let i=0;i<8;i++)L.mem((R()-.5)*.24,-.19+R()*.04,(R()-.5)*.2,.055,.055,.055,['#e8453a','#f0a23e','#6fb04a'][i%3],0,1);for(let i=0;i<8;i++){const a=i/8*Math.PI,b=(i+1)/8*Math.PI;L.ong([Math.cos(a)*.18,-.21+Math.sin(a)*.21,0],[Math.cos(b)*.18,-.21+Math.sin(b)*.21,0],.014,.014,'#a8703a',0,7);}});
vat('xo','xô nước',['xô','cái xô','thùng nước','gàu nước'],'xach',L=>{L.tien(0,-.42,0,[[.13,0],[.18,.26],[.17,.26],[0,.23]],['#4f8fd0','#4f8fd0','#8fd0f0','#8fd0f0'],0,{n:24});for(const s of[-1,1])L.ong([s*.175,-.17,0],[0,.0,0],.008,.008,'#c9ccd6',0,6);});
vat('den_long','đèn lồng',['lồng đèn','lồng đèn đỏ'],'xach',L=>{L.ong([0,0,0],[0,-.12,0],.008,.008,'#7a4a2c',0,6);denLong(L,0,-.27,0,.95,0);});
vat('ca','con cá',['cá','cá chép','con tôm'],'hai',L=>{L.mem(0,.03,0,.22,.085,.06,'#f0843a',0,1);L.mem(-.13,.04,-.035,.022,.022,.02,'#ffffff',0,1);L.mem(-.135,.04,-.05,.011,.011,.01,'#1a1420',0,1);for(const s of[-1,1])L.mat([[.19,.03,0],[.34,.03+s*.13,0],[.30,.03+s*.02,0],[.20,.035,0]],'#e8602a');L.mat([[-.04,.10,0],[.10,.10,0],[.07,.19,0],[-.01,.17,0]],'#e8602a');});
vat('qua','quả táo',['quả','trái cây','quả cam','quả khế','quả thị','quả bưởi','củ khoai','quả trứng','quả xoài'],'mot',L=>{L.mem(0,.05,0,.095,.088,.095,'#e8382c',0,1);L.ong([0,.13,0],[.015,.18,0],.008,.006,'#6a4630',0,6);L.la([.05,.165,-.01],[0,.3,-1],.09,'#5fae4a',0,sr(2),.5);});
vat('but','cây bút',['bút','cái bút','bút chì','cọ vẽ','phấn'],'mot',L=>{L.ong([0,-.05,0],[-.05,.26,-.02],.016,.016,'#2f6fd8',0,8);L.ong([0,-.05,0],[.012,-.11,.004],.016,.002,'#1a2030',0,8);});
vat('mic','micro',['mic','cái mic'],'mot',L=>{L.ong([0,-.12,0],[0,.14,0],.024,.032,'#2a2c3a',0,12);L.mem(0,.19,0,.058,.062,.058,'#b8bfcc',4,1);});
vat('noi_','nồi cơm',['nồi','cái nồi','chảo','khay','đĩa thức ăn','khay cơm','bát canh'],'hai',L=>{L.tien(0,-.06,0,[[.17,0],[.21,.06],[.21,.18],[.19,.18],[0,.15]],['#8a94a4','#aeb8c8','#aeb8c8','#fbf6ec','#fbf6ec'],0,{n:28});for(const s of[-1,1])L.hop(s*.24-.04,.06,-.03,s*.24+.04,.09,.03,'#3a3e50');});
vat('gau_bong','gấu bông',['con gấu bông','búp bê','đồ chơi'],'hai',L=>{const c='#c98c50';L.mem(0,.02,0,.12,.13,.10,c,0,1);L.mem(0,.22,-.01,.115,.105,.10,c,0,1);for(const s of[-1,1]){L.mem(s*.09,.31,0,.042,.042,.03,c,0,1);L.mem(s*.13,.05,-.03,.05,.08,.05,c,0,1);L.mem(s*.07,-.10,-.05,.055,.06,.075,c,0,1);L.mem(s*.042,.235,-.10,.014,.016,.01,'#1a1420',0,1);}L.mem(0,.19,-.10,.045,.036,.03,'#f0d8b0',0,1);L.mem(0,.205,-.128,.014,.011,.008,'#1a1420',0,1);});

// ---- đồ seri làng quê ngày xưa ----
vat('dai_cat_set','đài cát-sét',['đài','máy cát sét','cát sét','radio','đài radio','máy nghe nhạc'],'hai',L=>{L.hop(-.21,-.13,-.07,.21,.13,.07,'#8a5a34');L.hop(-.21,.10,-.075,.21,.145,.075,'#6a4226');
 for(const x of[-.135,.135]){L.ong([x,-.015,-.07],[x,-.015,-.095],.062,.062,'#3a2a20',0,22);L.ong([x,-.015,-.095],[x,-.015,-.10],.045,.045,'#c9a45a',0,20);L.ong([x,-.015,-.10],[x,-.015,-.105],.018,.018,'#5a4632',0,14);}
 L.hop(-.075,.035,-.085,.075,.105,-.07,'#2a2c3a');L.hop(-.062,.048,-.09,.062,.092,-.085,'#bfe0f2');
 for(const x of[-.035,.035])L.ong([x,.07,-.09],[x,.07,-.096],.020,.020,'#f5f2ea',0,14);
 for(let i=0;i<4;i++)L.hop(-.16+i*.075,-.115,-.085,-.115+i*.075,-.09,-.07,'#e8dcc0');
 for(const x of[-.15,.15])L.ong([x,.145,0],[x,.24,0],.012,.012,'#5a4632',0,8);L.ong([-.15,.24,0],[.15,.24,0],.012,.012,'#5a4632',0,8);
 L.ong([.19,.13,0],[.42,.52,-.04],.006,.003,'#c9ccd6',0,6);L.mem(.42,.53,-.04,.012,.012,.012,'#e2483a',0,1);});
vat('den_dau','đèn dầu',['đèn dầu hỏa','đèn hoa kỳ','ngọn đèn dầu','cái đèn dầu'],'mot',L=>{L.tien(0,-.16,0,[[.085,0],[.095,.03],[.055,.09],[.045,.12]],'#8a5a34',0,{n:22});
 L.tien(0,-.02,-.028,[[.020,0],[.028,.05],[.014,.12],[0,.16]],'#ffb03a',6,{n:14});
 L.tien(0,-.05,0,[[.030,0],[.044,.07],[.034,.17],[.040,.20]],'#f7e8c8',0,{n:20});
 L.tien(0,-.02,0,[[.010,0],[.012,.04],[0,.08]],'#fff3b0',6,{n:10});
 L.ong([.055,-.13,0],[.105,-.10,0],.010,.010,'#6a4226',0,7);});
vat('pin','cục pin',['pin','pin con thỏ','viên pin','cặp pin','hai cục pin'],'mot',L=>{L.tien(0,-.09,0,[[.034,0],[.034,.05],[.035,.055],[.035,.11],[.034,.115],[.034,.15],[.020,.16],[.012,.175],[0,.175]],['#2a2c3a','#f5f2ea','#f5f2ea','#e2483a','#e2483a','#c9ccd6','#c9ccd6','#c9ccd6'],0,{n:18});});
vat('ro_khoai','rổ khoai lang',['rổ khoai','khoai lang','rổ khoai lang luộc','khoai luộc'],'xach',L=>{L.tien(0,-.40,0,[[.14,0],[.21,.20],[.22,.20],[.20,.20]],'#c98c4a',4,{n:24});
 const R=sr(21);for(let i=0;i<9;i++)L.mem((R()-.5)*.26,-.18+R()*.05,(R()-.5)*.22,.085,.042,.045,i%3?'#a85a6a':'#c97a5a',0,.9);
 for(let i=0;i<8;i++){const a=i*.785;L.ong([Math.cos(a)*.20,-.21,Math.sin(a)*.20],[Math.cos(a)*.21,-.40,Math.sin(a)*.21],.007,.007,'#8a5a30',0,5);}
 for(const s of[-1,1])L.ong([s*.20,-.22,0],[s*.05,-.02,0],.009,.009,'#8a5a30',0,6);});
vat('bat_che','bát chè đậu xanh',['bát chè','chè đậu xanh','nồi chè','bát chè đậu','chén chè'],'hai',L=>{L.tien(0,-.07,0,[[.055,0],[.065,.02],[.115,.10],[.12,.115]],'#f5f2ea',0,{n:26});
 L.tien(0,.035,0,[[.105,0],[0,.012]],'#e8d878',0,{n:24});
 const R=sr(31);for(let i=0;i<12;i++){const a=R()*6.28,q=R()*.085;L.mem(Math.cos(a)*q,.05,Math.sin(a)*q,.016,.010,.016,'#7fae4a',0,1);}
 L.ong([.05,.05,0],[.16,.13,-.03],.008,.006,'#c9ccd6',0,6);L.mem(.17,.14,-.03,.028,.012,.020,'#dfe2ea',0,.8);});
vat('ao_mua','áo mưa',['chiếc áo mưa','áo mưa xanh','bộ áo mưa'],'hai',L=>{L.tien(0,-.24,0,[[.30,0],[.24,.18],[.15,.38],[.10,.46]],'#3f8fd0',0,{n:26});
 L.tien(0,.20,0,[[.115,0],[.10,.09],[.045,.16],[0,.17]],'#2f76b8',0,{n:22});
 L.tien(0,-.06,0,[[.265,0],[.255,.035]],'#ffd35a',0,{n:26});
 L.hop(-.010,-.22,-.205,.010,.20,-.10,'#f5f2ea');
 for(const y of[-.14,-.02,.10])L.mem(0,y,-.16,.015,.015,.010,'#ffd35a',0,1);});


vat('lon_dat','lợn đất',['con lợn đất','heo đất','lợn tiết kiệm','ống tiết kiệm'],'hai',L=>{L.mem(0,.02,0,.17,.14,.13,'#e86a8a',0,.9);
 L.mem(.155,.05,-.02,.075,.07,.075,'#f28bb4',0,1);L.mem(.225,.035,-.02,.035,.032,.05,'#fbc2cf',0,.9);
 for(const s of[-1,1]){L.mem(.13,.14,-.02+s*.055,.032,.045,.02,'#e86a8a',0,.8);L.mem(.185,.075,-.085+s*.0,.016,.02,.01,'#2a1420',0,1);
  L.mem(-.09,-.11,s*.07,.04,.05,.04,'#d85a7a',0,.8);L.mem(.09,-.11,s*.07,.04,.05,.04,'#d85a7a',0,.8);}
 L.hop(-.05,.155,-.012,.06,.165,.012,'#5a2a3a');});
vat('dieu_giay','diều giấy',['diều','cánh diều','diều sáo','con diều','diều báo'],'dai',L=>{const c='#f5e8c8';
 L.mat([[0,.62,0],[.34,.18,0],[0,-.42,0],[-.34,.18,0]],c);
 L.mat([[0,.62,-.006],[.34,.18,-.006],[0,.18,-.006],[-.34,.18,-.006]],'#e2483a');
 L.mat([[0,.18,-.006],[.34,.18,-.006],[0,-.42,-.006],[-.34,.18,-.006]],'#3f8fd0');
 L.ong([0,.62,0],[0,-.42,0],.008,.008,'#8a5a30',0,6);L.ong([-.34,.18,0],[.34,.18,0],.008,.008,'#8a5a30',0,6);
 for(let i=0;i<5;i++){const y=-.48-i*.14;L.mem((i%2?1:-1)*.045,y,0,.05,.035,.012,['#e2483a','#ffd35a','#3f8fd0'][i%3],0,.7);
  L.ong([0,y+.07,0],[(i%2?1:-1)*.045,y+.02,0],.004,.004,'#8a5a30',0,4);}});
vat('den_ong_sao','đèn ông sao',['đèn sao','lồng đèn ông sao','đèn rước'],'xach',L=>{L.ong([0,0,0],[0,-.30,0],.010,.010,'#8a5a30',0,7);
 const R=.30,cy=-.62;for(const zz of[-.02,.02])for(let i=0;i<5;i++){const a=-1.571+i*1.257,b=a+.628,c=a+1.257;
  L.mat([[0,cy,zz],[Math.cos(b)*R*.45,cy+Math.sin(b)*R*.45,zz],[Math.cos(a)*R,cy+Math.sin(a)*R,zz],[0,cy,zz]],i%2?'#ffd35a':'#e2483a');
  L.mat([[0,cy,zz],[Math.cos(c)*R,cy+Math.sin(c)*R,zz],[Math.cos(b)*R*.45,cy+Math.sin(b)*R*.45,zz],[0,cy,zz]],i%2?'#e2483a':'#ffd35a');}
 L.mem(0,cy,-.03,.055,.055,.03,'#fff3b0',6,1);
 for(const s of[-1,1])L.ong([s*.05,cy-.28,-.01],[s*.09,cy-.52,-.01],.006,.004,'#e2483a',0,5);});
vat('cap_sach','cặp sách',['cặp học sinh','ba lô học sinh','cặp đi học'],'xach',L=>{L.mem(0,-.30,0,.20,.21,.10,'#2f6fb8',0,.35);
 L.mem(0,-.20,-.105,.15,.11,.03,'#e2483a',0,.5);L.hop(-.16,-.10,-.11,.16,-.06,-.10,'#ffd35a');
 L.mem(0,-.30,-.115,.05,.04,.015,'#ffd35a',0,.7);
 for(const s of[-1,1])L.ong([s*.12,-.10,0],[s*.05,.0,0],.016,.016,'#1f4a7a',0,7);});
vat('non_la','nón lá',['chiếc nón','nón đội','mũ lá'],'hai',L=>{L.tien(0,-.02,0,[[.30,0],[.16,.10],[.02,.19],[0,.20]],'#e8d098',4,{n:30});
 L.tien(0,-.015,0,[[.30,0],[.29,.012]],'#c9a45a',4,{n:30});
 L.ong([-.10,-.02,0],[0,-.16,0],.006,.006,'#8a5a30',0,5);L.ong([.10,-.02,0],[0,-.16,0],.006,.006,'#8a5a30',0,5);});
vat('quang_ganh','quang gánh',['đòn gánh','gánh hàng','quang thúng'],'dai',L=>{L.ong([-.85,.30,0],[.85,.30,0],.020,.020,'#8a5a30',3,8);
 for(const s of[-1,1]){for(const dx of[-.14,.14])L.ong([s*.78,.30,0],[s*.78+dx,-.02,0],.006,.006,'#6a4226',0,5);
  L.tien(s*.78,-.34,0,[[.17,0],[.24,.30],[.25,.32],[.23,.32]],'#c98c4a',4,{n:24});
  const R=sr(s>0?5:6);for(let i=0;i<7;i++)L.mem(s*.78+(R()-.5)*.30,-.02+R()*.05,(R()-.5)*.28,.07,.055,.07,['#6fb04a','#e8a23a','#e8453a'][i%3],0,1);}});
vat('thung_tre','thúng tre',['cái thúng','thúng gạo','rổ thúng'],'xach',L=>{L.tien(0,-.42,0,[[.20,0],[.30,.34],[.31,.36],[.29,.36]],'#d8b06a',4,{n:28});
 L.tien(0,-.10,0,[[.27,0],[0,.03]],'#f5f2ea',0,{n:24});
 for(const s of[-1,1])L.ong([s*.29,-.10,0],[s*.10,.02,0],.008,.008,'#8a5a30',0,6);});
vat('choi_rom','chổi rơm',['chổi quét sân','chổi tre','cây chổi rơm'],'dai',L=>{L.ong([0,-.05,0],[0,.62,0],.018,.018,'#c98c50',3,8);
 L.tien(0,-.62,0,[[.17,0],[.12,.22],[.05,.40]],'#e8c25a',11,{n:18});
 L.hop(-.055,-.24,-.05,.055,-.19,.05,'#c8362c');L.hop(-.045,-.38,-.045,.045,-.34,.045,'#8a5a30');});
vat('am_nuoc','ấm nước',['ấm đun nước','ấm trà','bình nước nóng'],'mot',L=>{L.tien(0,-.14,0,[[.11,0],[.14,.08],[.12,.20],[.06,.24]],'#aeb8c8',0,{n:24});
 L.ong([.11,.02,0],[.22,.14,0],.030,.014,'#8a94a4',0,10);
 L.ong([-.11,.06,0],[-.19,.16,0],.014,.014,'#5a4632',0,7);L.ong([-.19,.16,0],[-.06,.24,0],.014,.014,'#5a4632',0,7);
 L.mem(0,.26,0,.035,.025,.035,'#3a3e50',0,.8);});
vat('mam_com_que','mâm cơm quê',['mâm cơm','mâm đồng','mâm thức ăn'],'hai',L=>{L.tien(0,-.05,0,[[.34,0],[.36,.035],[.34,.045]],'#c9ccd6',0,{n:36});
 const bat=(x,z,c)=>{L.tien(x,-.01,z,[[.045,0],[.085,.055],[.09,.065]],'#f5f2ea',0,{n:18});L.tien(x,.045,z,[[.075,0],[0,.012]],c,0,{n:16});};
 bat(0,0,'#fbf6ec');bat(-.19,.10,'#6fb04a');bat(.19,.10,'#e8a24a');bat(-.17,-.14,'#a8562a');bat(.18,-.13,'#d8453a');
 for(const a of[-.02,.02])L.hop(.26+a,.03,-.16,.27+a,.045,.10,'#8a5a30');});
vat('banh_chung','bánh chưng',['bánh chưng xanh','cặp bánh chưng','bánh tét'],'hai',L=>{L.hop(-.13,-.08,-.13,.13,.08,.13,'#3f7a3a');
 L.hop(-.135,-.015,-.135,.135,.015,.135,'#5a9a4a');
 for(const x of[-.045,.045])L.hop(x-.010,-.085,-.135,x+.010,.085,.135,'#e8dcc0');
 for(const z of[-.045,.045])L.hop(-.135,-.085,z-.010,.135,.085,z+.010,'#e8dcc0');});
vat('phao_giay','pháo giấy',['dây pháo','pháo tết','bánh pháo'],'xach',L=>{L.ong([0,0,0],[0,-.55,0],.006,.006,'#8a5a30',0,5);
 for(let i=0;i<9;i++){const y=-.08-i*.055;L.hop(-.045,y-.025,-.03,.045,y+.025,.03,i%2?'#e2483a':'#c8362c');
  L.hop(-.046,y-.008,-.031,.046,y+.008,.031,'#ffd35a');}});

// đồ đặt dưới đất
vat('ban','cái bàn',['bàn','bàn ăn','bàn học'],'dat',L=>ban(L,0,0,.95,.6,.64));vat('ghe','cái ghế',['ghế','chiếc ghế'],'dat',L=>ghe(L,0,0,{tua:1}));vat('cay','chậu cây',['chậu hoa','cây cảnh'],'dat',L=>chauCay(L,0,0,1.1));vat('xe_may','xe máy',['chiếc xe máy'],'dat',L=>xeMay(L,0,0,'#d8453a',1));
vat('thung','đống thùng',['thùng các tông','đống hàng'],'dat',L=>{L.hop(-.35,0,-.25,.15,.40,.25,'#c79a62',1);L.hop(.17,0,-.2,.55,.30,.2,'#d0a46a',1);L.hop(-.25,.40,-.2,.15,.70,.18,'#c08e55',1);L.hop(-.13,.0,-.253,-.07,.402,.253,'#e8d9b0');});
vat('may_giat','máy giặt',['cái máy giặt'],'dat',L=>{L.hop(-.38,0,-.36,.38,.88,.36,'#f1f4f7');L.hop(-.38,.72,-.37,.38,.88,-.35,'#c3ced8');L.ong([0,.38,-.36],[0,.38,-.42],.28,.265,'#aeb9c4',0,28);L.ong([0,.38,-.42],[0,.38,-.43],.215,.215,'#24344e',0,26);L.mem(-.05,.31,-.43,.10,.05,.015,'#e87aa0',0,1);L.mem(.07,.34,-.43,.08,.05,.015,'#f5f2e6',0,1);for(const x of[.12,.21,.30])L.ong([x,.80,-.37],[x,.80,-.39],.028,.028,x>.29?'#e2483a':'#fff',0,12);});
vat('tu_lanh','tủ lạnh',['cái tủ lạnh'],'dat',L=>{L.hop(-.38,0,-.34,.38,1.62,.34,'#dfe8ee');L.hop(-.38,1.10,-.345,.38,1.12,.34,'#9aa8b4');for(const[a,b]of[[.70,1.05],[1.17,1.45]])L.hop(-.32,a,-.39,-.28,b,-.36,'#8a98a4');});
vat('xe_dap','xe đạp',['chiếc xe đạp','xe đạp mini','xe mini'],'dat',L=>{const O=(x)=>{for(let i=0;i<24;i++){const a=i/24*6.2832,b=(i+1)/24*6.2832;L.ong([x+Math.cos(a)*.27,.28+Math.sin(a)*.27,0],[x+Math.cos(b)*.27,.28+Math.sin(b)*.27,0],.022,.022,'#2a2830',0,6);}for(let i=0;i<8;i++){const a=i*.785;L.ong([x,.28,0],[x+Math.cos(a)*.26,.28+Math.sin(a)*.26,0],.004,.004,'#b8bcc8',0,4);}L.mem(x,.28,0,.035,.035,.04,'#8a8e9c',0,1);};O(-.45);O(.45);const c='#2f8f8a',t=(a,b,r=.02)=>L.ong([...a,0],[...b,0],r,r,c,0,8);t([-.45,.28],[-.05,.28]);t([-.05,.28],[-.20,.72]);t([-.20,.66],[.32,.70]);t([-.05,.28],[.33,.62]);t([-.45,.28],[-.19,.66]);t([.45,.28],[.30,.80]);L.mem(-.22,.77,0,.13,.035,.07,'#2a2632',0,.6);L.ong([.30,.80,-.20],[.30,.84,.20],.014,.014,'#8a8e9c',0,7);L.hop(.36,.58,-.12,.60,.78,.12,'#c98c4a',4);L.mem(-.05,.28,0,.06,.06,.03,'#8a8e9c',0,1);});
vat('giuong','cái giường',['giường','giường bệnh'],'dat',L=>{L.hop(-1.0,.22,-.42,1.0,.32,.42,'#9aa8b4');L.mem(0,.40,0,.98,.10,.42,'#fbfdff',0,.3);L.mem(-.70,.52,0,.20,.07,.30,'#e8f2fa',0,.5);L.mem(.32,.47,0,.62,.07,.44,'#8fc8d8',0,.35);for(const x of[-.95,.95]){L.hop(x-.03,0,-.42,x+.03,.75,-.36,'#7a8896');L.hop(x-.03,0,.36,x+.03,.75,.42,'#7a8896');L.hop(x-.02,.55,-.42,x+.02,.72,.42,'#dfe8ee');}});
// ---- tìm đồ theo tên ----
const VAT_GOC=Object.keys(VAT);
function timDo(s,mo=1){s=' '+s.normalize('NFC').toLowerCase().trim()+' ';let b=null,d=0;for(const D of Object.values(VAT))for(const g of D.goi){if(g==='đài'&&/đài loan/.test(s))continue;const k=g.length+(D.tu?.5:0);if(k>d&&(mo?coTu(s,g):s.trim()===g)){d=k;b=D.id;}}return b;}
const DONG_TU='múc|rót|vuốt|đắp|cầm|xách|kéo|bê|bưng|ôm|đưa|trao|đọc|giơ|mang|vác|uống|viết|mở|nhận|tặng|chìa|chống|quét|che|dán|nhặt|vớt|khoe|chụp|ngắm|ăn|mua|gói|đếm|bật|tắt|thắp|vặn|thay|lắp|thả|gánh|đội',KHONG_DO=/^(tóc|nạnh|cao|thấp|vẻ|ra vẻ|từng trải|chặt|chặt lấy|ôm chân|chân bố|chân mẹ|người|dáng|áo|quần|vai|hông|lưng|ngực|cổ|tai|mũi|mồm|răng|da|giọng|tuổi|sân|tay|đầu|mặt|miệng|mắt|mẹ|bố|con|em|anh|chị|bạn|nhau|lấy|lên|xuống|ra|vào|mồ hôi|nước mắt|bụng|lòng|gối|chân|một mình|chầm|cơm|mì|video|lời|bài|kính(?! lúp)|nón|mũ|cửa|máy(?! )|điện thoại|hộ chiếu|bát|vé|visa|hàng|đi|hát|tạm biệt)(\s|$)/;
// "cầm rìu", "đọc sách", "kéo vali", "đeo kính" -> {do, cu, kinh, thieu}
function docCam(p){let m;if(/chống nạnh|tay chống/.test(p))return{cu:['chống nạnh']};if(/ra vẻ|từng trải/.test(p))return{cu:['suy nghĩ']};if(/(chặt|ôm|bám) (lấy )?(chân|tay|người)/.test(p))return{cu:['ôm']};if(/vuốt tóc|gãi đầu|che mặt/.test(p))return{cu:['gãi đầu']};if(/(đeo|mang) (cặp )?kính/.test(p))return{kinh:1};if(/(bỏ|tháo|cất) kính/.test(p))return{kinh:-1};if(/đội (chiếc |cái )?nón/.test(p))return{non:1};if(/(bỏ|cởi) nón/.test(p))return{non:-1};if(/^(bỏ|cất|đặt|buông)( đồ| xuống)?$/.test(p))return{do:null};
 if(!(m=p.match(new RegExp('^('+DONG_TU+')\\s+(?:lấy |theo |chiếc |cái |con |một |cây |tấm )*(.+)$'))))return null;const[,v,n]=m;const id=timDo(n);if(KHONG_DO.test(n)&&!id)return null;const cu=/đưa|trao|tặng|chìa/.test(v)?['đưa tay']:/giơ|khoe/.test(v)?['giơ cao']:v==='kéo'?['đi']:v==='quét'?['quét sân']:v==='thả'?['thả diều']:v==='gánh'?['gánh']:[];return id?{do:id,cu,doc:/đọc|ngắm|viết|mở|đếm/.test(v)?1:0}:{thieu:n.trim(),cu};}
const CAU_CAM=new RegExp('(?:^|[^\\p{L}])('+DONG_TU+')\\s+([^,.;:!?]{2,34})','giu');
// đoán đồ từ lời kể: chỉ nhận đồ đã có trong kho
function doanDo(s){s=s.normalize('NFC').toLowerCase();for(const m of s.matchAll(CAU_CAM)){const n=m[2].split(/\s+/).slice(0,6).join(' ');if(KHONG_DO.test(n))continue;let b=null,vt=99;for(const D of Object.values(VAT)){if(D.cam==='dat')continue;for(const g of D.goi){if(g.length<3&&g!=='ô')continue;const i=(' '+n+' ').indexOf(' '+g+' ');if(i>=0&&(i<vt||i===vt&&g.length>b[1])){vt=i;b=[D.id,g.length];}}}if(b&&vt<14)return b[0];}return null;}
// dáng tay khi cầm: T tay trái hình, P tay phải hình (so với hông)
const CAM_TAY={mot:{P:[.20,.37,.35,.9,-.5,-.1]},hai:{T:[-.125,.30,.34,-.9,-.5,-.1],P:[.125,.30,.34,.9,-.5,-.1]},dai:{P:[.33,.27,.20,1,-.5,-.2]},xach:{P:[.285,-.03,.06,1,-.2,-.5]},keo:{P:[.31,.0,-.12,1,-.2,-.6]}};
// vẽ đồ trên tay người. n.d: dáng; id: đồ
function veCam(S,g,cam,n,B,o){const D=VAT[n.do];if(!D||D.cam==='dat')return;const V=KN.V||(KN.V=new VeVat(KN.N)),d=n.d,J=d.J,k=D.co||1,ra=(a,b)=>{const v=a.map((x,i)=>x-b[i]),l=Math.hypot(...v)||1;return a.map((x,i)=>x+v[i]/l*.055);},hp=ra(J[8],J[7]),ht=ra(J[5],J[4]);let goc=D.cam==='hai'?hp.map((x,i)=>(x+ht[i])/2+(i===2?.055:i===1?.0:0)):hp.map((x,i)=>x+(i===2?(D.cam==='mot'?.045:0):0));const w=raNgoai(d,goc),yaw=d.yaw-Math.PI,c=Math.cos(yaw),s=Math.sin(yaw),q=d.sc*k,ng=D.cam==='dai'?(n.ng??-.10):D.cam==='mot'?-.12:0,cn=Math.cos(ng),sn=Math.sin(ng),ly=D.cam==='hai'?-.22:0,cl=Math.cos(ly),sl=Math.sin(ly);
 const R=p=>{let[x,y,z]=[p[0]*cn-p[1]*sn,p[0]*sn+p[1]*cn,p[2]];[y,z]=[y*cl-z*sl,y*sl+z*cl];return[x*c+z*s,y,-x*s+z*c];},san=D.cam==='keo';const v=V.luoi(n.do);const f=p=>{const r=R(p);return[w[0]+r[0]*q,(san?d.vt[1]:w[1])+r[1]*q,w[2]+r[2]*q+(san?.10:0)];};
 const c_=V.ve(cam,v,f,R,{nguoi:KN.N.tN,phong:S&&S.P?S.P.tN:null,B,vien:(o.vien||5)*.8});if(c_)g.drawImage(c_,0,0);}
// hình nhỏ để xem trước một đồ
function anhVat(id,co_=256){if(!KN)KN={N:new Nguoi3D(W,H),ao:{}};const V=KN.V||(KN.V=new VeVat(KN.N)),v=V.luoi(id);let a=[1e9,1e9],b=[-1e9,-1e9];for(let i=0;i<v.length;i+=12)for(let j=0;j<2;j++){a[j]=Math.min(a[j],v[i+j]);b[j]=Math.max(b[j],v[i+j]);}const s=Math.max(b[0]-a[0],b[1]-a[1],.1)*1.35,cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2,t=-.45,c=Math.cos(t),S_=Math.sin(t),R=p=>[p[0]*c+p[2]*S_,p[1],-p[0]*S_+p[2]*c],f=3000,z=f*s/900,cam={x:cx,y:cy+z*.12,z:-z,f,hor:H/2-z*.12*(f/z)};const q=V.ve(cam,v,R,R,{vien:5,B:{MS:[1,1,.97],MB:[.86,.86,1]}}),o=cvs(co_,co_);if(q)o.getContext('2d').drawImage(q,(W-1080)/2+90,H/2-450,900,900,0,0,co_,co_);return o;}

vat('ao_bo','áo của bố',['áo bố','chiếc áo','cái áo','áo trắng'],'hai',L=>{L.hop(-.17,-.26,-.02,.17,.16,.02,'#e8eef4');for(const s of[-1,1])L.hop(s*.17-.02,-.02,-.02,s*.30,.14,.02,'#dbe6f0');L.hop(-.05,.12,-.025,.05,.17,.025,'#c9d6e4');for(let i=0;i<4;i++)L.mem(0,.06-i*.09,-.03,.012,.012,.008,'#8a94a4',0,1);});
vat('khan','chiếc khăn',['khăn','cái chăn','chăn','khăn đắp'],'hai',L=>{L.hop(-.24,-.16,-.035,.24,.14,.035,'#c96a7a');L.hop(-.24,-.16,-.04,.24,-.10,.04,'#a84a5c');for(const x of[-.16,0,.16])L.hop(x-.02,-.15,-.042,x+.02,.13,.042,'#e8a8b4');});

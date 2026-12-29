// TEST ONLY: ve lai giong phim mau Dien Bien Phu (chi khi ten phim bat dau "Test mau").
// Khong dung cho kho/phim that. Tu ve bang ma, khong chep khung/anh mau.
(function(){
const veGoc = ve;
const OLIVE='#6b7a3a', OLIVE2='#55652e', OLIVE3='#7d8c46', DA='#f2e3c8', DENM='#141210';
function P(g,d,f,w=6,s=DENM){const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(w){g.lineWidth=w;g.strokeStyle=s;g.lineJoin=g.lineCap='round';g.stroke(p)}}
function E(g,x,y,a,b,f,w=0,r=0){g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);if(f){g.fillStyle=f;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=DENM;g.stroke()}}
function L(g,x0,y0,x1,y1,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
function tmRnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function tmWash(g,mau,n,y0,y1,a=.10){g.globalAlpha=a*.55;g.fillStyle=mau;for(let i=0;i<n;i++){const x=tmRnd(i*3+1)*1920,y=y0+tmRnd(i*3+2)*(y1-y0),r=40+tmRnd(i*3+3)*150;g.beginPath();g.ellipse(x,y,r,r*.42,tmRnd(i)*.6-.3,0,TAU);g.fill()}g.globalAlpha=1}
function tmHat(g,n,y0,y1,mau='rgba(30,24,14,.20)'){g.fillStyle=mau;for(let i=0;i<n;i++){E(g,tmRnd(i*7+5)*1920,y0+tmRnd(i*7+6)*(y1-y0),2+tmRnd(i)*3,1.5+tmRnd(i+9)*2)}}
function tmGach(g,x,y,w,h,mau='rgba(20,26,12,.35)',n=14){g.strokeStyle=mau;g.lineWidth=3;for(let i=0;i<n;i++){const yy=y+h*i/n;g.beginPath();g.moveTo(x+tmRnd(i+x)*22,yy);g.lineTo(x+w-tmRnd(i+y)*22,yy-h/n*.7);g.stroke()}}
function tmMuc(g,d,w=5){const p=new Path2D(d);g.strokeStyle='rgba(16,14,10,.85)';g.lineJoin=g.lineCap='round';g.lineWidth=w;g.stroke(p);g.save();g.translate(2.5,1.5);g.globalAlpha=.35;g.lineWidth=w*.55;g.stroke(p);g.restore();g.globalAlpha=1}
function troi(g,c1,c2){const q=g.createLinearGradient(0,0,0,1080);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fillRect(0,0,1920,1080)}
function nui(g,y,cao,mau,hat){g.fillStyle=mau;g.beginPath();g.moveTo(-40,y);for(let x=-40;x<=1960;x+=160){g.quadraticCurveTo(x+80,y-cao*(.6+.4*Math.abs(Math.sin(x*.004+hat))),x+160,y-cao*.25*Math.abs(Math.cos(x*.003+hat)))}g.lineTo(1960,1080);g.lineTo(-40,1080);g.closePath();g.fill();
 g.fillStyle='rgba(16,44,26,.35)';for(let i=0;i<160;i++){const x=(i*137+hat*53)%1920,yy=y-((i*47)%Math.max(60,cao*.85));g.beginPath();g.ellipse(x,yy,16+(i%4)*7,10+(i%3)*5,0,0,TAU);g.fill()}g.strokeStyle='rgba(20,40,20,.45)';g.lineWidth=3;for(let i=0;i<85;i++){const x=(i*173+hat*97)%1920,yy=y-((i*61)%Math.max(60,cao*.7));g.beginPath();g.moveTo(x,yy);g.quadraticCurveTo(x+8,yy-16,x+15,yy-30);g.stroke()}tmWash(g,'#ffffff',10,y-cao,y,.05);tmHat(g,90,y-cao*.8,y,'rgba(14,30,16,.18)')}
function cay(g,x,y,s,mau='#2e4d26'){L(g,x,y,x+6*s,y-150*s,11*s,'#3d2c18');
 for(let t=0;t<5;t++){const yy=y-(46+t*34)*s,w=(86-t*13)*s;P(g,`M${x-w} ${yy}Q${x-w*.4} ${yy-40*s} ${x+4*s} ${yy-58*s}Q${x+w*.5} ${yy-38*s} ${x+w} ${yy}Q${x} ${yy+18*s} ${x-w} ${yy}Z`,t%2?mau:'#24401e',4)}
 g.strokeStyle='rgba(10,24,10,.5)';g.lineWidth=2.5*s;for(let i=0;i<12;i++){const yy=y-(60+i*13)*s;g.beginPath();g.moveTo(x-40*s+tmRnd(i+x)*70*s,yy);g.lineTo(x-24*s+tmRnd(i+x)*70*s,yy-16*s);g.stroke()}}
function datDoc(g){ // doc dat nau nhu mau: vet banh, da, co
 P(g,'M-40 1080L-40 820Q700 560 1960 430L1960 1080Z','#8a6a42',0);
 P(g,'M-40 1080L-40 900Q760 640 1960 540L1960 1080Z','#75572f',0);
 g.strokeStyle='rgba(60,40,18,.5)';g.lineWidth=7;for(let i=0;i<26;i++){const x=i*83%1920,y=640+((i*137)%400)-x*.12;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+70,y-14,x+150,y-30);g.stroke()}
 for(let i=0;i<90;i++){const x=(i*211)%1920,y=600+((i*149)%460)-x*.1;E(g,x,y,7+(i%5)*3,5+(i%3)*2,i%3?'#6b4e2a':'#9a7c50')}
 tmWash(g,'#5a3d1c',16,560,1080,.13);tmWash(g,'#c9a35f',12,560,1080,.10);tmHat(g,120,580,1080,'rgba(46,30,12,.18)');g.strokeStyle='#4d6b2f';g.lineWidth=4;for(let i=0;i<130;i++){const x=(i*167)%1920,y=560+((i*113)%480)-x*.1;g.beginPath();g.moveTo(x,y);g.lineTo(x-6,y-22);g.moveTo(x+8,y);g.lineTo(x+16,y-20);g.stroke()}}
function phao(g,x,y,s,t){ // phao lon: banh nan hoa, lop gai, nong, khien, cang
 g.save();g.translate(x,y);g.scale(s,s);
 P(g,'M60 60L560 190L600 250L120 150Z','#4c5a2a',7); // cang keo dai
 P(g,'M120 90L520 210L545 245L150 150Z','#5d6d33',5);
 const quay=t*1.5;
 E(g,0,0,215,215,'#3a4423',10);E(g,0,0,178,178,'#66743c',8);
 for(let i=0;i<28;i++){const a=i/28*TAU+quay;L(g,Math.cos(a)*196,Math.sin(a)*196,Math.cos(a)*222,Math.sin(a)*222,17,'#2c3319')}
 for(let i=0;i<12;i++){const a=i/12*TAU+quay;L(g,0,0,Math.cos(a)*168,Math.sin(a)*168,15,'#2e381c')}
 for(let i=0;i<18;i++){const a=i/18*TAU+quay;g.save();g.translate(Math.cos(a)*214,Math.sin(a)*214);g.rotate(a);g.fillStyle='#232b12';g.fillRect(-14,-26,28,52);g.restore()}E(g,0,0,52,52,'#78864a',8);for(let i=0;i<6;i++){const a=i/6*TAU+quay;E(g,Math.cos(a)*34,Math.sin(a)*34,8,8,'#2c3319',3)}E(g,0,0,20,20,'#39431f',6);
 P(g,'M-40 -215Q150 -300 190 -120L120 60L-90 40Q-110 -120 -40 -215Z','#5d6d33',8); // khien
 P(g,'M-10 -200Q110 -260 150 -130L110 20L-50 10Q-60 -110 -10 -200Z','#6d7f3e',5);
 g.save();g.translate(60,-150);g.rotate(-.62);P(g,'M0 -42L430 -30L445 28L0 44Z','#55652e',8);P(g,'M0 -42L430 -30L432 -8L0 -14Z','#718243',0);E(g,442,0,20,32,'#222a12',7);E(g,442,0,10,18,'#0d1006');for(const dx of[120,300,470])P(g,`M${dx} -46L${dx+26} -45L${dx+26} 42L${dx} 44Z`,'#46541f',5);g.restore();
 tmGach(g,-70,-190,190,230,'rgba(24,34,12,.30)',16);tmWash(g,'#2e3d16',8,-260,160,.16);for(let i=0;i<26;i++)E(g,-160+(i*67)%420,-180+(i*41)%300,5,4,'rgba(30,40,15,.6)');
 g.restore()}
function day(g,x0,y0,x1,y1){L(g,x0,y0,x1,y1,13,'#8a6f45');g.strokeStyle='#5f4a2a';g.lineWidth=4;const n=26;for(let i=0;i<n;i++){const k=i/n,x=x0+(x1-x0)*k,y=y0+(y1-y0)*k;g.beginPath();g.moveTo(x-8,y-8);g.lineTo(x+8,y+8);g.stroke()}}
function boDoi(g,x,y,s,t,lat=1,mat='gong'){
 g.save();g.translate(x,y);g.scale(lat*s,s);const b=Math.sin(t*5.2);
 // chan buoc dai, giay den
 L(g,-16,-190,-104-b*52,-14,42,OLIVE2);L(g,26,-190,96+b*52,-14,42,OLIVE);
 P(g,`M${-138-b*52} -24L${-66-b*52} -24L${-60-b*52} 0L${-146-b*52} 0Z`,'#2e2416',7);
 P(g,`M${66+b*52} -24L${140+b*52} -24L${148+b*52} 0L${60+b*52} 0Z`,'#2e2416',7);
 // than nga ra truoc (keo day): tu hong len vai lech phai
 P(g,'M-64 -178Q-30 -330 66 -408L148 -372Q96 -268 62 -166Q-6 -140 -64 -178Z',OLIVE,8);
 P(g,'M-64 -178Q-6 -140 62 -166L54 -118Q-10 -96 -58 -124Z','#4c5a2a',6);
 P(g,'M52 -404L104 -386L76 -330L40 -352Z','#7d8c46',5);
 tmGach(g,-40,-330,90,150,'rgba(40,52,20,.30)',11);tmWash(g,'#39481e',5,-400,-150,.14);for(let i=0;i<4;i++)E(g,58-i*7,-336+i*42,6,6,'#2e381c');
 // tay dai bam day phia truoc-duoi
 L(g,96,-366,252,-272+b*14,38,OLIVE);L(g,72,-318,238,-196-b*14,36,OLIVE2);
 E(g,264,-268+b*14,27,23,DA,7);E(g,250,-192-b*14,26,22,DA,7);
 for(let i=0;i<4;i++){L(g,252+i*9,-282+b*14,258+i*9,-256+b*14,5,DENM);L(g,238+i*9,-206-b*14,244+i*9,-180-b*14,5,DENM)}
 // dau gan vai, mat nghieng gong
 L(g,86,-392,112,-330,34,DA); // co dai nhu mau
 g.save();g.translate(118,-448);g.rotate(.18);
 E(g,0,0,62,78,DA,8);P(g,'M50 -6Q92 4 66 30Q48 36 42 14Z',DA,6); // mui to
 P(g,'M-58 -34Q-66 22 -44 44L-30 8Q-42 -20 -34 -40Z','#191512',0); // toc sau gay
 P(g,'M30 22Q46 30 44 44',0,4);P(g,'M-6 52Q14 60 30 54',0,4); // nep ma, cam
 E(g,32,-18,15,13,'#fff',4);E(g,38,-16,7,10,DENM);E(g,40,-20,2.5,3,'#fff');P(g,'M2 -44L54 -30',0,10);P(g,'M-2 -6Q10 2 4 16',0,4);tmWash(g,'#d99a68',3,-6,44,.20);P(g,'M14 58Q34 66 50 58',0,4);
 if(mat==='ho'){E(g,38,38,19,24,'#7a2418',7);E(g,38,48,11,10,'#c85a4a')}
 else if(mat==='cuoi'){P(g,'M18 36Q42 54 62 34',0,7)}
 else{P(g,'M20 42Q42 30 58 44',0,7);for(let i=0;i<4;i++)L(g,28+i*9,38,28+i*9,50,4,'#fff')}
 E(g,-44,2,19,27,DA,7);P(g,'M-52 -8Q-38 2 -48 16',0,4);
 P(g,'M-104 -34Q-96 -118 2 -128Q96 -120 104 -30Q108 -8 66 -8L-64 -10Q-104 -12 -104 -34Z','#77854a',8); // mu coi vom + vanh
 P(g,'M-76 -58Q0 -124 78 -54Q0 -88 -76 -58Z','#8b9a58',5);P(g,'M-58 -84Q-20 -116 34 -108Q-16 -96 -44 -66Z','rgba(255,255,230,.35)',0);tmGach(g,28,-112,58,64,'rgba(52,64,28,.4)',7);
 P(g,'M-104 -30Q0 -2 104 -28L100 -12Q0 12 -100 -14Z','#66743c',5);
 g.restore();g.restore()}
function trung(g,x,y,s,t,keo=1){ // nhan vat trung khan cam nhu mau
 g.save();g.translate(x,y);g.scale(s,s);const buoc=Math.sin(t*5.2+1);
 L(g,-10,-92,-44-buoc*30,-4,15,'#fff');L(g,12,-92,48+buoc*30,-4,15,'#fff');
 E(g,-52-buoc*30,-2,20,9,'#fff',5);E(g,58+buoc*30,-2,20,9,'#fff',5);
 E(g,0,-205,96,118,'#fffdf6',8); // dau trung lon
 E(g,38,-218,8,11,DENM);E(g,-6,-222,7,10,DENM);
 P(g,'M18 -252L52 -240',0,7);P(g,'M-28 -254L2 -244',0,7); // may gong
 P(g,'M22 -158Q42 -168 56 -154',0,6);
 P(g,'M-44 -104Q0 -82 48 -104L30 -72Q0 -88 -30 -72Z','#f07818',6); // khan cam
 P(g,'M6 -84L44 -20L14 -8L-8 -66Z','#e86a10',6);
 if(keo){L(g,52,-150,168,-118+Math.sin(t*5.2)*8,16,'#fff');L(g,44,-118,158,-76-Math.sin(t*5.2)*8,15,'#fff');E(g,176,-116+Math.sin(t*5.2)*8,17,14,'#fff',6);E(g,166,-74-Math.sin(t*5.2)*8,16,13,'#fff',6)}
 g.restore()}
function baoCat(g,y){for(let r=0;r<3;r++)for(let x=-60+r*130;x<1980;x+=260){P(g,`M${x-135} ${y+r*74}Q${x-138} ${y-58+r*74} ${x-55} ${y-66+r*74}L${x+60} ${y-66+r*74}Q${x+138} ${y-56+r*74} ${x+135} ${y+r*74}Q${x} ${y+34+r*74} ${x-135} ${y+r*74}Z`,r%2?'#8f7c55':'#a38d60',7);g.strokeStyle='rgba(70,54,30,.45)';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(x-100+i*44,y-44+r*74);g.quadraticCurveTo(x-80+i*44,y-20+r*74,x-96+i*44,y+8+r*74);g.stroke()}}}
function coDo(g,x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);L(g,0,0,0,-560,13,'#2c2c2c');
 const w=Math.sin(t*3.4)*26,w2=Math.sin(t*3.4+1.2)*38;
 P(g,`M0 -560Q180 ${-600+w} 360 ${-552+w2}Q190 ${-486+w} 0 -440Z`,'#d81e26',8);
 const cx=168,cy=-512+(w+w2)/4;g.fillStyle='#ffd93b';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?26:64;g[i?'lineTo':'moveTo'](cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.closePath();g.fill();g.lineWidth=5;g.strokeStyle=DENM;g.stroke();
 L(g,0,-560,-190,-6,5,'rgba(20,20,20,.7)');L(g,0,-560,210,-6,5,'rgba(20,20,20,.7)');g.restore()}
function dich(g,x,y,s,t){const ink=window.__inkDich;g.save();g.translate(x,y);g.scale(s,s);const rung=Math.sin(t*22+x)*4;
 P(g,'M-96 0Q-110 -190 -52 -252L66 -252Q118 -180 104 0Z',ink?'#c9c2ae':'#6e6450',8);P(g,'M-52 -252L66 -252L60 -150L-44 -150Z',ink?'#cfc9b8':'#7d7260',0);for(let i=0;i<3;i++)E(g,6,-210+i*44,6,6,'#2a251c');P(g,'M-70 -120L40 -120L44 -60L-66 -60Z','#5d5544',5);
 P(g,'M-52 -252L66 -252L54 -196L-38 -196Z','#76704a',5);
 L(g,-70,-220,-128,-330+rung,36,ink?'#b8b09a':'#8a8558');L(g,84,-220,138,-326-rung,36,ink?'#b8b09a':'#8a8558'); // tay om dau
 E(g,-134,-338+rung,24,20,DA,6);E(g,144,-334-rung,24,20,DA,6);
 E(g,4,-318,72,80,DA,8);E(g,-30,-330,11,14,'#fff',5);E(g,38,-330,11,14,'#fff',5);E(g,-28,-326,5,7,DENM);E(g,40,-326,5,7,DENM);
 P(g,'M-52 -366L-14 -350',0,8);P(g,'M58 -366L22 -350',0,8);
 E(g,4,-268,26,33,'#6e1f14',7);P(g,'M-18 -292L26 -292L22 -276L-14 -276Z','#fff',4);E(g,4,-250,14,12,'#c85a4a');P(g,'M-44 -300Q-30 -292 -40 -282',0,4);P(g,'M52 -300Q38 -292 48 -282',0,4);
 P(g,'M-88 -366Q-80 -428 4 -434Q84 -430 90 -364Q92 -340 58 -340L-56 -340Q-90 -344 -88 -366Z',ink?'#2a2a26':'#5c5838',8);P(g,'M-88 -362Q4 -338 90 -360L88 -342Q4 -320 -86 -344Z',ink?'#141410':'#4a4630',5); // mu sat
 for(let i=0;i<4;i++){const k=(t*1.6+i/4+x/900)%1;E(g,86+k*36,-392+k*120,8,12,'#bfe3f5',3)} // mo hoi
 g.restore()}
function canhKeo(g,t,u){troi(g,'#7d9db0','#d8cfa4');nui(g,520,380,'#6d8aa0',1);nui(g,600,330,'#527a5c',2);nui(g,680,240,'#3c5c38',7);
 for(let i=0;i<9;i++)cay(g,90+i*230,640-(i%3)*36,.9+(i%3)*.25,'#2e4d26');
 datDoc(g);const tien=mem(u)*130;
 E(g,330+tien,1030-tien*.28,420,50,'rgba(40,26,12,.5)');phao(g,360+tien,760-tien*.28,1.18,t);tmWash(g,'#7a5a30',10,500,1080,.08);
 day(g,700+tien,720-tien*.28,1500,620);day(g,660+tien,860-tien*.28,1460,760);
 boDoi(g,1180,960,1.18,t,1,'gong');boDoi(g,1520,900,1.02,t+.55,1,'gong');trung(g,880,980,1.05,t);
 boDoi(g,180+tien,1060,.82,t+1.1,1,'gong');
 for(let i=0;i<14;i++){const k=(t*1.3+i/14)%1;E(g,300+tien-k*260,960-k*90,20+k*26,13+k*16,'rgba(122,92,54,.55)')}}
function canhDao(g,t,u){troi(g,'#7d9db0','#d8cfa4');nui(g,500,340,'#6d8aa0',3);nui(g,580,300,'#527a5c',4);nui(g,660,220,'#3c5c38',9);
 for(let i=0;i<8;i++)cay(g,120+i*250,620,.95,'#29471f');
 P(g,'M-40 1080L-40 760Q960 660 1960 760L1960 1080Z','#7a5c36',0);
 P(g,'M240 1080L420 820L1500 820L1720 1080Z','#4a3419',8); // hao sau
 P(g,'M420 820L1500 820L1430 1080L520 1080Z','#33240f',0);
 baoCat(g,800);
 const vung=Math.sin(t*3.6);
 boDoi(g,700,940,1.15,t,1,'gong');boDoi(g,1260,930,1.08,t+1.4,-1,'gong');
 g.save();g.translate(980,700);g.rotate(.8+vung*.55);L(g,0,0,0,300,20,'#8a5a2b');P(g,'M-58 292L58 292L34 430Q0 462 -34 430Z','#3d4148',8);g.restore();
 for(let i=0;i<18;i++){const k=(t*1.9+i/18)%1;E(g,980-k*560,760-Math.sin(k*Math.PI)*330,13+(i%4)*4,11,'#6b4e2a')}
 P(g,'M120 1080Q300 900 520 940L560 1080Z','#8f7346',7);P(g,'M1400 1080Q1620 900 1840 950L1880 1080Z','#8f7346',7);
 trung(g,360,980,1.0,t,0)}
function canhDich(g,t,u){window.__inkDich=1;troi(g,'#fbf8ee','#efe9d6');nui(g,600,260,'#b9b29a',3);
 // thap canh + co nhu mau trang den
 P(g,'M120 620L150 380L230 380L260 620Z','#e8e2d0',7);P(g,'M105 380L275 380L240 320L140 320Z',DENM,0);E(g,190,430,26,32,'#fff',6);
 for(const px of[330,1640]){L(g,px,640,px+26,400,13,DENM);for(let i=0;i<7;i++){const a=-2.6+i*.42;g.strokeStyle=DENM;g.lineWidth=8;g.beginPath();g.moveTo(px+26,400);g.quadraticCurveTo(px+26+Math.cos(a)*130,400+Math.sin(a)*90,px+26+Math.cos(a)*210,400+Math.sin(a)*130+50);g.stroke()}}
 for(const[x,y,s]of[[260,430,1],[760,360,.8],[1330,420,.9],[1720,330,.7]]){g.save();g.translate(x,y);g.scale(s,s);P(g,'M-150 0L150 -26L190 0L40 18L90 62L10 40L-90 58L-40 14Z',DENM,0);g.restore()}
 for(let i=0;i<7;i++){const x=140+i*280;L(g,x,760,x+40,560,9,'#141410');for(let j=0;j<5;j++)L(g,x+8+j*7,720-j*36,x+44+j*7,700-j*36,5,'#141410')} // hang rao
 P(g,'M-40 1080L-40 820Q960 740 1960 820L1960 1080Z','#8a7f63',0);baoCat(g,1010);
 dich(g,380,1060,1.25,t);dich(g,960,1080,1.42,t+2);dich(g,1540,1060,1.2,t+4);dich(g,680,950,.85,t+1);dich(g,1260,945,.82,t+3);window.__inkDich=0;tmHat(g,160,200,1080,'rgba(20,18,12,.16)');
 for(let i=0;i<10;i++){const k=(t*2.2+i/10)%1;E(g,180+i*180,300+k*420,7,22,'rgba(20,20,20,.75)',0,.5)}}
function canhCo(g,t,u){troi(g,'#8fb6c9','#f0d9a8');nui(g,600,380,'#5d7d5a',5);nui(g,700,260,'#44663f',11);
 P(g,'M-40 1080L-40 980Q620 520 1180 500Q1680 540 1960 900L1960 1080Z','#6d7f42',0);
 P(g,'M-40 1080L-40 1020Q700 640 1250 620L1960 980L1960 1080Z','#7a5c36',0);
 baoCat(g,990);
 coDo(g,1120,700,.92,t);
 boDoi(g,700,960,1.12,t,1,'ho');boDoi(g,1480,940,1.05,t+1,-1,'ho');trung(g,960,990,1.0,t,0);
 for(let i=0;i<3;i++)boDoi(g,300+i*210,1020,.66,t+i*.7,1,'ho');
 for(let i=0;i<5;i++){const k=(t*.25+i/5)%1;g.globalAlpha=.3*(1-k);E(g,420+i*260,760-k*300,46+k*80,34+k*56,'#6a6a66')}g.globalAlpha=1}
function canhKet(g,t,u){const q=G.createLinearGradient(0,0,0,1080);q.addColorStop(0,'#4a4a72');q.addColorStop(.55,'#c97a6a');q.addColorStop(1,'#e8b07a');g.fillStyle=q;g.fillRect(0,0,1920,1080);
 E(g,1560,300,86,86,'#f4c95d');nui(g,700,360,'#4a5a52',6);nui(g,800,240,'#33463a',12);
 P(g,'M-40 1080L-40 960Q800 700 1960 860L1960 1080Z','#3d4a34',0);
 P(g,'M520 1080L760 880L1240 880L1480 1080Z','#5a5a52',8); // noc ham be tong
 coDo(g,900,900,1.35,t);tmWash(g,'#e88a5a',12,0,700,.12);
 trung(g,430,1040,1.25,t,0);boDoi(g,1520,1040,1.3,t,-1,'cuoi')}
function veMau(t,ng){NG=ng;VU=0;W=ng?1920:1080;H=ng?1080:1920;const g=G;g.resetTransform();g.globalAlpha=1;
 g.fillStyle='#1c1a16';g.fillRect(0,0,W,H);
 const k=TL.T?kep(t/TL.T):0;let canh,u;
 if(k<.22){canh=canhKeo;u=k/.22}else if(k<.44){canh=canhDao;u=(k-.22)/.22}else if(k<.63){canh=canhDich;u=(k-.44)/.19}else if(k<.82){canh=canhCo;u=(k-.63)/.19}else{canh=canhKet;u=(k-.82)/.18}
 g.save();
 if(ng){const z=(canh===canhKet?1.02:1.14)+.04*mem(u);g.translate(960,600);g.scale(z,z);g.translate(-960+Math.sin(u*Math.PI)*-24,-640)}
 else{g.translate(0,420);g.scale(1080/1920,1080/1920)}
 canh(g,t,u);tmHat(g,90,0,1080,'rgba(40,30,16,.07)');tmWash(g,'#f2d8a0',8,0,1080,.05);g.restore();
 if(!ng){vien(g,'TEST MẪU ĐIỆN BIÊN',540,210,64,'#ffd93b',18);vien(g,'xem bản ngang cho giống mẫu',540,1730,44,'#fff',12)}
 phude(t)}
ve=function(t,ng){if(KB&&/^Test mẫu/.test(KB.ten||''))return veMau(t,ng);return veGoc(t,ng)};
})();

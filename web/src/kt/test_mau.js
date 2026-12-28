// TEST ONLY: ve lai giong phim mau Dien Bien Phu (chi khi ten phim bat dau "Test mau").
// Khong dung cho kho/phim that. Tu ve bang ma, khong chep khung/anh mau.
(function(){
const veGoc = ve;
const OLIVE='#6b7a3a', OLIVE2='#55652e', OLIVE3='#7d8c46', DA='#f2e3c8', DENM='#141210';
function P(g,d,f,w=6,s=DENM){const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(w){g.lineWidth=w;g.strokeStyle=s;g.lineJoin=g.lineCap='round';g.stroke(p)}}
function E(g,x,y,a,b,f,w=0,r=0){g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);if(f){g.fillStyle=f;g.fill()}if(w){g.lineWidth=w;g.strokeStyle=DENM;g.stroke()}}
function L(g,x0,y0,x1,y1,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
function troi(g,c1,c2){const q=g.createLinearGradient(0,0,0,1080);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fillRect(0,0,1920,1080)}
function nui(g,y,cao,mau,hat){g.fillStyle=mau;g.beginPath();g.moveTo(-40,y);for(let x=-40;x<=1960;x+=160){g.quadraticCurveTo(x+80,y-cao*(.6+.4*Math.abs(Math.sin(x*.004+hat))),x+160,y-cao*.25*Math.abs(Math.cos(x*.003+hat)))}g.lineTo(1960,1080);g.lineTo(-40,1080);g.closePath();g.fill();
 g.strokeStyle='rgba(20,40,20,.25)';g.lineWidth=3;for(let i=0;i<70;i++){const x=(i*173+hat*97)%1920,yy=y-((i*61)%Math.max(60,cao*.7));g.beginPath();g.moveTo(x,yy);g.lineTo(x+14,yy-26);g.stroke()}}
function cay(g,x,y,s,mau='#2e4d26'){L(g,x,y,x,y-70*s,10*s,'#4a3520');for(const[dx,dy,r]of[[0,-120,62],[-48,-88,44],[48,-88,46],[0,-70,52]])E(g,x+dx*s,y+dy*s,r*s,r*.82*s,mau,4)}
function datDoc(g){ // doc dat nau nhu mau: vet banh, da, co
 P(g,'M-40 1080L-40 820Q700 560 1960 430L1960 1080Z','#8a6a42',0);
 P(g,'M-40 1080L-40 900Q760 640 1960 540L1960 1080Z','#75572f',0);
 g.strokeStyle='rgba(60,40,18,.5)';g.lineWidth=7;for(let i=0;i<26;i++){const x=i*83%1920,y=640+((i*137)%400)-x*.12;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+70,y-14,x+150,y-30);g.stroke()}
 for(let i=0;i<90;i++){const x=(i*211)%1920,y=600+((i*149)%460)-x*.1;E(g,x,y,7+(i%5)*3,5+(i%3)*2,i%3?'#6b4e2a':'#9a7c50')}
 g.strokeStyle='#4d6b2f';g.lineWidth=4;for(let i=0;i<80;i++){const x=(i*167)%1920,y=560+((i*113)%480)-x*.1;g.beginPath();g.moveTo(x,y);g.lineTo(x-6,y-22);g.moveTo(x+8,y);g.lineTo(x+16,y-20);g.stroke()}}
function phao(g,x,y,s,t){ // phao lon: banh nan hoa, lop gai, nong, khien, cang
 g.save();g.translate(x,y);g.scale(s,s);
 P(g,'M60 60L560 190L600 250L120 150Z','#4c5a2a',7); // cang keo dai
 P(g,'M120 90L520 210L545 245L150 150Z','#5d6d33',5);
 const quay=t*1.5;
 E(g,0,0,215,215,'#3a4423',10);E(g,0,0,178,178,'#66743c',8);
 for(let i=0;i<28;i++){const a=i/28*TAU+quay;L(g,Math.cos(a)*196,Math.sin(a)*196,Math.cos(a)*222,Math.sin(a)*222,17,'#2c3319')}
 for(let i=0;i<12;i++){const a=i/12*TAU+quay;L(g,0,0,Math.cos(a)*168,Math.sin(a)*168,15,'#2e381c')}
 E(g,0,0,52,52,'#78864a',8);E(g,0,0,20,20,'#39431f',6);
 P(g,'M-40 -215Q150 -300 190 -120L120 60L-90 40Q-110 -120 -40 -215Z','#5d6d33',8); // khien
 P(g,'M-10 -200Q110 -260 150 -130L110 20L-50 10Q-60 -110 -10 -200Z','#6d7f3e',5);
 g.save();g.translate(60,-150);g.rotate(-.62);P(g,'M0 -42L560 -30L575 28L0 44Z','#55652e',8);P(g,'M0 -42L560 -30L562 -8L0 -14Z','#718243',0);E(g,572,0,20,32,'#222a12',7);E(g,572,0,10,18,'#0d1006');for(const dx of[120,300,470])P(g,`M${dx} -46L${dx+26} -45L${dx+26} 42L${dx} 44Z`,'#46541f',5);g.restore();
 for(let i=0;i<16;i++)E(g,-160+(i*67)%420,-180+(i*41)%300,5,4,'rgba(30,40,15,.6)');
 g.restore()}
function day(g,x0,y0,x1,y1){L(g,x0,y0,x1,y1,13,'#8a6f45');g.strokeStyle='#5f4a2a';g.lineWidth=4;const n=26;for(let i=0;i<n;i++){const k=i/n,x=x0+(x1-x0)*k,y=y0+(y1-y0)*k;g.beginPath();g.moveTo(x-8,y-8);g.lineTo(x+8,y+8);g.stroke()}}
function boDoi(g,x,y,s,t,lat=1,mat='gong'){ // bo doi mu coi, nga nguoi keo day
 g.save();g.translate(x,y);g.scale(lat*s,s);const buoc=Math.sin(t*5.2),nga=.42+Math.sin(t*5.2)*.05;
 L(g,-8,-150,-70-buoc*46,-8,34,OLIVE2);L(g,14,-150,66+buoc*46,-8,34,OLIVE); // chan buoc
 P(g,`M${-96-buoc*46} -16L${-34-buoc*46} -16L${-30-buoc*46} 2L${-104-buoc*46} 2Z`,'#3a2e1c',6);
 P(g,`M${44+buoc*46} -16L${106+buoc*46} -16L${112+buoc*46} 2L${38+buoc*46} 2Z`,'#3a2e1c',6);
 g.save();g.translate(0,-150);g.rotate(nga);
 P(g,'M-52 0Q-58 -150 -30 -205L58 -205Q82 -120 62 0Q0 22 -52 0Z',OLIVE,7); // than ao
 P(g,'M-52 -60L64 -60L62 -18L-50 -18Z','#4c5a2a',5); // that lung
 P(g,'M-18 -205L22 -205L8 -150L-8 -150Z','#7d8c46',4); // co ao
 for(let i=0;i<4;i++)E(g,4,-140+i*34,5,5,'#2e381c');
 P(g,'M-46 -190Q-90 -90 -70 -10L-34 -16Q-44 -100 -24 -180Z',OLIVE2,6); // tay sau
 L(g,34,-182,150,-128+Math.sin(t*5.2)*10,30,OLIVE);L(g,20,-150,142,-84-Math.sin(t*5.2)*10,28,OLIVE2); // hai tay bam day truoc
 E(g,158,-126+Math.sin(t*5.2)*10,20,17,DA,6);E(g,150,-82-Math.sin(t*5.2)*10,19,16,DA,6);
 g.translate(26,-238); // dau nghieng
 E(g,0,0,54,60,DA,7);P(g,'M44 -6Q66 4 50 18Q40 22 36 10Z',DA,5); // mui
 E(g,24,-12,7,9,DENM); // mat
 if(mat==='gong'){P(g,'M8 -34L42 -24',0,7);P(g,'M18 34Q36 26 48 36',0,6);for(let i=0;i<3;i++)L(g,24+i*9,32,24+i*9,42,3,'#fff')}
 else if(mat==='ho'){E(g,32,30,15,19,'#7a2418',6);E(g,32,38,9,8,'#c85a4a')}
 else P(g,'M16 32Q34 44 50 30',0,6);
 E(g,-34,2,13,17,DA,5); // tai
 P(g,'M-78 -34Q0 -108 84 -30Q88 -12 60 -10L-58 -12Q-84 -16 -78 -34Z','#77854a',7); // mu coi
 P(g,'M-58 -44Q0 -96 62 -40Q0 -66 -58 -44Z','#8b9a58',4);
 g.restore();g.restore();g.restore()}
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
function baoCat(g,y){for(let r=0;r<3;r++)for(let x=-60+r*130;x<1980;x+=260){P(g,`M${x-135} ${y+r*74}Q${x-138} ${y-58+r*74} ${x-55} ${y-66+r*74}L${x+60} ${y-66+r*74}Q${x+138} ${y-56+r*74} ${x+135} ${y+r*74}Q${x} ${y+34+r*74} ${x-135} ${y+r*74}Z`,r%2?'#8f7c55':'#a38d60',7)}}
function coDo(g,x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);L(g,0,0,0,-560,13,'#2c2c2c');
 const w=Math.sin(t*3.4)*26,w2=Math.sin(t*3.4+1.2)*38;
 P(g,`M0 -560Q180 ${-600+w} 360 ${-552+w2}Q190 ${-486+w} 0 -440Z`,'#d81e26',8);
 const cx=168,cy=-512+(w+w2)/4;g.fillStyle='#ffd93b';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?26:64;g[i?'lineTo':'moveTo'](cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.closePath();g.fill();g.lineWidth=5;g.strokeStyle=DENM;g.stroke();
 L(g,0,-560,-190,-6,5,'rgba(20,20,20,.7)');L(g,0,-560,210,-6,5,'rgba(20,20,20,.7)');g.restore()}
function dich(g,x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);const rung=Math.sin(t*22+x)*4;
 P(g,'M-96 0Q-110 -190 -52 -252L66 -252Q118 -180 104 0Z','#8a8558',8);
 P(g,'M-52 -252L66 -252L54 -196L-38 -196Z','#76704a',5);
 L(g,-70,-220,-128,-330+rung,36,'#8a8558');L(g,84,-220,138,-326-rung,36,'#8a8558'); // tay om dau
 E(g,-134,-338+rung,24,20,DA,6);E(g,144,-334-rung,24,20,DA,6);
 E(g,4,-318,72,80,DA,8);E(g,-30,-330,11,14,'#fff',5);E(g,38,-330,11,14,'#fff',5);E(g,-28,-326,5,7,DENM);E(g,40,-326,5,7,DENM);
 P(g,'M-52 -366L-14 -350',0,8);P(g,'M58 -366L22 -350',0,8);
 E(g,4,-268,24,30,'#6e1f14',7);E(g,4,-252,14,12,'#c85a4a');
 P(g,'M-84 -372Q4 -440 92 -368Q96 -344 62 -342L-58 -342Q-90 -348 -84 -372Z','#5c5838',8); // mu sat
 for(let i=0;i<4;i++){const k=(t*1.6+i/4+x/900)%1;E(g,86+k*36,-392+k*120,8,12,'#bfe3f5',3)} // mo hoi
 g.restore()}
function canhKeo(g,t,u){troi(g,'#9db8a4','#e6ddba');nui(g,560,330,'#5d7d5a',2);nui(g,660,250,'#44663f',7);
 for(let i=0;i<9;i++)cay(g,90+i*230,640-(i%3)*36,.9+(i%3)*.25,'#2e4d26');
 datDoc(g);const tien=mem(u)*130;
 phao(g,430+tien,760-tien*.28,1.12,t);
 day(g,760+tien,690-tien*.28,1230,700);day(g,740+tien,790-tien*.28,1200,810);
 boDoi(g,1240,880,1.05,t,1,'gong');boDoi(g,1470,830,.92,t+.55,1,'gong');trung(g,1045,905,.82,t);
 boDoi(g,300+tien,1010,.8,t+1.1,1,'gong');
 for(let i=0;i<14;i++){const k=(t*1.3+i/14)%1;E(g,300+tien-k*260,960-k*90,20+k*26,13+k*16,'rgba(122,92,54,.55)')}}
function canhDao(g,t,u){troi(g,'#a8bfa5','#e8dfc0');nui(g,540,300,'#5d7d5a',4);nui(g,650,220,'#3f6038',9);
 for(let i=0;i<8;i++)cay(g,120+i*250,620,.95,'#29471f');
 P(g,'M-40 1080L-40 760Q960 660 1960 760L1960 1080Z','#7a5c36',0);
 P(g,'M240 1080L420 820L1500 820L1720 1080Z','#4a3419',8); // hao sau
 P(g,'M420 820L1500 820L1430 1080L520 1080Z','#33240f',0);
 baoCat(g,800);
 const vung=Math.sin(t*3.6);
 boDoi(g,760,860,1.0,t,1,'gong');boDoi(g,1180,850,.94,t+1.4,-1,'gong');
 g.save();g.translate(980,700);g.rotate(.8+vung*.55);L(g,0,0,0,300,20,'#8a5a2b');P(g,'M-58 292L58 292L34 430Q0 462 -34 430Z','#3d4148',8);g.restore();
 for(let i=0;i<18;i++){const k=(t*1.9+i/18)%1;E(g,980-k*560,760-Math.sin(k*Math.PI)*330,13+(i%4)*4,11,'#6b4e2a')}
 P(g,'M120 1080Q300 900 520 940L560 1080Z','#8f7346',7);P(g,'M1400 1080Q1620 900 1840 950L1880 1080Z','#8f7346',7);
 trung(g,420,930,.78,t,0)}
function canhDich(g,t,u){troi(g,'#d8d2b8','#f2ecd8');nui(g,600,260,'#8a8a68',3);
 for(const[x,y,s]of[[260,430,1],[760,360,.8],[1330,420,.9],[1720,330,.7]]){g.save();g.translate(x,y);g.scale(s,s);P(g,'M-150 0L150 -26L190 0L40 18L90 62L10 40L-90 58L-40 14Z',DENM,0);g.restore()}
 for(let i=0;i<7;i++){const x=140+i*280;L(g,x,760,x+40,560,9,'#4a4630');for(let j=0;j<5;j++)L(g,x+8+j*7,720-j*36,x+44+j*7,700-j*36,5,'#4a4630')} // hang rao
 P(g,'M-40 1080L-40 820Q960 740 1960 820L1960 1080Z','#7d744e',0);baoCat(g,1010);
 dich(g,430,1010,1.05,t);dich(g,960,1040,1.18,t+2);dich(g,1490,1010,1.0,t+4);dich(g,720,920,.72,t+1);dich(g,1240,915,.7,t+3);
 for(let i=0;i<10;i++){const k=(t*2.2+i/10)%1;E(g,180+i*180,300+k*420,7,22,'rgba(20,20,20,.75)',0,.5)}}
function canhCo(g,t,u){troi(g,'#8fb6c9','#f0d9a8');nui(g,600,380,'#5d7d5a',5);nui(g,700,260,'#44663f',11);
 P(g,'M-40 1080L-40 980Q620 520 1180 500Q1680 540 1960 900L1960 1080Z','#6d7f42',0);
 P(g,'M-40 1080L-40 1020Q700 640 1250 620L1960 980L1960 1080Z','#7a5c36',0);
 baoCat(g,990);
 coDo(g,1180,640,1.05,t);
 boDoi(g,760,900,1.0,t,1,'ho');boDoi(g,1420,880,.95,t+1,-1,'ho');trung(g,980,950,.85,t,0);
 for(let i=0;i<6;i++)boDoi(g,240+i*150,1010,.62,t+i*.7,1,'ho');
 for(let i=0;i<5;i++){const k=(t*.25+i/5)%1;g.globalAlpha=.3*(1-k);E(g,420+i*260,760-k*300,46+k*80,34+k*56,'#6a6a66')}g.globalAlpha=1}
function canhKet(g,t,u){const q=G.createLinearGradient(0,0,0,1080);q.addColorStop(0,'#4a4a72');q.addColorStop(.55,'#c97a6a');q.addColorStop(1,'#e8b07a');g.fillStyle=q;g.fillRect(0,0,1920,1080);
 E(g,1560,300,86,86,'#f4c95d');nui(g,700,360,'#4a5a52',6);nui(g,800,240,'#33463a',12);
 P(g,'M-40 1080L-40 960Q800 700 1960 860L1960 1080Z','#3d4a34',0);
 P(g,'M520 1080L760 880L1240 880L1480 1080Z','#5a5a52',8); // noc ham be tong
 coDo(g,1010,900,1.25,t);
 trung(g,620,1010,.8,t,0);boDoi(g,1420,1000,.92,t, -1,'cuoi')}
function veMau(t,ng){NG=ng;VU=0;W=ng?1920:1080;H=ng?1080:1920;const g=G;g.resetTransform();g.globalAlpha=1;
 g.fillStyle='#1c1a16';g.fillRect(0,0,W,H);
 const k=TL.T?kep(t/TL.T):0;let canh,u;
 if(k<.22){canh=canhKeo;u=k/.22}else if(k<.44){canh=canhDao;u=(k-.22)/.22}else if(k<.63){canh=canhDich;u=(k-.44)/.19}else if(k<.82){canh=canhCo;u=(k-.63)/.19}else{canh=canhKet;u=(k-.82)/.18}
 g.save();
 if(ng){const z=1+.05*mem(u);g.translate(960,540);g.scale(z,z);g.translate(-960+Math.sin(u*Math.PI)*-30,-540)}
 else{g.translate(0,420);g.scale(1080/1920,1080/1920)}
 canh(g,t,u);g.restore();
 if(!ng){vien(g,'TEST MẪU ĐIỆN BIÊN',540,210,64,'#ffd93b',18);vien(g,'xem bản ngang cho giống mẫu',540,1730,44,'#fff',12)}
 phude(t)}
ve=function(t,ng){if(KB&&/^Test mẫu/.test(KB.ten||''))return veMau(t,ng);return veGoc(t,ng)};
})();

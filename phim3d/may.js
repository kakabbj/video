
import * as THREE from 'three';
// Máy cảnh Phim 3D by thb.id.vn — phố Việt dựng bằng code (Three.js).
// Dùng chung: xem trước trong trình duyệt (WebGL GPU thiết bị) và máy dựng GitHub (headless).
export const KY_THUAT=[['noise','1 · Procedural Noise'],['normal','2 · Normal Map'],['roughness','3 · Roughness Map'],
 ['ao','4 · Ambient Occlusion'],['hdri','5 · HDRI Sky'],['shadow','6 · Soft Shadow'],['reflection','7 · Planar Reflection'],
 ['sss','8 · Subsurface Scattering'],['particles','9 · Particles'],['volumetric','10 · Volumetric Light'],
 ['blur','11 · Motion Blur'],['grading','12 · Color Grading']];
export function taoMay(gl,comp,opts0={}){
const opts=Object.assign({canh:'dem',tocDo:1,gocMay:'tu_dong',drift:true,hud:true,khung:'doc',
 chatLuong:'vua',cheDo:'phim',tieuDe:'Phố Việt 3D',kichBan:[],thoiLuongCau:[],assetBase:'assets/',
 kyThuat:Object.fromEntries(KY_THUAT.map(([k])=>[k,true]))},opts0);
let W=810,H=1440,CW=1080,CH=1920;
const SPEED0=16.5;let SPEED=SPEED0*opts.tocDo;
const cx=comp.getContext('2d');
let maySan=false;
function tinhCo(){const ngang=opts.khung==='ngang';CW=ngang?1920:1080;CH=ngang?1080:1920;
 const q={thap:.5,vua:.75,cao:1}[opts.chatLuong]||.75;
 W=Math.round(CW*q/2)*2;H=Math.round(CH*q/2)*2;
 comp.width=CW;comp.height=CH;gl.width=W;gl.height=H;
 if(maySan){renderer.setSize(W,H,false);
  camera.aspect=CW/CH;camera.updateProjectionMatrix();
  const sh={thap:256,vua:384,cao:512}[opts.chatLuong]||384;
  if(sun.shadow.mapSize.x!==sh){sun.shadow.mapSize.set(sh,sh);
   if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
  reflRT.setSize(Math.round(W/3),Math.round(H/3));
  spray.geometry.setDrawRange(0,opts.chatLuong==='thap'?160:420);
  leaves.geometry.setDrawRange(0,opts.chatLuong==='thap'?70:170);
  smokes.forEach((sp,i)=>sp.userData.an=opts.chatLuong==='thap'&&i>=28);
  renderer.shadowMap.needsUpdate=true}}
function thoiLuong(){if(opts.cheDo==='khoe')return 24;
 const cau=opts.kichBan.filter(x=>String(x).trim());
 if(opts.thoiLuongCau&&opts.thoiLuongCau.length===cau.length)
  return Math.max(6,opts.thoiLuongCau.reduce((a,b)=>a+b,0)+1.2);
 return Math.max(10,cau.length*3.4+2)}
const renderer=new THREE.WebGLRenderer({canvas:gl,antialias:false,preserveDrawingBuffer:true});
tinhCo();renderer.setSize(W,H,false);renderer.setPixelRatio(1);
renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=THREE.VSMShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.localClippingEnabled=true;
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x3d2c4e,55,190);
const camera=new THREE.PerspectiveCamera(68,CW/CH,.1,400); // 25mm góc rộng kiểu video 2
const rnd=(s=>()=>((s=(s*16807)%2147483647)/2147483647))(1234567);
const R=(a,b)=>a+rnd()*(b-a);
/* ---------- texture sinh bằng code ---------- */
function cnv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
function noiseOn(g,w,h,n,cols,s0,s1,a0,a1){for(let i=0;i<n;i++){g.globalAlpha=R(a0,a1);g.fillStyle=cols[(rnd()*cols.length)|0];
 const s=R(s0,s1);g.beginPath();g.ellipse(rnd()*w,rnd()*h,s,s*R(.3,1),rnd()*3,0,7);g.fill()}g.globalAlpha=1}
function tex(c,rx=1,ry=1){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);
 t.anisotropy=4;t.colorSpace=THREE.SRGBColorSpace;return t}
// 1 Procedural Noise + heightmap vết nứt -> 2 Normal Map, 3 Roughness Map
const [ac,ag]=cnv(512,512);ag.fillStyle='#34363c';ag.fillRect(0,0,512,512);
noiseOn(ag,512,512,5200,['#2e3036','#383b42','#3e424a','#33353c'],.8,3.6,.06,.18);
noiseOn(ag,512,512,16000,['#23252b','#6d717c','#4c5058'],.4,1.3,.18,.55);
const [hc,hg]=cnv(512,512);hg.fillStyle='#808080';hg.fillRect(0,0,512,512);
noiseOn(hg,512,512,2200,['#747474','#8c8c8c','#666666','#9a9a9a'],1.5,10,.14,.4);
hg.strokeStyle='#1a1a1a';hg.lineCap='round';
for(let i=0;i<20;i++){let x=rnd()*512,y=rnd()*512;hg.lineWidth=R(.8,2);hg.beginPath();hg.moveTo(x,y);
 for(let j=0;j<9;j++){x+=R(-46,46);y+=R(-46,46);hg.lineTo(x,y)}hg.stroke();
 ag.strokeStyle='rgba(12,12,14,.7)';ag.lineWidth=1.2;ag.stroke();}
for(let i=0;i<40;i++){hg.fillStyle='#2c2c2c';hg.beginPath();hg.ellipse(rnd()*512,rnd()*512,R(4,18),R(3,9),rnd()*3,0,7);hg.fill()}
function normalFromHeight(src,strength){const w=src.width,h=src.height,sd=src.getContext('2d').getImageData(0,0,w,h).data;
 const[c,g]=cnv(w,h),out=g.createImageData(w,h),hv=(x,y)=>sd[(((y+h)%h)*w+((x+w)%w))*4]/255;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(hv(x-1,y)-hv(x+1,y))*strength,dy=(hv(x,y+1)-hv(x,y-1))*strength;
  const inv=1/Math.hypot(dx,dy,1),o=(y*w+x)*4;out.data[o]=(dx*inv*.5+.5)*255;out.data[o+1]=(dy*inv*.5+.5)*255;
  out.data[o+2]=(inv*.5+.5)*255;out.data[o+3]=255}g.putImageData(out,0,0);return c}
const [rc,rg]=cnv(512,512);rg.fillStyle='#686868';rg.fillRect(0,0,512,512); // ướt toàn làn: nhám nền thấp
noiseOn(rg,512,512,110,['#484848','#525252','#404040'],14,56,.22,.45); // loang ướt đậm = bóng gương
noiseOn(rg,512,512,260,['#7a7a7a','#8c8c8c'],6,30,.25,.5); // vệt khô ít
const roadMap=tex(ac,6,92),roadNor=tex(normalFromHeight(hc,.85),6,92),roadRgh=tex(rc,2,30);
roadNor.colorSpace=THREE.NoColorSpace;roadRgh.colorSpace=THREE.NoColorSpace;
const [sc,sg]=cnv(256,256);sg.fillStyle='#9a8d7c';sg.fillRect(0,0,256,256);
noiseOn(sg,256,256,1200,['#877a68','#a99a86','#776a58'],2,16,.2,.55);
sg.strokeStyle='rgba(60,52,42,.8)';sg.lineWidth=4;
for(let i=0;i<=4;i++){sg.beginPath();sg.moveTo(i*64,0);sg.lineTo(i*64,256);sg.stroke();
 sg.beginPath();sg.moveTo(0,i*64);sg.lineTo(256,i*64);sg.stroke()}
const walkMap=tex(sc,2,60);
function signTex(txt,bg,fg){const[c,g]=cnv(512,128);g.fillStyle=bg;g.fillRect(0,0,512,128);
 g.strokeStyle=fg;g.lineWidth=7;g.strokeRect(9,9,494,110);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
 g.font='900 62px "Noto Sans","DejaVu Sans",sans-serif';g.fillText(txt,256,68);return tex(c)}
function facadeTex(base,win){const[c,g]=cnv(256,384);g.fillStyle=base;g.fillRect(0,0,256,384);
 noiseOn(g,256,384,500,[base,'rgba(0,0,0,.14)','rgba(255,255,255,.12)'],3,20,.15,.4);
 for(let r=0;r<4;r++)for(let col=0;col<3;col++){const x=24+col*76,y=26+r*88;
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-4,y-4,56,68);g.fillStyle=win;g.fillRect(x,y,48,60);
  g.fillStyle='rgba(255,230,180,.75)';if(rnd()<.45)g.fillRect(x+5,y+6,17,24);
  g.fillStyle='rgba(40,36,34,.9)';g.fillRect(x-6,y+64,60,7);
  for(let b=0;b<7;b++)g.fillRect(x-4+b*9,y+52,3,14)}
 return tex(c)}
function blobTex(){const[c,g]=cnv(256,256),gr=g.createRadialGradient(128,128,8,128,128,126);
 gr.addColorStop(0,'rgba(0,0,0,.82)');gr.addColorStop(.62,'rgba(0,0,0,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=gr;g.fillRect(0,0,256,256);return tex(c)}
function gradTex(){const[c,g]=cnv(64,256),gr=g.createLinearGradient(0,0,0,256);
 gr.addColorStop(0,'rgba(255,214,150,0)');gr.addColorStop(.35,'rgba(255,214,150,.55)');
 gr.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=gr;g.fillRect(0,0,64,256);return tex(c)}
function flagTex(){const[c,g]=cnv(256,170);g.fillStyle='#da251d';g.fillRect(0,0,256,170);g.fillStyle='#ffde00';
 g.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*4*Math.PI/5,x=128+Math.cos(a)*46,y=85+Math.sin(a)*46;
  i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.fill();return tex(c)}
const blob=blobTex(),shaftTex=gradTex(),flagT=flagTex();
const reflRT=new THREE.WebGLRenderTarget(270,480);
const reflUni={tRefl:{value:reflRT.texture},uTexMat:{value:new THREE.Matrix4()},uOn:{value:1}};
/* ---------- bầu trời + 5 HDRI (env procedural qua PMREM) ---------- */
const skyUni={top:{value:new THREE.Color(0x16224a)},mid:{value:new THREE.Color(0x6e3f66)},
 bot:{value:new THREE.Color(0xd97a4a)},sunDir:{value:new THREE.Vector3(-.45,.20,-1).normalize()}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(260,32,18),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,
 uniforms:skyUni,vertexShader:'varying vec3 vW;void main(){vW=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 vW;uniform vec3 top,mid,bot,sunDir;void main(){float h=clamp(vW.y,-.1,1.);
  vec3 c=mix(bot,mid,smoothstep(0.,.12,h));c=mix(c,top,smoothstep(.10,.45,h));
  float s=max(dot(vW,sunDir),0.);c+=vec3(1.,.62,.3)*pow(s,160.)*1.5+vec3(1.,.78,.5)*pow(s,10.)*.30;
  gl_FragColor=vec4(c,1.);}`}));
scene.add(sky);
{const es=new THREE.Scene();const em=new THREE.Mesh(new THREE.SphereGeometry(50,24,14),
 new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:skyUni,
  vertexShader:sky.material.vertexShader,fragmentShader:sky.material.fragmentShader}));es.add(em);
 const ground=new THREE.Mesh(new THREE.CircleGeometry(48,24),new THREE.MeshBasicMaterial({color:0x4a4038}));
 ground.rotation.x=Math.PI/2;ground.position.y=-4;es.add(ground);
 const pm=new THREE.PMREMGenerator(renderer);scene.userData.env=pm.fromScene(es,.04).texture;}
const sun=new THREE.DirectionalLight(0xff9a5e,1.9);sun.position.set(-26,14,-58); // 6 Soft Shadow: nắng chiều thấp, bóng dài
sun.castShadow=true;sun.shadow.mapSize.set(384,384);sun.shadow.radius=3;sun.shadow.blurSamples=2;sun.shadow.bias=-.0004;
Object.assign(sun.shadow.camera,{left:-34,right:34,top:44,bottom:-44,near:5,far:170});
scene.add(sun,sun.target);
scene.add(new THREE.HemisphereLight(0x46589e,0x241a2e,.58));
// bóng đèn thứ hai (neon cyan đối diện) — video 2: nhiều đèn đổ bóng
const neonDir=new THREE.DirectionalLight(0x3fd2ff,.85);neonDir.position.set(24,16,30);
neonDir.castShadow=false; // bóng đèn 2 giả bằng AO+glow, castShadow thật quá nặng swiftshaderneonDir.shadow.mapSize.set(256,256);neonDir.shadow.radius=2;
neonDir.shadow.blurSamples=2;neonDir.shadow.bias=-.0006;
Object.assign(neonDir.shadow.camera,{left:-26,right:26,top:34,bottom:-34,near:5,far:120});
scene.add(neonDir,neonDir.target);
/* ---------- mặt đường / vỉa hè ---------- */
const roadMat=new THREE.MeshStandardMaterial({map:roadMap,normalMap:roadNor,normalScale:new THREE.Vector2(.22,.22),
 roughnessMap:roadRgh,roughness:1,metalness:.08,envMapIntensity:.95});
const road=new THREE.Mesh(new THREE.PlaneGeometry(11,340),roadMat);
road.rotation.x=-Math.PI/2;road.position.z=-30;road.receiveShadow=true;scene.add(road);
const dashTex=(()=>{const[c,g]=cnv(32,128);g.clearRect(0,0,32,128);
 g.fillStyle='rgba(245,233,200,.9)';g.fillRect(6,8,20,74);const t=tex(c,1,43);return t})();
const dashes=new THREE.Mesh(new THREE.PlaneGeometry(.24,340),
 new THREE.MeshBasicMaterial({map:dashTex,transparent:true,depthWrite:false}));
dashes.rotation.x=-Math.PI/2;dashes.position.set(0,.012,-30);scene.add(dashes);
const walkMat=new THREE.MeshLambertMaterial({map:walkMap});
for(const sx of[-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(4.6,.22,340),walkMat);
 w.position.set(sx*7.8,.11,-30);w.receiveShadow=true;scene.add(w);
 const curb=new THREE.Mesh(new THREE.BoxGeometry(.34,.24,340),new THREE.MeshStandardMaterial({color:0x8d8378,roughness:.9}));
 curb.position.set(sx*5.62,.12,-30);scene.add(curb)}
const wetMask=(()=>{const[c,g]=cnv(256,512);g.fillStyle='#000';g.fillRect(0,0,256,512);
 noiseOn(g,256,512,260,['#ffffff','#d9d9d9','#b5b5b5'],14,64,.25,.75);
 const t=tex(c,1,26);t.colorSpace=THREE.NoColorSpace;return t})();
const wetUni={tRefl:reflUni.tRefl,uTexMat:reflUni.uTexMat,uOn:reflUni.uOn,uMask:{value:wetMask},uTime:{value:0}};
const wetRoad=new THREE.Mesh(new THREE.PlaneGeometry(10.9,340),new THREE.ShaderMaterial({
 transparent:true,depthWrite:false,uniforms:wetUni,
 vertexShader:`uniform mat4 uTexMat;varying vec4 vP;varying vec2 vUv;
  void main(){vUv=uv;vec4 wp=modelMatrix*vec4(position,1.);vP=uTexMat*wp;
  gl_Position=projectionMatrix*viewMatrix*wp;}`,
 fragmentShader:`uniform sampler2D tRefl;uniform sampler2D uMask;uniform float uOn;uniform float uTime;
  varying vec4 vP;varying vec2 vUv;
  void main(){float m=texture2D(uMask,vec2(vUv.x,vUv.y+uTime)).r;
   vec2 uv=vP.xy/vP.w;uv+=vec2(sin(vUv.y*420.+uTime*900.)*.0022,cos(vUv.x*160.)*.0016);
   vec3 refl=texture2D(tRefl,clamp(uv,.001,.999)).rgb;
   float a=uOn*(.05+.25*m)*smoothstep(0.,.06,vUv.x)*smoothstep(1.,.94,vUv.x);
   gl_FragColor=vec4(refl*.96,a);}`}));
wetRoad.rotation.x=-Math.PI/2;wetRoad.position.set(0,.013,-30);wetRoad.renderOrder=2;scene.add(wetRoad);
// 4 AO: vệt tối chân tường + bóng tiếp xúc dưới xe/cây (blob), cộng SSAO không khả thi ở swiftshader
const aoMat=new THREE.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false,opacity:.85});
const aoStrips=[];
for(const sx of[-1,1]){const[c,g]=cnv(64,64),gr=g.createLinearGradient(0,0,64,0);
 gr.addColorStop(sx<0?1:0,'rgba(0,0,0,.62)');gr.addColorStop(sx<0?0:1,'rgba(0,0,0,0)');
 g.fillStyle=gr;g.fillRect(0,0,64,64);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(3.4,340),new THREE.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false}));
 m.rotation.x=-Math.PI/2;m.position.set(sx*8.4,.235,-30);scene.add(m);aoStrips.push(m)}
function contactShadow(w,l,op=.8){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l),
 new THREE.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false,opacity:op}));
 m.rotation.x=-Math.PI/2;m.position.y=.02;m.renderOrder=2;return m}
/* ---------- nhà phố, biển hiệu, cây, cờ ---------- */
const SIGNS=[['PHỞ BÒ','#a31f16','#fff3d6'],['TẠP HOÁ','#14532d','#ffe9a8'],['CÀ PHÊ','#3b2416','#ffd9a0'],
 ['BÚN CHẢ','#7c2d12','#fff3d6'],['BÁNH MÌ','#b45309','#ffffff'],['TRÀ ĐÁ','#0f4c5c','#d8f4ff'],
 ['XÔI GÀ','#713f12','#ffe9a8'],['SỬA XE','#1e3a5f','#dbeafe'],['CƠM TẤM','#831843','#ffe4ef'],
 ['HÀNG ĂN','#365314','#ecfccb']];
const facades=[['#e8d8b8','#33424f'],['#d9b48f','#2e3d49'],['#cfe0d8','#31454a'],['#e6c9c0','#3d3348'],
 ['#f0e3c0','#2f4256'],['#d8c7a8','#40342c']].map(([a,b])=>facadeTex(a,b));
const facadeMats=facades.map(f=>new THREE.MeshLambertMaterial({map:f}));
const roofMat=new THREE.MeshLambertMaterial({color:0x8a4a38});
const trunkMat=new THREE.MeshLambertMaterial({color:0x5b4632});
// 8 Subsurface Scattering giả lập vật lý: lá sáng xuyên nắng (backlight translucency trong shader)
const leafMat=new THREE.MeshLambertMaterial({color:0x356b27,emissive:0x1d3d10,emissiveIntensity:.12});
leafMat.onBeforeCompile=sh=>{sh.uniforms.uSun={value:skyUni.sunDir.value};
 sh.uniforms.uSSS={value:(typeof state!=='undefined'&&state.sss===false)?0:1};
 leafMat.userData.sh=sh;
 sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>',
 `#include <emissivemap_fragment>
  vec3 Vv=normalize(vViewPosition);vec3 Lv=normalize((viewMatrix*vec4(uSun,0.)).xyz);
  float thru=pow(clamp(dot(Vv,-Lv)*.5+.5,0.,1.),3.);
  totalEmissiveRadiance+=vec3(.30,.55,.16)*thru*uSSS*.38;`)
 .replace('void main() {','uniform vec3 uSun;uniform float uSSS;\nvoid main() {')};
const flags=[],puddles=[],segments=[],signCache={},walkers=[];
const wireMat=new THREE.LineBasicMaterial({color:0x2c2622,transparent:true,opacity:.8});
function signMat(txt,bg,fg){if(!signCache[txt]){const t=signTex(txt,bg,fg);
 signCache[txt]=new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.95})}
 return signCache[txt]}
const shopTex=(()=>{const[c,g]=cnv(512,200),gr=g.createLinearGradient(0,0,0,200);
 gr.addColorStop(0,'#4a3220');gr.addColorStop(1,'#241a12');g.fillStyle=gr;g.fillRect(0,0,512,200);
 for(let r2=0;r2<3;r2++){g.fillStyle='#6b4a2c';g.fillRect(18,52+r2*48,476,7);
  for(let i2=0;i2<16;i2++){g.fillStyle=['#c9553e','#e0a83c','#5e8c4a','#d8cfb8','#7a9cc4'][(rnd()*5)|0];
   g.fillRect(26+i2*30,52+r2*48-R(22,38),R(13,22),R(22,38))}}
 for(let i2=0;i2<5;i2++){g.fillStyle='#ffd98a';g.beginPath();g.arc(60+i2*98,26,9,0,7);g.fill();
  g.strokeStyle='#2c2016';g.beginPath();g.moveTo(60+i2*98,0);g.lineTo(60+i2*98,18);g.stroke()}
 g.fillStyle='rgba(180,220,235,.16)';g.beginPath();g.moveTo(0,200);g.lineTo(190,0);g.lineTo(300,0);g.lineTo(110,200);g.fill();
 return tex(c)})();
const shopMat=new THREE.MeshLambertMaterial({map:shopTex,emissive:0xffffff,emissiveMap:shopTex,emissiveIntensity:.8});
const awnMats=[0xb3402e,0x2e6e5e,0xc9862b,0x37598a].map(c=>new THREE.MeshLambertMaterial({color:c}));
const SEG=13,SEGN=9,TOTAL=SEG*SEGN;
function building(side,i){const g=new THREE.Group(),h=R(8,14.5),w=R(9.5,12.5);
 const fi=(rnd()*facades.length)|0;
 const m=new THREE.Mesh(new THREE.BoxGeometry(7,h,w),facadeMats[fi]);
 m.position.set(side*14.3,h/2,0);m.castShadow=m.receiveShadow=true;g.add(m);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(7.7,.5,w+.7),roofMat);
 roof.position.set(side*14.3,h+.25,0);roof.castShadow=true;g.add(roof);
 const[txt,bg,fg]=SIGNS[(i*2+(side>0?1:0))%SIGNS.length];
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(6.4,1.6),signMat(txt,bg,fg));
 sign.position.set(side*10.72,4.25,0);sign.rotation.y=side<0?Math.PI/2:-Math.PI/2;g.add(sign);
 const shop=new THREE.Mesh(new THREE.PlaneGeometry(7.6,2.7),shopMat);
 shop.position.set(side*10.74,1.5,0);shop.rotation.y=side<0?Math.PI/2:-Math.PI/2;g.add(shop);
 const awn=new THREE.Mesh(new THREE.BoxGeometry(1.5,.09,7.4),awnMats[i%4]);
 awn.position.set(side*9.95,3.18,0);awn.rotation.z=side*.32;g.add(awn);
 if(i%2===0){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,3.4,6),trunkMat);
  pole.position.set(side*10.4,5.9,w/2-1.4);pole.rotation.z=side*.5;g.add(pole);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.12,10,4),
   new THREE.MeshStandardMaterial({map:flagT,side:THREE.DoubleSide,roughness:.9}));
  fl.position.set(side*9.65,6.85,w/2-1.4);fl.rotation.y=side<0?.35:Math.PI-.35;fl.castShadow=true;
  fl.userData.base=fl.geometry.attributes.position.array.slice();g.add(fl);flags.push(fl)}
 return g}
const leafMats=[leafMat,
 new THREE.MeshLambertMaterial({color:0x2c5c22,emissive:0x16300c,emissiveIntensity:.12}),
 new THREE.MeshLambertMaterial({color:0x47802f,emissive:0x24450f,emissiveIntensity:.14})];
function tree(x,z,s=1){const g=new THREE.Group();
 const tr=new THREE.Mesh(new THREE.CylinderGeometry(.11*s,.2*s,3.9*s,7),trunkMat);
 tr.position.y=1.85*s;tr.castShadow=true;g.add(tr);
 for(let b=0;b<0;b++){const br=new THREE.Mesh(new THREE.CylinderGeometry(.04*s,.07*s,1.7*s,5),trunkMat);
  br.position.set(Math.cos(b*2.1)*.5*s,4.1*s,Math.sin(b*2.1)*.5*s);
  br.rotation.set(Math.sin(b*2.1)*.75,0,Math.cos(b*2.1)*.75);g.add(br)}
 for(let i=0;i<6;i++){const a=rnd()*6.28,rr=R(0,1.55)*s;
  const c=new THREE.Mesh(new THREE.IcosahedronGeometry(R(.55,.95)*s,0),leafMats[i%3]);
  c.position.set(Math.cos(a)*rr,(4.6+R(-.7,1.3)-rr*.35)*s,Math.sin(a)*rr);
  c.scale.y=R(.7,.95);c.castShadow=true;g.add(c)}
 const ao=contactShadow(4.4*s,4.4*s,.55);ao.position.y=.24;g.add(ao);g.userData.ao=ao;
 g.position.set(x,0,z);return g}
function makePerson(){const g=new THREE.Group();
 const shirt=new THREE.MeshStandardMaterial({color:[0xd8d3c8,0x37598a,0xb3402e,0x2e6e5e,0xe0a83c][(rnd()*5)|0],roughness:.95});
 const pants=new THREE.MeshStandardMaterial({color:[0x2c3440,0x4a3b2c,0x243028][(rnd()*3)|0],roughness:.95});
 const skin=new THREE.MeshStandardMaterial({color:0xd9a37e,roughness:.8});
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.42,4,10),shirt);
 torso.position.y=1.12;torso.castShadow=true;g.add(torso);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.145,12,10),skin);
 head.position.y=1.66;head.castShadow=true;g.add(head);
 const hat=new THREE.Mesh(new THREE.ConeGeometry(.3,.14,14),
  new THREE.MeshStandardMaterial({color:0xd8bd7e,roughness:1}));
 hat.position.y=1.8;g.add(hat);
 g.userData.limbs=[];
 for(const sd of[-1,1]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.07,.55,3,8),pants);
  leg.position.set(sd*.1,.45,0);leg.geometry.translate(0,-.3,0);leg.position.y=.82;g.add(leg);
  const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.055,.42,3,8),shirt);
  arm.geometry.translate(0,-.26,0);arm.position.set(sd*.24,1.38,0);g.add(arm);
  g.userData.limbs.push([leg,arm,sd])}
 const ao=contactShadow(.85,.85,.5);ao.position.y=.02;g.add(ao);g.userData.ao=ao;return g}
for(let i=0;i<SEGN;i++){const g=new THREE.Group();
 g.add(building(-1,i),building(1,i+3));
 g.add(tree(-6.9,R(-4,4),R(.85,1.1)),tree(6.9,R(-4,4),R(.85,1.1)));
 if(i%3===1){const lamp=new THREE.Group();
  const p=new THREE.Mesh(new THREE.CylinderGeometry(.07,.09,6.4,7),
   new THREE.MeshStandardMaterial({color:0x3c4448,roughness:.6,metalness:.6}));
  p.position.y=3.2;p.castShadow=true;lamp.add(p);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(2.2,.09,.09),p.material);
  arm.position.set(i%2? -1:1,6.35,0);lamp.add(arm);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),
   new THREE.MeshStandardMaterial({color:0xffe2ae,emissive:0xffb45e,emissiveIntensity:2.4}));
  bulb.position.set(i%2?-2:2,6.25,0);lamp.add(bulb);
  lamp.position.set(i%2?6.1:-6.1,0,2);g.add(lamp)}
 {const side=i%2?1:-1,pole=new THREE.Group();
  const pm=new THREE.MeshStandardMaterial({color:0x4a423c,roughness:.9});
  const pp=new THREE.Mesh(new THREE.CylinderGeometry(.13,.17,8.6,8),pm);
  pp.position.y=4.3;pp.castShadow=true;pole.add(pp);
  for(const hy of[7.5,8.15]){const cross=new THREE.Mesh(new THREE.BoxGeometry(1.9,.1,.1),pm);
   cross.position.y=hy;pole.add(cross)}
  const box=new THREE.Mesh(new THREE.BoxGeometry(.7,.95,.4),
   new THREE.MeshStandardMaterial({color:0x5c665f,roughness:.6,metalness:.5}));
  box.position.set(.45,5.6,0);pole.add(box);
  pole.position.set(side*9.9,0,-SEG/2+1);g.add(pole);
  for(let wdi=0;wdi<6;wdi++){const pts=[],wy=7.5+(wdi%2)*.65,wx=side*9.9+(wdi<3?-.8:.8)*(1-(wdi%3)*.5);
   for(let j=0;j<=10;j++){const f=j/10;
    pts.push(new THREE.Vector3(wx,wy-Math.sin(f*Math.PI)*.55,-SEG/2+1+f*SEG))}
   g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),wireMat))}}
 for(let pi=0;pi<(i%2?2:1);pi++){const person=makePerson();person.position.set((pi?-7.6:7.6)+R(-.5,.5),.22,R(-5,5));
  person.userData.walkPh=rnd()*6.28;person.userData.walkDir=pi?1:-1;g.add(person);walkers.push(person)}
 // 7 Planar Reflection: vũng nước (shader phản chiếu chiếu phối cảnh, xem renderReflection)
 if(i%2===0){const pud=new THREE.Mesh(new THREE.CircleGeometry(1,26),puddleMat());
  pud.rotation.x=-Math.PI/2;pud.scale.set(R(1.5,2.5),R(2.6,4.2),1);
  pud.position.set(R(-3.6,3.6),.016,R(-5,5));pud.renderOrder=3;g.add(pud);puddles.push(pud)}
 g.userData.base=-i*SEG;scene.add(g);segments.push(g)}
const deepCount=88,deepHouses=new THREE.InstancedMesh(
 new THREE.BoxGeometry(8,1,10),new THREE.MeshLambertMaterial({map:facades[1],color:0x8f7d6c}),deepCount);
deepHouses.castShadow=false;deepHouses.receiveShadow=true;
{const col=new THREE.Color();
 for(let i=0;i<deepCount;i++){col.setHSL(R(.04,.12),R(.3,.55),R(.34,.58));
  deepHouses.setColorAt(i,col)}}
deepHouses.userData.seed=Array.from({length:deepCount},(_,i)=>({
 side:i%2?1:-1,x:R(19,27),h:R(11,24),off:(i/deepCount)*TOTAL+R(0,4)}));
scene.add(deepHouses);
const _dm=new THREE.Matrix4(),_dq=new THREE.Quaternion(),_dv=new THREE.Vector3(),_ds=new THREE.Vector3();
function updateDeep(s){deepHouses.userData.seed.forEach((d,i)=>{
  let z=30-(((d.off+s)%TOTAL)+TOTAL)%TOTAL;
  _dv.set(d.side*d.x,d.h/2,z);_ds.set(1,d.h,1);
  _dm.compose(_dv,_dq,_ds);deepHouses.setMatrixAt(i,_dm)});
 deepHouses.instanceMatrix.needsUpdate=true}
// skyline cuối phố (mờ sương) lấp khoảng trời trống
for(const zend of[-105,105])for(let i=0;i<9;i++){const h=R(16,34),
 b=new THREE.Mesh(new THREE.BoxGeometry(R(9,15),h,8),
 facadeMats[(rnd()*facadeMats.length)|0]);
 b.position.set(-52+i*13,h/2,zend+(zend<0?-R(0,14):R(0,14)));scene.add(b)}
// dây điện + đèn lồng vắt ngang phố ở vài đoạn
const lanternMat=new THREE.MeshStandardMaterial({color:0xd83a2a,emissive:0xb02a18,emissiveIntensity:1.6,roughness:.7});
segments.forEach((g,i)=>{if(i%3!==0)return;
 for(const dz of[-2.5,1.5]){const pts=[];for(let j=0;j<=14;j++){const f=j/14;
   pts.push(new THREE.Vector3(-10.5+f*21,7.6-Math.sin(f*Math.PI)*1.15,dz))}
  g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),wireMat))}
 for(let j=0;j<5;j++){const f=.18+j*.16,lan=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),lanternMat);
  lan.scale.y=.82;lan.position.set(-10.5+f*21,7.6-Math.sin(f*Math.PI)*1.15-.42,-.5);g.add(lan)}});
/* ---------- xe generic + xe máy ---------- */
function roundedProfile(pts,depth){const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);
 for(let i=1;i<pts.length;i++)sh.lineTo(pts[i][0],pts[i][1]);
 const geo=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:.09,bevelSize:.09,bevelSegments:3,steps:1});
 geo.translate(0,0,-depth/2);return geo}
function makeCar(color=0x8f1013){const g=new THREE.Group();
 const paint=new THREE.MeshPhysicalMaterial({color,roughness:.3,metalness:.12,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.9});
 const body=new THREE.Mesh(roundedProfile([[-2.25,.32],[-2.32,.72],[-1.55,.86],[-.2,.92],[1.15,.88],[2.05,.72],[2.3,.5],[2.28,.3]],1.72),paint);
 body.castShadow=true;g.add(body);
 const cabin=new THREE.Mesh(roundedProfile([[-1.25,.84],[-.72,1.34],[.55,1.38],[1.22,.86]],1.5),
  new THREE.MeshPhysicalMaterial({color:0x22384a,roughness:.1,metalness:.4,clearcoat:1,envMapIntensity:1.8}));
 cabin.castShadow=true;g.add(cabin);
 const wheels=[];
 const tire=new THREE.MeshStandardMaterial({color:0x151515,roughness:.92});
 const hub=new THREE.MeshStandardMaterial({color:0xd8dde2,roughness:.28,metalness:.9,envMapIntensity:1.4});
 for(const[x,z]of[[-1.45,.86],[1.45,.86],[-1.45,-.86],[1.45,-.86]]){
  const w=new THREE.Group();
  const t=new THREE.Mesh(new THREE.CylinderGeometry(.37,.37,.27,22),tire);t.rotation.x=Math.PI/2;t.castShadow=true;w.add(t);
  const hcap=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.29,18),hub);hcap.rotation.x=Math.PI/2;w.add(hcap);
  for(let s2=0;s2<5;s2++){const sp=new THREE.Mesh(new THREE.BoxGeometry(.07,.34,.3),hub);
   sp.rotation.z=s2*Math.PI*2/5;w.add(sp)}
  w.position.set(x,.37,z);g.add(w);wheels.push(w)}
 for(const s2 of[-1,1]){const hl=new THREE.Mesh(new THREE.BoxGeometry(.1,.15,.52),
   new THREE.MeshStandardMaterial({color:0xfff2cf,emissive:0xffd98a,emissiveIntensity:2.6}));
  hl.position.set(2.3,.62,s2*.55);g.add(hl);
  const tl=new THREE.Mesh(new THREE.BoxGeometry(.08,.13,.56),
   new THREE.MeshStandardMaterial({color:0x7a0d12,emissive:0xd81f26,emissiveIntensity:1.7}));
  tl.position.set(-2.33,.68,s2*.55);g.add(tl);
  const mir=new THREE.Mesh(new THREE.BoxGeometry(.24,.15,.07),paint);
  mir.position.set(.78,1.08,s2*.95);g.add(mir)}
 const grille=new THREE.Mesh(new THREE.BoxGeometry(.07,.24,1.15),
  new THREE.MeshStandardMaterial({color:0x1c1f23,roughness:.45,metalness:.6}));
 grille.position.set(2.34,.42,0);g.add(grille);
 const ao=contactShadow(5.4,2.7,.88);ao.rotation.z=0;g.add(ao);g.userData={wheels,ao};
 g.rotation.y=Math.PI/2; // mũi xe hướng -Z (chạy về phía trước phố)
 return g}
const car=makeCar();car.position.set(-1.7,0,0);scene.add(car);
// Model xe CC0 Kenney Car Kit 3.1 (assets/sedan.glb, xem assets/NOTES.md).
// Loader glTF tối giản: đủ cho glb không skin/animation này (5 mesh, 1 material, texture colormap).
async function loadSedan(){try{
 const buf=await(await fetch(opts.assetBase+'sedan.glb')).arrayBuffer();
 const dv=new DataView(buf),jl=dv.getUint32(12,true);
 const gltf=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,jl)));
 let bo=20+jl;const bl=dv.getUint32(bo,true);bo+=8;
 const bin=new Uint8Array(buf,bo,bl);
 const acc=i=>{const a=gltf.accessors[i],bv=gltf.bufferViews[a.bufferView];
  const Type={5126:Float32Array,5123:Uint16Array,5125:Uint32Array,5121:Uint8Array}[a.componentType];
  const ncomp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type];
  return new Type(bin.buffer,bin.byteOffset+(bv.byteOffset||0)+(a.byteOffset||0),a.count*ncomp)};
 const cmap=await new Promise((res,rej)=>{const img=new Image();
  img.onload=()=>{const[c,g]=cnv(img.width,img.height);
   g.filter='hue-rotate(-20deg) saturate(1.3) brightness(.92)';g.drawImage(img,0,0);
   const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;res(t)};
  img.onerror=rej;img.src=opts.assetBase+'Textures/colormap.png'});
 const paintMat=new THREE.MeshPhysicalMaterial({map:cmap,color:0xffffff,roughness:.42,metalness:.05,
  clearcoat:1,clearcoatRoughness:.28,envMapIntensity:.75});
 const root=new THREE.Group(),wheels=[];
 const buildNode=idx=>{const nd=gltf.nodes[idx],o=new THREE.Group();o.name=nd.name||'';
  if(nd.translation)o.position.fromArray(nd.translation);
  if(nd.rotation)o.quaternion.fromArray(nd.rotation);
  if(nd.scale)o.scale.fromArray(nd.scale);
  if(nd.mesh!==undefined)for(const pr of gltf.meshes[nd.mesh].primitives){
   const geo=new THREE.BufferGeometry();
   geo.setAttribute('position',new THREE.BufferAttribute(acc(pr.attributes.POSITION),3));
   if(pr.attributes.NORMAL!==undefined)
    geo.setAttribute('normal',new THREE.BufferAttribute(acc(pr.attributes.NORMAL),3));
   if(pr.attributes.TEXCOORD_0!==undefined)
    geo.setAttribute('uv',new THREE.BufferAttribute(acc(pr.attributes.TEXCOORD_0),2));
   if(pr.indices!==undefined)geo.setIndex(new THREE.BufferAttribute(acc(pr.indices),1));
   const mesh=new THREE.Mesh(geo,paintMat);mesh.castShadow=true;o.add(mesh)}
  for(const c of nd.children||[])o.add(buildNode(c));
  if(/wheel/i.test(o.name))wheels.push(o);
  return o};
 for(const idx of gltf.scenes[gltf.scene||0].nodes)root.add(buildNode(idx));
 root.scale.set(1.28,.98,1.78); // bbox gốc 1.5x1.45x2.55 -> xe ~1.9 x 1.42 x 4.54m
 root.rotation.y=Math.PI; // mũi +Z gốc -> hướng chạy -Z của phố
 const holder=new THREE.Group();holder.add(root);
 const ao=contactShadow(2.9,5.7,.8);holder.add(ao);
 holder.position.copy(car.position);holder.rotation.y=Math.PI/2;
 holder.userData={wheels,ao,glb:true};
 scene.remove(car);scene.add(holder);
 window.__car=holder;console.log('sedan glb loaded, wheels',wheels.length);
}catch(e){console.log('sedan glb fail, giữ xe code',e.message)}}
window.__car=car;window.__renderer=renderer;
function makeBike(color){const g=new THREE.Group();
 const mat=new THREE.MeshStandardMaterial({color,roughness:.4,metalness:.2,envMapIntensity:.9});
 const bd=new THREE.Mesh(roundedProfile([[-.75,.34],[-.7,.66],[-.1,.6],[.42,.78],[.72,.5],[.66,.32]],.3),mat);
 bd.castShadow=true;g.add(bd);
 const ws=[];for(const x of[-.62,.62]){const w=new THREE.Mesh(new THREE.TorusGeometry(.29,.075,8,18),
   new THREE.MeshStandardMaterial({color:0x181818,roughness:.9}));
  w.position.set(x,.3,0);w.castShadow=true;g.add(w);ws.push(w)}
 const rider=new THREE.Group();
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.21,.5,4,10),
  new THREE.MeshStandardMaterial({color:[0x37598a,0xb3402e,0x2e6e5e,0xc9862b][(rnd()*4)|0],roughness:.9}));
 torso.position.set(-.08,1.12,0);torso.rotation.z=-.28;torso.castShadow=true;rider.add(torso);
 const helm=new THREE.Mesh(new THREE.SphereGeometry(.21,14,10),
  new THREE.MeshPhysicalMaterial({color:0xf2c230,roughness:.25,clearcoat:.8}));
 helm.position.set(.1,1.62,0);helm.castShadow=true;rider.add(helm);
 for(const s2 of[-1,1]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.42,3,8),
   new THREE.MeshStandardMaterial({color:0x2c3440,roughness:.95}));
  leg.position.set(-.02,.62,s2*.2);leg.rotation.z=.7;rider.add(leg);
  const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.07,.4,3,8),torso.material);
  arm.position.set(.22,1.12,s2*.24);arm.rotation.z=1.05;rider.add(arm)}
 g.add(rider);const ao=contactShadow(2,.95,.7);g.add(ao);
 g.userData={ws,ao};return g}
const bikes=[];
for(let i=0;i<7;i++){const b=makeBike([0x28418c,0x8c2828,0x286e5e,0x555f6a,0xc9862b][i%5]);
 const same=i%3!==2;b.userData.same=same;b.userData.lane=same?R(1.6,3.6):R(-4.4,-3.4);
 b.userData.off=rnd()*TOTAL;b.userData.rel=same?R(.32,.5):R(1.5,1.8);
 b.rotation.y=same?Math.PI/2:-Math.PI/2;scene.add(b);bikes.push(b)}
/* ---------- 7 Planar Reflection thật: render cảnh gương qua mặt phẳng y=0 ---------- */
const reflCam=new THREE.PerspectiveCamera();
function puddleMat(){return new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:reflUni,
 vertexShader:`uniform mat4 uTexMat;varying vec4 vP;varying vec2 vUv;
  void main(){vUv=uv;vec4 wp=modelMatrix*vec4(position,1.);vP=uTexMat*wp;
  gl_Position=projectionMatrix*viewMatrix*wp;}`,
 fragmentShader:`uniform sampler2D tRefl;uniform float uOn;varying vec4 vP;varying vec2 vUv;
  void main(){vec2 d=vUv-.5;float edge=smoothstep(.5,.34,length(d));
   vec2 uv=vP.xy/vP.w;uv+=vec2(sin(vUv.y*46.)*.004,cos(vUv.x*40.)*.003); // gợn nước
   vec3 refl=texture2D(tRefl,clamp(uv,.001,.999)).rgb;
   vec3 base=mix(vec3(.10,.11,.13),refl*.92,uOn);
   gl_FragColor=vec4(base,edge*mix(.9,.72,uOn));}`})}
const _v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_m=new THREE.Matrix4();
function renderReflection(){ // gương qua mặt phẳng nước y=0.016
 reflCam.copy(camera);
 reflCam.position.y=2*.016-camera.position.y;
 camera.getWorldDirection(_v1);_v2.copy(camera.position).add(_v1);_v2.y=2*.016-_v2.y;
 reflCam.up.set(camera.up.x,-camera.up.y,camera.up.z);reflCam.lookAt(_v2);
 reflCam.updateMatrixWorld();reflCam.projectionMatrix.copy(camera.projectionMatrix);
 const tm=reflUni.uTexMat.value;
 tm.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1);
 tm.multiply(reflCam.projectionMatrix);tm.multiply(reflCam.matrixWorldInverse);
 for(const p of puddles)p.visible=false;wetRoad.visible=false;
 spray.visible=leaves.visible=shafts.visible=false;deepHouses.visible=false;
 raceKit.userData.glow.visible=false;for(const sk of raceKit.userData.skids)sk.visible=false;
 for(const gp of glowPools)gp.visible=false;
 for(const b of bikes)b.visible=false;for(const r of rivals)r.visible=false;
 for(const pr of walkers)pr.visible=false;
 renderer.clippingPlanes=[new THREE.Plane(new THREE.Vector3(0,1,0),-.05)];
 renderer.setRenderTarget(reflRT);renderer.render(scene,reflCam);
 renderer.setRenderTarget(null);renderer.clippingPlanes=[];
 for(const p of puddles)p.visible=true;wetRoad.visible=true;
 spray.visible=state.particles;leaves.visible=state.particles;shafts.visible=state.volumetric;deepHouses.visible=true;
 raceKit.userData.glow.visible=state.hdri&&opts.canh!=='ngay';for(const sk of raceKit.userData.skids)sk.visible=true;
 for(const gp of glowPools)gp.visible=state.hdri&&opts.canh!=='ngay';
 for(const b of bikes)b.visible=true;for(const r of rivals)r.visible=true;
 for(const pr of walkers)pr.visible=true;
 for(const sp of smokes)sp.visible=state.particles}
/* ---------- 9 Particles: nước bắn bánh xe + lá bay ---------- */
function points(n,size,color,op){const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));
 const[c,g]=cnv(64,64),gr=g.createRadialGradient(32,32,2,32,32,30);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.fillRect(0,0,64,64);
 const m=new THREE.PointsMaterial({size,map:tex(c),transparent:true,opacity:op,color,
  depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true});
 const p=new THREE.Points(geo,m);p.frustumCulled=false;scene.add(p);return p}
const SPN=420,spray=points(SPN,.09,0xcfe6ff,.5),spSeed=Array.from({length:SPN},()=>rnd());
const LVN=170,leaves=points(LVN,.17,0xd8a84e,.85),lvSeed=Array.from({length:LVN},()=>rnd());
leaves.material.blending=THREE.NormalBlending;
function updateParticles(t){const pa=spray.geometry.attributes.position;
 for(let i=0;i<SPN;i++){const s=spSeed[i],ph=(t*2.6+s)%1,side=i%2? .88:-.88;
  const back=ph*3.4,up=Math.sin(ph*Math.PI)*R(0,0)+ (0.25+((s*7)%1)*1.05)*ph*(1-ph)*2.2;
  pa.setXYZ(i,window.__car.position.x+side+Math.sin(s*40)*.22*ph,.18+up,1.9+back)} // sau xe (+Z), bắn vòng cung
 pa.needsUpdate=true;
 const la=leaves.geometry.attributes.position;
 for(let i=0;i<LVN;i++){const s=lvSeed[i],fall=((t*.14+s)%1);
  la.setXYZ(i,Math.sin(s*90+t*.7)*6.4,7.5-fall*7.2,-((s*160+t*SPEED*.85)%150)+14)}
 la.needsUpdate=true}
const smokeTex=(()=>{const[c,g]=cnv(128,128),gr=g.createRadialGradient(64,64,4,64,64,62);
 gr.addColorStop(0,'rgba(235,228,220,.85)');gr.addColorStop(.55,'rgba(210,200,190,.38)');
 gr.addColorStop(1,'rgba(200,190,180,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return tex(c)})();
const smokes=[];
for(let i=0;i<64;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeTex,
 transparent:true,opacity:0,depthWrite:false,color:0xe8ded2}));
 sp.userData.seed=rnd();scene.add(sp);smokes.push(sp)}
function updateSmoke(t){const slip=Math.min(1,Math.abs(slipDeg(t))/24);
 for(const sp of smokes){const sd=sp.userData.seed,ph=(t*1.15+sd)%1,side=sd>.5?.85:-.85;
  const driftX=-Math.sign(slipDeg(t)||1)*ph*1.7;
  sp.position.set(window.__car.position.x+side+driftX+Math.sin(sd*50+ph*5)*.65*ph,.26+ph*2.3,2.0+ph*7.2);
  const sc=1.25+ph*5.4;sp.scale.set(sc,sc*.7,1);
  sp.material.opacity=sp.userData.an?0:Math.pow(1-ph,.7)*(.05+.72*slip);sp.material.rotation=sd*6+ph*2.4}}
/* ---------- 10 Volumetric Light: khối tia nắng xuyên tán cây ---------- */
const shafts=new THREE.Group();
for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(R(.9,1.9),13),
 new THREE.MeshBasicMaterial({map:shaftTex,transparent:true,opacity:.15,depthWrite:false,
  blending:THREE.AdditiveBlending,side:THREE.DoubleSide,color:0xffd9a0}));
 m.position.set(R(-6,2),5.2,-i*19-8);m.rotation.z=.62;m.renderOrder=6;shafts.add(m)}
scene.add(shafts);
const neonLights=[0xff2e88,0x22d3ee].map((c,i)=>{
 const l=new THREE.PointLight(c,52,24,2);l.position.set(i%2?8.6:-8.6,3.6,-i*26-6);
 scene.add(l);return l});
// vệt sáng neon loang trên mặt đường ướt dưới biển hiệu
const glowPools=[];
for(let i=0;i<10;i++){const[c,g]=cnv(128,128),gr=g.createRadialGradient(64,64,4,64,64,62);
 const cols=['255,46,136','34,211,238','255,138,42','139,92,246'];
 gr.addColorStop(0,`rgba(${cols[i%4]},.55)`);gr.addColorStop(1,`rgba(${cols[i%4]},0)`);
 g.fillStyle=gr;g.fillRect(0,0,128,128);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(7,13),
  new THREE.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.5}));
 m.rotation.x=-Math.PI/2;m.position.set(i%2?3.4:-3.4,.025,-i*13);m.renderOrder=3;
 m.userData.off=i*13;scene.add(m);glowPools.push(m)}
/* ---------- kit đua kiểu video 2: cánh gió, underglow, vệt lốp drift ---------- */
const raceKit=new THREE.Group();scene.add(raceKit);
{const wingMat=new THREE.MeshPhysicalMaterial({color:0x14161c,roughness:.35,clearcoat:1});
 const wing=new THREE.Mesh(new THREE.BoxGeometry(1.62,.055,.34),wingMat);
 wing.position.set(0,1.03,2.30);wing.rotation.x=.16;raceKit.add(wing);
 for(const sx of[-1,1]){const post=new THREE.Mesh(new THREE.BoxGeometry(.07,.42,.3),wingMat);
  post.position.set(sx*.72,.95,2.28);raceKit.add(post);
  const fin=new THREE.Mesh(new THREE.BoxGeometry(.05,.3,.46),wingMat);
  fin.position.set(sx*.80,1.05,2.30);raceKit.add(fin)}
 const[c,g]=cnv(128,128),gr=g.createRadialGradient(64,64,4,64,64,62);
 gr.addColorStop(0,'rgba(34,211,238,.75)');gr.addColorStop(.6,'rgba(255,46,136,.35)');
 gr.addColorStop(1,'rgba(255,46,136,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
 const glow=new THREE.Mesh(new THREE.PlaneGeometry(2.6,4.4),
  new THREE.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.34}));
 glow.rotation.x=-Math.PI/2;glow.position.y=.03;glow.renderOrder=3;raceKit.add(glow);
 raceKit.userData.glow=glow;
 // vệt lốp đen sau bánh sau, đậm theo góc trượt
 const[sc2,sg2]=cnv(32,256),lg=sg2.createLinearGradient(0,0,0,256);
 lg.addColorStop(0,'rgba(8,8,10,.85)');lg.addColorStop(1,'rgba(8,8,10,0)');
 sg2.fillStyle=lg;sg2.fillRect(0,0,32,256);
 raceKit.userData.skids=[];
 for(const sx of[-1,1]){const sk=new THREE.Mesh(new THREE.PlaneGeometry(.34,7.5),
   new THREE.MeshBasicMaterial({map:tex(sc2),transparent:true,depthWrite:false,opacity:0}));
  sk.rotation.x=-Math.PI/2;sk.position.set(sx*.85,.028,5.6);sk.renderOrder=2;
  raceKit.add(sk);raceKit.userData.skids.push(sk)}
 // chùm đèn pha
 for(const sx of[-1,1]){const beam=new THREE.Mesh(new THREE.ConeGeometry(1.15,9,18,1,true),
   new THREE.MeshBasicMaterial({color:0xffe6b0,transparent:true,opacity:.045,depthWrite:false,
    blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
  beam.rotation.x=-Math.PI/2+.05;beam.position.set(sx*.62,.62,-6.6);raceKit.add(beam)}}
const rivals=[];
for(let i=0;i<3;i++){const rc=makeCar([0x1d4ed8,0xf59e0b,0x7c3aed][i]);
 rc.userData.lane=[2.9,-3.5,2.3][i];rc.scale.setScalar(.92);rc.userData.off=[30,69,126][i];rc.userData.rel=[.55,.72,.44][i];
 scene.add(rc);rivals.push(rc)}
/* ---------- trạng thái 12 kỹ thuật + dòng thời gian ---------- */
const STEPS=[['1 · Procedural Noise','vân đường sinh bằng code · 88 nhà lớp sâu'],
 ['2 · Normal Map','mỗi điểm một độ nghiêng · đường sần thật'],
 ['3 · Roughness Map','ướt toàn làn · chỗ bóng chỗ lì'],
 ['4 · Ambient Occlusion','bóng khe hở · gầm xe, chân tường'],
 ['5 · HDRI Sky','trời đêm neon · sơn xe có gì để soi'],
 ['6 · Soft Shadow','4 đèn đổ bóng · bóng dài và mềm'],
 ['7 · Planar Reflection','đường ướt thành gương · đúng dáng xe'],
 ['8 · Subsurface Scattering','lá sáng xuyên đèn phố'],
 ['9 · Particles','khói drift · nước bắn bánh xe'],
 ['10 · Volumetric Light','tia sáng xuyên tán cây, khói'],
 ['11 · Motion Blur','25mm · màn trập 1/70 giây'],
 ['12 · Color Grading','màu phim đêm neon']];
const KEYS=['noise','normal','roughness','ao','hdri','shadow','reflection','sss','particles','volumetric','blur','grading'];
const state={};let hudData={title:'',sub:'',n:0,speed:42};let force=null,lastSig='',prevGrading=null;
// vật lý giả thật kiểu video 2: góc trượt theo vận tốc ngang, tốc độ tụt khi drift
function slipDeg(t){return opts.drift?-Math.cos(t*.55)*24:-Math.cos(t*.55)*5}
function speedKmh(t){return Math.round((124-30*Math.abs(Math.cos(t*.55))+9*Math.sin(t*1.31))*opts.tocDo)}
function rpmAt(t){const sp=speedKmh(t);return Math.round(3600+((sp-82)/52)*3300+260*Math.sin(t*2.7))}
function wheelLoads(t){const lat=Math.cos(t*.55),lon=Math.sin(t*1.31);
 const base=395;return [Math.round(base+150*lat-55*lon),Math.round(base-150*lat-55*lon),
  Math.round(base+185*lat+70*lon),Math.round(base-185*lat+70*lon)]}
function applyState(){const sig=KEYS.map(k=>state[k]?1:0).join('')+opts.canh;if(sig===lastSig)return;lastSig=sig;
 roadMat.map=state.noise?roadMap:null;
 roadMat.color.set(state.noise?0xffffff:0x767c85);
 roadMat.normalMap=state.normal?roadNor:null;
 roadMat.roughnessMap=state.roughness?roadRgh:null;
 roadMat.roughness=state.roughness?1:.94;roadMat.needsUpdate=true;
 scene.environment=state.hdri?scene.userData.env:null;
 sky.visible=state.hdri;scene.background=state.hdri?null:new THREE.Color(0x9aa0a4);
 const ngay=opts.canh==='ngay';
 skyUni.top.value.set(ngay?0x3d6fb4:0x16224a);skyUni.mid.value.set(ngay?0x9fc3e8:0x6e3f66);
 skyUni.bot.value.set(ngay?0xf2c98a:0xd97a4a);
 scene.fog.color.set(state.hdri?(ngay?0xbcd3e8:0x3d2c4e):0x9aa0a4);
 sun.castShadow=state.shadow;sun.intensity=ngay?2.3:(state.hdri?1.25:1.5);
 sun.color.set(ngay?0xfff2dd:(state.hdri?0xff9a5e:0xffffff));
 for(const k in signCache)signCache[k].emissiveIntensity=ngay?.25:.95;
 shopMat.emissiveIntensity=ngay?.3:.8;lanternMat.emissiveIntensity=ngay?.35:1.6;
 const aoOn=state.ao;for(const s2 of aoStrips)s2.visible=aoOn;
 window.__car.userData.ao.visible=aoOn;for(const b of bikes)b.userData.ao.visible=aoOn;
 scene.traverse(o=>{if(o.userData&&o.userData.ao&&o!==window.__car)o.userData.ao.visible=aoOn});
 reflUni.uOn.value=state.reflection?1:0;
 leafMat.emissiveIntensity=state.sss?.35:.04;
 if(leafMat.userData.sh)leafMat.userData.sh.uniforms.uSSS.value=state.sss?1:0;
 spray.visible=leaves.visible=state.particles;shafts.visible=state.volumetric;
 for(const sp of smokes)sp.visible=state.particles;
 for(const nl of neonLights)nl.visible=state.hdri&&opts.canh!=='ngay';
 neonDir.visible=state.shadow;
 for(const gp of glowPools)gp.visible=state.hdri;
 raceKit.userData.glow.visible=state.hdri;
 if(opts.canh!=='ngay'){sun.color.set(state.grading?0xff8a4e:(state.hdri?0xff9a5e:0xffffff));
 scene.fog.color.set(state.grading?0x33244a:(state.hdri?0x3d2c4e:0x9aa0a4))}
 renderer.toneMapping=state.grading?THREE.ACESFilmicToneMapping:THREE.NoToneMapping;
 renderer.toneMappingExposure=state.grading?1.12:1;
 if(prevGrading!==state.grading){prevGrading=state.grading;
  scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}}
function stateAt(t){let n,title,sub;
 if(opts.cheDo==='khoe'){
  if(force){n=force.n;title=force.title;sub=force.sub}
  else if(t<2.2){n=12;title='Phố Việt này, dựng bằng code';sub='drift đêm mưa · không quay thật'}
  else if(t<3.8){n=0;title='Bản thô 0/12';sub='nói "làm thật hơn" là chưa đủ'}
  else{const i=Math.min(11,((t-3.8)/1.45)|0);n=i+1;title=STEPS[i][0];sub=STEPS[i][1];
   if(t>=21.2){n=12;title='Đủ 12 từ khoá';sub='vẫn con phố đó, xịn hơn hẳn'}}
  KEYS.forEach((k,i)=>state[k]=force&&force.off===k?false:i<n);
  if(force&&force.off)KEYS.forEach(k=>state[k]=k!==force.off);
 }else{
  const cau=opts.kichBan.map(x=>String(x).trim()).filter(Boolean);
  const dur=thoiLuong();let idx=0;
  if(opts.thoiLuongCau&&opts.thoiLuongCau.length===cau.length&&cau.length){
   let acc=0;idx=cau.length-1;
   for(let i=0;i<cau.length;i++){if(t<acc+opts.thoiLuongCau[i]){idx=i;break}acc+=opts.thoiLuongCau[i]}}
  else if(cau.length)idx=Math.min(cau.length-1,Math.floor(t/Math.max(1,(dur-2)/cau.length)));
  n=KEYS.filter(k=>opts.kyThuat[k]).length;
  title=t<2.4?opts.tieuDe:'';sub=cau.length?cau[idx]:'';
  KEYS.forEach(k=>state[k]=!!opts.kyThuat[k]);
 }
 hudData={title,sub,n,speed:speedKmh(t),t};
 applyState()}
/* ---------- chuyển động thế giới + máy quay ---------- */
const CAMK=[[0,[-4.2,1.05,-6.2]],[2.2,[-4.0,1.0,-5.9]],[2.9,[1.7,1.35,7.6]],[3.8,[2.3,1.5,8.0]],
 [6.5,[-7.4,1.35,-3.2]],[9.5,[3.2,.95,-5.8]],[12.5,[-5.6,1.8,7.8]],[15.5,[6.2,1.35,5.6]],
 [18.5,[-4.4,1.05,-6.2]],[21.2,[-4.1,1.15,-6.8]],[24,[-3.9,1.3,-7.2]]];
const CAM_CO_DINH={sau:[2.1,1.45,8.2],truoc:[-4.1,1.05,-6.4],ngang:[-7.6,1.35,-2.6],cao:[-6.5,4.6,7.5],thap:[3.4,.8,-5.4]};
function camAt(t){
 if(opts.gocMay!=='tu_dong'&&CAM_CO_DINH[opts.gocMay]){
  const c=CAM_CO_DINH[opts.gocMay],shake=Math.abs(slipDeg(t))/24*.04;
  camera.position.set(c[0]+Math.sin(t*.4)*.35+Math.sin(t*31)*shake,
   c[1]+Math.sin(t*37)*shake*.7,c[2]+Math.cos(t*.33)*.3);
  camera.lookAt(window.__car.position.x*.82,0.8,-2.2);return}
 let a=CAMK[0],b=CAMK[CAMK.length-1];
 for(let i=0;i<CAMK.length-1;i++)if(t>=CAMK[i][0]&&t<=CAMK[i+1][0]){a=CAMK[i];b=CAMK[i+1];break}
 let f=b[0]>a[0]?(t-a[0])/(b[0]-a[0]):0;f=f*f*(3-2*f);
 const shake=Math.abs(slipDeg(t))/24*.05;
 camera.position.set(a[1][0]+(b[1][0]-a[1][0])*f+Math.sin(t*31)*shake,
  a[1][1]+(b[1][1]-a[1][1])*f+Math.sin(t*37)*shake*.7,a[1][2]+(b[1][2]-a[1][2])*f);
 camera.lookAt(window.__car.position.x*.82,0.8,-2.2)}
function worldAt(t){const s=t*SPEED;
 roadMap.offset.y=s/(340/92);roadNor.offset.y=roadMap.offset.y;roadRgh.offset.y=s/(340/30);
 walkMap.offset.y=s/(340/60);
 dashTex.offset.y=s/(340/43);wetUni.uTime.value=s/(340/26);
 for(const g of segments){let z=g.userData.base+(s%TOTAL)+30;if(z>43)z-=TOTAL;g.position.z=z;g.visible=z>-58&&z<34}
 updateDeep(s);
 const sway=Math.sin(t*.55)*1.25,swayV=Math.cos(t*.55)*1.25*.55;
 const CAR=window.__car,slip=slipDeg(t)*Math.PI/180;
 CAR.position.x=-1.5+sway;
 CAR.position.y=Math.abs(Math.sin(t*9.5))*.03+Math.sin(t*17)*.012; // nhún lò xo
 if(CAR.userData.glb){CAR.rotation.set(-swayV*.16+Math.sin(t*9)*.006,slip*.92,Math.sin(t*.8)*.02-swayV*.10);
  CAR.userData.wheels.forEach((w,i)=>{w.rotation.x=s/.34;
   w.position.y=(w.userData.y0??(w.userData.y0=w.position.y))+Math.sin(t*13+i*1.7)*.018})}
 else{CAR.rotation.set(Math.sin(t*.8)*.02,Math.PI/2+slip*.92,-swayV*.16+Math.sin(t*9)*.006);
  for(const w of CAR.userData.wheels)w.rotation.z=-s/.37}
 raceKit.position.set(CAR.position.x,0,0);raceKit.rotation.y=slip*.92;
 raceKit.userData.glow.material.opacity=.18+.30*Math.abs(slipDeg(t))/24;
 for(const sk of raceKit.userData.skids)sk.material.opacity=.75*Math.abs(slipDeg(t))/24;
 for(const rc of rivals){let z=20-(((rc.userData.off+s*rc.userData.rel)%TOTAL)+TOTAL)%TOTAL;
  rc.position.set(rc.userData.lane+Math.sin(t*.7+rc.userData.off)*.5,Math.abs(Math.sin(t*11+rc.userData.off))*.02,z);
  rc.rotation.y=Math.PI/2+Math.cos(t*.7+rc.userData.off)*.10;
  for(const w of rc.userData.wheels)w.rotation.z=-(s*rc.userData.rel)/.37}
 for(const gp of glowPools){let z=24-(((gp.userData.off+s)%130)+130)%130;gp.position.z=z}
 for(const b of bikes){const rel=b.userData.rel;
  let z=16-(((b.userData.off+s*rel)%TOTAL)+TOTAL)%TOTAL;
  b.position.set(b.userData.lane,Math.sin(t*13+b.userData.off)*.015,z);
  for(const w of b.userData.ws)w.rotation.z=-(s*rel)/.3}
 for(const pr of walkers){const ph=t*4.6+pr.userData.walkPh;
  pr.position.y=.22+Math.abs(Math.sin(ph))*.045;
  pr.rotation.y=pr.userData.walkDir>0?0:Math.PI;
  for(const[leg,arm,sd]of pr.userData.limbs){
   leg.rotation.x=Math.sin(ph)*.55*sd;arm.rotation.x=-Math.sin(ph)*.45*sd}}
 for(const f of flags){const p=f.geometry.attributes.position,base=f.userData.base;
  for(let i=0;i<p.count;i++){const x=base[i*3];
   p.setZ(i,Math.sin(x*3.2+t*7+f.position.z)*.09*(x+.85))}
  p.needsUpdate=true}
 shafts.children.forEach((m,i)=>{m.material.opacity=.11+Math.sin(t*1.3+i*1.7)*.04;
  m.position.z=-(((i*19+8+s)%150)+150)%150+12;m.lookAt(camera.position.x,m.position.y,camera.position.z);
  m.rotateZ(.62)});
 updateParticles(t);updateSmoke(t);camAt(t);
 neonLights.forEach((l,i)=>{l.position.z=18-(((i*26+6+s)%104)+104)%104});
 neonDir.position.set(camera.position.x+24,16,camera.position.z+30);neonDir.target.position.set(0,0,-8);
 sun.position.set(camera.position.x-26,20,camera.position.z-58);
 sun.target.position.set(0,0,-16)}
let _frameNo=-1;
function renderAt(t){stateAt(t);const fno=Math.round(t*30);
 if(fno!==_frameNo){_frameNo=fno;if(fno%2===0)renderer.shadowMap.needsUpdate=true}
 const subs=state.blur?[[t-1/70,.5],[t,1]]:[[t,1]]; // 11 Motion Blur: tích luỹ khung phụ
 cx.globalAlpha=1;cx.fillStyle='#000';cx.fillRect(0,0,CW,CH);
 let first=true;
 for(const[tt,alpha]of subs){worldAt(Math.max(0,tt));
  const main=tt===t;
  if(!main)renderer.setSize(W/8,H/8,false);
  if(state.reflection&&main&&fno%3===0)renderReflection(); // gương cập nhật 10Hz
  renderer.render(scene,camera);
  if(!main)renderer.setSize(W,H,false);
  cx.globalAlpha=first?1:alpha;cx.drawImage(gl,0,0,CW,CH);first=false}
 cx.globalAlpha=1;
 if(state.blur&&hudData.n===12){ // DOF 25mm: hậu cảnh/tiền cảnh mềm, xe giữa khung nét
  const dc=renderAt._dc||(renderAt._dc=document.createElement('canvas'));
  dc.width=270;dc.height=480;const dg=dc.getContext('2d');
  dg.filter='blur(5px)';dg.drawImage(gl,0,0,270,480);dg.filter='none';
  dg.globalCompositeOperation='destination-in';
  const mg=dg.createLinearGradient(0,0,0,480);
  mg.addColorStop(0,'rgba(0,0,0,.75)');mg.addColorStop(.30,'rgba(0,0,0,0)');
  mg.addColorStop(.72,'rgba(0,0,0,0)');mg.addColorStop(1,'rgba(0,0,0,.8)');
  dg.fillStyle=mg;dg.fillRect(0,0,270,480);dg.globalCompositeOperation='source-over';
  cx.drawImage(dc,0,0,CW,CH)}
 drawHUD()}
function drawHUD(){const{title,sub,n,speed,t=0}=hudData;
 cx.save();
 const _ng=CW>CH,_sc=_ng?.82:CH/1920;cx.translate((CW-1080*_sc)/2,0);cx.scale(_sc,_sc*(_ng?.68:1));
 if(!opts.hud&&opts.cheDo!=='khoe'){
  cx.shadowColor='rgba(0,0,0,.85)';cx.shadowBlur=14;cx.textAlign='center';
  if(title){cx.fillStyle='#fff';cx.font='900 58px "Noto Sans","DejaVu Sans",sans-serif';
   cx.fillText(title,540,220)}
  if(sub){cx.font='800 46px "Noto Sans","DejaVu Sans",sans-serif';
   const ws=sub.split(' ');let ls=[''],li2=0;
   for(const w of ws){if(cx.measureText(ls[li2]+' '+w).width>940&&ls[li2]){ls.push(w);li2++}
    else ls[li2]=ls[li2]?ls[li2]+' '+w:w}
   ls.forEach((l,i)=>{const y=1760-(ls.length-1-i)*58;
    cx.fillStyle='rgba(8,10,18,.55)';const w2=cx.measureText(l).width+44;
    cx.shadowBlur=0;cx.beginPath();cx.roundRect(540-w2/2,y-46,w2,62,14);cx.fill();
    cx.shadowBlur=10;cx.fillStyle='#fff';cx.fillText(l,540,y)});}
  cx.textAlign='left';cx.font='700 28px "Noto Sans","DejaVu Sans",sans-serif';
  cx.fillStyle='rgba(255,255,255,.92)';cx.fillText('by thb.id.vn',48,1862);
  cx.restore();return}cx.shadowColor='rgba(0,0,0,.85)';cx.shadowBlur=14;
 // thanh tiến trình 12 bước
 cx.fillStyle='rgba(255,255,255,.25)';cx.beginPath();cx.roundRect(86,40,908,12,6);cx.fill();
 const gr=cx.createLinearGradient(86,0,994,0);gr.addColorStop(0,'#ffb340');gr.addColorStop(1,'#ff2e5e');
 cx.fillStyle=gr;cx.beginPath();cx.roundRect(86,40,908*n/12,12,6);cx.fill();
 // chip bước trái + đồng hồ bấm giờ/góc trượt giữa (kiểu video 2)
 cx.shadowBlur=0;cx.fillStyle='#e11d2e';cx.beginPath();cx.roundRect(48,72,118,58,10);cx.fill();
 cx.fillStyle='#fff';cx.textAlign='center';cx.font='900 38px "Noto Sans","DejaVu Sans",sans-serif';
 cx.fillText(n+'/12',107,114);
 cx.fillStyle='rgba(8,10,18,.62)';cx.beginPath();cx.roundRect(392,66,296,104,14);cx.fill();
 cx.fillStyle='#ffb340';cx.font='900 52px "Noto Sans","DejaVu Sans",sans-serif';
 cx.fillText((18+t*1.37).toFixed(3),540,122);
 cx.fillStyle='#fff';cx.font='800 27px "Noto Sans","DejaVu Sans",sans-serif';
 cx.fillText('GÓC TRƯỢT '+Math.abs(Math.round(slipDeg(t)))+'°',540,158);
 cx.shadowBlur=14;cx.fillStyle='#fff';cx.font='900 54px "Noto Sans","DejaVu Sans",sans-serif';
 const words=title.split(' ');let lines=[''],li=0;
 for(const w of words){if(cx.measureText(lines[li]+' '+w).width>920&&lines[li]){lines.push(w);li++}
  else lines[li]=lines[li]?lines[li]+' '+w:w}
 lines.forEach((l,i)=>cx.fillText(l,540,252+i*64));
 cx.font='700 34px "Noto Sans","DejaVu Sans",sans-serif';cx.fillStyle='#ffe9b8';
 if(opts.cheDo==='khoe')cx.fillText(sub,540,262+lines.length*64);
 else if(sub){cx.font='800 44px "Noto Sans","DejaVu Sans",sans-serif';
  const ws=sub.split(' ');let ls=[''],li2=0;
  for(const w of ws){if(cx.measureText(ls[li2]+' '+w).width>940&&ls[li2]){ls.push(w);li2++}
   else ls[li2]=ls[li2]?ls[li2]+' '+w:w}
  ls.forEach((l,i)=>{const y=1560-(ls.length-1-i)*56;
   cx.shadowBlur=0;cx.fillStyle='rgba(8,10,18,.55)';const w2=cx.measureText(l).width+44;
   cx.beginPath();cx.roundRect(540-w2/2,y-44,w2,60,14);cx.fill();
   cx.shadowBlur=10;cx.fillStyle='#fff';cx.fillText(l,540,y)})}
 // khung debug chớp đầu mỗi bước
 const stepT=t<3.8?-1:(t-3.8)%1.45;
 if(opts.cheDo==='khoe'&&stepT>=0&&stepT<.45&&t<21.2){cx.shadowBlur=0;cx.strokeStyle='rgba(34,211,238,.85)';
  cx.lineWidth=5;cx.strokeRect(26,26,CW-52,CH-52);
  cx.fillStyle='rgba(34,211,238,.92)';cx.font='800 28px monospace';cx.textAlign='left';
  cx.fillText('DEBUG · bước '+n+'/12 · '+Math.round(3600+((speed-82)/52)*3300)+' vòng/phút',48,1846)}
 // telemetry vật lý: tải từng bánh + lò xo
 const loads=wheelLoads(t);
 cx.shadowBlur=0;cx.fillStyle='rgba(8,10,18,.55)';cx.beginPath();cx.roundRect(44,1418,300,150,16);cx.fill();
 cx.fillStyle='#7dd3fc';cx.textAlign='left';cx.font='800 25px monospace';
 cx.fillText('TẢI BÁNH kg',66,1458);
 cx.fillStyle='#fff';cx.font='700 27px monospace';
 cx.fillText(loads[0]+'  '+loads[1],66,1496);
 cx.fillText(loads[2]+'  '+loads[3],66,1534);
 // minimap tròn dưới trái
 cx.save();cx.beginPath();cx.arc(150,1710,104,0,7);cx.clip();
 cx.fillStyle='rgba(10,14,24,.78)';cx.fillRect(40,1600,220,220);
 cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=13;cx.beginPath();
 cx.moveTo(150,1820);cx.bezierCurveTo(70,1740,235,1680,150,1595);cx.stroke();
 cx.strokeStyle='#ff2e5e';cx.lineWidth=5;cx.beginPath();
 const mp=(t*.045)%1;cx.moveTo(150,1820);
 cx.bezierCurveTo(70,1740,235,1680,150,1820-(1820-1595)*mp);cx.stroke();
 cx.fillStyle='#ffb340';cx.beginPath();cx.arc(150+Math.sin(t*.55)*38,1710,13,0,7);cx.fill();
 cx.restore();cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=3;
 cx.beginPath();cx.arc(150,1710,104,0,7);cx.stroke();
 // đồng hồ tốc độ + vòng tua dưới phải
 const gx=905,gy=1695,gr2=128;
 cx.fillStyle='rgba(8,10,18,.68)';cx.beginPath();cx.arc(gx,gy,gr2,0,7);cx.fill();
 cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=4;cx.beginPath();cx.arc(gx,gy,gr2,0,7);cx.stroke();
 const rpm=rpmAt(t),fa=Math.PI*.75+(rpm-3000)/4500*Math.PI*1.5;
 cx.strokeStyle='#ff2e5e';cx.lineWidth=13;cx.beginPath();cx.arc(gx,gy,gr2-18,Math.PI*.75,fa);cx.stroke();
 cx.strokeStyle='#fff';cx.lineWidth=7;cx.beginPath();cx.moveTo(gx,gy);
 cx.lineTo(gx+Math.cos(fa)*(gr2-42),gy+Math.sin(fa)*(gr2-42));cx.stroke();
 cx.fillStyle='#fff';cx.textAlign='center';cx.font='900 62px "Noto Sans","DejaVu Sans",sans-serif';
 cx.fillText(speed,gx,gy+58);
 cx.font='700 25px "Noto Sans","DejaVu Sans",sans-serif';cx.fillStyle='#cbd5e1';
 cx.fillText('km/h · '+(rpm/1000).toFixed(1)+'k vòng',gx,gy+94);
 cx.textAlign='left';cx.fillStyle='#fff';cx.font='700 28px "Noto Sans","DejaVu Sans",sans-serif';
 cx.shadowBlur=12;if(!(opts.cheDo==='khoe'&&stepT>=0&&stepT<.45&&t<21.2))cx.fillText('Phố Việt 3D · by thb.id.vn',400,1858);
 cx.restore()}
const ready=loadSedan().then(()=>true);
maySan=true;tinhCo();
return {ready,opts,
 duration:thoiLuong,
 setTime:t=>renderAt(t),
 setOpts(patch){Object.assign(opts,patch||{});
  if(patch&&patch.kyThuat)opts.kyThuat=Object.assign({},opts.kyThuat,patch.kyThuat);
  SPEED=SPEED0*opts.tocDo;lastSig='';tinhCo()},
 chup:()=>comp.toDataURL('image/jpeg',.9),
 renderer};
}

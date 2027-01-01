import * as THREE from 'three';
// Máy cảnh "Xe bị quái đuổi" by thb.id.vn — kho map/xe/quái dựng sẵn bằng code (Three.js).
// Dùng chung: xem trước WebGL trong trình duyệt + máy dựng GitHub (headless, setTime từng khung).
export const KHO_DUOI = {
  map: [['pho','🏙️ Phố thành phố'],['cau','🌉 Cầu qua sông'],['samac','🏜️ Sa mạc'],['tuyet','❄️ Phố tuyết']],
  xe: [['buyt','🚌 Xe buýt'],['tai','🚚 Xe tải'],['canhsat','🚓 Xe cảnh sát'],['cuuho','🚑 Xe cứu hộ'],['dua','🏎️ Xe đua']],
  quai: [['bachtuoc','🐙 Bạch tuộc khổng lồ'],['xanh','👹 Quái xanh lá'],['robot','🤖 Robot khổng lồ'],['khunglong','🦖 Khủng long']],
  kieu: [['ruot','Rượt đuổi thoát thân'],['hanh_trinh','Hành trình qua nhiều map'],['chien_dau','Quái tấn công dồn dập'],['hai','Hài hước, quái vụng về']],
  goc: [['tu_dong','Tự động đổi góc'],['sau','Sau lưng quái'],['truoc','Trước mặt xe'],['ngang','Ngang hông'],['cao','Trên cao'],['thap','Thấp sát đường']],
};
const TEN = {pho:'phố thành phố',cau:'cầu qua sông',samac:'sa mạc',tuyet:'phố tuyết',
  buyt:'xe buýt',tai:'xe tải',canhsat:'xe cảnh sát',cuuho:'xe cứu hộ',dua:'xe đua',
  bachtuoc:'bạch tuộc khổng lồ',xanh:'quái xanh lá',robot:'robot khổng lồ',khunglong:'khủng long khổng lồ'};
export const HANH_DONG_QUAI={
  bachtuoc:['duoi_sat','cuon_nem','dap_vo','phun_muc','leo_nha','gam','dam','thoat'],
  xanh:['duoi_sat','nho_den','nem_xe','dam','gam','truot_nga','nhay','thoat'],
  robot:['duoi_sat','ten_lua','laze','giat_dien','quet_mat','dam','nhay','thoat'],
  khunglong:['duoi_sat','can_tha','quat_duoi','lao_vo','gam','dam','nhay','thoat'],
  kaiju:['duoi_sat','dam','gam','nem_xe','nhay','dap_vo','nho_den','thoat'],
  ranbien:['duoi_sat','lao_vo','phun_muc','gam','dap_vo','cuon_nem','nhay','thoat'],
  xuctu:['duoi_sat','cuon_nem','leo_nha','phun_muc','dap_vo','gam','dam','thoat']};
export const TEN_HANH_DONG={duoi_sat:'đuổi sát',dam:'quái đập',laze:'bắn laze',phun:'phun lửa',
  nhay:'quái nhảy',thoat:'xe thoát',vung:'quái vụng về',gam:'quái gầm rung đường',
  cuon_nem:'xúc tu cuốn ném xe',dap_vo:'đập vỡ mặt đường',leo_nha:'leo bám tòa nhà',
  phun_muc:'phun mực đen',nho_den:'nhổ đèn đường quật',nem_xe:'ném xe phụ',
  truot_nga:'trượt ngã bật dậy',ten_lua:'bắn tên lửa',giat_dien:'giậm xung điện',
  quet_mat:'mắt quét laze',can_tha:'cắn tha xe',quat_duoi:'quật đuôi',lao_vo:'lao vồ cắn'};
export function sinhCanhDuoi(o={}){
  const doDai = [30,60,90].includes(+o.doDai) ? +o.doDai : 60;
  const n = Math.max(4, Math.min(15, Math.round(doDai/6)));
  const maps = ['pho','cau','samac','tuyet'];
  const gocs = ['sau','truoc','ngang','cao','thap','sau','ngang','truoc'];
  const boQuai=HANH_DONG_QUAI[o.quai]||HANH_DONG_QUAI.bachtuoc;
  const acts = o.kieu==='hai' ? ['duoi_sat','vung',boQuai[2],'truot_nga',boQuai[3],'thoat']
    : boQuai;
  const xe = TEN[o.xe]||'xe buýt', quai = TEN[o.quai]||'quái khổng lồ';
  const y = String(o.yTuong||'').trim();
  const Xe = xe[0].toUpperCase()+xe.slice(1), Quai = quai[0].toUpperCase()+quai.slice(1);
  const CHU_ACT={
    duoi_sat:`Quái đuổi sát phía sau, ${xe} lạng qua từng khúc cua!`,
    dam:`Cú đập trúng đuôi xe, ${xe} văng lệch làn!`,
    laze:`Tia laze hụt xuống mặt đường, đường nứt toác!`,
    phun:`Quái phun lửa sượt qua, ${xe} né trong gang tấc!`,
    nhay:`Quái nhảy đáp xuống, mặt đất rung chuyển!`,
    thoat:`Thoát rồi! ${Xe} lao về phía trước, bỏ quái lại sau lưng!`,
    vung:`Quái vụng về trượt chân, ${xe} tranh thủ bỏ xa!`,
    gam:`Quái gầm vang trời, cả con đường rung lên!`,
    cuon_nem:`Xúc tu cuốn chiếc xe phụ, ném văng qua đầu ${xe}!`,
    dap_vo:`Xúc tu đập vỡ mặt đường, mảnh nhựa bắn tung tóe!`,
    leo_nha:`Bạch tuộc leo bám tòa nhà, xúc tu quật xuống đường!`,
    phun_muc:`Quái phun mực đen kịt, ${xe} mù đường vẫn lao đi!`,
    nho_den:`Quái nhổ cột đèn đường, quật ngang như cây gậy!`,
    nem_xe:`Quái nhấc bổng xe phụ, ném chặn đầu ${xe}!`,
    truot_nga:`Quái trượt ngã sóng soài rồi bật dậy đuổi tiếp!`,
    ten_lua:`Tên lửa lao xuống nổ tung mặt đường phía trước!`,
    giat_dien:`Robot giậm xung điện, tia lửa chạy dọc mặt đường!`,
    quet_mat:`Mắt robot quét laze đỏ, khóa chặt ${xe}!`,
    can_tha:`Khủng long cắn tha đuôi xe, ${xe} giằng ra bỏ chạy!`,
    quat_duoi:`Đuôi khủng long quật vỡ kính nhà, xe phụ xoay tít!`,
    lao_vo:`Khủng long lao vồ, hàm răng sập ngay sau đuôi xe!`};
  const mau=[`${Quai} xuất hiện, ${xe} tăng tốc bỏ chạy!`,
    ...acts.slice(1,-1).map(a=>CHU_ACT[a]||CHU_ACT.duoi_sat),CHU_ACT.thoat];
  const them=acts.map(a=>CHU_ACT[a]||CHU_ACT.duoi_sat);
  const canh = [];
  for(let i=0;i<n;i++){
    const map = o.kieu==='hanh_trinh' ? maps[i%4] : (o.map||'pho');
    let act;
    if(i===0)act='duoi_sat';
    else if(i===n-1)act='thoat';
    else act=acts[1+((i-1)%(acts.length-2))];
    if(canh.length&&canh[canh.length-1].hanhDong===act)
      act=acts[(acts.indexOf(act)+1)%acts.length];
    let chu=i===0?mau[0]:(CHU_ACT[act]||them[i%them.length]);
    if(i===0 && y) chu = y.length>90 ? y.slice(0,90) : y;
    canh.push({chu, map, goc:gocs[i%gocs.length], hanhDong:act});
  }
  return canh;
}

export function taoMayDuoi(gl, comp, opts0={}){
const opts = Object.assign({map:'pho', xe:'buyt', quai:'bachtuoc', kieu:'ruot', doDai:60,
  khung:'ngang', chatLuong:'vua', tieuDe:'Xe bị quái đuổi', kichBan:[], canh:null,
  thoiLuongCau:[], assetBase:'assets/', yTuong:''}, opts0);
let W=1440,H=810,CW=1920,CH=1080;
const cx = comp.getContext('2d');
const renderer = new THREE.WebGLRenderer({canvas:gl, antialias:false, preserveDrawingBuffer:true});
renderer.setPixelRatio(1); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, 16/9, .1, 420);
const rnd = (s=>()=>((s=(s*16807)%2147483647)/2147483647))(987654321);
const R = (a,b)=>a+rnd()*(b-a);
const lam = c=>new THREE.MeshLambertMaterial({color:c});
const std = (c,r=.75,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function box(w,h,d,mat,x=0,y=0,z=0){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
  o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o}
function cyl(rt,rb,h,mat,x=0,y=0,z=0,seg=12){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);
  o.position.set(x,y,z);o.castShadow=true;return o}
function sph(r,mat,x=0,y=0,z=0){const o=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),mat);
  o.position.set(x,y,z);o.castShadow=true;return o}
function cone(r,h,mat,x=0,y=0,z=0,seg=12){const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg),mat);
  o.position.set(x,y,z);o.castShadow=true;return o}

/* ---------- trời / sáng theo map ---------- */
const SKY = {pho:[0x3565a0,0xd7e4ee,0xb9c9d6,0xfff3e0], cau:[0x3d6fb4,0xe8eef2,0xc3d5e2,0xfff2dd],
  samac:[0x4a90d9,0xf2e3b8,0xe8d9ae,0xfff6dd], tuyet:[0x6d8cae,0xe6eef6,0xd3e0ec,0xffffff]};
const skyUni = {top:{value:new THREE.Color(0x2a3a6e)},mid:{value:new THREE.Color(0x8fa3c8)},bot:{value:new THREE.Color(0xd97a4a)}};
scene.add(new THREE.Mesh(new THREE.SphereGeometry(300,24,14), new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,
  uniforms:skyUni, vertexShader:'varying vec3 vW;void main(){vW=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 vW;uniform vec3 top,mid,bot;void main(){float h=clamp(vW.y,-.05,1.);
   vec3 c=mix(bot,mid,smoothstep(0.,.16,h));c=mix(c,top,smoothstep(.14,.5,h));gl_FragColor=vec4(c,1.);}`})));
const sun = new THREE.DirectionalLight(0xfff3e0,3.1); sun.position.set(-30,42,-40);
sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.radius=4; sun.shadow.bias=-.0005; sun.shadow.normalBias=.04;
Object.assign(sun.shadow.camera,{left:-32,right:32,top:40,bottom:-40,near:5,far:180});
scene.add(sun, sun.target, new THREE.HemisphereLight(0xcfe0f2,0x5a5248,.98));
scene.fog = new THREE.Fog(0xb9c9d6, 62, 215);
/* HDRI thu tuc: bau troi + mat troi + mat dat -> phan chieu PBR tren kinh/son xe */
(function(){try{
  const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,512);
  gr.addColorStop(0,'#2e5d94');gr.addColorStop(.42,'#8fb4d4');gr.addColorStop(.52,'#dfe9f0');
  gr.addColorStop(.56,'#8a8d90');gr.addColorStop(1,'#4c4a46');
  g.fillStyle=gr;g.fillRect(0,0,1024,512);
  const sg=g.createRadialGradient(300,150,4,300,150,120);
  sg.addColorStop(0,'rgba(255,252,240,1)');sg.addColorStop(.12,'rgba(255,240,210,.95)');
  sg.addColorStop(1,'rgba(255,240,210,0)');g.fillStyle=sg;g.fillRect(120,0,380,320);
  g.fillStyle='rgba(70,76,84,.55)';
  for(let i=0;i<46;i++){const w=18+((i*37)%50),h=26+((i*53)%64);
    g.fillRect((i*97)%1024,272-h,w,h)}
  const tex=new THREE.CanvasTexture(c);
  tex.mapping=THREE.EquirectangularReflectionMapping;tex.colorSpace=THREE.SRGBColorSpace;
  const pm=new THREE.PMREMGenerator(renderer);
  scene.environment=pm.fromEquirectangular(tex).texture;
  scene.environmentIntensity=.8;
}catch(e){console.warn('env loi',e)}})();

/* ---------- đường + mặt đất ---------- */
function roadTex(){const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');
  g.fillStyle='#2f3237';g.fillRect(0,0,512,512);
  for(let i=0;i<15000;i++){g.fillStyle=['#26292e','#383c42','#43484f','#202327'][(rnd()*4)|0];
    g.globalAlpha=R(.12,.55);g.fillRect(rnd()*512,rnd()*512,R(1,3),R(1,3))}
  g.globalAlpha=.5;g.fillStyle='#24262a';
  for(let i=0;i<7;i++)g.fillRect(rnd()*512,rnd()*512,R(40,130),R(24,80));
  g.globalAlpha=.35;g.strokeStyle='#191b1e';g.lineWidth=2;
  for(let i=0;i<10;i++){g.beginPath();let x=rnd()*512,y=rnd()*512;g.moveTo(x,y);
    for(let j=0;j<6;j++){x+=R(-46,46);y+=R(10,54);g.lineTo(x,y)}g.stroke()}
  g.globalAlpha=1;g.fillStyle='rgba(240,232,210,.92)';g.fillRect(246,16,20,215);
  g.fillStyle='rgba(232,226,210,.88)';g.fillRect(14,0,13,512);g.fillRect(485,0,13,512);
  g.fillStyle='rgba(240,232,210,.5)';g.fillRect(126,0,9,512);g.fillRect(377,0,9,512);
  for(let i=0;i<1500;i++){g.fillStyle='#2f3237';g.globalAlpha=R(.2,.7);
    g.fillRect(240+rnd()*32,rnd()*512,R(1,5),R(1,5))}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,26);
  t.colorSpace=THREE.SRGBColorSpace;return t}
const roadT = roadTex();
const road = new THREE.Mesh(new THREE.PlaneGeometry(11,340), new THREE.MeshStandardMaterial({map:roadT,roughness:.74,metalness:.04,envMapIntensity:.5}));
road.rotation.x=-Math.PI/2; road.position.z=-40; road.receiveShadow=true; scene.add(road);
const groundMat = lam(0x6a7a52);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(340,340), groundMat);
ground.rotation.x=-Math.PI/2; ground.position.set(0,-.06,-40); ground.receiveShadow=true; scene.add(ground);
const waterMat = new THREE.MeshStandardMaterial({color:0x1d6f9e,roughness:.18,metalness:.35});
const water = new THREE.Mesh(new THREE.PlaneGeometry(340,340), waterMat);
water.rotation.x=-Math.PI/2; water.position.set(0,-3.2,-40); water.visible=false; scene.add(water);


/* ---------- kho model 3D thật (GLB, CC0/CC-BY — xem assets/CREDITS.md) ----------
   Model lỗi tải -> fallback khối code cũ, không kẹt. Mặt trước model đều +Z,
   xoay PI cho xe/quái chạy về -Z như quy ước cũ. */
const MODEL_XE = {
  buyt:{f:'realistic/city-transit-bus.glb',dai:9.6,rong:2.7,cao:3.2},
  tai:{f:'realistic/beverage-delivery-truck.glb',dai:7.8,rong:2.6,cao:3.4},
  canhsat:{f:'realistic/european-police-car.glb',dai:4.9,rong:2.15,cao:1.95,den:1.98},
  cuuho:{f:'realistic/box-ambulance-truck.glb',dai:6.6,rong:2.5,cao:3.2,den:3.25},
  dua:{f:'realistic/classic-rally-car.glb',dai:4.7,rong:2.05,cao:1.6}};
const MODEL_QUAI = {
  bachtuoc:{f:'mint/kraken.glb',cao:9.5,clip:'Run',clipDam:'Attack',rig:1,kind:0,amp:1},
  xanh:{f:'mint/ogre.glb',cao:9.5,clip:'Run',clipDam:'Attack',rig:1},
  robot:{f:'mint/robot.glb',cao:10.5,clip:'Run',clipDam:'Attack',rig:1},
  khunglong:{f:'mint/trex.glb',cao:9.5,clip:'Run',clipDam:'Attack',gapThem:1.2,rig:1},
  kaiju:{f:'mint/kaiju.glb',cao:10.5,clip:'Run',clipDam:'Attack',rig:1},
  ranbien:{f:'mint/serpent.glb',cao:11,clip:'Run',clipDam:'Attack',rig:1},
  xuctu:{f:'mint/tentacled.glb',cao:9.5,clip:'Run',clipDam:'Attack',rig:1,kind:0,amp:1}};
/* Bien dang mem procedural tren model tinh: xuc tu vay theo song, tay/chan/ham/duoi
   chuyen dong theo nhip chay, than phap phong — het cung do ca khoi. uT/uSlam dung
   chung, set theo t tuyet doi nen 4 luong dung khop nhau. */
const quaiUni={uT:{value:0},uSlam:{value:0}};
function ganBienDangMem(obj,meta){
  obj.traverse(m=>{if(!m.isMesh)return;
    m.geometry.computeBoundingBox();
    const bb=m.geometry.boundingBox;
    const mat=m.material.clone();m.material=mat;
    mat.onBeforeCompile=sh=>{
      sh.uniforms.uT=quaiUni.uT;sh.uniforms.uSlam=quaiUni.uSlam;
      sh.uniforms.uKind={value:meta.kind||0};sh.uniforms.uAmp={value:meta.amp||1};
      sh.uniforms.uMin={value:bb.min};sh.uniforms.uMax={value:bb.max};
      sh.vertexShader='uniform float uT;uniform float uSlam;uniform float uKind;uniform float uAmp;uniform vec3 uMin;uniform vec3 uMax;\n'
        +sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        {
          vec3 q=(transformed-uMin)/max(uMax-uMin,vec3(.001));
          float ny=q.y; float side=transformed.x>=0.?1.:-1.;
          float ph=uT*5.2;
          if(uKind<.5){ /* kraken: xuc tu song tung tua + than phap phong */
            float tentW=1.-smoothstep(.16,.48,ny);
            float ang=atan(transformed.z,transformed.x);
            float dot3=floor((.48-ny)*7.)/7.; /* dot xuc tu: gap theo tung khuc */
            float song=uT*6.5+ang*3.+dot3*11.;
            vec2 rad=normalize(transformed.xz+vec2(.001));
            vec2 tang=vec2(-rad.y,rad.x);
            transformed.xz+=rad*sin(song)*.24*tentW*uAmp+tang*cos(song*.83)*.17*tentW;
            transformed.y+=cos(song)*.15*tentW+sin(uT*5.2+ang*4.)*.06*tentW;
            float truoc=tentW*smoothstep(.52,.85,q.z);
            transformed.z+=uSlam*.85*truoc;
            transformed.y-=uSlam*.78*truoc;
            float headW=smoothstep(.52,.9,ny);
            transformed.x+=sin(uT*2.7)*.07*headW;
            transformed.xz*=1.+.028*sin(uT*3.4)*headW;
            transformed.y+=sin(ph)*.02*headW;
          }else if(uKind<1.5){ /* ogre/robot: chan buoc, tay vung nguoc, dau lac, ham */
            float legW=(1.-smoothstep(.05,.45,ny))*(1.-smoothstep(.3,.46,abs(q.x-.5)));
            float lp=ph+(side>0.?0.:3.14159);
            transformed.z+=sin(lp)*.23*legW*uAmp;
            transformed.y+=max(0.,cos(lp))*.09*legW*uAmp;
            float armW=smoothstep(.3,.47,abs(q.x-.5))*(1.-smoothstep(.76,.92,ny))*smoothstep(.32,.48,ny);
            float ap=ph+(side>0.?3.14159:0.);
            transformed.z+=sin(ap)*.27*armW*uAmp;
            transformed.y+=max(0.,cos(ap))*.04*armW*uAmp;
            if(side>0.){transformed.z+=uSlam*.6*armW;transformed.y-=uSlam*.42*armW;}
            float torsoW=smoothstep(.42,.68,ny)*(1.-smoothstep(.74,.94,ny));
            float tw=sin(ph)*.09*torsoW*uAmp;
            transformed.xz=mat2(cos(tw),-sin(tw),sin(tw),cos(tw))*transformed.xz;
            transformed.x*=1.+.022*sin(uT*3.1)*torsoW;
            float headW=smoothstep(.8,.96,ny);
            transformed.x+=sin(uT*2.6)*.035*headW;
            transformed.y+=sin(ph*2.)*.022*headW;
            float jawW=headW*(1.-smoothstep(.84,.9,ny))*smoothstep(.5,.85,q.z);
            transformed.y-=(.5+.5*sin(uT*2.6))*.05*jawW;
          }else{ /* T-Rex: chan buoc, duoi vay, dau bob, ham ha */
            float legW=(1.-smoothstep(.05,.42,ny));
            float lp=ph+(side>0.?0.:3.14159);
            transformed.z+=sin(lp)*.17*legW*uAmp;
            transformed.y+=max(0.,cos(lp))*.045*legW*uAmp;
            float tailW=1.-smoothstep(.08,.4,q.z);
            transformed.x+=sin(uT*3.6-q.z*5.)*.14*tailW;
            transformed.y+=sin(uT*3.6-q.z*5.+1.2)*.03*tailW;
            float headW=smoothstep(.66,.9,q.z);
            transformed.y+=sin(ph)*.04*headW;
            transformed.x+=sin(uT*2.4)*.03*headW;
            float jawW=headW*(1.-smoothstep(.42,.58,ny));
            transformed.y-=(.5+.5*sin(uT*2.6))*.07*jawW;
            if(uSlam>0.){transformed.z+=uSlam*.3*headW;transformed.y-=uSlam*.22*headW;}
            float bodyW=smoothstep(.35,.6,ny)*(1.-smoothstep(.8,.98,ny));
            transformed.x*=1.+.02*sin(uT*3.2)*bodyW;
          }
        }`);
    };
    mat.customProgramCacheKey=()=>'quai-mem-'+(meta.kind||0);
  });
}
const MODEL_TRAFFIC = [
  {f:'realistic/black-city-taxi.glb',dai:4.8,rong:2.1,cao:1.9},
  {f:'realistic/red-fire-truck.glb',dai:7.4,rong:2.6,cao:3.3},
  {f:'kenney-car-kit/sedan.glb',dai:4.6,rong:2.1,cao:1.9},
  {f:'kenney-car-kit/suv.glb',dai:4.8,rong:2.15,cao:2}];
const MODEL_PROP = {
  nha_a:'kenney-city-kit-commercial/building-a.glb',nha_b:'kenney-city-kit-commercial/building-b.glb',
  nha_c:'kenney-city-kit-commercial/building-c.glb',nha_e:'kenney-city-kit-commercial/building-e.glb',
  nha_g:'kenney-city-kit-commercial/building-g.glb',nha_i:'kenney-city-kit-commercial/building-i.glb',
  nha_k:'kenney-city-kit-commercial/building-k.glb',nha_n:'kenney-city-kit-commercial/building-n.glb',
  thap_a:'kenney-city-kit-commercial/building-skyscraper-a.glb',
  thap_c:'kenney-city-kit-commercial/building-skyscraper-c.glb',
  nha_pho_a:'kenney-city-kit-suburban/building-type-a.glb',nha_pho_b:'kenney-city-kit-suburban/building-type-b.glb',
  nha_pho_c:'kenney-city-kit-suburban/building-type-c.glb',nha_pho_e:'kenney-city-kit-suburban/building-type-e.glb',
  cay_lon:'kenney-city-kit-suburban/tree-large.glb',cay_nho:'kenney-city-kit-suburban/tree-small.glb',
  den_cong:'kenney-city-kit-roads/light-curved.glb',den_giao_thong:'kenney-city-kit-roads/traffic-light.glb',
  cone:'kenney-city-kit-roads/construction-cone.glb',rao:'kenney-city-kit-roads/construction-barrier.glb',
  bien:'kenney-city-kit-roads/sign-highway.glb',tru_cau:'kenney-city-kit-roads/bridge-pillar.glb',
  cay_soi:'kenney-nature-kit/tree_oak.glb',cay_dua:'kenney-nature-kit/tree_palmTall.glb',
  thong:'kenney-nature-kit/tree_pineTallA_detailed.glb',thong_tron:'kenney-nature-kit/tree_pineRoundA.glb',
  xuong_rong:'kenney-nature-kit/cactus_tall.glb',xuong_rong_nho:'kenney-nature-kit/cactus_short.glb',
  da:'kenney-nature-kit/rock_largeA.glb',da_cao:'kenney-nature-kit/rock_tallA.glb',
  vach:'kenney-nature-kit/cliff_large_rock.glb',bui:'kenney-nature-kit/plant_bushDetailed.glb',den_real:'realistic/street_lamp_01.glb',
  hydrant:'realistic/fire_hydrant.glb',rao_real:'realistic/concrete_road_barrier.glb',
  aircon:'realistic/exterior_aircon_unit.glb'};
const NHA_PHO=['nha_a','nha_b','nha_c','nha_e','nha_g','nha_i','nha_k','nha_n','thap_a','thap_c'];
const PROP_THEO_MAP={pho:[...NHA_PHO,'cay_soi','cay_dua','cay_lon','den_cong','den_real','den_giao_thong','cone','rao','rao_real','bien','hydrant','aircon'],
  cau:['tru_cau','cone','rao','den_cong','cay_dua'],
  samac:['xuong_rong','xuong_rong_nho','da','da_cao','vach','bui'],
  tuyet:['thong','thong_tron','nha_pho_a','nha_pho_b','nha_pho_c','nha_pho_e','den_cong','cay_lon']};
let gltfLoader=null, skeletonClone=null, loaderSanSang=null;
function moLoader(){
  if(!loaderSanSang)loaderSanSang=Promise.all([import('./gltf.js'),import('./gltf-skeleton.js')])
    .then(([a,b])=>{gltfLoader=new a.GLTFLoader();skeletonClone=b.clone;return true})
    .catch(e=>{console.warn('gltf loader loi, dung khoi code',e);return false});
  return loaderSanSang}
const khoTemplate=new Map(), daNap=new Map();
function chuanHoaModel(gltf,meta){
  const inner=gltf.scene;
  if(meta.quay!==false)inner.rotation.y=(meta.quayGoc!==undefined?meta.quayGoc:Math.PI);
  const wrap=new THREE.Group();wrap.add(inner);
  let bb=new THREE.Box3().setFromObject(wrap);const sz=bb.getSize(new THREE.Vector3());
  let sx,sy,szz;
  if(meta.dai){const s=meta.dai/Math.max(.001,sz.z);
    sx=Math.min(s,(meta.rong||9)/Math.max(.001,sz.x));
    sy=Math.min(s,(meta.cao||9)/Math.max(.001,sz.y));szz=s}
  else{const s=(meta.cao||1)/Math.max(.001,sz.y);sx=sy=szz=s}
  inner.scale.set(sx,sy,szz);
  bb=new THREE.Box3().setFromObject(wrap);
  const c=bb.getCenter(new THREE.Vector3());
  inner.position.x-=c.x;inner.position.z-=c.z;inner.position.y-=bb.min.y;
  bb=new THREE.Box3().setFromObject(wrap);
  wrap.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.userData.dungChung=true;
    const ms=Array.isArray(o.material)?o.material:[o.material];
    for(const m of ms){if(m&&m.map)m.map.anisotropy=4;
      if(m&&'roughness' in m)m.roughness=Math.max(m.roughness,.28);
      if(m&&'metalness' in m)m.metalness=Math.min(m.metalness,.55);
      if(m&&'envMapIntensity' in m)m.envMapIntensity=.85;
      if(meta.sang&&m&&m.color)m.color.multiplyScalar(meta.sang)}}});
  if(meta.tint)wrap.traverse(o=>{if(o.isMesh){o.material=o.material.clone();
    if(o.material.color)o.material.color.set(meta.tint)}});
  return {obj:wrap,animations:gltf.animations||[],size:bb.getSize(new THREE.Vector3())}}
function napModel(key,file,meta){
  if(khoTemplate.has(key))return khoTemplate.get(key);
  const pr=moLoader().then(ok=>ok?gltfLoader.loadAsync(opts.assetBase+file):null)
    .then(g=>g?chuanHoaModel(g,meta):null)
    .then(tpl=>{if(tpl){daNap.set(key,tpl);
        if(key.startsWith('xe:')&&opts.xe===key.slice(3))curXe='';
        if(key.startsWith('quai:')&&opts.quai===key.slice(5))curQuai='';
        if(key.startsWith('prop:')||key.startsWith('traffic:'))curMap='';}
      return tpl})
    .catch(e=>{console.warn('model loi',file,e);return null});
  khoTemplate.set(key,pr);return pr}
function napCanThiet(){
  const jobs=[napModel('xe:'+opts.xe,MODEL_XE[opts.xe].f,MODEL_XE[opts.xe]),
              napModel('quai:'+opts.quai,MODEL_QUAI[opts.quai].f,MODEL_QUAI[opts.quai])];
  const maps=new Set(canhList().map(c=>c.map||opts.map));maps.add(opts.map);
  for(const m of maps)for(const k of (PROP_THEO_MAP[m]||[]))
    jobs.push(napModel('prop:'+k,MODEL_PROP[k],{cao:1,quay:false}));
  if(maps.has('pho')||maps.has('tuyet'))
    MODEL_TRAFFIC.forEach((t,i)=>jobs.push(napModel('traffic:'+i,t.f,t)));
  return jobs}
function cloneTemplate(tpl){
  const o=(tpl.animations.length&&skeletonClone)?skeletonClone(tpl.obj):tpl.obj.clone(true);
  o.traverse(x=>{if(x.isMesh)x.userData.dungChung=true});
  return o}
function propModel(key,cao,x,z,rotY=0,tuyetTrang=false){
  const tpl=daNap.get('prop:'+key);if(!tpl)return null;
  const o=cloneTemplate(tpl);o.scale.setScalar(cao);
  o.position.set(x,0,z);o.rotation.y=rotY;
  if(tuyetTrang)o.traverse(m=>{if(m.isMesh){m.material=m.material.clone();
    if(m.material.color)m.material.color.lerp(new THREE.Color(0xf4f8ff),.62)}});
  return o}
function trafficModel(i,x,z,huong){
  const tpl=daNap.get('traffic:'+(i%MODEL_TRAFFIC.length));if(!tpl)return null;
  const o=cloneTemplate(tpl);o.position.set(x,0,z);
  o.rotation.y=huong>0?Math.PI:0; /* huong>0: chay -Z cung chieu xe chinh (model da xoay PI) */
  return o}

/* ---------- kho cảnh theo map (đoạn lặp 16m x 9) ---------- */
const SEG=16, SEGN=9, TOTAL=SEG*SEGN;
let segGroup=null, flags=[], vatList=[];
function building(side,i){const g=new THREE.Group(),h=R(9,17);
  const cols=[0xe8d8b8,0xd9b48f,0xcfe0d8,0xe6c9c0,0xf0e3c0,0xb8c8e0];
  const b=box(8,h,13,lam(cols[i%6]),side*14.5,h/2,0);g.add(b);
  g.add(box(8.7,.5,13.7,lam(0x8a4a38),side*14.5,h+.25,0));
  const win=lam(0x33424f), winLit=new THREE.MeshLambertMaterial({color:0xffd98a,emissive:0xcc8a2a,emissiveIntensity:.7});
  for(let r2=0;r2<Math.floor(h/3);r2++)for(let c2=0;c2<4;c2++)
    g.add(box(.15,1.5,1.7,rnd()<.4?winLit:win,side*10.45,2.2+r2*3,-4.8+c2*3.2));
  const signCols=[0xa31f16,0x14532d,0xb45309,0x0f4c5c,0x831843];
  const sign=box(.3,1.7,7,new THREE.MeshLambertMaterial({color:signCols[i%5],emissive:signCols[i%5],emissiveIntensity:.45}),side*10.4,4.6,0);
  g.add(sign); g.add(box(2.6,.12,8,lam([0xb3402e,0x2e6e5e,0xc9862b][i%3]),side*9.3,3.4,0));
  return g}
let leafTex=null;
function leafTexture(){if(leafTex)return leafTex;
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  const r2=(s=>()=>((s=(s*16807)%2147483647)/2147483647))(777001);
  for(let i=0;i<900;i++){const a=r2()*6.283,rr=Math.pow(r2(),.55)*112;
    const x=128+Math.cos(a)*rr,y=128+Math.sin(a)*rr*.92;
    const tone=['#1d3d1a','#274f22','#315c29','#3a6a31','#172f16','#446f36'][(r2()*6)|0];
    g.fillStyle=tone;g.globalAlpha=.75+r2()*.25;
    g.beginPath();g.ellipse(x,y,4+r2()*8,2.5+r2()*5,a,0,6.29);g.fill()}
  g.globalAlpha=1;leafTex=new THREE.CanvasTexture(c);
  leafTex.colorSpace=THREE.SRGBColorSpace;
  return leafTex}
function tree(x,z,s=1,tuyet=false){const g=new THREE.Group();
  const bark=std(0x4a3826,.95);
  g.add(cyl(.13*s,.26*s,3.6*s,bark,0,1.8*s,0,8));
  for(let i=0;i<4;i++){const a=i*1.7+.4,br=cyl(.05*s,.1*s,2.1*s,bark,Math.cos(a)*.7*s,4*s,Math.sin(a)*.7*s,6);
    br.rotation.z=Math.cos(a)*.75;br.rotation.x=-Math.sin(a)*.75;g.add(br)}
  if(tuyet){const leaf=std(0x2c5c4a,.9);
    g.add(cone(1.7*s,3.6*s,leaf,0,4.4*s,0,10));g.add(cone(1.25*s,2.6*s,leaf,0,6.2*s,0,10));
    g.add(cone(.8*s,1.6*s,lam(0xf4f8ff),0,7.4*s,0,10))}
  else{const lm=new THREE.MeshStandardMaterial({map:leafTexture(),transparent:true,alphaTest:.32,
      side:THREE.DoubleSide,roughness:.95});
    for(let i=0;i<3;i++){const pl=new THREE.Mesh(new THREE.PlaneGeometry(4.6*s,4.2*s),lm);
      pl.position.y=5.1*s;pl.rotation.y=i*Math.PI/3;pl.castShadow=true;g.add(pl)}
    const top=new THREE.Mesh(new THREE.PlaneGeometry(3.6*s,3.6*s),lm);
    top.rotation.x=-Math.PI/2.6;top.position.y=6.4*s;g.add(top)}
  g.position.set(x,0,z);return g}
function lamp(x,z){const g=new THREE.Group(),m=std(0x3c4448,.5,.6);
  g.add(cyl(.08,.1,6.6,m,0,3.3,0,7));
  const arm=box(2.4,.1,.1,m,x>0?-1.1:1.1,6.55,0);g.add(arm);
  const bulb=sph(.2,new THREE.MeshStandardMaterial({color:0xffe2ae,emissive:0xffb45e,emissiveIntensity:2.2}),x>0?-2.2:2.2,6.45,0);
  g.add(bulb);g.position.set(x,0,z);return g}

/* Mat tien nha pho texture that ve bang canvas: gach, cua so sang den, bien hieu, mai hien */
const FACADE_SIGNS=[['PHỞ BÒ','#8c1d12'],['CÀ PHÊ','#173f2a'],['TẠP HÓA','#8a4a10'],['SỬA XE','#0f4256'],['BÁNH MÌ','#6d1436'],['TRÀ SỮA','#6d2a10'],['ĐIỆN THOẠI','#1c3468'],['CƠM TẤM','#5d340e']];
const facadeMats=[];let concreteMat=null;
function concreteTexture(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  g.fillStyle='#a79c8c';g.fillRect(0,0,256,256);
  for(let i=0;i<5200;i++){g.fillStyle=['#978b7a','#b5a996','#8d8172','#c0b4a0'][(rnd()*4)|0];
    g.globalAlpha=R(.08,.3);g.fillRect(rnd()*256,rnd()*256,R(1,4),R(1,4))}
  g.globalAlpha=.5;g.fillStyle='#6e6355';
  for(let i=0;i<12;i++)g.fillRect(rnd()*256,0,R(2,7),R(40,190));
  g.globalAlpha=1;const t=new THREE.CanvasTexture(c);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t}
function facadeMat(i){
  if(facadeMats[i%8])return facadeMats[i%8];
  const c=document.createElement('canvas');c.width=640;c.height=1024;const g=c.getContext('2d');
  const base=['#b7a78d','#a99a84','#c2b096','#9d9080','#b3a189','#aa9c86','#bcab92','#a2947e'][i%8];
  g.fillStyle=base;g.fillRect(0,0,640,1024);
  for(let n=0;n<9000;n++){g.fillStyle=`rgba(${55+rnd()*70|0},${45+rnd()*55|0},${30+rnd()*35|0},${R(.04,.16)})`;
    g.fillRect(rnd()*640,rnd()*1024,R(1,5),R(1,5))}
  g.fillStyle='rgba(70,58,44,.35)';
  for(let y=0;y<1024;y+=128)g.fillRect(0,y,640,3);
  for(let r2=0;r2<6;r2++)for(let c2=0;c2<4;c2++){const x=44+c2*152,y=40+r2*128;
    g.fillStyle='rgba(52,42,32,.9)';g.fillRect(x-6,y-6,112,100);
    const gr=g.createLinearGradient(x,y,x+100,y+88);
    gr.addColorStop(0,'#9db8cc');gr.addColorStop(.38,'#4d687f');gr.addColorStop(.62,'#2c4256');gr.addColorStop(1,'#5d7d96');
    g.fillStyle=gr;g.fillRect(x,y,100,88);
    g.fillStyle='rgba(255,255,255,.28)';g.beginPath();
    g.moveTo(x+10,y+88);g.lineTo(x+52,y);g.lineTo(x+74,y);g.lineTo(x+32,y+88);g.fill();
    g.fillStyle='#3a2e22';g.fillRect(x+47,y,6,88);g.fillRect(x,y+42,100,5);
    g.fillStyle='rgba(40,34,28,.55)';g.fillRect(x-8,y+94,116,7);
    if(rnd()<.5){g.fillStyle='#c8ccd0';g.fillRect(x+62,y+100,36,24);
      g.fillStyle='#7e868e';for(let k=0;k<4;k++)g.fillRect(x+65,y+104+k*5,30,2)}
    if(rnd()<.4){g.strokeStyle='rgba(45,40,36,.8)';g.lineWidth=3;
      g.strokeRect(x-14,y+58,128,44);
      for(let k=0;k<7;k++){g.beginPath();g.moveTo(x-8+k*19,y+58);g.lineTo(x-8+k*19,y+102);g.stroke()}}}
  const [txt,col]=FACADE_SIGNS[i%8];
  g.fillStyle='rgba(24,28,32,.94)';g.fillRect(0,824,640,200);
  for(let c2=0;c2<3;c2++){const x=26+c2*212;
    const gr=g.createLinearGradient(x,884,x,1024);
    gr.addColorStop(0,'#6d8aa0');gr.addColorStop(1,'#1e2e3c');
    g.fillStyle=gr;g.fillRect(x,884,184,140);
    g.fillStyle='rgba(255,255,255,.2)';g.beginPath();
    g.moveTo(x+16,1024);g.lineTo(x+84,884);g.lineTo(x+118,884);g.lineTo(x+50,1024);g.fill()}
  g.fillStyle=col;g.fillRect(0,824,640,58);
  g.fillStyle='#f5efe2';g.font='800 40px "Noto Sans",sans-serif';g.textAlign='center';
  g.fillText(txt,320,866);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const m=new THREE.MeshStandardMaterial({map:t,roughness:.82,envMapIntensity:.35});
  facadeMats[i%8]=m;
  try{new THREE.TextureLoader().load(opts.assetBase+'real2/tex/facade'+[21,24,17][i%3]+'.jpg',
    tx=>{tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
      tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(.55,.72);m.color.setRGB(1.28,1.24,1.18);
      m.map=tx;m.needsUpdate=true},undefined,()=>{})}catch(e){}
  return m}
function buildingReal(side,i){
  const h=15+((i*37)%11),g=new THREE.Group();
  if(!concreteMat)concreteMat=new THREE.MeshStandardMaterial({map:concreteTexture(),roughness:.92,envMapIntensity:.25});
  const roof=new THREE.MeshStandardMaterial({color:0x5d5850,roughness:.96});
  const mats=[concreteMat,concreteMat,roof,roof,concreteMat,concreteMat];
  mats[side<0?0:1]=facadeMat(i);
  const b=new THREE.Mesh(new THREE.BoxGeometry(9.5,h,15.6),mats);
  b.position.set(side*15.2,h/2,0);b.castShadow=true;b.receiveShadow=true;
  b.userData.vat='nha';g.add(b);
  const par=box(9.9,.55,16,roof,side*15.2,h+.27,0);g.add(par);
  const tank=cyl(.9,.9,1.5,std(0x8a929c,.5,.5),side*16.5,h+1.25,-4,14);g.add(tank);
  g.add(box(2.2,1.1,2.6,roof,side*14,h+.8,4.5));
  return g}
let _paving=null;
function pavingMat(){if(_paving)return _paving;
  _paving=new THREE.MeshStandardMaterial({color:0x9a958c,roughness:.94,envMapIntensity:.25});
  try{new THREE.TextureLoader().load(opts.assetBase+'real2/tex/paving.jpg',tx=>{
    tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;
    tx.repeat.set(1.4,7);tx.anisotropy=8;_paving.map=tx;_paving.color.set(0xffffff);
    _paving.needsUpdate=true},undefined,()=>{})}catch(e){}
  return _paving}
function segPho(i){const g=new THREE.Group();
  g.add(buildingReal(-1,i),buildingReal(1,i+3));
  const cay1=tree(-8.9,R(-5,5),R(.85,1.1)),cay2=tree(8.9,R(-5,5),R(.85,1.1));
  cay1.userData.vat='cay';cay2.userData.vat='cay';g.add(cay1,cay2);
  const sdDen=i%4===0?-1:1;
  const den=propModel(i%4===0?'den_real':'den_cong',6.6,sdDen*6.2,3,sdDen<0?Math.PI/2:-Math.PI/2);
  if(den)den.userData.vat='den';
  if(i%2===0)g.add(den||lamp(sdDen*6.2,3));
  if(i%3===0){const tg=propModel('den_giao_thong',4.6,6.4,-4,0);if(tg)g.add(tg)}
  if(i%3===1){const bn=propModel('bien',4.2,-9.9,-3,0);if(bn)g.add(bn)}
  const coneM=propModel('cone',.78,(i%2?4.9:-4.9),R(-6,6),0);if(coneM){coneM.userData.vat='cone';g.add(coneM)}
  if(i%2===1){const rao=propModel('rao_real',1.05,5.1,R(-5,5),0)||propModel('rao',1.05,5.1,R(-5,5),Math.PI/2);if(rao){rao.userData.vat='rao';g.add(rao)}}
  if(i%3===2){const hy=propModel('hydrant',.95,-6.6,R(-6,6),R(0,6.28));if(hy){hy.userData.vat='cone';g.add(hy)}}
  if(i%2===0){const ac=propModel('aircon',1.1,(i%4===0?-10.3:10.3),R(-5,5),i%4===0?Math.PI/2:-Math.PI/2);
    if(ac){ac.position.y=R(3.5,7);g.add(ac)}}
  const xeDau=trafficModel(i,i%2?4.35:-4.35,R(-5,5),i%2?1:-1);if(xeDau){xeDau.userData.vat='traffic';xeDau.userData.huong=i%2?1:-1;g.add(xeDau)}
  for(const sd of[-1,1]){const via=box(3.4,.24,SEG,pavingMat(),sd*7.2,.12,0);g.add(via);g.add(box(.34,.3,SEG,lam(0xd8d2c2),sd*5.65,.15,0))}
  return g}
function segCau(i){const g=new THREE.Group(),steel=std(0xb3402e,.45,.55),conc=lam(0xb8bcc2);
  for(const sd of[-1,1]){g.add(box(.5,1.1,SEG,conc,sd*5.9,.55,0));
    g.add(box(.22,.22,SEG,steel,sd*5.9,1.55,0));
    for(let j=0;j<4;j++)g.add(box(.16,1.5,.16,steel,sd*5.9,.95,-SEG/2+2+j*4));
    if(i%3===0){g.add(box(1.1,17,1.1,steel,sd*6.6,8.5,0));
      for(let j=0;j<5;j++){const cab=cyl(.045,.045,15,steel,sd*6.1,9,-6+j*3,5);
        cab.rotation.x=(j-2)*.42;g.add(cab)}}}
  if(i%3===0){g.add(box(14.4,1,1.1,steel,0,16.4,0));
    for(const sd of[-1,1]){const tru=propModel('tru_cau',13,sd*8.6,0,0);if(tru){tru.position.y=-6;g.add(tru)}}}
  const coneC=propModel('cone',.78,(i%2?4.9:-4.9),R(-6,6),0);if(coneC){coneC.userData.vat='cone';g.add(coneC)}
  return g}
function segSamac(i){const g=new THREE.Group(),sand=lam(0xe3c078),sand2=lam(0xd4ab5e);
  for(const sd of[-1,1]){const dune=cone(R(9,15),R(3.5,6.5),i%2?sand:sand2,sd*R(17,26),0,R(-6,6),9);
    dune.scale.z=1.7;g.add(dune);
    const xr=propModel(i%2?'xuong_rong':'xuong_rong_nho',R(3.2,4.6),sd*R(8.5,11),R(-6,6),R(0,6.28));
    if(xr)g.add(xr);
    else if(i%2===0){const cac=new THREE.Group(),cm=lam(0x2e7d4f);
      cac.add(cyl(.32,.38,3.2,cm,0,1.6,0,9));
      cac.add(cyl(.2,.22,1.3,cm,.75,2.2,0,8));cac.add(cyl(.2,.22,1.1,cm,-.75,1.9,0,8));
      cac.position.set(sd*R(8.5,11),0,R(-6,6));g.add(cac)}
    const daM=propModel(i%3?'da':'da_cao',i%3?R(.5,.9):R(1.3,2.1),sd*R(7.5,10),R(-7,7),R(0,6.28));
    if(daM){daM.userData.vat='da';g.add(daM)}
    else{const rock=sph(R(.7,1.4),lam(0x9a7a5c),sd*R(7.5,10),.3,R(-7,7));rock.scale.y=.6;g.add(rock)}
    const buiM=propModel('bui',R(.8,1.25),sd*R(6.8,8.4),R(-7,7),R(0,6.28));if(buiM)g.add(buiM)}
  if(i%3===0){const vachM=propModel('vach',R(3.2,4.6),(i%2?24:-24),R(-4,4),R(0,6.28));if(vachM)g.add(vachM)}
  return g}
function segTuyet(i){const g=new THREE.Group();
  const thong1=propModel('thong',R(7.5,10),-7.6,R(-6,6),R(0,6.28),true);
  const thong2=propModel('thong_tron',R(7,9.5),7.6,R(-6,6),R(0,6.28),true);
  if(thong1)thong1.userData.vat='cay';if(thong2)thong2.userData.vat='cay';
  g.add(thong1||tree(-7.6,R(-6,6),R(1,1.35),true),thong2||tree(7.6,R(-6,6),R(1,1.35),true));
  if(i%2){const t3=propModel('thong_tron',R(9,12),-11.5,R(-6,6),R(0,6.28),true);
    const t4=propModel('thong',R(9,12),11.5,R(-6,6),R(0,6.28),true);
    g.add(t3||tree(-11,R(-6,6),R(1.2,1.6),true),t4||tree(11,R(-6,6),R(1.2,1.6),true))}
  if(i%3===0){const nhaT=propModel(['nha_pho_a','nha_pho_b','nha_pho_c','nha_pho_e'][i%4],R(6.5,8),-15,0,Math.PI/2);
    if(nhaT)g.add(nhaT)}
  for(const sd of[-1,1]){const pile=sph(R(1.6,2.6),lam(0xf4f8ff),sd*R(6.8,8.6),-.4,R(-7,7));
    pile.scale.y=.42;g.add(pile);
    const mtn=cone(R(13,20),R(13,20),lam(0xdfe9f5),sd*R(34,48),0,R(-8,8),7);g.add(mtn)}
  if(i%2===0){const sdDen=i%4===0?-1:1;
    const denT=propModel('den_cong',6.6,sdDen*6.2,3,sdDen<0?Math.PI/2:-Math.PI/2);
    g.add(denT||lamp(sdDen*6.2,3))}
  const xeDauT=trafficModel(i+2,i%2?-4.35:4.35,R(-5,5),i%2?-1:1);if(xeDauT){xeDauT.userData.vat='traffic';xeDauT.userData.huong=i%2?-1:1;g.add(xeDauT)}
  return g}
const SEG_FN={pho:segPho,cau:segCau,samac:segSamac,tuyet:segTuyet};
const GROUND_C={pho:0x6a7a52,cau:0x8a929c,samac:0xe3c078,tuyet:0xeef4fb};
let curMap='';
function buildMap(map){
  if(map===curMap&&segGroup)return; curMap=map;
  if(segGroup){scene.remove(segGroup);segGroup.traverse(o=>{if(o.geometry&&!o.userData.dungChung)o.geometry.dispose()})}
  segGroup=new THREE.Group(); flags=[]; vatList=[];
  for(let i=0;i<SEGN;i++){const g=SEG_FN[map](i);g.userData.base=-i*SEG;segGroup.add(g);
    for(const ch of g.children)if(ch.userData.vat)
      vatList.push({obj:ch,seg:g,loai:ch.userData.vat,huong:ch.userData.huong||1,
        x:ch.position.x,z:ch.position.z,y:ch.position.y,rot:ch.rotation.y,
        r:ch.userData.vat==='nha'?4.5:ch.userData.vat==='traffic'?2.2:ch.userData.vat==='cay'?1.1:.8})}
  scene.add(segGroup);
  groundMat.color.set(GROUND_C[map]); ground.visible=map!=='cau'; water.visible=map==='cau';
  road.visible=true;
  const [top,bot,fog,sunC]=SKY[map];
  skyUni.top.value.set(top);skyUni.bot.value.set(bot);skyUni.mid.value.set(fog);
  scene.fog.color.set(fog);sun.color.set(sunC);
  snow.visible=map==='tuyet';
}

/* ---------- kho xe ---------- */
function wheel(r=.42,w=.3){const g=new THREE.Group();
  const t=cyl(r,r,w,std(0x151515,.92),0,0,0,18);t.rotation.z=Math.PI/2;g.add(t);
  const h=cyl(r*.52,r*.52,w+.04,std(0xd8dde2,.3,.85),0,0,0,14);h.rotation.z=Math.PI/2;g.add(h);
  for(let i=0;i<5;i++){const sp=box(w+.05,r*1.5,.09,std(0xb8bec8,.35,.8));sp.rotation.x=i*Math.PI*2/5;g.add(sp)}
  return g}
function addWheels(g,list,r){const ws=[];for(const[x,z]of list){const w=wheel(r);w.position.set(x,r,z);g.add(w);ws.push(w)}return ws}
function lights(g,y,zF,zB,wd){for(const sd of[-1,1]){
  g.add(box(.42,.24,.12,new THREE.MeshStandardMaterial({color:0xfff2cf,emissive:0xffd98a,emissiveIntensity:2.4}),sd*wd,y,zF));
  g.add(box(.42,.22,.1,new THREE.MeshStandardMaterial({color:0x7a0d12,emissive:0xd81f26,emissiveIntensity:1.8}),sd*wd,y+.05,zB))}}
function buildXe(kind){const g=new THREE.Group();let ws=[];
  const glass=std(0x22384a,.12,.4);
  if(kind==='buyt'){const paint=std(0xf2a81d,.35,.1);
    g.add(box(2.5,2.5,9.6,paint,0,1.85,0));g.add(box(2.54,.7,9.64,std(0xc8202c,.4),0,.95,0));
    for(let i=0;i<6;i++)for(const sd of[-1,1])g.add(box(.08,1,1.25,glass,sd*1.26,2.45,-3.6+i*1.45));
    g.add(box(2.2,1.15,.1,glass,0,2.45,-4.82));g.add(box(2.2,1,.1,glass,0,2.5,4.82));
    g.add(box(2.56,.32,9.66,lam(0xf6eee0),0,3.18,0));
    ws=addWheels(g,[[-1.15,-3.2],[1.15,-3.2],[-1.15,3.2],[1.15,3.2]],.52);lights(g,.95,-4.85,4.85,.85);
  }else if(kind==='tai'){const cab=std(0x1d6fb8,.35,.15);
    g.add(box(2.4,2.1,2.6,cab,0,1.65,-3.4));g.add(box(2.1,1,.1,glass,0,2.2,-4.72));
    g.add(box(2.55,2.9,6.2,lam(0xe8e2d2),0,2.15,1.1));
    g.add(box(2.58,.8,6.24,std(0xc8202c,.45),0,1.15,1.1));
    for(const sd of[-1,1])g.add(box(.08,.95,1.1,glass,sd*1.21,2.25,-3.7));
    ws=addWheels(g,[[-1.1,-3.6],[1.1,-3.6],[-1.1,2.6],[1.1,2.6],[-1.1,3.9],[1.1,3.9]],.55);lights(g,.9,-4.75,4.25,.85);
  }else if(kind==='cuuho'){const paint=std(0xf6f6f2,.35,.1);
    g.add(box(2.4,2.5,7.4,paint,0,1.85,.4));g.add(box(2.3,1.7,2,paint,0,1.45,-4.2));
    g.add(box(2,1,.1,glass,0,1.95,-5.22));
    g.add(box(2.46,.65,7.44,std(0xc8202c,.4),0,1.15,.4));
    for(const sd of[-1,1]){g.add(box(.08,.9,1.1,glass,sd*1.21,2.5,-1.8));
      g.add(box(.08,1.1,.34,std(0xc8202c,.4),sd*1.22,2.45,1.6));
      g.add(box(.08,.34,1.1,std(0xc8202c,.4),sd*1.22,2.45,1.6))}
    ws=addWheels(g,[[-1.1,-3.9],[1.1,-3.9],[-1.1,2.7],[1.1,2.7]],.52);lights(g,.95,-5.25,4.15,.8);
    g.userData.den=[sph(.22,new THREE.MeshStandardMaterial({color:0xff2233,emissive:0xff2233,emissiveIntensity:3}),-.6,3.35,-.6),
                    sph(.22,new THREE.MeshStandardMaterial({color:0x2266ff,emissive:0x2266ff,emissiveIntensity:3}),.6,3.35,-.6)];
    g.userData.den.forEach(d=>g.add(d));
  }else{ // canhsat / dua: thân sedan thấp
    const paint=std(kind==='dua'?0xc8202c:0xf2f2ee,.28,.15);
    g.add(box(1.95,.72,4.7,paint,0,.72,0));
    g.add(box(1.7,.68,2.3,kind==='dua'?paint:glass,0,1.32,.15));
    if(kind==='dua'){g.add(box(1.9,.09,.55,std(0x14161c,.35),0,1.32,2.3));
      for(const sd of[-1,1])g.add(box(.09,.45,.4,std(0x14161c,.35),sd*.8,1.1,2.3));
      g.add(box(1.97,.3,1.1,std(0xffd93b,.4),0,.95,-1.2));
    }else{g.add(box(1.97,.42,4.72,std(0x1d3a6e,.4),0,.62,0));
      g.userData.den=[box(.55,.24,.5,new THREE.MeshStandardMaterial({color:0xff2233,emissive:0xff2233,emissiveIntensity:3}),-.42,1.8,.15),
                      box(.55,.24,.5,new THREE.MeshStandardMaterial({color:0x2266ff,emissive:0x2266ff,emissiveIntensity:3}),.42,1.8,.15)];
      g.userData.den.forEach(d=>g.add(d));}
    ws=addWheels(g,[[-.92,-1.55],[.92,-1.55],[-.92,1.55],[.92,1.55]],.4);lights(g,.78,-2.38,2.38,.62);
  }
  g.userData.wheels=ws;return g}

/* ---------- kho quái ---------- */
function eye(x,y,z,r=.3,glow=0xff3322){const g=new THREE.Group();
  g.add(sph(r,lam(0xffffff),0,0,0));
  g.add(sph(r*.48,new THREE.MeshStandardMaterial({color:0x141414,emissive:glow,emissiveIntensity:1.6}),0,0,-r*.78));
  g.position.set(x,y,z);return g}
function teeth(g,y,z,n=7,wd=1.6,up=false){for(let i=0;i<n;i++)
  {const t=cone(.13,.55,lam(0xfff6dd),-wd/2+wd*i/(n-1),y,z,6);t.rotation.x=up?0:Math.PI;g.add(t)}}
function buildQuai(kind){const g=new THREE.Group();const P={};
  if(kind==='bachtuoc'){const skin=std(0x8e3a8c,.55),skin2=std(0xb45aa8,.55);
    const head=sph(2.7,skin,0,6.4,0);head.scale.set(1,1.18,1);g.add(head);
    g.add(sph(2.2,skin2,0,4.6,-.7));
    P.mat=eye(-1.15,7.1,-2.35,.52);P.mat2=eye(1.15,7.1,-2.35,.52);g.add(P.mat,P.mat2);
    const mouth=sph(.85,std(0x3a0d2e,.7),0,5.15,-2.35);mouth.scale.set(1.25,.75,.6);g.add(mouth);P.mouth=mouth;
    teeth(g,5.55,-2.95,6,1.5);teeth(g,4.8,-2.9,6,1.4,true);
    P.chi=[];for(let i=0;i<8;i++){const a=(i/8)*Math.PI*2,arm=new THREE.Group();
      arm.position.set(Math.cos(a)*2,4.1,Math.sin(a)*2);
      let parent=arm,py=0;
      for(let j=0;j<4;j++){const seg=cyl(.52-j*.1,.62-j*.1,1.7,j%2?skin2:skin,0,-.8,0,10);
        const joint=new THREE.Group();joint.position.y=py;joint.add(seg);parent.add(joint);
        parent=joint;py=-1.55}
      arm.userData={a,base:arm};g.add(arm);P.chi.push(arm)}
    P.dau=head;
  }else if(kind==='xanh'){const skin=std(0x3f9e3a,.6),belly=std(0xbfe39a,.65);
    const body=sph(2.5,skin,0,4.6,0);body.scale.set(1,1.25,.92);g.add(body);
    const bung=sph(1.9,belly,0,4,-1.15);bung.scale.set(.9,1.15,.7);g.add(bung);
    const head=sph(1.75,skin,0,8.3,-.3);g.add(head);P.dau=head;
    P.mat=eye(-.72,8.75,-1.85,.4,0xffcc22);P.mat2=eye(.72,8.75,-1.85,.4,0xffcc22);g.add(P.mat,P.mat2);
    for(const sd of[-1,1]){const horn=cone(.34,1.5,lam(0xe8dcc0),sd*1.25,9.9,-.2,8);
      horn.rotation.z=-sd*.45;g.add(horn);
      const ear=cone(.4,1.3,skin,sd*1.85,8.5,-.2,7);ear.rotation.z=sd*1.25;g.add(ear)}
    const jaw=box(1.9,.55,1.5,skin,0,7.35,-1.15);g.add(jaw);P.jaw=jaw;
    teeth(g,7.85,-1.95,7,1.7);teeth(g,7.55,-1.9,6,1.5,true);
    P.chi=[];for(const sd of[-1,1]){const arm=new THREE.Group();arm.position.set(sd*2.35,6.4,-.3);
      arm.add(cyl(.55,.72,3.6,skin,0,-1.7,0,11));
      const hand=sph(.85,skin,0,-3.7,0);arm.add(hand);
      for(let f=0;f<3;f++){const cl=cone(.17,.95,lam(0xfff6dd),(f-1)*.5,-4.45,-.35,6);
        cl.rotation.x=Math.PI;arm.add(cl)}
      arm.userData={sd};g.add(arm);P.chi.push(arm);
      const leg=cyl(.8,1,3,skin,sd*1.35,1.5,.2,11);g.add(leg);
      g.add(box(1.5,.6,2.3,skin,sd*1.35,.3,-.5));
      for(let f=0;f<3;f++){const cl=cone(.16,.8,lam(0xfff6dd),sd*1.35+(f-1)*.45,.3,-1.85,6);
        cl.rotation.x=-Math.PI/2;g.add(cl)}}
    const tail=cyl(.28,.75,4.6,skin,0,2.6,3.4,9);tail.rotation.x=1.05;g.add(tail);P.duoi=tail;
    for(let i=0;i<5;i++)g.add(cone(.3,.9,lam(0x2c6e28),0,8.6-i*1.25,.95+i*.42,6));
  }else if(kind==='robot'){const metal=std(0x8494a4,.38,.75),dark=std(0x46525e,.45,.7),
      glowR=new THREE.MeshStandardMaterial({color:0xff3322,emissive:0xff2211,emissiveIntensity:2.6});
    g.add(box(4.4,4.6,2.9,metal,0,6.2,0));
    g.add(box(3.2,1.1,.35,dark,0,6.9,-1.55));
    const core=sph(.72,glowR,0,6.9,-1.8);g.add(core);P.core=core;
    for(let i=0;i<4;i++)g.add(box(.55,.55,.2,glowR,-1.5+i,5.2,-1.55));
    const head=box(2.5,2,2.3,dark,0,9.9,0);g.add(head);P.dau=head;
    g.add(box(2,.5,.18,glowR,0,10.15,-1.2));
    P.mat=eye(-.55,10.15,-1.25,.26);P.mat2=eye(.55,10.15,-1.25,.26);g.add(P.mat,P.mat2);
    g.add(cyl(.06,.06,1.9,metal,.9,11.8,0,6));g.add(sph(.24,glowR,.9,12.85,0));
    for(const sd of[-1,1])g.add(box(.9,1.3,1.6,metal,sd*1.55,9.9,0));
    P.chi=[];for(const sd of[-1,1]){const arm=new THREE.Group();arm.position.set(sd*2.75,8.1,0);
      arm.add(sph(1.05,metal,0,0,0));
      arm.add(cyl(.62,.78,3.4,metal,0,-2,0,12));
      const cannon=cyl(.85,.95,2.6,dark,0,-4.6,-.5,14);cannon.rotation.x=.5;arm.add(cannon);
      const muzzle=cyl(.6,.6,.3,glowR,0,-5.35,-1.35,14);muzzle.rotation.x=.5;arm.add(muzzle);
      arm.userData={sd,muzzle};g.add(arm);P.chi.push(arm);
      g.add(cyl(.85,1.05,3.9,metal,sd*1.45,2.1,0,12));
      g.add(box(2,.8,3.3,dark,sd*1.45,.4,-.4))}
  }else{ // khunglong
    const skin=std(0x6e7a3a,.65),belly=std(0xd8cf9a,.7);
    const body=sph(2.9,skin,0,5,1.2);body.scale.set(.92,1.05,1.45);g.add(body);
    const bung=sph(2.2,belly,0,4.2,-.4);bung.scale.set(.85,1,1.25);g.add(bung);
    const neck=cyl(1,1.5,3.6,skin,0,7.6,-2.2,12);neck.rotation.x=.55;g.add(neck);
    const headG=new THREE.Group();headG.position.set(0,9.3,-3.6);
    const skull=sph(1.55,skin,0,0,0);skull.scale.set(.9,.95,1.35);headG.add(skull);
    headG.add(box(1.7,.8,2.2,skin,0,-.25,-1.7));
    const jaw=box(1.55,.45,2.1,skin,0,-.95,-1.55);headG.add(jaw);P.jaw=jaw;
    teeth(headG,-.62,-2.55,7,1.45);teeth(headG,-.72,-2.5,6,1.3,true);
    P.mat=eye(-.95,.55,-1.15,.36,0xffaa11);P.mat2=eye(.95,.55,-1.15,.36,0xffaa11);headG.add(P.mat,P.mat2);
    for(let i=0;i<4;i++)headG.add(cone(.26,.8,lam(0x4a5a24),0,1.35-i*.12,.9-i*.62,6));
    g.add(headG);P.dau=headG;
    P.chi=[];for(const sd of[-1,1]){const arm=new THREE.Group();arm.position.set(sd*2.1,6.2,-1.6);
      arm.add(cyl(.34,.45,2.3,skin,0,-1.1,0,9));
      for(let f=0;f<3;f++){const cl=cone(.13,.7,lam(0xfff6dd),(f-1)*.34,-2.5,-.25,6);
        cl.rotation.x=Math.PI;arm.add(cl)}
      arm.userData={sd};g.add(arm);P.chi.push(arm);
      const thigh=sph(1.35,skin,sd*1.7,3.6,1.6);thigh.scale.set(.75,1.25,1);g.add(thigh);
      g.add(cyl(.62,.85,3.1,skin,sd*1.7,1.7,1.3,11));
      g.add(box(1.35,.55,2.5,skin,sd*1.7,.28,.65));
      for(let f=0;f<3;f++){const cl=cone(.15,.75,lam(0xfff6dd),sd*1.7+(f-1)*.42,.28,-.85,6);
        cl.rotation.x=-Math.PI/2;g.add(cl)}}
    const tail=cyl(.22,1.05,7.5,skin,0,4.6,6.6,10);tail.rotation.x=1.22;g.add(tail);P.duoi=tail;
    for(let i=0;i<6;i++)g.add(cone(.34,1,lam(0x4a5a24),0,7.9-i*.62,-1.2+i*1.15,6));
  }
  g.userData.P=P;
  if(kind==='robot')g.scale.setScalar(.86);
  if(kind==='khunglong')g.scale.setScalar(.92);
  return g}

/* ---------- hạt bụi / tuyết / tia laze ---------- */
function points(n,size,color,op,add=false){const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  const gr=g.createRadialGradient(32,32,2,32,32,30);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gr;g.fillRect(0,0,64,64);
  const t=new THREE.CanvasTexture(c);
  const p=new THREE.Points(geo,new THREE.PointsMaterial({size,map:t,transparent:true,opacity:op,color,
    depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,sizeAttenuation:true}));
  p.frustumCulled=false;scene.add(p);return p}
const dust=points(360,.34,0xc9b995,.3), dustSeed=Array.from({length:360},()=>rnd());
const snow=points(500,.16,0xffffff,.9), snowSeed=Array.from({length:500},()=>rnd()); snow.visible=false;
const sparks=points(160,.2,0xffcc55,.95,true), sparkSeed=Array.from({length:160},()=>rnd());
const laserMat=new THREE.MeshBasicMaterial({color:0xff3322,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
const laser=new THREE.Mesh(new THREE.CylinderGeometry(.14,.34,1,10,1,true),laserMat);laser.visible=false;scene.add(laser);
const laser2=new THREE.Mesh(new THREE.CylinderGeometry(.07,.16,1,8,1,true),
  new THREE.MeshBasicMaterial({color:0xffee88,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
laser2.visible=false;scene.add(laser2);

/* ---------- va cham: vet nut + manh vo + song xung kich ---------- */
function crackTex(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  g.clearRect(0,0,256,256);g.strokeStyle='rgba(12,10,8,.92)';g.lineCap='round';
  const r2=(s=>()=>((s=(s*16807)%2147483647)/2147483647))(424243);
  for(let i=0;i<14;i++){let x=128,y=128,a=i/14*Math.PI*2+r2()*.5;g.lineWidth=5-r2()*2.5;
    g.beginPath();g.moveTo(x,y);
    for(let j=0;j<5;j++){const d=16+r2()*22;x+=Math.cos(a)*d;y+=Math.sin(a)*d;a+=(r2()-.5)*.7;g.lineTo(x,y)}
    g.stroke()}
  const gr=g.createRadialGradient(128,128,4,128,128,70);
  gr.addColorStop(0,'rgba(10,8,6,.85)');gr.addColorStop(1,'rgba(10,8,6,0)');
  g.fillStyle=gr;g.beginPath();g.arc(128,128,70,0,6.29);g.fill();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const crackMat=new THREE.MeshBasicMaterial({map:crackTex(),transparent:true,opacity:0,depthWrite:false});
const crack=new THREE.Mesh(new THREE.PlaneGeometry(7,7),crackMat);
crack.rotation.x=-Math.PI/2;crack.position.y=.03;crack.visible=false;crack.renderOrder=2;scene.add(crack);
const crack2=crack.clone();crack2.material=crackMat.clone();scene.add(crack2);
const debris=points(240,.46,0x6e5a44,.95), debrisSeed=Array.from({length:240},()=>rnd());
const burst=points(200,.6,0xcbb590,.55), burstSeed=Array.from({length:200},()=>rnd());
const shockMat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});
const shock=new THREE.Mesh(new THREE.RingGeometry(.86,1,40),shockMat);
shock.rotation.x=-Math.PI/2;shock.position.y=.06;shock.visible=false;scene.add(shock);
const smoke=points(200,.85,0x3a3a40,.42), smokeSeed=Array.from({length:200},()=>rnd()); smoke.visible=false;
const flashMat=new THREE.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
const flash=new THREE.Mesh(new THREE.SphereGeometry(1.6,16,12),flashMat);flash.visible=false;scene.add(flash);
const laneAt=tt=>Math.sin(tt*.62)*2.1+Math.sin(tt*1.7)*.35;
/* Dao cu tung chieu: vat nem/ten lua/xuc tu khop — diem cham khop hinh */
const vatNem=new THREE.Group();vatNem.visible=false;scene.add(vatNem);
const denNem=new THREE.Group();denNem.visible=false;scene.add(denNem);
(function(){const m=std(0x39424a,.45,.7);
  denNem.add(cyl(.09,.13,6.4,m,0,3.2,0,8));
  denNem.add(box(2.2,.12,.12,m,1,6.35,0));
  denNem.add(sph(.24,new THREE.MeshStandardMaterial({color:0xffe2ae,emissive:0xffb45e,emissiveIntensity:2}),2.05,6.25,0))})();
const tenLua=[];for(let i=0;i<3;i++){const g=new THREE.Group();
  const than=cyl(.16,.16,1.5,std(0xd8dde2,.35,.6),0,0,0,10);than.rotation.x=Math.PI/2;g.add(than);
  const dau=cone(.17,.5,std(0xc8202c,.4),0,0,-1,10);dau.rotation.x=-Math.PI/2;g.add(dau);
  for(let k=0;k<3;k++){const canh=box(.05,.5,.45,std(0xc8202c,.45),Math.cos(k*2.1)*.22,Math.sin(k*2.1)*.22,.7);
    canh.rotation.z=k*2.1;g.add(canh)}
  const lua=cone(.2,.9,new THREE.MeshBasicMaterial({color:0xffa63b,transparent:true,opacity:.9,
    blending:THREE.AdditiveBlending,depthWrite:false}),0,0,1.25,10);
  lua.rotation.x=Math.PI/2;g.add(lua);g.visible=false;scene.add(g);tenLua.push(g)}
const xucTuKhop=new THREE.Group();xucTuKhop.visible=false;scene.add(xucTuKhop);
const xucTuDot=[];{const skin=std(0x4a2c26,.42),skin2=std(0x55332c,.45);
  for(let i=0;i<9;i++){const d=sph(.78-i*.065,i%2?skin2:skin);xucTuKhop.add(d);xucTuDot.push(d)}}
const muc=points(220,.5,0x10131a,.92);
const dien=points(220,.16,0x7fd4ff,.95,true);
const smooth=(a,b,x)=>{const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u)};
const tron=(a,b,u)=>a+(b-a)*u;
/* Su kien va cham theo canh: dam trung xe / dam hut mat duong / laze-phun trung duong /
   nhay dap dat. Dung chung cong thuc voi tieng trong dung.py (hit khi (i*7)%3!=0). */
function suKienVaCham(){
  const cs=canhList(),ev=[];let acc=0;
  for(let i=0;i<cs.length;i++){const d=(opts.thoiLuongCau&&opts.thoiLuongCau[i])||6;
    const act=cs[i].hanhDong||'duoi_sat',side=Math.sign(Math.sin(i*2.3))||1;
    if(act==='dam'){const hit=((i*7)%3)!==0,te=acc+d*.5;
      ev.push({te,loai:hit?'trung_xe':'hut_duong',side,i,
        x:laneAt(te)+side*(hit?1.2:3.4),z:-2+(hit?2.2:4.6)})}
    else if(act==='laze'||act==='phun'){for(let k=0;k<3;k++){const te=acc+d*(.3+.22*k);
      ev.push({te,loai:'hut_duong',side:side*(k%2?-1:1),i,x:laneAt(te)+side*(k%2?-3:3),z:-2+3.4})}}
    else if(act==='nhay'){const te=acc+d*.85;
      ev.push({te,loai:'dap_dat',side,i,x:laneAt(te)*.55,z:8.5})}
    else if(['cuon_nem','nem_xe','nho_den','ten_lua'].includes(act)){
      const te=acc+d*.72;
      ev.push({te,loai:'hut_duong',side,i,x:laneAt(te)+side*2.6,z:2.5})}
    else if(['dap_vo','giat_dien','quat_duoi','truot_nga'].includes(act)){
      const te=acc+d*.55;
      ev.push({te,loai:'dap_dat',side,i,x:laneAt(te)*.55,z:6.5})}
    else if(['can_tha','lao_vo','leo_nha'].includes(act)){
      const te=acc+d*.55;
      ev.push({te,loai:'trung_xe',side,i,x:laneAt(te)+side*1.1,z:.5})}
    else if(['gam','phun_muc','quet_mat'].includes(act)){
      const te=acc+d*.5;
      ev.push({te,loai:'hut_duong',side,i,x:laneAt(te)-side*2.8,z:3.5})}
    acc+=d}
  return ev}

/* ---------- nhân vật chính ---------- */
let xeObj=null, quaiObj=null, curXe='', curQuai='';
function buildXeModel(kind){
  const tpl=daNap.get('xe:'+kind);if(!tpl)return null;
  const meta=MODEL_XE[kind],g=new THREE.Group(),o=cloneTemplate(tpl);g.add(o);
  const ws=[];o.traverse(x=>{if(/wheel/i.test(x.name))ws.push(x)});
  if(!ws.length&&meta.banhCode){ /* model 1 mesh can banh code quay duoc */
    for(const [x,z] of [[-1.28,-3.1],[1.28,-3.1],[-1.28,3.1],[1.28,3.1]]){
      const w=wheel(.52);w.position.set(x,.52,z);g.add(w);ws.push(w)}}
  g.userData.wheels=ws;g.userData.banKinhBanh=kind==='dua'?.42:.52;
  if(meta.den){g.userData.den=[
    box(.55,.24,.5,new THREE.MeshStandardMaterial({color:0xff2233,emissive:0xff2233,emissiveIntensity:3}),-.42,meta.den,0),
    box(.55,.24,.5,new THREE.MeshStandardMaterial({color:0x2266ff,emissive:0x2266ff,emissiveIntensity:3}),.42,meta.den,0)];
    g.userData.den.forEach(d=>g.add(d))}
  return g}
function buildQuaiModel(kind){
  const tpl=daNap.get('quai:'+kind);if(!tpl)return null;
  const meta=MODEL_QUAI[kind],g=new THREE.Group(),o=cloneTemplate(tpl);g.add(o);
  if(!tpl.animations.length)ganBienDangMem(o,meta);
  const P={chi:[],matPos:new THREE.Vector3(0,meta.cao*.8,-tpl.size.z*.32)};
  g.userData.P=P;g.userData.gapThem=meta.gapThem||0;g.userData.modelThat=true;
  const xuong={};o.traverse(x=>{if(x.isBone)xuong[x.name]=x});
  g.userData.xuong=xuong;
  if(tpl.animations.length){
    const mixer=new THREE.AnimationMixer(o);
    const tim=n=>tpl.animations.find(a=>a.name.endsWith('|'+n)||a.name===n);
    const clipChay=tim(meta.clip)||tpl.animations[0];
    const clipDam=tim(meta.clipDam)||clipChay;
    const aChay=mixer.clipAction(clipChay),aDam=mixer.clipAction(clipDam);
    aChay.play();aDam.play();aDam.weight=0;
    g.userData.mixer=mixer;g.userData.aChay=aChay;g.userData.aDam=aDam;
    g.userData.clipDamDur=clipDam.duration||1}
  return g}
function buildActors(){
  if(opts.xe!==curXe){curXe=opts.xe;if(xeObj)scene.remove(xeObj);
    xeObj=buildXeModel(opts.xe)||buildXe(opts.xe);scene.add(xeObj)}
  if(opts.quai!==curQuai){curQuai=opts.quai;if(quaiObj)scene.remove(quaiObj);
    quaiObj=buildQuaiModel(opts.quai)||buildQuai(opts.quai);scene.add(quaiObj)}
}
function tinhCo(){const ngang=opts.khung==='ngang';CW=ngang?1920:1080;CH=ngang?1080:1920;
  const q={thap:.5,vua:.75,cao:1}[opts.chatLuong]||.75;
  W=Math.round(CW*q/2)*2;H=Math.round(CH*q/2)*2;
  comp.width=CW;comp.height=CH;gl.width=W;gl.height=H;
  renderer.setSize(W,H,false);camera.aspect=CW/CH;
  camera.fov=ngang?56:66;camera.updateProjectionMatrix()}
function canhList(){
  if(Array.isArray(opts.canhDuoi)&&opts.canhDuoi.length)return opts.canhDuoi;
  if(Array.isArray(opts.canh)&&opts.canh.length&&typeof opts.canh[0]==='object')return opts.canh;
  const lines=(Array.isArray(opts.kichBan)?opts.kichBan:String(opts.kichBan||'').split('\n'))
    .map(x=>String(x).trim()).filter(Boolean);
  const base=sinhCanhDuoi(opts);
  return base.map((c,i)=>({...c,chu:lines[i]||c.chu}));
}
function duration(){const cs=canhList();
  if(opts.thoiLuongCau&&opts.thoiLuongCau.length===cs.length)
    return Math.max(8,opts.thoiLuongCau.reduce((a,b)=>a+b,0)+1);
  return Math.max(12,cs.length*6)}
function canhAt(t){const cs=canhList();let acc=0;
  for(let i=0;i<cs.length;i++){const d=(opts.thoiLuongCau&&opts.thoiLuongCau[i])||6;
    if(t<acc+d||i===cs.length-1)return{c:cs[i],i,ph:Math.min(1,Math.max(0,(t-acc)/d)),d,start:acc};
    acc+=d}
  return{c:cs[0],i:0,ph:0,d:6,start:0}}
const SPEED=17;
function worldAt(t){
  const {c,i,ph}=canhAt(t);
  buildMap(c.map||opts.map); buildActors();
  const s=t*SPEED;
  roadT.offset.y=s/(340/26);
  if(segGroup)for(const g of segGroup.children){
    let z=g.userData.base+(s%TOTAL)+26; if(z>34)z-=TOTAL;
    g.position.z=z; g.visible=z>-72&&z<30}
  if(water.visible)water.position.y=-3.2+Math.sin(t*1.4)*.12;
  /* xe: chạy, lạng làn, nhún */
  const lane=laneAt(t);
  const act=c.hanhDong||'duoi_sat';
  const ne=(act==='dam'||act==='laze')?Math.sin(ph*Math.PI)*2.6*Math.sign(Math.sin(i*2.3)||1):0;
  let xeX=lane+ne;
  for(const v of vatList){if(v.loai!=='traffic')continue;
    const wz=v.seg.position.z+v.z;
    if(wz>-14&&wz<7&&Math.abs(v.x-xeX)<3)
      xeX+=(xeX>=v.x?1:-1)*(3-Math.abs(v.x-xeX))*.85}
  xeX=Math.max(-3.55,Math.min(3.55,xeX));
  xeObj.position.set(xeX,Math.abs(Math.sin(t*11))*.05,-2);
  xeObj.rotation.set(Math.sin(t*9)*.008,Math.cos(t*.62)*.14,-Math.cos(t*.62)*.05);
  const wr=xeObj.userData.banKinhBanh||(opts.xe==='buyt'||opts.xe==='tai'||opts.xe==='cuuho'?.52:.4);
  for(const w of xeObj.userData.wheels)w.rotation.x=-s/wr;
  if(xeObj.userData.den){const f=Math.floor(t*7)%2;
    xeObj.userData.den[0].material.emissiveIntensity=f?4:.25;
    xeObj.userData.den[1].material.emissiveIntensity=f?.25:4}
  /* quái: đuổi sau xe, khoảng cách theo hành động */
  const P=quaiObj.userData.P;
  let gap=15.5-Math.sin(ph*Math.PI)*3.4;              // 13.5 -> 10.3 sát nhất
  if(act==='thoat')gap=15.5+ph*7;
  if(act==='duoi_sat')gap=14-Math.sin(ph*Math.PI)*2.6;
  gap+=quaiObj.userData.gapThem||0;
  const run=Math.sin(t*5.2);
  let qy=Math.abs(run)*(opts.quai==='bachtuoc'?.55:.3);
  if(act==='nhay')qy+=Math.sin(Math.min(1,Math.max(0,(ph-.12)/.73))*Math.PI)*3.4;
  if(act==='vung')qy+=Math.abs(Math.sin(t*7))*.3;
  let quaiX=lane*.55+Math.sin(t*.62+.7)*1.6;
  if(act==='duoi_sat'&&curMap==='pho')
    quaiX+=Math.sin(ph*Math.PI)*(Math.sign(Math.sin(i*1.7))||1)*3.6;
  quaiX=Math.max(-6.3,Math.min(6.3,quaiX));
  quaiObj.position.set(quaiX,qy,-2+gap);
  quaiObj.rotation.set(Math.sin(t*5.2)*.05,Math.cos(t*.62)*.08,Math.sin(t*5.2)*.07-Math.cos(t*.62)*.05);
  if(act==='vung')quaiObj.rotation.z+=Math.sin(t*7)*.16;
  /* animation model that: pose theo t tuyet doi (4 luong dung khop nhau) */
  if(quaiObj.userData.mixer){const U=quaiObj.userData;
    const danh=(act==='dam'||act==='laze'||act==='phun')&&ph>.15&&ph<.85;
    U.aChay.weight=danh?0:1;U.aDam.weight=danh?1:0;
    U.aChay.time=t*1.55;
    U.aDam.time=danh?((ph-.15)/.7)*U.clipDamDur:0;
    U.mixer.update(0)}
  /* mech: khop chan/vu khi animate theo node, ban chan cham dat theo nhip */
  if(quaiObj.userData.xuong&&quaiObj.userData.xuong['Thigh_L']){
    const xu=quaiObj.userData.xuong,buoc=t*5.2;
    for(const sd of['L','R']){const ph2=buoc+(sd==='L'?0:Math.PI);
      if(xu['Thigh_'+sd])xu['Thigh_'+sd].rotation.x=Math.sin(ph2)*.62;
      if(xu['Shin_'+sd])xu['Shin_'+sd].rotation.x=Math.max(0,-Math.cos(ph2))*.85;
      if(xu['Foot_'+sd])xu['Foot_'+sd].rotation.x=-Math.sin(ph2)*.4}
    if(xu['Torso'])xu['Torso'].rotation.y=Math.sin(buoc)*.1;
    if(xu['Pelvis'])xu['Pelvis'].position.y+=Math.abs(Math.cos(buoc))*.06;
    const giat=(act==='ten_lua'||act==='laze')?Math.sin(ph*Math.PI)*.5:0;
    if(xu['Weapon_R'])xu['Weapon_R'].rotation.x=-giat;
    if(xu['Weapon_L'])xu['Weapon_L'].rotation.x=-giat*.7}
  /* chi quái vung theo nhịp chạy + chiêu */
  const slam=(act==='dam')?Math.pow(Math.sin(ph*Math.PI),2.2):0;
  quaiUni.uT.value=t;quaiUni.uSlam.value=slam;
  P.chi.forEach((arm,k)=>{
    if(opts.quai==='bachtuoc'){const a=arm.userData.a;
      arm.rotation.set(Math.sin(t*5.2+k*1.7)*.5-.25,0,Math.cos(a)*.85+Math.sin(t*4.4+k)*.3);
      if(slam&&k%4===1)arm.rotation.x-=slam*1.5;
    }else{const sd=arm.userData.sd||1;
      arm.rotation.x=Math.sin(t*5.2+(sd>0?0:Math.PI))*.75-.35;
      arm.rotation.z=sd*.32;
      if(slam&&(k===0))arm.rotation.x-=slam*2.1;
      if(act==='laze'&&opts.quai==='robot')arm.rotation.x=-1.15+Math.sin(t*23)*.03;
      if(act==='phun')arm.rotation.x=-.9+Math.sin(t*9+k)*.15;
    }});
  if(P.dau){P.dau.rotation.x=Math.sin(t*5.2)*.07+(act==='laze'?-.12:0);
    if(opts.quai==='khunglong')P.dau.position.y=9.3+Math.sin(t*5.2)*.22-(act==='dam'?slam*2.2:0)}
  if(P.jaw)P.jaw.position.y=(opts.quai==='xanh'?7.35:-.95)-Math.abs(Math.sin(t*2.6))*.34;
  if(P.mouth)P.mouth.scale.y=.75+Math.abs(Math.sin(t*2.6))*.55;
  if(P.duoi)P.duoi.rotation.z=Math.sin(t*3.4)*.28;
  if(quaiObj.userData.modelThat){quaiObj.rotation.x-=slam*.34;quaiObj.position.z-=slam*2.3;
    quaiObj.position.y-=slam*.35;
    quaiObj.rotation.y+=Math.sin(t*2.7)*.06;
    if(opts.quai==='bachtuoc'){quaiObj.rotation.z+=Math.sin(t*3.1)*.09;
      quaiObj.position.y+=Math.abs(Math.sin(t*4.2))*.22}}
  /* ===== CHIEU DA DANG: chuan bi -> tung -> cham dung diem -> hau qua ===== */
  const chuan=smooth(.04,.3,ph), tung=smooth(.3,.55,ph), hau=smooth(.55,1,ph);
  const sideChieu=Math.sign(Math.sin(i*2.3))||1;
  vatNem.visible=false;denNem.visible=false;xucTuKhop.visible=false;
  muc.visible=false;dien.visible=false;tenLua.forEach(m2=>m2.visible=false);
  const diemXe=new THREE.Vector3(xeObj.position.x,2.1,xeObj.position.z+2.6);
  const diemDuong=new THREE.Vector3(xeObj.position.x+sideChieu*2.7,.15,xeObj.position.z+5);
  const gocQuai=new THREE.Vector3(quaiObj.position.x,6.4,quaiObj.position.z-2.2);
  const tayPhai=()=>{const xu=quaiObj.userData.xuong||{};
    const b=xu['Hand_R']||xu['Palm2.R']||xu['Forearm_R']||xu['LowerArm.R']||xu['Arm_R']||xu['Weapon_R'];
    if(b){const v=new THREE.Vector3();b.getWorldPosition(v);return v}
    return new THREE.Vector3(quaiObj.position.x+3.4,6.8,quaiObj.position.z-1.5)};
  const dauQuai=()=>{const xu=quaiObj.userData.xuong||{};
    const b=xu['Head']||xu['Neck'];
    if(b){const v=new THREE.Vector3();b.getWorldPosition(v);return v}
    return new THREE.Vector3(quaiObj.position.x,8.4,quaiObj.position.z-3)};
  const bayVat=(obj,tu,den,u,cao=5)=>{ /* dan dao: cham dung diem den o u=1 */
    obj.position.lerpVectors(tu,den,u);
    obj.position.y+=Math.sin(u*Math.PI)*cao;
    obj.rotation.set(u*4.6,u*2.8,u*3.4)};
  const xeNemObj=()=>{if(!vatNem.children.length){
      const tpl=daNap.get('traffic:0');
      vatNem.add(tpl?cloneTemplate(tpl):buildXe('dua'))}
    return vatNem};
  if(act==='gam'){ /* gam: dau ngua, ham mo, rung cam + xe lac */
    quaiObj.rotation.x+=Math.sin(ph*Math.PI)*.3;
    quaiObj.position.y+=Math.sin(ph*Math.PI)*.5;
    if(P.jaw)P.jaw.position.y-=Math.sin(ph*Math.PI)*.5;
    xeObj.rotation.z+=Math.sin(t*31)*.02*Math.sin(ph*Math.PI);
  }else if(act==='cuon_nem'||act==='leo_nha'||act==='dap_vo'){
    /* xuc tu khop: chuoi dot noi tu than toi diem cham (xe phu / mat nha / mat duong) */
    xucTuKhop.visible=true;
    const dich=act==='leo_nha'?new THREE.Vector3(sideChieu*10.1,7.5,quaiObj.position.z-6)
      :act==='dap_vo'?diemDuong
      :new THREE.Vector3(xeObj.position.x-sideChieu*4.1,1.1,xeObj.position.z+7);
    if(act==='leo_nha'){quaiObj.position.x=tron(quaiObj.position.x,sideChieu*6.4,chuan);
      quaiObj.position.y+=chuan*3.4;quaiObj.rotation.z+=sideChieu*chuan*.42}
    const vao=tung; /* 0..1 xuc tu duoi ra cham dich o ph=.55 */
    for(let k=0;k<xucTuDot.length;k++){const u=k/(xucTuDot.length-1);
      const pos=gocQuai.clone().lerp(dich,Math.min(1,u*vao+ (1-vao)*u*.25));
      pos.y+=Math.sin(u*Math.PI)*(2.2-tung*1.4)+Math.sin(t*6-k)*0.14*u;
      pos.x+=Math.sin(t*5.2-k*1.1)*.2*u;
      xucTuDot[k].position.copy(pos)}
    if(act==='cuon_nem'&&ph>.3){const o=xeNemObj();o.visible=true;
      const nem=smooth(.55,.82,ph);
      if(nem<=0){o.position.copy(dich);o.rotation.set(0,0,Math.sin(t*9)*.06)}
      else bayVat(o,dich.clone().setY(2.6),
        new THREE.Vector3(xeObj.position.x+sideChieu*2.6,.6,xeObj.position.z-13),nem,6.5)}
    if(act==='dap_vo'&&ph>.5)quaiObj.position.y-=hau*.3;
  }else if(act==='phun_muc'){
    muc.visible=ph>.28&&ph<.9;
    if(muc.visible){const tu=dauQuai(),mp=muc.geometry.attributes.position;
      for(let j=0;j<220;j++){const sd=sparkSeed[j%160],pp=(t*1.7+sd)%1;
        const pos=tu.clone().lerp(diemDuong,pp);
        pos.x+=Math.sin(sd*90)*pp*2.4;pos.y+=Math.sin(pp*Math.PI)*1.6-pp*pp*2;
        pos.z+=Math.cos(sd*80)*pp*2.4;mp.setXYZ(j,pos.x,pos.y,pos.z)}
      mp.needsUpdate=true}
    quaiObj.rotation.x+=Math.sin(ph*Math.PI)*.22;
  }else if(act==='nho_den'){
    denNem.visible=ph>.12;
    if(denNem.visible){const tay=tayPhai();
      if(ph<.55){ /* nam dung than den, nho len */
        denNem.position.set(tay.x-.4,Math.max(0,(chuan-.25)*4.4),tay.z);
        denNem.rotation.z=sideChieu*(chuan*.9);
        denNem.rotation.x=-tung*.7}
      else bayVat(denNem,tay.clone(),
        new THREE.Vector3(xeObj.position.x+sideChieu*1.6,.4,xeObj.position.z-9),
        smooth(.55,.85,ph),4.5)}
    quaiObj.rotation.y+=sideChieu*Math.sin(ph*Math.PI)*.3;
  }else if(act==='nem_xe'){
    const o=xeNemObj();o.visible=ph>.1;
    if(o.visible){const tay=tayPhai();
      if(ph<.55){const nang=smooth(.12,.5,ph);
        o.position.set(tay.x-sideChieu*1.2,tron(1,8.6,nang),tay.z);
        o.rotation.set(nang*.5,0,nang*.35)}
      else bayVat(o,new THREE.Vector3(tay.x,8.6,tay.z),
        new THREE.Vector3(xeObj.position.x+sideChieu*2.4,.7,xeObj.position.z-12),
        smooth(.55,.85,ph),3.5)}
  }else if(act==='truot_nga'){
    const nga=Math.sin(Math.min(1,ph*1.15)*Math.PI);
    quaiObj.rotation.x-=nga*.95;quaiObj.position.y-=nga*2.6;
    quaiObj.position.z+=nga*3.2;quaiObj.rotation.z+=nga*.35*sideChieu;
  }else if(act==='ten_lua'){
    tenLua.forEach((m2,k)=>{const u=smooth(.28+k*.13,.72+k*.1,ph);
      m2.visible=u>0&&u<1;
      if(m2.visible){const tu=new THREE.Vector3(quaiObj.position.x+(k-1)*3.4,10.6,quaiObj.position.z-1);
        const den=new THREE.Vector3(xeObj.position.x+(k-1)*3.1,.2,xeObj.position.z-6-k*3.5);
        m2.position.lerpVectors(tu,den,u);
        m2.position.y+=Math.sin(u*Math.PI)*6.5;
        m2.lookAt(den);m2.rotateX(0)}});
    quaiObj.rotation.x+=Math.sin(ph*Math.PI)*.14;
  }else if(act==='giat_dien'){
    dien.visible=ph>.42&&ph<.95;
    quaiObj.position.y+=Math.sin(Math.min(1,ph*1.4)*Math.PI)*1.5-(ph>.55?hau*.4:0);
    if(dien.visible){const dp=dien.geometry.attributes.position;
      const tam=new THREE.Vector3(quaiObj.position.x,.25,quaiObj.position.z-3);
      for(let j=0;j<220;j++){const sd=sparkSeed[j%160],a=sd*6.283,rr=((t*2.2+sd)%1)*11;
        dp.setXYZ(j,tam.x+Math.cos(a)*rr,.18+Math.abs(Math.sin(sd*70+t*17))*.8,
          tam.z+Math.sin(a)*rr*.8)}
      dp.needsUpdate=true}
  }else if(act==='quet_mat'){
    /* mat quet ngang duong roi khoa xe: tia dung laser san co o khoi duoi */
    quaiObj.rotation.y+=Math.sin(ph*Math.PI*2)*.4;
  }else if(act==='can_tha'||act==='lao_vo'){
    const vo=smooth(.18,.55,ph), tha=smooth(.68,.92,ph);
    quaiObj.position.z-=vo*6.2*(1-tha*.7);
    quaiObj.rotation.x+=vo*.42*(1-tha);
    quaiObj.position.y-=vo*1.1*(1-tha);
    if(act==='can_tha'&&ph>.5&&ph<.82){ /* ham can dung noc duoi xe, nhac xe len */
      const lift=Math.sin(smooth(.5,.82,ph)*Math.PI);
      xeObj.position.y+=lift*.85;xeObj.rotation.x-=lift*.13;
      xeObj.rotation.z+=Math.sin(t*23)*.035*lift}
    if(P.jaw)P.jaw.position.y-=Math.sin(ph*Math.PI)*.55;
  }else if(act==='quat_duoi'){
    const quay=smooth(.25,.62,ph);
    quaiObj.rotation.y+=Math.sin(quay*Math.PI)*1.25*sideChieu;
    quaiObj.position.x+=Math.sin(quay*Math.PI)*sideChieu*1.6;
  }
  /* laze / phun lửa */
  const firing=(act==='laze'||act==='phun'||act==='quet_mat')&&ph>.22&&ph<.82;
  laser.visible=laser2.visible=firing;
  if(firing){const from=new THREE.Vector3();
    if(opts.quai==='robot'&&P.chi[0]&&P.chi[0].userData.muzzle)P.chi[0].userData.muzzle.getWorldPosition(from);
    else if(P.mat)P.mat.getWorldPosition(from);
    else if(P.matPos)from.copy(P.matPos).applyMatrix4(quaiObj.matrixWorld);
    else from.set(quaiObj.position.x,8,quaiObj.position.z-3);
    const hit=new THREE.Vector3(xeObj.position.x+(act==='phun'?Math.sin(t*13)*2.6:act==='quet_mat'?Math.sin(ph*Math.PI*2)*4.6:4.3),.25,xeObj.position.z+6.2);
    const mid=from.clone().add(hit).multiplyScalar(.5),dir=hit.clone().sub(from),len=dir.length();
    for(const L of[laser,laser2]){L.position.copy(mid);L.scale.set(1,len,1);
      L.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize())}
    laserMat.opacity=.55+Math.sin(t*47)*.25;laser2.material.opacity=.85;
    laserMat.color.set(act==='phun'?0xff7722:0xff3322);
    const pa=sparks.geometry.attributes.position;
    for(let j=0;j<160;j++){const sd=sparkSeed[j],pp=(t*3.1+sd)%1;
      pa.setXYZ(j,hit.x+Math.sin(sd*80)*pp*2.6,hit.y+pp*2.2*(0.4+sd),hit.z+Math.cos(sd*70)*pp*2.6)}
    pa.needsUpdate=true;sparks.visible=true;
  }else sparks.visible=false;
  /* bụi bánh xe + chân quái, rung khi đập */
  const pa=dust.geometry.attributes.position;
  const slamDust=slam*2.2;
  for(let j=0;j<360;j++){const sd=dustSeed[j],pp=(t*1.9+sd)%1,behind=j<180;
    const bx=behind?xeObj.position.x+Math.sin(sd*60)*1.1:quaiObj.position.x+Math.sin(sd*60)*3.4;
    const bz=behind?xeObj.position.z+2.6+pp*7:quaiObj.position.z+2+pp*6;
    pa.setXYZ(j,bx+Math.sin(sd*90+t*3)*pp*1.6,.25+pp*(1.6+slamDust)*(0.4+sd),bz)}
  pa.needsUpdate=true;
  dust.material.color.set(curMap==='tuyet'?0xffffff:curMap==='samac'?0xe8cf96:0xd8c8a8);
  dust.material.opacity=.16+slam*.22;
  if(snow.visible){const sa=snow.geometry.attributes.position;
    for(let j=0;j<500;j++){const sd=snowSeed[j];
      sa.setXYZ(j,Math.sin(sd*120+t*.8)*26,((sd*40-t*2.6)%26+26)%26,-((sd*150+t*SPEED*.8)%140)+24)}
    sa.needsUpdate=true}
  /* ---------- LUAT VA CHAM ----------
     Vat nho (cone/rao/hydrant) bi xe/quai cham la vang xoay; xe phu bi quai cham
     truot ngang + xoay; cay/den/da bi quai quet rung + bui; nha quai khong xuyen
     (kep quaiX o tren) va quet sat la bui/manh vo roi. Moi thu ham cua t. */
  let shakeBoost=0;
  const evs=suKienVaCham();
  let evGan=null;
  for(const e of evs)if(t>=e.te&&t-e.te<2.8&&(!evGan||e.te>evGan.te))evGan=e;
  const shockAge=(evGan&&evGan.loai==='dap_dat')?t-evGan.te:99;
  for(const v of vatList){
    const wz=v.seg.position.z+v.z, o=v.obj;
    o.position.set(v.x,v.y,v.z);o.rotation.set(0,v.rot,0);
    if(v.loai==='cone'||v.loai==='rao'){
      let hitBy=null;
      if(Math.abs(wz-quaiObj.position.z)<3.6&&Math.abs(v.x-quaiObj.position.x)<3.8)hitBy=quaiObj.position;
      else if(Math.abs(wz-xeObj.position.z)<4.6&&Math.abs(v.x-xeObj.position.x)<1.8)hitBy=xeObj.position;
      else if(shockAge<1.2&&Math.hypot(v.x-quaiObj.position.x,wz-quaiObj.position.z)<10)hitBy=quaiObj.position;
      if(hitBy){/* vat ly dan dao xac dinh: van toc dau + trong luc + nay + ma sat truot */
        const age=Math.max(0,(wz-hitBy.z+3.6)/SPEED),dir=(v.x>=hitBy.x?1:-1);
        const vx=dir*(3.4+v.r*2.2),vz=5.5,vy0=4.6+v.r*1.6;
        let y=v.y+vy0*age-4.9*age*age,land=vy0/4.9;
        if(age>land){const a2=age-land;y=v.y+Math.abs(vy0*.42*a2-4.9*a2*a2)*.6}
        const slide=vx*(1-Math.exp(-age*1.6))/1.6;
        o.position.x=v.x+slide;
        o.position.z=v.z+vz*(1-Math.exp(-age*1.9))/1.9;
        o.position.y=Math.max(v.y,y);
        o.rotation.set(age*6.4,v.rot+age*3.1,dir*age*4.3)}
    }else if(v.loai==='traffic'){
      const dqx=v.x-quaiObj.position.x,dqz=wz-quaiObj.position.z;
      if(Math.abs(dqz)<5.5&&Math.abs(dqx)<4.4){ /* xung luc: xe phu vang ngang, xoay theo mo-men, ma sat dung dan */
        const age=Math.max(0,(dqz+5.5)/SPEED),dir=dqx>=0?1:-1;
        const slide=dir*5.2*(1-Math.exp(-age*2.1))/2.1;
        o.position.x=Math.max(-4.6,Math.min(4.6,v.x+slide));
        o.position.y=v.y+Math.abs(Math.sin(Math.min(age*3,3.1)))*.22*Math.exp(-age*2);
        o.rotation.y=v.rot+dir*.95*(1-Math.exp(-age*2.6))*Math.exp(-age*.55);
        o.rotation.z=dir*.2*Math.sin(age*7)*Math.exp(-age*2.4)}
      else if(Math.abs(wz-xeObj.position.z)<9&&Math.abs(v.x-xeObj.position.x)<3.2){
        /* xe phu phanh/ne khi xe chinh ap sat */
        const pr=1-Math.abs(wz-xeObj.position.z)/9;
        o.position.x=v.x+(v.x>=xeObj.position.x?1:-1)*pr*1.1;
        o.rotation.y=v.rot+(v.x>=xeObj.position.x?1:-1)*pr*.14}
    }else if(v.loai==='cay'||v.loai==='den'||v.loai==='da'){
      const d=Math.hypot(v.x-quaiObj.position.x,wz-quaiObj.position.z);
      if(d<4.6){const pr=1-d/4.6; /* quai quet: rung manh, khong do xuyen */
        o.rotation.z=Math.sin(t*26+v.x)*.09*pr;
        o.rotation.x=Math.cos(t*22+v.z)*.05*pr}
    }
  }
  /* quet nha: quai sat mat tien nha la bui + manh vo roi o diem quet */
  const quetNha=curMap==='pho'&&Math.abs(quaiObj.position.x)>5.4;
  /* su kien dap: nut duong + manh vo + bui no + xe rung/vang lan khi trung */
  crack.visible=crack2.visible=false;debris.visible=false;burst.visible=false;shock.visible=false;
  if(evGan){const age=t-evGan.te;
    const ez=evGan.z+age*SPEED;
    if(evGan.loai!=='trung_xe'&&ez<26){
      crack.visible=true;crack.position.set(evGan.x,.03,ez);
      const sc=.55+Math.min(1,age*2.4)*.75;crack.scale.set(sc,sc,1);
      crackMat.opacity=Math.max(0,.95-age*.32)}
    if(evGan.loai==='dap_dat'&&age<.9){
      shock.visible=true;shock.position.set(quaiObj.position.x,.06,quaiObj.position.z);
      const sr=2+age*17;shock.scale.set(sr,sr,1);shockMat.opacity=.5*(1-age/.9)}
    if(age<1.5){ /* manh vo + bui no tu diem va cham */
      const dp=debris.geometry.attributes.position,bp=burst.geometry.attributes.position;
      const oy=evGan.loai==='trung_xe'?2.4:.3;
      for(let j=0;j<240;j++){const sd=debrisSeed[j],a=sd*6.283,sp=2.5+sd*7;
        const px=evGan.x+Math.cos(a)*sp*age*.75;
        const py=Math.max(.08,oy+(3.2+sd*5.5)*age-6.4*age*age);
        const pz=ez+Math.sin(a)*sp*age*.75;
        dp.setXYZ(j,px,py,pz)}
      dp.needsUpdate=true;debris.visible=true;
      debris.material.opacity=Math.max(0,.95-age*.62);
      for(let j=0;j<200;j++){const sd=burstSeed[j],a=sd*6.283,rr=age*(3+sd*6);
        bp.setXYZ(j,evGan.x+Math.cos(a)*rr,.3+age*(1.2+sd*2.4),ez+Math.sin(a)*rr)}
      bp.needsUpdate=true;burst.visible=true;
      burst.material.opacity=Math.max(0,.55-age*.4);
      shakeBoost=Math.max(shakeBoost,Math.exp(-age*3.2)*(evGan.loai==='trung_xe'?.34:.24))}
    if(evGan.loai==='trung_xe'&&age<1.6){ /* xe bi dap trung: vang lech lan, lac, nay */
      const vang=(1-Math.exp(-age*7))*Math.exp(-age*1.5);
      xeObj.position.x=Math.max(-3.7,Math.min(3.7,xeObj.position.x+evGan.side*1.35*vang));
      xeObj.rotation.z+=-evGan.side*.15*Math.sin(age*11)*Math.exp(-age*2.4);
      xeObj.rotation.y+=evGan.side*.17*Math.sin(age*8)*Math.exp(-age*2.2);
      xeObj.position.y+=Math.abs(Math.sin(age*13))*.2*Math.exp(-age*3)}
  }
  /* hu hong xe tich luy: khoi den + nghieng nhe sau moi cu trung */
  const soTrung=evs.filter(e=>e.loai==='trung_xe'&&t>e.te).length;
  if(soTrung>0){smoke.visible=true;
    const sp=smoke.geometry.attributes.position;
    for(let j=0;j<200;j++){const sd=smokeSeed[j],pp=(t*.55+sd)%1;
      sp.setXYZ(j,xeObj.position.x+Math.sin(sd*70+t*2)*pp*1.5,
        1.1+pp*(2.6+soTrung),xeObj.position.z+2.4+pp*6)}
    sp.needsUpdate=true;smoke.material.opacity=Math.min(.6,.24+soTrung*.13);
    xeObj.rotation.z+=Math.min(.05,soTrung*.018);
  }else smoke.visible=false;
  if(evGan&&t-evGan.te<.22){flash.visible=true;
    flash.position.set(evGan.x,evGan.loai==='trung_xe'?2.2:.8,evGan.z+(t-evGan.te)*SPEED);
    const fs=.7+(t-evGan.te)*5;flash.scale.set(fs,fs*.7,fs);
    flashMat.opacity=.3*(1-(t-evGan.te)/.22);
  }else flash.visible=false;
  if(quetNha){ /* bui quet nha lien tuc o vai quai phia nha */
    const bp=burst.geometry.attributes.position;
    const sx=Math.sign(quaiObj.position.x)*9.9;
    for(let j=0;j<200;j++){const sd=burstSeed[j],pp=(t*2.3+sd)%1;
      bp.setXYZ(j,sx+Math.sin(sd*70)*pp*1.4,1+sd*7-pp*3.4,quaiObj.position.z+Math.cos(sd*60)*pp*3)}
    bp.needsUpdate=true;burst.visible=true;burst.material.opacity=.5;
    shakeBoost=Math.max(shakeBoost,.1)}
  /* bui chan quai theo nhip buoc: dam chan xuong la bui bat */
  dust.material.opacity=Math.max(dust.material.opacity,.14+Math.abs(Math.cos(t*5.2))*.12);

  /* máy quay theo cảnh */
  const doc=opts.khung!=='ngang';
  const shake=(slam*.16)+shakeBoost+.018+Math.abs(Math.cos(t*5.2))*.028;
  const shx=Math.sin(t*39)*shake,shy=Math.sin(t*47)*shake*.7;
  const goc=c.goc||'sau';let pos,look;
  const midX=(xeObj.position.x+quaiObj.position.x)/2;
  const pho=curMap==='pho';
  if(goc==='truoc'){pos=doc?[-5.2,2.7,-21]:[-5.8,2.5,-16.5];look=[midX*.7,3.6,4]}
  else if(goc==='ngang'){pos=pho?(doc?[-6.2,6.2,-15.5]:[-6,5.6,-13.5]):(doc?[-18,4.2,4]:[-15,3.6,3]);look=pho?[midX*.6,3.2,5]:[midX*.6,3.4,2.5]}
  else if(goc==='cao'){pos=pho?(doc?[-7.5,18,24]:[-7.8,15,18]):(doc?[-12,17,22]:[-12.5,14.5,17]);look=[midX*.6,1.5,-3]}
  else if(goc==='thap'){pos=doc?[4.9,1.5,-17]:[5.4,1.15,-12];look=[midX*.7,3.8,5]}
  else{pos=doc?[7.5,9.5,30]:[10.5,9.2,26];look=[midX*.65,2.2,-6]} // sau lưng quái
  camera.fov=(doc?66:56)+slam*5+shakeBoost*9;camera.updateProjectionMatrix();
  // lia nhẹ trong cảnh cho sống
  pos[0]+=Math.sin(ph*Math.PI*2+i)*1.1;pos[1]+=Math.sin(ph*Math.PI)*.7;
  camera.position.set(pos[0]+shx,pos[1]+shy,pos[2]);
  camera.lookAt(look[0],look[1],look[2]);
  sun.position.set(camera.position.x-30,42,camera.position.z-34);
  sun.target.position.set(0,0,2);
  return c;
}
function drawOverlay(t,c){
  const doc=CW<CH;
  cx.save();
  cx.shadowColor='rgba(0,0,0,.85)';cx.shadowBlur=14;cx.textAlign='center';
  if(t<2.6){cx.fillStyle='#fff';cx.font=`900 ${doc?62:76}px "Noto Sans","DejaVu Sans",sans-serif`;
    const title=String(opts.tieuDe||'Xe bị quái đuổi');
    cx.fillText(title,CW/2,doc?250:170,CW*.92)}
  const sub=String(c.chu||'');
  if(sub){cx.font=`800 ${doc?44:48}px "Noto Sans","DejaVu Sans",sans-serif`;
    const words=sub.split(' ');let ls=[''],li=0;
    for(const w of words){if(cx.measureText(ls[li]+' '+w).width>CW*.88&&ls[li]){ls.push(w);li++}
      else ls[li]=ls[li]?ls[li]+' '+w:w}
    ls.slice(0,3).forEach((l,k)=>{const y=CH-(doc?150:104)-(ls.slice(0,3).length-1-k)*60;
      cx.shadowBlur=0;cx.fillStyle='rgba(8,10,18,.58)';
      const w2=cx.measureText(l).width+48;
      cx.beginPath();cx.roundRect(CW/2-w2/2,y-48,w2,66,14);cx.fill();
      cx.shadowBlur=10;cx.fillStyle='#fff';cx.fillText(l,CW/2,y)})}
  cx.shadowBlur=10;cx.textAlign='left';cx.fillStyle='rgba(255,255,255,.92)';
  cx.font='700 28px "Noto Sans","DejaVu Sans",sans-serif';
  cx.fillText('by thb.id.vn',42,CH-36);
  cx.restore();
}
function renderAt(t){
  const c=worldAt(Math.max(0,t));
  renderer.render(scene,camera);
  cx.globalAlpha=1;cx.fillStyle='#000';cx.fillRect(0,0,CW,CH);
  try{cx.filter='contrast(1.07) saturate(1.04) brightness(1.01)'}catch(e){}
  cx.drawImage(gl,0,0,CW,CH);
  try{cx.filter='none'}catch(e){}
  const vg=cx.createRadialGradient(CW/2,CH/2,Math.min(CW,CH)*.42,CW/2,CH/2,Math.max(CW,CH)*.78);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(6,8,14,.34)');
  cx.fillStyle=vg;cx.fillRect(0,0,CW,CH);
  drawOverlay(t,c);
}
buildMap(opts.map); buildActors(); tinhCo();
const readyPromise=Promise.race([
  Promise.allSettled(napCanThiet()),
  new Promise(res=>setTimeout(res,opts.choModel?60000:8000))]).then(()=>true);
return {ready:readyPromise, opts, duration, canhList,
  setTime:t=>renderAt(t),
  setOpts(patch){Object.assign(opts,patch||{});tinhCo();napCanThiet()},
  chup:()=>comp.toDataURL('image/jpeg',.9),
  renderer};
}

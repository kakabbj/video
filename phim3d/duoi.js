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
  const gocs = ['ngang','thap','sau','ngang','truoc','thap','cao','ngang']; /* goc thay chan chay */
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
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.17;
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
const SKY = {pho:[0x1a6fd0,0xcfe8f7,0x9fd0f2,0xffe3ae], cau:[0x0f6fd6,0xbfeef2,0xa5dcf0,0xfff0d0],
  samac:[0x1a7fe0,0xffe3ae,0xf2d492,0xfff3cf], tuyet:[0x3d7fc4,0xeaf6ff,0xc4e2f7,0xffffff]};
const skyUni = {top:{value:new THREE.Color(0x2a3a6e)},mid:{value:new THREE.Color(0x8fa3c8)},bot:{value:new THREE.Color(0xd97a4a)}};
scene.add(new THREE.Mesh(new THREE.SphereGeometry(300,24,14), new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,
  uniforms:skyUni, vertexShader:'varying vec3 vW;void main(){vW=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 vW;uniform vec3 top,mid,bot;void main(){float h=clamp(vW.y,-.05,1.);
   vec3 c=mix(bot,mid,smoothstep(0.,.16,h));c=mix(c,top,smoothstep(.14,.5,h));gl_FragColor=vec4(c,1.);}`})));
const sun = new THREE.DirectionalLight(0xffe0ae,3.55); sun.position.set(-30,42,-40);
sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.radius=4; sun.shadow.bias=-.0005; sun.shadow.normalBias=.04;
Object.assign(sun.shadow.camera,{left:-32,right:32,top:40,bottom:-40,near:5,far:180});
scene.add(sun, sun.target, new THREE.HemisphereLight(0xbfe3ff,0x7a6a4a,1.12));
scene.fog = new THREE.Fog(0x9fd0f2, 78, 240);
/* HDRI thu tuc: bau troi + mat troi + mat dat -> phan chieu PBR tren kinh/son xe */
(function(){try{
  const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,512);
  gr.addColorStop(0,'#1456b8');gr.addColorStop(.42,'#5fb2ec');gr.addColorStop(.52,'#ffe9c4');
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
  scene.environmentIntensity=1.0;
}catch(e){console.warn('env loi',e)}})();

/* ---------- đường + mặt đất ---------- */
function roadTex(){const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');
  g.fillStyle='#272b33';g.fillRect(0,0,512,512);
  for(let i=0;i<15000;i++){g.fillStyle=['#1e222a','#333945','#454e5e','#171b22'][(rnd()*4)|0];
    g.globalAlpha=R(.12,.55);g.fillRect(rnd()*512,rnd()*512,R(1,3),R(1,3))}
  g.globalAlpha=.5;g.fillStyle='#24262a';
  for(let i=0;i<7;i++)g.fillRect(rnd()*512,rnd()*512,R(40,130),R(24,80));
  g.globalAlpha=.35;g.strokeStyle='#191b1e';g.lineWidth=2;
  for(let i=0;i<10;i++){g.beginPath();let x=rnd()*512,y=rnd()*512;g.moveTo(x,y);
    for(let j=0;j<6;j++){x+=R(-46,46);y+=R(10,54);g.lineTo(x,y)}g.stroke()}
  g.globalAlpha=1;g.fillStyle='#ffd23b';g.fillRect(246,16,20,215);
  g.fillStyle='#ffffff';g.fillRect(14,0,13,512);g.fillRect(485,0,13,512);
  g.fillStyle='rgba(255,255,255,.75)';g.fillRect(126,0,9,512);g.fillRect(377,0,9,512);
  for(let i=0;i<1500;i++){g.fillStyle='#2f3237';g.globalAlpha=R(.2,.7);
    g.fillRect(240+rnd()*32,rnd()*512,R(1,5),R(1,5))}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,26);
  t.colorSpace=THREE.SRGBColorSpace;return t}
const roadT = roadTex();
const road = new THREE.Mesh(new THREE.PlaneGeometry(11,340), new THREE.MeshStandardMaterial({map:roadT,roughness:.62,metalness:.06,envMapIntensity:.75}));
road.rotation.x=-Math.PI/2; road.position.z=-40; road.receiveShadow=true; scene.add(road);
const groundMat = lam(0x6a7a52);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(340,340), groundMat);
ground.rotation.x=-Math.PI/2; ground.position.set(0,-.06,-40); ground.receiveShadow=true; scene.add(ground);
const waterMat = new THREE.MeshStandardMaterial({color:0x0e9bc4,roughness:.12,metalness:.3,envMapIntensity:1.2});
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
      if(m&&'envMapIntensity' in m)m.envMapIntensity=1.05;
      if(m&&m.map&&m.color)m.color.setRGB(1.09,1.07,1.05);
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
  const tm=MODEL_TRAFFIC[i%MODEL_TRAFFIC.length];
  const denTruoc=new THREE.MeshStandardMaterial({color:0xfff6d8,emissive:0xffdf8a,emissiveIntensity:3.2});
  const denSau=new THREE.MeshStandardMaterial({color:0x7a0d12,emissive:0xff1f2d,emissiveIntensity:2.6});
  for(const sd of[-1,1]){
    o.add(box(.34,.2,.1,denTruoc,sd*tm.rong*.32,tm.cao*.42,-tm.dai/2-.03));
    o.add(box(.34,.2,.1,denSau,sd*tm.rong*.32,tm.cao*.45,tm.dai/2+.03))}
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
    const tone=['#1e6b1e','#2c8a26','#3da832','#57c23e','#17601f','#7ed957','#2c8a26','#3da832','#57c23e','#ff8fb5'][(r2()*10)|0];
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
const FACADE_SIGNS=[['PHỞ BÒ','#d81f26'],['CÀ PHÊ','#0e7a3d'],['TẠP HÓA','#f07d0a'],['SỬA XE','#0a6ebd'],['BÁNH MÌ','#d81b74'],['TRÀ SỮA','#8e2de2'],['ĐIỆN THOẠI','#1a3fd6'],['CƠM TẤM','#c2410c']];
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
  const base=['#ffd9a0','#a8e6cf','#ffc4d6','#a5d8ff','#fff3b0','#d0bfff','#ffd8a8','#b2f2bb'][i%8];
  g.fillStyle=base;g.fillRect(0,0,640,1024);
  for(let n=0;n<9000;n++){g.fillStyle=`rgba(${55+rnd()*70|0},${45+rnd()*55|0},${30+rnd()*35|0},${R(.04,.16)})`;
    g.fillRect(rnd()*640,rnd()*1024,R(1,5),R(1,5))}
  g.fillStyle='rgba(70,58,44,.35)';
  for(let y=0;y<1024;y+=128)g.fillRect(0,y,640,3);
  for(let r2=0;r2<6;r2++)for(let c2=0;c2<4;c2++){const x=44+c2*152,y=40+r2*128;
    g.fillStyle='rgba(52,42,32,.9)';g.fillRect(x-6,y-6,112,100);
    const gr=g.createLinearGradient(x,y,x+100,y+88);
    gr.addColorStop(0,'#cfeeff');gr.addColorStop(.38,'#5fb2ec');gr.addColorStop(.62,'#1a5f9e');gr.addColorStop(1,'#7fd4ff');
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
  g.fillStyle='#3a2415';g.fillRect(0,824,640,200);
  for(let c2=0;c2<3;c2++){const x=26+c2*212;
    const gr=g.createLinearGradient(x,884,x,1024);
    gr.addColorStop(0,'#ffe9a8');gr.addColorStop(1,'#b45309');
    g.fillStyle=gr;g.fillRect(x,884,184,140);
    g.fillStyle='rgba(255,255,255,.2)';g.beginPath();
    g.moveTo(x+16,1024);g.lineTo(x+84,884);g.lineTo(x+118,884);g.lineTo(x+50,1024);g.fill()}
  g.fillStyle=col;g.fillRect(0,824,640,58);
  g.fillStyle='#fff7ae';g.font='900 44px "Noto Sans",sans-serif';g.textAlign='center';
  g.fillText(txt,320,866);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const m=new THREE.MeshStandardMaterial({map:t,roughness:.72,envMapIntensity:.55,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.07});
  facadeMats[i%8]=m;
  /* giu mat tien canvas mau sac + bien hieu Viet, khong de anh facade xam len */
  return m}
function buildingReal(side,i){
  const h=15+((i*37)%11),g=new THREE.Group();
  if(!concreteMat)concreteMat=new THREE.MeshStandardMaterial({map:concreteTexture(),roughness:.92,envMapIntensity:.25});
  const roof=new THREE.MeshStandardMaterial({color:[0xc2410c,0x0e7a7a,0xb91c1c,0x1d6fb8][i%4],roughness:.85});
  const mats=[concreteMat,concreteMat,roof,roof,concreteMat,concreteMat];
  mats[side<0?0:1]=facadeMat(i);
  const b=new THREE.Mesh(new THREE.BoxGeometry(9.5,h,15.6),mats);
  b.position.set(side*15.2,h/2,0);b.castShadow=true;b.receiveShadow=true;
  b.userData.vat='nha';g.add(b);
  const par=box(9.9,.55,16,roof,side*15.2,h+.27,0);g.add(par);
  const tank=cyl(.9,.9,1.5,std([0xf2a81d,0x2ea8e0,0xe0e6ec][i%3],.45,.5),side*16.5,h+1.25,-4,14);g.add(tank);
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
  if(i%3===2){const hy=propModel('hydrant',.95,-6.6,R(-6,6),R(0,6.28));if(hy){hy.userData.vat='hydrant';g.add(hy)}}
  if(i%2===0){const ac=propModel('aircon',1.1,(i%4===0?-10.3:10.3),R(-5,5),i%4===0?Math.PI/2:-Math.PI/2);
    if(ac){ac.position.y=R(3.5,7);g.add(ac)}}
  const xeDau=trafficModel(i,i%2?4.35:-4.35,R(-5,5),i%2?1:-1);if(xeDau){xeDau.userData.vat='traffic';xeDau.userData.huong=i%2?1:-1;xeDau.userData.idx=i%MODEL_TRAFFIC.length;g.add(xeDau)}
  for(const sd of[-1,1]){const via=box(3.4,.24,SEG,pavingMat(),sd*7.2,.12,0);g.add(via);
    for(let k=0;k<8;k++)g.add(box(.36,.32,SEG/8,lam(k%2?0xffffff:0xd81f26),sd*5.65,.16,-SEG/2+SEG/16+k*SEG/8))}
  for(const sd of[-1,1])for(let k=0;k<2;k++){
    const pole=cyl(.035,.035,2.6,std(0xd8dde2,.4,.7),sd*10.25,8.6,-4.5+k*9,6);pole.rotation.z=sd*.5;g.add(pole);
    const fg=new THREE.PlaneGeometry(1.15,.68);fg.translate(.57,0,0);
    const flag=new THREE.Mesh(fg,new THREE.MeshBasicMaterial({color:[0xff2d55,0xffd23b,0x12c2a0,0x2ea8e0,0xff7b1c,0xb45ae0][(i+k+(sd>0?3:0))%6],side:THREE.DoubleSide}));
    flag.position.set(sd*9.7,9.55,-4.5+k*9);flag.userData={base:sd<0?0:Math.PI,ph:i*1.7+k*2.3+(sd>0?1.1:0)};
    g.add(flag);flags.push(flag)}
  return g}
function segCau(i){const g=new THREE.Group(),steel=std(0xe8431f,.4,.5),conc=lam(0xd6dde6);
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
function segSamac(i){const g=new THREE.Group(),sand=lam(0xf6c453),sand2=lam(0xefa63c);
  for(const sd of[-1,1]){const dune=cone(R(9,15),R(3.5,6.5),i%2?sand:sand2,sd*R(17,26),0,R(-6,6),9);
    dune.scale.z=1.7;g.add(dune);
    const xr=propModel(i%2?'xuong_rong':'xuong_rong_nho',R(3.2,4.6),sd*R(8.5,11),R(-6,6),R(0,6.28));
    if(xr){xr.userData.vat='cay';g.add(xr)}
    else if(i%2===0){const cac=new THREE.Group(),cm=lam(0x12a150);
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
    const mtn=cone(R(13,20),R(13,20),lam(0xbfe0f7),sd*R(34,48),0,R(-8,8),7);g.add(mtn)}
  if(i%2===0){const sdDen=i%4===0?-1:1;
    const denT=propModel('den_cong',6.6,sdDen*6.2,3,sdDen<0?Math.PI/2:-Math.PI/2)||lamp(sdDen*6.2,3);
    denT.userData.vat='den';g.add(denT)}
  const xeDauT=trafficModel(i+2,i%2?-4.35:4.35,R(-5,5),i%2?-1:1);if(xeDauT){xeDauT.userData.vat='traffic';xeDauT.userData.huong=i%2?-1:1;xeDauT.userData.idx=(i+2)%MODEL_TRAFFIC.length;g.add(xeDauT)}
  return g}
const SEG_FN={pho:segPho,cau:segCau,samac:segSamac,tuyet:segTuyet};
const GROUND_C={pho:0x4d9e3f,cau:0x7d8a96,samac:0xf0b95e,tuyet:0xf2f8ff};
let curMap='';
function buildMap(map){
  if(map===curMap&&segGroup)return; curMap=map;
  if(segGroup){scene.remove(segGroup);segGroup.traverse(o=>{if(o.geometry&&!o.userData.dungChung)o.geometry.dispose()})}
  segGroup=new THREE.Group(); flags=[]; vatList=[];
  for(let i=0;i<SEGN;i++){const g=SEG_FN[map](i);g.userData.base=-i*SEG;segGroup.add(g);
    for(const ch of g.children)if(ch.userData.vat){
      const loaiVat=ch.userData.vat, tm=MODEL_TRAFFIC[ch.userData.idx||0];
      const nua=loaiVat==='traffic'?{x:tm.rong/2,y:tm.cao/2,z:tm.dai/2}
        :loaiVat==='rao'?{x:1.05,y:.52,z:.42}:loaiVat==='cone'?{x:.34,y:.39,z:.34}
        :loaiVat==='hydrant'?{x:.34,y:.48,z:.34}:loaiVat==='den'?{x:.32,y:3.3,z:.32}
        :loaiVat==='cay'?{x:.42,y:3.4,z:.42}:loaiVat==='da'?{x:.8,y:.55,z:.8}:{x:.8,y:.8,z:.8};
      vatList.push({obj:ch,seg:g,loai:loaiVat,huong:ch.userData.huong||1,idx:ch.userData.idx||0,
        x:ch.position.x,z:ch.position.z,y:ch.position.y,rot:ch.rotation.y,nua,
        r:loaiVat==='traffic'?2.2:loaiVat==='cay'?1.1:.8})}}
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
const dust=points(360,.42,0xe8d9ae,.42), dustSeed=Array.from({length:360},()=>rnd());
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
const burst=points(200,.72,0xe8cf96,.65), burstSeed=Array.from({length:200},()=>rnd());
const shockMat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});
const shock=new THREE.Mesh(new THREE.RingGeometry(.86,1,40),shockMat);
shock.rotation.x=-Math.PI/2;shock.position.y=.06;shock.visible=false;scene.add(shock);
const smoke=points(200,.85,0x3a3a40,.42), smokeSeed=Array.from({length:200},()=>rnd()); smoke.visible=false;
const flashMat=new THREE.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
const flash=new THREE.Mesh(new THREE.SphereGeometry(1.6,16,12),flashMat);flash.visible=false;scene.add(flash);
const laneAt=tt=>Math.sin(tt*.62)*2.1+Math.sin(tt*1.7)*.35;
/* ===== SONG DONG (chi lop hinh, ham cua t, khong collider) ===== */
const nguoiList=[];
(function(){const ao=[0xff2d55,0xffd23b,0x12c2a0,0x2ea8e0,0xff7b1c,0xb45ae0,0x2ee06e,0xff5e8a];
  const quan=[0x1d3a6e,0x333333,0x7a3b12,0x14532d];
  for(let i=0;i<16;i++){const g=new THREE.Group(),sd=i%2?1:-1;
    const than=cyl(.17,.22,.72,lam(ao[i%8]),0,1.02,0,9);than.rotation.x=-.22;g.add(than);
    g.add(sph(.19,lam(0xf2c49b),0,1.58,-.1));
    g.add(cone(.24,.2,lam(ao[(i+3)%8]),0,1.76,-.1,9)); /* mu mau */
    const tay=[],chan=[];
    for(const s2 of[-1,1]){
      const t1=new THREE.Group();t1.position.set(s2*.26,1.3,-.05);
      t1.add(cyl(.06,.055,.62,lam(ao[i%8]),0,-.3,0,7));g.add(t1);tay.push(t1);
      const c1=new THREE.Group();c1.position.set(s2*.12,.68,0);
      c1.add(cyl(.075,.065,.68,lam(quan[i%4]),0,-.34,0,7));g.add(c1);chan.push(c1)}
    g.userData={sd,x:sd*(6.9+(i%3)*.75),base:i*5.9+(i%4)*1.3,ph:i*1.93,tay,chan,toc:11.6+(i%4)*.55};
    g.traverse(o=>{o.castShadow=true});
    scene.add(g);nguoiList.push(g)}})();
const chimList=[];
(function(){for(let i=0;i<11;i++){const g=new THREE.Group();
    const m=new THREE.MeshBasicMaterial({color:i%3?0x22304a:0xffffff,side:THREE.DoubleSide});
    const canh=[];
    for(const sd of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(1.15,.34),m);
      w.geometry=w.geometry.clone();w.geometry.translate(sd*.57,0,0);
      const piv=new THREE.Group();piv.add(w);g.add(piv);canh.push(piv)}
    g.userData={ph:i*2.17,r:16+(i%5)*5,h:19+(i%4)*2.6,canh};
    scene.add(g);chimList.push(g)}})();
const laBay=points(200,.3,0xffffff,.92);
(function(){const cols=new Float32Array(200*3),pal=[[1,.45,.65],[.45,.9,.3],[1,.82,.2],[1,.55,.2],[.65,.95,.45]];
  for(let j=0;j<200;j++){const c=pal[j%5];cols.set(c,j*3)}
  laBay.geometry.setAttribute('color',new THREE.BufferAttribute(cols,3));
  laBay.material.vertexColors=true;laBay.material.color.set(0xffffff)})();
const laSeed=Array.from({length:200},(_,i)=>((i*7919)%1000)/1000); /* hat giong rieng, khong lech bo cuc vat */
const beamMat=new THREE.MeshBasicMaterial({color:0xffe9a8,transparent:true,opacity:.1,
  blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
const beam=new THREE.Mesh(new THREE.ConeGeometry(2.4,10,18,1,true),beamMat);
beam.rotation.x=Math.PI/2;scene.add(beam);
/* Dao cu tung chieu: vat nem/ten lua/xuc tu khop — diem cham khop hinh */
const vatNem=new THREE.Group();vatNem.visible=false;scene.add(vatNem);
const denNem=new THREE.Group();denNem.visible=false;scene.add(denNem);
(function(){const m=std(0x39424a,.45,.7);
const trong=new THREE.Group();trong.position.y=-3.2;denNem.add(trong);
const denNemGoc=denNem;denNem.add=(...a)=>trong.add(...a);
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
const muc=points(220,.58,0x3a0a5e,.95);
const dien=points(220,.24,0x33e0ff,.98,true);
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
    else if(act==='leo_nha'){const te=acc+d*.55;
      ev.push({te,loai:'hut_duong',side,i,x:side*9.6,z:6})}
    else if(['can_tha','lao_vo'].includes(act)){
      const te=acc+d*.55;
      ev.push({te,loai:'trung_xe',side,i,x:laneAt(te)+side*1.1,z:1.4})}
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
  g.userData.P=P;g.userData.gapThem=meta.gapThem||0;g.userData.modelThat=true;g.userData.size=tpl.size;
  const glowMat=new THREE.MeshBasicMaterial({color:0xffdd33,transparent:true,opacity:.5,
    blending:THREE.AdditiveBlending,depthWrite:false});
  g.userData.matGlow=[-1,1].map(sd=>{const e=sph(.3,glowMat,sd*meta.cao*.1,meta.cao*.82,-tpl.size.z*.36);
    e.castShadow=false;g.add(e);return e});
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
/* ===== SOLVER VA CHAM XAC DINH (ham cua t, seek/4 luong dung khop) =====
   Collider: hop bao xe/dao cu, tru tron than quai, cau bao theo xuong
   (tay/chan/dau/ham/duoi/xuc tu). Swept: vat bat dau ne/hat truoc khi
   be mat cham nhau dung quang duong vat di trong thoi gian phan ung,
   contact constraint day tach khoi be mat, dan dao co nay + ma sat. */
const kep=(v,a,b)=>Math.max(a,Math.min(b,v));
let baoCaoVC=[], evHienTai=null, shakeVC=0;
function ghiVC(cap,xuyen){if(xuyen>.004)baoCaoVC.push({cap,xuyen:+xuyen.toFixed(3)})}
function nuaXeChinh(){const m=MODEL_XE[opts.xe];
  return{x:m.rong/2+Math.abs(Math.sin(xeObj.rotation.y))*m.dai/2,y:m.cao/2,z:m.dai/2}}
function coQuai(){const s=(quaiObj&&quaiObj.userData.size)||{x:6,y:9.5,z:6};
  return{r:kep(Math.max(s.x,s.z)*.38,2.1,3.4),front:s.z*.425,cao:s.y,rong:s.x,dai:s.z}}
function quaiXGoc(tt){return kep(laneAt(tt)*.55+Math.sin(tt*.62+.7)*1.6,-6.3,6.3)}
function banKinhXuong(ten){
  if(/^Hand/.test(ten))return .78; if(/^Foot/.test(ten))return .3;
  if(/^Arm\d+_4/.test(ten))return .34; if(/^Arm\d+_3/.test(ten))return .44;
  if(ten==='Head')return 1.12; if(ten==='Jaw')return .62;
  if(/^Tail3/.test(ten))return .42; if(/^Spine/.test(ten)&&opts.quai==='ranbien')return 1.05;
  if(ten==='Body'&&opts.quai==='ranbien')return 1.15;
  return 0}
function diemXuong(tenList){const xu=(quaiObj&&quaiObj.userData.xuong)||{};
  for(const n of tenList)if(xu[n]){const v=new THREE.Vector3();
    xu[n].getWorldPosition(v);return v}return null}
/* Dan dao vat nem: bay -> cham dat dung restY -> nay tat dan + truot ma sat.
   Goc vat o tam, extentY chan xoay quet xuyen mat duong. */
function nemVat(obj,tu,den,ph,ph0,ph1,cao,half,rotDau,rotCuoi,dCanh,side){
  const extentY=r=>half.x*Math.abs(Math.sin(r.z))+half.y*Math.abs(Math.cos(r.z)*Math.cos(r.x))
    +half.z*Math.abs(Math.sin(r.x));
  if(ph<ph1){const u=kep((ph-ph0)/(ph1-ph0),0,1);
    obj.position.lerpVectors(tu,den,u);
    obj.position.y=tu.y+(den.y-tu.y)*u+Math.sin(u*Math.PI)*cao;
    const e=u*u*(3-2*u);
    obj.rotation.set(rotDau.x+(rotCuoi.x-rotDau.x)*e+Math.sin(u*Math.PI)*1.15,
      rotDau.y+(rotCuoi.y-rotDau.y)*e,
      rotDau.z+(rotCuoi.z-rotDau.z)*e+Math.sin(u*Math.PI)*.8*side);
    obj.position.y=Math.max(obj.position.y,extentY(obj.rotation));
  }else{const age=(ph-ph1)*dCanh;
    const truot=1-Math.exp(-age*1.7);
    obj.position.set(den.x+side*1.25*truot,0,den.z+2.3*truot);
    obj.rotation.set(rotCuoi.x+Math.sin(age*9)*.16*Math.exp(-age*2.4),rotCuoi.y,
      rotCuoi.z+Math.sin(age*7.4)*.13*Math.exp(-age*2.2));
    obj.position.y=Math.max(extentY(obj.rotation),
      den.y+Math.abs(Math.sin(age*6.8))*1.05*Math.exp(-age*2.5))}
}
/* Tinh truoc vi tri moi vat trong doan duong: hat/do/ne theo thoi diem cham */
function tinhVat(t){
  const cq=coQuai(),hx=nuaXeChinh();
  for(const v of vatList){const wz=v.seg.position.z+v.z;v.wz=wz;
    v._x=v.x;v._y=v.y;v._z=v.z;v._rx=0;v._ry=v.rot;v._rz=0;
    if(v.loai==='traffic'){
      const contactWz=quaiObj.position.z-cq.front-v.nua.z;
      const age=(wz-contactWz)/SPEED, dx=v.x-quaiObj.position.x;
      if(age>-.55&&Math.abs(dx)<cq.r+v.nua.x+1.7){
        let dir=dx>=0?1:-1; const p=smooth(-.55,-.02,age); /* day du khoang trong truoc khi cham */
        const extX0=v.nua.x+v.nua.z*.5, gioi0=curMap==='pho'?10.45-extX0:8.6-extX0;
        if(Math.abs(quaiObj.position.x+dir*(cq.r+v.nua.x+.32))>gioi0)dir=-dir; /* ket giua quai va nha: hat vao giua duong */
        const dichX=quaiObj.position.x+dir*(cq.r+v.nua.x+.32);
        v._x=tron(v.x,dichX,p);
        const a0=Math.max(0,age);
        v._ry=v.rot+dir*.52*(1-Math.exp(-a0*3.2))*Math.exp(-a0*.75);
        v._rz=dir*.15*Math.sin(a0*7)*Math.exp(-a0*2.4);
        const extX=v.nua.x*Math.cos(v._ry-v.rot)+v.nua.z*Math.abs(Math.sin(v._ry-v.rot));
        const gioi=curMap==='pho'?10.45-extX:8.6-extX;
        v._x=kep(v._x,-gioi,gioi);
        v._y=v.y+Math.abs(Math.sin(v._rz))*v.nua.x;
      }
    }else if(['cone','rao','hydrant','da'].includes(v.loai)){
      const rVat=Math.max(v.nua.x,v.nua.z);
      const contactXe=xeObj.position.z-hx.z-rVat, ageXe=(wz-contactXe)/SPEED;
      const contactQuai=quaiObj.position.z-cq.front-rVat, ageQuai=(wz-contactQuai)/SPEED;
      const latXe=Math.abs(v.x-laneAt(t-ageXe)), latQuai=Math.abs(v.x-quaiXGoc(t-ageQuai));
      let age=99,hitX=0;
      if(latXe<hx.x+rVat&&ageXe<ageQuai+.4){age=ageXe;hitX=laneAt(t-ageXe)}
      else if(latQuai<cq.r+rVat){age=ageQuai;hitX=quaiXGoc(t-ageQuai)}
      const shockAge=(evHienTai&&evHienTai.loai==='dap_dat')?t-evHienTai.te:99;
      if(age>90&&shockAge>=0&&shockAge<1.4&&Math.hypot(v.x-quaiObj.position.x,wz-quaiObj.position.z)<10){
        age=shockAge;hitX=quaiObj.position.x}
      if(age>=0&&age<6){
        const dir=(v.x>=hitX?1:-1), nang=v.loai==='rao'?0.45:v.loai==='da'?0.55:1;
        const vx=dir*(2.6+1.6*nang), vz=4.4*nang+.8, vy=(3.4+1.5*nang);
        v._x=v.x+vx*(1-Math.exp(-age*1.7))/1.7;
        v._z=v.z+vz*(1-Math.exp(-age*2))/2;
        let yBay=vy*age-4.9*age*age; const tLand=vy/4.9;
        if(age>tLand){const a2=age-tLand;yBay=Math.max(0,vy*.36*a2-4.9*a2*a2)}
        v._rx=(v.loai==='rao'?.25:1.45)*(1-Math.exp(-age*2.1))+Math.sin(age*8.5)*.28*Math.exp(-age*2);
        v._rz=dir*(v.loai==='rao'?1.32:1.1)*(1-Math.exp(-age*2));
        v._ry=v.rot+dir*.7*(1-Math.exp(-age*1.8));
        const extY=v.nua.y*Math.abs(Math.cos(v._rx)*Math.cos(v._rz))
          +v.nua.x*Math.abs(Math.sin(v._rz))+v.nua.z*Math.abs(Math.sin(v._rx));
        v._y=Math.max(yBay,extY-v.nua.y*Math.cos(v._rx)*Math.cos(v._rz),0);
        const gioi=curMap==='pho'?10.45-v.nua.x:9;
        v._x=kep(v._x,-gioi,gioi);
      }
    }else if(v.loai==='cay'||v.loai==='den'){
      const contactWz=quaiObj.position.z-cq.front-.4;
      const age=(wz-contactWz)/SPEED;
      const lat=Math.abs(v.x-quaiXGoc(t-age));
      if(age>-.3&&lat<cq.r+2.5){
        const p=smooth(-.3,1.15,age);
        v._rx=-p*(v.loai==='den'?1.42:1.06); /* do ve phia truoc, ngon dung tren tan/canh */
        v._rz=Math.sign(v.x||1)*p*.1;
      }
    }
  }
}
function giaiVaCham(t,c,act,ph,i,dCanh){
  baoCaoVC=[];shakeVC=0;
  const evs=suKienVaCham();evHienTai=null;
  for(const e of evs)if(t>=e.te&&t-e.te<2.8&&(!evHienTai||e.te>evHienTai.te))evHienTai=e;
  const hx=nuaXeChinh(),cq=coQuai(),side=Math.sign(Math.sin(i*2.3))||1;
  /* --- than quai: khong xuyen nha/lan can/than cay-den/xe chinh --- */
  const maxX=curMap==='pho'?10.45-cq.r:curMap==='cau'?Math.max(1.6,5.9-cq.r*.82):7.4-cq.r*.4;
  const kepThanQuai=()=>{
    quaiObj.position.x=kep(quaiObj.position.x,-maxX,maxX);
    for(const v of vatList){if(v.loai!=='cay'&&v.loai!=='den')continue;
      const dz=(v.seg.position.z+v.z)-quaiObj.position.z;
      if(Math.abs(dz)<cq.front+7.5){
        const w=Math.abs(dz)<cq.front+.45?1:1-smooth(cq.front,cq.front+7.5,Math.abs(dz));
        const limit=Math.abs(v.x)-cq.r-.38;
        if(limit>0&&Math.abs(quaiObj.position.x)>limit)
          quaiObj.position.x=tron(quaiObj.position.x,Math.sign(quaiObj.position.x)*limit,w);
      }}
    for(const v of vatList){if(v.loai!=='traffic')continue;
      const dz=(v.seg.position.z+v.z)-quaiObj.position.z;
      if(Math.abs(dz)<cq.front+v.nua.z+9&&Math.sign(quaiObj.position.x)===Math.sign(v.x)){
        const w=Math.abs(dz)<cq.front+v.nua.z+.45?1:1-smooth(cq.front+v.nua.z,cq.front+v.nua.z+9,Math.abs(dz));
        const limit=Math.abs(v.x)-cq.r-v.nua.x-.28;
        if(limit>0&&Math.abs(quaiObj.position.x)>limit)
          quaiObj.position.x=tron(quaiObj.position.x,Math.sign(quaiObj.position.x)*limit,w);
      }}};
  kepThanQuai();
  const dayThanKhoiXe=()=>{
    const frontZ=quaiObj.position.z-cq.front,rearZ=xeObj.position.z+hx.z;
    if(frontZ<rearZ+.18&&Math.abs(quaiObj.position.x-xeObj.position.x)<cq.r+hx.x)
      quaiObj.position.z+=rearZ+.18-frontZ;
  };
  dayThanKhoiXe();
  quaiObj.updateMatrixWorld(true);xeObj.updateMatrixWorld(true);
  /* --- chieu cham dung be mat: tay/dau nham diem cham + ban kinh chi --- */
  const keoQuai=(diem,dich,w,capKeo=3.2)=>{
    if(!diem||w<=0)return;
    const d=dich.clone().sub(diem);
    if(d.length()>capKeo)d.setLength(capKeo);
    quaiObj.position.add(d.multiplyScalar(w));
    quaiObj.updateMatrixWorld(true);
  };
  const tay=diemXuong(['Hand_R','Forearm_R','Arm_R']);
  const dau=diemXuong(['Head','Neck']);
  if(act==='dam'&&tay){
    const hit=((i*7)%3)!==0;
    const dich=hit?new THREE.Vector3(xeObj.position.x+side*hx.x*.45,hx.y*1.45,xeObj.position.z+hx.z+.78)
      :new THREE.Vector3(xeObj.position.x+side*3.15,.78,xeObj.position.z+hx.z+2.1);
    keoQuai(tay,dich,smooth(.3,.5,ph)*(1-smooth(.52,.72,ph))*.95,4.8);
  }else if((act==='can_tha'||act==='lao_vo')&&dau){
    const dich=new THREE.Vector3(xeObj.position.x,hx.y*2+.25,xeObj.position.z+hx.z+1.05);
    keoQuai(dau,dich,smooth(.36,.55,ph)*(1-smooth(.64,.88,ph))*.94,5.6);
  }else if(act==='dap_vo'&&tay&&opts.quai==='kaiju'){
    keoQuai(tay,new THREE.Vector3(xeObj.position.x+side*3.1,.78,xeObj.position.z+hx.z+2),
      smooth(.32,.55,ph)*(1-smooth(.58,.8,ph))*.9);
  }else if(act==='nho_den'&&tay&&denNem.visible&&ph<.34){
    keoQuai(tay,new THREE.Vector3(denNem.position.x,4.15,denNem.position.z),
      smooth(.08,.3,ph)*.85);
  }
  kepThanQuai();
  dayThanKhoiXe();
  quaiObj.updateMatrixWorld(true);
  /* --- cau bao xuong: dat/nha/xe chinh khong xuyen --- */
  const xu=quaiObj.userData.xuong||{};
  let nangDat=0;
  for(const ten in xu){const r=banKinhXuong(ten);if(!r)continue;
    const v=new THREE.Vector3();xu[ten].getWorldPosition(v);
    if(v.y<r)nangDat=Math.max(nangDat,r-v.y);
  }
  if(nangDat>0){quaiObj.position.y+=nangDat;quaiObj.updateMatrixWorld(true)}
  const dayCauKhoiXe=(diem,r)=>{
    if(!diem)return;
    const cx0=kep(diem.x,xeObj.position.x-hx.x,xeObj.position.x+hx.x);
    const cy0=kep(diem.y,0,hx.y*2),cz0=kep(diem.z,xeObj.position.z-hx.z,xeObj.position.z+hx.z);
    const d=new THREE.Vector3(diem.x-cx0,diem.y-cy0,diem.z-cz0);
    const dist=d.length();
    if(dist<r){
      if(dist<.001){ /* tam cau nam trong hop xe: day ra mat gan nhat + ban kinh */
        const mat=[[diem.x-(xeObj.position.x-hx.x),-1,0,0],[(xeObj.position.x+hx.x)-diem.x,1,0,0],
          [hx.y*2-diem.y,0,1,0],
          [diem.z-(xeObj.position.z-hx.z),0,0,-1],[(xeObj.position.z+hx.z)-diem.z,0,0,1]]
          .sort((m1,m2)=>m1[0]-m2[0])[0];
        quaiObj.position.add(new THREE.Vector3(mat[1],mat[2],mat[3])
          .multiplyScalar(mat[0]+r+.01));
      }else quaiObj.position.add(d.normalize().multiplyScalar(r-dist));
      quaiObj.updateMatrixWorld(true)}
  };
  dayCauKhoiXe(diemXuong(['Hand_R']),.78);
  dayCauKhoiXe(diemXuong(['Hand_L']),.78);
  dayCauKhoiXe(diemXuong(['Head']),1.12);
  dayCauKhoiXe(diemXuong(['Jaw']),.62);
  /* moi xuong co collider khong xuyen mat tien nha (ke xuc tu vung) */
  const kepXuongNha=()=>{if(curMap!=='pho')return;
    for(let vong=0;vong<2;vong++){quaiObj.updateMatrixWorld(true);
      for(const ten in xu){const r=banKinhXuong(ten);if(!r)continue;
        const v=new THREE.Vector3();xu[ten].getWorldPosition(v);
        if(Math.abs(v.x)>10.45-r)
          quaiObj.position.x-=Math.sign(v.x)*(Math.abs(v.x)-(10.45-r))}}};
  kepXuongNha();
  dayThanKhoiXe();quaiObj.updateMatrixWorld(true);
  /* quai da chot vi tri: tinh vat phu hat/do theo dung diem cham,
     roi xe chinh ne du khoang trong, cuoi cung day tay/dau khoi xe lai */
  tinhVat(t);
  /* --- xe chinh: trong long duong, ne xe phu/dao cu/vat nem du khoang trong --- */
  const gioiXe=5.5-hx.x-.06;
  xeObj.position.x=kep(xeObj.position.x,-gioiXe,gioiXe);
  const vatCan=[];
  for(const v of vatList){
    if(v.loai==='traffic')vatCan.push([v._x,v.wz,v.nua.x,v.nua.z]);
    else if(['cone','rao','hydrant'].includes(v.loai)&&v._rx===0&&v._rz===0)
      vatCan.push([v._x,v.wz,v.nua.x,v.nua.z]);
  }
  if(vatNem.visible)vatCan.push([vatNem.position.x,vatNem.position.z,1.05,2.4]);
  if(denNem.visible&&ph>.72)vatCan.push([denNem.position.x,denNem.position.z,3.1,.4]);
  const mongMuon=xeObj.position.x, khoangCam=[];let wMax=0;
  for(const[ox,oz,halfX,halfZ]of vatCan){
    const dz=Math.abs(oz-xeObj.position.z),clear=hx.x+halfX+.13;
    if(dz>hx.z+halfZ+4.2)continue;
    const w=1-smooth(hx.z+halfZ,hx.z+halfZ+4.2,dz);
    if(Math.abs(mongMuon-ox)<clear)wMax=Math.max(wMax,w);
    if(dz<=hx.z+halfZ+.6)khoangCam.push([ox-clear,ox+clear]); /* cam cung chi khi sap chong that */
  }
  if(khoangCam.length){
    const ungVien=[mongMuon,-gioiXe,gioiXe];
    for(const[a,b]of khoangCam)ungVien.push(a-.02,b+.02);
    const hopLe=ungVien.filter(x=>Math.abs(x)<=gioiXe
      &&khoangCam.every(([a,b])=>x<=a||x>=b));
    if(hopLe.length){
      const dich=hopLe.sort((a,b)=>Math.abs(a-mongMuon)-Math.abs(b-mongMuon))[0];
      xeObj.position.x=tron(mongMuon,dich,Math.max(wMax,
        khoangCam.some(([a,b])=>mongMuon>a&&mongMuon<b)?1:0));
      xeObj.rotation.y+=(xeObj.position.x>mongMuon?-.045:.045)*wMax;
    }
  }
  xeObj.position.x=kep(xeObj.position.x,-gioiXe,gioiXe);
  for(let vong=0;vong<2;vong++){kepThanQuai();
    dayCauKhoiXe(diemXuong(['Hand_R']),.78);
    dayCauKhoiXe(diemXuong(['Head']),1.12)}
  /* xe phu da hat theo tinhVat: than quai khong de len vi tri xe phu cuoi */
  for(const v of vatList){if(v.loai!=='traffic')continue;
    if(Math.abs(v.wz-quaiObj.position.z)<cq.front+v.nua.z
      &&Math.abs(v._x-quaiObj.position.x)<cq.r+v.nua.x)
      quaiObj.position.x=v._x+(quaiObj.position.x>=v._x?1:-1)*(cq.r+v.nua.x+.02)}
  dayThanKhoiXe();kepXuongNha();quaiObj.updateMatrixWorld(true);
  /* --- xuc tu khop + vat nem: dat/tuong/xe chinh --- */
  const dayCauVat=(obj,r)=>{
    if(curMap==='pho')obj.position.x=kep(obj.position.x,-(10.45-r),10.45-r);
    obj.position.y=Math.max(obj.position.y,r);
    const cx0=kep(obj.position.x,xeObj.position.x-hx.x,xeObj.position.x+hx.x);
    const cy0=kep(obj.position.y,0,hx.y*2),cz0=kep(obj.position.z,xeObj.position.z-hx.z,xeObj.position.z+hx.z);
    const d=new THREE.Vector3(obj.position.x-cx0,obj.position.y-cy0,obj.position.z-cz0);
    if(d.length()<r){if(d.length()<.001)d.set(0,1,.4);
      obj.position.add(d.normalize().multiplyScalar(r-d.length()||r))}
  };
  if(xucTuKhop.visible)xucTuDot.forEach((d,k)=>dayCauVat(d,.78-k*.065));
  if(vatNem.visible)dayCauVat(vatNem,1.15);
  if(denNem.visible)dayCauVat(denNem,.42);
  for(const m2 of tenLua)if(m2.visible){m2.position.y=Math.max(m2.position.y,.2);
    if(curMap==='pho')m2.position.x=kep(m2.position.x,-10.2,10.2)}
  /* --- bao cao xuyen con lai (test tu dong doc) --- */
  const chongHop=(ax,az,ahx,ahz,bx,bz,bhx,bhz)=>
    Math.min(ahx+bhx-Math.abs(ax-bx),ahz+bhz-Math.abs(az-bz));
  for(const v of vatList){
    if(v.loai==='traffic'){
      ghiVC('xe-xephu',chongHop(xeObj.position.x,xeObj.position.z,hx.x,hx.z,v._x,v.wz,v.nua.x,v.nua.z));
      const extX=v.nua.x*Math.cos(v._ry-v.rot)+v.nua.z*Math.abs(Math.sin(v._ry-v.rot));
      if(curMap==='pho')ghiVC('xephu-nha',Math.abs(v._x)+extX-10.45);
      const dq=Math.hypot(v._x-quaiObj.position.x,(v.wz)-(quaiObj.position.z));
      ghiVC('quai-xephu',cq.r+v.nua.x-dq>0&&Math.abs(v.wz-quaiObj.position.z)<cq.front+v.nua.z
        ?Math.min(cq.r+v.nua.x-Math.abs(v._x-quaiObj.position.x),
                  cq.front+v.nua.z-Math.abs(v.wz-quaiObj.position.z)):0);
    }else if(['cone','rao','hydrant'].includes(v.loai)&&v._rx===0&&v._rz===0){
      ghiVC('xe-daocu',chongHop(xeObj.position.x,xeObj.position.z,hx.x,hx.z,v._x,v.wz,v.nua.x,v.nua.z));
    }else if(v.loai==='cay'||v.loai==='den'){
      if(Math.abs(v.wz-quaiObj.position.z)<cq.front+.4)
        ghiVC('quai-than-cayden',cq.r+.38-Math.abs(v.x-quaiObj.position.x));
    }
  }
  if(curMap==='pho')ghiVC('quai-nha',Math.abs(quaiObj.position.x)+cq.r-10.45);
  ghiVC('xe-leduong',Math.abs(xeObj.position.x)+hx.x-5.5);
  ghiVC('quai-xe',(xeObj.position.z+hx.z+.18)-(quaiObj.position.z-cq.front)>0
    &&Math.abs(quaiObj.position.x-xeObj.position.x)<cq.r+hx.x
    ?(xeObj.position.z+hx.z+.18)-(quaiObj.position.z-cq.front):0);
  for(const ten in xu){const r=banKinhXuong(ten);if(!r)continue;
    const v=new THREE.Vector3();xu[ten].getWorldPosition(v);
    ghiVC('xuong-'+ten+'-dat',r-v.y);
    if(curMap==='pho')ghiVC('xuong-'+ten+'-nha',Math.abs(v.x)+r-10.45);
  }
  const tay2=diemXuong(['Hand_R']),dau2=diemXuong(['Head']);
  const khoangCauHop=(diem,r)=>{if(!diem)return 0;
    const cx0=kep(diem.x,xeObj.position.x-hx.x,xeObj.position.x+hx.x);
    const cy0=kep(diem.y,0,hx.y*2),cz0=kep(diem.z,xeObj.position.z-hx.z,xeObj.position.z+hx.z);
    return r-Math.hypot(diem.x-cx0,diem.y-cy0,diem.z-cz0)};
  ghiVC('tay-xe',khoangCauHop(tay2,.78));
  ghiVC('dau-xe',khoangCauHop(dau2,1.12));
  if(xucTuKhop.visible)xucTuDot.forEach((d,k)=>{
    ghiVC('xuctu-dat',(.78-k*.065)-d.position.y);
    if(curMap==='pho')ghiVC('xuctu-nha',Math.abs(d.position.x)+(.78-k*.065)-10.45)});
  if(vatNem.visible)ghiVC('vatnem-dat',1.15-vatNem.position.y>0&&ph>.72?1.15-vatNem.position.y:0);
  return evHienTai;
}

/* ===== DANG CHAY THAT + HANH DONG XEN KE (het luot) =====
   Nhip buoc dong bo clip/tieng/dust: stride ~11m/chu ky o SPEED 17.
   Override xuong sau mixer bien do lon: dui/gioi/co chan, tay vung nguoc,
   than nhun/xoan, dau nhin xe; kraken xuc tu bo day, ran uon than.
   Moi 2.4s mot hanh dong nho: chop hut/gam/nhay vo/quat/lao/truot phanh. */
const NHIP_QUAI={bachtuoc:8.2,xanh:9.74,robot:9.74,khunglong:10.7,kaiju:9.0,ranbien:7.0,xuctu:8.2};
let phaBuoc=0,nhipBuoc=9.74;
function dangChayQuai(t,act,ph,i,xeX){
  nhipBuoc=NHIP_QUAI[opts.quai]||9.74; phaBuoc=t*nhipBuoc;
  const xu=quaiObj.userData.xuong||{},pha=phaBuoc;
  const laXucTu=opts.quai==='bachtuoc'||opts.quai==='xuctu';
  if(laXucTu){ /* 8 xuc tu bo: tua truoc cham dat day than, tua sau nhac len */
    for(let a=1;a<=8;a++)for(let k=1;k<=4;k++){const b=xu['Arm'+a+'_'+k];if(!b)continue;
      const w=pha+(a%2)*Math.PI+k*.78;
      b.rotation.x=Math.sin(w)*(.62-k*.09);
      b.rotation.z=Math.cos(w)*(.32-k*.05)}
    if(xu.Body){xu.Body.rotation.x=Math.sin(pha*2)*.07;xu.Body.rotation.z=Math.sin(pha)*.09}
  }else if(opts.quai==='ranbien'){ /* uon than song day than di */
    for(let k=1;k<=8;k++){const b=xu['Spine'+k];if(b)b.rotation.y=Math.sin(pha-k*.82)*.44}
    if(xu.Body){xu.Body.rotation.z=Math.sin(pha)*.12;xu.Body.rotation.y=Math.sin(pha)*.18}
    if(xu.Head){xu.Head.rotation.y=kep((xeX-quaiObj.position.x)*.05,-.4,.4);
      xu.Head.rotation.x=-.12+Math.sin(pha*2)*.08}
    if(xu.Jaw)xu.Jaw.rotation.x=.3+Math.abs(Math.sin(pha*.5))*.4;
  }else if(xu.Thigh_L){ /* biped + T-Rex: chan buoc that, tay vung nguoc */
    const trex=opts.quai==='khunglong';
    for(const sd of['L','R']){const p2=pha+(sd==='L'?0:Math.PI),sg=sd==='L'?-1:1;
      if(xu['Thigh_'+sd])xu['Thigh_'+sd].rotation.set(Math.sin(p2)*1.04,0,sg*.07);
      if(xu['Shin_'+sd])xu['Shin_'+sd].rotation.x=.14+Math.max(0,-Math.cos(p2))*1.38;
      if(xu['Foot_'+sd])xu['Foot_'+sd].rotation.x=-Math.sin(p2)*.58-Math.max(0,-Math.cos(p2))*.34;
      if(xu['Arm_'+sd])xu['Arm_'+sd].rotation.set(
        Math.sin(p2+Math.PI)*(trex?.42:.98)-.18,0,sg*(trex?.1:.2));
      if(xu['Forearm_'+sd])xu['Forearm_'+sd].rotation.x=-.62-Math.abs(Math.sin(p2))*.58}
    if(xu.Hips){xu.Hips.rotation.y=Math.sin(pha)*.15;xu.Hips.rotation.z=Math.cos(pha)*.07}
    if(xu.Chest){xu.Chest.rotation.set(.17,-Math.sin(pha)*.17,Math.sin(pha)*.05)}
    if(xu.Head){xu.Head.rotation.y=kep((xeX-quaiObj.position.x)*.045,-.42,.42)+Math.sin(pha)*.05;
      xu.Head.rotation.x=-.06+Math.sin(pha*2)*.07}
    if(xu.Jaw)xu.Jaw.rotation.x=.16+Math.abs(Math.sin(pha*.5))*.3;
    for(let k=1;k<=3;k++){const b=xu['Tail'+k];
      if(b)b.rotation.y=Math.sin(pha-k*.75)*.34}
  }
  /* hanh dong nho xen ke lien tuc trong luc duoi */
  const seg=Math.floor(t/2.4),u=(t-seg*2.4)/2.4;
  let env=Math.pow(Math.sin(u*Math.PI),1.4);
  if(ph>.28&&ph<.72&&!['duoi_sat','thoat','gam','vung'].includes(act))env*=.22;
  const loai=((seg*7+i*3)%6+6)%6,side=((seg+i)%2)?1:-1;
  if(env>.01){
    if(loai===0){ /* chop hut ve phia xe */
      quaiObj.position.z-=env*1.5;quaiObj.rotation.x+=env*.15;
      const b=xu.Arm_R||xu.Arm1_1;if(b)b.rotation.x-=env*1.65;
      const f=xu.Forearm_R;if(f)f.rotation.x+=env*.55;
    }else if(loai===1){ /* gam nho: dau ngua ham mo */
      quaiObj.rotation.x-=env*.2;quaiObj.position.y+=env*.3;
      if(xu.Head)xu.Head.rotation.x-=env*.42;
      if(xu.Jaw)xu.Jaw.rotation.x+=env*.65;
      if(xu.Body)xu.Body.rotation.x-=env*.25;
    }else if(loai===2){ /* nhay vo ngan */
      quaiObj.position.y+=Math.sin(u*Math.PI)*1.55;
      quaiObj.position.z-=env*1.8;quaiObj.rotation.x+=Math.sin(u*Math.PI*2)*.13;
      for(const sd of['L','R'])if(xu['Shin_'+sd])xu['Shin_'+sd].rotation.x+=env*.7;
    }else if(loai===3){ /* quat tay/duoi/xuc tu pha dao cu ben duong */
      quaiObj.rotation.y+=env*.48*side;quaiObj.position.x+=env*side*.9;
      const b=xu.Arm_L||xu.Arm3_1;if(b){b.rotation.x-=env*1.1;b.rotation.z+=env*.8*side}
      for(let k=1;k<=3;k++){const tb=xu['Tail'+k];if(tb)tb.rotation.y+=env*.7*side}
    }else if(loai===4){ /* lao tang toc */
      quaiObj.position.z-=env*2.4;quaiObj.rotation.x+=env*.2;
      for(const sd of['L','R'])if(xu['Arm_'+sd])xu['Arm_'+sd].rotation.x+=env*.7;
    }else{ /* truot phanh khi xe ne + nhin theo xe */
      quaiObj.position.z+=env*1.25;quaiObj.rotation.x-=env*.17;
      quaiObj.position.x+=env*kep(xeX-quaiObj.position.x,-1.6,1.6)*.45;
      if(xu.Head)xu.Head.rotation.y+=env*kep((xeX-quaiObj.position.x)*.09,-.55,.55);
      for(const sd of['L','R'])if(xu['Arm_'+sd])xu['Arm_'+sd].rotation.z+=(sd==='L'?-1:1)*env*.55;
    }
  }
}
function worldAt(t){
  const {c,i,ph,d:dCanh}=canhAt(t);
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
  let xeX=Math.max(-3.55,Math.min(3.55,lane+ne));
  xeObj.position.set(xeX,Math.abs(Math.sin(t*11))*.05,-2);
  xeObj.rotation.set(Math.sin(t*9)*.008,Math.cos(t*.62)*.05,-Math.cos(t*.62)*.05);
  const wr=xeObj.userData.banKinhBanh||(opts.xe==='buyt'||opts.xe==='tai'||opts.xe==='cuuho'?.52:.4);
  for(const w of xeObj.userData.wheels)w.rotation.x=-s/wr;
  if(xeObj.userData.den){const f=Math.floor(t*7)%2;
    xeObj.userData.den[0].material.emissiveIntensity=f?4:.25;
    xeObj.userData.den[1].material.emissiveIntensity=f?.25:4}
  /* quái: đuổi sau xe, khoảng cách theo hành động */
  const P=quaiObj.userData.P;
  let gap=14.2-Math.sin(ph*Math.PI)*3.4;
  if(['dam','can_tha','lao_vo','dap_vo'].includes(act))gap-=Math.sin(ph*Math.PI)*4.4; /* lao toi de tay/dau cham dung xe */
  if(act==='thoat')gap=14.2+ph*7;
  if(act==='duoi_sat')gap=12.8-Math.sin(ph*Math.PI)*2.4;
  gap+=quaiObj.userData.gapThem||0;
  const nhip0=NHIP_QUAI[opts.quai]||9.74,pha0=t*nhip0;
  let qy=Math.abs(Math.cos(pha0))*(opts.quai==='bachtuoc'||opts.quai==='xuctu'?.34:.4);
  if(act==='nhay')qy+=Math.sin(Math.min(1,Math.max(0,(ph-.12)/.73))*Math.PI)*3.4;
  if(act==='vung')qy+=Math.abs(Math.sin(t*7))*.3;
  let quaiX=lane*.55+Math.sin(t*.62+.7)*1.6;
  if(act==='duoi_sat'&&curMap==='pho')
    quaiX+=Math.sin(ph*Math.PI)*(Math.sign(Math.sin(i*1.7))||1)*3.6;
  quaiX=Math.max(-6.3,Math.min(6.3,quaiX));
  quaiObj.position.set(quaiX,qy,-2+gap);
  quaiObj.rotation.set(.13+Math.sin(pha0*2)*.045,Math.cos(t*.62)*.08+Math.sin(pha0)*.06,Math.sin(pha0)*.1-Math.cos(t*.62)*.05);
  if(act==='vung')quaiObj.rotation.z+=Math.sin(t*7)*.16;
  /* animation model that: pose theo t tuyet doi (4 luong dung khop nhau) */
  if(quaiObj.userData.mixer){const U=quaiObj.userData;
    const danh=(act==='dam'||act==='laze'||act==='phun')&&ph>.15&&ph<.85;
    U.aChay.weight=danh?0:1;U.aDam.weight=danh?1:0;
    U.aChay.time=t*(NHIP_QUAI[opts.quai]||9.74)/(2*Math.PI);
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
  dangChayQuai(t,act,ph,i,xeX);
  /* chi quái vung theo nhịp chạy + chiêu */
  const slam=(act==='dam')?Math.pow(Math.sin(ph*Math.PI),2.2):0;
  quaiUni.uT.value=t;quaiUni.uSlam.value=slam;
  P.chi.forEach((arm,k)=>{
    if(opts.quai==='bachtuoc'){const a=arm.userData.a;
      arm.rotation.set(Math.sin(phaBuoc+k*1.7)*.5-.25,0,Math.cos(a)*.85+Math.sin(t*4.4+k)*.3);
      if(slam&&k%4===1)arm.rotation.x-=slam*1.5;
    }else{const sd=arm.userData.sd||1;
      arm.rotation.x=Math.sin(phaBuoc+(sd>0?0:Math.PI))*.75-.35;
      arm.rotation.z=sd*.32;
      if(slam&&(k===0))arm.rotation.x-=slam*2.1;
      if(act==='laze'&&opts.quai==='robot')arm.rotation.x=-1.15+Math.sin(t*23)*.03;
      if(act==='phun')arm.rotation.x=-.9+Math.sin(t*9+k)*.15;
    }});
  if(P.dau){P.dau.rotation.x=Math.sin(phaBuoc)*.07+(act==='laze'?-.12:0);
    if(opts.quai==='khunglong')P.dau.position.y=9.3+Math.sin(phaBuoc)*.22-(act==='dam'?slam*2.2:0)}
  if(P.jaw)P.jaw.position.y=(opts.quai==='xanh'?7.35:-.95)-Math.abs(Math.sin(t*2.6))*.34;
  if(P.mouth)P.mouth.scale.y=.75+Math.abs(Math.sin(t*2.6))*.55;
  if(P.duoi)P.duoi.rotation.z=Math.sin(t*3.4)*.28;
  if(quaiObj.userData.modelThat){quaiObj.rotation.x-=slam*.34;quaiObj.position.z-=slam*2.3;
    quaiObj.position.y-=slam*.35;
    quaiObj.rotation.y+=Math.sin(t*2.7)*.06;
    if(opts.quai==='bachtuoc'){quaiObj.rotation.z+=Math.sin(t*3.1)*.09;
      quaiObj.position.y+=Math.abs(Math.sin(t*4.2))*.22}}
  quaiObj.updateMatrixWorld(true);xeObj.updateMatrixWorld(true);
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
  const xeNemObj=()=>{if(!vatNem.children.length){
      const tpl=daNap.get('traffic:0');
      const trong=new THREE.Group();trong.position.y=-.95;
      trong.add(tpl?cloneTemplate(tpl):buildXe('dua'));vatNem.add(trong)}
    return vatNem};
  const HALF_NEM={x:1.05,y:.95,z:2.4}, HALF_DEN={x:.16,y:3.2,z:.16};
  if(act==='gam'){ /* gam: dau ngua, ham mo, rung cam + xe lac */
    quaiObj.rotation.x+=Math.sin(ph*Math.PI)*.3;
    quaiObj.position.y+=Math.sin(ph*Math.PI)*.5;
    if(P.jaw)P.jaw.position.y-=Math.sin(ph*Math.PI)*.5;
    xeObj.rotation.z+=Math.sin(t*31)*.02*Math.sin(ph*Math.PI);
  }else if(act==='cuon_nem'||act==='leo_nha'||act==='dap_vo'){
    /* xuc tu khop: chuoi dot noi tu than toi diem cham (xe phu / mat nha / mat duong) */
    xucTuKhop.visible=true;
    let dich=act==='leo_nha'?new THREE.Vector3(sideChieu*(10.45-.26),7.5,quaiObj.position.z-6)
      :act==='dap_vo'?new THREE.Vector3(diemDuong.x,.26,diemDuong.z)
      :new THREE.Vector3(sideChieu*4.35,2.16,xeObj.position.z+7);
    if(act==='leo_nha'){quaiObj.position.x=tron(quaiObj.position.x,sideChieu*7.0,chuan);
      quaiObj.position.y+=chuan*2.7;quaiObj.rotation.z+=sideChieu*chuan*.5}
    if(act==='cuon_nem'&&ph>.3){const o=xeNemObj();o.visible=true;
      if(ph<.55){const nang=smooth(.34,.55,ph);
        o.position.set(dich.x,tron(.95,5.6,nang),dich.z);
        o.rotation.set(nang*.4,0,nang*.5*sideChieu);
        dich=o.position.clone().add(new THREE.Vector3(0,1.21,0))} /* dau xuc tu bam noc xe khi nhac */
      else nemVat(o,new THREE.Vector3(sideChieu*4.35,5.6,xeObj.position.z+7),
        new THREE.Vector3(sideChieu*2.85,1.23,xeObj.position.z-12),ph,.55,.72,5.2,HALF_NEM,
        new THREE.Euler(.4,0,.5*sideChieu),new THREE.Euler(0,sideChieu*.4,sideChieu*1.35),dCanh,sideChieu)}
    const vao=tung; /* 0..1 xuc tu duoi ra cham dich o ph=.55 */
    for(let k=0;k<xucTuDot.length;k++){const u=k/(xucTuDot.length-1);
      const pos=gocQuai.clone().lerp(dich,Math.min(1,u*vao+ (1-vao)*u*.25));
      pos.y+=Math.sin(u*Math.PI)*(2.2-tung*1.4)+Math.sin(t*6-k)*0.14*u;
      pos.x+=Math.sin(phaBuoc-k*1.1)*.2*u;
      xucTuDot[k].position.copy(pos)}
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
    denNem.visible=ph>.1;
    if(denNem.visible){const tay=tayPhai();
      const gocDen=new THREE.Vector3(sideChieu*6.2,3.2,quaiObj.position.z-4.6);
      if(ph<.34){denNem.position.copy(gocDen);denNem.rotation.set(0,0,0)}
      else if(ph<.55){const nho=smooth(.34,.55,ph);
        denNem.position.lerpVectors(gocDen,new THREE.Vector3(tay.x,Math.max(4.6,tay.y+.6),tay.z-1.1),nho);
        denNem.rotation.set(-nho*.55,0,sideChieu*nho*.6)}
      else nemVat(denNem,new THREE.Vector3(tay.x,Math.max(4.6,tay.y+.6),tay.z-1.1),
        new THREE.Vector3(sideChieu*2.55,.42,xeObj.position.z-9),ph,.55,.72,4.2,HALF_DEN,
        new THREE.Euler(-.55,0,sideChieu*.6),new THREE.Euler(0,sideChieu*.3,sideChieu*1.45),dCanh,sideChieu)}
    quaiObj.rotation.y+=sideChieu*Math.sin(ph*Math.PI)*.3;
  }else if(act==='nem_xe'){
    const o=xeNemObj();o.visible=ph>.08;
    if(o.visible){const tay=tayPhai();
      const dauXe=new THREE.Vector3(sideChieu*4.35,.95,quaiObj.position.z-4.4);
      if(ph<.55){const nang=smooth(.14,.52,ph);
        o.position.lerpVectors(dauXe,new THREE.Vector3(tay.x,8.7,tay.z-1.3),nang);
        o.rotation.set(nang*.45,0,nang*.4*sideChieu)}
      else nemVat(o,new THREE.Vector3(tay.x,8.7,tay.z-1.3),
        new THREE.Vector3(sideChieu*2.85,1.23,xeObj.position.z-12),ph,.55,.72,3.4,HALF_NEM,
        new THREE.Euler(.45,0,.4*sideChieu),new THREE.Euler(0,sideChieu*.4,sideChieu*1.35),dCanh,sideChieu)}
  }else if(act==='truot_nga'){
    const nga=Math.sin(Math.min(1,ph*1.15)*Math.PI);
    quaiObj.rotation.x-=nga*.78;quaiObj.position.y-=nga*2.1;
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
    quaiObj.rotation.x+=vo*.6*(1-tha);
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
  giaiVaCham(t,c,act,ph,i,dCanh);
  /* laze / phun lửa */
  const firing=(act==='laze'||act==='phun'||act==='quet_mat')&&ph>.22&&ph<.82;
  laser.visible=laser2.visible=firing;
  if(firing){const from=new THREE.Vector3();
    if(opts.quai==='robot'&&P.chi[0]&&P.chi[0].userData.muzzle)P.chi[0].userData.muzzle.getWorldPosition(from);
    else if(P.mat)P.mat.getWorldPosition(from);
    else if(P.matPos)from.copy(P.matPos).applyMatrix4(quaiObj.matrixWorld);
    else from.set(quaiObj.position.x,8,quaiObj.position.z-3);
    const hit=new THREE.Vector3(kep(xeObj.position.x+(act==='phun'?Math.sin(t*13)*2.6:act==='quet_mat'?Math.sin(ph*Math.PI*2)*4.6:4.3),-5.1,5.1),.25,xeObj.position.z+6.2);
    const mid=from.clone().add(hit).multiplyScalar(.5),dir=hit.clone().sub(from),len=dir.length();
    for(const L of[laser,laser2]){L.position.copy(mid);L.scale.set(1,len,1);
      L.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize())}
    laserMat.opacity=.75+Math.sin(t*47)*.25;laser2.material.opacity=.85;
    laserMat.color.set(act==='phun'?0xff7722:0xff3322);
    const pa=sparks.geometry.attributes.position;
    for(let j=0;j<160;j++){const sd=sparkSeed[j],pp=(t*3.1+sd)%1;
      pa.setXYZ(j,hit.x+Math.sin(sd*80)*pp*2.6,hit.y+pp*2.2*(0.4+sd),hit.z+Math.cos(sd*70)*pp*2.6)}
    pa.needsUpdate=true;sparks.visible=true;
  }else sparks.visible=false;
  /* bụi bánh xe + chân quái, rung khi đập */
  const pa=dust.geometry.attributes.position;
  const slamDust=slam*2.2;
  const buocIdx=Math.floor(phaBuoc/Math.PI),tuoiBuoc=(phaBuoc/Math.PI)%1;
  for(let j=0;j<360;j++){const sd=dustSeed[j],behind=j<180;
    const pp=behind?(t*1.9+sd)%1:Math.min(1,tuoiBuoc+sd*.4);
    const bx=behind?xeObj.position.x+Math.sin(sd*60)*1.1
      :quaiObj.position.x+(buocIdx%2?1.7:-1.7)+Math.sin(sd*60)*1.5;
    const bz=behind?xeObj.position.z+2.6+pp*7:quaiObj.position.z+.6+pp*6.5;
    pa.setXYZ(j,bx+Math.sin(sd*90+t*3)*pp*1.6,.22+pp*(1.7+slamDust)*(0.4+sd),bz)}
  pa.needsUpdate=true;
  dust.material.color.set(curMap==='tuyet'?0xffffff:curMap==='samac'?0xe8cf96:0xd8c8a8);
  dust.material.opacity=.3+slam*.3;
  if(snow.visible){const sa=snow.geometry.attributes.position;
    for(let j=0;j<500;j++){const sd=snowSeed[j];
      sa.setXYZ(j,Math.sin(sd*120+t*.8)*26,((sd*40-t*2.6)%26+26)%26,-((sd*150+t*SPEED*.8)%140)+24)}
    sa.needsUpdate=true}
  /* ---------- LUAT VA CHAM ----------
     Vat nho (cone/rao/hydrant) bi xe/quai cham la vang xoay; xe phu bi quai cham
     truot ngang + xoay; cay/den/da bi quai quet rung + bui; nha quai khong xuyen
     (kep quaiX o tren) va quet sat la bui/manh vo roi. Moi thu ham cua t. */
  let shakeBoost=shakeVC;
  const evGan=evHienTai;
  for(const v of vatList){const o=v.obj;
    o.position.set(v._x,v._y,v._z);o.rotation.set(v._rx,v._ry,v._rz)}
  /* quet nha: quai sat mat tien nha la bui + manh vo roi o diem quet */
  const quetNha=curMap==='pho'&&Math.abs(quaiObj.position.x)>5.9;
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
  const soTrung=suKienVaCham().filter(e=>e.loai==='trung_xe'&&t>e.te).length;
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
  dust.material.opacity=Math.max(dust.material.opacity,.3+Math.abs(Math.cos(phaBuoc))*.22);

  /* song dong: nguoi chay tranh quai tren via he, chim, co, la bay, den pha */
  const phoSong=curMap==='pho'||curMap==='tuyet';
  for(const ng of nguoiList){const u=ng.userData;
    ng.visible=phoSong;if(!phoSong)continue;
    let z=((u.base+t*u.toc)%92+92)%92-64;
    const dz=z-quaiObj.position.z;
    const ne=Math.abs(dz)<7?(7-Math.abs(dz))*.34:0; /* ne ra xa khi quai sat */
    ng.position.set(u.x+u.sd*ne,Math.abs(Math.sin(t*9+u.ph))*.14,z);
    ng.rotation.set(0,Math.PI+Math.sin(t*9+u.ph)*.08,Math.sin(t*9+u.ph)*.06);
    const vung=Math.sin(t*9+u.ph);
    u.tay[0].rotation.x=vung*1.25;u.tay[1].rotation.x=-vung*1.25;
    u.chan[0].rotation.x=-vung*1.15;u.chan[1].rotation.x=vung*1.15}
  for(const chim of chimList){const u=chim.userData,a=t*.16+u.ph;
    chim.position.set(Math.cos(a)*u.r,u.h+Math.sin(t*1.3+u.ph)*1.1,-16+Math.sin(a)*u.r*.8);
    chim.rotation.y=-a;
    const dap=Math.sin(t*10+u.ph*3)*.75;
    u.canh[0].rotation.z=dap;u.canh[1].rotation.z=-dap}
  for(const f of flags){f.rotation.y=f.userData.base+Math.sin(t*6.2+f.userData.ph)*.5;
    f.rotation.z=Math.sin(t*7.6+f.userData.ph)*.14}
  laBay.visible=curMap==='pho'||curMap==='samac';
  if(laBay.visible){const lp=laBay.geometry.attributes.position;
    for(let j=0;j<200;j++){const sd=laSeed[j];
      const zz=-((sd*130+t*SPEED*.92)%120)+26;
      lp.setXYZ(j,Math.sin(sd*140+t*1.7)*9.5,((sd*14-t*1.15)%9+9)%9+.3,zz)}
    lp.needsUpdate=true;
    laBay.material.opacity=curMap==='samac'?.5:.92}
  beam.position.set(xeObj.position.x,.85,xeObj.position.z-7.6);
  beamMat.opacity=.08+Math.abs(Math.sin(t*7))*.03;
  if(quaiObj.userData.matGlow)for(const e of quaiObj.userData.matGlow)
    e.material.opacity=.38+Math.abs(Math.sin(t*4.6))*.3;
  /* máy quay theo cảnh */
  const doc=opts.khung!=='ngang';
  const shake=(slam*.16)+shakeBoost+.018+Math.abs(Math.cos(phaBuoc))*.04;
  const shx=Math.sin(t*39)*shake,shy=Math.sin(t*47)*shake*.7;
  const goc=c.goc||'sau';let pos,look;
  const midX=(xeObj.position.x+quaiObj.position.x)/2;
  const pho=curMap==='pho';
  if(goc==='truoc'){pos=doc?[-5.2,2.7,-21]:[-5.8,2.5,-16.5];look=[midX*.7,3.6,4]}
  else if(goc==='ngang'){pos=pho?(doc?[-6.6,4.4,-5.5]:[-7.2,4.2,-4.5]):(doc?[-18,4.2,4]:[-15,3.6,3]);look=pho?[midX*.7,3.2,7]:[midX*.6,3.4,2.5]}
  else if(goc==='cao'){pos=pho?(doc?[-7.5,18,24]:[-7.8,15,18]):(doc?[-12,17,22]:[-12.5,14.5,17]);look=[midX*.6,1.5,-3]}
  else if(goc==='thap'){pos=doc?[4.9,1.5,-17]:[5.4,1.15,-12];look=[midX*.7,3.8,5]}
  else{pos=doc?[7.5,9.5,30]:[10.5,9.2,26];look=[midX*.65,2.2,-6]} // sau lưng quái
  camera.fov=(doc?68:58)+slam*6+shakeBoost*10+Math.sin(ph*Math.PI)*3;camera.updateProjectionMatrix();
  // lia nhẹ trong cảnh cho sống
  pos[0]+=Math.sin(ph*Math.PI*2+i)*1.7;pos[1]+=Math.sin(ph*Math.PI)*1.0;
  if(pho)pos[0]=kep(pos[0],-8.4,8.4);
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
  try{cx.filter='contrast(1.1) saturate(1.24) brightness(1.03)'}catch(e){}
  cx.drawImage(gl,0,0,CW,CH);
  try{cx.filter='none'}catch(e){}
  const vg=cx.createRadialGradient(CW/2,CH/2,Math.min(CW,CH)*.42,CW/2,CH/2,Math.max(CW,CH)*.78);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,10,30,.2)');
  cx.fillStyle=vg;cx.fillRect(0,0,CW,CH);
  drawOverlay(t,c);
}
buildMap(opts.map); buildActors(); tinhCo();
const readyPromise=Promise.race([
  Promise.allSettled(napCanThiet()),
  new Promise(res=>setTimeout(res,opts.choModel?60000:8000))]).then(()=>true);
return {ready:readyPromise, opts, duration, canhList,
  kiemTra:t=>{worldAt(Math.max(0,t));return baoCaoVC.slice()},
  trangThai:t=>{worldAt(Math.max(0,t));return{xe:xeObj.position.toArray().map(v=>+v.toFixed(2)),
    quai:quaiObj.position.toArray().map(v=>+v.toFixed(2)),
    vat:vatList.filter(v=>Math.abs(v.wz)<18).map(v=>[v.loai,+v._x.toFixed(2),+v.wz.toFixed(2)]),
    nem:vatNem.visible?[vatNem.position.toArray().map(v=>+v.toFixed(2)),[vatNem.rotation.x,vatNem.rotation.y,vatNem.rotation.z].map(v=>+v.toFixed(2))]:null,
    den:denNem.visible?[denNem.position.toArray().map(v=>+v.toFixed(2)),[denNem.rotation.x,denNem.rotation.y,denNem.rotation.z].map(v=>+v.toFixed(2))]:null}},
  setTime:t=>renderAt(t),
  setOpts(patch){Object.assign(opts,patch||{});tinhCo();napCanThiet()},
  chup:()=>comp.toDataURL('image/jpeg',.9),
  renderer};
}

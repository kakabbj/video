import * as THREE from 'three';
import {docKichBan,boDau} from './kichban.js';
// Máy làm phim 3D nhiều thể loại by thb.id.vn — cảnh/nhân vật/đạo cụ dựng bằng code,
// thoại nhiều vai, hành động diễn thật, 12 từ khoá kỹ thuật áp mọi cảnh.
// Dùng chung xem trước WebGL + máy dựng GitHub headless. HUD/drift chỉ ở máy xe (may.js).
export function taoMayPhim(gl,comp,opts0={}){
const opts=Object.assign({khung:'doc',chatLuong:'vua',tieuDe:'Phim 3D',kichBan:'',thoiLuongCau:[],
 giongKe:'Ngọc Huyền',canhMacDinh:'làng quê, sân nhà, buổi sáng',khoa:null,assetBase:'assets/',
 theLoai:'',kyThuat:{}},opts0);
// Thể loại Phim test dùng máy Phim 3D: nhận từ job, hoặc tự nhận diện từ kịch bản
const THE_LOAI=opts.theLoai||(/robot/i.test(opts.kichBan)&&/tranh/i.test(opts.kichBan)?'nv3d_nen2d'
 :/lâu đài|lau dai/i.test(opts.kichBan)?'roblox_dark':'');
const KEYS=['noise','normal','roughness','ao','hdri','shadow','reflection','sss','particles','volumetric','blur','grading'];
for(const k of KEYS)if(opts.kyThuat[k]===undefined)opts.kyThuat[k]=true;
let W=810,H=1440,CW=1080,CH=1920;
const cx=comp.getContext('2d');
let kb=docKichBan(opts.kichBan,{tieuDe:opts.tieuDe,giongKe:opts.giongKe,canhMacDinh:opts.canhMacDinh,khoa:opts.khoa});
const rnd=(s=>()=>((s=(s*16807)%2147483647)/2147483647))(987654);
const R=(a,b)=>a+rnd()*(b-a);
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return(h>>>0)/4294967296};
function tinhCo(){const ngang=opts.khung==='ngang';CW=ngang?1920:1080;CH=ngang?1080:1920;
 const q={thap:.5,vua:.62,cao:.85}[opts.chatLuong]||.75;
 W=Math.round(CW*q/2)*2;H=Math.round(CH*q/2)*2;
 comp.width=CW;comp.height=CH;gl.width=W;gl.height=H;
 if(renderer){renderer.setSize(W,H,false);camera.aspect=CW/CH;camera.updateProjectionMatrix();
  const sh={thap:256,vua:512,cao:1024}[opts.chatLuong]||512;
  if(sun.shadow.mapSize.x!==sh){sun.shadow.mapSize.set(sh,sh);
   if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
  reflRT.setSize(Math.round(W/3),Math.round(H/3));renderer.shadowMap.needsUpdate=true}}
const renderer=new THREE.WebGLRenderer({canvas:gl,antialias:false,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.localClippingEnabled=true;
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xcfe0ea,38,120);
const camera=new THREE.PerspectiveCamera(46,9/16,.1,300);
const reflRT=new THREE.WebGLRenderTarget(270,480);
const reflUni={tRefl:{value:reflRT.texture},uTexMat:{value:new THREE.Matrix4()},uOn:{value:1}};
/* ---------- texture + vật liệu dùng chung ---------- */
function cnv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
function noiseOn(g,w,h,n,cols,s0,s1,a0,a1){for(let i=0;i<n;i++){g.globalAlpha=R(a0,a1);
 g.fillStyle=cols[(rnd()*cols.length)|0];const s=R(s0,s1);
 g.beginPath();g.ellipse(rnd()*w,rnd()*h,s,s*R(.3,1),rnd()*3,0,7);g.fill()}g.globalAlpha=1}
function tex(c,rx=1,ry=1){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(rx,ry);t.anisotropy=4;t.colorSpace=THREE.SRGBColorSpace;return t}
function groundTex(base,cols){const[c,g]=cnv(512,512);g.fillStyle=base;g.fillRect(0,0,512,512);
 noiseOn(g,512,512,14000,cols,.6,2.6,.1,.34);noiseOn(g,512,512,500,cols,3,10,.08,.22);return tex(c,20,20)}
const [hc,hg]=cnv(256,256);hg.fillStyle='#808080';hg.fillRect(0,0,256,256);
noiseOn(hg,256,256,1500,['#6a6a6a','#969696','#5a5a5a','#a8a8a8'],1.5,9,.15,.4);
function normalFromHeight(src,strength){const w=src.width,h=src.height,
 sd=src.getContext('2d').getImageData(0,0,w,h).data,[c,g]=cnv(w,h),out=g.createImageData(w,h),
 hv=(x,y)=>sd[(((y+h)%h)*w+((x+w)%w))*4]/255;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(hv(x-1,y)-hv(x+1,y))*strength,
  dy=(hv(x,y+1)-hv(x,y-1))*strength,inv=1/Math.hypot(dx,dy,1),o=(y*w+x)*4;
  out.data[o]=(dx*inv*.5+.5)*255;out.data[o+1]=(dy*inv*.5+.5)*255;
  out.data[o+2]=(inv*.5+.5)*255;out.data[o+3]=255}
 g.putImageData(out,0,0);return c}
const norTex=tex(normalFromHeight(hc,.9),10,10);norTex.colorSpace=THREE.NoColorSpace;
const [rc,rg]=cnv(256,256);rg.fillStyle='#8a8a8a';rg.fillRect(0,0,256,256);
noiseOn(rg,256,256,160,['#4a4a4a','#5c5c5c','#3c3c3c'],12,52,.25,.5);
noiseOn(rg,256,256,200,['#b0b0b0','#c2c2c2'],5,24,.2,.45);
const rghTex=tex(rc,4,4);rghTex.colorSpace=THREE.NoColorSpace;
const MAT_DIA={
 dat:{map:groundTex('#7d5f3d',['#77593a','#9c7f57','#6b4f33','#a98a5f']),mau:0x8a6f4d},
 co:{map:groundTex('#5d7d3a',['#4c6a2e','#6f9147','#425e28','#7fa653']),mau:0x5d7d3a},
 san:{map:groundTex('#96795a',['#8d775c','#b39c7a','#7c6850']),mau:0xa08b6d},
 duong:{map:groundTex('#3c3e44',['#2e3036','#4a4d55','#33353c','#5a5e66']),mau:0x3c3e44},
 cat:{map:groundTex('#d9bd8a',['#c9ab74','#e8cf9e','#bfa06e']),mau:0xd9bd8a},
 go:{map:groundTex('#8a6844',['#75552f','#9c7a50','#66482a']),mau:0x8a6844},
 gach:{map:groundTex('#9c8d7c',['#87765f','#b0a08c','#77654e']),mau:0x9c8d7c},
};
function signTex(txt,bg='#7c2d12',fg='#fff3d6'){const[c,g]=cnv(512,128);
 g.fillStyle=bg;g.fillRect(0,0,512,128);g.strokeStyle=fg;g.lineWidth=7;g.strokeRect(9,9,494,110);
 g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
 let fs=62;g.font=`900 ${fs}px "Noto Sans","DejaVu Sans",sans-serif`;
 while(g.measureText(txt).width>470&&fs>24){fs-=4;g.font=`900 ${fs}px "Noto Sans","DejaVu Sans",sans-serif`}
 g.fillText(txt,256,68);return tex(c)}
function blobTex(){const[c,g]=cnv(128,128),gr=g.createRadialGradient(64,64,4,64,64,62);
 gr.addColorStop(0,'rgba(0,0,0,.8)');gr.addColorStop(.6,'rgba(0,0,0,.42)');gr.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=gr;g.fillRect(0,0,128,128);return tex(c)}
const blob=blobTex();
const M=(color,rough=.9,extra={})=>new THREE.MeshStandardMaterial({color,roughness:rough,...extra});
const L=(color,extra={})=>new THREE.MeshLambertMaterial({color,...extra});
function box(w,h,d,mat,x=0,y=0,z=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
 m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
function cyl(rt,rb,h,mat,x=0,y=0,z=0,seg=10){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);
 m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
function sph(r,mat,x=0,y=0,z=0){const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,11),mat);
 m.position.set(x,y,z);m.castShadow=true;return m}
function cone(r,h,mat,x=0,y=0,z=0,seg=12){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg),mat);
 m.position.set(x,y,z);m.castShadow=true;return m}
function contactShadow(w,l,op=.55){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l),
 new THREE.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false,opacity:op}));
 m.rotation.x=-Math.PI/2;m.position.y=.02;m.renderOrder=2;m.userData.ao=true;return m}
/* ---------- bầu trời HDRI procedural + đèn ---------- */
const skyUni={top:{value:new THREE.Color(0x3d6fb4)},mid:{value:new THREE.Color(0x9fc3e8)},
 bot:{value:new THREE.Color(0xf2c98a)},sunDir:{value:new THREE.Vector3(-.45,.35,-1).normalize()}};
const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyUni,
 vertexShader:'varying vec3 vW;void main(){vW=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 vW;uniform vec3 top,mid,bot,sunDir;void main(){float h=clamp(vW.y,-.1,1.);
  vec3 c=mix(bot,mid,smoothstep(0.,.14,h));c=mix(c,top,smoothstep(.12,.5,h));
  float s=max(dot(vW,sunDir),0.);c+=vec3(1.,.7,.4)*pow(s,180.)*1.4+vec3(1.,.82,.55)*pow(s,8.)*.28;
  gl_FragColor=vec4(c,1.);}`});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(160,28,16),skyMat));
{const es=new THREE.Scene();
 es.add(new THREE.Mesh(new THREE.SphereGeometry(50,20,12),
  new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:skyUni,
   vertexShader:skyMat.vertexShader,fragmentShader:skyMat.fragmentShader})));
 const gd=new THREE.Mesh(new THREE.CircleGeometry(48,20),new THREE.MeshBasicMaterial({color:0x6a5a44}));
 gd.rotation.x=Math.PI/2;gd.position.y=-4;es.add(gd);
 scene.userData.env=new THREE.PMREMGenerator(renderer).fromScene(es,.04).texture}
const sun=new THREE.DirectionalLight(0xfff2dd,2.2);sun.position.set(-14,20,-18);
sun.castShadow=true;sun.shadow.mapSize.set(512,512);sun.shadow.radius=3;sun.shadow.blurSamples=2;
sun.shadow.bias=-.0004;Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:2,far:90});
scene.add(sun,sun.target);
const hemi=new THREE.HemisphereLight(0xbdd3e8,0x5a4a38,.75);scene.add(hemi);
const denPhu=new THREE.PointLight(0xffc98a,0,26,1.8);denPhu.position.set(0,4,2);scene.add(denPhu);
const leafMats=[0x356b27,0x2c5c22,0x47802f].map(c=>
 new THREE.MeshLambertMaterial({color:c,emissive:0x1d3d10,emissiveIntensity:.14}));
const trunkMat=L(0x5b4632),roofMat=L(0x8a4a38),thatchMat=L(0xa8843c);
function tree(x,z,s=1,qua=false){const g=new THREE.Group();
 const tr=cyl(.1*s,.18*s,2.6*s,trunkMat,0,1.3*s,0,7);g.add(tr);
 for(let i=0;i<6;i++){const a=rnd()*6.28,rr=R(0,1.1)*s;
  const c=new THREE.Mesh(new THREE.IcosahedronGeometry(R(.5,.85)*s,0),leafMats[i%3]);
  c.position.set(Math.cos(a)*rr,(3.1+R(-.5,1)-rr*.3)*s,Math.sin(a)*rr);
  c.scale.y=R(.7,.95);c.castShadow=true;g.add(c);
  if(qua)for(let j=0;j<3;j++)g.add(sph(.07*s,M(0xe0a83c,.6),
   c.position.x+R(-.5,.5)*s,c.position.y-R(.2,.6)*s,c.position.z+R(-.5,.5)*s))}
 const ao=contactShadow(3.2*s,3.2*s,.5);g.add(ao);
 g.position.set(x,0,z);return g}
function nha(w,h,d,mauTuong,loaiMai='ngoi'){const g=new THREE.Group();
 g.add(box(w,h,d,L(mauTuong),0,h/2,0));
 if(loaiMai==='tranh'){const mai=cone(Math.max(w,d)*.78,h*.55,thatchMat,0,h+h*.26,0,4);
  mai.rotation.y=Math.PI/4;mai.scale.set(w/Math.max(w,d),1,d/Math.max(w,d));g.add(mai)}
 else{const mai=box(w+.7,.16,d+.7,roofMat,0,h+.35,0);mai.rotation.z=.0;g.add(mai);
  const dinh=box(w*.4,.7,d*.7,roofMat,0,h+.55,0);g.add(dinh)}
 const cua=box(w*.2,h*.52,.08,L(0x4a3220),0,h*.26,d/2+.03);g.add(cua);
 for(const sx of[-1,1]){const so=box(w*.2,h*.3,.06,
   new THREE.MeshLambertMaterial({color:0x33424f,emissive:0xffd98a,emissiveIntensity:.12}),
   sx*w*.3,h*.58,d/2+.03);g.add(so);so.userData.cuaSo=true}
 const ao=contactShadow(w*1.25,d*1.25,.5);g.add(ao);return g}
function bangHieu(txt,w=3.4,bg,fg){const t=signTex(txt.toUpperCase(),bg,fg);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),
  new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.55}));
 m.userData.bang=true;return m}
function coVN(x,y,z,s=1){const g=new THREE.Group();
 g.add(cyl(.03,.03,2.6*s,L(0x6b5a44),0,1.3*s,0,6));
 const[c,gg]=cnv(256,170);gg.fillStyle='#da251d';gg.fillRect(0,0,256,170);gg.fillStyle='#ffde00';
 gg.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*4*Math.PI/5,
  px=128+Math.cos(a)*46,py=85+Math.sin(a)*46;i?gg.lineTo(px,py):gg.moveTo(px,py)}
 gg.closePath();gg.fill();
 const f=new THREE.Mesh(new THREE.PlaneGeometry(1.5*s,1*s,10,4),
  new THREE.MeshStandardMaterial({map:tex(c),side:THREE.DoubleSide,roughness:.9}));
 f.position.set(.78*s,2.1*s,0);f.castShadow=true;f.userData.co=true;
 f.userData.base=f.geometry.attributes.position.array.slice();g.add(f);
 g.position.set(x,y,z);return g}
function denLong(x,y,z,mau=0xd83a2a){const g=new THREE.Group();
 const l=sph(.22,new THREE.MeshStandardMaterial({color:mau,emissive:mau,emissiveIntensity:.9,roughness:.7}),0,0,0);
 l.scale.y=.85;g.add(l);g.add(cyl(.015,.015,.5,L(0x3a2c1c),0,.42,0,5));
 g.position.set(x,y,z);return g}
/* ---------- đạo cụ 3D bằng code ---------- */
const DO_CU={
 'ban':()=>{const g=new THREE.Group(),m=L(0x7a5a38);
  g.add(box(1.5,.07,.85,m,0,.72,0));
  for(const x of[-.65,.65])for(const z of[-.33,.33])g.add(box(.07,.72,.07,m,x,.36,z));return g},
 'ghe':()=>{const g=new THREE.Group(),m=L(0x8a6844);
  g.add(box(.45,.06,.42,m,0,.45,0));g.add(box(.45,.5,.05,m,0,.75,-.19));
  for(const x of[-.18,.18])for(const z of[-.16,.16])g.add(box(.05,.45,.05,m,x,.22,z));return g},
 'ghe dai':()=>{const g=new THREE.Group(),m=L(0x8a6844);
  g.add(box(1.7,.07,.4,m,0,.45,0));
  for(const x of[-.75,.75])g.add(box(.07,.45,.36,m,x,.22,0));return g},
 'bat':()=>{const g=new THREE.Group();
  g.add(cyl(.13,.07,.09,M(0xf2ede2,.35),0,.05,0,14));
  g.add(cyl(.115,.115,.02,M(0xf7e8c8,.8),0,.09,0,14));return g},
 'dua':()=>{const g=new THREE.Group();
  for(const s of[-1,1]){const d=cyl(.008,.013,.34,L(0x6b4a2c),s*.025,.17,0,5);
   d.rotation.z=s*.16;g.add(d)}return g},
 'gao':()=>{const g=new THREE.Group();
  g.add(cyl(.11,.09,.13,M(0x9a7a4a,.7),0,.07,0,12));
  const can=cyl(.018,.018,.42,L(0x6b4a2c),.16,.2,0,6);can.rotation.z=-.9;g.add(can);return g},
 'chau':()=>{const g=new THREE.Group();
  g.add(cyl(.42,.3,.26,M(0x7a8a94,.45,{metalness:.55}),0,.13,0,18));
  g.add(cyl(.39,.39,.03,M(0x7ab8d8,.1,{metalness:.1}),0,.24,0,18));return g},
 'noi':()=>{const g=new THREE.Group();
  g.add(cyl(.3,.26,.34,M(0x3c3f44,.4,{metalness:.7}),0,.17,0,16));
  g.add(cyl(.31,.31,.05,M(0x565b62,.35,{metalness:.7}),0,.37,0,16));return g},
 'am':()=>{const g=new THREE.Group();
  g.add(sph(.17,M(0x8a6a4a,.5),0,.16,0));
  const voi=cyl(.02,.045,.3,M(0x8a6a4a,.5),.2,.22,0,7);voi.rotation.z=-.8;g.add(voi);return g},
 'xe may':()=>{const g=new THREE.Group(),mat=M(0x28418c,.4,{metalness:.2});
  const bd=box(1.5,.42,.42,mat,0,.55,0);g.add(bd);g.add(box(.5,.5,.4,mat,.55,.82,0));
  for(const x of[-.62,.62]){const w=new THREE.Mesh(new THREE.TorusGeometry(.29,.08,8,18),M(0x181818,.9));
   w.position.set(x,.3,0);w.castShadow=true;g.add(w)}
  g.add(box(.5,.09,.36,L(0x24262a),-.25,.82,0));
  const ao=contactShadow(2,.95,.6);g.add(ao);return g},
 'xe dap':()=>{const g=new THREE.Group(),mat=M(0x37598a,.35,{metalness:.6});
  for(const x of[-.55,.55]){const w=new THREE.Mesh(new THREE.TorusGeometry(.34,.03,7,22),M(0x222222,.8));
   w.position.set(x,.34,0);g.add(w)}
  const khung=cyl(.025,.025,1.05,mat,0,.62,0,6);khung.rotation.z=Math.PI/2-.18;g.add(khung);
  g.add(box(.3,.06,.24,L(0x4a3220),-.3,.82,0));
  const ghi=cyl(.02,.02,.5,mat,.55,.95,0,6);ghi.rotation.x=Math.PI/2;g.add(ghi);return g},
 'cap sach':()=>{const g=new THREE.Group();
  g.add(box(.36,.46,.16,M(0xb3402e,.8),0,.24,0));
  g.add(box(.3,.2,.05,M(0xe0a83c,.8),0,.3,.1));return g},
 'dien thoai':()=>{const g=new THREE.Group();
  g.add(box(.09,.18,.02,M(0x1c1f26,.3),0,.09,0));
  g.add(box(.075,.16,.005,new THREE.MeshLambertMaterial({color:0x9fd8f2,emissive:0x5aa8c8,emissiveIntensity:.8}),0,.09,.013));return g},
 'non la':()=>{const g=new THREE.Group();
  g.add(cone(.34,.16,M(0xd8bd7e,1),0,.08,0,16));return g},
 'cuoc':()=>{const g=new THREE.Group();
  const can=cyl(.025,.025,1.15,L(0x7a5a38),0,.57,0,7);g.add(can);
  const luoi=box(.3,.2,.03,M(0x6a7076,.4,{metalness:.7}),.12,1.08,0);luoi.rotation.z=.5;g.add(luoi);return g},
 'xeng':()=>{const g=new THREE.Group();
  g.add(cyl(.025,.025,1.05,L(0x7a5a38),0,.52,0,7));
  g.add(box(.2,.3,.03,M(0x7d838a,.4,{metalness:.7}),0,1.12,0));return g},
 'gay':()=>{const g=new THREE.Group();
  const c=cyl(.025,.03,1.25,L(0x6b4a2c),0,.62,0,7);c.rotation.z=.1;g.add(c);return g},
 'co lau':()=>{const g=new THREE.Group();
  g.add(cyl(.02,.025,1.9,L(0x7a5a38),0,.95,0,7));
  const co=box(.62,.44,.03,L(0xd8cba8),.33,1.62,0);g.add(co);
  for(let i=0;i<7;i++)g.add(cone(.035,.3,M(0xe8dcc0,1),.1+i*.09,1.95,0,6));return g},
 'thuyen':()=>{const g=new THREE.Group(),m=L(0x6b4a2c);
  const than=box(3.6,.55,1.15,m,0,.35,0);g.add(than);
  for(const s of[-1,1]){const mui=cone(.55,1.1,m,s*2.2,.42,0,4);
   mui.rotation.z=s*Math.PI/2;mui.scale.z=.55;g.add(mui)}
  g.add(box(1.3,.06,.95,L(0x8a6844),0,.66,0));
  const mai=cone(1,.7,thatchMat,-.7,1.05,0,4);mai.rotation.y=Math.PI/4;g.add(mai);return g},
 'gio':()=>{const g=new THREE.Group();
  g.add(cyl(.26,.19,.34,M(0xb08a4e,1),0,.17,0,12));
  const quai=new THREE.Mesh(new THREE.TorusGeometry(.24,.025,7,16,Math.PI),M(0x8a6844,1));
  quai.position.y=.34;g.add(quai);
  for(let i=0;i<5;i++)g.add(sph(.08,M([0xe07a3c,0x7fa653,0xd84a3a][i%3],.7),R(-.13,.13),.38,R(-.13,.13)));return g},
 'sach':()=>{const g=new THREE.Group();
  g.add(box(.24,.04,.32,M(0xf2ede2,.85),0,.02,0));
  g.add(box(.25,.015,.33,M(0x37598a,.8),0,.045,0));return g},
 'trong':()=>{const g=new THREE.Group();
  g.add(cyl(.42,.42,.5,M(0xa31f16,.7),0,.55,0,18));
  g.add(cyl(.43,.43,.05,M(0xe8dcc0,.9),0,.82,0,18));
  for(const s of[-1,1])g.add(box(.08,.3,.08,L(0x5a4632),s*.3,.15,0));return g},
 'den long':()=>denLong(0,.25,0),
 'quang ganh':()=>{const g=new THREE.Group();
  const don=cyl(.025,.025,1.7,L(0x8a6844),0,.95,0,7);don.rotation.z=Math.PI/2;g.add(don);
  for(const s of[-1,1]){g.add(cyl(.3,.22,.36,M(0xb08a4e,1),s*.8,.3,0,12));
   g.add(cyl(.012,.012,.5,L(0x5a4632),s*.8,.68,0,5))}return g},
 'luoi':()=>{const g=new THREE.Group();
  const m=new THREE.Mesh(new THREE.ConeGeometry(.55,.8,12,3,true),
   new THREE.MeshBasicMaterial({color:0xd8cfb8,wireframe:true,transparent:true,opacity:.75}));
  m.position.y=.4;g.add(m);return g},
 'banh chung':()=>{const g=new THREE.Group();
  g.add(box(.3,.12,.3,M(0x3f6a2e,.85),0,.06,0));return g},
 'hoa':()=>{const g=new THREE.Group();
  g.add(cyl(.02,.02,.5,L(0x3f6a2e),0,.25,0,6));
  for(let i=0;i<6;i++)g.add(sph(.07,M([0xe85a7a,0xf2c230,0xd84a3a][i%3],.7),
   Math.cos(i*1.05)*.1,.55,Math.sin(i*1.05)*.1));return g},
};
DO_CU['kiem']=()=>{const g=new THREE.Group();
 const thep=M(0xdfe8f2,.18,{metalness:.92,envMapIntensity:1.6,emissive:0x8ab8d8,emissiveIntensity:.34});
 const luoi=box(.085,.82,.018,thep,0,.62,0);g.add(luoi);
 const song=box(.02,.82,.03,M(0xf4f9ff,.12,{metalness:.9}),0,.62,0);g.add(song);
 const mui=cone(.045,.2,thep,0,1.13,0,4);mui.scale.z=.24;mui.rotation.y=Math.PI/4;g.add(mui);
 g.add(box(.3,.055,.07,M(0xd8a83c,.35,{metalness:.85}),0,.19,0)); // chắn tay vàng
 g.add(cyl(.032,.036,.2,L(0x4a3220),0,.06,0,9)); // cán
 g.add(sph(.05,new THREE.MeshStandardMaterial({color:0x3fd2e0,emissive:0x18a8c8,emissiveIntensity:1.4,roughness:.25}),0,-.06,0));
 const glow=glowSprite(0x9fd8ff,1.15,.34);glow.position.y=.62;g.add(glow);
 g.userData.glow=glow;return g};
DO_CU['den cam']=()=>{const g=new THREE.Group();
 const khung=M(0x2c2622,.5,{metalness:.65});
 const quai=new THREE.Mesh(new THREE.TorusGeometry(.11,.016,7,16,Math.PI),khung);
 quai.position.y=-.02;g.add(quai);
 g.add(cone(.17,.13,khung,0,-.1,0,10));
 const kinh=cyl(.115,.13,.3,new THREE.MeshStandardMaterial({color:0xffc96a,emissive:0xffa63c,
  emissiveIntensity:2.2,transparent:true,opacity:.92,roughness:.3}),0,-.32,0,12);
 g.add(kinh);
 for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;
  g.add(box(.025,.34,.025,khung,Math.cos(a)*.135,-.32,Math.sin(a)*.135))}
 g.add(cyl(.15,.16,.05,khung,0,-.5,0,12));
 const lua=cone(.05,.17,new THREE.MeshBasicMaterial({color:0xfff0b0}),0,-.33,0,8);g.add(lua);
 const sang=new THREE.PointLight(0xffb45e,9,9,1.8);sang.position.y=-.32;g.add(sang);
 const glow=glowSprite(0xffb45e,1.9,.62);glow.position.y=-.32;g.add(glow);
 g.userData={sang,glow,lua};return g};
DO_CU['ro']=DO_CU['gio'];DO_CU['xeng']=DO_CU['xeng'];DO_CU['thung']=DO_CU['chau'];
DO_CU['xe']=DO_CU['xe may'];DO_CU['cap']=DO_CU['cap sach'];DO_CU['non']=DO_CU['non la'];
function dungDoCu(ten){const t=boDau(ten);
 for(const k of Object.keys(DO_CU).sort((a,b)=>b.length-a.length))
  if(t.includes(k))return DO_CU[k]();
 // đạo cụ chưa có trong kho: tự dựng khối mang tên gọi, không thay bằng đồ khác
 const g=new THREE.Group();
 g.add(box(.5,.5,.5,M(0xc9a86a,.85),0,.25,0));
 const b=bangHieu(ten,.72,'#5a4632','#fff3d6');b.position.set(0,.25,.26);g.add(b);
 return g}
const DO_CAM_DUOC=['kiem','den cam','bat','dua','gao','dien thoai','sach','gio','ro','cap sach','non la','cuoc','xeng','gay','co lau','hoa','banh chung','am'];
/* ---------- kho cảnh 3D bằng code ---------- */
function matDia(loai){const d=MAT_DIA[loai]||MAT_DIA.dat;
 return new THREE.MeshStandardMaterial({map:d.map,normalMap:norTex,normalScale:new THREE.Vector2(.3,.3),
  roughnessMap:rghTex,roughness:1,metalness:.02,envMapIntensity:.55})}
let diaMat=null,nuocMat=null,nuocMesh=[];
function nen(loai,w=46,d=46){diaMat=matDia(loai);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),diaMat);
 m.rotation.x=-Math.PI/2;m.receiveShadow=true;return m}
function nuoc(w,d,x,z,y=.03){nuocMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:reflUni,
  vertexShader:`uniform mat4 uTexMat;varying vec4 vP;varying vec2 vUv;
   void main(){vUv=uv;vec4 wp=modelMatrix*vec4(position,1.);vP=uTexMat*wp;
   gl_Position=projectionMatrix*viewMatrix*wp;}`,
  fragmentShader:`uniform sampler2D tRefl;uniform float uOn;varying vec4 vP;varying vec2 vUv;
   void main(){vec2 uv=vP.xy/vP.w;uv+=vec2(sin(vUv.y*60.)*.004,cos(vUv.x*52.)*.003);
    vec3 refl=texture2D(tRefl,clamp(uv,.001,.999)).rgb;
    gl_FragColor=vec4(mix(vec3(.13,.3,.42),refl*.94,uOn),.9);}`});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),nuocMat);
 m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.renderOrder=2;nuocMesh.push(m);return m}
function hangRao(x,z,len,ngang=true){const g=new THREE.Group(),m=L(0x8a6844);
 for(let i=0;i<=len;i+=1.1)g.add(box(.09,1,.09,m,ngang?-len/2+i:0,.5,ngang?0:-len/2+i));
 for(const y of[.35,.75])g.add(box(ngang?len:.06,.07,ngang?.06:len,m,0,y,0));
 g.position.set(x,0,z);return g}
function gianHang(x,z,ten,mauMai){const g=new THREE.Group();
 g.add(box(2.6,.85,1.1,L(0x8a6844),0,.43,0));
 for(const sx of[-1.2,1.2])for(const sz of[-.5,.5])g.add(cyl(.04,.04,2.3,L(0x6b4a2c),sx,1.15,sz,6));
 const mai=box(3,.08,1.7,L(mauMai),0,2.35,0);mai.rotation.x=.14;g.add(mai);
 const b=bangHieu(ten,2.2);b.position.set(0,1.95,.62);g.add(b);
 for(let i=0;i<9;i++)g.add(sph(.13,M([0xe07a3c,0x7fa653,0xd84a3a,0xf2c230][i%4],.7),
  -1+i*.25,.98,R(-.3,.3)));
 g.position.set(x,0,z);return g}
const CANH_DUNG={
 lang_que(g,diem){g.add(nen('san'));
  const n1=nha(6.4,3.6,4.6,0xe8d8b8,'tranh');n1.position.set(-3.2,0,-5.6);g.add(n1);
  const n2=nha(4.6,3,4,0xd9c9a8,'ngoi');n2.position.set(4.6,0,-7);n2.rotation.y=-.18;g.add(n2);
  g.add(tree(-6.2,-2.2,1.35,true),tree(6.4,-3.2,1.2),tree(-7.3,3.2,1.05),tree(7.4,2.8,1,true));
  g.add(hangRao(-5.5,4.6,7),hangRao(5.5,4.6,7));
  const ao=nuoc(5.5,3.6,5.8,1.8);g.add(ao);
  const chau=DO_CU['chau']();chau.position.set(1.6,0,1.2);g.add(chau);
  const ghe=DO_CU['ghe dai']();ghe.position.set(-1.8,0,-.6);g.add(ghe);
  const ban=DO_CU['ban']();ban.position.set(-1.8,0,-1.7);g.add(ban);
  const xe=DO_CU['xe dap']();xe.position.set(-5.6,0,-4.4);xe.rotation.y=.5;g.add(xe);
  for(let i=0;i<26;i++)g.add(cone(.09,.32,leafMats[i%3],R(-9,9),.16,R(-9,7),5));
  Object.assign(diem,{san:[0,0,1.2],chau:[1.6,0,1.9],ban:[-1.8,0,-.8],ghe:[-1.8,0,-.1],
   ao:[4.6,0,1.8],cua:[-3.4,0,-3.6],nha:[-3.4,0,-3.6],cay:[-5.6,0,-2],xe:[-4.8,0,-4]});
 },
 pho(g,diem,dem){g.add(nen('duong'));
  const via=new THREE.Mesh(new THREE.BoxGeometry(46,.18,7),matDia('gach'));
  via.position.set(0,.09,-6.5);via.receiveShadow=true;g.add(via);
  const ten=['PHỞ BÒ','CÀ PHÊ','BÚN CHẢ','TẠP HOÁ','BÁNH MÌ'];
  for(let i=0;i<5;i++){const n=nha(5.4,R(6,9),4.6,[0xe8d8b8,0xd9b48f,0xcfe0d8,0xe6c9c0,0xf0e3c0][i],'ngoi');
   n.position.set(-11+i*5.6,0,-10.5);g.add(n);
   const b=bangHieu(ten[i],3.6,['#a31f16','#3b2416','#7c2d12','#14532d','#b45309'][i]);
   b.position.set(-11+i*5.6,3.4,-8.1);g.add(b);
   if(dem)g.add(denLong(-11+i*5.6+2,3.1,-7.6,[0xd83a2a,0xe0a83c,0xd85a8a][i%3]))}
  g.add(tree(-6.8,-4.6,1),tree(6.8,-4.6,1),tree(-2.5,-4.8,.85),tree(2.8,-4.8,.85));
  const xe=DO_CU['xe may']();xe.position.set(3.6,0,-2.6);xe.rotation.y=Math.PI/2;g.add(xe);
  const ban=DO_CU['ban']();ban.position.set(-3.4,.18,-5.4);g.add(ban);
  for(const dx of[-.55,.55]){const gh=DO_CU['ghe']();gh.position.set(-3.4+dx,.18,-4.6);gh.rotation.y=Math.PI;g.add(gh)}
  if(dem)g.add(nuoc(30,7,0,2.5,.025));
  Object.assign(diem,{via:[0,0,-3.4],ban:[-3.4,0,-4.2],xe:[3.2,0,-2.6],cua:[-5.4,0,-7.4],duong:[0,0,2]});
 },
 trong_nha(g,diem,loai){g.add(nen('go',30,30));
  const tuong=L(0xe6dcc4),tuong2=L(0xdccdb2);
  g.add(box(17,5.4,.3,tuong,0,2.7,-6));g.add(box(.3,5.4,13,tuong2,-8.5,2.7,0));
  g.add(box(.3,5.4,13,tuong2,8.5,2.7,0));
  const tranh=bangHieu(loai==='bep'?'BẾP NHÀ':'GIA ĐÌNH',2.6,'#5a4632','#f6ecd8');
  tranh.position.set(-3.4,3.4,-5.8);g.add(tranh);
  const cuaSo=box(2.6,2.2,.08,new THREE.MeshLambertMaterial({color:0x9fc3e8,emissive:0xbfd9ee,emissiveIntensity:.5}),4.2,3,-5.82);
  g.add(cuaSo);
  if(loai==='bep'){
   g.add(box(6,.95,1.1,L(0xb8a888),-3,.48,-5.2));
   const noi=DO_CU['noi']();noi.position.set(-4.2,.95,-5.2);g.add(noi);
   const am=DO_CU['am']();am.position.set(-2.4,.95,-5.2);g.add(am);
   const ban=DO_CU['ban']();ban.position.set(1.4,0,-1.4);g.add(ban);
   for(const dx of[-.55,.55]){const gh=DO_CU['ghe']();gh.position.set(1.4+dx,0,-.5);gh.rotation.y=Math.PI;g.add(gh)}
   Object.assign(diem,{bep:[-3,0,-3.8],ban:[1.4,0,-.4],noi:[-4.2,0,-4.2],cua:[5.5,0,-4]});
  }else if(loai==='phong_ngu'){
   g.add(box(3.4,.55,1.7,L(0x7a5a8c),-3.6,.35,-4.4));
   g.add(box(3.4,.18,1.7,L(0xe8e0f0),-3.6,.68,-4.4));
   g.add(box(.7,.16,1.1,L(0xffffff),-4.9,.82,-4.4));
   const ban=DO_CU['ban']();ban.position.set(2.6,0,-3.4);g.add(ban);
   const gh=DO_CU['ghe']();gh.position.set(2.6,0,-2.5);gh.rotation.y=Math.PI;g.add(gh);
   const sach=DO_CU['sach']();sach.position.set(2.4,.76,-3.4);g.add(sach);
   Object.assign(diem,{giuong:[-2.2,0,-3.2],ban:[2.6,0,-2.2],cua:[5.5,0,-4]});
  }else{
   const ban=DO_CU['ban']();ban.position.set(0,0,-1.6);g.add(ban);
   g.add(box(3.2,.75,1.1,L(0x5e7a6e),0,.55,-3.6));
   g.add(box(3.2,.8,.28,L(0x4e6a5e),0,1.15,-4.05));
   for(const dx of[-1.5,1.5]){const gh=DO_CU['ghe']();gh.position.set(dx,0,-.7);gh.rotation.y=Math.PI;g.add(gh)}
   g.add(box(2.6,1.5,.1,M(0x14161c,.35),4.8,2.2,-5.8));
   g.add(box(2.4,1.3,.04,new THREE.MeshLambertMaterial({color:0x7ab8d8,emissive:0x4a88a8,emissiveIntensity:.7}),4.8,2.2,-5.74));
   Object.assign(diem,{ban:[0,0,-.5],ghe:[0,0,-2.6],cua:[-6,0,-4],tivi:[4.2,0,-4]});
  }
  g.add(denLong(0,4.2,-1,0xe0a83c));
 },
 cho(g,diem){g.add(nen('dat'));
  g.add(gianHang(-4.4,-4.6,'RAU TƯƠI',0x2e6e5e),gianHang(0,-5.2,'TRỨNG GÀ',0xb3402e),
   gianHang(4.4,-4.6,'HOA QUẢ',0xc9862b),gianHang(-7.6,-2.6,'BÁNH MÌ',0x37598a),
   gianHang(7.6,-2.6,'CÁ TƯƠI',0x0f4c5c));
  g.add(tree(-8.6,2.5,1.05),tree(8.6,2.5,1.05));
  const xe=DO_CU['xe dap']();xe.position.set(3.4,0,1.6);xe.rotation.y=-.4;g.add(xe);
  Object.assign(diem,{gian:[0,0,-3.2],cho:[0,0,-1],xe:[3,0,1.6],cua:[-6,0,2]});
 },
 truong(g,diem){g.add(nen('san'));
  const n=nha(13,5.2,5,0xf0e3c0,'ngoi');n.position.set(0,0,-9);g.add(n);
  const b=bangHieu('TRƯỜNG HỌC',4.6,'#14532d');b.position.set(0,4.4,-6.4);g.add(b);
  g.add(coVN(4.6,0,-4.6,1.5));
  g.add(tree(-7,-3.6,1.1,true),tree(7.4,-3.2,1),tree(-8.4,3,.9),tree(8.4,3.4,.9));
  for(const dx of[-2.6,2.6]){const gh=DO_CU['ghe dai']();gh.position.set(dx,0,-1.2);g.add(gh)}
  const ban=DO_CU['ban']();ban.position.set(0,0,-2.4);g.add(ban);
  Object.assign(diem,{san:[0,0,1],ban:[0,0,-1.4],ghe:[-2.6,0,-.4],cua:[0,0,-5.6],co:[4.2,0,-4]});
 },
 bien(g,diem){g.add(nen('cat'));
  g.add(nuoc(46,17,0,-11,.04));
  const th=DO_CU['thuyen']();th.position.set(-3.4,.12,-7.6);th.rotation.y=.35;g.add(th);
  const th2=DO_CU['thuyen']();th2.position.set(5.4,.1,-9.4);th2.rotation.y=-.3;th2.scale.setScalar(.85);g.add(th2);
  for(const x of[-7.5,7.8]){const g2=new THREE.Group();
   const tr=cyl(.09,.15,3.4,trunkMat,0,1.7,0,7);tr.rotation.z=x<0?.22:-.22;g2.add(tr);
   for(let i=0;i<7;i++){const la=box(1.9,.05,.34,leafMats[i%3],Math.cos(i*.9)*.8,3.5,Math.sin(i*.9)*.8);
    la.rotation.y=-i*.9;la.rotation.z=.5;g2.add(la)}
   g2.position.set(x,0,-2.4);g.add(g2)}
  const luoi=DO_CU['luoi']();luoi.position.set(2.2,0,-3.4);g.add(luoi);
  Object.assign(diem,{bien:[0,0,-4.6],thuyen:[-2.6,0,-5.8],bo:[0,0,0],luoi:[2.2,0,-2.6]});
 },
 nui(g,diem){g.add(nen('co'));
  for(let i=0;i<7;i++){const h=R(7,15),nui=cone(R(6,10),h,L(i%2?0x4e6e42:0x5d7d4a),-24+i*8,h/2-.4,-20-R(0,7),7);
   g.add(nui);g.add(cone(1.6,2.2,L(0xeef2f2),-24+i*8,h-.6,-20,7))}
  for(let i=0;i<16;i++){const x=R(-13,13),z=R(-11,6);if(Math.abs(x)<4&&z>-4)continue;
   g.add(tree(x,z,R(.8,1.35)))}
  g.add(nuoc(6,3.4,6.4,2.4));
  const da=sph(1.1,L(0x8d9299),-4.6,.4,-2.6);da.scale.y=.65;g.add(da);
  Object.assign(diem,{rung:[-3,0,-2],suoi:[5,0,2.2],da:[-3.8,0,-1.8],duong:[0,0,1.4]});
 },
 dong(g,diem){g.add(nen('co'));
  for(let r2=0;r2<4;r2++)for(let i=0;i<46;i++){
   const lua=cone(.09,R(.65,.95),L(r2%2?0xd8b84e:0xc9a83e),-13+i*.58+R(-.15,.15),.38,-8.5+r2*2.6+R(-.4,.4),5);
   g.add(lua)}
  const bo=new THREE.Group();
  bo.add(box(1.7,.95,.85,M(0x8a6a52,.95),0,1.05,0));
  bo.add(box(.55,.55,.55,M(0x9c7a5e,.95),1.05,1.25,0));
  for(const sx of[-1,1]){const sung=cone(.07,.55,M(0xe8dcc0,.8),1.05,1.72,sx*.3,6);
   sung.rotation.x=sx*1.1;bo.add(sung)}
  for(const x of[-.6,.6])for(const z of[-.28,.28])bo.add(cyl(.09,.08,.75,M(0x7a5c44,.95),x,.38,z,7));
  bo.position.set(5.6,0,-3.2);bo.rotation.y=-.6;g.add(bo);
  g.add(tree(-7.6,-4.4,1.2,true),tree(8.8,-5,1));
  const quang=DO_CU['quang ganh']();quang.position.set(-2.8,0,-1);g.add(quang);
  Object.assign(diem,{dong:[0,0,-2],bo:[4.6,0,-2.4],cay:[-6.6,0,-3.4],ganh:[-2.8,0,-.2]});
 },
 lich_su(g,diem){g.add(nen('gach'));
  const tuong=L(0xb09a7c);
  g.add(box(19,6.5,2.2,tuong,0,3.25,-9));
  for(let i=0;i<11;i++)g.add(box(1.1,1,2.4,tuong,-8.5+i*1.7,7,-9));
  g.add(box(3.6,4.4,.4,L(0x3a2a1c),0,2.2,-7.8));
  const mai=cone(4.6,1.9,roofMat,0,8.6,-9,4);mai.rotation.y=Math.PI/4;mai.scale.set(1.5,1,.62);g.add(mai);
  const b=bangHieu('CỔNG THÀNH',4,'#5a2a1c');b.position.set(0,5.6,-7.72);g.add(b);
  g.add(coVN(-4.8,0,-5.6,1.7),coVN(4.8,0,-5.6,1.7));
  const trong=DO_CU['trong']();trong.position.set(-3.2,0,-3.4);g.add(trong);
  g.add(tree(-8,-3,1.05),tree(8,-3,1.05));
  for(const dx of[-6.4,6.4])g.add(denLong(dx,2.9,-5.2));
  Object.assign(diem,{san:[0,0,0],cong:[0,0,-5.8],trong:[-2.6,0,-3],co:[-4.2,0,-5]});
 },
 van_phong(g,diem){g.add(nen('gach',30,30));
  g.add(box(17,5.4,.3,L(0xdfe6ea),0,2.7,-6));
  g.add(box(.3,5.4,13,L(0xcdd8de),-8.5,2.7,0));g.add(box(.3,5.4,13,L(0xcdd8de),8.5,2.7,0));
  for(let i=0;i<4;i++)g.add(box(3,2.6,.08,new THREE.MeshLambertMaterial(
   {color:0x9fc3e8,emissive:0xbfd9ee,emissiveIntensity:.45}),-6+i*4,3.1,-5.82));
  for(const dx of[-3.4,2.6]){const ban=DO_CU['ban']();ban.position.set(dx,0,-2.6);g.add(ban);
   const gh=DO_CU['ghe']();gh.position.set(dx,0,-1.6);gh.rotation.y=Math.PI;g.add(gh);
   g.add(box(.72,.48,.05,M(0x1c1f26,.35),dx,.98,-2.85))}
  const b=bangHieu('VĂN PHÒNG',3,'#1e3a5f');b.position.set(0,4.9,-5.8);g.add(b);
  Object.assign(diem,{ban:[-3.4,0,-1.4],ban2:[2.6,0,-1.4],cua:[-6.5,0,-4]});
 },
};
/* ---------- bối cảnh chi tiết nhiều lớp: tranh tường / lâu đài sương ---------- */
function gachTex(base='#6a6f7a',line='#43464f'){const[c,g]=cnv(512,512);g.fillStyle=base;g.fillRect(0,0,512,512);
 noiseOn(g,512,512,5000,[base,'rgba(0,0,0,.18)','rgba(255,255,255,.10)'],1,5,.1,.3);
 g.strokeStyle=line;g.lineWidth=5;
 for(let r=0;r<8;r++){g.beginPath();g.moveTo(0,r*64);g.lineTo(512,r*64);g.stroke();
  for(let i=0;i<4;i++){const x=((i+(r%2?.5:0))*128)%512;
   g.beginPath();g.moveTo(x,r*64);g.lineTo(x,r*64+64);g.stroke()}}
 return tex(c,3,2)}
const daMat=(rx=3,ry=2)=>new THREE.MeshStandardMaterial({map:(()=>{const t=gachTex();t.repeat.set(rx,ry);return t})(),roughness:.95,
 normalMap:norTex,normalScale:new THREE.Vector2(.35,.35)});
const daToiMat=(rx=3,ry=2)=>new THREE.MeshStandardMaterial({map:(()=>{const t=gachTex('#3e424c','#262a32');t.repeat.set(rx,ry);return t})(),roughness:.97});
function glowSprite(mau,co,op=.55){const[c,g]=cnv(128,128),
 gr=g.createRadialGradient(64,64,2,64,64,62);
 gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.35,'rgba(255,255,255,.35)');
 gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.fillRect(0,0,128,128);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(c),color:mau,transparent:true,
  opacity:op,depthWrite:false,blending:THREE.AdditiveBlending}));
 sp.scale.set(co,co,1);return sp}
function suongSprites(n,yMax=1.1){const[c,g]=cnv(256,128),
 gr=g.createRadialGradient(128,64,6,128,64,124);
 gr.addColorStop(0,'rgba(200,214,235,.5)');gr.addColorStop(.6,'rgba(180,196,222,.22)');
 gr.addColorStop(1,'rgba(180,196,222,0)');
 g.fillStyle=gr;g.save();g.scale(1,.5);g.fillRect(0,0,256,256);g.restore();
 const t=tex(c),nhom=new THREE.Group(),ds=[];
 for(let i=0;i<n;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,
   opacity:R(.35,.7),depthWrite:false}));
  sp.position.set(R(-11,11),R(.25,yMax),R(-8,4));sp.scale.set(R(6,11),R(1.6,2.8),1);
  sp.userData={x0:sp.position.x,ph:rnd()*6.28,toc:R(.12,.3)};nhom.add(sp);ds.push(sp)}
 nhom.userData.capNhat=t=>{for(const sp of ds)
  sp.position.x=sp.userData.x0+Math.sin(t*sp.userData.toc+sp.userData.ph)*2.6};
 return nhom}
function duoc(x,y,z){const g=new THREE.Group();
 g.add(cyl(.035,.05,.55,L(0x3a2c1c),0,-.2,0,7));
 g.add(cyl(.11,.06,.16,M(0x2c2622,.6,{metalness:.5}),0,.12,0,9));
 const lua=cone(.13,.5,new THREE.MeshBasicMaterial({color:0xffa63c,transparent:true,opacity:.92}),0,.45,0,9);
 const lua2=cone(.07,.34,new THREE.MeshBasicMaterial({color:0xffe9a0,transparent:true,opacity:.95}),0,.44,0,8);
 const sang=new THREE.PointLight(0xff9a4a,14,11,1.9);sang.position.y=.5;
 const glow=glowSprite(0xffa63c,1.7,.5);glow.position.y=.45;
 g.add(lua,lua2,sang,glow);g.position.set(x,y,z);
 g.userData.capNhat=(t,ph)=>{const f=1+Math.sin(t*11+ph)*.13+Math.sin(t*23+ph*2)*.07;
  lua.scale.set(f,1.12-f*.12,f);lua2.scale.set(2-f,1,2-f);
  sang.intensity=13+Math.sin(t*13+ph)*3.2;glow.material.opacity=.42+Math.sin(t*9+ph)*.1};
 return g}
function chimBay(n=3){const g=new THREE.Group(),ds=[];
 const mat=new THREE.MeshBasicMaterial({color:0x2c3a4a,side:THREE.DoubleSide});
 for(let i=0;i<n;i++){const chim=new THREE.Group();
  for(const s of[-1,1]){const geo=new THREE.PlaneGeometry(.55,.16);geo.translate(s*.27,0,0);
   const canh=new THREE.Mesh(geo,mat);canh.userData.s=s;chim.add(canh)}
  chim.userData={ph:rnd()*6.28,r:R(9,14),h:R(6.5,9),toc:R(.05,.09)};
  g.add(chim);ds.push(chim)}
 g.userData.capNhat=t=>{for(const chim of ds){const u=chim.userData,a=t*u.toc+u.ph;
   chim.position.set(Math.cos(a)*u.r,u.h+Math.sin(t*.9+u.ph)*.5,Math.sin(a)*u.r-4);
   chim.rotation.y=-a;
   chim.children.forEach(c=>c.rotation.z=c.userData.s*Math.sin(t*9+u.ph)*.65)}};
 return g}
function tranhTuongTex(){const[c,g]=cnv(1024,640);
 const sky=g.createLinearGradient(0,0,0,640);
 sky.addColorStop(0,'#7ec8f2');sky.addColorStop(.62,'#cdeffd');sky.addColorStop(1,'#fdf3c8');
 g.fillStyle=sky;g.fillRect(0,0,1024,640);
 g.fillStyle='#ffd94a';g.beginPath();g.arc(858,118,62,0,7);g.fill();
 g.strokeStyle='rgba(255,180,60,.8)';g.lineWidth=9;g.lineCap='round';
 for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();
  g.moveTo(858+Math.cos(a)*80,118+Math.sin(a)*80);
  g.lineTo(858+Math.cos(a)*112,118+Math.sin(a)*112);g.stroke()}
 g.fillStyle='#fff';
 for(const[x,y,s]of[[180,110,1],[430,80,.75],[660,150,.6]]){g.beginPath();
  g.ellipse(x,y,86*s,34*s,0,0,7);g.ellipse(x+58*s,y+8*s,62*s,27*s,0,0,7);g.fill()}
 g.fillStyle='#69a84f';g.beginPath();g.ellipse(120,690,520,270,0,Math.PI,0);g.fill();
 g.fillStyle='#4e8c3e';g.beginPath();g.ellipse(920,700,560,300,0,Math.PI,0);g.fill();
 g.fillStyle='#7fbf5a';g.fillRect(0,520,1024,120);
 g.strokeStyle='#7a5230';g.lineWidth=26;
 g.beginPath();g.moveTo(790,540);g.quadraticCurveTo(770,420,800,330);g.stroke();
 g.lineWidth=15;g.beginPath();g.moveTo(792,420);g.quadraticCurveTo(720,370,668,378);g.stroke();
 g.beginPath();g.moveTo(796,390);g.quadraticCurveTo(866,340,916,352);g.stroke();
 g.fillStyle='#3f9142';
 for(const[x,y,r]of[[800,290,105],[705,345,72],[895,338,76],[800,368,80]]){
  g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 g.fillStyle='#a8d86a';
 for(let i=0;i<26;i++){g.beginPath();g.arc(680+rnd()*250,225+rnd()*190,13,0,7);g.fill()}
 g.fillStyle='#fff3d6';g.fillRect(96,392,196,132);
 g.fillStyle='#c8552e';g.beginPath();g.moveTo(76,398);g.lineTo(194,306);g.lineTo(312,398);
 g.closePath();g.fill();
 g.fillStyle='#6b4a2c';g.fillRect(168,448,52,76);
 g.fillStyle='#9fd8f2';g.fillRect(112,424,40,40);g.fillRect(238,424,40,40);
 g.strokeStyle='#a87c4a';g.lineWidth=10;
 for(let x=330;x<640;x+=44){g.beginPath();g.moveTo(x,486);g.lineTo(x,556);g.stroke()}
 g.beginPath();g.moveTo(322,508);g.lineTo(646,508);g.stroke();
 g.beginPath();g.moveTo(322,540);g.lineTo(646,540);g.stroke();
 for(let i=0;i<60;i++){const x=rnd()*1024,y=545+rnd()*85;
  g.strokeStyle='#3f9142';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x+4,y-16);g.stroke();
  g.fillStyle=['#ef6aa5','#ffd94a','#ff8a5c','#ffffff'][i%4];
  g.beginPath();g.arc(x+4,y-20,7,0,7);g.fill()}
 g.strokeStyle='rgba(90,60,30,.55)';g.lineWidth=14;g.strokeRect(7,7,1010,626);
 return tex(c)}
function robotPhangTex(){const[c,g]=cnv(512,512);g.clearRect(0,0,512,512);
 g.fillStyle='#8a97a8';g.fillRect(196,392,44,74);g.fillRect(272,392,44,74);
 g.fillStyle='#5a6a7c';
 g.beginPath();g.ellipse(214,474,42,17,0,0,7);g.ellipse(298,474,42,17,0,0,7);g.fill();
 g.fillStyle='#2ec4b6';g.beginPath();g.roundRect(158,238,196,172,52);g.fill();
 g.fillStyle='#e8fbff';g.beginPath();g.ellipse(256,326,58,52,0,0,7);g.fill();
 g.fillStyle='#ffd94a';g.beginPath();g.arc(256,326,26,0,7);g.fill();
 g.strokeStyle='#2ec4b6';g.lineWidth=42;g.lineCap='round';
 g.beginPath();g.moveTo(166,272);g.quadraticCurveTo(96,320,104,392);g.stroke();
 g.beginPath();g.moveTo(346,272);g.quadraticCurveTo(428,222,442,142);g.stroke();
 g.fillStyle='#e8fbff';
 g.beginPath();g.arc(104,398,30,0,7);g.arc(446,132,32,0,7);g.fill();
 g.fillStyle='#f4fbff';g.beginPath();g.roundRect(146,58,220,188,74);g.fill();
 g.fillStyle='#17324a';g.beginPath();g.roundRect(176,96,160,112,46);g.fill();
 g.fillStyle='#5ff2e0';
 g.beginPath();g.ellipse(222,146,17,25,0,0,7);g.ellipse(290,146,17,25,0,0,7);g.fill();
 g.strokeStyle='#5ff2e0';g.lineWidth=9;
 g.beginPath();g.arc(256,166,30,.25*Math.PI,.75*Math.PI);g.stroke();
 g.fillStyle='#ffb3c8';
 g.beginPath();g.ellipse(196,186,17,10,0,0,7);g.ellipse(316,186,17,10,0,0,7);g.fill();
 g.strokeStyle='#8a97a8';g.lineWidth=11;
 g.beginPath();g.moveTo(256,58);g.lineTo(256,22);g.stroke();
 g.fillStyle='#ff5c7a';g.beginPath();g.arc(256,20,17,0,7);g.fill();
 g.fillStyle='#2ec4b6';
 g.beginPath();g.arc(140,152,24,0,7);g.arc(372,152,24,0,7);g.fill();
 return tex(c)}
function cayOi(x,z,s=1){const g=new THREE.Group();
 const than=cyl(.16*s,.3*s,2.5*s,L(0x6b4a2c),0,1.25*s,0,9);than.rotation.z=.08;g.add(than);
 for(const[a,len]of[[.6,1.7],[2.4,1.5],[4.2,1.8],[5.5,1.3]]){
  const canh=cyl(.05*s,.1*s,len*s,L(0x6b4a2c),Math.cos(a)*.55*s,(2.5+len*.32)*s,Math.sin(a)*.55*s,7);
  canh.rotation.set(Math.sin(a)*.85,0,-Math.cos(a)*.85);g.add(canh)}
 const tan=new THREE.Group();
 for(let i=0;i<9;i++){const a=rnd()*6.28,rr=R(.2,1.5)*s;
  const c=new THREE.Mesh(new THREE.IcosahedronGeometry(R(.55,.95)*s,0),leafMats[i%3]);
  c.position.set(Math.cos(a)*rr,(3.6+R(-.4,1.1)-rr*.28)*s,Math.sin(a)*rr);
  c.scale.y=R(.72,.95);c.castShadow=true;tan.add(c)}
 for(let i=0;i<34;i++){const a=rnd()*6.28,rr=R(.5,1.9)*s;
  tan.add(sph(.085*s,M(i%3?0xa8d86a:0xd8e89a,.55),
   Math.cos(a)*rr,(3.15+R(-.5,.9)-rr*.25)*s,Math.sin(a)*rr))}
 g.add(tan);g.userData.tan=tan;
 const ao=contactShadow(4.2*s,4.2*s,.5);g.add(ao);
 g.position.set(x,0,z);return g}
function giengNuoc(x,z){const g=new THREE.Group();
 g.add(cyl(.78,.88,.85,daMat(),0,.42,0,14));
 const mieng=cyl(.66,.66,.06,M(0x2e5a72,.15,{metalness:.2}),0,.82,0,14);g.add(mieng);
 for(const s of[-1,1])g.add(box(.1,1.9,.1,L(0x6b4a2c),s*.85,.95,0));
 for(const s of[-1,1]){const tam=box(2.1,.09,1.15,thatchMat,0,2.18,s*.42);
  tam.rotation.x=s*.62;g.add(tam)}
 g.add(box(2.15,.12,.24,L(0x8a6844),0,2.48,0));
 const truc=cyl(.06,.06,1.8,L(0x8a6844),0,1.62,0,8);truc.rotation.z=Math.PI/2;g.add(truc);
 const day=cyl(.014,.014,.85,L(0x5a4632),0,1.2,0,5);g.add(day);
 const xau=cyl(.19,.14,.3,M(0x9a7a4a,.8),0,.72,0,11);g.add(xau);
 g.position.set(x,0,z);g.userData.xau=xau;g.userData.day=day;return g}
function lopXaQue(g){ // lớp xa: đồi, cây, mây — không để trời trống phẳng
 for(const[x,z,s,c]of[[-20,-26,13,0x5d8c4a],[2,-30,17,0x4e7d42],[22,-25,12,0x69a84f]]){
  const doi=sph(s,L(c),x,-s*.62,z);doi.scale.y=.55;g.add(doi)}
 for(let i=0;i<9;i++)g.add(tree(R(-17,17),R(-19,-13),R(1.1,1.7),i%3===0));
 for(let i=0;i<6;i++){const may=new THREE.Group();
  for(let j=0;j<4;j++){const b=sph(R(.9,1.6),new THREE.MeshLambertMaterial(
    {color:0xffffff,transparent:true,opacity:.92}),j*1.15-1.7,R(-.2,.25),0);
   b.scale.y=.55;b.castShadow=false;may.add(b)}
  may.position.set(R(-22,22),R(10,15),R(-30,-18));may.userData.x0=may.position.x;
  may.userData.ph=rnd()*6.28;g.add(may);(g.userData.may=g.userData.may||[]).push(may)}
}
CANH_DUNG.san_tranh=function(g,diem){ // sân nhà quê + bức tranh tường robot bước ra
 g.add(nen('co',64,64));
 const san=new THREE.Mesh(new THREE.PlaneGeometry(16,12),matDia('san'));
 san.rotation.x=-Math.PI/2;san.position.set(0,.015,-.6);san.receiveShadow=true;g.add(san);
 for(let i=0;i<6;i++){const phien=box(1.15,.07,.85,L(0xb8a888),Math.sin(i*1.4)*.5,.05,4.6-i*1.55);
  phien.rotation.y=Math.sin(i*2.2)*.22;g.add(phien)} // lối đá
 const tuong=L(0xf2e3c2);
 g.add(box(12.5,4.7,.55,tuong,-1.6,2.35,-6.2)); // tường nhà chính
 g.add(box(12.5,.5,.7,L(0xd8c39a),-1.6,.25,-6.15)); // chân tường
 const mai1=box(13.4,.16,3.4,roofMat,-1.6,5.35,-5.6);mai1.rotation.x=.42;g.add(mai1);
 const mai2=box(13.4,.16,3.4,roofMat,-1.6,5.35,-7.5);mai2.rotation.x=-.42;g.add(mai2);
 g.add(box(13.4,.22,.5,L(0x7a3c2a),-1.6,5.95,-6.55));
 for(let i=0;i<16;i++)g.add(box(.09,.5,.09,L(0x8a6844),-7.4+i*.78,4.62,-5.82)); // rui mái
 // bức tranh vẽ trên tường + khung gỗ
 const tranhTex=tranhTuongTex();
 const tranh=new THREE.Mesh(new THREE.PlaneGeometry(4.9,3.05),
  new THREE.MeshLambertMaterial({map:tranhTex,emissive:0xffffff,
   emissiveMap:tranhTex,emissiveIntensity:.34}));
 tranh.position.set(-3.7,2.15,-5.9);g.add(tranh);
 for(const[dx,dy,w,h]of[[0,1.6,5.15,.17],[0,-1.6,5.15,.17],[-2.56,0,.17,3.35],[2.56,0,.17,3.35]])
  g.add(box(w,h,.12,L(0x7a5230),-3.7+dx,2.15+dy,-5.86));
 const phang=new THREE.Mesh(new THREE.PlaneGeometry(2.1,2.1),
  new THREE.MeshBasicMaterial({map:robotPhangTex(),transparent:true}));
 phang.position.set(-3.7,2.02,-5.84);g.add(phang); // robot phẳng trong tranh
 const nhayMat=glowSprite(0xfff2a0,1.1,0);nhayMat.position.set(-3.98,2.62,-5.7);g.add(nhayMat);
 // cửa + cửa sổ có chớp gỗ, đèn lồng hiên
 g.add(box(1.25,2.5,.12,L(0x5a3d24),1.5,1.25,-5.9));
 g.add(box(1.45,.16,.2,L(0x7a5230),1.5,2.58,-5.88));
 g.add(sph(.06,M(0xd8a83c,.4,{metalness:.7}),1.95,1.25,-5.8));
 const so=box(1.35,1.25,.1,new THREE.MeshLambertMaterial({color:0x9fd8f2,
  emissive:0xbfd9ee,emissiveIntensity:.45}),3.6,2.5,-5.9);g.add(so);
 for(const s of[-1,1]){const chop=box(.5,1.3,.06,L(0x3f7a5e),3.6+s*.95,2.5,-5.88);
  chop.rotation.y=s*.5;g.add(chop)}
 g.add(denLong(.4,3.6,-5.55,0xd83a2a),denLong(2.6,3.6,-5.55,0xe0a83c));
 const n2=nha(4.4,2.9,3.8,0xe6d3ae,'tranh');n2.position.set(7.6,0,-6.4);n2.rotation.y=-.22;g.add(n2);
 const oi=cayOi(5.9,-3.4,1.18);g.add(oi);
 g.add(tree(-7.6,-4.2,1.25,true),tree(8.6,.8,.95));
 const gieng=giengNuoc(-6.3,-.9);g.add(gieng);
 g.add(hangRao(-5.6,6.7,8.5),hangRao(5.6,6.7,8.5),hangRao(-8.6,-.5,11,false),hangRao(8.8,-.8,10,false));
 for(let i=0;i<7;i++){const chau=cyl(.3,.22,.42,M(0xb85c38,.85),-6.6+i*1.55,.21,-5.35,11);g.add(chau);
  g.add(sph(.3,leafMats[i%3],-6.6+i*1.55,.62,-5.35));
  for(let j=0;j<4;j++)g.add(sph(.07,M([0xef6aa5,0xffd94a,0xff8a5c][j%3],.7),
   -6.6+i*1.55+R(-.2,.2),.82,-5.35+R(-.2,.2)))}
 for(let i=0;i<44;i++){const x=R(-9.5,9.5),z=R(-5.5,6.5);
  if(Math.abs(x)<4.6&&z>-4.6&&z<3.4)continue;
  g.add(cone(.1,R(.3,.55),leafMats[i%3],x,.2,z,5));
  if(i%3===0)g.add(sph(.075,M([0xef6aa5,0xffd94a,0xffffff][i%3],.7),x,.48,z))}
 for(const[x,z,s]of[[-8.2,3.4,1],[8.3,3.8,1.15],[-5.2,-5,0.8],[7,-5.2,.85]]){
  const bui=sph(.75*s,leafMats[1],x,.5*s,z);bui.scale.y=.72;g.add(bui)}
 // dây phơi quần áo
 const phoi=[];g.add(cyl(.05,.06,2.5,L(0x6b4a2c),6.9,1.25,1.6,7),cyl(.05,.06,2.5,L(0x6b4a2c),9.6,1.25,-.6,7));
 const dayPts=[];for(let i=0;i<=12;i++){const f=i/12;
  dayPts.push(new THREE.Vector3(6.9+f*2.7,2.42-Math.sin(f*Math.PI)*.3,1.6-f*2.2))}
 g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(dayPts),
  new THREE.LineBasicMaterial({color:0x8a7a5c})));
 [0xef6aa5,0x4a90d8,0xffd94a,0xffffff].forEach((c,i)=>{const f=.18+i*.2;
  const ao=box(.62,.8,.04,M(c,.95),6.9+f*2.7,1.92-Math.sin(f*Math.PI)*.3,1.6-f*2.2);
  ao.rotation.y=.68;g.add(ao);phoi.push(ao)});
 const xe=DO_CU['xe dap']();xe.position.set(-7.7,0,-4.7);xe.rotation.y=.7;g.add(xe);
 const gio=DO_CU['gio']();gio.position.set(4.6,0,-1.9);g.add(gio);
 lopXaQue(g);
 const chim=chimBay(3);g.add(chim);
 const nang=glowSprite(0xffdf8a,15,.5);nang.position.set(-17,13,-26);g.add(nang);
 Object.assign(diem,{tranh:[-3.7,0,-4.4],cay:[5,0,-2.6],gieng:[-5.4,0,-.4],
  san:[0,0,.6],cua:[1.5,0,-4.9],nha:[1.5,0,-4.9]});
 g.userData.anim=(t,seg,f)=>{
  chim.userData.capNhat(t);
  (g.userData.may||[]).forEach(m=>m.position.x=m.userData.x0+Math.sin(t*.05+m.userData.ph)*2.2);
  oi.userData.tan.rotation.z=Math.sin(t*.8)*.016;oi.userData.tan.rotation.x=Math.cos(t*.63)*.012;
  gieng.userData.xau.position.y=.72+Math.sin(t*1.5)*.05;
  gieng.userData.xau.rotation.z=Math.sin(t*1.5)*.09;
  phoi.forEach((ao,i)=>ao.rotation.x=Math.sin(t*1.9+i*1.3)*.13);
  const nhaySeg=dongThoiGian.find(s=>s.ci===canhHien&&s.hanh.kieu==='nhay_ra');
  if(!nhaySeg||t<nhaySeg.t0){phang.material.opacity=1;
   phang.position.y=2.02+Math.sin(t*2.2)*.025; // robot trong tranh nhấp nhổm
   nhayMat.material.opacity=seg&&seg.hanh.kieu==='chi'?Math.max(0,Math.sin(t*5))*.85:0}
  else{const ff=(t-nhaySeg.t0)/nhaySeg.dur;
   phang.material.opacity=Math.max(0,1-ff/.3);nhayMat.material.opacity=0}
 };
};
CANH_DUNG.vuon_oi=function(g,diem){ // vườn nhà quê, cây ổi to trèo được
 g.add(nen('co',64,64));
 const loi=new THREE.Mesh(new THREE.PlaneGeometry(3.2,13),matDia('dat'));
 loi.rotation.x=-Math.PI/2;loi.position.set(.4,.015,.4);loi.receiveShadow=true;g.add(loi);
 const oi=cayOi(2.8,-3.7,1.38);g.add(oi);
 g.add(cayOi(-6.4,-4.6,1.02),tree(7.8,-4.4,1.2,true),tree(-8.6,.6,1),tree(8.8,1.6,.9));
 // thang tre dựa thân ổi
 const thang=new THREE.Group();
 for(const s of[-1,1])thang.add(cyl(.035,.035,3.1,L(0xa8843c),s*.26,1.55,0,7));
 for(let i=0;i<7;i++){const bac=cyl(.028,.028,.52,L(0xc9a86a),0,.35+i*.42,0,6);
  bac.rotation.z=Math.PI/2;thang.add(bac)}
 thang.position.set(2.05,0,-2.55);thang.rotation.x=-.3;thang.rotation.y=.35;g.add(thang);
 const gieng=giengNuoc(-4.7,-.7);gieng.scale.setScalar(.88);g.add(gieng);
 g.add(hangRao(0,-7.6,19),hangRao(-9.4,-1,13,false),hangRao(9.4,-1,13,false),
  hangRao(-6,5.6,7),hangRao(6.2,5.6,6.5));
 // luống rau + giàn bầu
 for(let r2=0;r2<3;r2++){g.add(box(4.6,.22,1.05,L(0x5d4630),-5.6,.11,-4.4+r2*1.55));
  for(let i=0;i<9;i++){g.add(sph(.21,leafMats[(i+r2)%3],-7.6+i*.5,.42,-4.4+r2*1.55));
   if(i%3===0)g.add(sph(.09,M(0xd84a3a,.6),-7.6+i*.5,.58,-4.2+r2*1.55))}}
 for(const[x,z]of[[6.4,-.6],[8.6,-.6],[6.4,1.6],[8.6,1.6]])
  g.add(cyl(.045,.045,2.1,L(0x6b4a2c),x,1.05,z,7));
 g.add(box(2.6,.07,2.6,L(0x8a6844),7.5,2.12,.5));
 for(let i=0;i<7;i++){const b=sph(.55,leafMats[i%3],6.5+R(0,2),2.3,.5+R(-.9,.9));
  b.scale.y=.5;g.add(b);
  g.add(sph(.17,M(0x9cc86a,.6),6.5+R(0,2),1.78,.5+R(-.9,.9)))} // bầu treo
 const n=nha(5,3.1,4,0xe8d8b8,'tranh');n.position.set(-7.8,0,-7.2);n.rotation.y=.3;g.add(n);
 const gio=DO_CU['gio']();gio.position.set(1.5,0,-2.1);g.add(gio);
 for(let i=0;i<6;i++)g.add(sph(.1,M(0xa8d86a,.55),1.5+R(-.18,.18),.42,-2.1+R(-.18,.18)));
 const roi=sph(.11,M(0xb8dc7a,.55),3.6,2.6,-2.7);g.add(roi); // ổi rơi khi trèo
 for(let i=0;i<52;i++){const x=R(-9.5,9.5),z=R(-7,6.5);
  if(Math.abs(x-.4)<2&&z>-5)continue;
  g.add(cone(.1,R(.3,.55),leafMats[i%3],x,.2,z,5));
  if(i%4===0)g.add(sph(.075,M([0xef6aa5,0xffd94a,0xff8a5c][i%3],.7),x,.48,z))}
 lopXaQue(g);
 const chim=chimBay(4);g.add(chim);
 const nang=glowSprite(0xffc96a,16,.55);nang.position.set(18,10.5,-25);g.add(nang);
 Object.assign(diem,{cay:[2.8,0,-2.4],oi:[2.8,0,-2.4],gieng:[-3.9,0,-.2],
  san:[0,0,.8],vuon:[-4.4,0,-2.6],cua:[-6.6,0,-5.4]});
 g.userData.cayOi={x:2.8,z:-3.7,ngoiX:2.2,ngoiY:2.62,ngoiZ:-3.05};
 g.userData.anim=(t,seg,f)=>{
  chim.userData.capNhat(t);
  (g.userData.may||[]).forEach(m=>m.position.x=m.userData.x0+Math.sin(t*.05+m.userData.ph)*2.2);
  oi.userData.tan.rotation.z=Math.sin(t*.75)*.018;oi.userData.tan.rotation.x=Math.cos(t*.6)*.013;
  gieng.userData.xau.position.y=.72+Math.sin(t*1.4+1)*.05;
  const treo=dongThoiGian.find(s=>s.ci===canhHien&&s.hanh.kieu==='treo');
  if(treo&&t>treo.t0+treo.dur*.62){const ff=Math.min(1,(t-treo.t0-treo.dur*.62)/.7);
   roi.position.y=2.6-ff*ff*2.48;roi.position.x=3.6+ff*.35}
  else roi.position.set(3.6,2.6,-2.7);
 };
};
CANH_DUNG.lau_dai=function(g,diem){ // lâu đài sương đêm: tháp, cổng đá mở, đuốc, trăng
 const nenDa=new THREE.Mesh(new THREE.PlaneGeometry(64,64),daToiMat(20,20));
 nenDa.rotation.x=-Math.PI/2;nenDa.receiveShadow=true;g.add(nenDa);diaMat=nenDa.material;
 const loi=new THREE.Mesh(new THREE.PlaneGeometry(4.4,15),daToiMat(2,9));
 loi.rotation.x=-Math.PI/2;loi.position.set(0,.02,-1);loi.receiveShadow=true;g.add(loi);
 for(let i=0;i<7;i++)g.add(box(3.6,.09,1.15,daToiMat(),Math.sin(i*1.7)*.3,.06,4.8-i*1.9));
 const da=daMat(),daToi=daToiMat(),maiToi=L(0x2c3550);
 g.add(box(14.5,8.6,3.2,da,0,4.3,-10.4)); // thân lâu đài
 for(let i=0;i<9;i++)g.add(box(1.05,1.05,3.4,daToi,-6.4+i*1.6,9.1,-10.4)); // lỗ châu mai
 const thapGiua=cyl(2.5,2.9,13.5,da,0,6.75,-12.6,14);g.add(thapGiua);
 g.add(cone(3.2,4.4,maiToi,0,15.7,-12.6,14));
 g.add(cyl(.03,.03,2.2,L(0x8a6844),0,18.6,-12.6,6));
 const coDen=box(1.5,.85,.04,M(0x3a2a5e,.9,{emissive:0x2a1a4e,emissiveIntensity:.5}),.78,19.2,-12.6);
 g.add(coDen);
 const cuaSo=[];
 for(const sx of[-1,1]){const thap=cyl(2.05,2.45,11.5,da,sx*6.6,5.75,-9.6,14);g.add(thap);
  g.add(cone(2.75,3.9,maiToi,sx*6.6,13.4,-9.6,14));
  g.add(cyl(2.3,2.3,.55,daToi,sx*6.6,11.2,-9.6,14));
  for(let i=0;i<3;i++){const w=box(.55,1.15,.1,new THREE.MeshLambertMaterial(
    {color:0xffc96a,emissive:0xffa63c,emissiveIntensity:1.5}),sx*6.6,3.4+i*2.9,-7.62);
   g.add(w);cuaSo.push(w)}}
 for(const[x,y]of[[-4.6,6.4],[-2.8,5.2],[2.8,5.2],[4.6,6.4],[-3.8,7.6],[3.8,7.6],[0,7.4]]){
  const w=box(.62,1.3,.1,new THREE.MeshLambertMaterial({color:0xffc96a,
   emissive:0xffa63c,emissiveIntensity:1.35}),x,y,-8.76);g.add(w);cuaSo.push(w)}
 // cổng đá: khung vòm nhọn + 2 cánh cửa gỗ mở ra, ánh sáng ấm tràn ra
 g.add(box(4.7,5.6,.7,daToi,0,2.8,-8.75));
 const vom=cone(2.45,1.9,daToi,0,6.35,-8.75,4);vom.rotation.y=Math.PI/4;vom.scale.z=.32;g.add(vom);
 const trongCong=new THREE.Mesh(new THREE.PlaneGeometry(3.5,4.9),
  new THREE.MeshBasicMaterial({color:0xffc98a,transparent:true,opacity:.12}));
 trongCong.position.set(0,2.45,-8.36);g.add(trongCong);
 const vetSang=new THREE.Mesh(new THREE.PlaneGeometry(3.6,7.5),
  new THREE.MeshBasicMaterial({color:0xffc98a,transparent:true,opacity:0,
   blending:THREE.AdditiveBlending,depthWrite:false}));
 vetSang.rotation.x=-Math.PI/2;vetSang.position.set(0,.05,-4.6);vetSang.renderOrder=3;g.add(vetSang);
 const cuaTrai=new THREE.Group(),cuaPhai=new THREE.Group();
 for(const[cua,s]of[[cuaTrai,-1],[cuaPhai,1]]){
  const canh=box(1.72,4.85,.16,L(0x3d2b1a),s*-.86,2.42,0);cua.add(canh);
  for(const y of[.8,2.4,4])cua.add(box(1.72,.2,.06,M(0x2c2f36,.45,{metalness:.8}),s*-.86,y,.11));
  for(let i=0;i<6;i++)cua.add(sph(.055,M(0x565b62,.4,{metalness:.85}),s*-.86+(i%3-.99)*.5,.8+((i/3)|0)*3.2,.14));
  const vong=new THREE.Mesh(new THREE.TorusGeometry(.21,.035,7,16),
   M(0xd8a83c,.4,{metalness:.85}));vong.position.set(s*-.28,2.3,.16);cua.add(vong);
  cua.position.set(s*1.76,0,-8.32);cua.rotation.y=s*.1;g.add(cua)}
 const duocs=[duoc(-2.85,2.5,-8.2),duoc(2.85,2.5,-8.2),duoc(-5.6,2.1,-7.9),duoc(5.6,2.1,-7.9)];
 duocs.forEach(d=>g.add(d));
 for(const sx of[-1,1])for(let i=0;i<6;i++) // hàng cọc nhọn hai bên lối
  g.add(cone(.09,1.15,L(0x4a3a28),sx*2.7,.55,3.6-i*1.9,6));
 for(const[x,z,s]of[[-5.4,-3.4,1],[5.8,-2.6,.8],[-8.4,1.2,1.3],[8.6,2.2,1.1],[-4.2,3.8,.6],[4.6,4.4,.7]]){
  const da2=new THREE.Mesh(new THREE.DodecahedronGeometry(.75*s,0),daToi);
  da2.position.set(x,.42*s,z);da2.rotation.set(rnd()*3,rnd()*3,0);
  da2.castShadow=da2.receiveShadow=true;g.add(da2)}
 for(const[x,z]of[[-8.8,-4.6],[9,-5.2],[-11,-.5],[11.4,.4]]){ // cây khô
  const cay=new THREE.Group();const tr=cyl(.09,.2,3.4,L(0x2e2622),0,1.7,0,7);
  tr.rotation.z=R(-.14,.14);cay.add(tr);
  for(let i=0;i<6;i++){const a=i*1.05+R(-.3,.3);
   const canh=cyl(.025,.06,R(1.2,2),L(0x2e2622),Math.cos(a)*.7,R(2.6,3.6),Math.sin(a)*.7,5);
   canh.rotation.set(Math.sin(a)*.95,0,-Math.cos(a)*.95);cay.add(canh)}
  cay.position.set(x,0,z);g.add(cay)}
 for(const[x,z,h]of[[-19,-24,13],[17,-27,16],[0,-34,20],[-30,-18,10],[29,-16,11]])
  g.add(cone(h*.55,h,L(0x232c44),x,h/2-1,z,7)); // núi xa mờ sương
 const trang=sph(2.1,new THREE.MeshBasicMaterial({color:0xf4f7ff}),12.5,13.5,-30);
 trang.castShadow=false;g.add(trang);
 const trangGlow=glowSprite(0xcfe0ff,11,.65);trangGlow.position.copy(trang.position);g.add(trangGlow);
 const saoGeo=new THREE.BufferGeometry(),saoPos=new Float32Array(260*3);
 for(let i=0;i<260;i++){const a=R(-1.2,1.2),e=R(.18,1.25);
  saoPos.set([Math.sin(a)*Math.cos(e)*70,Math.sin(e)*70,-Math.cos(a)*Math.cos(e)*70],i*3)}
 saoGeo.setAttribute('position',new THREE.BufferAttribute(saoPos,3));
 const sao=new THREE.Points(saoGeo,new THREE.PointsMaterial({size:.34,color:0xdfeaff,
  transparent:true,opacity:.9,depthWrite:false}));g.add(sao);
 g.add(nuoc(4.2,2.6,-4.4,1.4,.03)); // vũng nước soi trăng
 const suong=suongSprites(15,1.25);g.add(suong);
 const chim=chimBay(2);g.add(chim);
 Object.assign(diem,{cong:[-.95,0,-6.4],san:[0,0,.4],thap:[-5.2,0,-6.2],cua:[-.95,0,-6.4]});
 g.userData.anim=(t,seg,f)=>{
  suong.userData.capNhat(t);chim.userData.capNhat(t);
  duocs.forEach((d,i)=>d.userData.capNhat(t,i*1.7));
  sao.material.opacity=.72+Math.sin(t*2.3)*.2;
  trangGlow.material.opacity=.58+Math.sin(t*.9)*.09;
  coDen.rotation.y=Math.sin(t*2.6)*.28;coDen.scale.x=1+Math.sin(t*3.4)*.07;
  cuaSo.forEach((w,i)=>w.material.emissiveIntensity=1.25+Math.sin(t*3.1+i*2.4)*.28);
  const moSeg=dongThoiGian.find(s=>s.ci===canhHien&&s.hanh.kieu==='di_kiem');
  let mo=0;
  if(moSeg){if(t>=moSeg.t1)mo=1;
   else if(t>=moSeg.t0){const ff=(t-moSeg.t0)/moSeg.dur;mo=ff*ff*(3-2*ff)}}
  cuaTrai.rotation.y=.1+mo*1.85;cuaPhai.rotation.y=-.1-mo*1.85;
  trongCong.material.opacity=.12+mo*.58;vetSang.material.opacity=mo*.22;
 };
};
CANH_DUNG.dai_sanh=function(g,diem){ // đại sảnh: cột đá, ngọc phát sáng, quái bóng
 const san=new THREE.Mesh(new THREE.PlaneGeometry(30,26),daToiMat(11,10));
 san.rotation.x=-Math.PI/2;san.position.z=-2;san.receiveShadow=true;g.add(san);diaMat=san.material;
 const tham=box(3.4,.05,15,M(0x6e1f2e,.95),0,.03,-1.6);g.add(tham);
 g.add(box(3.7,.04,15.3,M(0xd8a83c,.8),0,.015,-1.6));
 g.add(box(21,10.5,.7,daMat(),0,5.25,-9.4)); // tường sau
 for(const s of[-1,1]){const tuong=box(.7,10.5,19,daToiMat(),s*9.6,5.25,-1);
  g.add(tuong)}
 g.add(box(21,.8,19,daToiMat(),0,10.2,-1)); // trần tối
 for(let i=0;i<5;i++)g.add(box(19.5,.5,.6,L(0x3a2c1c),0,9.7,-8+i*3.6)); // xà gỗ
 const cuaSoSang=[];
 for(const x of[-5.6,0,5.6]){ // cửa sổ vòm cao, ánh trăng xanh tràn vào
  const w=box(1.9,5.2,.12,new THREE.MeshLambertMaterial({color:0x5a7aa8,
   emissive:0x4a76b8,emissiveIntensity:.85}),x,5.4,-9.0);g.add(w);cuaSoSang.push(w);
  const vom=cyl(.95,.95,.12,w.material,x,8.0,-9.0,16);vom.rotation.x=Math.PI/2;g.add(vom);
  g.add(box(.14,5.2,.16,daToiMat(),x,5.4,-8.92));g.add(box(1.9,.14,.16,daToiMat(),x,5.4,-8.92));
  const tia=new THREE.Mesh(new THREE.PlaneGeometry(2.1,10),
   new THREE.MeshBasicMaterial({color:0x9fc8f2,transparent:true,opacity:.1,
    blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  tia.position.set(x+.7,4.4,-5.2);tia.rotation.x=.72;tia.renderOrder=5;g.add(tia);
  cuaSoSang.push(tia)}
 const duocs=[];
 for(const sx of[-1,1])for(const z of[-6.2,-2.4,1.4]){ // cột đá hai hàng
  g.add(cyl(.58,.68,8.6,daMat(),sx*5.7,4.3,z,13));
  g.add(box(1.55,.55,1.55,daToiMat(),sx*5.7,.28,z));
  g.add(box(1.55,.55,1.55,daToiMat(),sx*5.7,8.75,z));
  if(z!==-6.2){const d=duoc(sx*4.95,3.1,z);g.add(d);duocs.push(d)}
  const co=box(1.05,2.6,.05,M(sx<0?0x5e2a72:0x6e1f2e,.95,
   {emissive:sx<0?0x2a1240:0x38101c,emissiveIntensity:.55}),sx*5.7,6.2,z+(z<0?.72:-.72));
  g.add(co); // cờ treo cột
  const hieu=cyl(.3,.3,.06,M(0xd8a83c,.45,{metalness:.7}),sx*5.7,6.7,z+(z<0?.76:-.76),16);
  hieu.rotation.x=Math.PI/2;g.add(hieu)}
 // bệ ngọc phát sáng giữa sảnh
 const be=new THREE.Group();
 be.add(cyl(1.05,1.3,.5,daMat(),0,.25,0,9));
 be.add(cyl(.62,.85,1.05,daToiMat(),0,1.0,0,9));
 be.add(cyl(.78,.62,.28,daMat(),0,1.66,0,9));
 const ngoc=new THREE.Mesh(new THREE.OctahedronGeometry(.44,0),
  new THREE.MeshStandardMaterial({color:0x7df2ff,emissive:0x22c8e8,emissiveIntensity:2.6,
   roughness:.15,metalness:.1,transparent:true,opacity:.96}));
 ngoc.position.y=2.35;ngoc.scale.y=1.45;be.add(ngoc);
 const ngocGlow=glowSprite(0x5ce0f2,3.6,.72);ngocGlow.position.y=2.35;be.add(ngocGlow);
 const ngocSang=new THREE.PointLight(0x5ce0f2,26,17,1.8);ngocSang.position.y=2.5;be.add(ngocSang);
 const cotSang=new THREE.Mesh(new THREE.ConeGeometry(1.15,6.5,18,1,true),
  new THREE.MeshBasicMaterial({color:0x7df2ff,transparent:true,opacity:.13,
   blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 cotSang.position.y=5.4;cotSang.renderOrder=5;be.add(cotSang);
 be.position.set(-2.3,0,-6.1);g.add(be);
 const hatNgocGeo=new THREE.BufferGeometry();
 hatNgocGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(70*3),3));
 const hatNgoc=new THREE.Points(hatNgocGeo,new THREE.PointsMaterial({size:.09,color:0xaef4ff,
  transparent:true,opacity:.95,depthWrite:false,blending:THREE.AdditiveBlending}));
 hatNgoc.frustumCulled=false;g.add(hatNgoc);
 // quái bóng: thân khói đen, mắt đỏ, sừng + móng
 const quai=new THREE.Group();
 const khoiMat=new THREE.MeshStandardMaterial({color:0x171126,roughness:1,
  transparent:true,opacity:.88,emissive:0x2a1650,emissiveIntensity:.55});
 const thanQ=sph(1.05,khoiMat,0,1.55,0);thanQ.scale.set(1,1.35,.82);quai.add(thanQ);
 const dauQ=sph(.62,khoiMat,0,3.05,.12);quai.add(dauQ);
 for(const s of[-1,1]){const sung=cone(.15,.85,khoiMat,s*.48,3.62,0,8);
  sung.rotation.z=s*-.55;quai.add(sung);
  const matQ=sph(.085,new THREE.MeshBasicMaterial({color:0xff3b30}),s*.22,3.14,.66);
  quai.add(matQ);
  const tayQ=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.95,3,9),khoiMat);
  tayQ.position.set(s*1.12,1.9,.25);tayQ.rotation.z=s*.5;tayQ.rotation.x=-.35;
  tayQ.castShadow=true;quai.add(tayQ);
  for(let i=0;i<3;i++){const mong=cone(.055,.42,new THREE.MeshStandardMaterial(
    {color:0xd8d2e8,roughness:.5}),s*1.42+(i-1)*.17,1.12,.62,6);
   mong.rotation.x=2.6;quai.add(mong)}}
 const miengQ=box(.52,.13,.06,new THREE.MeshBasicMaterial({color:0xff6a3c}),0,2.78,.68);
 quai.add(miengQ);
 for(let i=0;i<7;i++){const rang=cone(.045,.17,new THREE.MeshBasicMaterial({color:0xf2ecd8}),
   -.21+i*.07,2.68,.7,5);rang.rotation.x=Math.PI;quai.add(rang)}
 const quaiGlow=glowSprite(0x7a3ce0,4.6,.4);quaiGlow.position.y=2.1;quai.add(quaiGlow);
 quai.position.set(3.15,0,-4.7);quai.rotation.y=-.4;g.add(quai);
 const tanGeo=new THREE.BufferGeometry();
 tanGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(130*3),3));
 const tanHat=new THREE.Points(tanGeo,new THREE.PointsMaterial({size:.14,color:0x9a7ae0,
  transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));
 tanHat.frustumCulled=false;g.add(tanHat);
 const tiaLuaGeo=new THREE.BufferGeometry(); // tia lửa khi kiếm chém trúng quái
 tiaLuaGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(80*3),3));
 const tiaLua=new THREE.Points(tiaLuaGeo,new THREE.PointsMaterial({size:.11,color:0xffc96a,
  transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));
 tiaLua.frustumCulled=false;g.add(tiaLua);
 // tượng vỡ + thùng/gỗ mục hai bên
 g.add(box(1.1,1.1,1.1,daToiMat(),-4.7,.55,-5.9));
 const tuongVo=box(.85,1.5,.6,daMat(),-4.7,1.85,-5.9);tuongVo.rotation.z=.16;g.add(tuongVo);
 g.add(sph(.4,daMat(),-3.8,.4,-4.9));
 for(const[x,z]of[[-7.6,-3.4],[-7.9,-2.2],[7.7,-3.8],[7.4,2.6],[-7.5,2.8]]){
  g.add(cyl(.48,.42,.95,L(0x5d4630),x,.48,z,11));
  g.add(cyl(.5,.5,.09,M(0x2c2f36,.5,{metalness:.7}),x,.78,z,11))}
 const suong=suongSprites(11,.85);g.add(suong);
 Object.assign(diem,{quai:[.95,0,-3.25],ngoc:[-2.3,0,-5],san:[0,0,.6],cong:[0,0,3.6]});
 g.userData.anim=(t,seg,f)=>{
  suong.userData.capNhat(t);
  duocs.forEach((d,i)=>d.userData.capNhat(t,i*2.1));
  ngoc.rotation.y=t*1.15;ngoc.position.y=2.35+Math.sin(t*1.8)*.09;
  ngocGlow.material.opacity=.62+Math.sin(t*2.6)*.14;
  ngocSang.intensity=24+Math.sin(t*2.6)*5;
  cotSang.material.opacity=.1+Math.sin(t*2.2)*.035;
  const hp=hatNgoc.geometry.attributes.position;
  for(let i=0;i<70;i++){const a=t*.9+i*2.4,rr=.75+((i*37)%10)/10*.85;
   hp.setXYZ(i,-2.3+Math.cos(a)*rr,1.5+((i*53)%17)/17*2.6+Math.sin(t*1.6+i)*.14,-6.1+Math.sin(a)*rr)}
  hp.needsUpdate=true;
  // quái: rình -> gầm khi bị chém -> co lại trước đèn -> tan biến
  const chem=dongThoiGian.find(s=>s.ci===canhHien&&s.hanh.kieu==='chem');
  const gio=dongThoiGian.find(s=>s.ci===canhHien&&s.hanh.kieu==='gio_den');
  const tan=dongThoiGian.find(s=>s.ci===canhHien&&s.loai==='tieng'&&/tan/.test(boDau(s.hanhDong||'')));
  let co=1,mo=.88,run=0;
  if(chem&&t>=chem.t0&&t<chem.t1){const ff=(t-chem.t0)/chem.dur;
   co=1+Math.sin(Math.min(1,ff*1.4)*Math.PI)*.16;run=Math.sin(t*34)*.035}
  if(gio&&t>=gio.t0){const ff=Math.min(1,(t-gio.t0)/gio.dur);
   co=1-ff*.34;mo=.88-ff*.42;run=Math.sin(t*26)*.03*(1-ff)}
  if(tan&&t>=tan.t0){const ff=Math.min(1,(t-tan.t0)/tan.dur);
   co=.66*(1-ff*.85);mo=.46*(1-ff);
   const tp=tanHat.geometry.attributes.position;
   for(let i=0;i<130;i++){const a=i*2.399,rr=.4+ff*(1.6+((i*29)%10)/6);
    tp.setXYZ(i,3.15+Math.cos(a)*rr,.5+((i*41)%23)/23*3.1+ff*1.3,-4.7+Math.sin(a)*rr*.7)}
   tp.needsUpdate=true;tanHat.material.opacity=Math.sin(Math.min(1,ff)*Math.PI)*.95;
   ngocSang.intensity=26+ff*22;ngocGlow.material.opacity=.72+ff*.28}
  else tanHat.material.opacity=0;
  quai.visible=mo>.02;
  quai.scale.setScalar(Math.max(.02,co));
  quai.position.x=3.15+run;quai.position.y=Math.sin(t*1.7)*.07;
  quai.rotation.y=-.4+Math.sin(t*.8)*.13;
  khoiMat.opacity=mo;
  // tia lửa kiếm: bùng 2 nhịp trong câu chém
  let lua=0;
  if(chem&&t>=chem.t0&&t<chem.t1){const ff=(t-chem.t0)/chem.dur;
   for(const moc of[.52,.78]){const d=Math.abs(ff-moc);
    if(d<.13)lua=Math.max(lua,1-d/.13)}}
  const lp=tiaLua.geometry.attributes.position;
  for(let i=0;i<80;i++){const a=i*2.399,rr=lua*(0.4+((i*31)%10)/7);
   lp.setXYZ(i,1.95+Math.cos(a)*rr*1.15,1.9+Math.sin(a*1.7)*rr-lua*lua*.55,-4.15+Math.sin(a)*rr*.5)}
  lp.needsUpdate=true;tiaLua.material.opacity=lua;
 };
};
function loaiCanh(moTa){
 const t=boDau(moTa);
 if(/dai sanh|sanh lau dai|trong lau dai/.test(t))return'dai_sanh';
 if(/lau dai|thap da|cong da/.test(t))return'lau_dai';
 if(/pho|duong pho|via he|neon|thanh pho/.test(t))return'pho';
 if(/cho|gian hang|sạp|sap/.test(t))return'cho';
 if(/truong|lop hoc|san truong/.test(t))return'truong';
 if(/bien|ben thuyen|bai bien|song|ho|ao ca/.test(t)&&!/ao |ao$/.test(t))return'bien';
 if(/nui|rung|suoi|thac/.test(t))return'nui';
 if(/dong|ruong|lua|chan trau/.test(t))return'dong';
 if(/lich su|cong thanh|san dinh|dinh|chua|den tho|thanh co|co lau|tran|vua|hoang cung/.test(t))return'lich_su';
 if(/van phong|cong ty|phong hop/.test(t))return'van_phong';
 if(/bep|nha bep/.test(t))return'bep';
 if(/phong ngu|giuong/.test(t))return'phong_ngu';
 if(/trong nha|phong khach|nha o|can ho/.test(t))return'trong_nha';
 if(/lang|que|san nha|vuon|nha tranh|mai tranh/.test(t))return'lang_que';
 return'lang_que';
}
function thoiGianCanh(moTa){
 const t=boDau(moTa);
 if(/dem|khuya|toi muon/.test(t))return'dem';
 if(/toi|chieu toi|hoang hon/.test(t))return'chieu';
 if(/chieu/.test(t))return'chieu';
 if(/trua/.test(t))return'trua';
 return'sang';
}
/* ---------- nhân vật 3D low-poly nhiều mẫu ---------- */
function dangNhanVat(vai){
 const t=boDau(vai.ten+' '+(vai.vaiTro||''));
 const h=hash(vai.ten+'|'+(vai.vaiTro||''));
 let tuoi='lon',cao=1.68+h*.08;
 if(/be trai|be gai|tre con|chau nho|8 tuoi|7 tuoi|6 tuoi|9 tuoi|10 tuoi|nhi dong/.test(t)){tuoi='be';cao=1.12+h*.1}
 else if(/thieu nien|hoc sinh|12 tuoi|13 tuoi|14 tuoi|15 tuoi|16 tuoi/.test(t)){tuoi='thieu';cao=1.42+h*.1}
 else if(/ba gia|ong gia|cu |gia|ba noi|ba ngoai|ong noi|ong ngoai/.test(t)){tuoi='gia';cao=1.56+h*.05}
 const nu=/\bme\b|\bma\b|ba |chi|em gai|be gai|con gai|co |vo|nu|gai|phu nhan|cong chua|nu hoang|ba chu|co giao/.test(t)
  &&!/ba noi|ba ngoai/.test(t)||/ba noi|ba ngoai|ba gia/.test(t);
 const aoMau=[0x37598a,0xb3402e,0x2e6e5e,0xc9862b,0x7a4a8c,0xd8d3c8,0x4a7a9c,0xa85a3a][(h*8)|0];
 const quanMau=[0x2c3440,0x4a3b2c,0x243028,0x3c3a5a][(h*13)%4|0];
 let ao=aoMau,quan=quanMau,kieuToc=nu?(tuoi==='gia'?'bui':'dai'):'ngan',mu=null,khan=false;
 if(/me que|me |ma /.test(t)){ao=0x8a6a45;kieuToc='bui'}
 if(/ba noi|ba ngoai|ba gia/.test(t)){ao=0x6a4a72;kieuToc='bui'}
 if(/ong gia|ong noi|ong ngoai|cu gia/.test(t)){ao=0x5a5a52}
 if(/hoc sinh/.test(t)){ao=0xf2f2f2;quan=0x2c3a5e;khan=true}
 if(/quan|linh|tuong|chien si|bo doi/.test(t)){ao=0x3f5a34;quan=0x35482c;mu='coi'}
 if(/vua|hoang de/.test(t)){ao=0xd8a83c;quan=0x8a2a2a;mu='vuong'}
 if(/co giao|thay giao/.test(t)){ao=nu?0xe8d8e8:0xf0ead8}
 if(/bac si|y ta/.test(t)){ao=0xf4f6f8;quan=0xcfd8de}
 if(/nong dan|chan trau|lam ruong/.test(t))mu=mu||'non';
 const loaiNv=/robot|nguoi may/.test(t)?'robot'
  :(THE_LOAI==='roblox_dark'||/khoi vuong|roblox/.test(t))?'roblox':'nguoi';
 if(loaiNv==='robot')cao=1.1;
 if(loaiNv==='roblox')cao=nu?1.36:1.6;
 return{tuoi,cao,nu,ao,quan,kieuToc,mu,khan,loaiNv,
  hiepSi:/hiep si|kiem si|chien binh/.test(t),phuThuy:/phu thuy|phap su/.test(t),
  da:[0xd9a37e,0xc98d64,0xe2b08a][(h*7)%3|0],
  toc:[0x1c1611,0x2c2018,0x3a2c20,0x555049][tuoi==='gia'?3:(h*5)%3|0]};
}
function taoRobot(vai,d){ // robot tròn bóng, khác hẳn người: thân trứng, mặt màn hình sáng
 const g=new THREE.Group();
 const vo=new THREE.MeshPhysicalMaterial({color:0x17b8a6,roughness:.2,metalness:.3,
  clearcoat:1,clearcoatRoughness:.18,envMapIntensity:1.25});
 const trang=new THREE.MeshPhysicalMaterial({color:0xf4fbff,roughness:.24,metalness:.12,
  clearcoat:1,clearcoatRoughness:.22,envMapIntensity:1.15});
 const xam=M(0x8a97a8,.38,{metalness:.75,envMapIntensity:1.1});
 const than=new THREE.Group();than.position.y=.46;g.add(than);
 const bung=sph(.3,vo,0,.14,0);bung.scale.set(1,1.14,.9);than.add(bung);
 const bungTrang=sph(.21,trang,0,.1,.17);bungTrang.scale.set(1,1.12,.55);than.add(bungTrang);
 const loi=sph(.085,new THREE.MeshStandardMaterial({color:0xffd94a,emissive:0xffb820,
  emissiveIntensity:1.9,roughness:.3}),0,.12,.3);loi.scale.z=.45;than.add(loi);
 const loiGlow=glowSprite(0xffd94a,.62,.55);loiGlow.position.set(0,.12,.36);than.add(loiGlow);
 than.add(box(.34,.07,.3,xam,0,-.17,0)); // đai hông kim loại
 const dau=new THREE.Group();dau.position.y=.44;than.add(dau);
 const mat=sph(.295,trang,0,.1,0);mat.scale.set(1.1,.94,.96);dau.add(mat);
 const man=sph(.215,M(0x12283e,.22,{metalness:.35,envMapIntensity:1.3}),0,.09,.145);
 man.scale.set(1.08,.84,.58);dau.add(man);
 const matMat=new THREE.MeshBasicMaterial({color:0x5ff2e0});
 for(const sx of[-1,1]){const e=sph(.036,matMat,sx*.088,.13,.262);
  e.scale.set(1,1.75,.45);dau.add(e);
  const ma=sph(.045,M(0xffb3c8,.7),sx*.155,.0,.225);ma.scale.set(1,.62,.4);dau.add(ma);
  const tai=cyl(.085,.085,.07,vo,sx*.325,.1,0,14);tai.rotation.z=Math.PI/2;dau.add(tai);
  dau.add(sph(.04,new THREE.MeshBasicMaterial({color:0xffd94a}),sx*.365,.1,0))}
 const mieng=box(.075,.018,.012,matMat,0,-.015,.268);dau.add(mieng);
 dau.userData.mieng=mieng;
 dau.add(cyl(.016,.016,.17,xam,0,.42,0,7));
 const bongDen=sph(.055,new THREE.MeshStandardMaterial({color:0xff5c7a,emissive:0xff2e5c,
  emissiveIntensity:1.8,roughness:.3}),0,.545,0);dau.add(bongDen);
 const bongGlow=glowSprite(0xff5c7a,.5,.6);bongGlow.position.y=.545;dau.add(bongGlow);
 dau.userData.bongDen=bongDen;
 const tay={},chan={};
 for(const[ten,sx]of[['T',-1],['P',1]]){
  const vai2=new THREE.Group();vai2.position.set(sx*.3,.3,0);than.add(vai2);
  vai2.add(sph(.095,vo,0,0,0));
  const tren=new THREE.Mesh(new THREE.CapsuleGeometry(.062,.17,3,9),vo);
  tren.position.y=-.15;tren.castShadow=true;vai2.add(tren);
  const khuyu=new THREE.Group();khuyu.position.y=-.27;vai2.add(khuyu);
  khuyu.add(sph(.06,xam,0,0,0));
  const duoi=new THREE.Mesh(new THREE.CapsuleGeometry(.055,.15,3,9),trang);
  duoi.position.y=-.13;duoi.castShadow=true;khuyu.add(duoi);
  khuyu.add(sph(.078,trang,0,-.27,0));
  const cam=new THREE.Group();cam.position.y=-.29;khuyu.add(cam);
  tay[ten]={vai:vai2,khuyu,cam};
  const hong=new THREE.Group();hong.position.set(sx*.13,.44,0);g.add(hong);
  const dui=new THREE.Mesh(new THREE.CapsuleGeometry(.075,.13,3,9),xam);
  dui.position.y=-.12;dui.castShadow=true;hong.add(dui);
  const goi=new THREE.Group();goi.position.y=-.24;hong.add(goi);
  const cang=new THREE.Mesh(new THREE.CapsuleGeometry(.06,.12,3,9),trang);
  cang.position.y=-.1;cang.castShadow=true;goi.add(cang);
  const giay=sph(.095,vo,0,-.2,.045);giay.scale.set(1,.55,1.45);goi.add(giay);
  chan[ten]={hong,goi};
 }
 const ao2=contactShadow(.85,.85,.55);g.add(ao2);
 g.userData={d,than,dau,tay,chan,ao:ao2,camDo:null,doDangCam:''};
 return g;
}
function taoRoblox(vai,d){ // nhân vật khối vuông cinematic: đầu/hộp tay chân rõ nét
 const g=new THREE.Group();
 const da=M(0xf2c14e,.72); // da vàng khối vuông
 const giap=d.hiepSi?M(0x5a6a7e,.42,{metalness:.72,envMapIntensity:1.15}):M(0x4a2a72,.85);
 const giapSang=d.hiepSi?M(0x9ab0c4,.3,{metalness:.85,envMapIntensity:1.35}):M(0x6e3fa0,.85);
 const quanM=d.hiepSi?M(0x37424f,.6,{metalness:.4}):M(0x35204f,.9);
 const than=new THREE.Group();than.position.y=.86;g.add(than);
 const bung=box(.64,.68,.36,giap,0,.34,0);than.add(bung);
 than.add(box(.5,.52,.07,giapSang,0,.38,.2)); // giáp ngực / áo choàng trước
 than.add(box(.66,.13,.38,M(0x2c2016,.8),0,.03,0)); // thắt lưng
 than.add(box(.17,.11,.05,M(0xd8a83c,.4,{metalness:.8}),0,.03,.21));
 if(d.hiepSi){const ngocNho=new THREE.Mesh(new THREE.OctahedronGeometry(.09,0),
   new THREE.MeshStandardMaterial({color:0x7df2ff,emissive:0x22c8e8,emissiveIntensity:1.6}));
  ngocNho.position.set(0,.5,.26);than.add(ngocNho);
  const aoChoang=box(.6,.95,.05,M(0x7a1f2e,.92),0,.12,-.24);aoChoang.rotation.x=.1;than.add(aoChoang)}
 if(d.phuThuy){const vay=cyl(.34,.56,.72,giap,0,-.3,0,4);vay.rotation.y=Math.PI/4;than.add(vay);
  const saoNho=new THREE.Mesh(new THREE.OctahedronGeometry(.085,0),
   new THREE.MeshStandardMaterial({color:0xffd94a,emissive:0xffb820,emissiveIntensity:1.5}));
  saoNho.position.set(0,.48,.26);than.add(saoNho)}
 const dau=new THREE.Group();dau.position.y=.72;than.add(dau);
 dau.add(box(.54,.5,.48,da,0,.25,0));
 const den=M(0x1a1410,.6);
 for(const sx of[-1,1]){dau.add(box(.075,.13,.03,den,sx*.13,.3,.245));
  dau.add(box(.13,.035,.03,den,sx*.13,.42,.245))}
 const mieng=box(.16,.035,.03,M(0x8a4a2c,.7),0,.12,.245);dau.add(mieng);
 dau.userData.mieng=mieng;
 if(d.hiepSi){dau.add(box(.6,.3,.54,giapSang,0,.55,0)); // mũ giáp khối
  dau.add(box(.6,.09,.54,giap,0,.42,0));
  dau.add(box(.1,.34,.06,giapSang,0,.24,.26)); // sống mũi giáp
  const long=box(.12,.34,.62,M(0xc8202c,.9),0,.82,-.08);long.rotation.x=-.35;dau.add(long)}
 else if(d.phuThuy){for(const sx of[-1,1])
   dau.add(box(.14,.62,.5,M(0x7a4ae0,.9),sx*.34,.12,-.02)); // tóc tím hai bên
  dau.add(box(.56,.6,.12,M(0x7a4ae0,.9),0,.14,-.28));
  const vanh=cyl(.5,.52,.055,M(0x35204f,.9),0,.54,0,18);dau.add(vanh);
  const chom=cone(.36,.72,M(0x4a2a72,.9),.05,.92,0,14);chom.rotation.z=-.18;dau.add(chom);
  dau.add(cyl(.37,.38,.1,M(0xd8a83c,.5,{metalness:.6}),0,.6,0,18))}
 else dau.add(box(.56,.16,.5,M(d.toc,.92),0,.54,0));
 const tay={},chan={};
 for(const[ten,sx]of[['T',-1],['P',1]]){
  const vai2=new THREE.Group();vai2.position.set(sx*.42,.6,0);than.add(vai2);
  vai2.add(box(.24,.2,.28,giapSang,0,.02,0)); // cầu vai khối
  vai2.add(box(.21,.42,.23,giap,0,-.24,0));
  const khuyu=new THREE.Group();khuyu.position.y=-.46;vai2.add(khuyu);
  khuyu.add(box(.19,.38,.21,d.hiepSi?giapSang:da,0,-.18,0));
  khuyu.add(box(.2,.17,.21,da,0,-.44,0)); // bàn tay khối
  const cam=new THREE.Group();cam.position.y=-.5;khuyu.add(cam);
  tay[ten]={vai:vai2,khuyu,cam};
  const hong=new THREE.Group();hong.position.set(sx*.17,.86,0);g.add(hong);
  hong.add(box(.26,.44,.28,quanM,0,-.22,0));
  const goi=new THREE.Group();goi.position.y=-.46;hong.add(goi);
  goi.add(box(.24,.4,.26,d.hiepSi?giap:quanM,0,-.19,0));
  goi.add(box(.26,.13,.4,M(0x2c2016,.85),0,-.42,.06)); // ủng khối
  chan[ten]={hong,goi};
 }
 const ao2=contactShadow(1,1,.6);g.add(ao2);
 g.scale.setScalar(d.cao/1.86);
 g.userData={d,than,dau,tay,chan,ao:ao2,camDo:null,doDangCam:''};
 return g;
}
function taoNhanVat(vai){
 const d=dangNhanVat(vai),s=d.cao/1.7,g=new THREE.Group();
 if(d.loaiNv==='robot')return taoRobot(vai,d);
 if(d.loaiNv==='roblox')return taoRoblox(vai,d);
 const aoM=M(d.ao,.92),quanM=M(d.quan,.95),daM=M(d.da,.75),tocM=M(d.toc,.95);
 const than=new THREE.Group();than.position.y=.86*s;g.add(than);
 const bung=new THREE.Mesh(new THREE.CapsuleGeometry(.185*s,.36*s,4,12),aoM);
 bung.position.y=.3*s;bung.castShadow=true;than.add(bung);
 if(d.khan){const kh=box(.3*s,.34*s,.04,M(0xc8202c,.85),0,.42*s,.2*s);kh.rotation.x=.15;than.add(kh)}
 const dau=new THREE.Group();dau.position.y=.78*s;than.add(dau);
 const mat=sph(.175*s,daM,0,.11*s,0);dau.add(mat);
 for(const sx of[-1,1]){const tai=sph(.045*s,daM,sx*.16*s,.1*s,0);dau.add(tai);
  const mat2=sph(.022*s,M(0x1a1410,.5),sx*.06*s,.13*s,.15*s);dau.add(mat2);
  const may=box(.055*s,.014*s,.01,tocM,sx*.06*s,.185*s,.158*s);dau.add(may);
  dau.userData[sx<0?'mayT':'mayP']=may}
 const mui=sph(.028*s,daM,0,.07*s,.165*s);dau.add(mui);
 const mieng=box(.07*s,.016*s,.012,M(0x9c4a3c,.7),0,-.005*s,.155*s);dau.add(mieng);
 dau.userData.mieng=mieng;
 if(d.kieuToc==='bui'){const toc=sph(.17*s,tocM,0,.17*s,-.03*s);toc.scale.y=.82;dau.add(toc);
  dau.add(sph(.085*s,tocM,0,.3*s,-.13*s))}
 else if(d.kieuToc==='dai'){const toc=sph(.175*s,tocM,0,.16*s,-.04*s);toc.scale.y=.9;dau.add(toc);
  const sau=box(.3*s,.62*s,.09*s,tocM,0,-.18*s,-.15*s);dau.add(sau)}
 else{const toc=sph(.17*s,tocM,0,.175*s,-.025*s);toc.scale.y=.78;dau.add(toc)}
 if(d.mu==='non'||boDau(vai.doCu||'').includes('non la'))
  dau.add(cone(.36*s,.17*s,M(0xd8bd7e,1),0,.27*s,0,16));
 if(d.mu==='coi'){const mu=sph(.19*s,M(0x4a5a3a,.8),0,.18*s,0);mu.scale.y=.62;dau.add(mu)}
 if(d.mu==='vuong'){dau.add(cyl(.15*s,.17*s,.16*s,M(0xd8a83c,.4,{metalness:.6}),0,.3*s,0,10))}
 const tay={},chan={};
 for(const[ten,sx]of[['T',-1],['P',1]]){
  const vai2=new THREE.Group();vai2.position.set(sx*.26*s,.52*s,0);than.add(vai2);
  const tren=new THREE.Mesh(new THREE.CapsuleGeometry(.07*s,.3*s,3,9),aoM);
  tren.position.y=-.2*s;tren.castShadow=true;vai2.add(tren);
  const khuyu=new THREE.Group();khuyu.position.y=-.4*s;vai2.add(khuyu);
  const duoi=new THREE.Mesh(new THREE.CapsuleGeometry(.058*s,.28*s,3,9),daM);
  duoi.position.y=-.18*s;duoi.castShadow=true;khuyu.add(duoi);
  const banTay=sph(.065*s,daM,0,-.38*s,0);khuyu.add(banTay);
  const cam=new THREE.Group();cam.position.y=-.4*s;khuyu.add(cam);
  tay[ten]={vai:vai2,khuyu,cam};
  const hong=new THREE.Group();hong.position.set(sx*.11*s,.86*s,0);g.add(hong);
  const dui=new THREE.Mesh(new THREE.CapsuleGeometry(.09*s,.34*s,3,9),quanM);
  dui.position.y=-.24*s;dui.castShadow=true;hong.add(dui);
  const goi=new THREE.Group();goi.position.y=-.46*s;hong.add(goi);
  const cang=new THREE.Mesh(new THREE.CapsuleGeometry(.07*s,.32*s,3,9),quanM);
  cang.position.y=-.2*s;cang.castShadow=true;goi.add(cang);
  const giay=box(.11*s,.06*s,.24*s,M(0x3a3230,.9),0,-.42*s,.05*s);goi.add(giay);
  chan[ten]={hong,goi};
 }
 const ao2=contactShadow(.95*s,.95*s,.55);g.add(ao2);
 g.userData={d,than,dau,tay,chan,ao:ao2,camDo:null,doDangCam:''};
 return g;
}
function camDoCu(nv,ten){
 if(nv.userData.doDangCam===ten)return;
 if(nv.userData.camDo){nv.userData.tay.P.cam.remove(nv.userData.camDo);nv.userData.camDo=null}
 nv.userData.doDangCam=ten||'';
 if(!ten)return;
 const doCu=dungDoCu(ten),s=nv.userData.d.cao/1.7;
 const khoi=nv.userData.d.loaiNv==='roblox';
 doCu.scale.setScalar(khoi?(ten==='kiem'?1.42:1.12):.85*s);
 if(ten==='kiem'){doCu.rotation.x=-.12;doCu.position.y=-.02}
 else if(ten==='den cam'){doCu.rotation.x=0;doCu.position.y=-.04}
 else{doCu.rotation.x=.5;doCu.position.y=-.05}
 nv.userData.tay.P.cam.add(doCu);nv.userData.camDo=doCu;
}
function bieuCam(nv,loai,t,noi){
 const dau=nv.userData.dau,mieng=dau.userData.mieng;
 let rong=.07,cao=.016,goc=0;
 if(loai==='vui'||loai==='cuoi'){rong=.1;cao=.035}
 else if(loai==='buon'||loai==='khoc'){rong=.055;goc=.5}
 else if(loai==='gian'){rong=.05;cao=.01}
 else if(loai==='ngac'){rong=.045;cao=.06}
 if(noi){cao=Math.max(cao,.02+Math.abs(Math.sin(t*13))*.045);rong*=.9}
 const s=nv.userData.d.cao/1.7;
 if(mieng){mieng.scale.set(rong/.07,cao/.016,1);mieng.rotation.z=goc}
 if(dau.userData.mayT&&dau.userData.mayP){
  dau.userData.mayT.rotation.z=loai==='gian'?-.55:loai==='ngac'?.3:loai==='buon'?.4:0;
  dau.userData.mayP.rotation.z=loai==='gian'?.55:loai==='ngac'?.3:loai==='buon'?-.4:0;
  dau.userData.mayT.position.y=(loai==='ngac'?.21:.185)*s;
  dau.userData.mayP.position.y=(loai==='ngac'?.21:.185)*s}
}
function tuThe(nv,kieu,t,ph=0,noi=false){
 const u=nv.userData,s=u.d.cao/1.7;
 const dung={tayT:[.12,0,.18],tayP:[-.12,0,-.18],khT:-.25,khP:-.25,
  chanT:0,chanP:0,goiT:.06,goiP:.06,thanX:u.d.tuoi==='gia'?.16:0,thanY:0,dauX:0,dauY:0,nhay:0};
 let p={...dung};
 if(kieu==='di'||kieu==='chay'){const f=kieu==='chay'?9.5:6.2,a=kieu==='chay'?.85:.55;
  const sw=Math.sin(t*f+ph);
  p.chanT=sw*a;p.chanP=-sw*a;p.goiT=Math.max(0,-sw)*a*1.1+.1;p.goiP=Math.max(0,sw)*a*1.1+.1;
  p.tayT=[-sw*a*.8,0,.15];p.tayP=[sw*a*.8,0,-.15];p.khT=p.khP=-.7;
  p.thanX+=kieu==='chay'?.22:.08;p.nhay=Math.abs(Math.cos(t*f+ph))*(kieu==='chay'?.09:.035)}
 else if(kieu==='ngoi'){p.chanT=p.chanP=-1.45;p.goiT=p.goiP=1.5;p.thanX=.08;
  p.tayT=[-.55,0,.25];p.tayP=[-.55,0,-.25];p.khT=p.khP=-.5;p.nhay=-.42*s}
 else if(kieu==='vay'){p.tayP=[-2.6,0,-.35];p.khP=-.25+Math.sin(t*9+ph)*.55;p.dauY=.2}
 else if(kieu==='chi'){p.tayP=[-1.5,0,-.1];p.khP=-.05;p.dauY=.15}
 else if(kieu==='cam'){p.tayP=[-.85,0,-.2];p.khP=-.55;p.tayT=[-.5,0,.3];p.khT=-.8}
 else if(kieu==='an'){p.tayT=[-.8,0,.35];p.khT=-1.15;p.tayP=[-.9+Math.sin(t*3.4+ph)*.28,0,-.25];
  p.khP=-1.5+Math.sin(t*3.4+ph)*.4;p.dauX=.28;p.chanT=p.chanP=-1.45;p.goiT=p.goiP=1.5;p.nhay=-.42*s}
 else if(kieu==='cui'){p.thanX=.55;p.dauX=.3;p.tayT=[-.3,0,.2];p.tayP=[-.3,0,-.2]}
 else if(kieu==='nhay'){p.nhay=Math.abs(Math.sin(t*6+ph))*.34;
  p.tayT=[-2.8,0,.5];p.tayP=[-2.8,0,-.5];p.chanT=.4;p.chanP=-.4;p.goiT=.8;p.goiP=.8}
 else if(kieu==='nhay_ra'){p.tayT=[-2.9,0,.75];p.tayP=[-2.9,0,-.75];
  p.khT=p.khP=-.2;p.chanT=.75;p.chanP=-.55;p.goiT=1.25;p.goiP=1.05;p.thanX=-.12}
 else if(kieu==='xoay'){p.tayT=[-.25,0,1.5];p.tayP=[-.25,0,-1.5];p.khT=p.khP=-.08;
  p.nhay=Math.abs(Math.sin(t*7+ph))*.07;p.dauX=-.12}
 else if(kieu==='treo'){const leo=Math.sin(t*7.5+ph);
  p.tayT=[-2.7+leo*.55,0,.3];p.tayP=[-2.7-leo*.55,0,-.3];p.khT=-.7+leo*.4;p.khP=-.7-leo*.4;
  p.chanT=-.85+leo*.5;p.chanP=-.85-leo*.5;p.goiT=1.35;p.goiP=1.35;p.thanX=.3}
 else if(kieu==='rut_kiem'){const f2=Math.min(1,Math.max(0,(t%3)/.9));
  p.tayP=[-.4-f2*2.25,0,-.3];p.khP=-.35;p.tayT=[.35,0,.55];p.khT=-.5;
  p.chanT=.34;p.chanP=-.34;p.goiT=.42;p.goiP=.42;p.thanX=.1;p.thanY=-.24;p.dauY=.2}
 else if(kieu==='chem'){const chem=Math.sin(t*8.6+ph);
  p.tayP=[-1.75+chem*1.45,0,-.35+chem*.3];p.khP=-.3-Math.max(0,chem)*.5;
  p.tayT=[.55-chem*.4,0,.65];p.khT=-.65;
  p.chanT=Math.sin(t*9.5+ph)*.8;p.chanP=-Math.sin(t*9.5+ph)*.8;
  p.goiT=.75;p.goiP=.75;p.thanX=.3;p.thanY=chem*.34;p.nhay=Math.abs(Math.cos(t*9.5+ph))*.07}
 else if(kieu==='di_kiem'){const sw=Math.sin(t*6.4+ph);
  p.chanT=sw*.62;p.chanP=-sw*.62;p.goiT=Math.max(0,-sw)*.7+.1;p.goiP=Math.max(0,sw)*.7+.1;
  p.tayP=[-2.55,0,-.3];p.khP=-.22;p.tayT=[-sw*.5,0,.35];p.khT=-.6;
  p.thanX=.14;p.nhay=Math.abs(Math.cos(t*6.4+ph))*.045}
 else if(kieu==='gio_den'){p.tayP=[-2.95,0,-.22];p.khP=-.12;
  p.tayT=[-.5,0,.5];p.khT=-.75;p.dauX=-.24;p.thanX=-.06;
  p.chanT=.16;p.chanP=-.16;p.goiT=.24;p.goiP=.24}
 else if(kieu==='run'){const r2=Math.sin(t*27+ph)*.05;
  p.tayP=[-.95,0,-.25+r2];p.khP=-.6;p.tayT=[-.55,0,.45];p.khT=-1.05;
  p.thanX=.16;p.dauX=.14;p.chanT=.2;p.chanP=-.2}
 else if(noi){p.tayT=[-.45+Math.sin(t*2.6+ph)*.22,0,.42];
  p.tayP=[-.45+Math.cos(t*2.3+ph)*.22,0,-.42];p.khT=-.9;p.khP=-.9;
  p.dauX=Math.sin(t*3.1+ph)*.05;p.thanY=Math.sin(t*1.7+ph)*.06}
 u.tay.T.vai.rotation.set(p.tayT[0],p.tayT[1],p.tayT[2]);
 u.tay.P.vai.rotation.set(p.tayP[0],p.tayP[1],p.tayP[2]);
 u.tay.T.khuyu.rotation.x=p.khT;u.tay.P.khuyu.rotation.x=p.khP;
 u.chan.T.hong.rotation.x=p.chanT;u.chan.P.hong.rotation.x=p.chanP;
 u.chan.T.goi.rotation.x=p.goiT;u.chan.P.goi.rotation.x=p.goiP;
 u.than.rotation.x=p.thanX;u.than.rotation.y=p.thanY;
 u.dau.rotation.x=p.dauX;u.dau.rotation.y=p.dauY;
 nv.position.y=p.nhay;
}
/* ---------- dòng thời gian: cảnh -> từng dòng thoại/hành động ---------- */
function phanTichHanhDong(hd,loi){
 const t=boDau((hd||'')+' '+(loi||'')),h=boDau(hd||''),
  a={kieu:'dung',bieuCam:'',doCu:'',dich:''};
 if(/cuoi|vui|mung|hanh phuc/.test(t))a.bieuCam='vui';
 if(/buon|khoc|nuoc mat|that vong/.test(t))a.bieuCam='buon';
 if(/gian|tuc|quat|hen/.test(t))a.bieuCam='gian';
 if(/ngac nhien|sung sot|tro mat|o len|hot hoang|run|so hai/.test(t))a.bieuCam='ngac';
 // hành động đặc biệt đọc từ phần trong ngoặc (không đọc lời thoại, tránh cầm nhầm đồ)
 if(/nhay ra|buoc ra khoi tranh|ra khoi tranh|nhay khoi tranh/.test(h))a.kieu='nhay_ra';
 else if(/xoay|quay mot vong|quay tron/.test(h))a.kieu='xoay';
 else if(/treo|leo cay|nhay len cay|hai oi/.test(h))a.kieu='treo';
 else if(/rut kiem|tuot kiem/.test(h)){a.kieu='rut_kiem';a.doCu='kiem'}
 else if(/chem|vung kiem|dau kiem/.test(h)){a.kieu='chem';a.doCu='kiem';a.dich='quai'}
 else if(/gio den|thap den|nang den|dua den len/.test(h)){a.kieu='gio_den';a.doCu='den cam'}
 else if(/gio kiem|nang kiem/.test(h)){a.kieu='di_kiem';a.doCu='kiem'}
 else if(/cam den/.test(h)){a.kieu=/run|so/.test(h)?'run':'cam';a.doCu='den cam'}
 else if(/vay tay|vay chao/.test(t))a.kieu='vay';
 else if(/chi tay|chi ra|chi vao/.test(t))a.kieu='chi';
 else if(/cui dau|cui chao|le phep/.test(t))a.kieu='cui';
 else if(/nhay|nhay len/.test(t))a.kieu='nhay';
 else if(/\ban\b|an com|an chao|uong/.test(boDau(hd||'')))a.kieu='an';
 else if(/ngoi/.test(t))a.kieu='ngoi';
 else if(/chay/.test(t))a.kieu='chay';
 else if(/\bdi\b|buoc|toi |ra |vao |den |tro ve|di hoc|len |xuong /.test(t))a.kieu='di';
 else if(/cam|be |bưng|bung|giu|xach|deo|doi non|chong gay/.test(t))a.kieu='cam';
 if(!a.doCu)for(const k of DO_CAM_DUOC)if(k!=='kiem'&&k!=='den cam'
   &&new RegExp('(^| )'+k+'( |$)').test(t)){a.doCu=k;break}
 const dich=t.match(/(?:di|chay|buoc|toi|ra|vao|den|ve)\s+(?:toi\s+|ra\s+|vao\s+|den\s+)?(san|ban|ghe|chau|ao|cua|nha|bep|cay|oi|xe|cho|gian|truong|bien|thuyen|dong|cong|tranh|gieng|ngoc|quai|trong|co|giuong|tivi|rung|suoi|da|bo|luoi|ganh)/);
 if(dich&&!a.dich)a.dich=dich[1]==='oi'?'cay':dich[1];
 if(/di hoc|di cho|ra ve|tro ve|di ra ngoai/.test(t))a.dich=a.dich||'cua';
 return a;
}
let dongThoiGian=[],tongThoiLuong=10;
function dungDongThoiGian(){
 dongThoiGian=[];let t=.4,ciCau=0;
 kb.canh.forEach((c,ci)=>{
  const batDauCanh=t;
  c.dong.forEach((d,di)=>{
   let dur;
   if(d.loai==='thoai'||d.loai==='ke'){
    dur=(opts.thoiLuongCau&&opts.thoiLuongCau[ciCau]!=null)
     ?opts.thoiLuongCau[ciCau]:Math.max(1.6,d.loi.split(/\s+/).length/3.4+.5);
    ciCau++;
   }else dur=d.loai==='tieng'?1.3:1.9;
   const hanh=phanTichHanhDong(d.hanhDong,d.loi);
   // robot ở vườn "nhảy lên" sau lời mời trèo cây = trèo lên cây ổi thật
   if(hanh.kieu==='nhay'&&/vuon/.test(boDau(c.moTa))
    &&/robot/.test(boDau((kb.vai[d.ai]||{}).vaiTro||'')))hanh.kieu='treo';
   dongThoiGian.push({ci,di,t0:t,t1:t+dur,dur,...d,hanh});
   t+=dur;
  });
  if(!c.dong.length){dongThoiGian.push({ci,di:-1,t0:t,t1:t+2.4,dur:2.4,loai:'canh',ai:'',loi:c.moTa,hanhDong:'',hanh:phanTichHanhDong('','')});t+=2.4}
  t+=.45; // nghỉ chuyển cảnh
 });
 tongThoiLuong=Math.max(6,t+.6);
}
dungDongThoiGian();
/* ---------- dựng cảnh hiện tại + nhân vật ---------- */
let nhomCanh=null,canhHien=-1,nhanVat={},diem={},hat=null,hatSeed=[],tiaNang=null;
let loaiCanhHien='lang_que',canhAnim=null;
const SLOT=[[-1.7,0],[1.7,0],[-3.4,-.6],[3.4,-.6],[0,-1.4],[-2.4,1.3],[2.4,1.3],[0,1.8]];
function xoaNhom(g){g.traverse(o=>{if(o.geometry)o.geometry.dispose();
 if(o.material&&o.material.map&&o.material.map.isCanvasTexture&&o.userData.bang)o.material.map.dispose()});
 scene.remove(g)}
function dungCanh(ci){
 if(ci===canhHien&&nhomCanh)return;
 canhHien=ci;nuocMesh=[];
 if(nhomCanh)xoaNhom(nhomCanh);
 nhomCanh=new THREE.Group();diem={};nhanVat={};
 const c=kb.canh[ci];
 let loai=loaiCanh(c.moTa);const tg=thoiGianCanh(c.moTa);
 if(THE_LOAI==='nv3d_nen2d')loai=/vuon/.test(boDau(c.moTa))?'vuon_oi':'san_tranh';
 loaiCanhHien=loai;
 if(loai==='pho')CANH_DUNG.pho(nhomCanh,diem,tg==='dem');
 else if(loai==='bep'||loai==='phong_ngu'||loai==='trong_nha')CANH_DUNG.trong_nha(nhomCanh,diem,loai);
 else(CANH_DUNG[loai]||CANH_DUNG.lang_que)(nhomCanh,diem);
 canhAnim=nhomCanh.userData.anim||null;
 if(mayQuayTai)mayQuayTai.pos=null; // cắt cảnh: máy quay đặt lại, không lia xuyên cảnh
 // đạo cụ nhắc trong kịch bản mà cảnh chưa có: tự dựng thêm đúng tên
 const daCo=new Set(Object.keys(diem));
 let themX=-5.2;
 for(const d of c.dong){
  const a=phanTichHanhDong(d.hanhDong,'');
  if(a.doCu&&!DO_CAM_DUOC.includes(a.doCu))continue;
  const t=boDau(d.hanhDong||'');
  for(const k of['ban','ghe','chau','xe may','xe dap','thuyen','trong','quang ganh','luoi','noi'])
   if(t.includes(k)&&!daCo.has(k.split(' ')[0])){
    const dc=dungDoCu(k);dc.position.set(themX,0,-2.2);nhomCanh.add(dc);
    diem[k.split(' ')[0]]=[themX,0,-1.4];daCo.add(k.split(' ')[0]);themX+=2.6;
   }
 }
 // ánh sáng theo thời gian cảnh
 const dem=tg==='dem',chieu=tg==='chieu',mua=/mua/.test(boDau(c.moTa));
 if(dem){skyUni.top.value.set(0x101c3e);skyUni.mid.value.set(0x3a2c56);skyUni.bot.value.set(0x8a4a3a);
  sun.intensity=.55;sun.color.set(0x9ab8e8);hemi.intensity=.38;hemi.color.set(0x46589e);
  scene.fog.color.set(0x2c2440);denPhu.intensity=26;denPhu.color.set(0xffc98a)}
 else if(chieu){skyUni.top.value.set(0x3d6fb4);skyUni.mid.value.set(0xc9a0b8);skyUni.bot.value.set(0xf2a65a);
  sun.intensity=1.9;sun.color.set(0xffb070);hemi.intensity=.62;scene.fog.color.set(0xe8c9a8);
  denPhu.intensity=loai==='trong_nha'||loai==='bep'?14:0}
 else{skyUni.top.value.set(0x3d6fb4);skyUni.mid.value.set(0x9fc3e8);skyUni.bot.value.set(0xf2e2c0);
  sun.intensity=2.3;sun.color.set(0xfff2dd);hemi.intensity=.8;scene.fog.color.set(0xcfe0ea);
  denPhu.intensity=(loai==='trong_nha'||loai==='bep'||loai==='phong_ngu'||loai==='van_phong')?16:0}
 if(mua){skyUni.top.value.set(0x4a5a6e);skyUni.mid.value.set(0x7a8a9c);skyUni.bot.value.set(0xa8b4bc);
  sun.intensity=1.1;scene.fog.color.set(0x9aa8b4)}
 sun.position.set(-14,tg==='trua'?26:16,-16);
 scene.fog.near=38;scene.fog.far=120;
 if(loai==='lau_dai'||loai==='dai_sanh'){ // đêm sương cinematic: trăng xanh + đuốc ấm
  skyUni.top.value.set(0x0a1230);skyUni.mid.value.set(0x1e2c54);skyUni.bot.value.set(0x45406a);
  sun.intensity=.85;sun.color.set(0xaac4ff);sun.position.set(16,22,-10);
  hemi.intensity=loai==='dai_sanh'?.25:.34;hemi.color.set(0x5468a8);scene.fog.color.set(0x161e36);
  scene.fog.near=16;scene.fog.far=72;
  denPhu.intensity=loai==='lau_dai'?20:12;denPhu.color.set(0xffb45e);
  denPhu.position.set(0,3.4,loai==='lau_dai'?-5.5:-2)}
 else if(loai==='san_tranh'){sun.intensity=2.55;sun.color.set(0xfff0d0);
  sun.position.set(-16,19,-8);hemi.intensity=.85;scene.fog.color.set(0xd8ecf4);
  denPhu.intensity=0}
 else if(loai==='vuon_oi'){skyUni.top.value.set(0x4a7ab8);skyUni.mid.value.set(0xd8b8c4);
  skyUni.bot.value.set(0xf2c98a);sun.intensity=2.15;sun.color.set(0xffc98a);
  sun.position.set(17,13,-9);hemi.intensity=.72;scene.fog.color.set(0xf2dcb4);
  denPhu.intensity=0}
 // nhân vật có mặt
 c.coMat.forEach((ten,i)=>{
  const vai=kb.vai[ten]||{ten,vaiTro:ten};
  const nv=taoNhanVat(vai);
  const slot0=SLOT[i%SLOT.length];
  const slot=THE_LOAI?[slot0[0]*.72,slot0[1]]:slot0;
  nv.position.set(slot[0],0,slot[1]);
  nv.rotation.y=i%2?-0.35:0.35;
  nv.userData.ten=ten;nv.userData.slot=slot;nv.userData.ph=hash(ten)*6.28;
  if(vai.doCu)camDoCu(nv,vai.doCu);
  nhomCanh.add(nv);nhanVat[ten]=nv;
 });
 // hạt: mưa / đom đóm đêm / bụi nắng / lá rơi
 const HN=opts.chatLuong==='thap'?160:340;
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(HN*3),3));
 const[pc,pg]=cnv(64,64),gr=pg.createRadialGradient(32,32,2,32,32,30);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');
 pg.fillStyle=gr;pg.fillRect(0,0,64,64);
 const laRoi=loai==='san_tranh'||loai==='vuon_oi';
 const buiSuong=loai==='lau_dai'||loai==='dai_sanh';
 hat=new THREE.Points(geo,new THREE.PointsMaterial({size:mua?.07:laRoi?.15:.1,map:tex(pc),transparent:true,
  opacity:mua?.55:laRoi?.9:buiSuong?.4:.7,
  color:laRoi?0x8fbf4e:buiSuong?0xaec6e8:dem?0xffe9a0:mua?0xcfe6ff:0xfff2cc,depthWrite:false,
  blending:laRoi?THREE.NormalBlending:THREE.AdditiveBlending}));
 hat.frustumCulled=false;hat.userData={mua,dem,laRoi,buiSuong};
 hatSeed=Array.from({length:HN},()=>rnd());
 nhomCanh.add(hat);
 // tia nắng volumetric
 tiaNang=new THREE.Group();
 const[sc2,sg2]=cnv(64,256),lg=sg2.createLinearGradient(0,0,0,256);
 lg.addColorStop(0,'rgba(255,230,170,0)');lg.addColorStop(.4,'rgba(255,230,170,.5)');
 lg.addColorStop(1,'rgba(255,230,170,0)');sg2.fillStyle=lg;sg2.fillRect(0,0,64,256);
 const shaftT=tex(sc2);
 for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(R(.8,1.6),11),
   new THREE.MeshBasicMaterial({map:shaftT,transparent:true,opacity:dem?.06:.14,depthWrite:false,
    blending:THREE.AdditiveBlending,side:THREE.DoubleSide,color:0xffe0a8}));
  m.position.set(R(-6,4),4.6,R(-7,-1));m.rotation.z=.55;m.renderOrder=6;tiaNang.add(m)}
 nhomCanh.add(tiaNang);
 scene.add(nhomCanh);
 renderer.shadowMap.needsUpdate=true;
 apKyThuat();
}
function apKyThuat(){
 const k=opts.kyThuat;
 if(diaMat){diaMat.map=k.noise?diaMat.userData.map0||diaMat.map:null;
  if(k.noise&&diaMat.userData.map0)diaMat.map=diaMat.userData.map0;
  if(!diaMat.userData.map0)diaMat.userData.map0=diaMat.map;
  diaMat.color.set(k.noise?0xffffff:0x8a8d90);
  diaMat.normalMap=k.normal?norTex:null;
  diaMat.roughnessMap=k.roughness?rghTex:null;
  diaMat.roughness=k.roughness?1:.95;diaMat.needsUpdate=true}
 scene.environment=k.hdri?scene.userData.env:null;
 scene.background=k.hdri?null:new THREE.Color(0x9aa0a4);
 sun.castShadow=k.shadow;
 reflUni.uOn.value=k.reflection?1:0;
 for(const lm of leafMats)lm.emissiveIntensity=k.sss?.34:.05;
 if(hat)hat.visible=k.particles;
 if(tiaNang)tiaNang.visible=k.volumetric;
 if(nhomCanh)nhomCanh.traverse(o=>{if(o.userData&&o.userData.ao)o.visible=k.ao;
  if(o.userData&&o.userData.bang)o.material.emissiveIntensity=k.hdri?.55:.12});
 renderer.toneMapping=k.grading?THREE.ACESFilmicToneMapping:THREE.NoToneMapping;
 renderer.toneMappingExposure=k.grading?1.1:1;
}
/* ---------- vị trí nhân vật theo dòng thời gian ---------- */
function viTriTai(ten,t){
 const seg=dongThoiGian.find(s=>s.ci===canhHien&&t>=s.t0&&t<s.t1)
  ||dongThoiGian.filter(s=>s.ci===canhHien).pop();
 const nv=nhanVat[ten];if(!nv)return null;
 let pos=new THREE.Vector3(...nv.userData.slot,0).setY(0);
 pos.set(nv.userData.slot[0],0,nv.userData.slot[1]);
 // đi qua các dòng trước trong cảnh: đích của dòng trước thành điểm bắt đầu dòng sau
 for(const s of dongThoiGian){
  if(s.ci!==canhHien||s.t0>t)continue;
  if(s.ai!==ten)continue;
  const dich=s.hanh.dich&&diem[s.hanh.dich]
   ?new THREE.Vector3(diem[s.hanh.dich][0]+(hash(ten)-.5)*1.2,0,diem[s.hanh.dich][2]+.55):null;
  if(!dich)continue;
  if(t>=s.t1)pos.copy(dich);
  else if(t>=s.t0){const f=Math.min(1,(t-s.t0)/Math.max(.6,s.dur*(s.hanh.kieu==='chem'?.5:.82)));
   const e=f*f*(3-2*f);pos.lerp(dich,e);return{pos,dangDi:f<1,seg:s}}
 }
 return{pos,dangDi:false,seg};
}
let khungHien=null;
function theGioiTai(t){
 const seg=dongThoiGian.find(s=>t>=s.t0&&t<s.t1)||dongThoiGian[dongThoiGian.length-1];
 if(!seg)return;
 dungCanh(seg.ci);khungHien=seg;
 const nguoiNoi=seg.ai;
 const segF=Math.min(1,Math.max(0,(t-seg.t0)/Math.max(.01,seg.dur)));
 const nhaySeg=dongThoiGian.find(s=>s.ci===seg.ci&&s.hanh.kieu==='nhay_ra');
 for(const[ten,nv]of Object.entries(nhanVat)){
  const vt=viTriTai(ten,t);if(!vt)continue;
  nv.position.x=vt.pos.x;nv.position.z=vt.pos.z;
  const laNguoiNoi=ten===nguoiNoi&&seg.loai!=='ke';
  const laRobot=nv.userData.d.loaiNv==='robot';
  // robot còn trong tranh: ẩn bản 3D, chỉ thấy bản phẳng vẽ trên tường
  nv.visible=!(laRobot&&nhaySeg&&nhaySeg.ai===ten&&t<nhaySeg.t0);
  const treoSeg=dongThoiGian.find(s=>s.ci===seg.ci&&s.ai===ten&&s.hanh.kieu==='treo');
  const gioSeg=dongThoiGian.find(s=>s.ci===seg.ci&&s.ai===ten&&s.hanh.kieu==='gio_den');
  let kieu='dung';
  if(vt.dangDi)kieu=['chay','chem','di_kiem'].includes(seg.hanh.kieu)?seg.hanh.kieu:'di';
  else if(laNguoiNoi)kieu=seg.hanh.kieu;
  if(laNguoiNoi&&kieu==='nhay_ra'&&segF>=.68)kieu='vay'; // đáp xuống sân rồi vẫy tay
  if(kieu==='dung'&&gioSeg&&t>=gioSeg.t0)kieu='gio_den'; // giữ đèn giơ cao sau khi thắp
  if(treoSeg&&t>=treoSeg.t0&&t<treoSeg.t1&&segF<.35&&laNguoiNoi)kieu='chay';
  if(treoSeg&&t>=treoSeg.t1)kieu='ngoi'; // ngồi trên cành ổi
  tuThe(nv,kieu,t,nv.userData.ph,laNguoiNoi&&seg.loai==='thoai');
  bieuCam(nv,laNguoiNoi?seg.hanh.bieuCam:'',t,laNguoiNoi&&seg.loai==='thoai');
  // đạo cụ cầm bền: rút kiếm / cầm đèn rồi giữ suốt cảnh
  let doCam=laNguoiNoi?seg.hanh.doCu:'';
  for(const s of dongThoiGian)if(s.ci===seg.ci&&s.ai===ten&&s.t0<=t
   &&(s.hanh.doCu==='kiem'||s.hanh.doCu==='den cam'))doCam=s.hanh.doCu;
  if(doCam)camDoCu(nv,doCam);
  if(nv.userData.doDangCam==='den cam'&&nv.userData.camDo){
   const u=nv.userData.camDo.userData,boost=gioSeg&&t>=gioSeg.t0?1:0;
   u.sang.intensity=9+boost*17+Math.sin(t*11)*1.4;
   u.glow.material.opacity=.6+boost*.32;
   const gs=1.9+boost*1.5;u.glow.scale.set(gs,gs,1);
   u.lua.scale.y=1+Math.sin(t*13)*.16}
  if(nv.userData.doDangCam==='kiem'&&nv.userData.camDo&&nv.userData.camDo.userData.glow)
   nv.userData.camDo.userData.glow.material.opacity=
    seg.hanh.kieu==='chem'?.75:.3+Math.sin(t*3)*.08;
  // hướng mặt: người nói hướng máy quay/người nghe, người nghe nhìn người nói
  let yaw=0;
  if(laNguoiNoi){
   const khac=Object.entries(nhanVat).find(([x])=>x!==ten);
   if(khac)yaw=THREE.MathUtils.clamp(Math.atan2(khac[1].position.x-nv.position.x,khac[1].position.z-nv.position.z),-.65,.65)*.8;
  }else if(nguoiNoi&&nhanVat[nguoiNoi]){
   const nn=nhanVat[nguoiNoi];
   yaw=Math.atan2(nn.position.x-nv.position.x,nn.position.z-nv.position.z);
   nv.userData.dau.rotation.y=THREE.MathUtils.clamp(yaw-nv.rotation.y,-.8,.8);
  }
  if(laNguoiNoi||vt.dangDi){
   let dichYaw=yaw;
   if(vt.dangDi&&seg.hanh.dich&&diem[seg.hanh.dich])
    dichYaw=Math.atan2(diem[seg.hanh.dich][0]-nv.position.x,diem[seg.hanh.dich][2]-nv.position.z);
   nv.rotation.y+=(dichYaw-nv.rotation.y)*.18;
   nv.userData.dau.rotation.y*=.8;
  }
  // --- diễn đúng kịch bản: nhảy khỏi tranh / xoay vòng / trèo cây ---
  if(laRobot&&nhaySeg&&nhaySeg.ai===ten&&t>=nhaySeg.t0&&t<nhaySeg.t1){
   const f=segF,e=f*f*(3-2*f),slot=nv.userData.slot;
   nv.position.x=-3.7+(slot[0]+3.7)*e;
   nv.position.z=-5.5+(slot[1]+.25+5.5)*e;
   nv.position.y=(1-e)*1.12+Math.sin(f*Math.PI)*1.05;
   nv.rotation.y=Math.sin(f*Math.PI)*.85;
  }
  if(laNguoiNoi&&seg.hanh.kieu==='xoay')nv.rotation.y=segF*Math.PI*2;
  if(treoSeg&&t>=treoSeg.t0&&nhomCanh.userData.cayOi){
   const cay=nhomCanh.userData.cayOi,slot=nv.userData.slot;
   if(t<treoSeg.t1){
    if(segF<.35){const e=segF/.35;
     nv.position.x=slot[0]+(cay.x-slot[0])*e;
     nv.position.z=slot[1]+(cay.z+1.15-slot[1])*e;
     nv.rotation.y=Math.atan2(cay.x-nv.position.x,cay.z-nv.position.z)}
    else{const e=(segF-.35)/.65,ee=e*e*(3-2*e);
     nv.position.x=cay.x+(cay.ngoiX-cay.x)*ee;
     nv.position.z=cay.z+1.15+(cay.ngoiZ-cay.z-1.15)*ee;
     nv.position.y=cay.ngoiY*ee;
     nv.rotation.y=.5}
   }else{nv.position.set(cay.ngoiX,cay.ngoiY+.27,cay.ngoiZ);nv.rotation.y=.45}
  }
  if(kieu==='run')nv.position.x+=Math.sin(t*29+nv.userData.ph)*.013;
 }
 if(canhAnim)canhAnim(t,seg,segF);
 // cờ bay, hạt, tia nắng
 if(nhomCanh)nhomCanh.traverse(o=>{
  if(o.userData&&o.userData.co){const p=o.geometry.attributes.position,base=o.userData.base;
   for(let i=0;i<p.count;i++){const x=base[i*3];
    p.setZ(i,Math.sin(x*3.4+t*7)*.09*(x+.75))}p.needsUpdate=true}
 });
 if(hat&&hat.visible){const pa=hat.geometry.attributes.position,{mua,dem,laRoi,buiSuong}=hat.userData;
  for(let i=0;i<pa.count;i++){const s=hatSeed[i];
   if(mua){const fall=((t*1.6+s)%1);
    pa.setXYZ(i,-11+s*22,8-fall*8,-9+((s*37)%1)*15)}
   else if(laRoi){const fall=((t*.16+s)%1);
    pa.setXYZ(i,-9+s*18+Math.sin(t*1.8+s*60)*.8,5.6-fall*5.6,-8+((s*37)%1)*13)}
   else if(buiSuong){pa.setXYZ(i,Math.sin(s*80+t*.32)*9.5,
     .3+((s*13)%1)*3.4+Math.sin(t*.7+s*40)*.35,-9+((s*29)%1)*14)}
   else{pa.setXYZ(i,Math.sin(s*80+t*(dem?.5:.25))*8,
     .4+((s*13)%1)*4.6+Math.sin(t*1.4+s*40)*.3,-9+((s*29)%1)*15)}}
  pa.needsUpdate=true}
 if(tiaNang)tiaNang.children.forEach((m,i)=>{
  m.lookAt(camera.position.x,m.position.y,camera.position.z);m.rotateZ(.55);
  m.material.opacity=(opts.kyThuat.volumetric?.12:.0)+Math.sin(t*1.2+i*1.7)*.035});
 mayQuayTai(t,seg);
}
function mayQuayTai(t,seg){
 const ngang=opts.khung==='ngang';
 const f=Math.min(1,Math.max(0,(t-seg.t0)/Math.max(.01,seg.dur)));
 const ds=Object.values(nhanVat).filter(n=>n.visible);
 const nv=seg.ai&&nhanVat[seg.ai];
 const giua=ds.length?ds.reduce((a,n)=>a.add(n.position),new THREE.Vector3())
  .multiplyScalar(1/ds.length):new THREE.Vector3(0,0,0);
 const sep=ds.length>1?Math.abs(ds[0].position.x-ds[1].position.x):0;
 let camPos,nhin,toc=.055;
 const kieu=seg.hanh.kieu;
 if(seg.di<=0){ // mở cảnh cinematic: dolly-in, lâu đài góc thấp ngước tháp
  const e=f*f*(3-2*f);
  if(loaiCanhHien==='lau_dai'){
   camPos=new THREE.Vector3(6.6-e*2.2,.85+e*.55,ngang?13.6:16);
   nhin=new THREE.Vector3(-.4,3.1-e*.9,-7)}
  else if(loaiCanhHien==='dai_sanh'){
   camPos=new THREE.Vector3(-3.4+e*1.6,3.6-e*.7,ngang?11.5:13.5);
   nhin=new THREE.Vector3(.6,1.7,-4.5)}
  else if(loaiCanhHien==='san_tranh'){
   camPos=new THREE.Vector3(-6.2+e*1.9,2.9-e*.8,ngang?10.4:12.8);
   nhin=new THREE.Vector3(-1.4,1.5,-3.4)}
  else if(loaiCanhHien==='vuon_oi'){
   camPos=new THREE.Vector3(-5.4+e*1.5,2.8-e*.6,ngang?9.6:11.8);
   nhin=new THREE.Vector3(.4,1.5,-3)}
  else{camPos=new THREE.Vector3(ngang?-7.5:-5.2,3.4,ngang?11.5:12.5);
   nhin=new THREE.Vector3(0,1.1,-2.2)}
  toc=.16;
 }else if(kieu==='nhay_ra'&&nv){ // đẩy máy theo robot nhảy khỏi tranh
  camPos=new THREE.Vector3(-.7+f*.7,1.95,ngang?7.4-f*1.5:9.4-f*1.4);
  nhin=new THREE.Vector3(nv.position.x*.75-0.9,1.45,nv.position.z*.7-1.2);toc=.1;
 }else if(kieu==='xoay'&&nv){ // lia vòng quanh nhân vật đang xoay
  const goc=-.55+f*1.1,khoang=ngang?4.0:5.4;
  camPos=new THREE.Vector3(nv.position.x+Math.sin(goc)*khoang,1.75,
   nv.position.z+Math.cos(goc)*khoang);
  nhin=new THREE.Vector3(nv.position.x,.85,nv.position.z);toc=.12;
 }else if(kieu==='treo'&&nv){ // ngước theo robot trèo cây, không cắt đầu
  camPos=new THREE.Vector3(-.7+f*1.1,1.85+f*.9,ngang?6.5:8.6);
  nhin=new THREE.Vector3(nv.position.x*.8,.9+nv.position.y*.62,nv.position.z-.6);toc=.09;
 }else if(kieu==='chem'&&nv){ // góc ngang thấp, lia theo nhát chém + quái
  const goc=-.72+f*.5,khoang=ngang?5.6:7.4;
  camPos=new THREE.Vector3(1.2+Math.sin(goc)*khoang,1.55,-3.2+Math.cos(goc)*khoang);
  nhin=new THREE.Vector3(1.9,1.5,-3.9);toc=.11;
 }else if(kieu==='gio_den'&&nv){ // khung Luna + quái + ngọc, đẩy nhẹ vào đèn
  camPos=new THREE.Vector3(-2.4+f*.8,2.05,ngang?7.6-f*.8:9.8-f*.8);
  nhin=new THREE.Vector3(1.15,1.55,-2.9);toc=.09;
 }else if(kieu==='rut_kiem'&&nv){ // cận thấp hiệp sĩ rút kiếm, lâu đài sau lưng
  const goc=.5-f*.34,khoang=ngang?4.5:6;
  camPos=new THREE.Vector3(nv.position.x+Math.sin(goc)*khoang,1.25,
   nv.position.z+Math.cos(goc)*khoang);
  nhin=new THREE.Vector3(nv.position.x*.8,1.15,-1.6);toc=.1;
 }else if(kieu==='di_kiem'&&nv){ // bám theo bước vào cổng, cổng mở phía trước
  camPos=new THREE.Vector3(3.4-f*.9,1.7,ngang?7.6-f*1.4:9.6-f*1.2);
  nhin=new THREE.Vector3(nv.position.x*.55,1.7,-4.6);toc=.09;
 }else if(seg.loai==='tieng'){ // tiếng gầm/tan biến: nhìn về quái/cổng/ngọc
  if(loaiCanhHien==='dai_sanh'){
   camPos=new THREE.Vector3(-2.2,2.2,ngang?8.6:10.8);
   nhin=new THREE.Vector3(1.5,1.7,-4)}
  else if(loaiCanhHien==='lau_dai'){
   camPos=new THREE.Vector3(3.6,1.35,ngang?9.2:11.5);
   nhin=new THREE.Vector3(-.3,2.6,-7)}
  else{camPos=new THREE.Vector3(-4.6,2.5,ngang?9.6:12);
   nhin=new THREE.Vector3(-1.2,1.4,-3)}
  toc=.08;
 }else{ // thoại: khung hai người, lia chậm, đổi góc theo câu, không mất người
  const can=seg.di%3===2;
  const khoang=(ngang?(can?3.95:4.75):(can?5.5:6.5))+Math.max(0,sep-2.6)*.5;
  const goc=(seg.di%2?-.34:.34)+(f-.5)*.17;
  const tamX=giua.x*.82,tamZ=giua.z;
  camPos=new THREE.Vector3(tamX+Math.sin(goc)*khoang,can?1.95:2.2,
   tamZ+Math.cos(goc)*khoang);
  const caoNhat=ds.length?Math.max(...ds.map(n=>n.position.y)):0;
  nhin=new THREE.Vector3(tamX,1.02+caoNhat*.45,tamZ-.7);
  if(['trong_nha','bep','phong_ngu','van_phong'].includes(loaiCanhHien)){
   camPos.x=THREE.MathUtils.clamp(camPos.x,-3.6,3.6);
   camPos.z=Math.min(camPos.z,5.6);camPos.y=Math.min(camPos.y,2.3)}
 }
 if(!mayQuayTai.pos){mayQuayTai.pos=camPos.clone();mayQuayTai.nhin=nhin.clone()}
 mayQuayTai.pos.lerp(camPos,toc);mayQuayTai.nhin.lerp(nhin,toc+.015);
 camera.position.copy(mayQuayTai.pos);
 camera.position.x+=Math.sin(t*.5)*.07;camera.position.y+=Math.sin(t*.37)*.035;
 camera.lookAt(mayQuayTai.nhin);
}
const reflCam=new THREE.PerspectiveCamera();
function renderPhanChieu(){
 if(!nuocMesh.length)return;
 reflCam.copy(camera);
 reflCam.position.y=-camera.position.y;
 const dir=new THREE.Vector3();camera.getWorldDirection(dir);
 const target=camera.position.clone().add(dir);target.y=-target.y;
 reflCam.up.set(camera.up.x,-camera.up.y,camera.up.z);reflCam.lookAt(target);
 reflCam.updateMatrixWorld();reflCam.projectionMatrix.copy(camera.projectionMatrix);
 const tm=reflUni.uTexMat.value;
 tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
 tm.multiply(reflCam.projectionMatrix);tm.multiply(reflCam.matrixWorldInverse);
 for(const m of nuocMesh)m.visible=false;
 if(hat)hat.visible=false;if(tiaNang)tiaNang.visible=false;
 renderer.clippingPlanes=[new THREE.Plane(new THREE.Vector3(0,1,0),-.04)];
 renderer.setRenderTarget(reflRT);renderer.render(scene,reflCam);
 renderer.setRenderTarget(null);renderer.clippingPlanes=[];
 for(const m of nuocMesh)m.visible=true;
 if(hat)hat.visible=opts.kyThuat.particles;
 if(tiaNang)tiaNang.visible=opts.kyThuat.volumetric;
}
let _fno=-1;
function veTai(t){
 const fno=Math.round(t*30);
 if(fno!==_fno){_fno=fno;if(fno%2===0)renderer.shadowMap.needsUpdate=true}
 const subs=opts.kyThuat.blur?[[t-1/70,.45],[t,1]]:[[t,1]];
 cx.globalAlpha=1;cx.fillStyle='#000';cx.fillRect(0,0,CW,CH);
 let dau=true;
 for(const[tt,alpha]of subs){
  theGioiTai(Math.max(0,tt));
  const chinh=tt===t;
  if(!chinh)renderer.setSize(W/8,H/8,false);
  if(chinh&&opts.kyThuat.reflection&&fno%3===0)renderPhanChieu();
  renderer.render(scene,camera);
  if(!chinh)renderer.setSize(W,H,false);
  cx.globalAlpha=dau?1:alpha;cx.drawImage(gl,0,0,CW,CH);dau=false;
 }
 cx.globalAlpha=1;vePhuDe(t);
}
function vePhuDe(t){
 const seg=khungHien;cx.save();
 const ngang=CW>CH,sc=ngang?.82:CH/1920;
 cx.translate((CW-1080*sc)/2,0);cx.scale(sc,sc*(ngang?.68:1));
 cx.shadowColor='rgba(0,0,0,.85)';cx.shadowBlur=14;cx.textAlign='center';
 if(t<2.6&&kb.tieuDe){cx.fillStyle='#fff';
  cx.font='900 60px "Noto Sans","DejaVu Sans",sans-serif';
  const ws=kb.tieuDe.split(' ');let ls=[''],li=0;
  for(const w of ws){if(cx.measureText(ls[li]+' '+w).width>920&&ls[li]){ls.push(w);li++}
   else ls[li]=ls[li]?ls[li]+' '+w:w}
  ls.forEach((l,i)=>cx.fillText(l,540,210+i*70))}
 if(seg&&seg.loi&&(seg.loai==='thoai'||seg.loai==='ke')){
  const chu=seg.loai==='thoai'?seg.ai+': '+seg.loi:seg.loi;
  cx.font='800 46px "Noto Sans","DejaVu Sans",sans-serif';
  const ws=chu.split(' ');let ls=[''],li=0;
  for(const w of ws){if(cx.measureText(ls[li]+' '+w).width>930&&ls[li]){ls.push(w);li++}
   else ls[li]=ls[li]?ls[li]+' '+w:w}
  ls.forEach((l,i)=>{const y=1745-(ls.length-1-i)*58;
   cx.shadowBlur=0;cx.fillStyle='rgba(8,10,18,.55)';
   const w2=cx.measureText(l).width+46;
   cx.beginPath();cx.roundRect(540-w2/2,y-46,w2,62,14);cx.fill();
   cx.shadowBlur=10;cx.fillStyle=seg.loai==='thoai'?'#fff':'#ffe9b8';
   cx.fillText(l,540,y)});
 }
 cx.textAlign='left';cx.font='700 28px "Noto Sans","DejaVu Sans",sans-serif';
 cx.fillStyle='rgba(255,255,255,.92)';cx.fillText('by thb.id.vn',48,1862);
 cx.restore();
}
tinhCo();dungCanh(0);veTai(0);
return{ready:Promise.resolve(true),opts,kb,
 duration:()=>tongThoiLuong,
 setTime:t=>veTai(Math.min(t,tongThoiLuong-.01)),
 setOpts(patch){Object.assign(opts,patch||{});
  if(patch&&patch.kyThuat)opts.kyThuat=Object.assign({},opts.kyThuat,patch.kyThuat);
  if(patch&&(patch.kichBan!==undefined||patch.khoa!==undefined||patch.canhMacDinh)){
   kb=docKichBan(opts.kichBan,{tieuDe:opts.tieuDe,giongKe:opts.giongKe,
    canhMacDinh:opts.canhMacDinh,khoa:opts.khoa});
   dungDongThoiGian();canhHien=-1;mayQuayTai.pos=null}
  tinhCo();apKyThuat()},
 chup:()=>comp.toDataURL('image/jpeg',.9),
 // bảng tạo hình 4 hình nền trắng cho khóa nhân vật
 bangNhanVat(ten,khoa={}){
  const vai={...(kb.vai[ten]||{ten,vaiTro:ten}),...khoa,ten};
  const cu=nhomCanh,cuCanh=canhHien;
  const nhom=new THREE.Group();nhom.add(nen('san',30,30));
  const nv=taoNhanVat(vai);if(vai.doCu||khoa.doCu)camDoCu(nv,khoa.doCu||vai.doCu);
  nhom.add(nv);scene.add(nhom);
  if(cu)cu.visible=false;
  const bgCu=scene.background;scene.background=new THREE.Color(0xffffff);
  const cv=document.createElement('canvas');cv.width=1200;cv.height=780;
  const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1200,780);
  const nhan=['Chính diện','Nghiêng','Đi bộ','Cận mặt'];
  const gocCu={pos:camera.position.clone(),fov:camera.fov};
  for(let i=0;i<4;i++){
   tuThe(nv,i===2?'di':'dung',i===2?.4:0,0,false);
   bieuCam(nv,'vui',0,false);
   nv.rotation.y=i===1?.65:0;
   const can=i===3;
   camera.position.set(0,can?1.62:1.15,can?1.15:3.6);
   camera.lookAt(0,can?1.55:.95,0);
   renderer.shadowMap.needsUpdate=true;
   renderer.render(scene,camera);
   g.strokeStyle='#e2d5c0';g.lineWidth=2;g.strokeRect(8+i*300,8,284,700);
   g.save();g.beginPath();g.rect(8+i*300,8,284,700);g.clip();
   g.fillStyle='#fff';g.fillRect(8+i*300,8,284,700);
   const ar=W/H;let dw=284,dh=284/ar;if(dh<700){dh=700;dw=700*ar}
   g.drawImage(gl,8+i*300+(284-dw)/2,8+(700-dh)/2,dw,dh);
   g.restore();
   g.fillStyle='#17130f';g.font='700 30px sans-serif';g.textAlign='center';
   g.fillText(nhan[i],150+i*300,752);
  }
  camera.position.copy(gocCu.pos);scene.background=bgCu;
  scene.remove(nhom);if(cu)cu.visible=true;canhHien=cuCanh;
  return cv.toDataURL('image/png');
 },
 renderer};
}

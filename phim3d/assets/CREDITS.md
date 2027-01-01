# CREDITS — kho model 3D thật cho chế độ "Xe bị quái đuổi"

Tải ngày 2027-01-01. Chỉ CC0 hoặc CC-BY (ghi nguồn bắt buộc với CC-BY). Không asset thầy Long/BeamNG/iClone/Sketchfab bản quyền.

Tổng: 56 file GLB, 5.98 MiB (chưa tính texture/License.txt). Mỗi GLB < 8MB. Kiểm chứng: magic `glTF`, version 2, mesh/tri/bbox/animation đọc từ JSON chunk của từng file (bbox = accessor min/max qua node transform, tư thế gốc/T-pose với model có rig).

## Lưu ý dùng trong Three.js GLTFLoader

- Kenney (trừ Nature): GLB tham chiếu texture ngoài `Textures/colormap.png` — giữ nguyên cấu trúc thư mục hoặc set `loader.setResourcePath(...)`.
- Scale các pack KHÔNG thống nhất (xem ghi chú từng pack/model) — chuẩn hoá theo bbox khi load, đừng dùng scale 1 cho tất cả.
- Quái Orc/Robot/T-Rex có animation clip sẵn (tên clip ở bảng dưới) — dùng `AnimationMixer`, clip Run/Robot_Running/TRex_Run cho đuổi, Punch/Robot_Punch/TRex_Attack cho tấn công.
- Bạch tuộc + buýt là CC-BY 3.0: phải hiện ghi nguồn (jeremy / Poly by Google) trong credit của phim/app.
- Quaternius: trang pack vẫn ghi CC0 và trang Poly Pizza của từng model ghi Public Domain (CC0) tại ngày tải; lưu ý trang license chung của Quaternius đã đổi sang Quaternius Asset License cho pack mới (từ 08/2026) — các model ở đây lấy theo nhãn CC0 của chính trang model/pack cũ.

## Kenney — Car Kit 3.1

- Nguồn: https://kenney.nl/assets/car-kit
- Tác giả: Kenney
- Giấy phép: CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/ (License.txt trong gói, đã copy vào thư mục)
- Ghi chú: Texture ngoài: `Textures/colormap.png` (giữ nguyên cấu trúc thư mục khi load). Mặt trước xe = +Z (wheel-front z>0). Gốc ở mặt đất y=0, tâm x/z.

| File | Kích thước | Mesh | Tris | BBox (x×y×z) | Animation |
|---|---|---|---|---|---|
| `assets/kenney-car-kit/ambulance.glb` | 228 KB | 7 | 2804 | 1.5×1.8×3.25 | — |
| `assets/kenney-car-kit/delivery.glb` | 235 KB | 6 | 2476 | 1.5×1.65×3.25 | — |
| `assets/kenney-car-kit/firetruck.glb` | 227 KB | 6 | 2767 | 1.5×1.7×3.4 | — |
| `assets/kenney-car-kit/hatchback-sports.glb` | 193 KB | 5 | 2088 | 1.3×1.1×2.85 | — |
| `assets/kenney-car-kit/police.glb` | 191 KB | 6 | 2304 | 1.5×1.3×3.1 | — |
| `assets/kenney-car-kit/race.glb` | 163 KB | 5 | 1952 | 1.3×0.733×2.56 | — |
| `assets/kenney-car-kit/sedan-sports.glb` | 174 KB | 6 | 2088 | 1.3×1.1×2.55 | — |
| `assets/kenney-car-kit/sedan.glb` | 168 KB | 5 | 2032 | 1.5×1.3×2.55 | — |
| `assets/kenney-car-kit/suv.glb` | 203 KB | 6 | 2474 | 1.5×1.3×2.7 | — |
| `assets/kenney-car-kit/taxi.glb` | 171 KB | 5 | 2072 | 1.5×1.5×2.75 | — |
| `assets/kenney-car-kit/truck.glb` | 172 KB | 5 | 2082 | 1.5×1.3×2.95 | — |
| `assets/kenney-car-kit/van.glb` | 172 KB | 5 | 2082 | 1.5×1.35×2.75 | — |

## Kenney — City Kit (Commercial) 2.1

- Nguồn: https://kenney.nl/assets/city-kit-commercial
- Tác giả: Kenney
- Giấy phép: CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/ (License.txt trong gói, đã copy vào thư mục)
- Ghi chú: Texture ngoài: `Textures/colormap.png`. Gốc y=0 tâm x/z. Đơn vị nhỏ (~1–4) — scale ~8–15x so với xe Kenney để thành nhà phố/cao tầng.

| File | Kích thước | Mesh | Tris | BBox (x×y×z) | Animation |
|---|---|---|---|---|---|
| `assets/kenney-city-kit-commercial/building-a.glb` | 106 KB | 1 | 1252 | 0.884×1.293×0.94 | — |
| `assets/kenney-city-kit-commercial/building-b.glb` | 104 KB | 1 | 1276 | 0.97×1.293×0.94 | — |
| `assets/kenney-city-kit-commercial/building-c.glb` | 100 KB | 1 | 1195 | 0.884×0.893×1.09 | — |
| `assets/kenney-city-kit-commercial/building-e.glb` | 125 KB | 1 | 1509 | 1.64×0.893×1.008 | — |
| `assets/kenney-city-kit-commercial/building-g.glb` | 162 KB | 1 | 2006 | 0.97×1.693×0.922 | — |
| `assets/kenney-city-kit-commercial/building-i.glb` | 205 KB | 1 | 2544 | 1.24×1.68×1.302 | — |
| `assets/kenney-city-kit-commercial/building-k.glb` | 241 KB | 1 | 2960 | 2.084×1.47×0.942 | — |
| `assets/kenney-city-kit-commercial/building-n.glb` | 333 KB | 1 | 4350 | 2.32×2.48×1.82 | — |
| `assets/kenney-city-kit-commercial/building-skyscraper-a.glb` | 109 KB | 1 | 1292 | 1.36×2.88×1.36 | — |
| `assets/kenney-city-kit-commercial/building-skyscraper-c.glb` | 146 KB | 1 | 1704 | 1.28×4.08×1.388 | — |

## Kenney — City Kit (Suburban) 2.0

- Nguồn: https://kenney.nl/assets/city-kit-suburban
- Tác giả: Kenney
- Giấy phép: CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/ (License.txt trong gói, đã copy vào thư mục)
- Ghi chú: Texture ngoài: `Textures/colormap.png`. Gốc y=0. Scale ~8–12x so với xe.

| File | Kích thước | Mesh | Tris | BBox (x×y×z) | Animation |
|---|---|---|---|---|---|
| `assets/kenney-city-kit-suburban/building-type-a.glb` | 96 KB | 1 | 1174 | 1.3×0.834×1.028 | — |
| `assets/kenney-city-kit-suburban/building-type-b.glb` | 143 KB | 1 | 1748 | 1.828×1.138×1.14 | — |
| `assets/kenney-city-kit-suburban/building-type-c.glb` | 97 KB | 1 | 1196 | 1.286×1.034×1.028 | — |
| `assets/kenney-city-kit-suburban/building-type-e.glb` | 142 KB | 1 | 1731 | 1.3×1.138×1.028 | — |
| `assets/kenney-city-kit-suburban/building-type-h.glb` | 64 KB | 1 | 770 | 1.3×0.737×0.916 | — |
| `assets/kenney-city-kit-suburban/building-type-k.glb` | 87 KB | 1 | 1024 | 0.921×1.15×1.02 | — |
| `assets/kenney-city-kit-suburban/tree-large.glb` | 6 KB | 1 | 42 | 0.21×0.767×0.243 | — |
| `assets/kenney-city-kit-suburban/tree-small.glb` | 6 KB | 1 | 42 | 0.21×0.567×0.243 | — |

## Kenney — City Kit (Roads) 2.2

- Nguồn: https://kenney.nl/assets/city-kit-roads
- Tác giả: Kenney
- Giấy phép: CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/ (License.txt trong gói, đã copy vào thư mục)
- Ghi chú: Texture ngoài: `Textures/colormap.png`. Gốc y=0. Đạo cụ nhỏ (~0.5–1) — scale ~8–12x (đèn đường/cầu).

| File | Kích thước | Mesh | Tris | BBox (x×y×z) | Animation |
|---|---|---|---|---|---|
| `assets/kenney-city-kit-roads/bridge-pillar.glb` | 5 KB | 1 | 38 | 0.1×0.5×0.1 | — |
| `assets/kenney-city-kit-roads/construction-barrier.glb` | 7 KB | 1 | 60 | 0.135×0.13×0.225 | — |
| `assets/kenney-city-kit-roads/construction-cone.glb` | 7 KB | 1 | 66 | 0.075×0.094×0.075 | — |
| `assets/kenney-city-kit-roads/light-curved.glb` | 9 KB | 1 | 92 | 0.05×0.675×0.225 | — |
| `assets/kenney-city-kit-roads/light-square.glb` | 7 KB | 1 | 60 | 0.05×0.6×0.238 | — |
| `assets/kenney-city-kit-roads/road-bridge.glb` | 24 KB | 1 | 240 | 1.0×0.52×1.0 | — |
| `assets/kenney-city-kit-roads/road-sign-stop.glb` | 10 KB | 1 | 104 | 0.078×0.494×0.138 | — |
| `assets/kenney-city-kit-roads/sign-highway.glb` | 17 KB | 1 | 180 | 0.132×0.707×1.0 | — |
| `assets/kenney-city-kit-roads/traffic-light.glb` | 20 KB | 1 | 212 | 0.118×0.515×0.09 | — |

## Kenney — Nature Kit 2.1

- Nguồn: https://kenney.nl/assets/nature-kit
- Tác giả: Kenney
- Giấy phép: CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/ (License.txt trong gói, đã copy vào thư mục)
- Ghi chú: Không texture (màu material/vertex). Gốc y≈-0.05. Scale ~3–5x cho cây/xương rồng/đá.

| File | Kích thước | Mesh | Tris | BBox (x×y×z) | Animation |
|---|---|---|---|---|---|
| `assets/kenney-nature-kit/bridge_stone.glb` | 17 KB | 1 | 252 | 1.04×0.4×1.04 | — |
| `assets/kenney-nature-kit/bridge_wood.glb` | 15 KB | 1 | 220 | 1.04×0.4×1.04 | — |
| `assets/kenney-nature-kit/cactus_short.glb` | 9 KB | 1 | 116 | 0.342×0.533×0.297 | — |
| `assets/kenney-nature-kit/cactus_tall.glb` | 9 KB | 1 | 122 | 0.396×0.75×0.339 | — |
| `assets/kenney-nature-kit/cliff_large_rock.glb` | 3 KB | 1 | 32 | 1.0×1.0×0.419 | — |
| `assets/kenney-nature-kit/plant_bushDetailed.glb` | 10 KB | 1 | 104 | 0.603×0.36×0.603 | — |
| `assets/kenney-nature-kit/rock_largeA.glb` | 7 KB | 1 | 80 | 0.785×0.26×1.015 | — |
| `assets/kenney-nature-kit/rock_tallA.glb` | 12 KB | 1 | 136 | 0.983×0.996×0.683 | — |
| `assets/kenney-nature-kit/tree_oak.glb` | 14 KB | 1 | 196 | 0.641×1.226×0.74 | — |
| `assets/kenney-nature-kit/tree_palmTall.glb` | 15 KB | 1 | 190 | 1.034×1.356×1.034 | — |
| `assets/kenney-nature-kit/tree_pineRoundA.glb` | 14 KB | 1 | 204 | 0.617×1.366×0.712 | — |
| `assets/kenney-nature-kit/tree_pineTallA_detailed.glb` | 10 KB | 1 | 134 | 0.386×1.53×0.392 | — |

## Poly Pizza (model lẻ)

| File | Model | Nguồn | Tác giả | Giấy phép | Kích thước | Mesh | Tris | BBox (x×y×z) | Animation | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|
| `assets/monsters/octopus.glb` | Octopus | https://poly.pizza/m/6KQsV8qo5E0 | jeremy | CC BY 3.0 — https://creativecommons.org/licenses/by/3.0/ (BẮT BUỘC ghi nguồn jeremy) | 44 KB | 1 | 792 | 12.029×8.689×10.711 | — | Không animation, không texture (màu material). Đơn vị lớn (~12x8.7x10.7), min-y≈1.0 — scale ~0.4–0.6, hạ y. Hướng mặt chưa kiểm chứng trực quan. |
| `assets/monsters/orc.glb` | Orc (Ultimate Monsters) | https://poly.pizza/m/5vO2YJsPEf | Quaternius | CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/ | 501 KB | 2 | 7344 | 4.685×3.209×1.871 | CharacterArmature\|Death, CharacterArmature\|Duck, CharacterArmature\|HitReact, CharacterArmature\|Idle, CharacterArmature\|Jump, CharacterArmature\|Jump_Idle, CharacterArmature\|Jump_Land, CharacterArmature\|No, CharacterArmature\|Punch, CharacterArmature\|Run, CharacterArmature\|Walk, CharacterArmature\|Wave, CharacterArmature\|Weapon, CharacterArmature\|Yes | Có rig+animation (Run/Punch...). Không texture (vertex color). Cao ~3.2, sải tay ~4.7 (T-pose bbox). Pack gốc: https://quaternius.com/packs/ultimatemonsters.html |
| `assets/monsters/robot.glb` | Animated Robot | https://poly.pizza/m/QCm7qe9uNJ | Quaternius | CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/ | 392 KB | 14 | 3237 | 6.619×4.634×2.778 | RobotArmature\|Robot_Dance, RobotArmature\|Robot_Death, RobotArmature\|Robot_Idle, RobotArmature\|Robot_Jump, RobotArmature\|Robot_No, RobotArmature\|Robot_Punch, RobotArmature\|Robot_Running, RobotArmature\|Robot_Sitting, RobotArmature\|Robot_Standing, RobotArmature\|Robot_ThumbsUp, RobotArmature\|Robot_Walking, RobotArmature\|Robot_WalkJump, RobotArmature\|Robot_Wave, RobotArmature\|Robot_Yes | Có rig+animation (Robot_Running/Robot_Punch...). Cao ~4.6. Pack gốc: https://quaternius.com/packs/animatedrobot.html |
| `assets/monsters/t-rex.glb` | T-Rex (Animated Dinosaurs) | https://poly.pizza/m/UYtneO5FpF | Quaternius | CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/ | 329 KB | 1 | 1820 | 7.954×15.225×31.03 | Armature\|TRex_Attack, Armature\|TRex_Death, Armature\|TRex_Idle, Armature\|TRex_Jump, Armature\|TRex_Run, Armature\|TRex_Walk | Có rig+animation (TRex_Run/TRex_Attack...). Đơn vị rất lớn (~8x15.2x31) — scale ~0.12–0.2. Đầu suy đoán phía +Z (đuôi dài về -Z theo bbox), kiểm chứng khi render. Pack gốc: https://quaternius.com/packs/animateddinosaurs.html |
| `assets/vehicles-extra/bus.glb` | Bus | https://poly.pizza/m/4CPpvEmrMoF | Poly by Google | CC BY 3.0 — https://creativecommons.org/licenses/by/3.0/ (BẮT BUỘC ghi nguồn Poly by Google) | 45 KB | 1 | 2226 | 50.061×48.807×157.461 | — | Texture nhúng trong GLB. Đơn vị rất lớn (~50x48.8x157) — scale ~0.035–0.045 để dài ~5.5–7 so với xe Kenney. Hướng mặt chưa kiểm chứng trực quan. |

## Mục còn thiếu / chưa đạt

- **Thông tuyết (snow pine)**: chưa tìm được model CC0/CC-BY sạch có sẵn tuyết trong các nguồn đã kiểm (Kenney Nature chỉ có pine thường/dark/fall). Đã lấy `tree_pineTallA_detailed.glb` + `tree_pineRoundA.glb` — nhuộm trắng phần lá trên bằng material trong code cho cảnh tuyết, hoặc tìm bổ sung sau.
- **Bạch tuộc có animation**: bản CC-BY của jeremy không có animation (tĩnh) — khi đuổi phải tự bob/đu đưa bằng code, hoặc thay bằng Squidle của Ultimate Monsters (CC0, có animation bay) nếu muốn chuyển động sẵn.
- **Buýt CC0**: Kenney Car Kit không có buýt; bản buýt lấy được là CC-BY 3.0 (Poly by Google) — dùng được thương mại nhưng bắt buộc ghi nguồn.
- Model đều low-poly stylized (Kenney/Quaternius) — chi tiết hơn hẳn hộp code nhưng không phải model realistic kiểu BeamNG; cảnh đông nên rải nhiều nhà/xe/cây + đèn đường/biển báo từ kho này.

## Bổ sung realistic 01/01/2027 (Tom chốt "xe thật quái thật")

- Mint (mint.gg) — CC0 1.0, GLB PBR realistic ~19k tris, texture nén 512 khi đưa vào repo:
  city-transit-bus, beverage-delivery-truck, european-police-car, box-ambulance-truck,
  classic-rally-car, black-city-taxi, red-fire-truck, kraken-sea-monster, ogre-creature,
  giant-robot, tyrannosaurus-rex. Nguồn: https://mint.gg/free-3d-models/
  (trang từng model ghi CC0 1.0, thương mại, không cần ghi nguồn). Model tĩnh, không animation —
  chuyển động quái bằng code (nhún/lắc/lao khi đập).
- Poly Haven — CC0 1.0: street_lamp_01, fire_hydrant, concrete_road_barrier,
  exterior_aircon_unit (bản 1k, simplify + texture 256 webp). Nguồn: https://polyhaven.com/models
- Chưa có bản realistic dùng được: nhà phố nguyên khối (facade Poly Haven là kit rời từng mảnh),
  thông/cây realistic (bin geometry hàng trăm MB), quái có animation realistic.
  Các phần đó giữ model Kenney/Quaternius hiện có, gom tiếp khi có nguồn nhẹ hơn.

## Bổ sung đợt đại tu realistic 01/01/2027 (real2/)
- Quái rigged vinish.dev CC BY 4.0 (credit bắt buộc, có trong asset.copyright từng GLB): kraken.glb (51 joint, Idle/Writhe/Attack/Rise), troll.glb (43 joint, Idle/Walk/Run/Attack/Roar/Die), tyrannosaurus-rex.glb (35 joint, Run/Bite/Roar...), walking-mech.glb (node khớp, không clip).
- Texture mặt tiền ambientCG CC0 (Lennart Demes): Facade021A/Facade024A/Facade017 diffuse; PavingStones070 vỉa hè; lá cây Leaf003 alpha CC0.
- Nguồn trả phí KHÔNG mua (liệt kê để Tom quyết): Kraken rigged itch.io 5.40 USD, City Street Asset Pack 9.99 USD, Realistic Istanbul City 20.99 USD, Unity Modern City Street Pack 4.99 USD, CGTrader T-Rex rigged 25/12 USD.
- Kho miễn phí Mint CC0 tự rig 01/01/2027 (mint/): kraken/ogre/robot/trex/kaiju/serpent/tentacled — model gốc Mint CC0 1.0 (mint.gg/free-3d-models), xương+skin weight+animation Run/Attack/Roar tự gắn bằng rig_mint.py. Xe Mint CC0 + đạo cụ Poly Haven CC0 đã ở realistic/.

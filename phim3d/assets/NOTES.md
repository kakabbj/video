# Assets — model xe

## sedan.glb (xe con generic)

- File: `sedan.glb` (172,216 bytes ≈ 168 KB) + texture bắt buộc đi kèm `Textures/colormap.png` (12,371 bytes)
  - GLB tham chiếu texture ngoài bằng URI tương đối `Textures/colormap.png` (không nhúng trong GLB),
    nên phải giữ đúng cấu trúc `assets/sedan.glb` + `assets/Textures/colormap.png` khi load bằng GLTFLoader.
- Nguồn: Kenney — Car Kit 3.1, file `Models/GLB format/sedan.glb` trong gói chính thức
  - Trang gói: https://kenney.nl/assets/car-kit
  - URL tải trực tiếp đã dùng (không cần đăng nhập): https://kenney.nl/media/pages/assets/car-kit/1a312ec241-1775131960/kenney_car-kit.zip
  - SHA-256 của zip đã tải: `fac7dacac5c7874348cf19729af3ef205f3d366493edaf0a827d93f4fdf3d0c4`
  - SHA-256 `sedan.glb`: `b532ea7d2c59f7f6b22b138cf1955218a2c1898f1cea932af4d3fd563c3959b7`
  - SHA-256 `Textures/colormap.png`: `f3622a03a20c6696065cae9cbe391351be873508af190c2ebd1d420c055787a5`
- Giấy phép: Creative Commons Zero (CC0 1.0) — dùng cá nhân, giáo dục và thương mại; ghi nguồn "Kenney" không bắt buộc.
  - License URL: https://creativecommons.org/publicdomain/zero/1.0/
  - Nguyên văn trong `License.txt` của gói: "License: (Creative Commons Zero, CC0) … You can use this content for personal, educational, and commercial purposes."
- Kiểm tra file (2026-12-31, python struct+json):
  - Magic `glTF`, version 2, declared length = actual length = 172,216 bytes (hợp lệ, < 15 MB)
  - 5 mesh / 5 node: `body`, `wheel-front-left`, `wheel-front-right`, `wheel-back-left`, `wheel-back-right`
  - 1 material, 1 texture (`Textures/colormap.png`)
  - Kích thước hình học xấp xỉ (bbox primitive): rộng 1.5 × cao 1.45 × dài 2.55 đơn vị (cần scale khi đặt vào phố; trục dài là Z, bánh trước ở +Z)
- Hình dáng: sedan low-poly màu cam generic, không logo/thương hiệu/siêu xe (đã xem `Previews/sedan.png` trong gói).

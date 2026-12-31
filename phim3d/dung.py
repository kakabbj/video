# -*- coding: utf-8 -*-
"""Máy dựng Phim 3D by thb.id.vn — chạy trên GitHub Actions như các tab khác.

Đọc job.json: {id, tieu_de, script (mỗi dòng một câu), giong, khung doc|ngang|ca,
canh dem|ngay, toc_do, goc_may, drift, hud, che_do phim|khoe, ky_thuat{...}, nhac}
Giọng VieNeu đọc từng câu (kể cả giọng clone), cảnh 3D render từng khung bằng
Chromium headless (swiftshader), ghép mp4 dọc 1080x1920 / ngang 1920x1080 + bìa.
Kết quả ghi out/info.json + out/*.mp4 + out/bia_*.jpg để workflow đưa lên release p3-<id>.
"""
import json, math, os, pathlib, re, subprocess, sys, threading, time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

GOC = pathlib.Path(__file__).resolve().parent.parent
HERE = pathlib.Path(__file__).resolve().parent
FF = "ffmpeg"
SR = 24000
GIONG_CLONE = {
    'Ông clone': ('ong_clone.wav', 'male'), 'Nam thanh niên clone': ('nam_thanh_nien_clone.wav', 'male'),
    'Bác sĩ clone': ('bac_si_clone.wav', 'male'), 'Bác sĩ clone 2': ('bac_si_clone_2.wav', 'male'),
    'Bà Ú clone': ('ba_u_clone.wav', 'female'), 'Hương clone': ('huong_clone.wav', 'female'),
    'Cô em clone': ('co_em_clone.wav', 'female'), 'Mít clone': ('mit_clone.wav', 'female'),
    'Khánh clone': ('khanh_clone.wav', 'male'), 'Tuấn clone': ('tuan_clone.wav', 'male'),
    'Thoa clone': ('thoa_clone.wav', 'female'),
}
KHOE_CAU = [
    "Phố Việt này không ai quay cả, dựng hoàn toàn bằng code.",
    "Procedural Noise, mảng xám thành nhựa đường cũ.",
    "Normal Map, vết nứt nổi hẳn lên.",
    "Roughness Map, chỗ ướt thì bóng, chỗ khô thì không.",
    "Ambient Occlusion, gầm xe và chân tường có bóng tối.",
    "HDRI Sky, kéo cả bầu trời đêm neon vào.",
    "Soft Shadow, bóng đổ dài và mềm.",
    "Planar Reflection, đường ướt thành gương.",
    "Subsurface Scattering, lá cây sáng lên dưới đèn phố.",
    "Particles, khói drift và nước bắn bánh xe.",
    "Volumetric Light, tia sáng xuyên tán cây.",
    "Motion Blur, máy quay hai mươi lăm mi li mét, màn trập một phần bảy mươi.",
    "Cuối cùng Color Grading, cảnh game thành cảnh phim.",
]


def log(*a):
    print(*a, flush=True)


def chay(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode:
        raise RuntimeError(f"{cmd[0]} lỗi: {(r.stderr or r.stdout)[-600:]}")
    return r


def thoi_luong_file(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "csv=p=0", str(p)], capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except Exception:
        return 0.0


def doc_giong(cau, giong, tam):
    """Đọc từng câu bằng VieNeu, trả (danh sách file wav, thời lượng từng câu gồm nghỉ)."""
    tep = []
    if os.environ.get("FAKE_TTS"):
        import wave, struct
        for i, c in enumerate(cau):
            p = tam / f"g{i:03d}.wav"
            n = int(SR * max(1.0, len(c.split()) / 3.2))
            with wave.open(str(p), "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
                w.writeframes(b"".join(struct.pack("<h", int(6000 * math.sin(2 * math.pi * 170 * j / SR)))
                                        for j in range(n)))
            tep.append(p)
        return tep
    from vieneu import Vieneu
    try:
        tts = Vieneu(precision="fp32")
    except TypeError:
        tts = Vieneu()
    ds = [str(x[1] if isinstance(x, (list, tuple)) else x) for x in tts.list_preset_voices()]
    g = giong or "Ngọc Huyền"
    if g in GIONG_CLONE:
        tep_ref, gioi = GIONG_CLONE[g]
        tts.add_voice(g, str(GOC / "engine/assets/giong" / tep_ref), denoise=True, gender=gioi,
                      description="Giọng clone của chủ app")
    elif g not in ds:
        hit = next((d for d in ds if g.lower() in d.lower() or d.lower() in g.lower()), None)
        g = hit or ("Ngọc Huyền" if "Ngọc Huyền" in ds else ds[0])
    log("Giọng đọc:", g)
    for i, c in enumerate(cau):
        p = tam / f"g{i:03d}.wav"
        try:
            if str(g).startswith('vieneu:'):
                import sys as _s; _s.path.insert(0, str(GOC / 'engine'))
                import giong_vieneu as _gv
                _r = _gv.tim(g)
                if not (_r and _gv.doc_cloud(c, _r['id'], str(p))):
                    tts.save(tts.infer(c, voice='Ngọc Huyền' if (_r and _r['gioi'] == 'nữ') else 'Hải Đăng'), str(p))
            else:
                tts.save(tts.infer(c, voice=g), str(p))
            if thoi_luong_file(p) < 0.2:
                raise RuntimeError("không ra tiếng")
        except Exception as e:
            log("Câu không đọc được, để im lặng:", c[:50], e)
            chay([FF, "-v", "error", "-y", "-f", "lavfi", "-i",
                  f"anullsrc=r={SR}:cl=mono", "-t", str(max(1.0, len(c.split()) / 3.2)), str(p)])
        tep.append(p)
        log(f"Giọng {i+1}/{len(cau)}: {c[:50]}")
    return tep


def ghep_tieng(tep, nghi, tam, tong):
    """Nối giọng + nghỉ giữa câu, đệm cho đủ tổng thời lượng phim."""
    ds = tam / "noi.txt"
    dong = []
    for i, p in enumerate(tep):
        dong.append(f"file '{p.resolve()}'")
        if i < len(tep) - 1:
            im = tam / f"im{i}.wav"
            chay([FF, "-v", "error", "-y", "-f", "lavfi", "-i",
                  f"anullsrc=r={SR}:cl=mono", "-t", str(nghi), str(im)])
            dong.append(f"file '{im.resolve()}'")
    ds.write_text("\n".join(dong), encoding="utf-8")
    ra = tam / "giong.wav"
    chay([FF, "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(ds),
          "-af", f"apad,atrim=0:{tong:.3f}", "-ar", "48000", "-ac", "2", str(ra)])
    return ra


def tron_nhac(giong_wav, nhac, tong, tam):
    f = GOC / "engine/assets/nhac" / f"{nhac}.m4a"
    ra = tam / "tieng.m4a"
    if nhac and nhac != "tat" and f.exists():
        chay([FF, "-v", "error", "-y", "-i", str(giong_wav), "-stream_loop", "-1", "-i", str(f),
              "-filter_complex",
              f"[1:a]volume=0.10,atrim=0:{tong:.3f}[n];[0:a][n]amix=inputs=2:duration=first:dropout_transition=0,"
              f"loudnorm=I=-14:TP=-1.5:LRA=11[a]",
              "-map", "[a]", "-c:a", "aac", "-b:a", "160k", str(ra)])
    else:
        chay([FF, "-v", "error", "-y", "-i", str(giong_wav),
              "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "160k", str(ra)])
    return ra


class MayChu:
    def __enter__(self):
        handler = lambda *a, **k: SimpleHTTPRequestHandler(*a, directory=str(HERE), **k)
        self.srv = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        self.port = self.srv.server_address[1]
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        return self

    def __exit__(self, *a):
        self.srv.shutdown()


def render_khung(opts, tong, fps, thu_muc, so_luong=4):
    """Render từng khung bằng nhiều Chromium song song, mỗi tiến trình một khúc."""
    from playwright.sync_api import sync_playwright
    thu_muc.mkdir(parents=True, exist_ok=True)
    tong_khung = int(round(tong * fps))
    loi = []

    def mot_luong(k):
        try:
            with sync_playwright() as p:
                b = p.chromium.launch(args=["--no-sandbox", "--use-gl=swiftshader",
                                            "--disable-dev-shm-usage"])
                page = b.new_page(viewport={"width": 720, "height": 1280})
                page.add_init_script(f"window.__job={{opts:{json.dumps(opts, ensure_ascii=False)}}}")
                page.goto(f"http://127.0.0.1:{PORT}/dung.html", wait_until="commit")
                page.wait_for_function("window.__ready===true", timeout=60000)
                for i in range(k, tong_khung, so_luong):
                    out = thu_muc / f"f{i:05d}.jpg"
                    if out.exists() and out.stat().st_size > 20000:
                        continue
                    data = page.evaluate(
                        f"window.__may.setTime({i/fps});window.__may.chup()")
                    import base64
                    out.write_bytes(base64.b64decode(data.split(",", 1)[1]))
                b.close()
        except Exception as e:
            loi.append(f"luồng {k}: {e}")

    luong = [threading.Thread(target=mot_luong, args=(k,)) for k in range(so_luong)]
    for t in luong:
        t.start()
    for t in luong:
        t.join()
    if loi:
        raise RuntimeError("; ".join(loi)[:500])
    thieu = [i for i in range(tong_khung) if not (thu_muc / f"f{i:05d}.jpg").exists()]
    if thieu:
        raise RuntimeError(f"Thiếu {len(thieu)} khung hình")
    return tong_khung


PORT = 0


def main():
    global PORT
    job = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
    if isinstance(job, dict) and job.get('vieneu_key'): os.environ['VIENEU_API_KEY'] = job.pop('vieneu_key')
    tam = pathlib.Path("tam"); tam.mkdir(exist_ok=True)
    out = pathlib.Path("out"); out.mkdir(exist_ok=True)
    t0 = time.time()
    che_do = job.get("che_do") if job.get("che_do") in ("phim", "khoe") else "phim"
    if che_do == "khoe":
        cau = KHOE_CAU
    else:
        cau = [re.sub(r"\s+", " ", d).strip() for d in str(job.get("script") or "").splitlines()]
        cau = [c for c in cau if c][:40]
        if not cau:
            cau = ["Phố Việt ba D, dựng hoàn toàn bằng code."]
    tieu_de = (job.get("tieu_de") or "Phố Việt 3D").strip()[:80]
    tep = doc_giong(cau, job.get("giong"), tam)
    nghi = 0.35
    dai_cau = [thoi_luong_file(p) + nghi for p in tep]
    tong = max(8.0, sum(dai_cau) + 0.9)
    if che_do == "khoe":
        tong = max(tong, 24.0)
        # kéo đều thời lượng câu cho khớp dòng thời gian khoe 24s của máy cảnh
        he = (tong - 0.9) / max(1.0, sum(dai_cau))
        dai_cau = [d * he for d in dai_cau]
    giong_wav = ghep_tieng(tep, nghi, tam, tong)
    tieng = tron_nhac(giong_wav, re.sub(r"[^a-z0-9_]", "", str(job.get("nhac") or "tram_lang")), tong, tam)
    khung = job.get("khung") if job.get("khung") in ("doc", "ngang", "ca") else "ca"
    ban = []
    if khung in ("doc", "ca"):
        ban.append("doc")
    if khung in ("ngang", "ca"):
        ban.append("ngang")
    fps = 24
    ten = "phim_3d_" + re.sub(r"[^a-z0-9]+", "_", job.get("id", "x"))[:24]
    with MayChu() as mc:
        PORT = mc.port
        for b in ban:
            opts = {
                "canh": job.get("canh") if job.get("canh") in ("dem", "ngay") else "dem",
                "tocDo": min(2.0, max(0.4, float(job.get("toc_do") or 1))),
                "gocMay": job.get("goc_may") if job.get("goc_may") in
                          ("tu_dong", "sau", "truoc", "ngang", "cao", "thap") else "tu_dong",
                "drift": job.get("drift") is not False,
                "hud": job.get("hud") is not False,
                "khung": b, "chatLuong": "vua", "cheDo": che_do,
                "tieuDe": tieu_de, "kichBan": cau, "thoiLuongCau": dai_cau,
                "assetBase": "assets/",
                "kyThuat": {k: (job.get("ky_thuat") or {}).get(k) is not False for k in
                            ["noise", "normal", "roughness", "ao", "hdri", "shadow", "reflection",
                             "sss", "particles", "volumetric", "blur", "grading"]},
            }
            thu = tam / f"khung_{b}"
            n = render_khung(opts, tong, fps, thu, so_luong=int(os.environ.get("SO_LUONG", "4")))
            log(f"Bản {b}: {n} khung")
            mp4 = out / (ten + ".mp4" if b == "doc" else ten + "_ngang_16x9.mp4")
            chay([FF, "-v", "error", "-y", "-framerate", str(fps), "-i", str(thu / "f%05d.jpg"),
                  "-i", str(tieng), "-c:v", "libx264", "-preset", "medium", "-crf", "19",
                  "-pix_fmt", "yuv420p", "-r", str(fps), "-c:a", "copy",
                  "-t", f"{tong:.3f}", "-movflags", "+faststart", str(mp4)])
            bia = out / ("bia_doc.jpg" if b == "doc" else "bia_ngang.jpg")
            giua = thu / f"f{int(n*0.55):05d}.jpg"
            chay([FF, "-v", "error", "-y", "-i", str(giua), "-q:v", "3", str(bia)])
            log("Xong", mp4, mp4.stat().st_size)
    info = {"ok": True, "loai": "phim3d", "title": tieu_de, "seconds": round(tong, 1),
            "file": ten + ".mp4" if "doc" in ban else ten + "_ngang_16x9.mp4",
            "file_ngang": ten + "_ngang_16x9.mp4" if ban == ["doc", "ngang"] else "",
            "khung": khung, "co_doc": "doc" in ban, "che_do": che_do,
            "script": "\n".join(cau), "bai": tieu_de + "\n" + "\n".join(cau),
            "phut_dung": round((time.time() - t0) / 60, 1)}
    (out / "info.json").write_text(json.dumps(info, ensure_ascii=False), encoding="utf-8")
    log("INFO", json.dumps(info, ensure_ascii=False)[:300])


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        import traceback; traceback.print_exc()
        pathlib.Path("out").mkdir(exist_ok=True)
        pathlib.Path("out/info.json").write_text(json.dumps(
            {"ok": False, "loai": "phim3d", "error": "Máy dựng Phim 3D lỗi: " + str(e)[:300]},
            ensure_ascii=False), encoding="utf-8")
        sys.exit(1)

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
                if not (_r and _gv.doc_local(tts, c, _r, str(p))):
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



def _bo_dau(s):
    import unicodedata
    s=unicodedata.normalize('NFD',str(s or ''))
    return ''.join(c for c in s if unicodedata.category(c)!='Mn').replace('đ','d').replace('Đ','D').lower()

def _giong_tu_dong(ten,vai=''):
    t=_bo_dau(ten+' '+vai)
    if 'nguoi ke' in t: return 'Ngọc Huyền'
    if any(x in t for x in ('ba noi','ba ngoai','ba gia')): return 'Bà Ú clone'
    if any(x in t for x in ('me ','ma ','me que','chi gai','co giao','ba chu')) or t.strip() in ('me','ma'): return 'Thoa clone'
    if any(x in t for x in ('ong noi','ong ngoai','ong gia','cu gia')): return 'Ông clone'
    if any(x in t for x in ('bo ','cha ','chu ','bac trai')) or t.strip() in ('bo','ba','cha'): return 'Tuấn clone'
    if any(x in t for x in ('be gai','con gai','em gai','hoc sinh nu')): return 'Mít clone'
    if any(x in t for x in ('be trai','con trai','em trai','cu ','teo','hoc sinh nam','thieu nien')): return 'Khánh clone'
    if any(x in t for x in ('nu','gai','chi','vo','cong chua')): return 'Hương clone'
    if any(x in t for x in ('nam','anh','vua','tuong','quan','linh','hoc sinh')): return 'Nam thanh niên clone'
    return None

def doc_kich_ban(script,giong_ke='Ngọc Huyền',khoa=None):
    """Tra (tieu_de, [(loi,giong),...]) khop phim3d/kichban.js."""
    tieu_de='';vai={};cau=[];xoay=['Ngọc Huyền','Hải Đăng','Mai Anh','Quốc Tuấn','Trúc Ly','Minh Đức','Ngọc Linh','Thanh Bình'];ix=0
    def chuan(ten):
        return ' '.join(w[:1].upper()+w[1:].lower() for w in str(ten).strip().split())
    def them_vai(ten,info=None):
        ten=chuan(ten)
        if ten not in vai: vai[ten]={'vaiTro':'','giong':'','doCu':''}
        if info:
            for k,v in info.items():
                if v: vai[ten][k]=v
        return ten
    for raw in str(script or '').splitlines():
        line=raw.strip()
        if not line: continue
        m=re.match(r'^(?:TÊN|TEN|TIÊU ĐỀ)\s*:\s*(.+)$',line,re.I)
        if m: tieu_de=m.group(1).strip();continue
        if re.match(r'^(?:THỂ LOẠI|THỜI LƯỢNG|TẬP|CHƯƠNG|PHẦN|HỒI)\b[^:]*:',line,re.I): continue
        m=re.match(r'^VAI\s*:\s*(.+)$',line,re.I)
        if m:
            ve=m.group(1);eq=ve.find('=')
            ten=ve[:eq] if eq>=0 else ve.split(',')[0]
            rest=ve[eq+1:] if eq>=0 else ve[len(ten):]
            info={}
            for phan in re.split(r'[,;]',rest):
                pp=phan.strip()
                g=re.match(r'^giọng\s+(.+)$',pp,re.I);d=re.match(r'^đạo cụ\s+(.+)$',pp,re.I)
                if g: info['giong']=g.group(1).strip()
                elif d: info['doCu']=d.group(1).strip()
                elif pp and not re.search(r'thường trực|theo tập',pp,re.I):
                    info['vaiTro']=(info.get('vaiTro','')+', '+pp).strip(', ')
            them_vai(ten,info);continue
        if re.match(r'^(?:CẢNH|BỐI CẢNH|NƠI|ĐỊA ĐIỂM)\b',line,re.I): continue
        if re.match(r'^(?:ÂM THANH|TIẾNG|SFX)\s*:',line,re.I): continue
        if re.match(r'^\[.+\]$',line) or re.match(r'^\(.+\)$',line): continue
        m=re.match(r'^([A-ZÀ-ỸĐ][^:()]{0,29}?)\s*(?:\([^)]*\))?\s*:\s*(.+)$',line)
        if m and len(m.group(1).split())<=4:
            ten=them_vai(m.group(1));loi=m.group(2).strip()
            loi=re.sub(r'^\([^)]*\)\s*','',loi).strip()
            if loi: cau.append((ten,loi))
            continue
        ten=them_vai('Người kể',{'vaiTro':'người dẫn chuyện'})
        cau.append((ten,line))
    if khoa:
        for ten,k in khoa.items():
            if isinstance(k,dict): them_vai(ten,{'vaiTro':k.get('vaiTro'),'doCu':k.get('doCu'),'giong':k.get('giong')})
    out=[]
    for ten,loi in cau:
        v=vai.get(ten,{})
        g=v.get('giong') or _giong_tu_dong(ten,v.get('vaiTro',''))
        if not g:
            g=xoay[ix%len(xoay)];ix+=1
        if ten=='Người kể' and not v.get('giong'): g=giong_ke or g
        out.append((loi,g))
    return tieu_de,out

def doc_nhieu_giong(cau_giong,tam):
    """cau_giong: [(loi,giong)] -> danh sach file wav cung thu tu."""
    if os.environ.get("FAKE_TTS"):
        return doc_giong([c for c,_ in cau_giong],'Ngọc Huyền',tam)
    from vieneu import Vieneu
    try: tts=Vieneu(precision="fp32")
    except TypeError: tts=Vieneu()
    ds=[str(x[1] if isinstance(x,(list,tuple)) else x) for x in tts.list_preset_voices()]
    da_them=set()
    def chuan_giong(g):
        g=g or 'Ngọc Huyền'
        if g in GIONG_CLONE:
            if g not in da_them:
                tep_ref,gioi=GIONG_CLONE[g]
                tts.add_voice(g,str(GOC/"engine/assets/giong"/tep_ref),denoise=True,gender=gioi,
                              description="Giọng clone của chủ app")
                da_them.add(g)
            return g
        if g in ds: return g
        hit=next((d for d in ds if g.lower() in d.lower() or d.lower() in g.lower()),None)
        return hit or ('Ngọc Huyền' if 'Ngọc Huyền' in ds else ds[0])
    tep=[]
    for i,(c,g) in enumerate(cau_giong):
        gg=chuan_giong(g);p=tam/f"g{i:03d}.wav"
        try:
            tts.save(tts.infer(c,voice=gg),str(p))
            if thoi_luong_file(p)<0.2: raise RuntimeError("không ra tiếng")
        except Exception as e:
            log("Câu không đọc được, để im lặng:",c[:50],e)
            chay([FF,"-v","error","-y","-f","lavfi","-i",f"anullsrc=r={SR}:cl=mono",
                  "-t",str(max(1.0,len(c.split())/3.2)),str(p)])
        tep.append(p);log(f"Giọng {i+1}/{len(cau_giong)} [{gg}]: {c[:50]}")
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


def tao_tieng_duoi(tong, bat_dau, hanh_dong, tam, quai='bachtuoc'):
    """Tiếng động cơ + gió + quái gầm/đập/laze sinh bằng code, khớp từng cảnh."""
    import array, random, wave
    sr = 48000
    n = int(tong * sr)
    a = array.array('f', bytes(4 * n))
    rnd = random.Random(20270101)
    pha = 0.0; loc = 0.0
    for i in range(n):
        t = i / sr
        f0 = 52 + 26 * (0.5 + 0.5 * math.sin(t * 0.62)) + 7 * math.sin(t * 5.1)
        pha += 2 * math.pi * f0 / sr
        dong_co = (2 * ((pha / (2 * math.pi)) % 1) - 1) * 0.10 + math.sin(pha * 2) * 0.05
        loc += (rnd.uniform(-1, 1) - loc) * 0.06
        a[i] = dong_co + loc * 0.16  # gió
    def them(t0, dai, fn, vol=1.0):
        i0 = int(t0 * sr); i1 = min(n, i0 + int(dai * sr))
        for i in range(i0, i1):
            a[i] += fn((i - i0) / sr) * vol
    # buoc chan/xuc tu quai theo nhip chay hinh (NHIP_QUAI duoi.js), tieng cham dung khung chan dap
    NHIP = {'bachtuoc': 8.2, 'xanh': 9.74, 'robot': 9.74, 'khunglong': 10.7,
            'kaiju': 9.0, 'ranbien': 7.0, 'xuctu': 8.2}.get(quai, 9.74)
    tb = math.pi / NHIP
    while tb < tong:
        if quai in ('bachtuoc', 'xuctu'):  # xuc tu dap uot + bong bong
            them(tb, 0.34, lambda t: (math.sin(2*math.pi*(58-30*t)*t) * 0.42
                 + rnd.uniform(-1, 1) * math.exp(-t*16) * 0.22) * math.exp(-t*7))
        elif quai == 'ranbien':  # truon si si
            them(tb, 0.5, lambda t: rnd.uniform(-1, 1) * math.sin(math.pi*min(1, t/0.5)) * 0.13)
        elif quai == 'robot':  # chan kim loai coong
            them(tb, 0.3, lambda t: (math.sin(2*math.pi*44*t) * 0.5
                 + math.sin(2*math.pi*523*t) * math.exp(-t*26) * 0.16
                 + math.sin(2*math.pi*887*t) * math.exp(-t*34) * 0.1) * math.exp(-t*10))
        else:  # chan thit tram
            them(tb, 0.28, lambda t: math.sin(2*math.pi*40*t) * math.exp(-t*11) * 0.5)
        tb += math.pi / NHIP
    GAM = {  # (tan so dau, tan so cuoi, hai bac, nhieu) theo tung quai
        'bachtuoc': (72, 38, 0.10, 0.20), 'xuctu': (78, 42, 0.10, 0.18),
        'xanh': (95, 50, 0.20, 0.10), 'kaiju': (62, 32, 0.14, 0.12),
        'khunglong': (88, 44, 0.24, 0.08), 'ranbien': (150, 70, 0.06, 0.26),
        'robot': (120, 60, 0.30, 0.05)}
    f_dau, f_cuoi, hai, nhieu_gam = GAM.get(quai, GAM['xanh'])
    def gam_fn(t, dai=1.25):
        f = f_dau + (f_cuoi - f_dau) * min(1, t/dai)
        return (math.sin(2*math.pi*f*t) * 0.34 + math.sin(2*math.pi*f*2.02*t) * hai
                + rnd.uniform(-1, 1) * nhieu_gam) * math.sin(math.pi*min(1, t/dai))**1.5
    def manh_vo(t0, vol=0.3):  # manh vo/manh kinh roi lac cach sau va cham
        for k in range(7):
            them(t0 + 0.12 + k*0.11 + rnd.random()*0.05, 0.16,
                 lambda t, f=1900+rnd.random()*2600: math.sin(2*math.pi*f*t) * math.exp(-t*42) * vol)
        them(t0 + 0.1, 0.8, lambda t: rnd.uniform(-1, 1) * math.exp(-t*5.5) * vol * 0.55)
    def whoosh(t0, dai=0.9, vol=0.2):  # vat bay qua
        them(t0, dai, lambda t: rnd.uniform(-1, 1) * math.sin(math.pi*min(1, t/dai))**2 * vol)
    # còi xe đầu phim
    for t0 in (0.25, 0.75):
        them(t0, 0.32, lambda t: math.sin(2*math.pi*392*t) * 0.16 * min(1, t*30) * min(1, (0.32-t)*20))
    for idx, (t0, act) in enumerate(zip(bat_dau, hanh_dong)):
        # quái gầm đầu mỗi cảnh, đúng chất từng quái
        them(t0 + 0.05, 1.25, lambda t: gam_fn(t))
        dai_canh = (bat_dau[idx+1] - t0) if idx + 1 < len(bat_dau) else max(3.0, tong - t0)
        if act == 'dam':
            # khop suKienVaCham trong duoi.js: trung xe khi (idx*7)%3!=0, con lai hut mat duong
            trung = ((idx * 7) % 3) != 0
            if trung:  # dap trung xe: kim loai vang + keo xoc + vo kinh
                them(t0 + dai_canh*0.5, 1.1, lambda t: (
                    math.sin(2*math.pi*58*t) * math.exp(-t*8) * 0.9 +
                    math.sin(2*math.pi*740*t) * math.exp(-t*16) * 0.30 +
                    math.sin(2*math.pi*1240*t) * math.exp(-t*26) * 0.18 +
                    rnd.uniform(-1, 1) * math.exp(-t*13) * 0.55))
                them(t0 + dai_canh*0.5 + 0.12, 0.55, lambda t:
                    rnd.uniform(-1, 1) * math.exp(-t*5) * 0.22)  # keo xoc than xe
                manh_vo(t0 + dai_canh*0.5, 0.34)  # kinh vo + manh roi
                them(t0 + dai_canh*0.42, 0.5, lambda t:  # lop xe ret khi ne
                    math.sin(2*math.pi*(1150+700*t)*t) * math.sin(math.pi*min(1, t/0.5)) * 0.07)
            else:  # dap hut xuong duong: thud + nut vo
                them(t0 + dai_canh*0.5, 0.85, lambda t: (
                    math.sin(2*math.pi*46*t) * math.exp(-t*7) * 1.0 +
                    rnd.uniform(-1, 1) * math.exp(-t*18) * 0.5))
        elif act in ('laze', 'phun'):
            for k in range(3):
                # tia trung mat duong canh xe (khop su kien hut_duong .30/.52/.74)
                them(t0 + dai_canh*(0.30+0.22*k), 0.5, lambda t: (
                    math.sin(2*math.pi*52*t) * math.exp(-t*10) * 0.65 +
                    rnd.uniform(-1, 1) * math.exp(-t*20) * 0.4))
                them(t0 + dai_canh*(0.25+0.18*k), 0.34, lambda t: (
                    (1 if math.sin(2*math.pi*(1500-3200*t)*t) > 0 else -1) * 0.075 *
                    min(1, t*40) * min(1, (0.34-t)*25)) if act == 'laze' else
                    rnd.uniform(-1, 1) * 0.20 * min(1, t*25) * min(1, (0.34-t)*18))
        elif act == 'nhay':
            # dap dat o ph .85 (khop su kien dap_dat + song xung kich)
            them(t0 + dai_canh*0.85, 0.9, lambda t: (
                math.sin(2*math.pi*44*t) * math.exp(-t*6) * 1.05 +
                rnd.uniform(-1, 1) * math.exp(-t*15) * 0.5))
        elif act == 'duoi_sat':
            # quai quet sat nha/cay giua canh: tieng quet + manh vo roi
            them(t0 + dai_canh*0.42, 0.9, lambda t:
                rnd.uniform(-1, 1) * math.sin(math.pi * min(1, t/0.9)) * 0.16)
            them(t0 + dai_canh*0.55, 0.4, lambda t:
                rnd.uniform(-1, 1) * math.exp(-t*18) * 0.3)
        elif act in ('cuon_nem','nem_xe','nho_den','ten_lua'):
            # vat nem/ten lua cham duong o ph .72: no + kim loai vo
            whoosh(t0 + dai_canh*0.55, dai_canh*0.17, 0.22)
            them(t0 + dai_canh*0.72, 1.0, lambda t: (
                math.sin(2*math.pi*50*t) * math.exp(-t*7) * 1.0 +
                math.sin(2*math.pi*860*t) * math.exp(-t*18) * 0.28 +
                rnd.uniform(-1, 1) * math.exp(-t*12) * 0.6))
            manh_vo(t0 + dai_canh*0.72, 0.3)
            for dt_nay, vol_nay in ((0.46, 0.45), (0.92, 0.24)):  # nay lai dung nhip hinh
                them(t0 + dai_canh*0.72 + dt_nay, 0.4, lambda t, v=vol_nay: (
                    math.sin(2*math.pi*56*t) * math.exp(-t*10) * v
                    + rnd.uniform(-1, 1) * math.exp(-t*16) * v * 0.5))
            if act == 'ten_lua':
                for k in range(3):
                    them(t0 + dai_canh*(0.30+0.13*k), 0.7, lambda t:
                        rnd.uniform(-1, 1) * math.sin(math.pi*min(1,t/0.7)) * 0.22)
        elif act in ('dap_vo','giat_dien','quat_duoi','truot_nga','can_tha','lao_vo','leo_nha'):
            # cham o ph .55
            them(t0 + dai_canh*0.55, 0.95, lambda t: (
                math.sin(2*math.pi*48*t) * math.exp(-t*7) * 0.95 +
                rnd.uniform(-1, 1) * math.exp(-t*14) * 0.55))
            manh_vo(t0 + dai_canh*0.55, 0.26)
            if act == 'giat_dien':
                them(t0 + dai_canh*0.55, 0.8, lambda t:
                    (1 if rnd.random() > 0.5 else -1) * 0.16 * math.exp(-t*4))
            elif act == 'can_tha':  # ham can + kim loai keo xoc
                them(t0 + dai_canh*0.5, 0.7, lambda t:
                    math.sin(2*math.pi*(210-90*t)*t) * math.sin(math.pi*min(1, t/0.7)) * 0.2)
            elif act == 'quat_duoi':
                whoosh(t0 + dai_canh*0.3, dai_canh*0.25, 0.26)
            elif act == 'truot_nga':  # truot dai truoc khi dap
                them(t0 + dai_canh*0.22, dai_canh*0.33, lambda t:
                    rnd.uniform(-1, 1) * math.sin(math.pi*min(1, t/(dai_canh*0.33))) * 0.17)
            elif act == 'leo_nha':  # xuc tu bam tuong + gach vo
                them(t0 + dai_canh*0.3, 0.9, lambda t:
                    rnd.uniform(-1, 1) * math.exp(-t*3.2) * 0.16)
        elif act == 'gam':
            them(t0 + dai_canh*0.28, 1.7, lambda t: gam_fn(t, 1.7) * 1.5)
        elif act == 'phun_muc':  # phun uot xi xi
            them(t0 + dai_canh*0.28, dai_canh*0.5, lambda t:
                rnd.uniform(-1, 1) * math.sin(math.pi*min(1, t/(dai_canh*0.5))) * 0.2
                + math.sin(2*math.pi*64*t) * math.sin(math.pi*min(1, t/(dai_canh*0.5))) * 0.12)
        elif act == 'quet_mat':  # bip quet khoa muc tieu
            for k in range(3):
                them(t0 + dai_canh*(0.3+0.16*k), 0.22, lambda t, k=k:
                    math.sin(2*math.pi*(880+440*k)*t) * math.sin(math.pi*min(1, t/0.22)) * 0.1)
        elif act == 'thoat':
            them(t0 + dai_canh*0.55, 0.4, lambda t: math.sin(2*math.pi*440*t) * 0.14 * min(1, t*30) * min(1, (0.4-t)*20))
    # hanh dong nho xen ke moi 2.4s (chop hut whoosh / gam nho / nhay vo dap dat)
    seg = 0
    while seg * 2.4 < tong:
        loai = (seg * 7) % 6
        if loai == 0:
            whoosh(seg * 2.4 + 0.55, 0.75, 0.17)
        elif loai == 1:
            them(seg * 2.4 + 0.45, 0.95, lambda t: gam_fn(t, 0.95) * 0.8)
        elif loai == 2:
            them(seg * 2.4 + 1.2, 0.55, lambda t: (
                math.sin(2*math.pi*46*t) * math.exp(-t*8) * 0.7
                + rnd.uniform(-1, 1) * math.exp(-t*15) * 0.35))
        seg += 1
    peak = max(0.001, max(abs(x) for x in a))
    he = 0.92 / peak if peak > 0.92 else 1.0
    ra = tam / "sfx_duoi.wav"
    with wave.open(str(ra), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes(b"".join(
            int(math.tanh(x * he * 1.15) * 30000).to_bytes(2, "little", signed=True) for x in a))
    return ra


def tron_nhac(giong_wav, nhac, tong, tam, sfx=None):
    f = GOC / "engine/assets/nhac" / f"{nhac}.m4a"
    ra = tam / "tieng.m4a"
    if sfx is not None:
        co_nhac = nhac and nhac != "tat" and f.exists()
        cmd = [FF, "-v", "error", "-y", "-i", str(giong_wav)]
        if co_nhac:
            cmd += ["-stream_loop", "-1", "-i", str(f)]
        cmd += ["-i", str(sfx)]
        if co_nhac:  # nhac tu ha khi SFX lon (sidechain), thuyet minh giu ro
            fc = (f"[0:a]volume=1.0[g];[1:a]volume=0.07,atrim=0:{tong:.3f}[n0];"
                  f"[2:a]volume=0.85,atrim=0:{tong:.3f},asplit=2[s][sk];"
                  "[n0][sk]sidechaincompress=threshold=0.07:ratio=7:attack=8:release=320[n];"
                  "[g][n][s]amix=inputs=3:duration=first:dropout_transition=0:normalize=0,"
                  "loudnorm=I=-14:TP=-1.5:LRA=11[a]")
        else:
            fc = (f"[0:a]volume=1.0[g];[1:a]volume=0.85,atrim=0:{tong:.3f}[s];"
                  "[g][s]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,"
                  "loudnorm=I=-14:TP=-1.5:LRA=11[a]")
        cmd += ["-filter_complex", fc, "-map", "[a]", "-c:a", "aac", "-b:a", "160k", str(ra)]
        chay(cmd)
        return ra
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
                page.wait_for_function("window.__ready===true", timeout=180000)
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
    tam = pathlib.Path("tam"); tam.mkdir(exist_ok=True)
    out = pathlib.Path("out"); out.mkdir(exist_ok=True)
    t0 = time.time()
    che_do = job.get("che_do") if job.get("che_do") in ("phim", "khoe", "xe", "duoi") else "phim"
    script = str(job.get("script") or "")
    if che_do == "khoe":
        cau_giong = [(c, job.get("giong") or "Ngọc Huyền") for c in KHOE_CAU]
        tieu_de = (job.get("tieu_de") or "Phố Việt 3D").strip()[:80]
    elif che_do == "duoi":
        duoi = job.get("duoi") if isinstance(job.get("duoi"), dict) else {}
        canh_duoi = [c for c in (duoi.get("canh") or []) if isinstance(c, dict) and str(c.get("chu") or "").strip()][:15]
        if not canh_duoi:
            cau0 = [re.sub(r"\s+", " ", d).strip() for d in script.splitlines() if d.strip()][:15]
            canh_duoi = [{"chu": c} for c in cau0] or [{"chu": "Quái khổng lồ đuổi theo xe, chạy mau!"}]
        cau_giong = [(str(c["chu"]).strip()[:160], job.get("giong") or "Ngọc Huyền") for c in canh_duoi]
        tieu_de = (job.get("tieu_de") or "Xe bị quái đuổi").strip()[:80]
    elif che_do == "xe":
        cau = [re.sub(r"\s+", " ", d).strip() for d in script.splitlines()]
        cau = [c for c in cau if c][:40] or ["Phố Việt ba D, dựng hoàn toàn bằng code."]
        cau_giong = [(c, job.get("giong") or "Ngọc Huyền") for c in cau]
        tieu_de = (job.get("tieu_de") or "Phố Việt 3D").strip()[:80]
    else:
        td, cau_giong = doc_kich_ban(script, job.get("giong") or "Ngọc Huyền", job.get("khoa"))
        cau_giong = cau_giong[:80]
        if not cau_giong:
            cau_giong = [("Phim ba D, dựng hoàn toàn bằng code.", job.get("giong") or "Ngọc Huyền")]
        tieu_de = (job.get("tieu_de") or td or "Phim 3D").strip()[:80]
    cau = [c for c, _ in cau_giong]
    tep = doc_nhieu_giong(cau_giong, tam)
    nghi = 0.35
    dai_cau = [thoi_luong_file(p) + nghi for p in tep]
    tong = max(8.0, sum(dai_cau) + 0.9)
    if che_do == "khoe":
        tong = max(tong, 24.0)
        # kéo đều thời lượng câu cho khớp dòng thời gian khoe 24s của máy cảnh
        he = (tong - 0.9) / max(1.0, sum(dai_cau))
        dai_cau = [d * he for d in dai_cau]
    sfx = None
    if che_do == "duoi":
        do_dai = duoi.get("do_dai") if duoi.get("do_dai") in (30, 60, 90) else 60
        moi_canh = do_dai / max(1, len(dai_cau))
        dai_cau = [max(d, moi_canh) for d in dai_cau]
        tong = max(12.0, sum(dai_cau) + 0.9)
        bat_dau, acc = [], 0.0
        for d in dai_cau:
            bat_dau.append(acc); acc += d
        sfx = tao_tieng_duoi(tong, bat_dau,
                             [str(c.get("hanh_dong") or "duoi_sat") for c in canh_duoi], tam,
                             duoi.get("quai") or "bachtuoc")
    giong_wav = ghep_tieng(tep, nghi, tam, tong)
    tieng = tron_nhac(giong_wav, re.sub(r"[^a-z0-9_]", "", str(job.get("nhac") or "tram_lang")), tong, tam, sfx=sfx)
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
                "may": "phim" if che_do == "phim" else "duoi" if che_do == "duoi" else "xe",
                "theLoai": str(job.get("the_loai_test") or "")[:40],
                "kichBan": script if che_do == "phim" else cau,
                "khoa": job.get("khoa") if isinstance(job.get("khoa"), dict) else None,
                "canhMacDinh": str(job.get("canh_mac_dinh") or "làng quê, sân nhà, buổi sáng")[:120],
                "giongKe": job.get("giong") or "Ngọc Huyền",
                "canh": job.get("canh") if job.get("canh") in ("dem", "ngay") else "dem",
                "tocDo": min(2.0, max(0.4, float(job.get("toc_do") or 1))),
                "gocMay": job.get("goc_may") if job.get("goc_may") in
                          ("tu_dong", "sau", "truoc", "ngang", "cao", "thap") else "tu_dong",
                "drift": job.get("drift") is True,
                "hud": job.get("hud") is True,
                "khung": b, "chatLuong": "vua", "cheDo": che_do,
                "tieuDe": tieu_de, "thoiLuongCau": dai_cau,
                "map": duoi.get("map") if che_do == "duoi" else "pho",
                "xe": duoi.get("xe") if che_do == "duoi" else "buyt",
                "quai": duoi.get("quai") if che_do == "duoi" else "bachtuoc",
                "kieu": duoi.get("kieu") if che_do == "duoi" else "ruot",
                "doDai": duoi.get("do_dai") if che_do == "duoi" else 60,
                "yTuong": str(duoi.get("y_tuong") or "")[:300] if che_do == "duoi" else "",
                "canhDuoi": ([{"chu": str(c["chu"])[:160], "map": c.get("map") or duoi.get("map") or "pho",
                           "goc": c.get("goc") or "sau", "hanhDong": c.get("hanh_dong") or "duoi_sat"}
                          for c in canh_duoi] if che_do == "duoi" else None),
                "assetBase": "assets/", "choModel": True,
                "kyThuat": {k: (job.get("ky_thuat") or {}).get(k) is not False for k in
                            ["noise", "normal", "roughness", "ao", "hdri", "shadow", "reflection",
                             "sss", "particles", "volumetric", "blur", "grading"]},
            }
            thu = tam / f"khung_{b}"
            n = render_khung(opts, tong, fps, thu, so_luong=int(os.environ.get("SO_LUONG", "2" if che_do == "phim" else "4")))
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
    info = {"ok": True, "loai": "phim3d", "chu": str(job.get("chu") or ""), "title": tieu_de, "seconds": round(tong, 1),
            "file": ten + ".mp4" if "doc" in ban else ten + "_ngang_16x9.mp4",
            "file_ngang": ten + "_ngang_16x9.mp4" if ban == ["doc", "ngang"] else "",
            "khung": khung, "co_doc": "doc" in ban, "che_do": che_do,
            "script": script if che_do == "phim" else "\n".join(cau), "bai": tieu_de + "\n" + (script if che_do == "phim" else "\n".join(cau)), "duoi": duoi if che_do == "duoi" else None,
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

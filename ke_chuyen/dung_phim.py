# -*- coding: utf-8 -*-
"""Dựng phim người que từ kịch bản.  python ke_chuyen/dung_phim.py job.json out
job.json = {"id": "...", "script": "...", "kenh": "...", "nhac_vol": 50}
FAKE_TTS=1: thử nhanh không cần giọng đọc."""
import base64, difflib, json, os, re, subprocess, sys, time, unicodedata
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter, resample_poly

HERE = os.path.dirname(os.path.abspath(__file__)); GOC = os.path.dirname(HERE); SR = 44100; FPS = 30
FF = os.environ.get('FFMPEG', 'ffmpeg')
# watermark mờ hai góc (trên trái + dưới phải) cho mọi phim dựng ra
_FONT = os.path.join(GOC, 'engine', 'assets', 'fonts', 'Montserrat.ttf').replace('\\', '/').replace(':', '\\:')
WM = (f"drawtext=fontfile='{_FONT}':text='by thb.id.vn':fontsize=h*0.022:fontcolor=white@0.38:shadowcolor=black@0.35:shadowx=2:shadowy=2:x=28:y=24,"
      f"drawtext=fontfile='{_FONT}':text='by thb.id.vn':fontsize=h*0.022:fontcolor=white@0.38:shadowcolor=black@0.35:shadowx=2:shadowy=2:x=w-tw-28:y=h-th-24")
def log(*a): print(*a, flush=True)

# ---------------- lời đọc ----------------
def phat_am():
    try: d = json.load(open(os.path.join(GOC, 'engine', 'phat_am.json'), encoding='utf-8'))
    except Exception: d = {}
    mp = {k.strip().lower(): v.strip() for k, v in d.items() if k.strip() and v.strip()}
    rx = re.compile(r'(?<!\w)(' + '|'.join(re.escape(k) for k in sorted(mp, key=len, reverse=True)) + r')(?!\w)', re.I) if mp else None
    return rx, mp
def sach(t, rx, mp):
    if rx: t = rx.sub(lambda m: mp.get(m.group(1).lower(), m.group(1)), t)
    t = re.sub(r'(\d)\.(\d{3})(?!\d)', r'\1\2', t); t = re.sub(r'(\d)\.(\d{3})(?!\d)', r'\1\2', t)
    t = re.sub(r'(\d)\s*%', r'\1 phần trăm', t); t = re.sub(r'(\d)\s*[–-]\s*(\d)', r'\1 đến \2', t)
    t = t.replace('…', ', ').replace('...', ', ').replace('–', ', ').replace('—', ', ').replace('&', ' và ')
    t = re.sub(r'["“”\[\]{}<>#|_~^@*()]', ' ', t); t = re.sub(r'\s*,\s*([.!?])', r'\1', t)
    return re.sub(r'\s+', ' ', re.sub(r'(\s*,\s*){2,}', ', ', t)).strip(' ,')
def tron(s):
    s = unicodedata.normalize('NFC', s.lower()); s = re.sub(r'[^\w\s]', ' ', s); return ' '.join(s.split())

_SO = {'một': '1', 'hai': '2', 'ba': '3', 'bốn': '4', 'năm': '5', 'sáu': '6', 'bảy': '7', 'tám': '8', 'chín': '9', 'mười': '10'}
def so_chu(s): return ' '.join(_SO.get(w, w) for w in s.split())

# Chỉ dùng giọng miền Bắc: giọng Nam/Trung đổi sang giọng Bắc cùng giới
GIONG_BAC = ['Hải Đăng', 'Quốc Tuấn', 'Phạm Tuyên', 'Xuân Vĩnh', 'Thiện Minh', 'Thanh Bình', 'Minh Đức', 'Thiền Tâm Đức', 'Adam bựa',
             'Đoan Trang', 'Ngọc Huyền', 'Trúc Ly', 'Ngọc Linh', 'Quỳnh Anh', 'Mai Anh']
# Tên giọng theo tuổi cũ KHÔNG tồn tại trong VieNeu (chỉ có 25 preset thật) nên
# trước đây mọi vai bé/thiếu niên/già rơi về 1 giọng dự phòng. Đổi sang preset
# Bắc thật đúng giới tính + gần cao độ mục tiêu nhất (đo 30/12/2026: VieNeu KHÔNG có preset bé trai/bé gái; bé trai dùng giọng NAM Bắc trẻ nhất Adam bựa 158Hz/Quốc Tuấn 146Hz, bé gái Trúc Ly 242Hz nữ Bắc,
# Đoan Trang 229-246Hz thiếu niên nữ, Mai Anh 205-212Hz mẹ, Ngọc Linh
# 200-203Hz bà, Thiện Minh 106-117Hz chú trung niên), không resample đổi cao độ.
DOI_BAC = {'Quang Sơn': 'Phạm Tuyên', 'Thái Sơn': 'Thiện Minh', 'Minh Triết': 'Minh Đức', 'Đức Trí': 'Thanh Bình', 'Adam': 'Hải Đăng',
           'Ngọc Trân': 'Trúc Ly', 'Thùy Dung': 'Mai Anh', 'Thục Đoan': 'Ngọc Linh', 'Mỹ Duyên': 'Quỳnh Anh', 'Kim Thanh': 'Đoan Trang',
           'Bé Nam Minh Quang': 'Adam bựa', 'Bé Nam Xuân Trường': 'Quốc Tuấn', 'Bé Nam Mỏ Cày': 'Thanh Bình', 'Bé Nam Áo Nâu': 'Minh Đức',
           'Bé Nữ Bảo Ngọc': 'Trúc Ly', 'Bé Nữ Khánh Ly': 'Quỳnh Anh', 'Bé Nữ Quỳnh Yến': 'Đoan Trang', 'Bé Nữ Gia Hân': 'Mai Anh',
           'Thiếu Niên Nam Thành An': 'Adam bựa', 'Thiếu Niên Nam Anh Khôi': 'Minh Đức', 'Thiếu Niên Nam Việt Anh': 'Thanh Bình', 'Thiếu Niên Nam Đức Hiếu': 'Quốc Tuấn',
           'Thiếu Niên Nữ Minh Thư': 'Đoan Trang', 'Thiếu Niên Nữ Thanh Huyền': 'Quỳnh Anh', 'Thiếu Niên Nữ Hà Vy': 'Mai Anh', 'Thiếu Niên Nữ Bình An': 'Ngọc Linh',
           'Thanh Niên Nam Hiken': 'Quốc Tuấn', 'Thanh Niên Nam Đình Duy': 'Minh Đức',
           'Thanh Niên Nữ Khánh Vy': 'Mai Anh', 'Thanh Niên Nữ Thuần': 'Ngọc Linh', 'Thanh Niên Nữ Anh Thư': 'Trúc Ly',
           'Thanh Niên Nữ Giang Ơi': 'Quỳnh Anh', 'Thanh Niên Nữ Sunhuyn': 'Đoan Trang',
           'Trung Niên Nam Thành Trung': 'Thiện Minh', 'Trung Niên Nam Quang Minh': 'Xuân Vĩnh',
           'Trung Niên Nam Quyền Linh': 'Phạm Tuyên', 'Trung Niên Nam Trần Ngọc San': 'Quốc Tuấn',
           'Trung Niên Nữ Thảo Vân': 'Mai Anh', 'Trung Niên Nữ Hà Phương': 'Ngọc Linh',
           'Trung Niên Nữ Kim Cúc': 'Đoan Trang', 'Trung Niên Nữ Mỹ Linh': 'Quỳnh Anh',
           'Già Nam Ông Gát Chim': 'Phạm Tuyên', 'Già Nam Tư Cang': 'Thiền Tâm Đức', 'Già Nam Bảy Núi': 'Xuân Vĩnh',
           'Già Nam Núi Cấm': 'Thanh Bình', 'Già Nam Ông Út': 'Thiện Minh',
           'Già Nữ Bà Ngoại': 'Ngọc Linh', 'Già Nữ Bà 80': 'Mai Anh', 'Già Nữ Bà Âm Phủ': 'Đoan Trang', 'Già Nữ Bà 90': 'Quỳnh Anh'}
# Giong MOI clone tu mau Tom gui 30/12/2026, them vao thu vien, giu nguyen giong cu.
# Nu thanh nien clone da bo theo Tom, vai nu thanh nien giu Quynh Anh.
GIONG_CLONE = {  # ten hien thi: (file ref trong engine/assets/giong, gender)
    'Ông clone': ('ong_clone.wav', 'male'),
    'Nam thanh niên clone': ('nam_thanh_nien_clone.wav', 'male'),
    'Bác sĩ clone': ('bac_si_clone.wav', 'male'),
    'Bác sĩ clone 2': ('bac_si_clone_2.wav', 'male'),
    'Bà Ú clone': ('ba_u_clone.wav', 'female'),
    'Hương clone': ('huong_clone.wav', 'female'),
    'Cô em clone': ('co_em_clone.wav', 'female'),
    'Mít clone': ('mit_clone.wav', 'female'),
    'Khánh clone': ('khanh_clone.wav', 'male'),
    'Tuấn clone': ('tuan_clone.wav', 'male'),
    'Thoa clone': ('thoa_clone.wav', 'female'),
}
def giong_bac(g):
    g = (g or '').strip()
    if g.startswith('vieneu:'): return g
    if g in GIONG_CLONE or g.startswith('clone:'): return g
    if g in GIONG_BAC: return g
    for k, v in DOI_BAC.items():
        if k.lower() == g.lower(): return v
    return g  # giữ nguyên tên để bước sau chọn giọng dự phòng đúng giới, không ép sang giọng nam

def doi_cao_toc(x, cao=0, toc=1):
    # KHÔNG đổi cao độ bằng resample: hạ giọng làm tiếng ồm, nhân vật nữ nghe như nam.
    # Chỉ đổi nhịp bằng atempo (giữ cao độ) khi toc khác 1 rõ rệt.
    if not toc or abs(toc - 1) < .015: return x
    r = subprocess.run([FF, '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                        '-af', f'atempo={toc:.3f}', '-f', 'f32le', '-'],
                       input=x.astype(np.float32).tobytes(), capture_output=True)
    return np.frombuffer(r.stdout, np.float32).copy() if r.stdout else x

# Nhịp cảm xúc theo số đo 10 tập gần nhất kênh mẫu (30/12/2026): tốc độ đều
# 3,1-3,6 chữ/giây mọi cảm xúc, âm lượng phẳng, nghỉ ngắn (trung vị 0,30s),
# cuối câu hạ giọng kể cả câu hỏi; buồn bằng biến thiên cao độ rộng chứ không
# chậm/nhỏ, hầu như không thở dài/nấc/cười thành tiếng.
CAM_XUC = {  # e: (hệ số nhịp, hệ số âm lượng, nghỉ trước giây, cue VieNeu)
    'buon': (.97, .96, .12, ''), 'khoc': (.94, .94, .18, '[thở dài] '),
    'het': (1.03, 1.01, .06, ''), 'cuoi': (1.03, 1.01, .06, ''),
    'gian': (1.03, 1.01, .05, ''), 'ngac': (1.02, 1.03, .10, ''),
    'vua': (1.02, 1.0, .06, ''), 'lanh': (.97, .95, .12, ''), 'n': (1.00, 1.00, .06, ''),
}
_CUOI_THAT = re.compile(r'\b(cười|haha|ha ha|hihi|hi hi|khì khì|khúc khích)\b', re.I)
def chu_cam_xuc(chu, e):
    """Chèn cue cảm xúc vào câu đọc (không đổi chữ để Whisper chấm).
    [thở dài] chỉ ở khóc; [cười] chỉ khi nhân vật cười thật trong lời kịch bản,
    mừng/vui thường không cười thành tiếng như kênh mẫu."""
    _, _, _, cue = CAM_XUC.get(e or 'n', CAM_XUC['n'])
    if e in ('cuoi', 'het') and _CUOI_THAT.search(chu): cue = '[cười] '
    if e == 'het' and not chu.endswith('!'):
        chu = chu.rstrip('.') + '!'
    elif e == 'ngac' and not chu.endswith(('?', '!')):
        chu = chu.rstrip('.') + '?!' if '?' not in chu else chu
    return cue + chu
# Bo giong theo vai (mau Tom gui 30/12/2026, chi hoc phong cach/thong so, khong clone):
# ong gia Thanh Binh gian nhip .93 nghi .28, buon .92 nghi .35 (gian bang luc/bien thien,
# khong het deu; cuoi thuong xuong giong); nam thanh nien Hai Dang nhip .88 nghi .18;
# nu thanh nien Quynh Anh hien dien +2dB@1.2kHz; bac si Quoc Tuan nhip .90 nghi .22.
# nhip trong bang la he so tong (thay toc tuoi * he cam xuc de khong cham hai lan).
GIONG_VAI = {
    'Thanh Bình': {'nhip': {'gian': .93, 'buon': .92, 'khoc': .92},
                   'nghi': {'gian': .28, 'buon': .35, 'khoc': .35},
                   'tram': 2.5, 'tram_f': 200, 'choi': -3.0},
    'Hải Đăng': {'nhip_mac': .88, 'nghi_mac': .18, 'tram': 2.5, 'tram_f': 200, 'choi': -3.0},
    'Quỳnh Anh': {'nhip_mac': .97, 'nghi_mac': .15, 'tram': 2.0, 'tram_f': 200, 'hien': 2.0, 'choi': -3.0},
    'Quốc Tuấn': {'nhip_mac': .90, 'nghi_mac': .22, 'tram': 3.0, 'tram_f': 200, 'hien': 1.5, 'choi': -2.5},
}
def nhip_cam_xuc(x, e, toc=1, giong=None, sac=None):
    he, am, nghi, _ = CAM_XUC.get(e or 'n', CAM_XUC['n'])
    pf = GIONG_VAI.get(giong_bac(giong) if giong else '', {})
    if (e or 'n') in pf.get('nhip', {}):
        tong = pf['nhip'][e]; nghi = pf.get('nghi', {}).get(e, nghi)
    elif 'nhip_mac' in pf:
        tong = pf['nhip_mac'] * he; nghi = pf.get('nghi_mac', nghi)
    else:
        tong = (toc or 1) * he
    if sac == 'vang': tong *= 1.02; am *= 1.18
    elif sac == 'nho': tong *= .96; am *= .72
    elif sac == 'tram': tong *= .95; am *= .92
    x = doi_cao_toc(x, 0, max(.86, min(1.10, tong)))
    x = (x * am).astype(np.float32)
    if nghi: x = np.concatenate([np.zeros(int(SR * nghi), np.float32), x])
    return x

def doc_giong(loi, work):
    """Đọc mỗi câu vài lượt, cho Whisper nghe lại, giữ lượt rõ chữ nhất."""
    rx, mp = phat_am(); ra = []
    if os.environ.get('FAKE_TTS'):
        for l in loi:
            n = int(SR * max(.8, len(l['loi'].split()) / 4.4)); t = np.arange(n) / SR
            ra.append((np.sin(2 * np.pi * 170 * t) * .12 * np.abs(np.sin(t * 13))).astype(np.float32))
        return ra, []
    from vieneu import Vieneu
    try: tts = Vieneu(precision='fp32')
    except TypeError: tts = Vieneu()
    ds = [str(x[1] if isinstance(x, (list, tuple)) else x) for x in tts.list_preset_voices()]
    log('Giọng VieNeu có:', ', '.join(ds))
    GIONG_NU = ['Mai Anh', 'Trúc Ly', 'Ngọc Huyền', 'Trúc Ly', 'Ngọc Linh', 'Quỳnh Anh', 'Đoan Trang']
    _clone_da = set()
    def chon_giong(gb):
        if gb in GIONG_CLONE or gb.startswith('clone:'):
            ten = gb if gb in GIONG_CLONE else gb[6:].rsplit('.', 1)[0].replace('_', ' ')
            if ten not in _clone_da:
                tep_ref, gioi = GIONG_CLONE.get(gb, (gb[6:], 'female' if re.search(r'ba|huong|co', gb) else 'male'))
                duong = os.path.join(GOC, 'engine', 'assets', 'giong', tep_ref)
                tts.add_voice(ten, duong, denoise=True, gender=gioi, description='Giong moi clone tu mau Tom gui 30/12/2026, giu giong cu')
                _clone_da.add(ten); log('Đã nạp giọng clone mới:', ten)
            return ten
        if gb in ds: return gb
        hit = next((d for d in ds if gb.lower() in d.lower() or d.lower() in gb.lower()), None)
        if hit: return hit
        nu = bool(re.search(r'nữ|bà|mẹ|cô|chị|gái', gb, re.I)) or gb in GIONG_NU
        # dự phòng ĐÚNG GIỚI: nữ không bao giờ rơi sang giọng nam và ngược lại
        ung = [d for d in ds if bool(re.search(r'nữ|bà|ngọc huyền|mai anh|trúc ly|ngọc linh|quỳnh anh|đoan trang', d, re.I)) == nu]
        for ten in (GIONG_NU if nu else ['Hải Đăng', 'Thiện Minh', 'Thanh Bình', 'Quốc Tuấn']):
            if ten in ds: return ten
        return ung[0] if ung else ds[0]
    LUOT = int(os.environ.get('SO_LUOT', '3')); tep = []; giong_cua = []; cam = []
    for i, l in enumerate(loi):
        chu = sach(l['loi'], rx, mp); chu_doc = chu_cam_xuc(chu, l.get('e')); gb = giong_bac(l['giong']); f = []
        if gb.startswith('vieneu:'):
            sys.path.insert(0, os.path.join(GOC, 'engine'))
            import giong_vieneu as _gv
            _rec = _gv.tim(gb); _p = os.path.join(work, f'g{i:03d}_vn.wav')
            if _rec and _gv.doc_local(tts, chu, _rec, _p) and co_tieng(_p):
                log('  giọng VieNeu local:', _rec['ten']); f = [_p]; g = gb
            else:
                log('  VieNeu local chưa đọc được, dùng giọng cũ đúng giới')
                gb = 'Ngọc Huyền' if (_rec and _rec['gioi'] == 'nữ') else 'Hải Đăng'; g = chon_giong(gb)
        else:
            g = chon_giong(gb)
        for k in range(LUOT if not f else 0):
            p = os.path.join(work, f'g{i:03d}_{k}.wav')
            try:
                tts.save(tts.infer(chu_doc, voice=g), p)
                if co_tieng(p): f.append(p)
                else: log('  câu không ra tiếng, đọc lại', i, k)
            except Exception as e: log('  lỗi giọng', i, k, e)
        if not f:                                                       # một câu hỏng không được làm hỏng cả phim
            p = os.path.join(work, f'g{i:03d}_im.wav'); n = int(SR * max(1, len(chu.split()) / 4)); wavfile.write(p, SR, np.zeros(n, np.int16)); cam.append(l['loi']); log('  BỎ QUA câu không đọc được:', l['loi'][:60]); f = [p]
        giong_cua.append(g); tep.append((chu, f, chu_doc)); log(f'  giọng {i + 1}/{len(loi)} {g}: {chu[:50]}')
    kt = []; m = None
    try:
        from faster_whisper import WhisperModel
        m = WhisperModel(os.environ.get('WHISPER', 'small'), device='cpu', compute_type='int8')
    except Exception as e: log('Không có Whisper, lấy lượt đầu.', e)
    for i, (chu, f, chu_doc) in enumerate(tep):
        tot, best = -1, f[0]; nghe = ''
        if m:
            q = 0
            while q < len(f):
                p = f[q]; q += 1
                try:
                    a = resample_poly(doc_wav(p), 160, 441).astype(np.float32)      # 44,1 kHz -> 16 kHz
                    s, _ = m.transcribe(np.concatenate([np.zeros(4800, np.float32), a, np.zeros(4800, np.float32)]), language='vi', beam_size=3); n = ' '.join(q.text for q in s).strip()
                except Exception as e: log('Whisper lỗi, bỏ qua kiểm tra:', e); m = None; break
                d = difflib.SequenceMatcher(None, so_chu(tron(chu)), so_chu(tron(n))).ratio()
                if d > tot: tot, best, nghe = d, p, n
                if d > .985: break
                if q == len(f) and tot < .92 and len(f) < LUOT + 3 and not str(giong_cua[i]).startswith('vieneu:'):          # chưa rõ chữ: đọc thêm lượt
                    p2 = os.path.join(work, f'g{i:03d}_{len(f)}.wav')
                    try:
                        tts.save(tts.infer(chu_doc, voice=giong_cua[i]), p2)
                        if co_tieng(p2): f.append(p2)
                        else: break
                    except Exception: break
        if m: log(f'  nghe lại {i + 1}: {tot:.2f} | {nghe}')
        kt.append({'cau': loi[i]['loi'], 'nghe': nghe, 'diem': 0 if loi[i]['loi'] in cam else round(tot, 2) if tot >= 0 else 1, 'mat_tieng': loi[i]['loi'] in cam, 'chua_kiem': tot < 0 and loi[i]['loi'] not in cam}); ra.append(nhip_cam_xuc(doc_wav(best, loi[i].get('giong')), loi[i].get('e'), loi[i].get('toc', 1), loi[i].get('giong'), loi[i].get('sac')))
    return ra, kt

def co_tieng(p):
    r, x = wavfile.read(p); return len(x) > r * .15 and float(np.abs(x.astype(np.float64)).max()) > (90 if x.dtype == np.int16 else .003)

def nhip_cau(x):
    """Các đoạn có tiếng trong câu [[đầu, cuối], …] (giây), để phụ đề từng chữ chạy đúng lúc giọng nói và ngừng khi giọng ngừng."""
    h = SR // 50; k = len(x) // h
    if k < 5: return []
    e = np.sqrt((x[:k * h].reshape(k, h) ** 2).mean(1)); e = np.convolve(e, np.ones(3) / 3, 'same')
    if e.max() < 1e-3: return []
    q = np.nonzero(e > max(.012, .09 * e.max()))[0]; ra = []
    for i in q:
        if ra and (i - ra[-1][1]) * .02 < .14: ra[-1][1] = int(i)
        else: ra.append([int(i), int(i)])
    return [[round(a * .02, 2), round((b + 1) * .02, 2)] for a, b in ra if b - a >= 2]

def doc_wav(p, giong=None):
    r, x = wavfile.read(p); x = x.astype(np.float32) / (32768 if x.dtype == np.int16 else 2147483648 if x.dtype == np.int32 else 1)
    if x.ndim > 1: x = x.mean(1)
    if r != SR:
        from math import gcd
        k = gcd(r, SR); x = resample_poly(x, SR // k, r // k)
    if len(x) < 2000 or np.abs(x).max() < 1e-4: return np.zeros(max(len(x), SR), np.float32)
    e = np.convolve(np.abs(x), np.ones(441) / 441, 'same'); w = np.nonzero(e > max(.003, .02 * e.max()))[0]
    x = x[max(0, w[0] - 1500): w[-1] + 3000].copy(); n = min(400, len(x) // 4); x[:n] *= np.linspace(0, 1, n); n = min(1500, len(x) // 3); x[-n:] *= np.linspace(1, 0, n)
    b, a = butter(2, 80 / (SR / 2), 'high'); x = lfilter(b, a, x)
    x = am_am(x, giong)  # giọng ấm theo vai: dày trầm, hiện diện, bớt chói, vang phòng rất nhẹ
    act = np.abs(x) > .03 * np.abs(x).max(); x = x / (np.sqrt((x[act] ** 2).mean()) + 1e-9) * .17
    return (np.tanh(x * 1.15) / 1.15).astype(np.float32)

def _shelf(x, f0, db, loai):
    # biquad shelf RBJ: loai 'low' tăng trầm ấm, 'high' giảm chói
    A = 10 ** (db / 40); w = 2 * np.pi * f0 / SR; cw, sw = np.cos(w), np.sin(w)
    al = sw / 2 * np.sqrt(2); sq = 2 * np.sqrt(A) * al
    if loai == 'low':
        b = [A * ((A + 1) - (A - 1) * cw + sq), 2 * A * ((A - 1) - (A + 1) * cw), A * ((A + 1) - (A - 1) * cw - sq)]
        a = [(A + 1) + (A - 1) * cw + sq, -2 * ((A - 1) + (A + 1) * cw), (A + 1) + (A - 1) * cw - sq]
    else:
        b = [A * ((A + 1) + (A - 1) * cw + sq), -2 * A * ((A - 1) + (A + 1) * cw), A * ((A + 1) + (A - 1) * cw - sq)]
        a = [(A + 1) - (A - 1) * cw + sq, 2 * ((A - 1) - (A + 1) * cw), (A + 1) - (A - 1) * cw - sq]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)

def _peak(x, f0, db, q=1.0):
    # biquad peaking RBJ: tang hien dien quanh f0 (nu thanh nien +2dB@1.2kHz)
    A = 10 ** (db / 40); w = 2 * np.pi * f0 / SR; cw, sw = np.cos(w), np.sin(w)
    al = sw / (2 * q)
    b = [1 + al * A, -2 * cw, 1 - al * A]
    a = [1 + al / A, -2 * cw, 1 - al / A]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)

def am_am(x, giong=None):
    """Ấm giọng không đổi cao độ: mặc định +3dB trầm 220Hz, -2.5dB chói 6.5kHz;
    giọng theo vai (GIONG_VAI) trầm/hiện diện/chói riêng. Vang phòng rất nhẹ
    (2 phản xạ sớm 23/37ms, mức 0.05/0.03); nén mềm ở bước sau."""
    pf = GIONG_VAI.get(giong_bac(giong) if giong else '', {})
    y = _shelf(x.astype(np.float64), pf.get('tram_f', 220), pf.get('tram', 3.0), 'low')
    if pf.get('hien'): y = _peak(y, 1200, pf['hien'])
    y = _shelf(y, 6500, pf.get('choi', -2.5), 'high')
    r = y.copy()
    for ms, g in ((23, .05), (37, .03)):
        k = int(SR * ms / 1000); r[k:] += y[:-k] * g
    return r.astype(np.float32)

# ---------------- tiếng động ----------------
rg = np.random.default_rng(7)
def loc(x, lo, hi): b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)
def on(d, lo, hi): x = loc(rg.normal(size=int(d * SR)), lo, hi); return x / (np.abs(x).max() + 1e-9)
def hinh(x, p=1): return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** p
def t_(d): return np.arange(int(d * SR)) / SR
def not_(f, d, tau=4): t = t_(d); return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t) * np.exp(-6 * t)) * np.exp(-tau * t) * np.minimum(1, t / .004)
def ghep(*q):
    n = max(int(a * SR) + len(x) for a, x, v in q); y = np.zeros(n)
    for a, x, v in q: i = int(a * SR); y[i:i + len(x)] += x * v
    return y
# ---- tiếng đời thường: đám đông, vỗ tay, chuông, cửa... tổng hợp bằng numpy ----
def _chirp(f0, f1, d, formant=900):
    """Một tiếng người ngắn (ồ, ha, nấc): sóng hài trượt cao độ, lọc formant."""
    t = t_(d); f = np.linspace(f0, f1, len(t)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + .35 * np.sin(2 * ph) + .15 * np.sin(3 * ph) + .05 * np.sin(4 * ph)
    x = loc(x, max(120, formant * .45), formant * 2.2)
    return x / (np.abs(x).max() + 1e-9) * np.sin(np.pi * np.linspace(0, 1, len(t))) ** 1.4
def _dam_dong(d=1.5, kieu='o'):
    # Tiếng thật trước: giọng VieNeu nhiều người chồng nhau (tieng_that.py).
    # Bản tổng hợp formant cũ nghe như tiếng gió, chỉ còn làm dự phòng.
    try:
        import tieng_that
        x = tieng_that.lay({'o': 'o_len', 'xao': 'xon_xao', 'cuoi': 'cuoi_o'}[kieu], SR)
    except Exception:
        x = None
    if x is not None:
        x = x[:int((d + .5) * SR)].astype(np.float64).copy()
        k = min(int(.3 * SR), len(x) // 3); x[-k:] *= np.linspace(1, 0, k)
        return x
    return _dam_dong_tong_hop(d, kieu)
def _dam_dong_tong_hop(d=1.5, kieu='o'):
    """Cả sảnh ồ lên / cười ồ / xôn xao: nhiều giọng trầm chồng nhau, mềm, nhỏ hơn thoại.

    'ồ' thật là cao độ thấp trầm xuống, không vuốt lên 520-860Hz như còi (bản cũ đau tai).
    Formant nguyên âm ô 450/850Hz, hơi thở lọc thấp, RMS đích ~-32dBFS, đỉnh nén mềm.
    """
    y = np.zeros(int(d * SR)); n = 34 if kieu == 'o' else 22
    for i in range(n):
        f0 = rg.uniform(165, 235) if rg.random() < .45 else rg.uniform(100, 155)
        if kieu == 'cuoi':  # cười: từng nhịp ha ngắn, cao độ rơi
            x = ghep(*[(q * rg.uniform(.15, .2), _chirp(f0 * 1.5, f0 * .95, .12, 750), 1) for q in range(int(rg.integers(3, 6)))])
            a = rg.uniform(0, max(.01, d - .8))
        else:
            vd = rg.uniform(.65, 1.05) if kieu == 'o' else rg.uniform(.35, .65)
            t = t_(vd); contour = 1 + .07 * np.exp(-(((t / vd) - .12) / .10) ** 2) - .18 * (t / vd) ** 1.5
            ph = 2 * np.pi * np.cumsum(f0 * contour) / SR; x = np.zeros_like(t)
            for k in range(1, 9):
                fk = k * f0; form = np.exp(-(((fk - 450) / 330) ** 2)) + .55 * np.exp(-(((fk - 850) / 300) ** 2))
                x += form / k ** 1.6 * np.sin(k * ph + rg.uniform(0, 6.28))
            br = loc(rg.normal(size=len(t)), 120, 800)
            x = x / (np.abs(x).max() + 1e-9) + br / (np.abs(br).max() + 1e-9) * .18
            x = x * np.sin(np.pi * np.linspace(0, 1, len(t))) ** 2.2
            a = rg.uniform(0, .32) if kieu == 'o' else rg.uniform(0, max(.01, d - vd))
        j = int(a * SR); e = min(len(y), j + len(x)); y[j:e] += x[:e - j] * rg.uniform(.5, 1)
    b, aa = butter(2, 1800 / (SR / 2), 'low'); y = lfilter(b, aa, y)
    rms = {'o': .028, 'xao': .022, 'cuoi': .030}[kieu]
    y *= rms / (np.sqrt((y ** 2).mean()) + 1e-9)
    return np.tanh(y / .15) * .15
def _vo_tay(d=2.0):
    y = np.zeros(int(d * SR))
    for i in range(90):
        a = rg.uniform(0, d - .12); x = hinh(on(.05, 900, 6500), .5)
        j = int(a * SR); y[j:j + len(x)] += x * rg.uniform(.35, 1) * (1 - .45 * a / d)
    return y / (np.abs(y).max() + 1e-9)
def _chuong_dt():
    not_1 = lambda f, d: (np.sin(2 * np.pi * f * t_(d)) + .4 * np.sin(4 * np.pi * f * t_(d))) * np.exp(-7 * t_(d))
    vong = ghep(*[(q * .16, not_1(f, .3), .5) for q, f in enumerate([1046, 1318, 1568, 1318])])
    return ghep((0, vong, 1), (.85, vong, 1), (1.7, vong, .8))
def _sap_cua():
    t = t_(.35)
    return ghep((0, hinh(on(.09, 250, 3500), .4), .65), (0, np.sin(2 * np.pi * 82 * t) * np.exp(-17 * t), .8),
                (.05, hinh(on(.3, 90, 700), 1.4), .4), (.16, not_(190, .12, 22), .3))
def _tat():
    return ghep((0, hinh(on(.055, 1100, 8500), .35), .9), (.012, hinh(on(.16, 500, 3200), 1.2), .45),
                (0, np.sin(2 * np.pi * 210 * t_(.12)) * np.exp(-30 * t_(.12)), .35))
def _khoc_nac():
    return ghep(*[(q * .42, _chirp(rg.uniform(430, 560), rg.uniform(240, 330), .3, 950), .8) for q in range(4)],
                (.2, hinh(on(.22, 700, 2600), 1.6), .14), (1.05, hinh(on(.22, 700, 2600), 1.6), .14))
def _xe_chay():
    d = 2.4; t = t_(d); env = np.sin(np.pi * np.linspace(0, 1, len(t))) ** 1.6
    return (loc(rg.normal(size=len(t)), 70, 900) / 3 + np.sin(2 * np.pi * (55 + 45 * np.linspace(0, 1, len(t))) * t) * .35) * env
def _trong_tran():
    hits = []
    for i, a in enumerate([0, .42, .84, 1.12, 1.4, 1.82]):
        t = t_(.4); x = np.sin(2 * np.pi * (72 - i * 3) * t) * np.exp(-9 * t); x[:3969] += hinh(on(.09, 300, 2600), .5) * .5; hits.append((a, x, .95))
    return ghep(*hits)
def _ngua_hi():
    t = t_(1.2); f = 900 + 700 * np.sin(np.pi * np.linspace(0, 1, len(t))) + 90 * np.sin(2 * np.pi * 23 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + .6 * np.sin(2 * ph) + .3 * np.sin(3 * ph)
    x = loc(x, 500, 4200); return x / (np.abs(x).max() + 1e-9) * np.sin(np.pi * np.linspace(0, 1, len(t))) ** 1.2
def _chuong_chua():
    parts = []
    for a in (0, 1.15):
        for f, v in [(196, .8), (294, .45), (392, .3), (523, .16)]:
            parts.append((a, np.sin(2 * np.pi * f * t_(2.2)) * np.exp(-1.7 * t_(2.2)), v))
    return ghep(*parts)
def _phao_no():
    t = t_(1.8)
    return ghep((0, np.sin(2 * np.pi * (52 * t + 30 * np.exp(-8 * t))) * np.exp(-3.2 * t), .95),
                (0, hinh(on(.5, 60, 900), 1.6), .7), (.02, hinh(on(1.4, 50, 500), 2.2), .35))
def _sung_no():
    hits = []
    for a in (0, .16, .34, .55, .8, 1.1):
        hits.append((a, hinh(on(.12, 700, 9000), .5) * .8 + np.sin(2 * np.pi * 160 * t_(.12)) * np.exp(-26 * t_(.12)) * .4, .8))
    return ghep(*hits)
def _may_bay_qua():
    d = 2.6; t = t_(d); f = 60 + 90 * np.sin(np.pi * np.linspace(0, 1, len(t)))
    ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * .5 + loc(rg.normal(size=len(t)), 80, 1200) / 3) * np.sin(np.pi * np.linspace(0, 1, len(t))) ** 1.4
def _tieng_that_that(ten):
    """Tiếng động THẬT CC0 (tieng_that.py) cho mọi tiếng trong kho; None thì tổng hợp dự phòng."""
    ma={'may_bay_qua':'may_bay','dong_cua':'sap_cua'}.get(ten,ten)
    try:
        import tieng_that
        x=tieng_that.lay(ma,SR)
    except Exception:
        return None
    if x is None or not len(x): return None
    x=x.astype(np.float64).copy()
    k=min(int(.25*SR),len(x)//3)
    if k>0: x[-k:]*=np.linspace(1,0,k)
    return x

def tieng(ten):
    _that=_tieng_that_that(ten)
    if _that is not None: return _that
    t = t_(.35)
    return {
        'vut': lambda: hinh(on(.5, 400, 4500), 2) * .35, 'vut_nhe': lambda: hinh(on(.35, 600, 3500), 2) * .16, 'bup': lambda: np.sin(2 * np.pi * (420 * t_(.12) + 2600 * t_(.12) ** 2)) * np.exp(-32 * t_(.12)) * .22,
        'vo': lambda: ghep((0, hinh(on(.09, 1500, 9000), .4), .5), (0, np.sin(2 * np.pi * 120 * t) * np.exp(-26 * t), .4), *[(.02 + .045 * k, np.sin(2 * np.pi * (2300 + (k * 937) % 2900) * t_(.3)) * np.exp(-(17 + k) * t_(.3)), .13 - .009 * k) for k in range(9)]),
        'chuongxe': lambda: ghep(*[(k, sum(np.sin(2 * np.pi * f * t_(.7)) * a for f, a in ((2093, .6), (4210, .22))) * np.exp(-6 * t_(.7)), .16) for k in (0, .13, .4, .53)]),
        'buoc': lambda: hinh(on(.07, 120, 800)) * .3, 'chuong': lambda: ghep(*[(k * .42, hinh(np.sign(np.sin(2 * np.pi * 148 * t_(.3))) * .5 + np.sin(2 * np.pi * 296 * t_(.3)) * .4, .4), .13) for k in range(2)]),
        'may_in': lambda: hinh(on(.34, 500, 5000) * (.35 + .65 * (np.sin(2 * np.pi * 38 * t_(.34)) > 0)), .35) * .16, 'but': lambda: hinh(on(.38, 1400, 5200) * (.6 + .4 * np.sin(2 * np.pi * 9 * t_(.38))), .6) * .15,
        'tien': lambda: ghep(*[(k * .13, hinh(on(.1, 2500, 9000)), .16) for k in range(4)]), 'giay': lambda: ghep((0, hinh(on(.22, 1800, 8000)), .16), (.2, hinh(on(.16, 1800, 8000)), .1)),
        'tu': lambda: ghep((0, hinh(np.sin(2 * np.pi * (210 * t_(.6) + 60 * np.sin(5 * t_(.6)))) * .3 + on(.6, 200, 900) * .6), .18), (.55, np.sin(2 * np.pi * 95 * t) * np.exp(-16 * t), .4)),
        'tram': lambda: ghep((0, np.sin(2 * np.pi * (58 * t_(1.6) + 14 * np.exp(-9 * t_(1.6)))) * np.exp(-2.6 * t_(1.6)), .5), (0, hinh(on(1.2, 80, 400), 2), .12)), 'tach': lambda: not_(160, .25, 18) * .5, 'ting': lambda: ghep((0, not_(1046, .9), .24), (.09, not_(1318, .9), .24)),
        'dau': lambda: ghep((0, np.sin(2 * np.pi * (70 * t + 25 * np.exp(-20 * t))) * np.exp(-11 * t), .75), (0, hinh(on(.08, 300, 3000)), .3)), 'boong': lambda: np.sin(2 * np.pi * (300 * t + 500 * t * t)) * np.exp(-9 * t) * .4, 'chot': lambda: ghep((0, hinh(on(.08, 300, 3000)), .25), (0, not_(233, .3, 9), .4), (.17, not_(175, 1.1, 3.2), .5)), 'nuoc': lambda: hinh(on(2.6, 900, 6000), .5) * .13, 'dong_ho': lambda: ghep(*[(k * .5, hinh(on(.03, 2500, 6000), .2) * .5, .12) for k in range(6)]), 'bep_lua': lambda: hinh(on(2.2, 1500, 7000), .4) * .16, 'ga_gay': lambda: ghep(*[(k * .28, np.sin(2 * np.pi * (900 + 500 * np.sin(np.pi * np.linspace(0, 1, int(.22 * SR)))) * t_(.22)) * np.sin(np.pi * np.linspace(0, 1, int(.22 * SR))) ** .7, .16) for k in range(3)]), 'may': lambda: ghep(*[(k * .5, not_(95, .2, 20) + on(.2, 300, 2000) * np.exp(-30 * t_(.2)) * .5, .2) for k in range(5)]), 'vali': lambda: hinh(on(1.1, 150, 1200), .6) * .14,
        'heo_un': lambda: ghep(*[(k, (np.sign(np.sin(2*np.pi*(150-60*t_(.16))*t_(.16)))*.28+np.sin(2*np.pi*(300-120*t_(.16))*t_(.16))*.22+hinh(on(.16,300,1800),1.2)*.25)*np.sin(np.pi*np.linspace(0,1,int(.16*SR)))**.7, .18) for k in (0,.22,.44)]),
        'cho_sua': lambda: ghep(*[(k, (np.sign(np.sin(2*np.pi*(520-180*t_(.13))*t_(.13)))*.22+hinh(on(.13,600,3500),1.2)*.3)*np.sin(np.pi*np.linspace(0,1,int(.13*SR)))**.7, .15) for k in (0,.2)]),
        'meo_keu': lambda: (np.sin(2*np.pi*(640+260*np.sin(np.pi*np.linspace(0,1,int(.45*SR))))*t_(.45))*.3)*np.sin(np.pi*np.linspace(0,1,int(.45*SR)))**.8,
        'ga_cuc': lambda: ghep(*[(k, (np.sin(2*np.pi*(700-200*t_(.09))*t_(.09))*.25+hinh(on(.09,900,4000),1.2)*.2)*np.sin(np.pi*np.linspace(0,1,int(.09*SR)))**.7, .11) for k in (0,.14,.28)]),
        'chim_hot': lambda: ghep(*[(k, np.sin(2*np.pi*(2800+900*np.sin(2*np.pi*9*t_(.16)))*t_(.16))*.16*np.sin(np.pi*np.linspace(0,1,int(.16*SR)))**.8, .18) for k in (0,.22)]),
        'trau_re': lambda: (np.sin(2*np.pi*(140-50*np.linspace(0,1,int(.7*SR)))*t_(.7))*.30+np.sin(2*np.pi*(280-90*np.linspace(0,1,int(.7*SR)))*t_(.7))*.16)*np.sin(np.pi*np.linspace(0,1,int(.7*SR)))**.7,
        'bo_re': lambda: (np.sin(2*np.pi*(180-60*np.linspace(0,1,int(.6*SR)))*t_(.6))*.28+np.sin(2*np.pi*(360-110*np.linspace(0,1,int(.6*SR)))*t_(.6))*.14)*np.sin(np.pi*np.linspace(0,1,int(.6*SR)))**.7,
        'vit_keu': lambda: ghep(*[(k, (np.sign(np.sin(2*np.pi*(620-240*t_(.12))*t_(.12)))*.20+hinh(on(.12,800,4000),1.2)*.22)*np.sin(np.pi*np.linspace(0,1,int(.12*SR)))**.7, .13) for k in (0,.18,.36)]),
        'de_keu': lambda: (np.sin(2*np.pi*(520+90*np.sin(2*np.pi*22*t_(.45)))*t_(.45))*.24)*np.sin(np.pi*np.linspace(0,1,int(.45*SR)))**.8,
        'o_len': lambda: _dam_dong(1.5, 'o'), 'xon_xao': lambda: _dam_dong(2.2, 'xao'),
        'cuoi_o': lambda: _dam_dong(1.9, 'cuoi'), 'vo_tay': lambda: _vo_tay(2.0) * .5,
        'chuong_dt': lambda: _chuong_dt() * .5, 'sap_cua': lambda: _sap_cua() * .8, 'dong_cua': lambda: _sap_cua() * .45,
        'tat': lambda: _tat() * .85, 'chuong_cua': lambda: ghep((0, not_(659, 1.1, 3), .4), (.45, not_(523, 1.4, 2.6), .4)),
        'xe_chay': lambda: _xe_chay() * .5, 'mua_roi': lambda: (on(2.6, 900, 9000) * .16 + on(2.6, 200, 900) * .07) * np.sin(np.pi * np.linspace(0, 1, int(2.6 * SR))) ** .7,
        'khoc_nac': lambda: _khoc_nac() * .55, 'vut_rac': lambda: ghep((0, hinh(on(.28, 900, 5200), 1.3), .3), (.3, np.sin(2 * np.pi * 105 * t_(.3)) * np.exp(-15 * t_(.3)), .55), (.34, hinh(on(.2, 300, 1600), 1.4), .25)),
        'sam': lambda: ghep((0, hinh(on(.14, 1500, 9000), .5), .45), (.05, hinh(on(1.8, 45, 420), 2.2), .55), (.1, np.sin(2 * np.pi * 52 * t_(1.8)) * np.exp(-2.2 * t_(1.8)), .4)),
        'go_cua': lambda: ghep(*[(k, np.sin(2 * np.pi * 128 * t_(.22)) * np.exp(-24 * t_(.22)) * .8 + hinh(on(.05, 700, 3200)) * .35, .7) for k in (0, .38, .76)]),
        'trong_tran': lambda: _trong_tran() * .8, 'ngua_hi': lambda: _ngua_hi() * .5, 'chuong_chua': lambda: _chuong_chua() * .55,
        'phao_no': lambda: _phao_no() * .9, 'sung_no': lambda: _sung_no() * .8, 'reo_ho': lambda: _dam_dong(2.2, 'o') * 1.1, 'may_bay_qua': lambda: _may_bay_qua() * .55,
        'thuy_tinh_vo': lambda: ghep((0, hinh(on(.07, 2000, 10000), .4), .5), *[(.03 + .05 * k, np.sin(2 * np.pi * (2600 + (k * 811) % 3400) * t_(.35)) * np.exp(-(15 + k) * t_(.35)), .12) for k in range(8)]),
    }.get(ten, lambda: np.zeros(10))()
def nen_tieng(loai, d):
    """Tiếng nền của từng nơi: chim, dế, mưa, xưởng máy, phố..."""
    n = int(d * SR); t = np.arange(n) / SR; y = on(d, 60, 500) * .05
    if loai == 'que':
        for _ in range(int(d * 1.1)):
            a = int(rg.uniform(0, max(.1, d - .5)) * SR); f = rg.uniform(2300, 3900); k = rg.integers(2, 5)
            for q in range(k): z = t_(.07); s = np.sin(2 * np.pi * (f * z + rg.uniform(2000, 6000) * z * z)) * np.sin(np.pi * z / .07); i = a + int(q * .11 * SR); e = min(n, i + len(s)); y[i:e] += s[:max(0, e - i)] * .035
        y += on(d, 1500, 6000) * .008
    elif loai == 'dem': y += np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 15 * t) > 0) * (np.sin(2 * np.pi * .7 * t) > -.3) * .011 + np.sin(2 * np.pi * 3700 * t) * (np.sin(2 * np.pi * 11 * t + 1) > 0) * (np.sin(2 * np.pi * .45 * t + 2) > 0) * .008
    elif loai == 'mua': y += on(d, 900, 9000) * .13 + on(d, 200, 900) * .06
    elif loai == 'xuong': y += np.sin(2 * np.pi * 100 * t) * .022 + on(d, 80, 300) * .06 + np.where((t % 1.4) < .12, on(d, 400, 2500) * .07, 0)
    elif loai == 'pho': y += on(d, 80, 700) * (.07 + .04 * np.sin(2 * np.pi * .13 * t)) + on(d, 400, 2200) * .02
    elif loai == 'san_bay':
        y += on(d, 150, 1400) * .05
        for q, f in enumerate([784, 659, 523]):
            s = not_(f, 1.4, 2.4) * .045; i = int((.35 + q * .38) * SR); e = min(n, i + len(s))
            if i < n: y[i:e] += s[:e - i]
    elif loai == 'may_bay': y += on(d, 70, 420) * .16 + on(d, 600, 2500) * .02
    elif loai == 'bep': y += on(d, 1500, 7000) * .035 + on(d, 100, 600) * .04
    elif loai == 'nuoc': y += on(d, 900, 6000) * .05 + on(d, 200, 900) * .03
    elif loai == 'phong': y += on(d, 200, 1200) * .012
    k = min(int(.3 * SR), n // 3); y[:k] *= np.linspace(0, 1, k); y[-k:] *= np.linspace(1, 0, k); return y

def tron_tieng(tl, giong, nhac, vol, work):
    N = int(tl['T'] * SR); vo = np.zeros(N + SR * 8); fx = np.zeros(N + SR * 8); am = np.zeros(N + SR * 8)
    for q, x in zip(tl['noi'], giong):
        i = int(q['t'] * SR); vo[i:i + len(x)] += x
    for a in tl['am']:
        x = tieng(a['ten']); i = max(0, int(a['t'] * SR)); m = min(len(x), len(fx) - i); fx[i:i + m] += x[:m] * a['to']
    for c in tl['canh']:
        a, b = c['t0'], min(c['t1'], tl['T']); x = nen_tieng(c['amb'], b - a + .25); i = int(a * SR); am[i:i + len(x)] += x[:len(am) - i]
    v = np.convolve((np.abs(vo) > .01)[::441].astype(float), np.ones(45) / 45, 'same'); T = np.arange(len(vo)) / SR; noi = np.clip(np.interp(T, np.arange(len(v)) * .01, v) * 1.6, 0, 1)
    # Chỉ dùng 3 bản nhạc tự soạn đã kiểm chứng không lời/quảng cáo; nhạc lạ tải lên không vào phim.
    if nhac not in ('nhe_nhang', 'tuoi_sang', 'tram_lang', 'tat'): nhac = 'nhe_nhang'
    mu = np.zeros_like(vo); f = next((os.path.join(GOC, 'engine', 'assets', 'nhac', nhac + e) for e in ('.m4a', '.mp3', '.wav') if os.path.exists(os.path.join(GOC, 'engine', 'assets', 'nhac', nhac + e))), None)
    if f and nhac != 'tat':
        raw = subprocess.run([FF, '-v', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout; m = np.frombuffer(raw, np.int16).astype(np.float64) / 32768
        m = m / (np.sqrt((m ** 2).mean()) + 1e-9) * .17 * 10 ** ((-13.5 + (vol - 50) * .24) / 20); mu = np.tile(m, len(mu) // len(m) + 1)[:len(mu)] * (1 - .5 * noi)
        k = SR; mu[:k] *= np.linspace(0, 1, k)
    for s in tl['shots']:                                        # màn chữ và chỗ "lặng": nhạc lùi xuống
        if s['co'] == 'chu': mu *= 1 - .75 * np.clip((T - s['t0'] + .2) / .4, 0, 1) * np.clip((s['t1'] - T) / .6, 0, 1)
    y = (vo * 1.5 + fx * .85 * (1 - .25 * noi) + am * (1 - .35 * noi) + mu)[:N]; k = int(1.1 * SR); y[-k:] *= np.linspace(1, 0, k); y = np.tanh(y); p = os.path.join(work, 'tieng.wav')
    wavfile.write(p, SR, (y / (np.abs(y).max() + 1e-9) * .9 * 32767).astype(np.int16)); h = SR // 60; e = np.sqrt(np.add.reduceat(vo[:N] ** 2, np.arange(0, N, h)) / h)
    return p, [round(float(z), 2) for z in np.clip(e / .22, 0, 1.1)]

# ---------------- dựng hình ----------------
def mo_trang(p):
    args = ['--allow-file-access-from-files', '--force-color-profile=srgb']
    try: b = p.chromium.launch(args=args)
    except Exception: b = p.chromium.launch(args=args, channel='chrome')
    pg = b.new_page(); loi = []; pg.on('pageerror', lambda e: loi.append(str(e))); pg.goto('file://' + os.path.join(HERE, 'dung.html'))
    pg.evaluate("Promise.all([500,600,700,800].map(w=>Promise.all([document.fonts.load(w+' 40px \"KC Chu\"','Ắ'),document.fonts.load(w+' 40px \"KC Than\"','Ắ')])).concat([document.fonts.load('40px \"KC Tay\"','Ắ')]))"); return b, pg, loi

def dung(job, out):
    from playwright.sync_api import sync_playwright
    t0 = time.time(); os.makedirs(out, exist_ok=True); work = os.path.join(out, '_tam'); os.makedirs(work, exist_ok=True)
    with sync_playwright() as p:
        b, pg, loi_js = mo_trang(p)
        try: pg.evaluate('d=>KC.themNen(d)', json.load(open(os.path.join(HERE, 'nen', '_them.json'), encoding='utf-8')))   # nơi anh tự thêm trên trang web
        except FileNotFoundError: pass
        pg.evaluate('o=>KC.dat(o)', {k: job[k] for k in ('kenh', 'ghichu', 'che') if job.get(k) is not None})
        kb = pg.evaluate('s=>{window.kb=KC.parse(s);return {ten:kb.ten,nhac:kb.nhac,bao:kb.bao,loi:KC.loiCua(kb)}}', job['script'])
        if not kb['loi']: raise RuntimeError('Kịch bản chưa có câu nào để đọc. Hãy xem lại kịch bản mẫu.')
        log(f"Phim: {kb['ten']} – {len(kb['loi'])} câu"); giong, kt = doc_giong(kb['loi'], work); log(f'Giọng xong sau {time.time() - t0:.0f}s')
        tl = pg.evaluate("([d,nh])=>{window.tl=KC.build(kb,d,nh);return {T:tl.T,phan:tl.phan||[],noi:tl.noi,am:tl.am,canh:tl.canh.map(c=>({t0:c.t0,t1:c.t1,amb:c.amb})),shots:tl.shots.map(s=>({t0:s.t0,t1:s.t1,co:s.co}))}}", [[round(len(x) / SR, 3) for x in giong], [nhip_cau(x) for x in giong]])
        nhac = job.get('nhac') or kb['nhac']; tieng_f, env = tron_tieng(tl, giong, nhac, float(job.get('nhac_vol', 50)), work)
        pg.evaluate("async e=>{window.ENV=e;window.G=document.getElementById('c').getContext('2d',{alpha:false});await KC.load([tl]);window.KH=(t,n)=>{KC.draw(G,tl,t,x=>ENV[Math.floor(x*60)]||0,n);return document.getElementById('c').toDataURL('image/jpeg',.92)}}", env)
        n = int(tl['T'] * FPS); co_ngang = pg.evaluate("tl.kb.kieu!=='tranh'"); khung = job.get('khung') or 'ca_hai'
        if khung == 'ngang' and co_ngang: ban = [('video.mp4', 1)]                     # YouTube: chỉ dựng khung ngang
        elif khung == 'doc' or not co_ngang: ban = [('video.mp4', 0)]                  # TikTok: chỉ dựng khung dọc
        else: ban = [('video.mp4', 0), ('video_ngang.mp4', 1)]                         # cả hai: chung giọng, chung nhịp
        khung = 'ngang' if ban == [('video.mp4', 1)] else 'doc' if len(ban) == 1 else 'ca_hai'
        for ten_f, ng in ban:
          pg.evaluate("n=>{const c=document.getElementById('c');c.width=n?1920:1080;c.height=n?1080:1920}", ng)
          f = subprocess.Popen([FF, '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', str(FPS), '-i', '-', '-vf', WM + ',scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', os.path.join(work, ten_f)], stdin=subprocess.PIPE)
          for i in range(0, n, 10):
            for u in pg.evaluate('([a,n,g])=>{const r=[];for(let i=a;i<n;i++)r.push(KH(i/%d,g));return r}' % FPS, [i, min(n, i + 10), ng]): f.stdin.write(base64.b64decode(u.split(',')[1]))
            if i % 600 == 0: log(f'  hình {"ngang" if ng else "dọc"} {i}/{n} ({time.time() - t0:.0f}s)')
          f.stdin.close(); assert f.wait() == 0, 'ffmpeg lỗi'
        bia = pg.evaluate("o=>{const c=document.getElementById('c');c.width=o.ngang?1920:1080;c.height=o.ngang?1080:1920;KC.bia(c.getContext('2d'),tl,o);return c.toDataURL('image/jpeg',.92)}", {**(job.get('bia') or {}), 'ngang': 1 if khung == 'ngang' else 0}); open(os.path.join(out, 'bia.jpg'), 'wb').write(base64.b64decode(bia.split(',')[1])); b.close()
        if loi_js: raise RuntimeError('Lỗi vẽ: ' + loi_js[0])
    aac = os.path.join(work, 'tieng.m4a'); subprocess.run([FF, '-v', 'error', '-y', '-i', tieng_f, '-af', 'loudnorm=I=-15:TP=-1.5', '-ar', '44100', '-c:a', 'aac', '-b:a', '160k', aac], check=True)
    for ten_f, _ in ban: subprocess.run([FF, '-v', 'error', '-y', '-i', os.path.join(work, ten_f), '-i', aac, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-shortest', '-movflags', '+faststart', os.path.join(out, ten_f)], check=True)
    ten = re.sub(r'[^a-z0-9]+', '_', unicodedata.normalize('NFD', kb['ten'].lower().replace('đ', 'd')).encode('ascii', 'ignore').decode()).strip('_')[:50] or 'video'
    info = {'ok': True, 'loai': 'ke_chuyen', 'title': kb['ten'], 'seconds': round(tl['T'], 1), 'file': ten + '.mp4', 'file_ngang': ten + '_ngang_16x9.mp4' if len(ban) > 1 else '', 'khung': khung, 'chuong': tl.get('phan') or [], 'che': job.get('che') or 'duhoc', 'script': job['script'], 'canh_bao': kb['bao'], 'doc_chua_ro': [k for k in kt if k['diem'] < .8], 'cau_mat_tieng': [k['cau'] for k in kt if k.get('mat_tieng')], 'chua_kiem_giong': any(k.get('chua_kiem') for k in kt), 'phut_dung': round((time.time() - t0) / 60, 1)}
    json.dump(kt, open(os.path.join(out, 'kiem_tra_giong.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1); return info

def dung_phim3d(job, out):
    # Phim 3D dung chung may ke-chuyen: chay phim3d/dung.py roi doi ten tep
    # ve dung chuan release kc- (video.mp4 / video_ngang.mp4 / bia.jpg).
    import shutil, tempfile
    work = tempfile.mkdtemp(prefix='phim3d_')
    jf = os.path.join(work, 'job.json'); json.dump(job, open(jf, 'w', encoding='utf-8'), ensure_ascii=False)
    r = subprocess.run([sys.executable, os.path.join(GOC, 'phim3d', 'dung.py'), jf], cwd=work)
    info = json.load(open(os.path.join(work, 'out', 'info.json'), encoding='utf-8'))
    if not info.get('ok'):
        raise RuntimeError(info.get('error') or 'Máy dựng Phim 3D lỗi.')
    nguon = os.path.join(work, 'out')
    doc = os.path.join(nguon, info['file']) if info.get('co_doc') else None
    ngang = os.path.join(nguon, info['file_ngang']) if info.get('file_ngang') else None
    if not doc and not ngang:
        ngang = os.path.join(nguon, info['file'])
    shutil.copy(doc or ngang, os.path.join(out, 'video.mp4'))
    if doc and ngang:
        shutil.copy(ngang, os.path.join(out, 'video_ngang.mp4'))
    bia = os.path.join(nguon, 'bia_doc.jpg' if doc else 'bia_ngang.jpg')
    if os.path.exists(bia):
        shutil.copy(bia, os.path.join(out, 'bia.jpg'))
    bia_n = os.path.join(nguon, 'bia_ngang.jpg')
    kt = {}
    if doc and ngang and os.path.exists(bia_n):
        shutil.copy(bia_n, os.path.join(out, 'bia_ngang.jpg'))
        # Workflow ke-chuyen chua dua bia_ngang.jpg len release (token khong co
        # quyen workflow de sua file .yml), nen dong goi bia ngang vao
        # kiem_tra_giong.json - file workflow da tai len san; worker giai ra
        # khi release chua co asset bia_ngang.jpg.
        kt = {'bia_ngang_b64': base64.b64encode(open(bia_n, 'rb').read()).decode()}
    json.dump(kt, open(os.path.join(out, 'kiem_tra_giong.json'), 'w', encoding='utf-8'))
    return info

if __name__ == '__main__':
    job = json.load(open(sys.argv[1], encoding='utf-8'))
    out = sys.argv[2]; os.makedirs(out, exist_ok=True)
    try:
        if job.get('loai') == 'phim3d': info = dung_phim3d(job, out)
        elif job.get('loai') == 'sketch_test':
            sys.path.insert(0, os.path.join(GOC, 'sketch'))
            import dung as dung_sketch
            info = dung_sketch.dung_sketch(job, out)
        else: info = dung(job, out)
    except Exception as e:
        import traceback; traceback.print_exc(); info = {'ok': False, 'loai': job.get('loai') or 'ke_chuyen', 'script': job.get('script') or '', 'error': ('' if isinstance(e, RuntimeError) else 'Máy dựng gặp lỗi, hãy bấm Thử dựng lại. Chi tiết: ') + str(e)[:400]}
    json.dump(info, open(os.path.join(out, 'info.json'), 'w', encoding='utf-8'), ensure_ascii=False); log(json.dumps({k: v for k, v in info.items() if k != 'script'}, ensure_ascii=False)); sys.exit(0 if info['ok'] else 1)

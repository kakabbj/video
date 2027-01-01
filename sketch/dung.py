# -*- coding: utf-8 -*-
"""Sketch 2D (Phim test): kịch bản tiếng Việt -> phim mượt như mẫu GitHub.

Dùng máy vẽ vendored MIT yenceesanjeev/2d-character-sketch (scripts/),
giọng VieNeu/clone sẵn có của app, bối cảnh làng quê Việt nhiều lớp.
Chạy trên GitHub Actions qua máy ke-chuyen (job loai='sketch_test').
"""
import base64, copy, json, os, re, shutil, subprocess, sys, time, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
GOC = os.path.dirname(HERE)
sys.path.insert(0, GOC)
sys.path.insert(0, os.path.join(GOC, 'ke_chuyen'))
import dung_phim as kc  # noqa: E402  (doc_giong, WM, SR, FF)

FF = kc.FF
SR = kc.SR


def log(*a):
    print(*a, flush=True)


def bo_dau(s):
    s = unicodedata.normalize('NFD', (s or '').lower().replace('đ', 'd'))
    return ''.join(c for c in s if unicodedata.category(c) != 'Mn')


def slug(s, mac='nv'):
    x = re.sub(r'[^a-z0-9]+', '_', bo_dau(s)).strip('_')
    return x[:32] or mac


# ---------- đọc kịch bản ----------
# TÊN: ... / VAI: Tên = mô tả, giọng X; ... / CẢNH: nơi | người, người
# CÓ: người, người / [Tên: hành động] / Tên (nét mặt, cử chỉ): thoại
# TIẾNG: ... / NHẠC: ... / KẾT: ...
def doc_kich_ban(script):
    ten_phim = 'Phim test Sketch'
    vai = {}          # tên -> mô tả
    canh = []         # {noi, co:[], cau:[{ten, ngoac, thoai}], tieng:[]}
    hien = None
    hanh_dong_cho = {}  # tên -> [hành động] gắn vào câu tiếp theo của người đó

    def mo_canh(noi='', co=None):
        nonlocal hien
        hien = {'noi': noi, 'co': co or [], 'cau': [], 'tieng': []}
        canh.append(hien)
        return hien

    for raw in (script or '').splitlines():
        dong = raw.strip()
        if not dong:
            continue
        m = re.match(r'^(TÊN|TEN|TIÊU ĐỀ)\s*:\s*(.+)$', dong, re.I)
        if m:
            ten_phim = m.group(2).strip()[:90]
            continue
        m = re.match(r'^VAI\s*:\s*(.+)$', dong, re.I)
        if m:
            for phan in re.split(r'[;\n]', m.group(1)):
                mm = re.match(r'\s*([^=]+?)\s*=\s*(.+)\s*$', phan)
                if mm:
                    vai[mm.group(1).strip()] = mm.group(2).strip()
            continue
        m = re.match(r'^(CẢNH|CANH)\s*(?:\d+)?\s*:\s*(.+)$', dong, re.I)
        if m:
            noi, _, co = m.group(2).partition('|')
            mo_canh(noi.strip(), [x.strip() for x in re.split(r'[,;]', co) if x.strip()])
            continue
        m = re.match(r'^(CÓ|CO|NHÂN VẬT)\s*:\s*(.+)$', dong, re.I)
        if m:
            if hien is None:
                mo_canh()
            hien['co'] = [re.sub(r'\([^)]*\)', '', x).strip()
                          for x in re.split(r'[,;]', m.group(2)) if x.strip()]
            continue
        if re.match(r'^(NHẠC|NHAC|KẾT|KET|KIỂU|KIEU|KHUNG)\s*:', dong, re.I):
            continue
        m = re.match(r'^(TIẾNG|TIENG|ÂM THANH)\s*:\s*(.+)$', dong, re.I)
        if m:
            if hien is None:
                mo_canh()
            hien['tieng'].append(m.group(2).strip())
            continue
        m = re.match(r'^\[\s*([^:\]]+?)\s*:\s*([^\]]+)\]\s*$', dong)
        if m:
            for ten in re.split(r'\s+(?:và|va|cùng)\s+|[,+&]', m.group(1)):
                ten = ten.strip()
                if ten:
                    hanh_dong_cho.setdefault(ten, []).append(m.group(2).strip())
            continue
        m = re.match(r'^([^:()]{1,42}?)(?:\s*\(([^)]*)\))?\s*:\s*(.+)$', dong)
        if m and len(m.group(3).strip()) >= 2:
            ten = m.group(1).strip(' -•')
            # dòng mô tả cảnh tự do "Sân nhà - buổi sáng:" không phải thoại
            if bo_dau(ten) in ('boi canh', 'mo ta', 'ghi chu'):
                continue
            if hien is None:
                mo_canh()
            ngoac = (m.group(2) or '').strip()
            hd = hanh_dong_cho.pop(ten, [])
            if hd:
                ngoac = ', '.join([ngoac] + hd).strip(', ')
            hien['cau'].append({'ten': ten, 'ngoac': ngoac, 'thoai': m.group(3).strip()})
            continue
        # dòng tự do: nếu trông như mô tả nơi chốn thì mở cảnh mới
        if re.search(r'sân|ngõ|cổng|bếp|chợ|đê|ruộng|nhà|phòng|trường|bệnh viện|quán|đường|vườn|ao|giếng|đình',
                     dong, re.I) and len(dong) < 90:
            mo_canh(dong.strip(' -'))
    canh = [c for c in canh if c['cau']]
    if not canh:
        raise RuntimeError('Kịch bản chưa có câu thoại nào. Viết dạng: Tên: câu thoại.')
    return ten_phim, vai, canh


# ---------- nhân vật + giọng ----------
POOLS = {
    ('nu', 'be'): ['pippa', 'tara', 'mei'],
    ('nam', 'be'): ['milo', 'kai', 'rio'],
    ('nu', 'thieu'): ['nia', 'tara', 'tess', 'mei'],
    ('nam', 'thieu'): ['kai', 'otis', 'rio', 'eli'],
    ('nu', 'lon'): ['asha', 'lena', 'priya', 'grace', 'jules', 'nora', 'mei', 'tara'],
    ('nam', 'lon'): ['kofi', 'raj', 'theo', 'omar', 'sol', 'eli', 'dev', 'rio'],
    ('nu', 'gia'): ['nana', 'iris', 'grace'],
    ('nam', 'gia'): ['walt', 'omar', 'raj'],
}
GIONG_POOL = {
    ('nu', 'be'): ['Mít clone', 'Trúc Ly', 'Quỳnh Anh'],
    ('nam', 'be'): ['Khánh clone', 'Adam bựa', 'Quốc Tuấn'],
    ('nu', 'thieu'): ['Đoan Trang', 'Quỳnh Anh', 'Trúc Ly'],
    ('nam', 'thieu'): ['Adam bựa', 'Quốc Tuấn', 'Thanh Bình'],
    ('nu', 'lon'): ['Thoa clone', 'Mai Anh', 'Ngọc Huyền', 'Ngọc Linh'],
    ('nam', 'lon'): ['Tuấn clone', 'Thiện Minh', 'Minh Đức', 'Hải Đăng'],
    ('nu', 'gia'): ['Bà Ú clone', 'Ngọc Linh', 'Mai Anh'],
    ('nam', 'gia'): ['Ông clone', 'Phạm Tuyên', 'Xuân Vĩnh'],
}
MAU_AO = ['#c94f6d', '#2f8f8a', '#e0a02f', '#6a5acd', '#4f8a6b', '#d9644a',
          '#3f6fa3', '#8f3f6f', '#146c78', '#aa3646', '#829254', '#386576']


def phan_loai(ten, mo_ta):
    t = bo_dau(ten + ' ' + (mo_ta or ''))
    tuoi = None
    m = re.search(r'(\d{1,2})\s*tuoi', t)
    if m:
        tuoi = int(m.group(1))
    nu = bool(re.search(r'\b(ba|me|chi|co|di|gai|nu|vo|thim|mo|nang|cong chua|hoang hau)\b', t))
    nam = bool(re.search(r'\b(ong|bo|cha|chu|bac|anh|cau|trai|nam|chong|hoang tu|vua)\b', t))
    if 'bac si' in t or 'thay' in t:
        nam, nu = True, False
    gioi = 'nu' if nu and not nam else 'nam'
    if tuoi is not None:
        nhom = 'be' if tuoi <= 11 else 'thieu' if tuoi <= 17 else 'gia' if tuoi >= 60 else 'lon'
    elif re.search(r'\b(ba|ong)\b|gia|cu\b', t):
        nhom = 'gia'
    elif re.search(r'\bbe\b|cu teo|con trai|con gai|nho\b', t):
        nhom = 'be'
    elif re.search(r'thieu nien|hoc sinh|chi\b|anh\b', t) and not re.search(r'\b(me|bo|ba|ong)\b', t):
        nhom = 'thieu'
    else:
        nhom = 'lon'
    return gioi, nhom, tuoi


def giong_cua(ten, mo_ta, gioi, nhom, da_dung):
    m = re.search(r'giọng\s+([^,;]+)', mo_ta or '', re.I)
    if m:
        return m.group(1).strip()
    t = bo_dau(ten)
    rieng = {'huong': 'Hương clone', 'mit': 'Mít clone', 'khanh': 'Khánh clone',
             'tuan': 'Tuấn clone', 'thoa': 'Thoa clone', 'ba u': 'Bà Ú clone'}
    for k, v in rieng.items():
        if k in t:
            return v
    if 'bac si' in bo_dau(ten + ' ' + (mo_ta or '')):
        return 'Bác sĩ clone'
    pool = GIONG_POOL[(gioi, nhom)]
    for g in pool:
        if g not in da_dung:
            da_dung.add(g)
            return g
    return pool[0]


def tao_nhan_vat(ten, mo_ta, starters, da_dung_mau, thu_tu):
    gioi, nhom, tuoi = phan_loai(ten, mo_ta)
    pool = POOLS[(gioi, nhom)]
    mau = next((x for x in pool if x not in da_dung_mau), pool[thu_tu % len(pool)])
    da_dung_mau.add(mau)
    spec = copy.deepcopy(starters[mau])
    spec['id'] = slug(ten).replace('_', '-')
    spec['name'] = ten
    spec.pop('description', None)
    # cùng tuổi cao bằng nhau tuyệt đối; khác nhóm tuổi khác chiều cao rõ
    if tuoi is not None:
        spec['height'] = round(min(0.98, 0.52 + tuoi * 0.030), 3)
    else:
        spec['height'] = {'be': 0.72, 'thieu': 0.88, 'lon': 0.98, 'gia': 0.92}[nhom]
    if nhom == 'be':
        spec['age'] = 'child'
    elif nhom == 'gia':
        spec['age'] = 'elder'
    else:
        spec.pop('age', None)
    # tạo hình quê Việt nhất quán: da vàng sáng, tóc đen/nâu, bỏ râu lạ
    spec['skin'] = ['#f0c9a4', '#e8b98f', '#f3d2b3', '#e2b48c'][thu_tu % 4]
    if nhom != 'gia':
        spec['hair'] = ['#241a1f', '#3a2a24', '#1d1a22', '#4a3428'][thu_tu % 4]
    if not re.search(r'râu|rau', bo_dau(mo_ta or '')):
        spec.pop('beard', None); spec.pop('moustache', None)
    # đông người trùng mẫu vẫn khác màu áo
    if thu_tu >= len(pool):
        spec['top'] = MAU_AO[thu_tu % len(MAU_AO)]
    return spec, gioi, nhom


# ---------- bối cảnh / biểu cảm / cử chỉ ----------
def boi_canh(noi, thoai_canh):
    # nơi chốn ghi ở dòng CẢNH quyết định nền; thoại chỉ bổ sung ánh sáng/thú/đạo cụ
    t = bo_dau(noi or '') or bo_dau(thoai_canh)
    tat_ca = bo_dau((noi or '') + ' ' + thoai_canh)
    if re.search(r'cong ngo|cong lang|duong lang|dinh lang|goc da|luy tre|\bngo\b', t):
        s = 'village_gate'
    elif re.search(r'cho que|phien cho|\bcho\b.*(sap|hang)|sap hang|tiem tap hoa|quan nuoc', t):
        s = 'village_market'
    elif re.search(r'\bbep\b|nau com|noi com|bep lua|nha tam|tam rua|noi chao', t):
        s = 'village_kitchen'
    elif re.search(r'bo de|ruong lua|\bruong\b|ben song|ao ca|ben do|canh dong', t):
        s = 'village_dike'
    elif re.search(r'lop|truong|hoc', t):
        s = 'classroom'
    elif re.search(r'benh vien|tram xa|phong kham', t):
        s = 'hospital'
    elif re.search(r'cafe|ca phe|quan', t):
        s = 'cafe'
    elif re.search(r'phong ngu|giuong|ngu', t):
        s = 'bedroom'
    elif re.search(r'cong vien|vuon hoa|bai co', t):
        s = 'park'
    elif re.search(r'phong|trong nha|nha o|phong khach', t):
        s = 'home'
    else:
        s = 'village_yard'
    light = None
    if re.search(r'dem|khuya|toi mit|nua dem', t):
        light = 'night'
    elif re.search(r'hoang hon|chap toi|xam toi|chieu toi', t):
        light = 'evening'
    elif re.search(r'mat dien|den dau|mo toi', t):
        light = 'dim'
    weather = 'rain' if re.search(r'\bmua\b|mua lon|mua rao', t) else None
    things = []
    if re.search(r'\bcho\b|con ven|con muc|con cho', tat_ca):
        things.append({'what': 'dog', 'x': 480})
    if re.search(r'\bmeo\b|con muop', tat_ca):
        things.append({'what': 'cat', 'x': 620})
    if re.search(r'xe dap|dap xe', tat_ca):
        things.append({'what': 'bike', 'x': 790})
    return s, light, weather, things


CAM = [
    (r'cuoi|vui|mung|hao hung|toe toet', 'laugh', 'cuoi'),
    (r'khoc|nuoc mat|rung rung|nghen', 'sad', 'khoc'),
    (r'buon|that vong|am uc|toi nghiep|thuong', 'sad', 'buon'),
    (r'gian|quat|mang|trach|doa|ra lenh|huy|khieu khich|thach thuc|khiêu|hù', 'defiant', 'gian'),
    (r'ngac nhien|bat ngo|soc|hoang|so hai|that thanh|keu cuu', 'surprised', 'ngac'),
    (r'lo lang|so\b|run|ngap ngung|be len|xau ho', 'sheepish', 'buon'),
    (r'tu hao|oai|si dien|ngang|ve nh|khoe|cao thu', 'proud', 'vua'),
    (r'giai thich|giang|nhac nho|bao chua|on ton|truyen bi kip', 'attentive', 'n'),
    (r'thac mac|hoi|to mo|nghi ngo', 'curious', 'n'),
    (r'che bai|biu moi|khich|mia|cham choc', 'smug', 'vua'),
    (r'thanh than|binh tinh|am ap|thong cam|an ui|do danh', 'serene', 'n'),
    (r'ho to|gao|het|vang|sang sang', 'proud', 'het'),
    (r'chep mieng|tac luoi|hang giong|gai tai|gai dau', 'sheepish', 'n'),
]
CU_CHI = [
    (r'chi tay|ra lenh|doa|thach|khieu|khich', 'stop', 'emphasis'),
    (r'giai thich|giang|nhac|bao chua|dem|liet ke', 'idea', 'nod-once'),
    (r'vay tay|chao|tam biet', 'here-it-is', 'incline'),
    (r'vo tay|hoan ho|mung', 'clap', 'emphasis'),
    (r'gai dau|gai tai|nghi|phan van|thac mac', 'scratch-head', 'question'),
    (r'om|an ui|do|vo vai', 'here-it-is', 'incline'),
    (r'chay|duoi|tron|nhay|lao', 'dismiss', 'recoil'),
    (r'cui|nhat|boc|lay|cam|dua|trao|mang|bung|rot|muc|quet|nau|giat|rua|an|uong', 'here-it-is', 'incline'),
    (r'lac dau|khong dong y|phu nhan', 'dismiss', 'small-no'),
    (r'gật|dong y|khen|hay lam', 'clap', 'nod-once'),
]
PHAN_UNG = ['warm-smile', 'nod-along', 'small-surprise', 'chuckle', 'hmm', 'eye-roll']


def dien_xuat(ngoac, thoai, i):
    t = bo_dau((ngoac or '') + ' ' + thoai)
    face, e = 'attentive', 'n'
    for rx, f, ee in CAM:
        if re.search(rx, t):
            face, e = f, ee
            break
    # thoại tương lai/quá khứ/phủ định: không diễn hành động ngay cảnh này
    khong_dien = bool(re.search(
        r'ngay mai|\bmai\b|se\b|sap\b|lat nua|toi nay|hom qua|ngay xua|hoi do|luc nay|da\b|tung\b|chua\b|khong\b|dung\b|neu\b|muon\b',
        bo_dau(thoai))) and not ngoac
    gesture, motion = None, None
    if not khong_dien:
        for rx, g, mo in CU_CHI:
            if re.search(rx, t):
                gesture, motion = g, mo
                break
    if not gesture:
        gesture = ['idea', 'here-it-is', 'chin-rub', 'dismiss'][i % 4]
        motion = ['nod-once', 'incline', 'question', 'emphasis'][i % 4]
    # điểm nhấn cử chỉ: từ khóa trong thoại nếu có
    on = None
    for w in re.findall(r'[\wÀ-ỹ]+', thoai):
        if len(w) >= 4:
            on = w
            break
    return face, e, gesture, motion, on


# ---------- dựng ----------
def dung_sketch(job, out):
    t0 = time.time()
    os.makedirs(out, exist_ok=True)
    work = os.path.join(out, '_sketch')
    for d in ('characters', 'sketches', 'voice'):
        os.makedirs(os.path.join(work, d), exist_ok=True)
    ten_phim, vai, canh = doc_kich_ban(job.get('script') or '')
    starters = {x['id']: x for x in json.load(open(os.path.join(HERE, 'starter-cast.json'), encoding='utf-8'))}

    # gom mọi nhân vật người (thú nuôi không thành người, không giọng người)
    THU = re.compile(r'^(con\s+)?(vện|mực|đốm|mướp|mun|vàng|phèn|lu|ki|ủn)\b|chó|mèo|heo|lợn|gà|vịt|trâu|bò', re.I)
    nguoi = {}
    for c in canh:
        for ten in c['co'] + [x['ten'] for x in c['cau']]:
            if ten and not THU.search(ten) and ten not in nguoi:
                nguoi[ten] = vai.get(ten, '')
    for ten, mo in vai.items():
        if not THU.search(ten) and ten not in nguoi:
            nguoi[ten] = mo
    if not nguoi:
        raise RuntimeError('Kịch bản chưa có nhân vật người nào để nói.')
    if len(nguoi) > 8:
        nguoi = dict(list(nguoi.items())[:8])

    da_mau, da_giong, thong_tin = set(), set(), {}
    for i, (ten, mo) in enumerate(nguoi.items()):
        spec, gioi, nhom = tao_nhan_vat(ten, mo, starters, da_mau, i)
        giong = giong_cua(ten, mo, gioi, nhom, da_giong)
        thong_tin[ten] = {'id': spec['id'], 'giong': giong, 'gioi': gioi, 'nhom': nhom}
        json.dump(spec, open(os.path.join(work, 'characters', spec['id'] + '.json'), 'w', encoding='utf-8'),
                  ensure_ascii=False, indent=1)
    log('Nhân vật Sketch:', {k: (v['id'], v['giong']) for k, v in thong_tin.items()})

    # giọng từng câu (VieNeu/clone local của app)
    loi, chi_muc = [], []
    for ci, c in enumerate(canh):
        for x in c['cau']:
            if x['ten'] not in thong_tin:
                continue  # thú nuôi / người ngoài trần: không đọc tiếng người
            face, e, gesture, motion, on = dien_xuat(x['ngoac'], x['thoai'], len(loi))
            loi.append({'loi': x['thoai'], 'giong': thong_tin[x['ten']]['giong'], 'e': e, 'toc': 1})
            chi_muc.append((ci, x, face, gesture, motion, on))
    if not loi:
        raise RuntimeError('Kịch bản chưa có câu thoại người nào.')
    os.environ.setdefault('SO_LUOT', '1')
    am, kt = kc.doc_giong(loi, work)
    from scipy.io import wavfile
    import numpy as np
    for i, x in enumerate(am):
        wavfile.write(os.path.join(work, 'voice', f'l{i+1}.wav'), SR,
                      (np.clip(x, -1, 1) * 32767).astype(np.int16))

    # kịch bản Sketch: nhiều cảnh, mỗi cảnh nền riêng, 2 câu/shot
    scenes = []
    theo_canh = {}
    for i, (ci, x, face, gesture, motion, on) in enumerate(chi_muc):
        theo_canh.setdefault(ci, []).append((i, x, face, gesture, motion, on))
    for ci, c in enumerate(canh):
        ds = theo_canh.get(ci) or []
        if not ds:
            continue
        co_mat = [t for t in c['co'] if t in thong_tin]
        for _, x, *_ in ds:
            if x['ten'] not in co_mat:
                co_mat.append(x['ten'])
        cast = [thong_tin[t]['id'] for t in co_mat[:6]]
        thoai_canh = ' '.join(x['thoai'] for _, x, *_ in ds) + ' ' + ' '.join(c['tieng'])
        set_name, light, weather, things = boi_canh(c['noi'], thoai_canh)
        shots = []
        for s in range(0, len(ds), 2):
            lines = []
            for i, x, face, gesture, motion, on in ds[s:s + 2]:
                who = thong_tin[x['ten']]['id']
                khac = [y for y in cast if y != who]
                line = {'who': who, 'say': x['thoai'], 'audio': f'voice/l{i+1}.wav',
                        'face': face, 'gesture': {'name': gesture, **({'on': on} if on else {})},
                        'motion': {'name': motion, **({'on': on} if on else {})},
                        'reactions': {y: PHAN_UNG[(i + k) % len(PHAN_UNG)] for k, y in enumerate(khac[:3])}}
                if khac:
                    line['to'] = khac[0]
                lines.append(line)
            frame = 'wide' if len(cast) >= 4 else 'group' if len(cast) == 3 else 'medium'
            if s > 0 and len(cast) <= 2:
                frame = 'group'
            shots.append({'frame': frame, 'on': cast, 'lines': lines,
                          'zoom': 1.05 if s == 0 else 1.08})
        scene = {'set': set_name, 'cast': cast, 'shots': shots}
        if light:
            scene['light'] = light
        if weather:
            scene['weather'] = weather
        if things:
            scene['things'] = things
        scenes.append(scene)
    sketch = {'title': ten_phim, 'voice': 'none', 'pace': 'normal',
              'captions': {'style': 'box', 'length': 'short', 'names': False},
              'scenes': scenes}
    json.dump(sketch, open(os.path.join(work, 'sketches', 'phim.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=1)

    # rsvg-convert: máy GitHub chưa có thì tự cài (workflow cũ không sửa được)
    if not shutil.which('rsvg-convert'):
        log('Cài librsvg2-bin cho máy dựng Sketch…')
        subprocess.run(['sudo', 'apt-get', 'update', '-qq'], check=False, timeout=240)
        subprocess.run(['sudo', 'apt-get', 'install', '-y', '-qq', 'librsvg2-bin'],
                       check=False, timeout=300)
    if not shutil.which('rsvg-convert'):
        raise RuntimeError('Máy dựng thiếu rsvg-convert (librsvg2-bin).')
    node = shutil.which('node') or 'node'
    r = subprocess.run([node, os.path.join(HERE, 'scripts', 'sketch.mjs'),
                        'render', 'sketches/phim.json', '--voice', 'none'],
                       cwd=work, capture_output=True, text=True, timeout=1500)
    log(r.stdout[-3000:])
    if r.returncode != 0:
        raise RuntimeError('Máy vẽ Sketch lỗi: ' + (r.stderr or r.stdout)[-500:])
    goc_mp4 = os.path.join(work, 'out', 'phim', 'sketch.mp4')
    if not os.path.exists(goc_mp4):
        raise RuntimeError('Máy vẽ Sketch không ra file phim.')

    # nhạc nền nhẹ + watermark hai góc; dọc = blur-fill không cắt người
    khung = job.get('khung') if job.get('khung') in ('doc', 'ngang', 'ca') else 'ca'
    nhac = job.get('nhac') if job.get('nhac') in ('nhe_nhang', 'tuoi_sang', 'tram_lang') else 'nhe_nhang'
    nhac_f = os.path.join(GOC, 'engine', 'assets', 'nhac', nhac + '.m4a')
    ngang = os.path.join(work, 'ngang.mp4')
    lenh = [FF, '-v', 'error', '-y', '-i', goc_mp4]
    if os.path.exists(nhac_f):
        lenh += ['-stream_loop', '-1', '-i', nhac_f,
                 '-filter_complex',
                 f'[0:v]{kc.WM}[v];[1:a]volume=0.10[a1];[0:a][a1]amix=inputs=2:duration=first:dropout_transition=2[a]',
                 '-map', '[v]', '-map', '[a]']
    else:
        lenh += ['-vf', kc.WM]
    lenh += ['-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast',
             '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', ngang]
    subprocess.run(lenh, check=True, timeout=900)

    doc = os.path.join(work, 'doc.mp4')
    if khung in ('doc', 'ca'):
        vf = ('split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,'
              'crop=1080:1920,gblur=sigma=42,eq=brightness=-0.08[bg];'
              '[b]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p')
        subprocess.run([FF, '-v', 'error', '-y', '-i', ngang, '-filter_complex', vf,
                        '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast',
                        '-c:a', 'copy', '-movflags', '+faststart', doc],
                       check=True, timeout=900)
    if khung == 'ngang':
        shutil.copy(ngang, os.path.join(out, 'video.mp4'))
        file_ngang, co_doc = '', False
    elif khung == 'doc':
        shutil.copy(doc, os.path.join(out, 'video.mp4'))
        file_ngang, co_doc = '', True
    else:
        shutil.copy(doc, os.path.join(out, 'video.mp4'))
        shutil.copy(ngang, os.path.join(out, 'video_ngang.mp4'))
        file_ngang, co_doc = 'video_ngang_16x9.mp4', True
    # bìa từ khung thật
    subprocess.run([FF, '-v', 'error', '-y', '-ss', '1', '-i', os.path.join(out, 'video.mp4'),
                    '-frames:v', '1', '-q:v', '3', os.path.join(out, 'bia.jpg')],
                   check=False, timeout=120)
    if khung in ('ca', 'ngang'):
        subprocess.run([FF, '-v', 'error', '-y', '-ss', '1', '-i', ngang,
                        '-frames:v', '1', '-q:v', '3', os.path.join(out, 'bia_ngang.jpg')],
                       check=False, timeout=120)
    giay = sum(len(x) for x in am) / SR
    ten_file = slug(ten_phim, 'phim_test_sketch') + '.mp4'
    info = {'ok': True, 'loai': 'sketch_test', 'title': ten_phim,
            'seconds': round(giay, 1), 'file': ten_file,
            'file_ngang': (slug(ten_phim, 'phim_test_sketch') + '_ngang_16x9.mp4') if khung == 'ca' else '',
            'khung': khung, 'co_doc': co_doc, 'script': job.get('script') or '',
            'do_dai_muc_tieu': job.get('do_dai') or 0,
            'canh_bao': [], 'doc_chua_ro': [k['cau'] for k in kt if k['diem'] < .8],
            'cau_mat_tieng': [k['cau'] for k in kt if k.get('mat_tieng')],
            'chua_kiem_giong': any(k.get('chua_kiem') for k in kt),
            'phut_dung': round((time.time() - t0) / 60, 1)}
    # Workflow ke-chuyen không tải riêng bia_ngang.jpg lên release nên đóng
    # gói base64 vào kiem_tra_giong.json, worker giải ra khi xin /bia_ngang
    # (cùng cách máy phim3d đang dùng).
    goi = {'giong': kt}
    bn = os.path.join(out, 'bia_ngang.jpg')
    if os.path.exists(bn):
        goi['bia_ngang_b64'] = base64.b64encode(open(bn, 'rb').read()).decode()
    json.dump(goi, open(os.path.join(out, 'kiem_tra_giong.json'), 'w', encoding='utf-8'),
              ensure_ascii=False)
    return info

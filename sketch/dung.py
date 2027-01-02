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
        if re.match(r'^(KỂ|KE|NGƯỜI KỂ|DẪN|LỜI KỂ)\s*(\([^)]*\))?\s*:', dong, re.I):
            # lời kể: gán cho người đầu cảnh nói (không tạo nhân vật tên KỂ)
            noi_ke = re.sub(r'^[^:]+:\s*', '', dong)
            if hien is None:
                mo_canh()
            nguoi_ke = (hien['co'] or list(vai) or ['Người kể'])[0]
            hien['cau'].append({'ten': nguoi_ke, 'ngoac': '', 'thoai': noi_ke})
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
    if re.search(r'nu truong thanh|phu nu|dan ba|ba ban hang|chi ban hang|co ban hang', t):
        nu, nam = True, False
    elif re.search(r'nam truong thanh|dan ong|ong ban hang|chu ban hang', t):
        nu, nam = False, True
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
def boi_canh(noi, thoai_canh, the_loai=''):
    # nơi chốn ghi ở dòng CẢNH quyết định nền; thoại chỉ bổ sung ánh sáng/thú/đạo cụ.
    # Thể loại Phim test gợi ý nền mặc định: dong_vat -> sân thú, hai_rick -> tiệm sửa xe.
    t = bo_dau(noi or '')
    t_moi = bo_dau((noi or '') + ' ' + thoai_canh)  # ánh sáng/mưa suy cả thoại, header không che mất
    tat_ca = bo_dau((noi or '') + ' ' + thoai_canh)
    if re.search(r'sua xe|tiem xe|gara|tho may|va lop|bom xe', t) or (the_loai == 'hai_rick' and re.search(r'\bngo\b|tiem|quan|duong', t)):
        s = 'village_repair'
    elif re.search(r'cong ngo|cong lang|duong lang|dinh lang|goc da|luy tre|\bngo\b', t):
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
    elif re.search(r'xuong dong tau|ben pha|tren pha|tau thuyen|ben tau', t):
        s = 'village_dike'
    elif re.search(r'xuong|nha may|cong truong|gara|sua may', t):
        s = 'village_repair'
    elif re.search(r'benh vien|tram xa|phong kham|nha thuoc', t):
        s = 'hospital'
    elif re.search(r'san bay|nha ga|ben xe|ga tau', t):
        s = 'park'
    elif the_loai == 'dong_vat' or re.search(r'san thu|chuong (cho|ga)', tat_ca):
        s = 'village_pet_yard'
    else:
        s = 'village_yard'
    # sân thường mà thú diễn chính (2+ loài hoặc TIẾNG thú) thì dùng sân thú cho giàu chi tiết
    if s == 'village_yard' and sum(bool(re.search(rx, tat_ca)) for rx in
            (r'con cho|cho sua|\bven\b|\bmuc\b', r'con meo|meo keu|\bmun\b', r'con ga|ga trong|ga gay')) >= 2:
        s = 'village_pet_yard'
    light = None
    if re.search(r'dem|khuya|toi mit|nua dem|mat dien', t_moi):
        light = 'night'
    elif re.search(r'hoang hon|chap toi|xam toi|chieu toi|buoi chieu', t_moi):
        light = 'evening'
    elif re.search(r'mat dien|den dau|mo toi|toi mua dong|toi dong', t):
        light = 'dim'
    elif re.search(r'buoi sang|sang som|binh minh|ban mai', t):
        light = 'morning'
    # 'mùa đông' là mùa, không phải mưa: chỉ mưa khi có dấu hiệu mưa thật
    weather = 'rain' if re.search(r'troi mua|mua (to|lon|rao|phun|tam ta|roi|dem)|dem mua|mua nhu trut|mua xoi xa', t_moi) else None
    return s, light, weather


def thu_trong_canh(tat_ca, tieng, set_name, marks):
    """Thú diễn thật theo TIẾNG/thoại: chó sủa/chạy/nhảy, mèo kêu/leo mái, gà gáy/mổ.
    Đặt ở khe trống xa người nhất, không chắn giữa khung che chân nhân vật."""
    t = bo_dau(tat_ca + ' ' + ' '.join(tieng))
    slots = [168, 300, 420, 540, 660, 792]
    dung_roi = []

    def cho_trong():
        if len(marks) >= 4:  # đông người: thú đứng góc khung phía trước, không chen giữa chân người
            x = max((96, 864), key=lambda v: min([abs(v - m) for m in marks] + [999])
                    - sum(abs(v - d) < 150 for d in dung_roi) * 400)
        else:
            ung = [x for x in slots if all(abs(x - m) > 72 for m in marks)
                   and all(abs(x - d) > 150 for d in dung_roi)]
            x = max(ung, key=lambda v: min(abs(v - m) for m in marks) - abs(v - 480) * 0.15) if ung else 168
        dung_roi.append(x)
        return x

    things = []
    if re.search(r'con cho|cho (sua|chay|nhay|duoi)|con ven|con muc|\bven\b|\bmuc\b', t):
        act = ('bark' if re.search(r'cho sua|sua|gau', t) else
               'run' if re.search(r'cho (chay|duoi)|duoi theo|chay theo', t) else
               'jump' if re.search(r'cho nhay|nhay len|nhay cao', t) else 'sit')
        things.append({'what': 'dog', 'x': cho_trong(), 'act': act, 'flip': cho_trong_flip(dung_roi)})
    if re.search(r'con meo|meo (keu|leo|chay)|con muop|\bmun\b', t):
        if re.search(r'leo.*mai|tren mai|mai nha|leo cay', t) and set_name == 'village_pet_yard':
            things.append({'what': 'cat', 'x': 656, 'y': 196, 'scale': 0.82, 'act': 'roof', 'front': False})
            dung_roi.append(656)
        else:
            act = ('meow' if re.search(r'meo keu|keu meo|\bmeo\b.*keu', t) else
                   'run' if re.search(r'meo (chay|duoi)', t) else 'sit')
            things.append({'what': 'cat', 'x': cho_trong(), 'act': act, 'scale': 0.92})
    if re.search(r'con ga|ga (trong|mai|gay|keu)', t):
        act = ('crow' if re.search(r'ga gay|\bgay\b', t) else
               'flap' if re.search(r'vo canh|dap canh', t) else 'peck')
        things.append({'what': 'rooster', 'x': cho_trong(), 'act': act, 'scale': 0.94})
    if re.search(r'xe may|xe dap may', t) or set_name == 'village_repair':
        things.append({'what': 'motorbike', 'x': 768, 'scale': 0.84, 'front': False})
    elif re.search(r'xe dap|dap xe|dat xe', t):
        things.append({'what': 'bike', 'x': cho_trong(), 'front': False})
    return things


def cho_trong_flip(dung_roi):
    # chó ở nửa trái khung thì quay mặt vào giữa khung
    return bool(dung_roi and dung_roi[-1] > 480)


CAM = [
    (r'cuoi|vui|mung|hao hung|toe toet', 'laugh', 'cuoi'),
    (r'khoc|nuoc mat|rung rung|nghen', 'sad', 'khoc'),
    (r'buon|that vong|am uc|toi nghiep|thuong', 'sad', 'buon'),
    (r'gian|quat|mang|trach|doa|ra lenh|huy|khieu khich|thach thuc|khieu|hu\b', 'defiant', 'gian'),
    (r'ngac nhien|bat ngo|soc|hoang|so hai|that thanh|keu cuu|hot hoang|ngo\b', 'surprised', 'ngac'),
    (r'lo lang|so\b|run|ngap ngung|be len|xau ho|ngo ngac', 'sheepish', 'buon'),
    (r'tu hao|oai|si dien|ngang|venh|khoe|cao thu|kien quyet', 'proud', 'vua'),
    (r'giai thich|giang|nhac nho|bao chua|on ton|truyen bi kip', 'attentive', 'n'),
    (r'thac mac|hoi|to mo|nghi ngo', 'curious', 'n'),
    (r'che bai|biu moi|khich|mia|cham choc', 'smug', 'vua'),
    (r'thanh than|binh tinh|am ap|thong cam|an ui|do danh|thuong', 'serene', 'n'),
    (r'ho to|gao|het|vang|sang sang', 'proud', 'het'),
    (r'chep mieng|tac luoi|hang giong|gai tai|gai dau', 'sheepish', 'n'),
]

# Bảng động từ -> (cử chỉ, motion, đạo cụ vào tay, hiệu ứng, cỡ khung gợi ý).
# Cụ thể trước, chung sau. Đạo cụ chỉ vào tay đúng câu có động từ/danh từ đó.
DONG_TU = [
    (r'quet|cam choi|choi quet', 'sweep-broom', 'incline', 'broom', 'dust', 'group'),
    (r'van oc|sua xe|thao oc|lap lai|co le', 'wrench-twist', 'emphasis', 'wrench', None, 'group'),
    (r'dat xe|day xe|keo xe', 'push-bike', 'incline', None, None, 'wide'),
    (r'cui.*nhat|nhat (soi|da|len)|cui xuong', 'bend-pick', 'check-down', 'stone', None, 'group'),
    (r'\bnhay\b|nhay len|nhay cao', 'celebrate', 'recoil', None, 'stars', 'group'),
    (r'\bchay\b|duoi theo|tron|lao (toi|ra)|phong', 'dismiss', 'recoil', None, 'speed', 'wide'),
    (r'om (cu|trai|qua)|om khoai', 'here-it-is', 'incline', 'khoai', None, 'medium'),
    (r'\bom\b|om lay|om chat', 'hug-open', 'incline', None, 'hearts', 'group'),
    (r'vo tay|hoan ho|mung ro', 'clap', 'emphasis', None, 'sparkle', 'group'),
    (r'vay tay|vay\b|chao|tam biet', 'wave-hello', 'incline', None, None, 'medium'),
    (r'chi tay|chi vao|chi\b|ra lenh|doa|thach|khich', 'point-at', 'emphasis', None, None, 'medium'),
    (r'gai dau|gai tai|phan van|nghi\b', 'scratch-head', 'question', None, 'question', 'medium'),
    (r'vo nguc|dam nguc|tu hao|cao thu|de (day|do) cho', 'chest-thump', 'chin-up', None, 'sparkle', 'medium'),
    (r'bung (noi|mam|che)|be noi|khien', 'carry-two', 'incline', 'pot', None, 'group'),
    (r'dap khan|u tay|choang khan|lau mo hoi', 'carry-two', 'incline', 'towel', 'hearts', 'medium'),
    (r'cam (gio|xach gio)|xach\b', 'here-it-is', 'incline', 'basket', None, 'medium'),
    (r'an (khoai|che|com)|cam khoai|om cu khoai', 'here-it-is', 'incline', 'khoai', None, 'medium'),
    (r'dua|trao|tang|cho\b.*\b(qua|hoa)\b', 'here-it-is', 'incline', None, 'sparkle', 'medium'),
    (r'goi|keu|oi\b.*lai day|lai day', 'beckon', 'incline', None, None, 'medium'),
    (r'giai thich|giang|nhac|bao chua|dem|liet ke|mot, hai|mot hai ba', 'count-to-three', 'nod-once', None, None, 'medium'),
    (r'lac dau|khong dong y|phu nhan|thoi\b', 'dismiss', 'small-no', None, None, 'medium'),
    (r'che bai|mia mai|cham choc|khich', 'dismiss', 'small-no', None, None, 'medium'),
    (r'gat|dong y|khen|hay lam|gioi (that|lam)', 'thumbs-up', 'nod-once', None, 'stars', 'medium'),
    (r'han khung|dang han|tia lua|son lai|mai gi|van oc|si et oc|sua may|sua chua|lap rap|thao lap|dong dinh|khoan|cua go|kiem tra may|leo thang|treo thang|leo len|treo len|leo cay|cheo thuyen|cheo do|lai pha|lai thuyen|dao dat|cuoc dat|cau ca|va luoi|danh trong|thoi sao|mua kiem|boi\b', 'wrench-twist', 'emphasis', 'wrench', 'sparkle', 'wide'),
    (r'bam lan can|vin lan can|bam vao|giu chat|giu o|che o', 'here-it-is', 'incline', 'umbrella', None, 'group'),
    (r'mang hop|bung hop|xach hop|om hop|cam hop|mang com|dua com', 'carry-two', 'incline', 'basket', None, 'group'),
    (r'mo cua|dong cua|khoa cua|chot cua|bat den|tat den|thap den', 'point-at', 'emphasis', None, None, 'medium'),
    (r'diu|cong\b|be em|be con', 'hug-open', 'incline', None, 'hearts', 'group'),
    (r'cam|cam lay|lay\b|boc|mang|rot|muc|nau|giat|rua|uong|an\b', 'here-it-is', 'incline', None, None, 'medium'),
]
DAO_CU = [
    (r'cam choi|choi quet', 'broom'), (r'co le', 'wrench'), (r'\bbua\b', 'hammer'),
    (r'noi (com|che|chao)|bung noi|cai noi', 'pot'), (r'\bkhan\b', 'towel'),
    (r'cam gio|xach gio|gio (rau|qua|ca)', 'basket'),
    (r'\bbat\b|\bchen\b|che dau|an che', 'bowl'), (r'\bkhoai\b', 'khoai'),
    (r'\bsoi\b|hon da', 'stone'), (r'chuong', 'bell'), (r'\bsach\b', 'book'),
    (r'cam o|che o|du che', 'umbrella'), (r'\bnon\b|\bmu\b', 'cap'),
    (r'bo hoa|tang hoa|cam hoa', 'flowers'), (r'tang qua|hop qua|mo qua', 'gift'),
    (r'dien thoai', 'phone'), (r'uong tra|chen tra|\bcoc\b', 'cup'),
    (r'qua bong|da bong|nem bong', 'ball'),
]
PHAN_UNG = ['warm-smile', 'nod-along', 'small-surprise', 'chuckle', 'hmm', 'eye-roll']
# Cử chỉ hành động dài: bắt đầu ngay đầu câu để khán giả thấy việc đang làm
HANH_DONG_DAI = {'sweep-broom', 'wrench-twist', 'bend-pick', 'push-bike', 'hug-open',
                 'carry-two', 'celebrate', 'clap', 'wave-hello', 'beckon', 'chest-thump'}


def dien_xuat(ngoac, thoai, i):
    t_ngoac = bo_dau(ngoac or '')
    t = t_ngoac + ' ' + bo_dau(thoai)
    face, e = 'attentive', 'n'
    for rx, f, ee in CAM:
        if re.search(rx, t):
            face, e = f, ee
            break
    # thoại tương lai/quá khứ/phủ định: không diễn hành động ngay cảnh này
    # (ngoặc hành động của biên kịch thì vẫn diễn)
    khong_dien = bool(re.search(
        r'ngay mai|\bmai\b|se\b|sap\b|lat nua|toi nay|hom qua|ngay xua|hoi do|da\b|tung\b|chua\b|khong\b|dung\b|neu\b|muon\b',
        bo_dau(thoai))) and not ngoac
    gesture = motion = hold = fx = frame_hint = None
    # Động từ trong ngoặc là hành động diễn ngay; động từ trong thoại chỉ diễn khi
    # thoại ở hiện tại (không phải "lần trước anh chạy...", "mai con phụ...").
    thoai_qua_khu = bool(re.search(
        r'ngay mai|\bmai\b|se\b|sap\b|lat nua|toi nay|hom qua|ngay xua|hoi do|lan truoc|da\b|tung\b|chua\b|khong\b|dung\b|neu\b|muon\b',
        bo_dau(thoai)))
    nguon = t_ngoac
    for rx, g, mo, hd, fxx, fr in DONG_TU:
        if re.search(rx, nguon):
            gesture, motion, hold, fx, frame_hint = g, mo, hd, fxx, fr
            break
    if not gesture and not thoai_qua_khu:
        nguon = bo_dau(thoai)
        for rx, g, mo, hd, fxx, fr in DONG_TU:
            if re.search(rx, nguon):
                gesture, motion, hold, fx, frame_hint = g, mo, hd, fxx, fr
                break
    if not hold and not khong_dien:
        for rx, hd in DAO_CU:
            if re.search(rx, t_ngoac) or (not thoai_qua_khu and re.search(rx, bo_dau(thoai))):
                hold = hd
                break
    if not gesture:
        gesture = ['idea', 'here-it-is', 'chin-rub', 'dismiss'][i % 4]
        motion = ['nod-once', 'incline', 'question', 'emphasis'][i % 4]
    # hiệu ứng theo ngữ cảnh câu, không lạm dụng: ngạc nhiên/hỏi/hét mới có
    if not fx:
        if face == 'surprised':
            fx = 'exclaim'
        elif re.search(r'thac mac|\?\s*$', t) and '?' in thoai:
            fx = 'question'
        elif re.search(r'xau ho|be len|ngai\b', t):
            fx = 'sweat'
    on = None
    for w in re.findall(r'[\wÀ-ỹ]+', thoai):
        if len(w) >= 4:
            on = w
            break
    return {'face': face, 'e': e, 'gesture': gesture, 'motion': motion, 'on': on,
            'hold': hold, 'fx': fx, 'frame': frame_hint,
            'chay': bool(re.search(r'\bchay\b|duoi theo|lao (toi|ra)', nguon)),
            'het': bool(re.search(r'\bhet\b|gao|ho to', t_ngoac)) or
                   (thoai.strip().endswith('!') and face in ('proud', 'defiant'))}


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
            dx = dien_xuat(x['ngoac'], x['thoai'], len(loi))
            loi.append({'loi': x['thoai'], 'giong': thong_tin[x['ten']]['giong'], 'e': dx['e'], 'toc': 1})
            chi_muc.append((ci, x, dx))
    if not loi:
        raise RuntimeError('Kịch bản chưa có câu thoại người nào.')
    os.environ.setdefault('SO_LUOT', '1')
    am, kt = kc.doc_giong(loi, work)
    from scipy.io import wavfile
    import numpy as np
    for i, x in enumerate(am):
        wavfile.write(os.path.join(work, 'voice', f'l{i+1}.wav'), SR,
                      (np.clip(x, -1, 1) * 32767).astype(np.int16))

    # Kịch bản Sketch: mỗi câu một shot, máy quay đổi theo câu — mở cảnh rộng có pan,
    # thoại thường trung/cặp, hét + câu chốt cận có punch zoom, hành động rộng thì khung rộng.
    scenes = []
    theo_canh = {}
    for i, (ci, x, dx) in enumerate(chi_muc):
        theo_canh.setdefault(ci, []).append((i, x, dx))
    tong_cau = len(chi_muc)
    for ci, c in enumerate(canh):
        ds = theo_canh.get(ci) or []
        if not ds:
            continue
        co_mat = [t for t in c['co'] if t in thong_tin]
        for _, x, _ in ds:
            if x['ten'] not in co_mat:
                co_mat.append(x['ten'])
        cast = [thong_tin[t]['id'] for t in co_mat[:6]]
        marks = {cid: 960 * (k + 1) / (len(cast) + 1) for k, cid in enumerate(cast)}
        thoai_canh = ' '.join(x['thoai'] + ' ' + x['ngoac'] for _, x, _ in ds) + ' ' + ' '.join(c['tieng'])
        set_name, light, weather = boi_canh(c['noi'], thoai_canh, job.get('the_loai_test') or '')
        things = thu_trong_canh(thoai_canh, c['tieng'], set_name, list(marks.values()))
        tieng_t = bo_dau(' '.join(c['tieng']))
        shots = []
        dang_cam, vi_tri = {}, dict(marks)
        for s_idx, (i, x, dx) in enumerate(ds):
            who = thong_tin[x['ten']]['id']
            khac = [y for y in cast if y != who]
            # người nghe gần nhất làm cặp khung + hướng nhìn
            nghe = min(khac, key=lambda y: abs(marks[y] - marks[who])) if khac else None
            line = {'who': who, 'say': x['thoai'], 'audio': f'voice/l{i+1}.wav',
                    'face': dx['face'],
                    'gesture': {'name': dx['gesture'],
                                **({'at': 0.2} if dx['gesture'] in HANH_DONG_DAI else {'on': dx['on']} if dx['on'] else {})},
                    'motion': {'name': dx['motion'], 'strength': 'bold' if dx['het'] else 'normal', 'at': 0.25}}
            if nghe:
                line['to'] = nghe
            # phản ứng người nghe theo ngữ cảnh câu, không quay vòng máy móc
            phan_ung = ('chuckle' if dx['face'] == 'laugh' else
                        'surprise' if dx['face'] == 'surprised' else
                        'small-surprise' if dx['het'] else PHAN_UNG[(i) % len(PHAN_UNG)])
            line['reactions'] = {y: phan_ung if k == 0 else PHAN_UNG[(i + k) % len(PHAN_UNG)]
                                 for k, y in enumerate(khac[:3])}
            # đạo cụ vào tay đúng câu, hết câu cầm thì bỏ xuống
            if dx['hold'] != dang_cam.get(who):
                line['hold'] = dx['hold'] or 'none'
                dang_cam[who] = dx['hold']
            la_chot = (i == tong_cau - 1 and tong_cau >= 3)
            # --- cỡ khung theo câu ---
            if s_idx == 0:
                frame = 'wide' if len(cast) >= 3 else 'group' if len(cast) == 2 else 'medium'
            elif la_chot or dx['het']:
                frame = 'close'
            elif dx['frame'] in ('wide', 'group'):
                frame = dx['frame'] if len(cast) >= 2 else 'medium'
            elif dx['face'] == 'surprised':
                frame = 'medium'
            elif len(cast) >= 4:
                frame = 'group' if s_idx % 3 else 'medium'
            elif len(cast) == 3:
                frame = 'medium' if s_idx % 2 else 'group'
            elif len(cast) == 2:
                frame = 'medium' if s_idx % 2 else 'group'
            else:
                frame = 'medium'
            on = cast if frame == 'wide' else [who, nghe] if frame == 'group' and nghe else [who]
            shot = {'frame': frame, 'on': on, 'lines': [line]}
            # --- máy quay chuyển nhẹ: pan mở cảnh, zoom đẩy chậm, punch câu chốt/hét ---
            if s_idx == 0 and frame in ('wide', 'group'):
                shot['pan'] = {'dx': 38 if ci % 2 == 0 else -38}
                shot['zoom'] = 1.045
            elif frame == 'close':
                shot['punch'] = {'at': 0.25, 'scale': 1.16 if la_chot else 1.12, 'duration': 0.32}
            elif frame == 'medium':
                shot['zoom'] = 1.06
            elif frame == 'group' and s_idx % 2:
                shot['pan'] = {'dx': -26 if s_idx % 4 == 1 else 26}
                shot['zoom'] = 1.03
            # --- hiệu ứng đúng ngữ cảnh ---
            fx = []
            if dx['fx']:
                fx.append({'kind': dx['fx'], 'who': who, 'at': 0.35, 'dur': 1.25})
            if la_chot:
                fx.append({'kind': 'flash', 'who': who, 'at': 0.3, 'dur': 1.1})
            if re.search(r'chuong.*(keu|leng keng)|leng keng|het keu', bo_dau(x['thoai'] + ' ' + x['ngoac'])):
                fx.append({'kind': 'bell', 'who': who, 'at': 0.3, 'dur': 2.2})
            if re.search(r'co le roi|roi xuong|do vo|nga\b', bo_dau(x['thoai'] + ' ' + x['ngoac'] + ' ' + ' '.join(c['tieng']))):
                fx.append({'kind': 'dust', 'who': who, 'at': 0.3, 'dur': 1.1})
            if fx:
                shot['fx'] = fx[:2]
            # --- chạy thật: đi ngang khung có vệt tốc độ + khói bụi ---
            if dx['chay'] and len(cast) >= 2:
                dich = vi_tri[who] + (150 if vi_tri[who] < 480 else -150)
                dich = max(150, min(810, dich))
                if abs(dich - vi_tri[who]) >= 90:
                    line['walk'] = {'to': round(dich), 'seconds': 1.15}
                    vi_tri[who] = dich
                    shot['frame'] = 'wide' if len(cast) >= 3 else 'group'
                    shot['on'] = cast if shot['frame'] == 'wide' else [who, nghe]
                    shot.setdefault('fx', []).append({'kind': 'dust', 'who': who, 'at': 0.25, 'dur': 1.2})
            # người nghe diễn xong thì mặt dịu lại, không giữ mặt ngạc nhiên/gian qua nhiều shot
            shot.setdefault('acting', []).extend(
                {'who': y, 'at': 2.3, 'face': 'serene' if k % 2 else 'attentive'}
                for k, y in enumerate(khac[:3]))
            # ai vừa chạy lệch vị trí thì shot sau đi về chỗ cũ trong lúc người kia nói
            ve_cho = [{'who': cid, 'walk': {'to': round(marks[cid]), 'seconds': 1.0}}
                      for cid in cast if cid != who and abs(vi_tri[cid] - marks[cid]) >= 90
                      and not dx['chay']]
            if ve_cho:
                shot.setdefault('acting', []).extend(ve_cho)
                for v in ve_cho:
                    vi_tri[v['who']] = marks[v['who']]
            shots.append(shot)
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

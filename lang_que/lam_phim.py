"""Dung phim Truyen lang que AI: anh AI tung canh + Ken Burns + giong VieNeu + phu de + nhac.
python lang_que/lam_phim.py <thu muc job: job.json + anh0.jpg...> <out>
Kich ban: TEN:, NHAN VAT: ten = mo ta (giong: X), CANH: noi, ANH: mo ta anh,
dong thoai "Ten (net mat): loi" hoac "KE: loi ke" (giong Ngoc Huyen)."""
import json, os, re, subprocess, sys, unicodedata
import numpy as np
from scipy.io import wavfile
HERE = os.path.dirname(os.path.abspath(__file__)); GOC = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(GOC, 'ke_chuyen'))
import dung_phim as D
FF = 'ffmpeg'
# Ngọc Huyền chỉ đọc lời kể; nhân vật gán theo giới tính + tuổi trong mô tả NHÂN VẬT
# Bo giong theo vai (mau Tom gui 30/12/2026): ong Thanh Binh, nam thanh Hai Dang,
# nu thanh Quynh Anh, bac si/trung Quoc Tuan dau; chu Thien Minh, me Mai Anh, ba Ngoc Linh rieng.
# Clone dung nam/nu/tuoi/vai dau pool, danh rieng dung vai (Tom 30/12/2026):
# be gai Mit, be trai Khanh, nam thanh Nam thanh nien clone, nu thanh Quynh Anh,
# Huong/co em nu truong thanh tre, me Thoa, bo Tuan, bac si Bac si clone, ong Ong, ba Ba U.
POOL = {'nam_thanh': ['Nam thanh niên clone', 'Hải Đăng', 'Minh Đức', 'Xuân Vĩnh'],
        'nu_thanh': ['Quỳnh Anh', 'Hương clone', 'Cô em clone', 'Trúc Ly'],
        'nam_trung': ['Thiện Minh', 'Quốc Tuấn', 'Xuân Vĩnh', 'Phạm Tuyên'],
        'nu_trung': ['Hương clone', 'Mai Anh', 'Cô em clone', 'Ngọc Linh', 'Đoan Trang'],
        'nam_gia': ['Ông clone', 'Thanh Bình', 'Phạm Tuyên', 'Thiền Tâm Đức', 'Xuân Vĩnh'],
        'nu_gia': ['Bà Ú clone', 'Ngọc Linh', 'Mai Anh', 'Đoan Trang'],
        'nam_be': ['Khánh clone', 'Adam bựa', 'Quốc Tuấn', 'Minh Đức'], 'nu_be': ['Mít clone', 'Trúc Ly', 'Quỳnh Anh', 'Đoan Trang'],
        'bac_si': ['Bác sĩ clone', 'Bác sĩ clone 2', 'Quốc Tuấn', 'Minh Đức'],
        'me': ['Thoa clone', 'Mai Anh', 'Hương clone', 'Ngọc Linh'],
        'bo': ['Tuấn clone', 'Xuân Vĩnh', 'Thiện Minh', 'Minh Đức']}
def _pool_cua(ten, desc):
    t = (ten + ' ' + desc).lower()
    nu = bool(re.search(r'(^|\s)(bà|cô|chị|mẹ|dì|thím|nữ|gái|vợ|dâu)(\s|$)', t)) or ten.split()[-1].lower() in ('lan','hoa','mai','hương','thảo','trang','huyền','hà','thu','ngọc','linh','phương','yến','quỳnh','bích','uyên','hoài')
    m_tuoi = re.search(r'(\d{1,3})\s*tuổi', t)
    if re.search(r'(bác sĩ|thần y)', t): vai = 'bac_si'; tuoi = 'trung'
    elif re.search(r'(^|\s)(mẹ|má)(\s|$)', t): vai = 'me'; tuoi = 'gia' if m_tuoi and int(m_tuoi.group(1)) >= 60 else 'trung'
    elif re.search(r'(^|\s)(bố|cha)(\s|$)', t) or re.match(r'ba(\s|$)', desc.strip().lower()): vai = 'bo'; tuoi = 'trung'  # 'Chu Ba' la chu, khong phai ba
    elif m_tuoi:
        a = int(m_tuoi.group(1)); tuoi = 'be' if a <= 11 else 'thanh' if a <= 39 else 'trung' if a <= 59 else 'gia'; vai = None
    elif re.search(r'(^|\s)(cu|bé|nhóc|con nít|sún|tí|tũn|bống|mít)(\s|$)', t): tuoi = 'be'; vai = None; nu = nu or bool(re.search(r'(^|\s)(bống|mít)(\s|$)', t))
    elif re.search(r'(cụ|ông|bà|già)', t): tuoi = 'gia'; vai = None
    elif re.search(r'(^|\s)(anh|chị|em|cô gái|chàng)(\s|$)', t): tuoi = 'thanh'; vai = None
    elif re.search(r'(^|\s)(bác|chú|dì|thím)(\s|$)', t): tuoi = 'trung'; vai = None
    else: tuoi = 'thanh'; vai = None
    if vai == 'me' and tuoi == 'gia': pool = POOL['nu_gia']
    elif vai: pool = POOL[vai]
    else: pool = POOL[('nu_' if nu else 'nam_') + tuoi]
    return pool, {'be': (2, 1.06), 'thanh': (0, 1), 'trung': (-1, .97), 'gia': (-2, .92)}[tuoi]

def parse(script):
    ten = 'Truyện làng quê'; nhanvat = {}; canh = []; cur = None; _giong_da = {}
    for raw in script.split('\n'):
        l = raw.strip()
        if not l: continue
        m = re.match(r'TÊN\s*:\s*(.+)', l, re.I)
        if m: ten = m.group(1).strip(); continue
        m = re.match(r'NHÂN VẬT\s*:\s*(.+)', l, re.I)
        if m:
            for part in m.group(1).split(';'):
                mm = re.match(r'\s*([^=]+?)\s*=\s*(.+)', part)
                if mm: nhanvat[mm.group(1).strip()] = mm.group(2).strip()
            continue
        m = re.match(r'CẢNH\s*:\s*(.+)', l, re.I)
        if m: cur = {'noi': m.group(1).strip(), 'anh': '', 'loi': []}; canh.append(cur); continue
        m = re.match(r'ẢNH\s*:\s*(.+)', l, re.I)
        if m:
            if cur is None: cur = {'noi': '', 'anh': '', 'loi': []}; canh.append(cur)
            cur['anh'] = m.group(1).strip(); continue
        m = re.match(r'(?:TIẾNG|Âm thanh|Tiếng động|SFX)\s*:\s*(.+)', l, re.I) or re.match(r'\(\s*(?:TIẾNG|Âm thanh|Tiếng động|SFX)\s*:\s*([^)]+)\)', l, re.I)
        if m:
            if cur is None: cur = {'noi': 'làng quê', 'anh': 'sân nhà quê, bếp lửa ấm', 'loi': []}; canh.append(cur)
            cur['loi'].append({'ten': 'TIẾNG', 'loi': '', 'tieng': m.group(1).strip()}); continue
        if re.match(r'(VAI|KIỂU|KHUNG|NHẠC|ĐẠO CỤ|CÓ|KẾT|BÀI ĐĂNG)\s*:', l, re.I): continue
        m = re.match(r'KỂ\s*:\s*(.+)', l, re.I)
        if m:
            if cur is None: cur = {'noi': '', 'anh': '', 'loi': []}; canh.append(cur)
            cur['loi'].append({'ten': 'KỂ', 'loi': m.group(1).strip(), 'giong': 'Ngọc Huyền'}); continue
        # Kich ban tu do: dong mo ta canh / hanh dong ngoac don thanh canh moi,
        # thoai khong co dong CANH truoc van dung duoc (tu tao canh).
        m = re.match(r'(?:Cảnh|CẢNH)\s*\d+\s*[:.]\s*(.+)', l, re.I)
        if m:
            cur = {'noi': m.group(1).strip(), 'anh': m.group(1).strip(), 'loi': []}; canh.append(cur); continue
        if re.match(r'^\(.+\)$', l) or re.match(r'^\[.+\]$', l):
            if cur is None or cur['loi']:
                cur = {'noi': l.strip('()[]'), 'anh': l.strip('()[]'), 'loi': []}; canh.append(cur)
            continue
        if re.match(r'(TẬP|Thể loại|Thời lượng|Bối cảnh|Đạo cụ|Nhân vật|TUYẾN|Ngoại|Nội|Âm thanh|TIẾNG|Nhạc)\s*[:.]', l, re.I):
            if re.match(r'Bối cảnh\s*[:.]', l, re.I) and cur is None:
                cur = {'noi': l.split(':',1)[1].strip(), 'anh': l.split(':',1)[1].strip(), 'loi': []}; canh.append(cur)
            continue
        m = re.match(r'([^:(]{1,40}?)(?:\s*\([^)]*\))?\s*:\s*(.+)', l)
        if m and len(m.group(1).split()) <= 4:
            if cur is None:
                cur = {'noi': 'làng quê', 'anh': 'sân nhà quê, bếp lửa ấm', 'loi': []}; canh.append(cur)
            ten_nv = m.group(1).strip()
            giong = None
            desc = nhanvat.get(ten_nv, '')
            gm = re.search(r'giọng\s*:\s*([^,;)]+)', desc, re.I)
            if gm: giong = gm.group(1).strip()
            cao, toc = 0, 1
            if ten_nv in _giong_da:
                giong, cao, toc = _giong_da[ten_nv]
            elif not giong:
                ten_g = {'hương':'Hương clone','mít':'Mít clone','khánh':'Khánh clone','tuấn':'Tuấn clone','thoa':'Thoa clone','ú':'Bà Ú clone'}.get(ten_nv.strip().lower().split()[-1])
                pool, (cao, toc) = _pool_cua(ten_nv, desc)
                da = {v[0] for v in _giong_da.values()}
                thu_tu = ([ten_g] if ten_g else []) + [x for x in pool if x != ten_g]
                giong = next((x for x in thu_tu if x not in da), thu_tu[0])
                _giong_da[ten_nv] = (giong, cao, toc)
            cur['loi'].append({'ten': ten_nv, 'loi': m.group(2).strip(), 'giong': giong, 'cao': cao, 'toc': toc})
            continue
        if len(l.split()) >= 4:
            if cur is None:
                cur = {'noi': 'làng quê', 'anh': 'sân nhà quê, bếp lửa ấm', 'loi': []}; canh.append(cur)
            cur['loi'].append({'ten': 'KỂ', 'loi': l, 'giong': 'Ngọc Huyền'})
    canh = [c for c in canh if c['loi']]
    return ten, nhanvat, canh

def srt_time(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h:02d}:{m:02d}:{s:06.3f}'.replace('.', ',')

def lam(jobdir, out):
    job = json.load(open(os.path.join(jobdir, 'job.json'), encoding='utf-8'))
    ten, nhanvat, canh = parse(job['script'])
    if not canh: raise RuntimeError('Kịch bản chưa có cảnh nào đúng dạng CẢNH/ẢNH/thoại.')
    os.makedirs(out, exist_ok=True); tam = os.path.join(out, '_tam'); os.makedirs(tam, exist_ok=True)
    loi = [l for c in canh for l in c['loi'] if l['ten'] != 'TIẾNG']
    giong, kt = D.doc_giong(loi, tam)
    # timeline: moi cau + 0.35s nghi, dau canh +0.4s
    t = 0.0; gi = 0; subs = []; scene_spans = []
    audio = np.zeros(int(D.SR * 8))
    for c in canh:
        t0 = t; t += 0.4
        for l in c['loi']:
            if l['ten'] == 'TIẾNG':
                s = l.get('tieng', '').lower()
                for pat, ma in [(r'nước|dội|tắm|gáo', 'nuoc'), (r'gió|bão', 'vut'), (r'bếp lửa|lửa nổ|tí tách', 'bep_lua'),
                                (r'đồng hồ|tích tắc', 'dong_ho'), (r'gà gáy', 'ga_gay'), (r'gà', 'ga_cuc'), (r'chim', 'chim_hot'),
                                (r'chó|sủa', 'cho_sua'), (r'mèo', 'meo_keu'), (r'chuông', 'ting'), (r'cửa', 'dong_cua'), (r'mưa', 'mua_roi')]:
                    if re.search(pat, s):
                        fx = D.tieng(ma) * .8; need = int((t + len(fx) / D.SR + 1) * D.SR)
                        if need > len(audio): audio = np.concatenate([audio, np.zeros(need - len(audio) + D.SR * 8)])
                        i = int(t * D.SR); audio[i:i + len(fx)] += fx[:max(0, len(audio) - i)]; t += .35
                t += .55; continue
            x = giong[gi]; gi += 1; d = len(x) / D.SR
            need = int((t + d + 1) * D.SR)
            if need > len(audio): audio = np.concatenate([audio, np.zeros(need - len(audio) + D.SR * 8)])
            i = int(t * D.SR); audio[i:i + len(x)] += x
            subs.append((t, t + d, l['loi'])); t += d + 0.35
        scene_spans.append((t0, t))
    T = t + 0.8
    audio = audio[:int(T * D.SR)]
    # nhac nen
    nhac = job.get('nhac') or 'tram_lang'
    f = next((os.path.join(GOC, 'engine', 'assets', 'nhac', nhac + e) for e in ('.m4a', '.mp3', '.wav')
              if os.path.exists(os.path.join(GOC, 'engine', 'assets', 'nhac', nhac + e))), None)
    if f:
        raw = subprocess.run([FF, '-v', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', str(D.SR), '-'],
                             capture_output=True).stdout
        m = np.frombuffer(raw, np.int16).astype(np.float64) / 32768
        if len(m):
            m = np.tile(m, len(audio) // len(m) + 1)[:len(audio)]
            audio = audio * 1.4 + m * 0.10
    audio = np.tanh(audio)
    wav = os.path.join(tam, 'tieng.wav')
    wavfile.write(wav, D.SR, (audio / (np.abs(audio).max() + 1e-9) * .9 * 32767).astype(np.int16))
    srt = os.path.join(tam, 'phu_de.srt')
    with open(srt, 'w', encoding='utf-8') as fh:
        for i, (a, b, txt) in enumerate(subs, 1):
            fh.write(f'{i}\n{srt_time(a)} --> {srt_time(b)}\n{txt}\n\n')
    # anh tung canh, thieu thi nen ve san lang que/pho co
    fallbacks = [os.path.join(GOC, 'ke_chuyen', 'nen', x) for x in
                 ('lang_que.jpg', 'san_nha_o_que.jpg', 'ruong_lua.jpg', 'cho_que.jpg')]
    fallbacks += [os.path.join(GOC, 'tong_tai', 'nen', 'pho_co.jpg')]
    fallbacks = [x for x in fallbacks if os.path.exists(x)]
    slug = re.sub(r'[^a-z0-9]+', '_', unicodedata.normalize('NFD', ten.lower().replace('đ', 'd'))
                  .encode('ascii', 'ignore').decode()).strip('_')[:50] or 'truyen_lang_que'
    tep = {}
    for khung, (W, H) in {'doc': (1080, 1920), 'ngang': (1920, 1080)}.items():
        if job.get('khung') not in (None, 'ca', khung): continue
        parts = []
        for i, (a, b) in enumerate(scene_spans):
            img = os.path.join(jobdir, f'anh{i}.jpg')
            if not os.path.exists(img):
                img = fallbacks[i % len(fallbacks)] if fallbacks else img
            d = max(1.0, b - a); frames = int(d * 30)
            zoom = 'zoom+0.0009' if i % 2 == 0 else 'if(eq(on,1),1.12,zoom-0.0009)'
            vf = (f'scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},'
                  f"zoompan=z='{zoom}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps=30,"
                  f'fade=t=in:st=0:d=0.4,fade=t=out:st={max(0, d - 0.4):.2f}:d=0.4')
            part = os.path.join(tam, f'{khung}_{i}.mp4')
            subprocess.run([FF, '-v', 'error', '-y', '-loop', '1', '-i', img, '-vf', vf,
                            '-t', f'{d:.2f}', '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast',
                            '-pix_fmt', 'yuv420p', part], check=True)
            parts.append(part)
        lst = os.path.join(tam, f'{khung}.txt')
        open(lst, 'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
        name = slug + ('_ngang_16x9' if khung == 'ngang' else '') + '.mp4'
        style = 'FontName=DejaVu Sans,FontSize=17,Bold=1,PrimaryColour=&HFFFFFF,OutlineColour=&H80000000,BorderStyle=1,Outline=2,MarginV=52,Alignment=2'
        subprocess.run([FF, '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-i', wav,
                        '-vf', f"subtitles={srt}:force_style='{style}'",
                        '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast',
                        '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart',
                        os.path.join(out, name)], check=True)
        tep[khung] = name
        # bia tu anh dau
        img0 = os.path.join(jobdir, 'anh0.jpg')
        if not os.path.exists(img0) and fallbacks: img0 = fallbacks[0]
        subprocess.run([FF, '-v', 'error', '-y', '-i', img0, '-vf',
                        f'scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}',
                        '-frames:v', '1', os.path.join(out, f'bia_{khung}.jpg')], check=True)
    return {'ok': True, 'loai': 'lang_que', 'title': ten, 'seconds': round(T, 1),
            'file': tep.get('doc') or tep.get('ngang'), 'file_ngang': tep.get('ngang', ''),
            'co_doc': 'doc' in tep, 'bai': '', 'script': job['script']}

if __name__ == '__main__':
    jobdir, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True)
    try: info = lam(jobdir, out)
    except Exception as e:
        import traceback; traceback.print_exc()
        info = {'ok': False, 'loai': 'lang_que', 'error': str(e)[:400]}
    json.dump(info, open(os.path.join(out, 'info.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print({k: v for k, v in info.items() if k != 'script'})
    sys.exit(0 if info['ok'] else 1)

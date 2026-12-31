# -*- coding: utf-8 -*-
"""107 giọng VieNeu đọc LOCAL bằng gói vieneu sẵn trong máy dựng.

Giọng chọn trong app lưu dạng ``vieneu:<id>``. Mẫu chính thức từng giọng
nằm sẵn trong ``engine/assets/giong_vieneu107/<id>.mp3``; máy dựng nạp mẫu
bằng ``tts.add_voice`` rồi đọc bằng gói VieNeu local — không gọi API,
không cần khoá. Lỗi nạp/đọc -> trả False để máy dựng rơi về giọng
preset/clone cũ đúng giới, phim không hỏng.
"""
import json
import os

_GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_TEP = os.path.join(_GOC, 'engine', 'assets', 'giong_vieneu107.json')
_THU_MUC_MAU = os.path.join(_GOC, 'engine', 'assets', 'giong_vieneu107')
_cache = None
_da_nap = set()


def danh_sach():
    global _cache
    if _cache is None:
        try:
            with open(_TEP, encoding='utf-8') as fh:
                _cache = json.load(fh)
        except Exception:
            _cache = []
    return _cache


def tim(giong):
    g = (giong or '').strip()
    if g.startswith('vieneu:'):
        g = g[7:]
    for x in danh_sach():
        if x['id'] == g or x['ten'] == g:
            return x
    return None


def la_giong_vieneu(giong):
    return bool(giong) and str(giong).strip().startswith('vieneu:')


def ten_local(rec):
    return 'vn107-' + rec['id']


def nap(tts, rec):
    """Nạp mẫu giọng vào gói VieNeu local (một lần mỗi giọng)."""
    ten = ten_local(rec)
    if ten in _da_nap:
        return ten
    mau = os.path.join(_THU_MUC_MAU, rec['id'] + '.mp3')
    if not os.path.exists(mau):
        return None
    tts.add_voice(ten, mau, denoise=True,
                  gender='female' if rec.get('gioi') == 'nữ' else 'male',
                  description='Giong VieNeu thu vien 107, doc local bang goi vieneu')
    _da_nap.add(ten)
    return ten


def doc_local(tts, text, rec, out_wav):
    """Đọc 1 câu bằng giọng VieNeu local, ghi wav. True nếu có tiếng."""
    try:
        ten = nap(tts, rec)
        if not ten:
            return False
        tts.save(tts.infer(text, voice=ten), out_wav)
    except Exception:
        return False
    return os.path.exists(out_wav) and os.path.getsize(out_wav) > 4000

# -*- coding: utf-8 -*-
"""107 giọng VieNeu (thư viện chính thức vieneu.io) cho mọi tab.

Giọng chọn trong app lưu dạng ``vieneu:<id>``. Khi dựng, đọc qua VieNeu
Cloud API chính thức (api.vieneu.io): có khoá VIENEU_API_KEY thì dùng
/v1/audio/speech, chưa có khoá thì dùng hạn mức miễn phí
/v1/free/audio/speech. Lỗi/hết hạn mức -> trả False để máy dựng rơi về
giọng preset/clone cũ đúng giới, phim không hỏng.
Mẫu nghe thử là file mẫu chính thức của từng giọng (trường ``mau``).
"""
import json
import os
import urllib.request

_GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_TEP = os.path.join(_GOC, 'engine', 'assets', 'giong_vieneu107.json')
_cache = None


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


def doc_cloud(text, voice_id, out_wav):
    """Đọc 1 câu bằng giọng VieNeu cloud, ghi wav. True nếu có tiếng."""
    key = os.environ.get('VIENEU_API_KEY', '').strip()
    url = ('https://api.vieneu.io/api/v1/audio/speech' if key
           else 'https://api.vieneu.io/api/v1/free/audio/speech')
    body = json.dumps({'model': 'vieneu-v4', 'voice': voice_id,
                       'input': text, 'response_format': 'wav'}).encode('utf-8')
    req = urllib.request.Request(url, data=body, headers={
        'Content-Type': 'application/json',
        **({'Authorization': 'Bearer ' + key} if key else {})})
    try:
        with urllib.request.urlopen(req, timeout=90) as r:
            data = r.read()
    except Exception:
        return False
    if len(data) < 4000:
        return False
    with open(out_wav, 'wb') as fh:
        fh.write(data)
    return True

#!/usr/bin/env python3
"""thb Cat Phim: dung video FFmpeg tren GitHub Actions.
Nhan job tu thb (meta + media), dung MP4, gui ket qua ve thb."""
import base64, json, os, subprocess, sys, urllib.request, pathlib

BASE = "https://thb.id.vn/cat-phim/api/export-worker"
JOB = os.environ["JOB_ID"]
KEY = os.environ["CATPHIM_RENDER_KEY"]
WORK = pathlib.Path("catphim-work")
WORK.mkdir(exist_ok=True)


def call(path, data=None, ctype="application/json", method=None):
    req = urllib.request.Request(BASE + path, data=data, method=method or ("POST" if data else "GET"))
    req.add_header("x-render-key", KEY)
    req.add_header("Content-Type", ctype)
    req.add_header("User-Agent", "thb-catphim-render")
    with urllib.request.urlopen(req, timeout=300) as r:
        return r.read()


def probe_has_audio(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries",
         "stream=codec_type", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True)
    return "audio" in out.stdout


def main():
    meta = json.loads(call(f"/job/{JOB}"))
    media_blob = call(f"/media/{JOB}")
    files = {}
    for mf in meta.get("mediaFiles", []):
        p = WORK / f"media{mf['index']}.{mf.get('ext') or 'mp4'}"
        p.write_bytes(media_blob[mf["byteOffset"]:mf["byteOffset"] + mf["byteLength"]])
        files[mf["index"]] = p
    W, H = int(meta.get("width") or 1920), int(meta.get("height") or 1080)
    fps = int(meta.get("fps") or 30)
    segs = meta.get("videoSegments", [])
    if not segs:
        raise RuntimeError("Timeline khong co clip video nao de xuat")
    inputs, filters = [], []
    # Moi doan video: cat nguon, toc do, lat, mau, scale/pad ve khung xuat
    for i, s in enumerate(segs):
        inputs += ["-i", str(files[s["mediaIndex"]])]
    audio_inputs = []
    for j, s in enumerate(meta.get("audioSegments", [])):
        audio_inputs.append(len(segs) + j)
        inputs += ["-i", str(files[s["mediaIndex"]])]
    overlay_inputs = []
    for k, ov in enumerate(meta.get("overlays", [])):
        p = WORK / f"overlay{k}.png"
        b64 = ov["pngBase64"].split(",", 1)[-1]
        p.write_bytes(base64.b64decode(b64))
        # Sprite strip: lay khung dau (chu/phu de tinh), crop ve 1 khung
        fw, fh = int(ov.get("frameWidth") or 0), int(ov.get("frameHeight") or 0)
        if fw and fh:
            cropped = WORK / f"overlay{k}_f0.png"
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(p),
                            "-vf", f"crop={fw}:{fh}:0:0", "-frames:v", "1", str(cropped)],
                           check=True)
            p = cropped
        overlay_inputs.append((len(segs) + len(audio_inputs) + k, ov))
        inputs += ["-loop", "1", "-i", str(p)]

    for i, s in enumerate(segs):
        dur, src_in, speed = float(s["duration"]), float(s.get("sourceIn") or 0), float(s.get("speed") or 1)
        vf = [f"trim=start={src_in}:duration={dur * speed}", "setpts=(PTS-STARTPTS)/" + str(speed)]
        if s.get("flipH"):
            vf.append("hflip")
        if s.get("flipV"):
            vf.append("vflip")
        b = max(-1, min(1, float(s.get("brightness") or 0) / 100))
        c = max(0, min(3, 1 + float(s.get("contrast") or 0) / 100))
        sat = max(0, min(3, 1 + float(s.get("saturation") or 0) / 100))
        if b or c != 1 or sat != 1:
            vf.append(f"eq=brightness={b}:contrast={c}:saturation={sat}")
        vf += [f"scale={W}:{H}:force_original_aspect_ratio=increase",
               f"crop={W}:{H}", f"fps={fps}", "setsar=1", "format=yuv420p"]
        filters.append(f"[{i}:v]" + ",".join(vf) + f"[v{i}]")
        vol = 0 if s.get("muted") else float(s.get("volume", 100)) / 100
        if probe_has_audio(files[s["mediaIndex"]]):
            af = [f"atrim=start={src_in}:duration={dur * speed}", "asetpts=PTS-STARTPTS"]
            if speed != 1:
                af.append(f"atempo={max(0.5, min(2.0, speed))}")
            af += [f"volume={vol}", "aresample=48000", "aformat=channel_layouts=stereo"]
            filters.append(f"[{i}:a]" + ",".join(af) + f"[a{i}]")
        else:
            filters.append(f"anullsrc=r=48000:cl=stereo,atrim=duration={dur}[a{i}]")
    n = len(segs)
    concat_in = "".join(f"[v{i}][a{i}]" for i in range(n))
    filters.append(f"{concat_in}concat=n={n}:v=1:a=1[vcat][acat]")
    vlabel, alabel = "vcat", "acat"
    for k, (idx, ov) in enumerate(overlay_inputs):
        out = f"vov{k}"
        filters.append(
            f"[{vlabel}][{idx}:v]overlay=x={int(ov.get('x') or 0)}:y={int(ov.get('y') or 0)}"
            f":enable='between(t,{float(ov.get('startTime') or 0)},{float(ov.get('endTime') or 0)})'[{out}]")
        vlabel = out
    for j, s in enumerate(meta.get("audioSegments", [])):
        idx = audio_inputs[j]
        vol = 0 if s.get("muted") else float(s.get("volume", 100)) / 100
        delay = int(float(s.get("startTime") or 0) * 1000)
        filters.append(
            f"[{idx}:a]atrim=start={float(s.get('sourceIn') or 0)}:duration={float(s['duration'])},"
            f"asetpts=PTS-STARTPTS,volume={vol},aresample=48000,"
            f"aformat=channel_layouts=stereo,adelay={delay}|{delay}[amix{j}]")
        out = f"amixed{j}"
        filters.append(f"[{alabel}][amix{j}]amix=inputs=2:duration=first:dropout_transition=0[{out}]")
        alabel = out

    fmt = meta.get("format") or "mp4"
    out_path = WORK / f"out.{'webm' if fmt == 'webm' else 'mp4'}"
    total = float(meta.get("totalDurationSec") or sum(float(s["duration"]) for s in segs))
    cmd = ["ffmpeg", "-y", "-v", "error", "-progress", "pipe:1", *inputs,
           "-filter_complex", ";".join(filters),
           "-map", f"[{vlabel}]", "-map", f"[{alabel}]",
           "-t", str(total), "-r", str(fps)]
    if fmt == "webm":
        cmd += ["-c:v", "libvpx-vp9", "-b:v", "0", "-crf", str(meta.get("crf") or 32),
                "-c:a", "libopus", "-b:a", "160k"]
    else:
        cmd += ["-c:v", "libx264", "-preset", "medium",
                "-crf", str(meta.get("crf") or 18), "-profile:v", "high",
                "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                "-movflags", "+faststart"]
    cmd.append(str(out_path))
    print("ffmpeg:", " ".join(cmd[:12]), "...", flush=True)
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    last_pct = -1
    for line in proc.stdout:
        if line.startswith("out_time_ms=") and total > 0:
            try:
                pct = int(int(line.split("=")[1]) / 1e6 / total * 100)
            except ValueError:
                continue
            if pct >= last_pct + 10 and pct < 100:
                last_pct = pct
                try:
                    call(f"/progress/{JOB}", json.dumps({"progressPct": pct}).encode())
                except Exception:
                    pass
        elif "error" in line.lower():
            print(line, end="")
    proc.wait()
    if proc.returncode != 0 or not out_path.exists() or out_path.stat().st_size < 1000:
        raise RuntimeError(f"FFmpeg loi (ma {proc.returncode})")
    data = out_path.read_bytes()
    print(f"done {len(data)} bytes", flush=True)
    call(f"/result/{JOB}", data, ctype="application/octet-stream")


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print("ERROR", e, flush=True)
        try:
            call(f"/error/{JOB}", json.dumps({"error": str(e)[:500]}).encode())
        except Exception:
            pass
        sys.exit(1)

# Terror Short mix: calm dark pad (~21 dB under the voice), the user's horror SFX + clean tonal effects. No noise beds.
import sys, json, wave, subprocess, re; sys.path.insert(0, "/root/shorts/reels/tools"); from synth import *
sp = {s["id"]: s for s in json.load(open("work/spans.json"))}; WT = json.load(open("work/words.json"))
L = {k: v["s"] for k, v in sp.items()}; E = {k: v["e"] for k, v in sp.items()}; VEND = max(E.values()); DUR = VEND + 2.4
def wt(w, after=0): return next((x["s"] for x in WT if x["s"] >= after - 0.01 and re.sub(r"[^a-zà-ú]", "", x["w"].lower()) == w), after)
def lib(name):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f"/home/user/Cod-Skil-anima/sfx/{name}.wav", "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768
def sweep(f0, f1, d, g=1.0): n = int(d * SR); f = np.linspace(f0, f1, n); return g * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.linspace(0, np.pi, n)) ** 2
def hum(d, f=100): n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)) * 0.15
mus, fx = buf(DUR), buf(DUR)
# slow minor pad (Am – F – Dm – E), music-box notes every 2 bars
prog = [[45, 52, 57, 60], [41, 48, 53, 57], [38, 50, 53, 57], [40, 47, 52, 56]]
t = 0.0; k = 0
while t < DUR:
    ch = prog[k % 4]; place(mus, pad(ch, 4.4, 0.5), t)
    if k % 2 == 0: place(mus, pluck(ch[-1] + 24, 1.2, 0.35), t + 1.0); place(mus, pluck(ch[-2] + 24, 1.2, 0.3), t + 2.2)
    t += 4.0; k += 1
mus[-int(1.2 * SR):] *= np.linspace(1, 0, int(1.2 * SR))
place(fx, lib("suspense_hit"), 0.0, 0.7)
place(fx, hum(L["L2"], 90), 0.0, 0.2)
def slide(t0, d, g=0.3): place(fx, sweep(180, 140, d, g), t0); place(fx, sweep(520, 470, d, g * 0.25), t0)
slide(0.3, 4.3, 0.22)
place(fx, thump(160, 0.1, 0.5), wt("virado", L["L2"]) + 0.3)
slide(wt("andou", L["L4"]), 2.4)
place(fx, thump(150, 0.12, 0.5), wt("sim", L["L4"]) + 0.15)
for i in range(3): place(fx, lib("heartbeat"), wt("tirou", L["L6"]) + 0.4 + i * 0.8, 0.45)
place(fx, lib("dramatic_sting"), wt("continuou", L["L7"]) - 0.1, 0.7); slide(wt("continuou", L["L7"]), 2.3, 0.25)
tL0 = wt("letra", L["L8"]) - 0.1; dL = (wt("atrás", L["L8"]) - 0.15 - tL0) / 5
for i in range(5): place(fx, thump(130, 0.1, 0.55), tL0 + i * dL + dL * 0.6); place(fx, sweep(700 + i * 90, 640 + i * 90, 0.35, 0.18), tL0 + i * dL + dL * 0.6)
place(fx, lib("bass_drop"), wt("atrás", L["L8"]), 0.8)
for i in range(4): place(fx, lib("heartbeat"), L["L9"] + i * 0.75, 0.5)
place(fx, sweep(90, 60, E["L10"] - L["L10"], 0.5), L["L10"])
place(fx, lib("suspense_hit"), E["L10"] + 0.2, 0.6)
def load(p): w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
v = np.zeros(len(mus)); vv = load("work/voice.wav"); v[: min(len(v), len(vv))] = vv[: len(v)]
def grms(x): win = int(0.4 * SR); n = len(x) // win; r = np.sqrt((x[: n * win].reshape(n, win) ** 2).mean(1)); keep = r[r > r.max() * 0.01]; return np.sqrt((keep ** 2).mean())
gv = grms(v); mus *= 10 ** (-21 / 20) * gv / grms(mus)
fx *= 0.8 * np.abs(v).max() / np.abs(fx).max()
mix = v + mus + fx; w = wave.open("work/mix.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
o = subprocess.run(["ffmpeg", "-hide_banner", "-i", "work/mix.wav", "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr; Lu = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", o)[-1])
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "work/mix.wav", "-af", f"volume={-14 - Lu:.2f}dB,alimiter=limit=0.89:level=false", "-ar", "48000", "work/master.wav"], check=True); print(f"mix {Lu:.1f} LUFS → master, {DUR:.2f} s")

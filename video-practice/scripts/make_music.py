"""BGMと効果音を計算で合成する(外部素材なし)。声の間はBGMを下げた版も書き出す。
場面の時間は src/timeline.json から読む。"""
import json, pathlib, wave
import numpy as np
ROOT = pathlib.Path(__file__).parent.parent
TL = json.loads((ROOT / 'src/timeline.json').read_text())
SR, FPS = 48000, TL['fps']
N = SR * TL['total'] // FPS
S = TL['scenes']; P, Q, E, D = S['problem'], S['solution'], S['effect'], S['ending']
rng = np.random.default_rng(1)
bgm, sfx = np.zeros(N), np.zeros(N)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def add(buf, sec, sig, vol):
    i = int(sec * SR); n = min(len(sig), N - i)
    if n > 0: buf[i:i + n] += sig[:n] * vol

def tone(f, dur, decay, harm=(1, .25, .08)):
    t = np.arange(int(SR * dur)) / SR
    s = sum(a * np.sin(2 * np.pi * f * (k + 1) * t) * np.exp(-t * (k + 1) ** .7 / decay) for k, a in enumerate(harm))
    return s * np.minimum(t / .004, 1) * np.minimum((dur - t) / .02, 1)

def sweep(f0, f1, dur, decay):
    t = np.arange(int(SR * dur)) / SR
    return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (t / dur)) / SR) * np.exp(-t / decay) * np.minimum(t / .003, 1)

def noise(dur, center, width=1.):
    n = int(SR * dur); x = np.fft.rfft(rng.standard_normal(n)); fr = np.fft.rfftfreq(n, 1 / SR)
    s = np.fft.irfft(x * np.exp(-((np.log(fr + 1) - np.log(center)) / width) ** 2), n)
    return s / abs(s).max()

def whoosh(dur=.45): return noise(dur, 1200) * np.sin(np.linspace(0, np.pi, int(SR * dur))) ** 2
def tick(): n = noise(.05, 7000, .5); return n * np.exp(-np.arange(len(n)) / SR / .012)

# --- BGM: 120BPM(1拍=15フレーム)、1小節=2秒 ---
BRIGHT = [(60, 64, 67, 71), (57, 60, 64, 67), (65, 69, 72, 76), (55, 59, 62, 65)]
DARK = [(57, 60, 64, 67), (53, 57, 60, 64)]
for bar in range(TL['total'] // 60):
    dark = P <= bar * 60 + 15 < Q - 15
    ch = (DARK if dark else BRIGHT)[bar % (2 if dark else 4)]
    if bar == TL['total'] // 60 - 1: ch = BRIGHT[0]
    t0 = bar * 2.
    for m in ch: add(bgm, t0, tone(hz(m), 2, .9, (1, .1)), .06)
    for b in (0, 2) if dark else (0, 1.5, 2, 3): add(bgm, t0 + b * .5, tone(hz(ch[0] - 24), .5, .25), .30)
    if bar < TL['total'] // 60 - 1:
        for k, j in enumerate((0, 2, 1, 3, 2, 1, 3, 2)):
            if dark and k % 2: continue
            add(bgm, t0 + k * .25, tone(hz(ch[j] + (0 if dark else 12)), .4, .13), .16)
        if not dark:
            for b in (.5, 1.5, 2.5, 3.5): add(bgm, t0 + b * .5, tick(), .10)
            for b in (0, 2): add(bgm, t0 + b * .5, sweep(130, 48, .16, .06), .28)

# --- 効果音(フレーム指定) ---
at = lambda f, sig, v: add(sfx, f / FPS, sig, v)
def pop(f, v=.25, k=1.): at(f, sweep(500 * k, 1100 * k, .12, .045), v)
def chime(f, notes=(84, 88, 91), v=.14):
    for i, m in enumerate(notes): at(f + i * 2, tone(hz(m), .7, .2), v)
for i in range(12): at(3 + i * 2 + (5 if i > 4 else 0), sweep(420 + 45 * i, 520 + 55 * i, .08, .03), .14)
at(56, sweep(220, 700, .28, .12), .28); pop(63); chime(71); at(114, whoosh(), .3)
for i in range(34): at(P + 21 + i * 3.4, noise(.07, 2600, .7) * np.exp(-np.arange(int(SR * .07)) / SR / .02), .09)
pop(P + 13, .2, .7)
at(P + 54, sweep(210, 150, .16, .12), .3); at(P + 60, sweep(180, 125, .25, .15), .3)
pop(P + 120, .2, .6)
for i in range(9): at(P + 122 + i * 7, tick(), .22)
at(Q - 11, whoosh(.7), .38); at(Q + 6, sweep(200, 620, .28, .12), .22); at(Q + 22, whoosh(.4), .2)
for s in (44, 98, 182): pop(Q + s, .22)
at(Q + 72, tick(), .6); at(Q + 74, tick(), .5); at(Q + 90, whoosh(.3), .15)
for i in range(3): at(Q + 120 + i * 18, tone(hz(84 + 2 * i), .4, .1), .16)
at(Q + 226, sweep(900, 500, .06, .03), .35); chime(Q + 238, (79, 84, 88, 91), .15); at(Q + 270, whoosh(.5), .32)
at(E + 6, sweep(200, 500, .4, .3), .12); at(E + 24, sweep(200, 500, .3, .3), .12)
at(E + 46, sweep(900, 180, .4, .25), .2); chime(E + 57, (84, 88, 91, 96))
at(D - 11, whoosh(.7), .38); pop(D + 6); pop(D + 80, .22); at(D + 116, sweep(900, 500, .06, .03), .3); chime(D + 118, (79, 84, 88, 96), .16)

end = int(SR * .5); bgm[-end:] *= np.linspace(1, 0, end); sfx[-end:] *= np.linspace(1, 0, end)

def save(name, x):
    x = np.tanh(x)
    with wave.open(str(ROOT / 'public' / name), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())

save('music.wav', bgm * .9 + sfx)
# 声が鳴っている間だけBGMを下げる
gate = np.zeros(N)
for vid, f in TL['voice'].items():
    with wave.open(str(ROOT / f'public/voice/{vid}.wav')) as w: n = int(w.getnframes() / w.getframerate() * SR)
    i = f * SR // FPS; gate[max(0, i - SR // 8):i + n + SR // 10] = 1
k = SR // 6; c = np.cumsum(np.pad(gate, (k // 2 + 1, k - k // 2 - 1 + 0), mode='edge')); gate = (c[k:] - c[:-k])[:N] / k
gate = np.pad(gate, (0, N - len(gate)))
save('music_ducked.wav', bgm * (.55 - .33 * gate) + sfx * (.7 - .3 * gate))

"""効果音を計算で合成する(外部素材を使わないので権利の心配がない)。"""
import wave, pathlib
import numpy as np
SR = 48000
out = np.zeros(SR * 4)
rng = np.random.default_rng(1)

def add(frame, sig, vol):
    i = int(frame / 30 * SR); n = min(len(sig), len(out) - i); out[i:i+n] += sig[:n] * vol

def sweep(f0, f1, dur, decay):
    t = np.arange(int(SR * dur)) / SR
    f = f0 * (f1 / f0) ** (t / dur)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / decay) * np.minimum(t / .003, 1)

def whoosh(dur):
    n = int(SR * dur); x = np.fft.rfft(rng.standard_normal(n)); fr = np.fft.rfftfreq(n, 1 / SR)
    s = np.fft.irfft(x * np.exp(-((np.log(fr + 1) - np.log(1200)) ** 2)), n)
    return s / abs(s).max() * np.sin(np.linspace(0, np.pi, n)) ** 2

def bell(f):
    return sweep(f, f, .7, .16) + .3 * sweep(f * 2, f * 2, .7, .08)

scale = [523, 587, 659, 784, 880, 1047, 1175]
for i in range(5): add(3 + i * 2, sweep(scale[i] * .8, scale[i], .09, .03), .22)
for i in range(7): add(16 + i * 2, sweep(scale[i] * .8, scale[i], .09, .03), .22)
add(41, whoosh(.3), .22)
add(45, sweep(220, 700, .28, .12), .35)
add(57, sweep(500, 1100, .12, .05), .3)
for k, f in enumerate([784, 988, 1175]): add(65 + k, bell(f), .16)
add(92, whoosh(.5), .4)
for k, f in enumerate([1047, 1319, 1568]): add(105 + k * 2, bell(f), .2)
fade = int(SR * .08); out[-fade:] *= np.linspace(1, 0, fade)
out *= .6 / abs(out).max()
with wave.open(str(pathlib.Path(__file__).parent.parent / 'public/sfx.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())

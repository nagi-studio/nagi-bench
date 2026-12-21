# 音轨体检：峰值、削波、近似响度（K 加权简化为 RMS 门限）、频谱图
import wave, numpy as np
from PIL import Image
w = wave.open('shots/audio.wav'); sr = w.getframerate()
x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, 2) / 32768
print('peak', abs(x).max().round(3), 'clipped', int((abs(x) > 0.98).sum()), 'dc', x.mean(0).round(5))
m = x.mean(1); n = int(.4 * sr); r = np.array([10 * np.log10((m[i:i + n] ** 2).mean() + 1e-10) for i in range(0, len(m) - n, n // 4)])
g = r[r > -60]; g = g[g > g.mean() - 10]; print('gated loudness ~', round(10 * np.log10((10 ** (g / 10)).mean()), 1), 'dBFS')
d = np.abs(np.diff(x, axis=0)).max(1); k = np.argsort(d)[-5:]; print('max sample jump', d.max().round(3), 'at', (k / sr).round(2))
N = 2048; H = 1024; W = np.hanning(N)
S = np.array([np.abs(np.fft.rfft(m[i:i + N] * W)) for i in range(0, len(m) - N, H)]).T
f = np.geomspace(40, 9000, 420); idx = np.clip((f / sr * N).astype(int), 1, N // 2)
img = 20 * np.log10(S[idx] + 1e-4); img = np.clip((img + 30) / 70, 0, 1)[::-1]
Image.fromarray((img * 255).astype(np.uint8)).resize((1400, 420)).save('shots/spec.png')

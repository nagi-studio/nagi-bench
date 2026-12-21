# 拼联系表：python3 tools/tile.py <名字> <列数>
import sys, glob
from PIL import Image
name, cols = sys.argv[1], int(sys.argv[2])
fs = sorted(glob.glob(f'shots/{name}/*.png')); ims = [Image.open(f).convert('RGB') for f in fs]
w, h = ims[0].size; rows = -(-len(ims) // cols)
S = Image.new('RGB', (cols * (w + 4), rows * (h + 4)))
for i, m in enumerate(ims): S.paste(m, ((i % cols) * (w + 4), (i // cols) * (h + 4)))
S.save(f'shots/{name}.png'); print(S.size, [f.split('/')[-1] for f in fs])

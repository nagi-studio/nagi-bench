# 拼联系表：python3 tools/sheet.py 输出.png 列数 图1 图2 ...
import sys
from PIL import Image
out, cols, files = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
ims = [Image.open(f).convert('RGB') for f in files]
w, h = ims[0].size
rows = -(-len(ims) // cols)
s = Image.new('RGB', (cols * w, rows * h))
for i, m in enumerate(ims):
    s.paste(m, (i % cols * w, i // cols * h))
s.save(out)

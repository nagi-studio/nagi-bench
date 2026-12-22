"""Dev-time helper: bakes Chinese lettering to plain bitmaps so the film never
depends on the viewer's fonts for in-world pixel text."""
import json
import sys

sys.path.insert(0, "/opt/agentbench/tools/python")
from PIL import Image, ImageDraw, ImageFont

Z = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
B = "/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc"
ITEMS = [
    ("title", "陨石雨", B, 30, 105),
    ("credit", "改编自刘慈欣《三体Ⅱ·黑暗森林》", Z, 16, 110),
    ("station", "黄河空间站", Z, 16, 110),
    ("name", "章北海", Z, 16, 110),
    ("aboard", "在舱", Z, 16, 110),
    ("base", "一号基地", Z, 12, 110),
    ("locate", "定位单元", Z, 12, 110),
    ("news", "五位航天前辈遇难", Z, 16, 110),
    ("news2", "黄河站遭遇罕见陨石雨", Z, 12, 110),
    ("iron", "铁陨石", Z, 12, 110),
]
out = {}
for key, text, path, size, th in ITEMS:
    font = ImageFont.truetype(path, size, index=2 if path == B else 0)
    im = Image.new("L", (int(font.getlength(text)) + 2, size * 2), 0)
    ImageDraw.Draw(im).text((0, size // 3), text, fill=255, font=font)
    im = im.crop(im.point(lambda v: 255 if v > th else 0).getbbox())
    rows = []
    for y in range(im.height):
        rows.append("".join("#" if im.getpixel((x, y)) > th else "." for x in range(im.width)))
    out[key] = rows
    if key in ("title", "aboard"):
        print("\n".join(rows))

body = json.dumps(out, ensure_ascii=False, indent=1)
with open("src/glyphs.ts", "w") as f:
    f.write("// Baked by tools/bake_glyphs.py\nexport const GLYPHS: Record<string, string[]> = " + body + ";\n")

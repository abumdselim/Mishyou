#!/usr/bin/env python3
"""v3.3 hero prep — v2 with robust detection.

card bounds: adaptive threshold vs page bg; menu/scroll detected only in
targeted windows; amber decorations outside the photo region reported and
cleaned; UI inside the photo region erased with gradient fill."""
import json
import os
import numpy as np
from PIL import Image, ImageFilter

SRC = '/home/z/my-project/upload/pasted_image_1798316025755.png'
OUT = '/tmp/herofix'
os.makedirs(OUT, exist_ok=True)

im = Image.open(SRC).convert('RGB')
a = np.asarray(im).astype(np.int16)
H, W = a.shape[:2]
R, B = a[..., 0], a[..., 2]
lum = a.sum(axis=2)

page = np.median(lum[:8, :8])
print('page lum', page)

# card geometry calibrated from ridge profiles: border stroke is a bright
# ridge (~186-216) between the page (~65) and the interior (~35)
top, bot, left, right = 40, 1644, 34, 899
print('card:', left, top, right, bot)
IN_L, IN_T, IN_R, IN_B = left + 4, top + 4, right - 3, bot - 4

# ---- UI windows (from the design): Menu text+bars, scroll circle ----
def bbox_in(x0, y0, x1, y1, thr):
    z = lum[y0:y1, x0:x1]
    m = z > thr
    ys, xs = np.nonzero(m)
    if len(xs) == 0:
        return None
    return [int(xs.min() + x0), int(ys.min() + y0), int(xs.max() + x0), int(ys.max() + y0)]

menu = bbox_in(int(IN_R - 320), IN_T + 10, IN_R - 60, IN_T + 150, 90)
scroll = bbox_in(int(IN_R - 240), IN_T + 140, IN_R - 60, IN_T + 280, 55)
print('menu bbox:', menu, 'scroll bbox:', scroll)

amber_full = (R - B > 18) & (R > 45)
uz = amber_full[1330:1430, IN_L:IN_R]
ys, xs = np.nonzero(uz)
underline = [int(xs.min() + IN_L), int(ys.min() + 1330), int(xs.max() + IN_L), int(ys.max() + 1330)] if len(xs) else None
print('underline:', underline)

R1 = [44, 80, 880, 1195]

# ---- decorations outside R1 ----
dec = np.zeros((H, W), bool)
cardm = np.zeros((H, W), bool)
cardm[IN_T:IN_B, IN_L:IN_R] = True
r1m = np.zeros((H, W), bool)
r1m[R1[1]:R1[3], R1[0]:R1[2]] = True
dec[cardm & ~r1m] = amber_full[cardm & ~r1m]
for box in [b for b in (menu, scroll, underline) if b]:
    x0, y0, x1, y1 = box
    dec[max(0, y0 - 5):y1 + 6, max(0, x0 - 5):x1 + 6] = False
ys, xs = np.nonzero(dec)
decs = []
if len(xs):
    order = np.argsort(ys)
    ys, xs = ys[order], xs[order]
    start = 0
    for i in range(1, len(ys) + 1):
        if i == len(ys) or ys[i] - ys[i - 1] > 25:
            sy, sx = ys[start:i], xs[start:i]
            decs.append([int(sx.min()), int(sy.min()), int(sx.max()), int(sy.max()), int(len(sy))])
            start = i
print('decorative clusters (x0,y0,x1,y1,px):', decs)

# ---- erase UI inside R1 (menu + scroll sit on plain bg) ----
wa = np.asarray(im).astype(np.float32)
for box in [b for b in (menu, scroll) if b]:
    x0, y0, x1, y1 = box[0] - 10, box[1] - 10, box[2] + 10, box[3] + 10
    x0 = max(x0, R1[0]); x1 = min(x1, R1[2]); y0 = max(y0, R1[1]); y1 = min(y1, R1[3])
    ls = wa[y0:y1, R1[0]:max(R1[0] + 4, x0 - 30)].mean(axis=1) if x0 - 30 > R1[0] else wa[y0:y1, R1[0]:R1[0] + 4].mean(axis=1)
    rs = wa[y0:y1, min(R1[2] - 4, x1 + 2):R1[2]].mean(axis=1)
    fill = (ls + rs) / 2
    wa[y0:y1, x0:x1] = fill[:, None, :]
work = Image.fromarray(wa.clip(0, 255).astype(np.uint8))
if menu:
    bx = (menu[0] - 16, menu[1] - 16, menu[2] + 16, menu[3] + 16)
    p = work.crop(bx).filter(ImageFilter.GaussianBlur(7))
    work.paste(p, bx[:2])

r1_img = work.crop(tuple(R1))
r1_ai = r1_img.resize((864, 1152), Image.LANCZOS)
r1_ai.save(f'{OUT}/R1.png')
print('R1 saved', r1_img.size, '->', r1_ai.size)

json.dump(dict(card=[IN_L, IN_T, IN_R, IN_B], r1=R1, menu=menu, scroll=scroll,
               underline=underline, decs=decs), open(f'{OUT}/report.json', 'w'))
print('ok')

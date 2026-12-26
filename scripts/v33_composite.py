#!/usr/bin/env python3
"""v3.3 hero composite — paste the AI-edited photo region back into the
mockup with feathered seams, restore the Menu/scroll UI pixels exactly,
clean the decorative amber slivers outside the photo region, and export
the final design + the site's portrait/OG assets."""
import json
import numpy as np
from PIL import Image, ImageFilter

OUT = '/tmp/herofix'
rep = json.load(open(f'{OUT}/report.json'))
R1 = rep['r1']  # [44, 80, 880, 1195]
menu, scroll = rep['menu'], rep['scroll']

src = Image.open('/home/z/my-project/upload/pasted_image_1798316025755.png').convert('RGB')
edit = Image.open(f'{OUT}/R1_edit.png').convert('RGB').resize((R1[2] - R1[0], R1[3] - R1[1]), Image.LANCZOS)

# ---- feathered paste mask for the photo region ----
w, h = edit.size
F = 26
m = np.ones((h, w), np.float32)
ramp = np.linspace(0, 1, F)
m[:F, :] *= ramp[:, None]
m[-F:, :] *= ramp[::-1][:, None]
m[:, :F] *= ramp[None, :]
m[:, -F:] *= ramp[::-1][None, :]
mask_r1 = Image.fromarray((m * 255).astype(np.uint8))

comp = src.copy()
comp.paste(edit, (R1[0], R1[1]), mask_r1)

# ---- restore Menu + scroll UI pixels exactly (strokes only, no bg box) ----
def restore(box):
    pad = 16
    x0, y0, x1, y1 = box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad
    patch = np.asarray(src.crop((x0, y0, x1, y1))).astype(np.float32)
    # UI strokes are much brighter than the dark bg (bg lum ~35, UI > 100)
    stroke = patch.sum(axis=2) > 100
    sm = stroke.astype(np.float32)
    # dilate 3px then feather
    from scipy import ndimage as ndi
    sm = ndi.binary_dilation(stroke, iterations=3).astype(np.float32)
    pm = Image.fromarray((sm * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))
    comp.paste(Image.fromarray(patch.clip(0, 255).astype(np.uint8)), (x0, y0), pm)

restore(menu)
restore(scroll)

# ---- clean amber decoration slivers outside R1 ----
ca = np.asarray(comp).astype(np.float32)
for x0, y0, x1, y1, n in rep['decs']:
    x0 -= 8; x1 += 8; y0 -= 8; y1 += 8
    x0 = max(x0, rep['card'][0] + 3); x1 = min(x1, rep['card'][2] - 4)
    ls = ca[y0:y1, x0 - 26:x0 - 2].mean(axis=1) if x0 - 26 >= rep['card'][0] else ca[y0:y1, x1 + 2:x1 + 26].mean(axis=1)
    ca[y0:y1, x0:x1] = ls[:, None, :]
comp = Image.fromarray(ca.clip(0, 255).astype(np.uint8))
# soften the cleaned patches
for x0, y0, x1, y1, n in rep['decs']:
    x0 -= 8; x1 += 8; y0 -= 8; y1 += 8
    p = comp.crop((x0, y0, x1, y1)).filter(ImageFilter.GaussianBlur(5))
    comp.paste(p, (x0, y0))

comp.save(f'{OUT}/hero_final.png')
print('composite saved', comp.size)

# ---- site assets ----
# hero portrait (640x640): square on the subject, framing close to current
portrait = comp.crop((44, 316, 880, 1152)).resize((640, 640), Image.LANCZOS)
portrait.save(f'{OUT}/portrait-about-new.png')
print('portrait 640x640 saved')

# OG image (864x1152): portrait crop of the final design
og = comp.crop((0, 120, 925, 1353)).resize((864, 1152), Image.LANCZOS)
og.save(f'{OUT}/og-new.png')
print('og 864x1152 saved')

# ---- verification sheet: original | final, plus detail crops ----
th_w = 300
o = src.resize((th_w, int(src.height * th_w / src.width)))
f = comp.resize((th_w, int(comp.height * th_w / comp.width)))
face = comp.crop((250, 330, 700, 780)).resize((330, 330))
seam = comp.crop((40, 1080, 890, 1260)).resize((470, 99))
top = comp.crop((560, 60, 900, 300)).resize((280, 198))
sheet = Image.new('RGB', (2 * th_w + 700 + 60, 660), (38, 38, 38))
sheet.paste(o, (8, 8)); sheet.paste(f, (th_w + 20, 8))
sheet.paste(face, (2 * th_w + 40, 8)); sheet.paste(top, (2 * th_w + 390, 8))
sheet.paste(seam, (2 * th_w + 40, 356))
sheet.save(f'{OUT}/verify_sheet.jpg', quality=82)
print('sheet saved')

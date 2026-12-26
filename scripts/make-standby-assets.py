#!/usr/bin/env python3
"""make-standby-assets.py — prepare Standby.im visuals for the portfolio.

All imagery is REAL, nothing is fabricated:
- cover: live standby.im landing (hero + measured-stats band), 4:3 like the
  other project covers
- device shot: the real /demo/ page with the widget open and a real sent
  message (double-tick delivery), cropped 4:3 around the panel
- diagrams: the engineering diagrams shipped in the owner's own blueprint
  package (sby-main/assets), resized for web
- lockup: the white horizontal brand lockup for the dark logo section
"""
from PIL import Image

SRC = '/home/z/my-project/workspace/standby-src/sby-main/assets'
LIVE = '/tmp/shots-v29'
OUT = '/home/z/my-project/workspace/Mishyou/public/images'


def save_webp(im, path, q=82):
    im.save(path, 'WEBP', quality=q, method=6)
    print(path, im.size)


# 1. cover — landing hero + stats band, 4:3
full = Image.open(f'{LIVE}/sby-landing-full.png').convert('RGB')
w, h = full.size  # 1440 x ~10800
cover_src = full.crop((0, 0, 1440, min(1080, h)))
cover = cover_src.resize((1100, 825), Image.LANCZOS)
save_webp(cover, f'{OUT}/project-standby.webp')

# 2. device shot — demo page with open widget, real sent message
sent = Image.open(f'{LIVE}/sby-widget-sent-full.png').convert('RGB')
sw, sh = sent.size  # 1440 x 900
dev_src = sent.crop((sw - 1200, 0, sw, sh))  # right 4:3 region holds the panel
dev = dev_src.resize((1100, 825), Image.LANCZOS)
save_webp(dev, f'{OUT}/project-standby-widget.webp')

# 3. engineering diagrams (owner's own blueprint assets)
flow = Image.open(f'{SRC}/standby_message_flow_en.png').convert('RGB')
flow = flow.resize((1600, round(flow.height * 1600 / flow.width)), Image.LANCZOS)
save_webp(flow, f'{OUT}/standby-flow.webp')

arch = Image.open(f'{SRC}/standby_architecture_en.png').convert('RGB')
arch = arch.resize((1600, round(arch.height * 1600 / arch.width)), Image.LANCZOS)
save_webp(arch, f'{OUT}/standby-architecture.webp')

# 4. white lockup for the dark logo section (keep alpha)
lock = Image.open(f'{SRC}/brand/lockup_horizontal_white.png')
lock = lock.resize((1600, round(lock.height * 1600 / lock.width)), Image.LANCZOS)
save_webp(lock, f'{OUT}/standby-lockup.webp', q=90)

# bonus: the idle launcher state on the demo (blue bubble) for the work tile? no — cover only.
print('done')

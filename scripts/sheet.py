#!/usr/bin/env python3
"""sheet.py — stitch QA screenshots into contact sheets for review."""
from PIL import Image
import sys

def sheet(files, out, cols=2, w=700):
    ims = []
    for f in files:
        im = Image.open(f)
        r = w / im.width
        ims.append(im.resize((w, int(im.height * r))))
    rows = (len(ims) + cols - 1) // cols
    rh = max(i.height for i in ims)
    canvas = Image.new('RGB', (cols * w + (cols + 1) * 8, rows * rh + (rows + 1) * 8), (200, 200, 200))
    for k, im in enumerate(ims):
        x = 8 + (k % cols) * (w + 8)
        y = 8 + (k // cols) * (rh + 8)
        canvas.paste(im, (x, y))
    canvas.save(out, quality=82)
    print(out, canvas.size)

B = '/tmp/shots-v28/'
sheet([B + '1440-capabilities-design-development-SECTION.png', B + '1440-capabilities-automation-ai-SECTION.png',
       B + '1440-capabilities-consultancy-SECTION.png', B + '1440-about-SECTION.png',
       B + '1440-contact-SECTION.png', B + '1440-services-HOVER.png'],
      '/tmp/shots-v28/sheet-sections.jpg')
sheet([B + '1440-home.png', B + '1440-capabilities.png',
       B + '1440-work.png', B + '1440-writing.png',
       B + '1440-work-ongko.png', B + '1440-no-such-page.png'],
      '/tmp/shots-v28/sheet-tops.jpg')
sheet([B + '375-capabilities.png', B + '375-capabilities-design-development.png',
       B + '375-about.png', B + '375-contact.png',
       B + '375-work-intactic.png', B + '375-no-such-page.png'],
      '/tmp/shots-v28/sheet-mobile.jpg')

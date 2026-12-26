#!/bin/bash
# v3.2 inline article illustrations (post body images) — dark editorial set
set -e
mkdir -p /tmp/ai-covers
cd /tmp/ai-covers
z-ai image -p "Dark editorial photograph, a small stack of elegantly designed blank case study booklets and loose printed sheets with abstract layout blocks on a charcoal slate desk, one warm amber desk lamp raking light across the paper, shallow depth of field, cinematic, minimal, high quality, no readable text, no letters, no words" -o inline-portfolio.png -s 1344x768 2>&1 | tail -1
z-ai image -p "Dark editorial macro photograph, glowing amber light trails converging like fine circuit paths onto a dark matte sphere, thin luminous lines on a black background, volumetric glow, shallow depth of field, cinematic, minimal, high quality, no text, no letters, no words" -o inline-cloudflare.png -s 1344x768 2>&1 | tail -1
z-ai image -p "Dark editorial photograph, close-up of fine brass clockwork gears with a single amber filament of light threading through them onto dark paper, warm rim light, shallow depth of field, cinematic, minimal, high quality, no text, no letters, no words" -o inline-customai.png -s 1344x768 2>&1 | tail -1
ls -la inline-*.png

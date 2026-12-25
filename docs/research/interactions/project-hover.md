# Interactions — Project Hover (work list floating preview)

The most-imitated detail of the site: hovering a work row swaps a floating image that trails the cursor.

## 1. Structure

```
.mouse-pos-list-image            ← fixed layer, lerped ÷12 (see custom-cursor.md)
  .mouse-pos-list-image-bounce   ← one-time bounce wrapper
    .float-image-wrap            ← vertical slider strip
      .mouse-pos-list-image-inner ×N   ← one tile image per project
        img.tile-image (lazy)
```
Each work list `<li>` row has a sibling image tile in the strip (`.mouse-pos-list-image-wrap li.visible` mirrors the visible rows, `.design`/`.development` classes track filters).

## 2. Behaviour (measured + source)

| Event | What happens | Timing |
|---|---|---|
| row mouseenter | all three cursor layers get `.active` (image appears, blue disc + "View" inflate `.4s`); **bounce** class on image wrapper plays once | `.mouse-pos-list-image-bounce.active` bounce ~400ms (jQuery `.delay(400).queue` removal) |
| hover across rows (index change) | `.float-image-wrap` tweens `y: (index×100)/(count×−1)%` — the strip slides so the hovered project's tile shows | **.6s Power2.easeInOut** |
| row mouseleave | layers lose `.active` (collapse to 0) | .4s |
| mousedown anywhere in main | layers `.pressed` (slight shrink) | — |
| filter change | tiles' `.visible` set changes → strip re-counts | 300ms choreography (see micro-interactions) |

The strip mechanic means: switching rows never crossfades images — one strip translates vertically, previous/hovered tiles slide through with a power2 curve. That is why swaps feel "physical".

Tile geometry: `width: calc(clamp(10em, 27.5vw, 25em) * .9)` (≈360px @1440), bottom-anchored at pointer x (`left` follows the lerped position), `overflow: hidden` per tile with slight inner scale transitions.

## 3. Rows themselves (measured in pass 2)

- Hovered row: title `translateX(−11.52px)` (= −0.1×container-padding @1440), category `+11.52px`, both `--animation-fast` (.3s (.7,0,.3,1)).
- All other rows dim to **opacity .33** (`.work-grid .work-items:hover a { opacity: 1 }` + per-row hover .33) — measured settle ~130ms (CSS .3s ease-out portion).
- The hovered row's year/meta stays full opacity; the arrow in col 4 stays.
- Mobile/touch: none of this exists (no hover); tiles are plain taps.

## 4. Cursor integration recap

With the image layer active the blue disc still shows at the pointer (over the image) — the "View" label sits on the image bottom. z-order: image z 25, btn/span z 26 (on top).

## 5. Rules for the clone

1. One strip of pre-scaled tiles, translateY −(index/count×100)% per hover, .6s power2.inOut — NOT per-row absolute repositioning.
2. Layer activation shared with cursor states (`.active` on all three).
3. One-time bounce on first activation (400ms scale/translate pulse — implement as a gsap.fromTo yPercent ±4).
4. Row shift ±0.1×container-padding + sibling dim .33 with .3s (--animation-fast).
5. Keep lazyloading inside tiles; strip exists per work-ish page only (home, work, archive); re-init after each ClientRouter navigation.
6. ≤540px/touch: entire feature off (plain list).

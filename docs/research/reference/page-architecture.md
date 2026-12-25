# Reference — Page Architecture

DOM structure extracted from the captured HTML of all 19 pages. Class names are the reference's own (documented for behavioural cloning); the clone maps them to its own BEM-ish names.

## 1. Global shell (identical on every page)

```
<body data-barba="wrapper">                          ← Barba wrapper (persists)
  <div class="loading-screen">                      ← transition curtain (inside body, before main)
    <div class="loading-container">
      <div class="rounded-div-wrap top"><div class="rounded-div"/></div>
      <div class="loading-words">…<h2>page names, one .active…</h2></div>
      <div class="rounded-div-wrap bottom"><div class="rounded-div"/></div>
    </div>
  </div>
  <main class="main" id="{page}" data-barba="container" data-barba-namespace="{ns}">
    <div class="mouse-pos-list-image">…</div>        ← floating work-preview layer
    <div class="mouse-pos-list-btn"></div>           ← circular cursor fill
    <div class="mouse-pos-list-span"><p>View</p></div> ← cursor label
    <div class="btn btn-hamburger">Menu</div>        ← fixed hamburger (scale(0) until scrolled)
    <div class="overlay fixed-nav-back"/>            ← backdrop, opacity .35 on open
    <div class="fixed-nav theme-dark">…</div>        ← right-side menu panel
    [data-scroll-container → <div class="main-wrap"> wrapping all sections]
      <header/section/footer … data-scroll-section>…
    </footer-wrap>
  </main>
```

Key measured consequences:
- Overlays + menu live **inside** the Barba container → replaced per navigation → `initNextWord()` syncs loading words; menu/cursor JS must re-bind after every transition (index-new.js does this via `beforeEnter → initScript()`).
- `[data-scroll-container]` is `.main-wrap`; sections inside it get individual Locomotive transforms.
- Footer is `<footer class="section footer" data-scroll data-scroll-speed="-4" data-scroll-position="bottom">` wrapped by `.footer-wrap` — the −4 speed with position=bottom makes it rise slower than content (parallax footer) and its rounded hem (`.footer-rounded-div`) scrubs from 7.5vh to 0 as it reaches the bottom.

## 2. Home page sections (with per-section motion inventory)

| # | Section (class) | Height/geometry | Motion elements |
|---|---|---|---|
| 1 | `.home-header.theme-dark` | `min-height: 115vh`, flex-centered, bg `#999D9E` (gray), overflow hidden | portrait overlay `data-scroll-speed="-3"`; role h4 `speed 1`; name-h1 `speed 4 horizontal`; `.once-in` ×5 (h4, container, overlay, name rows); arrow rotates 90° on scrub (desktop) |
| 2 | `.home-intro` | default section padding | `.span-lines.animate` paragraph → per-line mask reveal (`y 100%`, stagger .01, 1s, `power3.out`, toggleActions play…reset) |
| 3 | `.work-grid.large-work-grid` | list rows: cols 44%/20%/22%/14% (title / year / category / arrow) | row hover: title x −0.1·container-padding, category x +0.1·, siblings opacity .33 (measured 11.52px shift @1440); floating image preview + cursor states |
| 4 | `.work-tiles.work-tiles-home` | 2-col media tiles, `single-tile-wrap` padding | tile reveal via `.fade-in` (y 2em, 1.75s, expo.out); overlay-image scale hover (`--animation-primary`) |
| 5 | `.center-grid-btn` | button centered | magnetic Work CTA |
| 6 | `.horizontal-items` | overflow hidden; services strip | marquee of service pills; on desktop pairs with `.rollingText02` 10s roll |
| 7 | `.footer` + `.footer-wrap` | dark `#141517`; hem `.footer-rounded-div` | h2 "Let's work together" 2-line, `speed −4` rise; CTA circle magnetic 100/50, label −1 horizontal; rounded hem height→0 scrub; bottom row: version, local time (1s tick), socials |

## 3. Work page

- Header h1 + filters row (`.toggle-row`): All / Design / Development buttons + rows/columns view toggle (`.grid-row`), cookie-persisted 14 days.
- Two exclusive grids: `.grid-rows-part` (list like home) and `.grid-columns-part` (tiles); switching plays the 300ms/700ms filter choreography (documented in interactions/micro-interactions.md).
- Archive page reuses the same list with all career projects.

## 4. Case pages (`/work/{slug}`) — the richest templates

- `case-top-wrap` + `case-header` (h1 at full clamp size, subtitle opacity .5 translateY −1em) → `case-intro` (once-in) → `case-intro-image` (once-in, full-bleed) → `single-block` ×4–6 with per-block background colours (e.g. `#C0CAC9` for Twice) and variants `block-device` (browser frame), `block-fullwidth`, `block-mobile-devices` (phone frames).
- Each case page carries 7–17 `data-scroll-speed` elements: intro image −1…+2.5, device shots ±1, footer −4 etc. (measured map in evidence/runtime-pass4).
- Media: 2–4 MP4s autoplaying inview; `.overlay lazy` images.
- Footer variant `footer-case-wrap` with `.next-case-btn` (next project) + `tile-image-wrap` preview image bottom-centered.

## 5. About page

- `about-header` → `line-globe` (animated SVG globe + bounce dots) → `about-image` (portrait column, once-in, arrow rotates 60°) → `about-services` (background color scrubs `#FFFFFF → #E9EAEB` over section progress — measured frames) → `about-awwwards` (badge svg rotates −90°, scrub) → footer.

## 6. Contact page

- `contact-header.theme-dark`: h1 + 5 numbered floating-label fields (`01 What's your name?` … `05 Your message`) + honeypot `tel` (tabindex −1) + submit "Send it!".
- Right/below: contact details, business details, socials columns; `footer-contact` variant (footer directly after header — short page).
- Form POSTs to `/contact` (PHP handles + redirects to `/success`).

## 7. Error/success/styleguide

- 404 + success: `default-header` + centered media/message, `once-in` ×4.
- Styleguide (public at `/styleguide`): fonts, colours, buttons, form elements — this page is the reference's own design system and was captured as primary evidence (see `design/`).

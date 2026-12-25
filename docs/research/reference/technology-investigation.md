# Reference — Technology Investigation

Everything below was read from the live site's own HTML/JS/CSS or its library sources (captured 2026-12-22, live site unchanged from the 2022 build).

## 1. Measured stack (hard evidence)

| Layer | Technology | Version | Evidence |
|---|---|---|---|
| Server | PHP + Apache | PHP 8.2.37 | `x-powered-by` response header |
| CMS | Kirby (flat-file PHP CMS) | — | `robots.txt` disallows `/kirby/` + `/site/`; About page mentions Kirby; no generator meta tag (noted honestly: Kirby is inferred from `/kirby/` path, which is Kirby's default panel route) |
| DOM utils | jQuery | 3.5.1 | `<script src="code.jquery.com/jquery-3.5.1.min.js">` + live `jQuery.fn.jquery` |
| Animation | GSAP + ScrollTrigger | 3.9.1 / 3.9.1 | cdnjs script tags + live `gsap.version` |
| Page transitions | @barba/core | 2.10.3 | script tags (2.10.3, with 2.9.7 fallback tag present) + live `barba.version` |
| Smooth scroll | Locomotive Scroll v4 | 4.1.x | `assets/js/locomotive-scroll.min.js` + `locomotive-scroll.css`; live instance class + options |
| Lazy media | vanilla-lazyload | 17.6.1 | jsdelivr script tag + `new LazyLoad({elements_selector: ".lazy"})` |
| Cookies | js-cookie | 2.2.0 | cdnjs script tag + `Cookies.set("view", …, {expires: 14})` |
| Fonts | Neue Montreal (family alias 'Dennis Sans') | 6 weights 300/450/800 ×upright/italic | `styleguide.css` @font-face + live `document.fonts` |
| Custom JS | `index-new.js` | 36.8KB unminified, ~1416 lines | captured; function inventory below |

**Not** React, Vue, Next.js, Nuxt, Astro, TypeScript or any bundler: no `_next`/`_nuxt` assets, no webpack/vite chunks, no module scripts, all libraries via CDN UMD tags, custom code as one hand-written IIFE-style file using `var`, `function` declarations and jQuery.

## 2. What each library does on this site (from index-new.js + source)

| Library | Role on the site | Key call sites |
|---|---|---|
| jQuery 3.5.1 | DOM queries, event delegation, class toggles (menu, filters, form) | `$(".btn-hamburger, .btn-menu").click(...)`, `$('main').on('mousedown')` |
| GSAP core | every timeline: preloader, transition, once-in, magnetic, hovers | 16× `gsap.timeline`, 12× `gsap.to`, 4× `gsap.set` |
| ScrollTrigger | section reveals, scrub effects, video autoplay, nav scrolled state, matchMedia desktop/mobile split | `initScrolltriggerAnimations`, `initScrolltriggerNav`, `initPlayVideoInview`, `ScrollTrigger.matchMedia({"(min-width: 721px)": …, "(max-width: 720px)": …})` |
| Barba 2 | soft page navigation with the curtain overlay | `barba.init({sync: true, timeout: 7000, transitions: [{name:'default',…}, {name:'to-home',…}]})` |
| Locomotive v4 | smooth scroll + parallax transforms + programmatic scrollTo | `new LocomotiveScroll({el: container.querySelector('[data-scroll-container]'), smooth: true})` |
| vanilla-lazyload | below-fold images | `.lazy` elements |
| js-cookie | remembers work-page view mode (rows/columns, 14 days) | `initCookieViews` |

## 3. Locomotive Scroll v4 — verified internals (from locomotive-scroll.min.js source)

- Defaults: `lerp: 0.1`, `smooth: false` (site passes `smooth: true`), `multiplier: 1`, `firefoxMultiplier: 50`, `touchMultiplier: 2`, `tablet: {smooth: false, breakpoint: 1024}`, `smartphone: {smooth: false}`.
  → On tablet/smartphone the site scrolls **natively** (no smooth scroll) — parallax still applies because Locomotive still runs in non-smooth mode (it tracks native scroll and applies transforms).
- `data-scroll-speed` is computed as speed/10 applied as a **lerped matrix3d** translation relative to the element's inview progress; `data-scroll-direction="horizontal"` swaps axes.
- ScrollTrigger integration (from index-new.js): `scroll.on('scroll', ScrollTrigger.update)` + `ScrollTrigger.scrollerProxy('[data-scroll-container]', {scrollTop(proxy), pinType: transform|fixed})` + `ScrollTrigger.refresh()` after init; on every Barba navigation: destroy old instance → re-init → refresh.

## 4. Custom JS function inventory (index-new.js, complete)

| Function | Purpose | Measured/known params |
|---|---|---|
| `initPageTransitions` | barba wiring + hooks (before/after/enter/afterEnter/leave) | `sync:true`, `timeout:7000`; leave: `pageTransitionIn()` + `await delay(495)`; `beforeEnter`: kill ScrollTriggers, destroy+reinit smooth scroll, `initScript()` |
| `initLoaderHome` | home preloader timeline | words in .01s steps stagger .15; curtain top→−100% .8s Power4.easeInOut; rounded-div height→0 1s; once-in y:50vh→0 1.5s Expo.easeOut stagger .07; `scroll.stop()` during |
| `initLoader` | inner-page preloader | same shape, once-in 1s stagger .05 |
| `pageTransitionIn` | curtain cover | top:100%→0 .5s Power4.easeIn; top rounded-div 10vh .4s; words .8s; then reveal |
| `pageTransitionOut` | new-page entrance | once-in y 50vh→0 (mobile 20vh), 1s Expo.easeOut, stagger .05, delay .8 |
| `initNextWord` | swaps `.loading-words` content from next page's DOM | DOMParser trick (barba#507) |
| `initScript` | boots all page systems | — |
| `initWindowInnerheight` | `--vh` custom property | `innerHeight * 0.01` (mobile address-bar trick) |
| `initCheckTouchDevice` | `main.touch`/`main.no-touch` classes | — |
| `initHamburgerNav` | menu open/close + scroll lock + Escape + backdrop | — |
| `initMagneticButtons` | magnetic translate + fill + colour flip | strength from `data-strength`/-text; move 1.5s Power4.easeOut; leave 1.5s Elastic.easeOut; fill y:76%→0 .6s Power2.easeInOut; colour .3s Power3 |
| `initStickyCursorWithDelay` | 3-layer delayed cursor + work-image preview | lerp ÷12 (image), ÷7 (button), ÷6 (span); tick 0.0083333333s |
| `initVisualFilter` | work filters + view toggles | tile fade 300ms → scrollTo 700ms `[0.7,0,0.35,1]` → fade-in → update |
| `initCookieViews` | rows/columns persistence | 14 days |
| `initScrolltriggerNav` | `main.scrolled` class | `start: 'top -30%'` → ~270px at 900vh viewport |
| `initScrollLetters` | big-name marquee both directions | roll1 18s, roll2 10s, `timeScale` flips with scroll direction |
| `initTricksWords` | wraps words into `.span-line > .span-line-inner` masks | regex word wrap |
| `initContactForm` | floating labels | `not-empty` toggle |
| `initTimeZone` | live clock | `Intl.DateTimeFormat` Europe/Amsterdam, 1s interval |
| `initLazyLoad` | lazyload instance | — |
| `initPlayVideoInview` | video play/pause inview | start `0% 120%` end `100% -20%` |
| `initScrolltriggerAnimations` | footer hems, span-line reveals, fade-ins, badge/globe rotations, about bg-color scrub | see `animations/scroll-animations.md` |

## 5. Full easing catalogue (CSS + JS, with counts from source)

CSS `cubic-bezier` (style-new.css): `(.34,1,.64,1)` ×9 (easeOutQuint-like — cursor/menu size changes), `(.7,0,.2,1)` ×6 (easeInOutQuint-like — panel/curtain), `(0.36,0,0.66,0)` ×5 (menu arrow), `(0.16,1,0.3,1)` ×2 (tile transform — easeOutExpo-like), `(.65,0,.35,1)` + `(.35,0,.65,1)` (custom symmetricals).

GSAP easings used: `Power4.easeInOut` (curtain), `Power4.easeOut` (magnetic, words), `Power4.easeIn` (cover), `Power3.easeInOut` (reveal + rounded-div), `Expo.easeOut` (once-in), `Elastic.easeOut` (magnetic return), `Power2.easeInOut` (fill), `Power3.easeIn/Out` (colour flip), `linear`/`none` (scrubs), plus the `[0.7,0,0.35,1]` cubic-bezier for programmatic scrollTo.

CSS transition durations census: `.4s` ×16, `.8s` ×4, `.3s` ×4, `1s` ×3, `.25s` ×2 — the site's "standard" is a 0.4–0.8s range; nothing animates faster than 250ms.

## 6. Verification notes (honest limits of this investigation)

- Measured **live** in a headless Chromium: real user wheel input does reach Locomotive in normal browsers, but headless CDP wheel events did not move the instance (see `engineering/evidence/wheel-headless-diagnosis.json`); all scroll measurements therefore use the page's own `scroll.scrollTo()` API — this is the same lerp pipeline, so the decay constants are faithful, but *wheel-response latency* specifically is taken from Locomotive's source (lerp 0.1) rather than a headless trace.
- Kirby as CMS is a strong inference (robots.txt `/kirby/`) but the panel itself is not exposed publicly; no generator tag confirms it. Marked as inferred.
- The site serves slightly different HTML by UA (`vary: User-Agent`); captures used the desktop Chrome UA.

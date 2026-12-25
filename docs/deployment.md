# Deployment

## Current live state (2026-12-25, v2.4)

- **https://mishu.dev** — production (Cloudflare Pages, custom domain, active)
  — running **v2.4** (zoomed-out portrait hero, low name block, hero-gated
  menu pill), deployed 2026-12-25 (commit d7befcd, 96 files); live smoke
  ALL PASS: preloader, pill hidden mid-hero / visible past hero, curtain
  nav to /capabilities, zero console errors; v2.4 CSS markers verified in
  the live chunk (min(19vw,23vh,22em) + masked portrait rule)
- **https://www.mishu.dev** — also attached (same deployment)
- Pages project: `mishu` (subdomain `mishu-3yc.pages.dev` — "mishu" subdomain
  is taken by another account; the production alias is mishu-3yc.pages.dev)
- Repo: `github.com/abumdselim/Mishyou` (branch `main`)

### DNS / routing state on the mishu.dev zone (Cloudflare)

| Record | Points to | Note |
|---|---|---|
| `mishu.dev` CNAME (proxied) | `mishu-3yc.pages.dev` | apex flattened, serves the portfolio |
| `www.mishu.dev` CNAME (proxied) | `mishu-3yc.pages.dev` | |
| `new.mishu.dev` AAAA 100:: | Worker `mishu-portfolio` | previous iteration, kept |
| `test.mishu.dev` AAAA 100:: | Worker `premium-portfolio` | kept |
| `bot.mishu.dev` AAAA 100:: | Worker `mishu-bot` | kept |
| `phs.mishu.dev` AAAA 100:: | Worker `phs-bridge` | kept |
| MX ×3 + SPF + DKIM TXT | Cloudflare Email Routing + Resend | untouched — hi@mishu.dev unaffected |

Worker **routes** on the zone are untouched, so the apps keep serving from
`mishu.dev/app*`, `mishu.dev/ii*`, `mishu.dev/iileads*`, `mishu.dev/LEADBD_*`
(verified 200 after cutover). The previous root site (`mishu-site` Worker
custom domain on mishu.dev/www) was detached when the domain moved to Pages —
the Worker itself still exists if anything needs recovering.

## Redeploy (run from the repo root)

```bash
npm run build
npx wrangler pages deploy out --project-name=mishu --branch=main
```

Wrangler needs `CLOUDFLARE_API_TOKEN` (+ `CLOUDFLARE_ACCOUNT_ID`) in the
environment. Never commit these.

## Rollback

Cloudflare Dashboard → Workers & Pages → mishu → Deployments → Roll back to
any previous deployment. Or: `git checkout <sha> && npm run build && npx
wrangler pages deploy out --project-name=mishu`.

## v2.0 (2026-12-23) — the cinematic rebuild

- Hero: dark charcoal field, B&W cut-out portrait (rembg + filmic curve),
  CSS focus light + film grain, zoom-out settle + scroll drift.
- Transitions FIXED: GSAP was stacking yPercent on a parsed pixel offset
  (curtain permanently offscreen). All curtain tweens now use explicit
  fromTo with y:0 — cover/reveal visible on every navigation.
- Scrolled header: full bar glides down (wordmark left, Menu pill right),
  replaces the scale-pop hamburger.
- Menu: nav vertically centered, generous link rhythm, hover slide.
- Footer: Quick Links + Contributions columns.
- Type scale +1 notch; all soft text brightened (no washed-out gray);
  em dashes removed from all visible copy; mobile headings left-aligned.
- Perf: idle-stop cursor ticker, will-change cleanup, bg-scrub transition
  removed, 60fps verified on animated scroll.

# Deployment

## Current live state (2026-12-26, v3.3)

- **https://mishu.dev** — production (Cloudflare Pages, custom domain, active)
  — running **v3.3** (hero portrait background professionally replaced per owner brief: ring/dot-grid/diagonals removed, charcoal gradient + subtle amber ambient, identity + UI preserved; portrait-about.webp and OG updated. v3.2 underneath: Writing: three owner-requested professional essays with generated covers, inline editorial images and two interactive architecture figures per article via PostFigure — hover/tap node details, mobile swipe canvas; Cloudflare limits verified against developers.cloudflare.com. v3.1 underneath: hero per owner screenshot 2026-12-26: the display name
  "Selim M Mishu" is ONE bold line on mobile and PC — font-size
  min(9.7vw, 21vh), weight 700, staircase rows removed; "Available for new
  projects" status tag removed from the hero with its CSS/keyframes; the
  portrait rides higher on every device — desktop -6vh, phones -4vh; the
  two-line slide-apart scrub dropped as meaningless on one row). v3.0
  underneath: Standby.im fourth project + full case page, h5-label
  sub-line, no "(03)" counters, Explore More under Capabilities.
  Deployed 2026-12-26 (deployment alias `36d56ed1.mishu-3yc.pages.dev`);
  hero verified playwright-measured: one line, no overflow at
  320/375/430/768/1024/1280/1440/1920 and short 844×390 + 660×400;
  production smoke below in the worklog. Previous v3.0 deploy: commit
  5ccfe9f, alias `ec9bc871.mishu-3yc.pages.dev`.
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

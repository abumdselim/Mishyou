# Mishu — Portfolio

Selim M Mishu — Developer & Founder. A premium, motion-led portfolio inspired by
the interaction design language of dennissnellenberg.com, rebuilt from measured
research with the owner's own identity, content and imagery.

- **Live**: https://mishu.dev (deployed on Cloudflare)
- **Repo**: https://github.com/abumdselim/Mishyou

## Stack

- Next.js 16 (App Router, static export) + React 19 + TypeScript (strict)
- GSAP 3 + ScrollTrigger — all motion
- Lenis — smooth scroll (lerp 0.1, native on touch)
- No Tailwind, no UI library — one hand-written design system in `app/globals.css`
- Zero runtime dependencies beyond gsap/lenis

## Commands

```bash
npm install
npm run dev        # dev server on :3000
npm run build      # static export → ./out
npm start          # not used (static export)
```

Serve the export locally: `node ../scripts/serve-static.mjs` (clean-URL server, port 3000).

## Structure

```
app/                  routes (home, about, work, work/[slug], writing, writing/[slug], contact, 404)
  globals.css         the whole design system (tokens → components → sections)
components/app/       client shell: curtain, preloader, cursor, menu, footer, lists, forms
content/              site identity, projects, posts — edit content here
lib/                  motion-config (all measured timings), gsap, lenis, transition
                      controller, magnetic/fill interactions, reveals
public/images/        portraits, project covers, post thumbnails (webp)
```

## Editing content

- Identity/socials/nav: `content/site.ts`
- Projects (rows + case pages): `content/projects.ts`
- Writing pieces: `content/posts.ts`
- All animation timings: `lib/motion-config.ts` (single source, commented with
  the research evidence each value came from)

## Deploy

Static export → Cloudflare (Pages). See `docs/deployment.md`. Secrets are never
committed; they live in the deploy environment only.

## Docs

- `docs/PROJECT_OVERVIEW.md` — what this is and why
- `docs/design/DESIGN_SYSTEM.md` — design philosophy + tokens + component recipes
- `docs/agent/PROJECT_STATE.md` + `docs/agent/WORKLOG.md` — handoff state
- `AGENTS.md` — entry point for coding agents

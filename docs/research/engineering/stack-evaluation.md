# Engineering — Stack Evaluation

Mandate (project owner): the stack must be chosen from research findings, not from a pre-made decision. The reference itself is PHP/Kirby + jQuery + GSAP 3.9 + Barba 2.10 + Locomotive v4 — i.e. **a classic multi-page server-rendered site with a JS enhancement layer**, not a SPA. Three candidate stacks for the clone were evaluated against 6 evidence-based criteria. The current repo is Astro 5 + TS + GSAP + Lenis.

## Criteria (derived from what the reference needs)

1. **Curtain page transitions with old/new DOM coexisting** (Barba `sync:true` semantics) — cover .5s, swap under cover, reveal .8s, once-in handoff.
2. **Full HTML pages, per-page namespaces** (per-page preloader labels, view-cookie restore, per-case blocks) — 13+ routes.
3. **Smooth scroll + parallax data-attributes** across arbitrary page content.
4. **Zero-JS-first content visibility** (server-rendered HTML visible without JS; the reference is fully readable without JavaScript).
5. **Simple static-ish hosting** (owner deploys on Cloudflare Workers; media on R2 later).
6. **GSAP-first** (all measured curves are GSAP easings).

## Option A — Vanilla TypeScript + GSAP + Barba.js (closest to reference)

| Aspect | Assessment |
|---|---|
| Transition fidelity | ★★★★★ — Barba *is* the reference's engine; hooks map 1:1 (`sync:true`, `once`, `beforeEnter`, `initNextWord` DOMParser trick ports literally) |
| Page model | Multi-page HTML (any static host) — matches; per-page namespaces natural |
| Cost | No component framework: header/menu/footer/case-blocks hand-duplicated per page or via a tiny template step; 13 routes × heavy markup = maintainability risk |
| Type safety / tooling | Manual Vite/esbuild + TS setup; fine but bare |
| Verdict | Highest behavioural fidelity, worst long-term maintainability for one developer. Barba is also barely maintained (v2, last releases years ago) — same vintage risk the reference carries. |

## Option B — Astro + TypeScript + GSAP (current repo; ClientRouter instead of Barba)

| Aspect | Assessment |
|---|---|
| Transition fidelity | ★★★★ — ClientRouter gives `before-preparation` (awaitable cover = 495ms guard equivalent), `before/after-swap`, `page-load`; already proven in the current repo (transition-controller works). **Missing from ClientRouter**: nothing fatal; the measured cover/reveal/once-in timings port directly. Astro's native View Transitions are NOT used (custom curtain instead — correct choice: reference's curtain is impossible with plain VT state snapshots) |
| Page model | ★★★★★ — file routes, per-page `data-barba-namespace` equivalent via frontmatter, partials for header/menu/footer (fixes A's duplication), islands-less (zero framework JS shipped) |
| Smooth scroll | Lenis + ScrollTrigger (proven in repo); data-scroll-speed semantics re-implemented as scrub tweens with measured ranges |
| Zero-JS-first | ★★★★★ — static HTML fully rendered server-side (better than the reference even) |
| Hosting | Static output → Cloudflare Workers (already deployed, custom domain live) |
| Verdict | Same architecture class as the reference (server-rendered pages + enhancement layer), with components, TS strict, and modern maintenance. Transition engine differs in name only — the *timings/eases are what make the feel*, and those are copied from measurement. |

## Option C — Next.js + TypeScript + GSAP

| Aspect | Assessment |
|---|---|
| Transition fidelity | ★★★ — requires hand-rolling an App-Router transition layer (route cache + manual DOM coexistence; no `AnimatePresence` across routes); doable but the most custom code of the three |
| Page model | SPA-ish; per-page static generation fine; but RSC/hydration ships React runtime (~90KB+) for a site whose reference ships 265KB *total* |
| Smooth scroll | Same Lenis/ScrollTrigger path — no advantage |
| Zero-JS-first | ★★★ — HTML streams server-side but the shell assumes hydration; closest to reference? no — reference is simpler |
| Hosting | Node/edge runtime (heavier than static on Workers) or static export (loses Next features you don't need) |
| Verdict | Most engineering for zero fidelity gain; ships the most JS. The popular "recreate this site in Next.js" tutorials are third-party recreations (verified — see reference/verified-web-research.md); the original is not React. |

## Decision (evidence-driven)

**Keep Astro + TypeScript + GSAP + Lenis (Option B), with Option A's techniques ported where they measurably matter.**

Rationale:
1. The reference's *feel* lives in measured GSAP timelines + Locomotive-class lerp values — all of which are stack-agnostic (evidence: every timing in animations/ is a GSAP/lerp constant, nothing framework-specific).
2. Astro's multi-page server-rendered model **matches the reference architecture** (pages + enhancement layer) far better than a SPA.
3. ClientRouter already reproduces Barba's sync semantics in the current repo (cover-before-swap proven); remaining work is timing/ease polish (A1/C7 gaps), not engine work.
4. Lowest JS payload of the candidates; static hosting already live on the owner's Cloudflare.

Adopt-from-A list (technique ports, not the engine): Barba's `initNextWord` DOMParser label swap → do the same in `before-preparation` with the fetched document; per-namespace transition variants (`to-home` longer preloader) → Astro frontmatter flags.

**Explicitly rejected**: Barba alongside Astro (two routers fighting over the same navigations — the ClientRouter must own links); Astro View Transitions `transition:` directives (morph/fade snapshots cannot produce a covering curtain with once-in handoff).

## Risk register

| Risk | Mitigation |
|---|---|
| Lenis ≠ Locomotive feel (time-based vs frame-based) | side-by-side tuning session with the recorded curves (evidence/runtime-pass1 step-response) as ground truth |
| ClientRouter prefetch racing the curtain | disable `prefetch` on nav links inside menu, keep default elsewhere; await cover in `before-preparation` (already the pattern) |
| Instrument Sans ≠ Neue Montreal character | accepted substitute (licence); swap path documented in design/typography-analysis.md |
| jQuery-era reliance on window width gates | current code uses matchMedia properly — keep |

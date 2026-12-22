# Deployment

## Target

Static export (`out/`) on **Cloudflare Pages**, project `mishu`, custom domain
`mishu.dev` (owner-managed DNS). Repository: `github.com/abumdselim/Mishyou`.

## Commands (run from the repo root)

```bash
npm run build                                   # produces ./out
npx wrangler pages deploy out --project-name=mishu --branch=main
```

Wrangler authenticates via `CLOUDFLARE_API_TOKEN` (account-scoped token held by
the owner; never committed, passed as an environment variable at deploy time).

## Custom domain

Cloudflare Pages → mishu project → Custom domains → add `mishu.dev`
(CNAME to `<project>.pages.dev`, or the apex via Cloudflare DNS on the same
account — automatic once the zone is in the account).

## Rollback

Pages keeps every deployment: Dashboard → Deployments → "Roll back to this
deployment". Or redeploy a previous commit:

```bash
git checkout <previous-tag> && npm run build && npx wrangler pages deploy out --project-name=mishu
```

## CI note

The repo has no workflow yet (kept minimal for v1). A GitHub Actions workflow
can later run `npm run build` + deploy on push to `main` using a repo secret
`CLOUDFLARE_API_TOKEN` (Pages:Edit scoped). Ask the owner before adding.

## Security

- No secrets in the repo (`.gitignore` covers `.env*`).
- Static site: nothing server-rendered, no runtime credentials in the bundle.
- The contact form is a `mailto:` handoff — no data ever touches a server.

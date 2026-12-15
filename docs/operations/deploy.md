# Deploy

Deploys run from the maintainer's laptop. Nothing deploys from GitHub. There is no staging site.

Review on this machine with `pnpm dev` (http://localhost:5190). When the commit is the one you want live:

```bash
pnpm deploy:production      # refuses uncommitted changes, runs pnpm check, deploys
pnpm rollback:production    # previous Worker version (Wrangler asks you to confirm)
pnpm deploy:www             # www.readtheupside.com -> https://readtheupside.com
```

`pnpm deploy:production --dry-run` builds and lets Wrangler check the upload without sending it. The uncommitted-changes rule is skipped on a dry run, because nothing goes out.

The live site is `https://readtheupside.com`, on the same Cloudflare account as previously.fyi. `wrangler.jsonc` attaches that apex as a custom domain. `wrangler.www.jsonc` attaches `www.readtheupside.com` and the Worker in `worker/www.ts` answers with a 301 to the apex.

The hostname is `domain` in `site.config.ts`. Canonical URLs, Open Graph tags, the sitemap, RSS, robots, and the www redirect all read it. The route patterns in the two Wrangler configs have to name that same host. `pnpm validate` fails if they drift.

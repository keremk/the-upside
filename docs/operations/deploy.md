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

## One copy of the site

Search engines should find the site at one address only: `https://readtheupside.com`.

- `workers_dev` and `preview_urls` are `false` in both Wrangler configs, so there is no public copy at a workers.dev address or a Version URL. `pnpm validate` fails if either is turned back on. Cloudflare disables the workers.dev route on the next deploy after the setting changes.
- `www.readtheupside.com` exists only once `pnpm deploy:www` has run: the Worker custom domain creates its DNS record and certificate. Check that it answers with a 301 to the apex.
- Plain `http://` must redirect to `https://`. That is the zone's **Always Use HTTPS** setting (Cloudflare dashboard → readtheupside.com → SSL/TLS → Edge Certificates). It applies to this zone only.

## IndexNow and search consoles

After a production deploy, `scripts/deploy.mjs` compares the live sitemap from before the deploy with the new one and sends the new, changed, and removed URLs to IndexNow, which passes them to Bing and the other participating engines. It waits up to a minute for the key file to be live first. The key is the file `public/<key>.txt`; it is public by design. An IndexNow failure is logged, not fatal.

The site should be verified in Google Search Console and Bing Webmaster Tools, with `/sitemap.xml` and `/news-sitemap.xml` submitted, so search queries and indexing problems are visible.

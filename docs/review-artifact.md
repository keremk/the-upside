# Review artifact

A daily pull request can show the new stories on GitHub's Artifacts tab, so the editor can look at them before anything goes live.

This does not publish the site. There is no deploy-on-merge, no GitHub Actions deploy, and no Cloudflare deployment from GitHub. `pnpm deploy:production` still runs only on the maintainer's laptop. See [operations/deploy.md](operations/deploy.md). Do not add a workflow that runs Wrangler.

## What it produces

`node scripts/review-artifact.mjs` reads the stories this branch adds or changes under `content/stories`, then screenshots a local preview:

- Homepage, desktop and mobile: the lead, This week, and each group carousel
- The Fields menu, open and closed
- `/week`
- Each new story
- Each category page those stories touch

Files land in `review-out/` (gitignored): JPEGs plus `preview.html`, a self-contained gallery.

The site has to be running first. From the repo:

```bash
pnpm preview
```

`pnpm dev` on port 5190 works too. Point the script elsewhere with `--url http://127.0.0.1:5190`.

Screenshots need Playwright and Chromium, which are not part of `pnpm check`:

```bash
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node scripts/review-artifact.mjs
```

`--base origin/main` chooses which commit the story diff is taken against. The default is `origin/main`.

## Publish it on the pull request

Pull request artifacts are a GitHub public preview (15 December 2026). The editor turns them on under Feature preview → Pull request artifacts. The Artifacts tab then lists what this script uploads.

After the pull request exists:

```bash
node scripts/review-artifact.mjs --publish https://github.com/keremk/the-upside/pull/NUMBER
```

That sends `PUT /repos/keremk/the-upside/pulls/NUMBER/artifacts/{name}` through `gh api`, with `type=embedded_html` and the gallery as the body. The commit recorded on the artifact is the current `HEAD`. Large galleries are split into more than one artifact (`Site preview`, `Site preview 2`, …) so a single body stays under the size the API will accept.

`gh` has to be signed in with permission to write pull requests. If the upload fails, the script prints the command's error and leaves `review-out/` in place. The gallery can be attached on the next run. Nothing in that failure deploys the site.

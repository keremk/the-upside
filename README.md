# The Upside

A public, visual-first site for the optimistic side of AI news. The upside rarely gets covered. This site fills that void, says which side it picks, explains developments a non-specialist can use, and points each story at the original X post, research, or person.

The stories in the repo today are the researched set (17 published pieces). Where a claim is still under review, rests on a company's own post, or is a creator's demo, the story says so. `includeSamples` is false, so design samples stay hidden. Drafts are never shown.

## Run

Needs Node 24 (see `.node-version`) and pnpm. The pinned pnpm version (`packageManager`) is used automatically.

```bash
pnpm install
pnpm dev       # http://localhost:5190
pnpm check     # typecheck, validate every story, build
```

`pnpm dev` runs the Cloudflare Worker locally in workerd through the Cloudflare Vite plugin. Story edits show up on reload. In dev, unknown paths fall through to the app shell so you can open a route before it has been prerendered. The production build writes a real HTML file for every route.

```bash
pnpm build
pnpm preview   # the built site, including prerendered HTML, on port 5190
```

## Check

`pnpm check` is typecheck, then validate, then build.

- **typecheck** generates Worker types (`wrangler types`) and runs `tsc -b`.
- **validate** parses every file in `content/stories`, checks that local hero images and profile avatars exist, checks that the Wrangler routes name the same host as `domain` in `site.config.ts`, and runs `tests/content.test.ts`.
- **build** produces the client bundle, the Worker, and one HTML file per route, plus `/feed.xml`, `/sitemap.xml`, `/robots.txt`, and `/404.html`.

A story that fails the schema fails the check, with the filename and the field that broke.

## Deploy

Everything goes out from the maintainer's machine. Nothing deploys from GitHub. There is no staging site: review on this laptop with `pnpm dev`, then deploy.

```bash
pnpm deploy:production      # refuses uncommitted changes, runs pnpm check, deploys
pnpm rollback:production    # previous Worker version (Wrangler asks you to confirm)
pnpm deploy:www             # the www -> apex redirect Worker
```

`pnpm deploy:production --dry-run` builds and lets Wrangler check the upload without sending it. The uncommitted-changes rule is skipped on a dry run, because nothing goes out.

The site is `https://readtheupside.com`, on the same Cloudflare account as previously.fyi. The hostname lives only in `site.config.ts` (`domain`). Canonical URLs, Open Graph tags, the sitemap, RSS, and the www redirect all read that value. `wrangler.jsonc` attaches the apex as a custom domain, and `wrangler.www.jsonc` attaches `www.readtheupside.com`, which 301s to the apex. Those pattern strings have to keep matching `domain`; `pnpm validate` fails if they drift.

Deploys stay on the maintainer's laptop. See [docs/operations/deploy.md](docs/operations/deploy.md).

## How the site is built

Vite 8, React 19, and React Router render the pages. Content stays in this repo as Markdown under `content/stories`, so a daily research process can publish by committing a file. There is no CMS, database, R2 bucket, or separate content repo.

The production build prerenders every route to static HTML (home, about, people, each field, each visible story) and writes the feed, sitemap, and robots file next to it. Crawlers get the article text, a canonical URL, and per-story Open Graph and Twitter tags. The hero image is the link-preview image. The browser then hydrates that HTML, so moving between stories does not require a full reload. Unknown HTML paths return the prerendered 404 page with status 404.

Security headers match the approach in Previously: a `_headers` file on the static assets (CSP, HSTS, nosniff, referrer policy, permissions policy), and the same headers on Worker responses that are not pages. The CSP allows this site's scripts, styles and fonts from Google Fonts, YouTube and Vimeo frames, and https images. The theme boot is `/theme.js`, not an inline script.

| Path | What |
| --- | --- |
| `site.config.ts` | Name, tagline, domain, field colors, homepage rails |
| `content/edition.json` | Homepage lead slug. Must be a published story |
| `content/stories` | One Markdown file per story |
| `content/profiles.json` | Avatar lookup, keyed by lowercase X handle. Optional `categories`, `group`, and `why` place someone in the directory |
| `public/media` | Story images and avatars |
| `src/` | React pages |
| `worker/` | Asset Worker, plus `www.ts` for the apex redirect |
| `wrangler.jsonc` | The `the-upside` Worker |
| `wrangler.www.jsonc` | `www` → apex |
| `scripts/validate.mjs` | Content check |
| `scripts/deploy.mjs` | `deploy:production`, `rollback:production`, `deploy:www` |
| `docs/adding-stories.md` | Notes for the agent that adds a story |

## Content schema

Stories are `content/stories/{slug}.md`. The filename is the URL slug: lowercase words and hyphens (`/^[a-z0-9]+(?:-[a-z0-9]+)*$/`). Frontmatter is parsed with gray-matter and checked with Zod. Anything after the closing `---` is optional Markdown notes. `whatHappened` and `whyItMatters` are the story.

```yaml
title: "8–140 characters"
date: "YYYY-MM-DD"             # when it is filed here
originalDate: "YYYY-MM-DD"    # optional; when the work was reported
status: published              # draft | sample | published
category: medicine             # one of the slugs below
summary: "40–360 characters. Card hook and the big italic sentence."
whatHappened: |
  At least 80 characters. Markdown, including lists, is rendered.
whyItMatters: |
  At least 80 characters.
hero:                          # optional, but every current story has one
  image: /media/stories/slug.jpg    # site path starting with / or an https URL
  alt: "Required when image is set."
  credit: "Required when image is set."
  creditUrl: "https://..."     # required when image is set
  kind: photo                  # photo | generated
  focus: center                # center | left | top
  caption: "Optional."
  videoUrl: "https://www.youtube.com/watch?v=..."   # YouTube or Vimeo only
  videoTitle: "Required with videoUrl."
sources:                       # at least one
  - type: x
    url: "https://x.com/handle/status/123"   # or https://x.com/handle
    name: Ada Lovelace
    handle: adalovelace        # 1–15 letters, numbers, underscores; no @
    text: "Exact post wording. Allowed only on a /status/<id> URL."
    posted: "YYYY-MM-DD"       # optional
  - type: paper                # title, url, author, publication all required
    title: "Paper title"
    url: "https://example.com/paper"
    author: "Ada Lovelace and colleagues"
    publication: "Nature"
  - type: blog                 # same required fields as paper
    title: "The lab's own write-up"
    url: "https://example.com/blog"
    author: "The lab"
    publication: "Lab blog"
  - type: other                # title and url required; author and publication optional
    title: "A news report or a critique"
    url: "https://example.com/story"
    author: "Reporter Name"
    publication: "Publication"
people:                        # default []
  - name: Ada Lovelace
    handle: adalovelace
    why: "40–320 characters. Specific, not praise."
```

| Status | On the site |
| --- | --- |
| `draft` | Hidden. The text is not shipped to the browser. |
| `sample` | Shown only while `includeSamples` is true. Labeled Sample, and `[Sample]` in the feed. |
| `published` | Shown. |

| Slug | Label |
| --- | --- |
| `math` | Math |
| `biology` | Biology |
| `physics` | Physics |
| `astronomy` | Astronomy |
| `computer-science` | Computer science |
| `medicine` | Medicine |
| `accessibility` | Accessibility |
| `creative` | Creative tools |
| `filmmaking` | Filmmaking |
| `gamedev` | Game development |
| `law` | Law |
| `logistics` | Logistics |
| `software` | Software |
| `work` | Work |
| `models` | Model releases |

Field colors live on those categories in `site.config.ts`. Homepage rails group them (Science, Health, Accessibility, Creativity, Work and software, New models). Science includes astronomy and computer science. Creativity includes filmmaking and game development. Law has a field page and no homepage rail.

Sort order is date descending, then `originalDate` descending, then title. The homepage lead is the `lead` slug in `content/edition.json`, not automatically the newest file. "This week" is the seven days ending on the newest story, excluding that lead. Older stories are listed on each field page, newest first. They are not repeated in an Earlier row on the homepage.

The people page groups directory entries from `content/profiles.json`. A profile stays an avatar lookup until it has `categories` (field slugs) and/or `group: lab-researchers`, plus a `why` of 40–320 characters. Empty groups are omitted. A field page shows three to six of those people, preferring the ones whose first field is that page and whose note is the most specific. Story pages still list the `people` on that story. Avatars are files under `public/media/avatars`, not remote URLs.

A published story needs `hero.image`. The file must exist on disk when the path starts with `/` (`public` + that path). Do not use a company logo or a wordmark as the hero. Use a figure from the work, a photo, or the product in use. If none of those exists, save a drawn cover (a pattern or illustration with the headline) and set `kind: generated`. A flat field color is not a hero. `hero.videoUrl` must be a YouTube or Vimeo URL. The page shows a play button, then the embed. Card summaries say what is exciting. Caveats stay in the story body.

For the day-to-day rules an agent should follow when adding a story, see [docs/adding-stories.md](docs/adding-stories.md).

## Pages

- `/` — one-line note, lead story, this week, field rails
- `/stories/{slug}` — the story, sources, people, related stories
- `/field/{category}` — one field, its stories newest first, and people in that field when any are listed
- `/people` — people to follow, grouped by field, plus lab researchers
- `/about` — why the site picks the optimistic side
- `/feed.xml` — RSS
- `/sitemap.xml`, `/robots.txt`

## Voice

Write for a reader who does not work in the field. Say what happened, who did it, and what was measured. Leave the limit in the story. Do not cover doom, even to rebut it. Do not invent sources, handles, quotes, or statistics.

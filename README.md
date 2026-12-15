# The Upside

A public, visual-first paper for the hopeful half of AI news. Mainstream reporting already spends its time on job losses, attacks, extinction odds, and data centers. This one does not. It explains developments a non-specialist can use, says out loud that the choice is one-sided, and points each story at the original X post, paper, or person.

The stories in the repo today are the researched edition (18 published pieces). Where a claim is still under review, rests on a company's own post, or is a creator's demo, the story says so. `includeSamples` is false, so design samples stay hidden. Drafts are never shown.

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
- **validate** parses every file in `content/stories`, checks that local hero images and profile avatars exist, checks that the Wrangler route comments name the same host as `domain` in `site.config.ts`, and runs `tests/content.test.ts`.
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

The planned domain is `theupside.ai`. It is not on the Cloudflare account yet, so the custom-domain routes in `wrangler.jsonc` and `wrangler.www.jsonc` are comments. The hostname itself lives only in `site.config.ts` (`domain`). Canonical URLs, Open Graph tags, the sitemap, RSS, and the www redirect all read that value. When the domain is attached, uncomment the route lines. The pattern strings have to keep matching `domain`; `pnpm validate` fails if they drift.

Until then, `pnpm deploy:production` publishes the Worker on its `workers.dev` hostname.

## How the site is built

Vite 8, React 19, and React Router render the pages. Content stays in this repo as Markdown under `content/stories`, so a daily research process can publish by committing a file. There is no CMS, database, R2 bucket, or separate content repo.

The production build prerenders every route to static HTML (home, about, people, each field, each visible story) and writes the feed, sitemap, and robots file next to it. Crawlers get the article text, a canonical URL, and per-story Open Graph and Twitter tags. The hero image is the link-preview image. The browser then hydrates that HTML, so moving between stories does not require a full reload. Unknown HTML paths return the prerendered 404 page with status 404.

Security headers match the approach in Previously: a `_headers` file on the static assets (CSP, HSTS, nosniff, referrer policy, permissions policy), and the same headers on Worker responses that are not pages. The CSP allows this site's scripts, styles and fonts from Google Fonts, YouTube and Vimeo frames, and https images. The theme boot is `/theme.js`, not an inline script.

| Path | What |
| --- | --- |
| `site.config.ts` | Name, tagline, domain, field colors, homepage rails |
| `content/stories` | One Markdown file per story |
| `content/profiles.json` | Avatar lookup, keyed by lowercase X handle |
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
| `medicine` | Medicine |
| `accessibility` | Accessibility |
| `creative` | Creative tools |
| `law` | Law |
| `logistics` | Logistics |
| `software` | Software |
| `work` | Work |
| `models` | Model releases |

Field colors live on those categories in `site.config.ts`. Homepage rails group them (Science, Health, Accessibility, Creativity, Work and software, New models). Law has a field page and no homepage rail until a story uses it.

Sort order is date descending, then `originalDate` descending, then title. The newest story is the lead. "This week" is the seven days ending on that date, excluding the lead. Older stories go to Earlier.

The people page aggregates `people[]` across visible stories, plus any X-source handle not already listed. The same handle keeps the longest `why`. Avatars come from `content/profiles.json`.

`hero.image` must exist on disk when it starts with `/` (`public` + that path). `hero.videoUrl` must be a YouTube or Vimeo URL. The page shows a play button, then the embed.

For the day-to-day rules an agent should follow when adding a story, see [docs/adding-stories.md](docs/adding-stories.md).

## Pages

- `/` — honesty note, lead story, this week, field rails, earlier, email preview
- `/stories/{slug}` — the story, sources, people, related stories
- `/field/{category}` — one field
- `/people` — X accounts cited in visible stories
- `/about` — why this paper is one-sided
- `/feed.xml` — RSS
- `/sitemap.xml`, `/robots.txt`

The email form is a preview. Submitting it tells the reader nothing was saved and no mail was sent.

## Voice

Write for a reader who does not work in the field. Say what happened, who did it, and what was measured. Leave the limit in the story. Do not cover doom, even to rebut it. Do not invent sources, handles, quotes, or statistics.

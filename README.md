# The Upside

A public, visual-first site for the optimistic side of AI news. The upside rarely gets covered. This site fills that void, says which side it picks, explains developments a non-specialist can use, and points each story at the original X post, research, or person.

The stories in `content/stories` are the site. A story with `status: published` is visible. Where a claim is still under review, rests on a company's own post, or is a creator's demo, the story says so. `includeSamples` is false, so design samples stay hidden. There is no draft status: filing a story is how it goes on the site.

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
- **validate** parses every file in `content/stories`, checks that local hero images and profile avatars exist, checks that the Wrangler routes name the same host as `domain` in `site.config.ts` and keep `workers_dev` and `preview_urls` off, warns when a hero on the newest day is under 1200 px wide, and runs `tests/content.test.ts`.
- **build** produces the client bundle, the Worker, WebP copies of every picture in `public/media` (`scripts/responsive-images.mjs`, widths in `src/lib/image-widths.ts`), and one HTML file per route, plus `/feed.xml`, `/sitemap.xml`, `/news-sitemap.xml`, `/robots.txt`, and `/404.html`. The prerender fails if a srcset file is missing, a structured-data block does not parse, or a story's `datePublished` is not its filing date.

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

The production build prerenders every route to static HTML (home, about, people, each field, each visible story) and writes the feed, sitemaps, and robots file next to it. Crawlers get the article text, a canonical URL, and per-story Open Graph and Twitter tags. The hero image is the link-preview image.

Search markup is in `src/lib/meta.ts`: `NewsArticle` and breadcrumbs on stories, `CollectionPage` and breadcrumbs on field pages, `WebSite` and `Organization` on the homepage, and `max-image-preview:large` on every page (the 404 page is `noindex`). A story's `datePublished` is the time its file was committed on its filing day (`date`), and `dateModified` and the sitemap's `lastmod` are its file's last commit (`scripts/added-on.ts`, `src/lib/story-dates.ts`). `originalDate` stays on the page and is never given as the publish date. `/news-sitemap.xml` lists the stories of the last two days for Google News. Field page titles are `searchTitle` in `site.config.ts`.

Pictures get `width`, `height` and, in a build, a `srcset` of WebP copies (`src/lib/images.ts`). `pnpm dev` serves the originals. sharp comes with Wrangler (through miniflare), so it is not a dependency of its own. Fonts are self-hosted in `public/fonts` (`src/fonts.css`, SIL Open Font License), trimmed to the axes and weights `styles.css` uses. The PNG icons are rendered from `public/favicon.svg` by `node scripts/icons.mjs`. The browser then hydrates that HTML, so moving between stories does not require a full reload. Unknown HTML paths return the prerendered 404 page with status 404.

Security headers match the approach in Previously: a `_headers` file on the static assets (CSP, HSTS, nosniff, referrer policy, permissions policy), and the same headers on Worker responses that are not pages. The CSP allows this site's own scripts, styles and fonts, YouTube and Vimeo frames, https images, and PostHog's EU endpoint. The theme boot is `/theme.js`, not an inline script.

| Path | What |
| --- | --- |
| `site.config.ts` | Name, tagline, domain, field colors, homepage groups |
| `content/edition.json` | Homepage lead slug. Must be a story on the site |
| `content/stories` | One Markdown file per story |
| `content/profiles.json` | Avatar lookup, keyed by lowercase X handle. Optional `categories`, `group`, and `why` place someone in the directory |
| `public/media` | Story images and avatars |
| `src/` | React pages |
| `worker/` | Asset Worker, plus `www.ts` for the apex redirect |
| `wrangler.jsonc` | The `the-upside` Worker |
| `wrangler.www.jsonc` | `www` → apex |
| `scripts/validate.mjs` | Content check |
| `scripts/deploy.mjs` | `deploy:production`, `rollback:production`, `deploy:www` |
| `scripts/analytics/publish-dashboard.mjs` | Creates or updates the PostHog dashboard |
| `scripts/indexnow.mjs` | Tells IndexNow which pages a production deploy changed |
| `scripts/share-drafts.mjs` | Prints share drafts for a day's stories, or a weekly email (`--week`). Posts nothing |
| `docs/adding-stories.md` | Notes for the agent that adds a story |

## Content schema

Stories are `content/stories/{slug}.md`. The filename is the URL slug: lowercase words and hyphens (`/^[a-z0-9]+(?:-[a-z0-9]+)*$/`). Frontmatter is parsed with gray-matter and checked with Zod. Anything after the closing `---` is optional Markdown notes. `whatHappened` and `whyItMatters` are the story.

```yaml
title: "8–140 characters"
date: "YYYY-MM-DD"             # when it is filed here
originalDate: "YYYY-MM-DD"    # optional; when the work was reported
status: published              # published | sample
category: medicine             # one of the slugs below
summary: "40–360 characters. Card hook and the big sentence under the headline."
whatHappened: |
  At least 80 characters. Markdown, including lists, is rendered.
whyItMatters: |
  At least 80 characters.
hero:                          # optional, but every current story has one
  image: /media/stories/slug.jpg    # site path starting with / or an https URL
  alt: "Required when image is set."
  credit: "Required when image is set."
  creditUrl: "https://..."     # required when image is set
  creditAt: top                # optional; top | bottom. Where the credit sits on cards. Use top when the picture has its own caption along the bottom.
  kind: photo                  # photo | generated
  focus: center                # center | left | top
  fit: contain                 # optional; cover (default) | contain. Contain shows the whole picture: use it for a page of a paper, a chart or code.
  caption: "Optional."
  videoUrl: "https://www.youtube.com/watch?v=..."   # YouTube, Vimeo, or X status URL
  videoTitle: "Required with videoUrl. What the reader will see, 70 characters at most."
  videoFileUrl: "https://video.twimg.com/.../1920x1080/....mp4"  # Optional; native player for X MP4s
  videoFileUrlSmall: "https://video.twimg.com/.../1280x720/....mp4"  # Optional smaller <source>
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
| `published` | Shown. This is how a daily story is filed. |
| `sample` | Shown only while `includeSamples` is true. Labeled Sample, and `[Sample]` in the feed. |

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

Field colors live on those categories in `site.config.ts`. Homepage carousels and the Fields menu use the same groups: Science (math, biology, physics, astronomy, computer science), Health (medicine, accessibility), Making (filmmaking, game development, creative tools), Work (work, software, logistics, law), and New models. Every category is in one group.

Sort order is date descending, then `originalDate` descending, then title. The homepage lead is the `lead` slug in `content/edition.json`, not automatically the newest file. "This week" is the seven days ending on the newest story, excluding that lead, newest first, capped at 15 on the homepage. `/week` lists the whole window, including the lead when it was filed in those seven days. Each field page lists all of its stories, newest first.

A group carousel features up to eight stories. The score is importance plus recency, computed in `src/lib/rank.ts`, not typed in by hand. Importance: 36 for a paper, or 16 for a lab write-up when there is no paper, plus 8 for each extra source up to three, 12 when a person is named, and 8 when the hero is a photograph of the work. Recency is 45 on the newest filing day on the site, minus 3 for each day older, and 0 after 15 days. A paper from a few days ago outranks a thin story filed today. A story filed today outranks a paper from three weeks ago. Each category in the group keeps a slot, then the remaining slots go to the next highest scores, and the row is ordered by that score. The homepage lead is left out of the carousels. A new story changes the row because the filing day and the pool both change.

The people page groups directory entries from `content/profiles.json`. A profile stays an avatar lookup until it has `categories` (field slugs) and/or `group: lab-researchers`, plus a `why` of 40–320 characters. Empty groups are omitted. A field page shows three to six of those people, preferring the ones whose first field is that page and whose note is the most specific. Story pages still list the `people` on that story. Avatars are files under `public/media/avatars`, not remote URLs.

A published story needs `hero.image`. The file must exist on disk when the path starts with `/` (`public` + that path). Do not use a company logo or a wordmark as the hero. Use a figure from the work, a photo, or the product in use. If none of those exists, save a drawn cover (a pattern or illustration with the headline) and set `kind: generated`. A flat field color is not a hero. `hero.videoUrl` must be a YouTube, Vimeo, or X status URL. For X footage, also set `hero.videoFileUrl` to the direct MP4 so the hero plays full-bleed; keep `videoUrl` for the "Watch on X" link. The story page puts a large play button on the hero picture and plays the video there, so the picture is the video's poster. See [Video](docs/adding-stories.md#video) for how to choose both. Card summaries say what is exciting. Caveats stay in the story body.

## Analytics

PostHog's EU service counts visits, with an analytics banner and the same consent model as previously.fyi: page views are counted anonymously (nothing stored in the browser) until the visitor answers, Yes adds a browser identifier and a few events, and No turns analytics off. The privacy notice is `/privacy`. The events, the consent states and the dashboard script are in [docs/operations/analytics.md](docs/operations/analytics.md).

For the day-to-day rules an agent should follow when adding a story, see [docs/adding-stories.md](docs/adding-stories.md).

## Pages

- `/` — one-line note, lead story, this week (15, newest first), grouped carousels
- `/week` — every story filed in the current week, newest first
- `/stories/{slug}` — the story, sources, people, related stories
- `/field/{category}` — one field, all of its stories newest first, and people in that field when any are listed
- `/people` — people to follow, grouped by field, plus lab researchers
- `/about` — why the site picks the optimistic side
- `/privacy` — privacy notice and the analytics choice
- `/feed.xml` — RSS
- `/sitemap.xml`, `/news-sitemap.xml`, `/robots.txt`

## Voice

Write for a reader who does not work in the field. Say what happened, who did it, and what was measured. Leave the limit in the story. Do not cover doom, even to rebut it. Do not invent sources, handles, quotes, or statistics.

## License

The source code is under the [MIT License](LICENSE).

The MIT License does not cover the content or the media:

- `content/` (the stories, the edition note and the people directory) is © Kerem Karatal. All rights reserved.
- `public/media/` holds images that belong to their owners. Each story names its image's owner in `hero.credit` and links to it in `hero.creditUrl`. The avatars in `public/media/avatars` belong to the people and organizations they show. They are here so the site can show them, and this repository grants no rights to them.

To reuse a story or an image, ask its owner.

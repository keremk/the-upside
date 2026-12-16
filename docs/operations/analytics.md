# Analytics

Date: 2026-12-16

Status: current

How readtheupside.com measures visits, which events it sends, and how the
PostHog dashboard is published. It is the same consent model and setup as
previously.fyi (that repository's ADR 0003 and `docs/operations/analytics.md`).

## Where things are

| What | Where |
| --- | --- |
| The only code that talks to PostHog | `src/lib/analytics.ts` |
| Banner, page-view tracking, footer links | `src/components/consent.tsx`, the banner styles at the end of `src/styles.css` |
| Privacy notice (`/privacy`) | `src/pages/privacy.tsx` |
| CSP entry | `vite.config.ts` (`connect-src https://eu.i.posthog.com`) |
| Dashboard definition | `scripts/analytics/publish-dashboard.mjs` |

PostHog project: the EU project named **Renku Website** (id 143426), shared
with previously.fyi, gorenku.com and Latent Matinee because the free plan
allows one project. This site's events carry `surface: 'upside'`, and the
dashboard also filters on `$host = readtheupside.com`, so local traffic and
the other sites stay out. Moving to its own project later means a new token
in `src/lib/analytics.ts` and the project name in the dashboard script.

## Consent states

| Banner answer | What happens |
| --- | --- |
| Not answered | The banner shows. Page views are held in the page (with their time, address, title and UTM tags) until the visitor answers or leaves; leaving or switching away (`visibilitychange` to hidden, or `pagehide`) sends them. PostHog loads and counts page views only, under a code it computes on its servers and changes daily (`cookieless_mode: 'on_reject'` with `opt_out_capturing_by_default: true`). Nothing is stored in the browser. `before_send` keeps only the properties in `COUNT_PROPS` (page, section, story, field, referring domain, UTM tags and PostHog's own counting fields), sets `$geoip_disable`, and drops every other event, page leaves included. |
| Yes | PostHog stores a browser identifier in `localStorage` and receives page views, page-leave times and every event below. The page views held before the answer are sent then, under the identifier and with their original times, so a visitor who clicks Yes is counted once, not once anonymously and once identified. |
| No | Nothing is sent: the held page views are dropped. PostHog is not loaded on later visits, and on the page where No is clicked `before_send` drops everything. Only the choice is stored. |
| Yes changed to No | PostHog deletes its identifier; nothing is sent from then on. |

The choice is stored as `upside_analytics_consent`. **Analytics choice** in
the footer reopens the banner. The banner is never in the prerendered HTML: it
opens after hydration when there is no stored answer. The PostHog project
setting "Cookieless server hash mode" must stay on, or the unanswered page
views are discarded.

## Page views

Sent on every route change, for Yes visitors and visitors who have not answered.

| Property | Values |
| --- | --- |
| `section` | `home`, `week`, `people`, `about`, `privacy`, `field`, `story`, `not_found` |
| `category` | the field slug, on `field` and `story` pages |
| `story` | the story slug, on `story` pages |

## Events (Yes only)

Each event also carries `story` and `category` of the page it happened on.

| Event | When | Properties |
| --- | --- | --- |
| `link_opened` | an outside link is followed | `what` (`source`, `quote`, `person`, `credit`, `video`, `text`), `domain` (the link's host), `source_type` (`x`, `paper`, `blog`, `other`, on sources) |
| `video_played` | a story's film is started | none |
| `feed_opened` | the RSS link in the footer is followed | none |
| `theme_changed` | the light/dark toggle is used | `theme` |

Never send text a visitor typed. Add a new event to `Events` in
`src/lib/analytics.ts`, to this table and to the privacy notice together, and
update the notice's date.

## Dashboard

```bash
node scripts/analytics/publish-dashboard.mjs --check
```

Runs every chart query and changes nothing.

```bash
node scripts/analytics/publish-dashboard.mjs
```

Runs the queries, then creates or updates **The Upside** dashboard
(https://eu.posthog.com/project/143426/dashboard/1219242). Charts are matched
by name; edits made in PostHog are overwritten on the next run.

It reads `POSTHOG_PERSONAL_API_KEY` from `.publish.vars` (gitignored; copy
`.publish.vars.example`) or the environment: a personal API key
(**Settings → User → Personal API keys**) limited to the Renku Website
project, with Dashboard: Write, Insight: Write, Query: Read and Project: Read.
The key previously.fyi uses works.

## Checking it

PostHog batches sends for a few seconds, and events can take several minutes
to show in queries. Query recent events with HogQL:
`SELECT timestamp, event, properties FROM events WHERE properties.surface = 'upside' ORDER BY timestamp DESC LIMIT 50`.
Local runs (`pnpm dev`, `pnpm preview`) send too, under `$host` `localhost:…`;
the dashboard leaves them out.

# Adding a story

This is the daily job: one new Markdown file in `content/stories`, committed to this repo. The site has no CMS. `pnpm check` is the gate. If the file does not match the schema, the check fails with the filename and the field.

Read the stories already in `content/stories` before writing. They are the pattern, including where they name a caveat.

## What this site is

The Upside picks the optimistic side on purpose, and says so. It reports AI put to a concrete good a non-specialist can see: a map of a cell, a lesson, a tool someone can use, a proof a mathematician can check. It exists because that upside rarely gets covered. It does not cover doom, even to rebut it. The about page is the full note. Do not add a story whose point is a risk, a loss, or a warning, and do not add an incremental product rollout that reads as a company promotion.

Optimistic does not mean impressed. If the system was slow, wrong some of the time, company-reported, a simulation, a creator's demo, or a proof other people are still reading, that sentence stays in the story body. A good thing with the boundary sanded off is an advertisement. The card summary is the exciting line. The caveat lives in what happened and why it matters.

## The lead

The homepage headline is not the newest file. Set it in `content/edition.json`:

```json
{ "lead": "alphafold-kinome" }
```

`lead` is a story slug. It must already exist and be published (`draft` and hidden samples fail `pnpm check`). Change this when the day's headline changes. Pick the story that best shows what AI can do. Do not lead with a company's internal headcount.

Do not invent a source, a handle, a quotation, a status id, or a number. If you have a post but not its exact words, link the status URL and omit `text`. Quote posts accurately. Link the critique when there is one.

## File

Create `content/stories/{slug}.md`.

- The filename is the URL: `/stories/{slug}`.
- Slug shape: lowercase words and hyphens, `a-clear-title.md`. No underscores, no capitals, no dates-only names.
- One story per file.
- `status: published` when it is ready. `draft` stays off the site and out of the browser bundle. `sample` is a design fixture and stays hidden while `includeSamples` is false in `site.config.ts`.

`date` is the day it is filed here (`YYYY-MM-DD`). `originalDate` is when the work was reported, if that day is different.

`category` is one of: `math`, `biology`, `physics`, `medicine`, `accessibility`, `creative`, `law`, `logistics`, `software`, `work`, `models`.

## The story itself

`summary` is the card hook and the big italic sentence on the story page. 40–360 characters. Say what is exciting, in plain words. Put the caveat in the story body. A teaser that leads with "not a paper" or "not available everywhere" reads as a disclaimer, not a story.

`whatHappened` and `whyItMatters` are the story. At least 80 characters each. Markdown is rendered (paragraphs and lists). Write for someone who does not work in the field. Name the people and the place. Say what was measured. Do not invent a number.

Anything after the closing `---` is optional notes. Most stories do not need it.

## Hero

Use a picture of the work: a figure from the research, a photo, or the product in use. A published story has to include `hero.image`. `pnpm check` rejects an empty hero.

- Never use a company logo, an app icon, or a wordmark. A giant mark should not fill the card. If the only image is a logo, do not use it.
- Prefer a still from the cited post or a figure from the research, not a branded title card.
- If the sources have no usable picture, draw a cover: a pattern or illustration with the headline, saved under `public/media/stories`, with `kind: generated`. A flat field color is not a hero.
- Save it at `public/media/stories/{slug}.jpg` (or `.png` / `.svg`) and set `hero.image` to `/media/stories/{slug}.jpg`.
- `alt`, `credit`, and `creditUrl` are required with an image. The reader should be able to see where the picture came from.
- `kind: photo` for a picture from the source. `kind: generated` only when the sources have no usable picture. Say that in the alt text. The one drawn cover in the set is `a-second-set-of-ears`.
- `focus` is `center`, `left`, or `top`. It only changes the crop.
- A local path has to exist or the check fails. An `https://` URL is allowed when you cannot store the file.
- `videoUrl` is optional and must be YouTube or Vimeo. `videoTitle` is required with it. Other hosts are rejected.

## Sources

At least one.

- `x` — `url` is `https://x.com/{handle}/status/{id}` or a profile URL (`https://x.com/{handle}` or `twitter.com`). `handle` is the username without `@`, 1–15 letters, numbers, or underscores. `text` is the post's own words and is allowed only on a status URL. `posted` is optional, `YYYY-MM-DD`.
- `paper` — a research paper. `title`, `url`, `author`, `publication`.
- `blog` — same required fields. Use it for a lab note or a university page.
- `other` — `title` and `url`. `author` and `publication` optional. Use it for a news report or a critique.

## People

`people` on a story are the accounts that story cites. Each entry needs `name`, `handle`, and `why` (40–320 characters, specific, not praise). Handles may not repeat inside one story. Only cite an account you have confirmed. Do not guess a handle from a person's name.

The People page and the people row on a field page do not read that list. They read `content/profiles.json` entries that opt in:

```json
"adalovelace": {
  "name": "Ada Lovelace",
  "handle": "adalovelace",
  "avatar": "/media/avatars/adalovelace.jpg",
  "categories": ["math"],
  "group": "lab-researchers",
  "why": "40–320 characters. Specific, not praise. Required when categories or group is set."
}
```

- `categories` is an array of field slugs (`math`, `biology`, and the rest). The first slug is the person's primary field. A field page shows three to six people, primary field first, then the longest notes. `/people` lists everyone in the field.
- `group` is optional. The only value today is `lab-researchers`: researchers at AI labs who share great work. They get their own section on `/people`.
- Omit `categories` and `group` for an avatar-only record. Those records are not listed, and an empty section is hidden.
- Do not invent people. Add a directory entry only when the editor has named that person.
- The check fails if the avatar file is missing, a category slug is unknown, `group` is not `lab-researchers`, or `why` is missing on a listed person.

A story can still cite someone who has no profile image. The story page shows a monogram. Save an avatar at `public/media/avatars/{handle}.jpg` when you have one, and key the profile by the lowercase handle.

## Before you commit

```bash
pnpm check
```

That typechecks, validates every story and avatar, and rebuilds the prerendered pages, the sitemap, and the RSS feed. Open the new URL with `pnpm dev` or `pnpm preview` and read the card, the italic sentence, and the sources as a tired reader would.

Do not change `site.config.ts` to make a story fit. Do not add a claim the source does not make.

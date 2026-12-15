# Adding a story

This is the daily job: one new Markdown file in `content/stories`, committed to this repo. The site has no CMS. `pnpm check` is the gate. If the file does not match the schema, the check fails with the filename and the field.

Read the stories already in `content/stories` before writing. They are the pattern, including where they name a caveat.

## What this paper is

The Upside is one-sided on purpose. It reports AI put to a concrete good a non-specialist can see: a map of a cell, a lesson, a tool someone can use, a proof a mathematician can check. It does not cover doom, even to rebut it. The about page explains that absence. Do not add a story whose point is a risk, a loss, or a warning.

Hopeful does not mean impressed. If the system was slow, wrong some of the time, company-reported, a simulation, a creator's demo, or a proof other people are still reading, that sentence stays in the story. A good thing with the boundary sanded off is an advertisement. Card summaries are short on purpose, and the caveat has to survive a two-line clamp.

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

`summary` is the card hook and the big italic sentence on the story page. 40–360 characters. Say what happened and the limit.

`whatHappened` and `whyItMatters` are the story. At least 80 characters each. Markdown is rendered (paragraphs and lists). Write for someone who does not work in the field. Name the people and the place. Say what was measured. Do not invent a number.

Anything after the closing `---` is optional notes. Most stories do not need it.

## Hero

Every story should have one picture.

- Prefer a still from the cited post or the announcement's own image.
- Save it at `public/media/stories/{slug}.jpg` (or `.png` / `.svg`) and set `hero.image` to `/media/stories/{slug}.jpg`.
- `alt`, `credit`, and `creditUrl` are required with an image. The reader should be able to see where the picture came from.
- `kind: photo` for a picture from the source. `kind: generated` only when the sources have no usable picture. Say that in the alt text. The one drawn cover in the edition is `a-second-set-of-ears`.
- `focus` is `center`, `left`, or `top`. It only changes the crop.
- A local path has to exist or the check fails. An `https://` URL is allowed when you cannot store the file.
- `videoUrl` is optional and must be YouTube or Vimeo. `videoTitle` is required with it. Other hosts are rejected.

## Sources

At least one.

- `x` — `url` is `https://x.com/{handle}/status/{id}` or a profile URL (`https://x.com/{handle}` or `twitter.com`). `handle` is the username without `@`, 1–15 letters, numbers, or underscores. `text` is the post's own words and is allowed only on a status URL. `posted` is optional, `YYYY-MM-DD`.
- `paper` — `title`, `url`, `author`, `publication`.
- `blog` — same fields as paper. Use it for a lab note or a university page.
- `other` — `title` and `url`. `author` and `publication` optional. Use it for a news report or a critique.

## People

`people` feeds `/people`. Each entry needs `name`, `handle`, and `why` (40–320 characters, specific, not praise). Handles may not repeat inside one story.

The page also lists an X source whose handle is not in `people`, with a generic "Cited from a post…" note. Write the note yourself when you can. Only cite an account you have confirmed. Do not guess a handle from a person's name.

If you have a profile image, add it to `content/profiles.json` under the lowercase handle and save the file at `public/media/avatars/{handle}.jpg`:

```json
"adalovelace": {
  "name": "Ada Lovelace",
  "handle": "adalovelace",
  "avatar": "/media/avatars/adalovelace.jpg"
}
```

The check fails if that file is missing. A missing profile is allowed; the page shows a monogram.

## Before you commit

```bash
pnpm check
```

That typechecks, validates every story and avatar, and rebuilds the prerendered pages, the sitemap, and the RSS feed. Open the new URL with `pnpm dev` or `pnpm preview` and read the card, the italic sentence, and the sources as a tired reader would.

Do not change `site.config.ts` to make a story fit. Do not add a claim the source does not make.

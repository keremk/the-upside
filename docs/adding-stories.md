# Adding a story

This is the daily job: one new Markdown file in `content/stories`, committed to this repo. The site has no CMS. `pnpm check` is the gate. If the file does not match the schema, the check fails with the filename and the field.

Read the stories already in `content/stories` before writing. They are the pattern, including where they name a caveat.

## What this site is

The Upside picks the optimistic side on purpose, and says so. It reports AI put to a concrete good a non-specialist can see: a map of a cell, a lesson, a tool someone can use, a proof a mathematician can check. It exists because that upside rarely gets covered. It does not cover doom, even to rebut it. The about page is the full note.

A story qualifies when a reader who does not work in AI would find it new, and there is something real behind it: a working demo with footage, a paper, a proof, released code or weights, a trial, or a deployment. It also needs at least one of real-world use, solid evidence, broad benefit, or a genuine capability jump.

Count these as qualifying. They are not reasons to leave a story out:

- A widely shared demo, when it shows a real capability with something to show for it: footage of the result, a method, numbers, or a repo. Popularity is not slop. Tell it as the capability, with the history that makes it new. Keep the demo's limits in the body: one person's test, not independently reproduced, and so on.
- A capability that some people read a privacy, security, or job angle into. That reading does not make it a doom story. Tell it from the capability side and do not lead with fear. Drop it only when the story's own point is the risk, for example a story about what attackers can now do.
- A story up to about six months old that the site has never covered. Freshness is measured against the site, not against today. Set `originalDate` to when the work came out. Do not add anything older than about six months.
- A proven negative or impossibility result. Settling a question is an advance, including "no algorithm can" and "this cannot be computed".
- A specialized computer science or information theory result, filed under Computer science, when it is verified (Lean or another formal check, code, or a paper) and can be told in plain words.
- A discovery in a field the site already covers. A second find shows a trend. Link the earlier story. Do not treat it as a duplicate.
- A first release in an area the site has never covered, or a release with a large measured improvement: a blind contest win, a large benchmark jump, a longer or better result people can see. That is not an incremental product rollout.

Do not add a story whose point is a risk, a loss, or a warning, and do not add an incremental product rollout that reads as a company promotion. Do not lead with a company's internal headcount or a minor version bump. Filmmaking and game development are their own fields: new models for film, tools, engines, agent workflows, and people pushing the craft. Do not add a one-shot post whose only content is that someone made a game with a new model.

What stays out:

- Slop: recycled hype threads, "this changes everything" takes with nothing to show, engagement-bait listicles, reposts of something the site already covered, and demos whose only content is the claim.
- Minor feature updates, maintenance releases, new countries or regions, price cuts, small version bumps with no measured gain, funding rounds, company headcounts, or internal usage stats.
- Doom coverage: stories whose point is job losses, cyberattacks, P(doom), data-centre backlash, or safety scares, even to rebut them.

Before you reject a candidate, check it against the qualifying list. If you still reject it, the reason has to be one of the items that stay out. "Viral", "older than today", "negative result", "similar topic", and "incremental" are not reasons on their own.

Optimistic does not mean impressed. If the system was slow, wrong some of the time, company-reported, a simulation, a creator's demo, or a proof other people are still reading, that sentence stays in the story body. A good thing with the boundary sanded off is an advertisement. The card summary is the exciting line. The caveat lives in what happened and why it matters.

## The lead

The homepage headline is not the newest file. Set it in `content/edition.json`:

```json
{ "lead": "alphafold-kinome" }
```

`lead` is a story slug. It must already exist and be on the site (a hidden sample fails `pnpm check`). Change this when the day's headline changes. Pick the story that best shows what AI can do. Do not lead with a company's internal headcount.

Do not invent a source, a handle, a quotation, a status id, or a number. If you have a post but not its exact words, link the status URL and omit `text`. Quote posts accurately. Link the critique when there is one.

## File

Create `content/stories/{slug}.md`.

- The filename is the URL: `/stories/{slug}`.
- Slug shape: lowercase words and hyphens, `a-clear-title.md`. No underscores, no capitals, no dates-only names.
- One story per file.
- `status: published`. That is the normal story. It is on the site, in the feed, and in the browser bundle as soon as it is in this folder. There is no draft status and no way to hide a story from readers by marking it draft. `sample` is a design fixture and stays hidden while `includeSamples` is false in `site.config.ts`.

`date` is the day it is filed here (`YYYY-MM-DD`). `originalDate` is when the work was reported, if that day is different.

`category` is one of: `math`, `biology`, `physics`, `astronomy`, `computer-science`, `medicine`, `accessibility`, `creative`, `filmmaking`, `gamedev`, `law`, `logistics`, `software`, `work`, `models`. The labels are Math, Biology, Physics, Astronomy, Computer science, Medicine, Accessibility, Creative tools, Filmmaking, Game development, Law, Logistics, Software, Work, and Model releases.

## The story itself

`summary` is the card hook and the big sentence under the headline on the story page and the lead. 40–360 characters. Say what is exciting, in plain words. Put the caveat in the story body. A teaser that leads with "not a paper" or "not available everywhere" reads as a disclaimer, not a story.

`whatHappened` and `whyItMatters` are the story. At least 80 characters each. Markdown is rendered (paragraphs and lists). Write for someone who does not work in the field. Name the people and the place. Say what was measured. Do not invent a number.

Anything after the closing `---` is optional notes. Most stories do not need it.

## Hero

Use a picture of the work: a figure from the research, a photo, or the product in use. A published story has to include `hero.image`. `pnpm check` rejects an empty hero.

- Never use a company logo, an app icon, or a wordmark. A giant mark should not fill the card. If the only image is a logo, do not use it.
- Prefer a still from the cited post or a figure from the research, not a branded title card.
- If the sources have no usable picture, draw a cover: a pattern or illustration with the headline, saved under `public/media/stories`, with `kind: generated`. A flat field color is not a hero.
- Save it at `public/media/stories/{slug}.jpg` (or `.png` / `.svg`) and set `hero.image` to `/media/stories/{slug}.jpg`.
- Save the largest copy the source offers, at least 1200 px wide where one exists: Google Discover shows large previews only from pictures that wide, and `pnpm validate` warns about a smaller hero on the newest day. Do not shrink it yourself: the build writes the smaller WebP copies pages use.
- `alt`, `credit`, and `creditUrl` are required with an image. The reader should be able to see where the picture came from.
- `kind: photo` for a picture from the source. `kind: generated` only when the sources have no usable picture. Say that in the alt text. The one drawn cover in the set is `a-second-set-of-ears`.
- When the story is the lead, the homepage shows the whole picture at 16:9 across the full width. Save the lead's hero at 16:9, with no border or frame built into the file: a light rim shows against the card.
- Pictures fill their frame and the edges that do not fit are cut off. That suits photos and drawn covers.
- `fit: contain` shows the whole picture instead, scaled down, with plain bands where it does not fill the frame. Use it when the picture is a page of a paper, a chart, a diagram, or code, so no text or panel is cut off. Leave it out for photos.
- `focus` is `center`, `left`, or `top`. It only changes the crop.
- On the story page the credit sits under the picture. On cards it sits on the picture, on one line, cut short if it is long. `creditAt` is `bottom` (the default) or `top`. Use `top` when the picture already has a caption along the bottom, so the card's credit does not cover it.
- A local path has to exist or the check fails. An `https://` URL is allowed when you cannot store the file.

### Video

When a source has a video of the work on YouTube, Vimeo, or X, add it. A reader should see at once that there is something to watch.

- Set `hero.videoUrl` and `hero.videoTitle`. That is all for YouTube and Vimeo: the story page puts a large play button and "Watch the video" on the hero picture, and the video plays there.
- `videoUrl` must be YouTube, Vimeo, or an X/Twitter status URL (`https://x.com/{handle}/status/{id}` or `twitter.com`). Other hosts are rejected. Prefer an official YouTube or Vimeo upload from the people behind the work (the lab, the author, the company). Use the X post only when that is where they published the footage and there is no matching official YouTube/Vimeo upload. Do not self-host their MP4. Do not use a repost or a reaction.
- For an X video, also set `hero.videoFileUrl` to the post's direct MP4 (usually on `video.twimg.com`). The story page then plays it in a native `<video>` that fills the same 16:9 hero as YouTube/Vimeo. The player loads that file through a same-origin Worker proxy (`/media/remote-video`) so the CDN does not 403 on a third-party Referer; the site does not store the MP4. Keep `videoUrl` as the status page so the caption can say "Watch on X". Optional `hero.videoFileUrlSmall` is a smaller MP4 listed as a second `<source>`. Without `videoFileUrl`, the page falls back to a centered X tweet embed.
- `videoTitle` shows under "Watch the video", so write it for the reader: what they will see and who it is from, in at most 70 characters. `pnpm check` rejects a longer one. Do not paste the upload's own title when it carries a series name, a channel name or capitals. "The robot on its board, in a short film from DFKI", not "ONE MORE AI - The Blind Skateboarder".
- The hero picture is the video's poster, so it has to suit the video. Prefer a still that shows the same thing the video shows. Do not save a picture with a play button, a player bar or a video length already in it: the page adds its own.
- Keep the subject clear of the bottom left of the picture, where the words sit. With `fit: contain` the play button is a bar under the picture instead, so a chart stays readable.
- Open the story in `pnpm dev`, press play, and check that the video starts. Some uploads do not allow playing on other sites. Leave those out of `videoUrl` and list the page under `sources`.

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

That typechecks, validates every story and avatar, and rebuilds the prerendered pages, the sitemap, and the RSS feed. Open the new URL with `pnpm dev` or `pnpm preview` and read the card, the summary, and the sources as a tired reader would.

Do not change `site.config.ts` to make a story fit. Do not add a claim the source does not make.

## Review

A daily pull request can carry a preview of the new stories for the editor to read on GitHub. See [review-artifact.md](review-artifact.md). That preview does not publish the site. Publishing stays on the maintainer's laptop.

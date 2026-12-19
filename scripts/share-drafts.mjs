#!/usr/bin/env node
// Drafts for sharing stories where their sources already are. Prints text only:
// it posts nothing and sends nothing. Copy what you want to use.
//
//   node scripts/share-drafts.mjs              stories filed on the newest day
//   node scripts/share-drafts.mjs 2026-12-18   stories filed on that day
//   node scripts/share-drafts.mjs --week       a weekly email: every story in /week
//
// Each daily draft is an X post under 280 characters (a link counts as 23),
// with the story link and the people named on the story, plus the source post
// to quote or reply to. The weekly email lists /week's stories with their summaries.
import { getSiteUrl, getCategory } from "../site.config.ts";
import { storiesThisWeek } from "../src/lib/digest.ts";
import { getVisibleStories } from "./load-stories.ts";

const X_LIMIT = 280;
const LINK_LENGTH = 23;
const site = getSiteUrl();
const stories = getVisibleStories();
const arg = process.argv[2];

if (stories.length === 0) {
  console.log("No stories on the site.");
  process.exit(0);
}

if (arg === "--week") {
  const week = storiesThisWeek(stories, undefined, true);
  console.log(`Subject: This week on The Upside: ${week.length} stories\n`);
  for (const story of week) {
    console.log(`${story.title}\n${story.summary}\n${site}/stories/${story.slug}\n`);
  }
  console.log(`All of this week: ${site}/week`);
  process.exit(0);
}

const day = arg ?? stories[0].date;
if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) {
  console.error("usage: node scripts/share-drafts.mjs [YYYY-MM-DD | --week]");
  process.exit(2);
}

const filed = stories.filter((story) => story.date === day);
if (filed.length === 0) console.log(`No stories filed on ${day}.`);

for (const story of filed) {
  const link = `${site}/stories/${story.slug}`;
  const handles = [...new Set(story.people.map((person) => `@${person.handle}`))];
  const sourcePost = story.sources.find((source) => source.type === "x" && /\/status\/\d+/.test(source.url));
  const credit = handles.length > 0 ? `\n\nWork by ${handles.join(" ")}` : "";
  const room = X_LIMIT - LINK_LENGTH - 2 - credit.length;
  const title = story.title.length > room ? `${story.title.slice(0, room - 1).trimEnd()}…` : story.title;
  const post = `${title}${credit}\n\n${link}`;
  const length = title.length + credit.length + 2 + LINK_LENGTH;

  console.log(`--- ${story.slug} (${getCategory(story.category)?.label ?? story.category}) · ${length}/${X_LIMIT}`);
  if (sourcePost) console.log(`Quote or reply to: ${sourcePost.url}`);
  console.log(`\n${post}\n`);
}

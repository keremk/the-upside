import assert from "node:assert/strict";
import { statSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import editionFile from "../content/edition.json" with { type: "json" };
import { bentoColumns, bentoRole } from "../src/lib/bento.ts";
import { storiesThisWeek, WEEK_HOME_CAP, weekWindow, splitEdition } from "../src/lib/digest.ts";
import { featureGroup, importanceScore, storyRank } from "../src/lib/rank.ts";
import { aggregatePeople } from "../src/lib/people.ts";
import { fieldPreview, labResearchers, profilesInCategory } from "../src/lib/profiles.ts";
import { buildRss } from "../src/lib/rss.ts";
import { editionSchema, heroSchema, profileSchema, storySchema, type Story } from "../src/lib/schema.ts";
import { addedOnForVisible, storyAddedOn, storyTimes } from "../scripts/added-on.ts";
import { changedUrls, indexNowKey, submit } from "../scripts/indexnow.mjs";
import { variantPath, variantWidths } from "../src/lib/image-widths.ts";
import { buildNewsSitemap, buildRobots, buildSitemap } from "../src/lib/seo.ts";
import { newest, storyStamp } from "../src/lib/story-dates.ts";
import { getVisibleStories, loadAllStories } from "../scripts/load-stories.ts";
import { latestEditionDate } from "../src/lib/edition-date.ts";
import { isListed } from "../src/lib/story-logic.ts";
import { isVideoFileUrl, remoteVideoPlayerPath, toEmbedUrl, videoSite } from "../src/lib/video.ts";
import { categorySlugs, fieldGroups, getSiteUrl, siteConfig } from "../site.config.ts";
import { contentWatchFiles } from "../vite.content.ts";

describe("site config", () => {
  it("keeps the publication name and domain in one place", () => {
    assert.equal(siteConfig.name, "The Upside");
    assert.equal(siteConfig.domain, "readtheupside.com");
    assert.equal(getSiteUrl(), "https://readtheupside.com");
    assert.equal(siteConfig.includeSamples, false);
  });
});

describe("stories", () => {
  const stories = loadAllStories();

  it("loads the researched edition", () => {
    const published = stories.filter((story) => story.status === "published");
    assert.equal(published.length, 210);
    assert.equal(stories.some((story) => story.slug === "a-gemini-agent-rolls-out"), false);
    assert.ok(stories.every((story) => story.sources.length >= 1));
    assert.ok(stories.every((story) => story.status !== "published" || Boolean(story.hero?.image)));
    assert.ok(stories.every((story) => !story.hero?.image || (story.hero.credit && story.hero.creditUrl)));
    assert.ok(stories.some((story) => story.sources.some((source) => source.type === "x" && source.text)));
    assert.ok(stories.some((story) => story.people.length > 0));
  });

  it("uses the editor's published lead", () => {
    const parsed = editionSchema.parse(editionFile);
    const visible = getVisibleStories();
    assert.ok(visible.some((story) => story.slug === parsed.lead && story.status === "published"));
  });

  it("lists published stories and can hide samples", () => {
    assert.equal(isListed("published", false), true);
    assert.equal(isListed("sample", true), true);
    assert.equal(isListed("sample", false), false);
    const visible = getVisibleStories();
    assert.deepEqual(
      visible.map((story) => story.slug),
      stories.filter((story) => isListed(story.status, siteConfig.includeSamples)).map((story) => story.slug),
    );
    for (const slug of [
      "hash-tables-need-randomness",
      "beal-conjecture-ai-proof",
      "gemini-speeds-up-science-software",
      "gemini-designs-rubisco-enzymes",
      "shredded-documents-reassembled",
      "passive-quantum-memory-3d",
      "network-capacity-uncomputable",
      "probable-black-hole-gaia",
      "nucleo-rna-structures",
      "one-person-ai-short-grand-prix",
      "ai-features-festival-and-cinema",
      "talos-engine-for-agents",
      "agents-drive-unreal-and-blender",
      "shader-skills-and-fframes",
    ]) {
      assert.equal(visible.some((story) => story.slug === slug && story.status === "published"), true, slug);
    }
    assert.ok(visible.filter((story) => story.category === "gamedev").length >= 3);
  });

  it("rejects a published story with an empty hero", () => {
    const result = storySchema.safeParse({
      title: "A title that is long enough",
      date: "2026-12-15",
      status: "published",
      category: "math",
      summary: "A summary that is definitely long enough to pass the minimum length check.",
      whatHappened: "What happened, written out in enough detail that a reader could follow it without a glossary.",
      whyItMatters: "Why it matters, written for someone who does not work in the field and still wants the point.",
      sources: [{ type: "other", title: "A source", url: "https://example.com/story" }],
    });
    assert.equal(result.success, false);
  });

  it("lets a sample omit a hero image and rejects a removed draft status", () => {
    const sample = storySchema.safeParse({
      title: "A title that is long enough",
      date: "2026-12-15",
      status: "sample",
      category: "math",
      summary: "A summary that is definitely long enough to pass the minimum length check.",
      whatHappened: "What happened, written out in enough detail that a reader could follow it without a glossary.",
      whyItMatters: "Why it matters, written for someone who does not work in the field and still wants the point.",
      sources: [{ type: "other", title: "A source", url: "https://example.com/story" }],
    });
    assert.equal(sample.success, true);
    const draft = storySchema.safeParse({
      title: "A title that is long enough",
      date: "2026-12-15",
      status: "draft",
      category: "math",
      summary: "A summary that is definitely long enough to pass the minimum length check.",
      whatHappened: "What happened, written out in enough detail that a reader could follow it without a glossary.",
      whyItMatters: "Why it matters, written for someone who does not work in the field and still wants the point.",
      sources: [{ type: "other", title: "A source", url: "https://example.com/story" }],
    });
    assert.equal(draft.success, false);
  });

  it("rejects a story with no sources", () => {
    const result = storySchema.safeParse({
      title: "A title that is long enough",
      date: "2026-12-15",
      status: "published",
      category: "math",
      summary: "A summary that is definitely long enough to pass the minimum length check.",
      whatHappened: "What happened, written out in enough detail that a reader could follow it without a glossary.",
      whyItMatters: "Why it matters, written for someone who does not work in the field and still wants the point.",
      sources: [],
    });
    assert.equal(result.success, false);
  });
});

describe("week bento", () => {
  function fills(count: number): boolean {
    const occupied: boolean[][] = [];
    const ensure = (row: number) => {
      while (occupied.length <= row) occupied.push(Array.from({ length: 12 }, () => false));
    };
    const free = (row: number, column: number, width: number, height: number) => {
      if (column + width > 12) return false;
      for (let y = 0; y < height; y += 1) {
        ensure(row + y);
        for (let x = 0; x < width; x += 1) {
          if (occupied[row + y]?.[column + x]) return false;
        }
      }
      return true;
    };
    for (let index = 0; index < count; index += 1) {
      const role = bentoRole(index, count);
      const width = bentoColumns(role);
      const height = role === "feature" ? 2 : 1;
      let placed = false;
      for (let row = 0; !placed; row += 1) {
        ensure(row);
        for (let column = 0; column < 12; column += 1) {
          if (!free(row, column, width, height)) continue;
          for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) occupied[row + y]![column + x] = true;
          }
          placed = true;
          break;
        }
      }
    }
    return occupied.every((row) => row.every(Boolean));
  }

  it("fills every 12-column row for the counts a week can hold", () => {
    for (let count = 1; count <= 18; count += 1) assert.equal(fills(count), true, `count ${count}`);
  });
});

describe("digest", () => {
  it("anchors the week on the newest story and keeps older pieces", () => {
    const edition = splitEdition([
      { slug: "new", date: "2026-12-15" },
      { slug: "mid", date: "2026-12-12" },
      { slug: "old", date: "2026-01-01" },
    ]);
    assert.equal(edition.lead?.slug, "new");
    assert.deepEqual(edition.window, weekWindow("2026-12-15"));
    assert.deepEqual(
      edition.days.map((day) => day.items.map((item) => item.slug)),
      [["mid"]],
    );
    assert.equal(edition.earlier[0]?.slug, "old");
  });

  it("uses an editor lead that is not the newest story", () => {
    const edition = splitEdition(
      [
        { slug: "new", date: "2026-12-15" },
        { slug: "mid", date: "2026-12-12" },
        { slug: "old", date: "2026-01-01" },
      ],
      "old",
    );
    assert.equal(edition.lead?.slug, "old");
    assert.deepEqual(edition.window, weekWindow("2026-12-15"));
    assert.deepEqual(
      edition.days.flatMap((day) => day.items.map((item) => item.slug)),
      ["new", "mid"],
    );
    assert.equal(edition.earlier.length, 0);
  });
});

function fixture(overrides: Partial<Story> & Pick<Story, "slug">): Story {
  return {
    title: "A title that is long enough",
    date: "2026-12-16",
    status: "published",
    category: "math",
    summary: "A summary that is definitely long enough to pass the minimum.",
    whatHappened: "What happened, written out in enough detail that a reader could follow it.",
    whyItMatters: "Why it matters, written for someone who does not work in the field at all.",
    sources: [{ type: "other", title: "A source", url: "https://example.com/story" }],
    people: [],
    body: "",
    ...overrides,
  };
}

describe("homepage", () => {
  it("puts every category in exactly one group", () => {
    const seen = fieldGroups.flatMap((group) => [...group.slugs]);
    assert.deepEqual([...seen].sort(), [...categorySlugs].sort());
    assert.equal(new Set(seen).size, seen.length);
  });

  it("caps This week at 15 and keeps a full newest-first list", () => {
    const visible = getVisibleStories();
    const home = storiesThisWeek(visible, "alphafold-kinome", false);
    const all = storiesThisWeek(visible, "alphafold-kinome", true);
    assert.ok(home.length > WEEK_HOME_CAP);
    assert.equal(home.slice(0, WEEK_HOME_CAP).length, WEEK_HOME_CAP);
    assert.equal(home.some((story) => story.slug === "alphafold-kinome"), false);
    // Filed 2026-12-10, outside the seven days ending on the newest story (2027-01-02).
    assert.equal(all.some((story) => story.slug === "alphafold-kinome"), false);
    for (let index = 1; index < all.length; index += 1) {
      assert.ok(all[index - 1].date >= all[index].date);
    }
    assert.equal(home[0]?.date, "2027-01-02");

    // A lead filed inside the week: left out of the homepage list, still on /week.
    const { start } = weekWindow(visible[0].date);
    const inWeekLead = visible.find((story) => story.date >= start && story.date < visible[0].date);
    assert.ok(inWeekLead, "expected a story filed earlier in the week");
    const homeWithLead = storiesThisWeek(visible, inWeekLead.slug, false);
    const weekWithLead = storiesThisWeek(visible, inWeekLead.slug, true);
    assert.equal(homeWithLead.some((story) => story.slug === inWeekLead.slug), false);
    assert.equal(weekWithLead.some((story) => story.slug === inWeekLead.slug), true);
  });

  it("features every field in a group and lets a new story outrank an old paper", () => {
    const visible = getVisibleStories();
    const newest = visible[0]?.date ?? "2026-12-16";
    for (const group of fieldGroups) {
      const featured = featureGroup(visible, group.slugs, newest, 8, "alphafold-kinome");
      const present = new Set(
        visible
          .filter((story) => group.slugs.includes(story.category) && story.slug !== "alphafold-kinome")
          .map((story) => story.category),
      );
      for (const slug of present) {
        assert.equal(featured.some((story) => story.category === slug), true, `${group.id}:${slug}`);
      }
      assert.ok(featured.length <= 8);
    }

    const paper = fixture({
      slug: "recent-paper",
      date: "2026-12-13",
      sources: [
        { type: "paper", title: "A paper", url: "https://example.com/p", author: "A. Person", publication: "arXiv" },
      ],
    });
    const oldPaper = fixture({
      slug: "old-paper",
      date: "2026-11-01",
      sources: [
        { type: "paper", title: "A paper", url: "https://example.com/p", author: "A. Person", publication: "arXiv" },
      ],
    });
    const thin = fixture({ slug: "thin-today", date: "2026-12-16" });
    assert.ok(storyRank(paper, "2026-12-16") > storyRank(thin, "2026-12-16"));
    assert.ok(storyRank(thin, "2026-12-16") > storyRank(oldPaper, "2026-12-16"));
    assert.ok(importanceScore(paper) > importanceScore(thin));

    // New stories lead the carousel even when an older one ranks higher.
    const row = featureGroup([paper, thin], [thin.category], "2026-12-16");
    assert.deepEqual(row.map((story) => story.slug), ["thin-today", "recent-paper"]);
  });
});

describe("profiles", () => {
  it("requires a why when a profile is placed in the directory", () => {
    const listed = profileSchema.safeParse({
      name: "Ada Lovelace",
      handle: "adalovelace",
      avatar: "/media/avatars/adalovelace.jpg",
      categories: ["math"],
      group: "lab-researchers",
      why: "Writes the notes this field actually uses, with the sources attached.",
    });
    assert.equal(listed.success, true);

    const missingWhy = profileSchema.safeParse({
      name: "Ada Lovelace",
      handle: "adalovelace",
      avatar: "/media/avatars/adalovelace.jpg",
      categories: ["math"],
    });
    assert.equal(missingWhy.success, false);

    const badGroup = profileSchema.safeParse({
      name: "Ada Lovelace",
      handle: "adalovelace",
      avatar: "/media/avatars/adalovelace.jpg",
      group: "celebrities",
      why: "Writes the notes this field actually uses, with the sources attached.",
    });
    assert.equal(badGroup.success, false);
  });

  it("lists the verified directory without research fields", () => {
    const math = profilesInCategory("math");
    assert.ok(math.some((person) => person.handle.toLowerCase() === "stevenstrogatz"));
    const preview = fieldPreview("math");
    assert.ok(preview.length >= 3 && preview.length <= 6);
    assert.equal(preview[0]?.categories?.[0], "math");
    assert.equal(labResearchers().length, 24);
    for (const person of [...math, ...labResearchers()]) {
      assert.equal("source" in person, false);
      assert.ok(person.why && person.why.length >= 40);
      assert.ok(person.avatar.startsWith("/media/avatars/"));
    }
  });
});

describe("people", () => {
  it("dedupes handles and keeps every citing story", () => {
    const people = aggregatePeople(loadAllStories());
    const handles = people.map((person) => person.handle.toLowerCase());
    assert.equal(new Set(handles).size, handles.length);
    const lab = people.find((person) => person.handle.toLowerCase() === "googledeepmind");
    assert.ok(lab);
    assert.ok(lab.stories.length >= 2);
    assert.ok(people.some((person) => person.handle === "thesteveway"));
    assert.ok(people.some((person) => person.handle === "astro_nolan"));
  });
});

describe("dev content watch", () => {
  it("watches story files and not the stories directory", () => {
    const files = contentWatchFiles();
    assert.ok(files.length > 14);
    assert.ok(files.every((file) => statSync(file).isFile()));
    assert.equal(files.some((file) => file.endsWith(`${path.sep}content${path.sep}stories`)), false);
    assert.ok(files.some((file) => file.endsWith(`${path.sep}edition.json`)));
    assert.ok(files.some((file) => file.endsWith(`${path.sep}alphafold-kinome.md`)));
  });
});

describe("header date", () => {
  it("follows a story filed later than anything already listed", () => {
    assert.equal(
      latestEditionDate([
        { slug: "current", date: "2026-12-15" },
        { slug: "newer", date: "2026-12-16" },
      ]),
      "2026-12-16",
    );
  });

  it("follows the day an older story was added", () => {
    assert.equal(
      latestEditionDate(
        [
          { slug: "backfill", date: "2026-10-21" },
          { slug: "current", date: "2026-12-15" },
        ],
        new Map([
          ["backfill", "2026-12-20"],
          ["current", "2026-12-15"],
        ]),
      ),
      "2026-12-20",
    );
  });

  it("leaves drafts out when they are not in the visible list", () => {
    const added = new Map([
      ["current", "2026-12-15"],
      ["draft", "2026-12-16"],
    ]);
    assert.equal(latestEditionDate([{ slug: "current", date: "2026-12-15" }], added), "2026-12-15");
  });

  it("is empty when nothing is listed", () => {
    assert.equal(latestEditionDate([]), null);
  });

  it("reads add days from git and keeps the header on visible stories", () => {
    const added = storyAddedOn();
    assert.ok(added);
    assert.equal(added.get("forty-three-thousand-agents"), "2026-12-15");

    const visible = getVisibleStories();
    const header = latestEditionDate(visible, addedOnForVisible(visible));
    assert.equal(typeof header, "string");
    for (const story of visible) {
      assert.ok(header && story.date <= header);
      const joinedOn = added.get(story.slug);
      if (joinedOn) assert.ok(header && joinedOn <= header);
    }
  });
});

describe("video embeds", () => {
  it("allows YouTube, Vimeo, and X posts and rejects everything else", () => {
    assert.equal(
      toEmbedUrl("https://www.youtube.com/watch?v=gg7WjuFs8F4"),
      "https://www.youtube-nocookie.com/embed/gg7WjuFs8F4",
    );
    assert.equal(toEmbedUrl("https://youtu.be/gg7WjuFs8F4"), "https://www.youtube-nocookie.com/embed/gg7WjuFs8F4");
    assert.equal(toEmbedUrl("https://vimeo.com/123456"), "https://player.vimeo.com/video/123456");
    assert.equal(
      toEmbedUrl("https://x.com/Tesla/status/2138675713834365309"),
      "https://platform.twitter.com/embed/Tweet.html?id=2138675713834365309",
    );
    assert.equal(
      toEmbedUrl("https://twitter.com/Tesla/status/2138675713834365309?s=20"),
      "https://platform.twitter.com/embed/Tweet.html?id=2138675713834365309",
    );
    assert.equal(toEmbedUrl("https://x.com/Tesla"), null);
    assert.equal(toEmbedUrl("https://example.com/watch?v=gg7WjuFs8F4"), null);
    assert.equal(toEmbedUrl("javascript:alert(1)"), null);
  });

  it("names the site a video is on", () => {
    assert.equal(videoSite("https://youtu.be/gg7WjuFs8F4"), "YouTube");
    assert.equal(videoSite("https://vimeo.com/123456"), "Vimeo");
    assert.equal(videoSite("https://x.com/Tesla/status/2138675713834365309"), "X");
  });

  it("rejects a video title too long for the hero picture", () => {
    const video = { videoUrl: "https://vimeo.com/123456" };
    assert.equal(heroSchema.safeParse({ ...video, videoTitle: "a".repeat(70) }).success, true);
    assert.equal(heroSchema.safeParse({ ...video, videoTitle: "a".repeat(71) }).success, false);
    assert.equal(
      heroSchema.safeParse({
        videoUrl: "https://x.com/Tesla/status/2138675713834365309",
        videoTitle: "Optimus Gen 3 from Tesla, running on its own cameras",
      }).success,
      true,
    );
  });

  it("accepts a direct X MP4 with the status URL, and rejects a lone file URL", () => {
    const mp4 =
      "https://video.twimg.com/amplify_video/2138675508095152128/vid/avc1/1920x1080/a3c8HObX6DW43DIT.mp4";
    const small =
      "https://video.twimg.com/amplify_video/2138675508095152128/vid/avc1/1280x720/AqYx1RqaBKMc_JcW.mp4";
    assert.equal(isVideoFileUrl(mp4), true);
    assert.equal(isVideoFileUrl(small), true);
    assert.equal(isVideoFileUrl("https://example.com/clip.mp4"), true);
    assert.equal(isVideoFileUrl("https://example.com/page"), false);
    assert.equal(
      heroSchema.safeParse({
        videoUrl: "https://x.com/Tesla/status/2138675713834365309",
        videoTitle: "Optimus Gen 3 from Tesla, running on its own cameras",
        videoFileUrl: mp4,
        videoFileUrlSmall: small,
      }).success,
      true,
    );
    assert.equal(heroSchema.safeParse({ videoFileUrl: mp4, videoTitle: "Needs a page URL" }).success, false);
  });

  it("builds a same-origin proxy path for X CDN files", () => {
    const mp4 =
      "https://video.twimg.com/amplify_video/2138675508095152128/vid/avc1/1920x1080/a3c8HObX6DW43DIT.mp4";
    assert.equal(
      remoteVideoPlayerPath(mp4),
      `/media/remote-video?u=${encodeURIComponent(mp4)}`,
    );
  });
});

describe("rss", () => {
  it("escapes titles and marks samples", () => {
    const xml = buildRss(
      [
        {
          ...loadAllStories()[0],
          status: "sample",
          title: "Tom & Jerry <draft>",
          summary: 'A "quote"',
        },
      ],
      "https://example.com",
    );
    assert.match(xml, /\[Sample\] Tom &amp; Jerry &lt;draft&gt;/);
    assert.match(xml, /A &quot;quote&quot;/);
    assert.match(xml, /https:\/\/example.com\/stories\//);
  });
});

describe("search dates", () => {
  it("dates a story by its filing, not by when the work was reported", () => {
    assert.deepEqual(storyStamp("2026-12-18"), { published: "2026-12-18", modified: "2026-12-18" });
    assert.deepEqual(
      storyStamp("2026-12-18", { added: "2026-12-18T09:12:00+00:00", changed: "2026-12-19T10:00:00+00:00" }),
      { published: "2026-12-18T09:12:00+00:00", modified: "2026-12-19T10:00:00+00:00" },
    );
    // A file added on another day than its filing date keeps the filing day.
    assert.equal(storyStamp("2026-12-18", { added: "2026-12-15T09:00:00Z" }).published, "2026-12-18");
    // A change can never date before publication.
    assert.equal(storyStamp("2026-12-18", { changed: "2026-12-10T09:00:00Z" }).modified, "2026-12-18");
    assert.equal(newest(["2026-12-01", undefined, "2026-12-19T08:00:00Z", "2026-12-18"]), "2026-12-19T08:00:00Z");
  });

  it("knows when each story file was added and changed", () => {
    const times = storyTimes();
    const known = [...times.values()].filter((entry) => entry.added && entry.changed);
    assert.ok(known.length > 0);
    assert.ok(known.every((entry) => Date.parse(entry.changed!) >= Date.parse(entry.added!)));
  });
});

describe("image copies", () => {
  it("lists widths no wider than the original", () => {
    assert.deepEqual(variantWidths("/media/stories/a.jpg", 1564), [480, 800, 1200, 1564]);
    assert.deepEqual(variantWidths("/media/stories/a.png", 3581), [480, 800, 1200, 1600]);
    assert.deepEqual(variantWidths("/media/stories/a.jpg", 640), [480, 640]);
    assert.deepEqual(variantWidths("/media/avatars/a.jpg", 256), [96, 192]);
    assert.deepEqual(variantWidths("/media/avatars/a.jpg", 64), [64]);
    assert.deepEqual(variantWidths("/media/stories/a.svg", 1200), []);
    assert.deepEqual(variantWidths("https://example.com/a.jpg", 1200), []);
  });

  it("names copies by width", () => {
    assert.equal(variantPath("/media/stories/a-b.jpeg", 480), "/media/_w/480/stories/a-b.webp");
    assert.equal(variantPath("/media/avatars/x.png", 96), "/media/_w/96/avatars/x.webp");
  });
});

describe("sitemaps", () => {
  const stories = loadAllStories().filter((story) => story.status === "published");

  it("dates each page by its last change", () => {
    const [first] = stories;
    const xml = buildSitemap([first], () => ({ published: "2026-12-18", modified: "2026-12-19T10:00:00Z" }));
    assert.match(xml, new RegExp(`/stories/${first.slug}</loc>\\s*<lastmod>2026-12-19T10:00:00Z</lastmod>`));
    assert.match(xml, new RegExp(`/field/${first.category}</loc>\\s*<lastmod>2026-12-19T10:00:00Z</lastmod>`));
    assert.match(xml, /\/about<\/loc>\s*<\/url>/);
  });

  it("lists only the last two days in the news sitemap", () => {
    const [fresh, old] = stories;
    const stamps = new Map([
      [fresh.slug, { published: "2026-12-19T08:00:00Z", modified: "2026-12-19T08:00:00Z" }],
      [old.slug, { published: "2026-12-10T08:00:00Z", modified: "2026-12-10T08:00:00Z" }],
    ]);
    const xml = buildNewsSitemap([fresh, old], (story) => stamps.get(story.slug)!, new Date("2026-12-19T12:00:00Z"));
    assert.match(xml, new RegExp(`/stories/${fresh.slug}<`));
    assert.doesNotMatch(xml, new RegExp(`/stories/${old.slug}<`));
    assert.match(xml, /<news:name>The Upside<\/news:name>/);
    assert.match(xml, /<news:publication_date>2026-12-19T08:00:00Z<\/news:publication_date>/);
  });

  it("names both sitemaps in robots.txt", () => {
    assert.match(buildRobots(), /Sitemap: https:\/\/readtheupside.com\/sitemap.xml/);
    assert.match(buildRobots(), /Sitemap: https:\/\/readtheupside.com\/news-sitemap.xml/);
  });
});

describe("indexnow", () => {
  const map = (rows: [string, string][]) =>
    `<urlset>${rows.map(([u, d]) => `<url><loc>${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`).join("")}</urlset>`;

  it("submits only new, changed and removed pages", () => {
    const before = map([["https://x.test/same", "2026-12-01"], ["https://x.test/edited", "2026-12-01"], ["https://x.test/gone", "2026-12-01"]]);
    const after = map([["https://x.test/same", "2026-12-01"], ["https://x.test/edited", "2026-12-18"], ["https://x.test/new", "2026-12-18"]]);
    assert.deepEqual(changedUrls(before, after).sort(), ["https://x.test/edited", "https://x.test/gone", "https://x.test/new"]);
    assert.deepEqual(changedUrls(after, after), []);
  });

  it("has a key file whose content is its name", () => {
    assert.match(indexNowKey(path.join(process.cwd(), "public")) ?? "", /^[a-f0-9]{32}$/);
  });

  it("reports the response without throwing", async () => {
    const ok = (async () => ({ status: 202, headers: new Headers() })) as unknown as typeof fetch;
    assert.match((await submit(["https://readtheupside.com/a"], "k".repeat(32), ok))[0], /HTTP 202/);
    const down = (async () => {
      throw new Error("offline");
    }) as unknown as typeof fetch;
    assert.match((await submit(["https://readtheupside.com/a"], "k".repeat(32), down))[0], /not sent \(offline\)/);
  });
});

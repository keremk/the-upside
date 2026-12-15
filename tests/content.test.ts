import assert from "node:assert/strict";
import { describe, it } from "node:test";
import editionFile from "../content/edition.json" with { type: "json" };
import { weekWindow, splitEdition } from "../src/lib/digest.ts";
import { aggregatePeople } from "../src/lib/people.ts";
import { buildRss } from "../src/lib/rss.ts";
import { editionSchema, profileSchema, storySchema } from "../src/lib/schema.ts";
import { getVisibleStories, loadAllStories } from "../scripts/load-stories.ts";
import { isListed } from "../src/lib/story-logic.ts";
import { toEmbedUrl } from "../src/lib/video.ts";
import { getSiteUrl, siteConfig } from "../site.config.ts";

describe("site config", () => {
  it("keeps the publication name and domain in one place", () => {
    assert.equal(siteConfig.name, "The Upside");
    assert.equal(siteConfig.domain, "theupside.ai");
    assert.equal(getSiteUrl(), "https://theupside.ai");
    assert.equal(siteConfig.includeSamples, false);
  });
});

describe("stories", () => {
  const stories = loadAllStories();

  it("loads the researched edition", () => {
    assert.equal(stories.length, 17);
    assert.equal(stories.some((story) => story.slug === "a-gemini-agent-rolls-out"), false);
    assert.ok(stories.every((story) => story.status === "published"));
    assert.ok(stories.every((story) => story.sources.length >= 1));
    assert.ok(stories.every((story) => !story.hero?.image || (story.hero.credit && story.hero.creditUrl)));
    assert.ok(stories.some((story) => story.sources.some((source) => source.type === "x" && source.text)));
    assert.ok(stories.some((story) => story.people.length > 0));
  });

  it("uses the editor's published lead", () => {
    const parsed = editionSchema.parse(editionFile);
    const visible = getVisibleStories();
    assert.ok(visible.some((story) => story.slug === parsed.lead && story.status === "published"));
  });

  it("hides drafts and can hide samples", () => {
    assert.equal(isListed("published", false), true);
    assert.equal(isListed("sample", true), true);
    assert.equal(isListed("sample", false), false);
    assert.equal(isListed("draft", true), false);
    assert.deepEqual(
      getVisibleStories().map((story) => story.slug),
      stories.map((story) => story.slug),
    );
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

describe("video embeds", () => {
  it("allows YouTube and Vimeo and rejects everything else", () => {
    assert.equal(
      toEmbedUrl("https://www.youtube.com/watch?v=gg7WjuFs8F4"),
      "https://www.youtube-nocookie.com/embed/gg7WjuFs8F4",
    );
    assert.equal(toEmbedUrl("https://youtu.be/gg7WjuFs8F4"), "https://www.youtube-nocookie.com/embed/gg7WjuFs8F4");
    assert.equal(toEmbedUrl("https://vimeo.com/123456"), "https://player.vimeo.com/video/123456");
    assert.equal(toEmbedUrl("https://example.com/watch?v=gg7WjuFs8F4"), null);
    assert.equal(toEmbedUrl("javascript:alert(1)"), null);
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

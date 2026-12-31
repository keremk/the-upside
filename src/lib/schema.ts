import { z } from "zod";
import { categorySlugs } from "../../site.config.ts";
import { isVideoFileUrl, toEmbedUrl } from "./video.ts";

const isoDate = z.preprocess((value) => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return value;
}, z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"));

const handle = z
  .string()
  .regex(/^[A-Za-z0-9_]{1,15}$/, "X handle without the @, 1–15 letters, numbers, or underscores");

const xSource = z
  .strictObject({
    type: z.literal("x"),
    url: z.string().url(),
    name: z.string().min(1),
    handle,
    text: z.string().min(1).optional(),
    posted: isoDate.optional(),
  })
  .refine(
    (source) => {
      const status = /\/status\/\d+/.test(source.url);
      const profile = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/?$/.test(source.url);
      if (source.text) return status;
      return status || profile;
    },
    {
      message:
        "An X source must be a post URL (/status/id) or a profile URL. Text is allowed only on a post URL.",
    },
  );

const paperSource = z.strictObject({
  type: z.literal("paper"),
  title: z.string().min(1),
  url: z.string().url(),
  author: z.string().min(1),
  publication: z.string().min(1),
});

const blogSource = z.strictObject({
  type: z.literal("blog"),
  title: z.string().min(1),
  url: z.string().url(),
  author: z.string().min(1),
  publication: z.string().min(1),
});

const otherSource = z.strictObject({
  type: z.literal("other"),
  title: z.string().min(1),
  url: z.string().url(),
  author: z.string().min(1).optional(),
  publication: z.string().min(1).optional(),
});

export const sourceSchema = z.discriminatedUnion("type", [
  xSource,
  paperSource,
  blogSource,
  otherSource,
]);

export const personSchema = z.strictObject({
  name: z.string().min(1),
  handle,
  why: z.string().min(40).max(320),
});

export const profileGroups = ["lab-researchers"] as const;

/** Avatar lookup, plus an optional directory entry. Omit categories and group for an avatar-only record. */
export const profileSchema = z
  .strictObject({
    name: z.string().min(1),
    handle,
    avatar: z.string().regex(/^\//, "avatar must be a site path starting with /"),
    categories: z.array(z.enum(categorySlugs)).min(1).optional(),
    group: z.enum(profileGroups).optional(),
    why: z.string().min(40).max(320).optional(),
  })
  .superRefine((profile, ctx) => {
    if (profile.categories) {
      const seen = new Set<string>();
      profile.categories.forEach((category, index) => {
        if (seen.has(category)) {
          ctx.addIssue({
            code: "custom",
            message: `Duplicate category ${category}`,
            path: ["categories", index],
          });
        }
        seen.add(category);
      });
    }
    const listed = Boolean(profile.categories?.length || profile.group);
    if (listed && !profile.why) {
      ctx.addIssue({
        code: "custom",
        message: "why is required when categories or group is set",
        path: ["why"],
      });
    }
  });

export const editionSchema = z.strictObject({
  lead: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "lead must be a story slug"),
});

export const heroSchema = z
  .strictObject({
    image: z.string().min(1).optional(),
    alt: z.string().min(1).optional(),
    caption: z.string().min(1).optional(),
    credit: z.string().min(1).optional(),
    creditUrl: z.string().url().optional(),
    creditAt: z.enum(["top", "bottom"]).optional(),
    kind: z.enum(["photo", "generated"]).optional(),
    focus: z.enum(["center", "left", "top"]).optional(),
    /** "contain" shows the whole picture, scaled down, for a page of a paper, a chart or code. */
    fit: z.enum(["cover", "contain"]).optional(),
    videoUrl: z.string().url().optional(),
    /** Shown on the hero under "Watch the video", so it has to be short. */
    videoTitle: z.string().min(1).max(70).optional(),
    /**
     * Direct MP4 (or similar) for a native <video> player. Prefer this for X posts
     * so the film fills the hero; keep videoUrl as the post page for "Watch on X".
     */
    videoFileUrl: z.string().url().optional(),
    /** Optional smaller MP4 listed after videoFileUrl as a <source> fallback. */
    videoFileUrlSmall: z.string().url().optional(),
  })
  .refine((hero) => Boolean(hero.image || hero.videoUrl), {
    message: "Add an image, a videoUrl, or omit hero",
  })
  .refine((hero) => !hero.image || Boolean(hero.alt), {
    message: "hero.alt is required when hero.image is set",
  })
  .refine(
    (hero) => !hero.image || hero.image.startsWith("/") || hero.image.startsWith("https://"),
    { message: "hero.image must be a site path starting with / or an https URL" },
  )
  .refine((hero) => !hero.videoUrl || Boolean(hero.videoTitle), {
    message: "hero.videoTitle is required with hero.videoUrl",
  })
  .refine((hero) => !hero.videoUrl || Boolean(toEmbedUrl(hero.videoUrl)), {
    message: "hero.videoUrl must be a YouTube, Vimeo, or X post link",
  })
  .refine((hero) => !hero.videoFileUrl || Boolean(hero.videoUrl), {
    message: "hero.videoFileUrl needs hero.videoUrl (the page to link under the player)",
  })
  .refine((hero) => !hero.videoFileUrl || isVideoFileUrl(hero.videoFileUrl), {
    message: "hero.videoFileUrl must be an https MP4/WebM on video.twimg.com or ending in a video extension",
  })
  .refine((hero) => !hero.videoFileUrlSmall || Boolean(hero.videoFileUrl), {
    message: "hero.videoFileUrlSmall needs hero.videoFileUrl",
  })
  .refine((hero) => !hero.videoFileUrlSmall || isVideoFileUrl(hero.videoFileUrlSmall), {
    message: "hero.videoFileUrlSmall must be an https MP4/WebM on video.twimg.com or ending in a video extension",
  })
  .refine((hero) => !hero.image || Boolean(hero.credit && hero.creditUrl), {
    message: "hero.credit and hero.creditUrl are required with an image",
  });

export const storySchema = z
  .strictObject({
    title: z.string().min(8).max(140),
    date: isoDate,
    originalDate: isoDate.optional(),
    status: z.enum(["sample", "published"]),
    category: z.enum(categorySlugs),
    summary: z.string().min(40).max(360),
    whatHappened: z.string().min(80),
    whyItMatters: z.string().min(80),
    hero: heroSchema.optional(),
    sources: z.array(sourceSchema).min(1),
    people: z.array(personSchema).default([]),
  })
  .superRefine((story, ctx) => {
    if (story.status === "published" && !story.hero?.image) {
      ctx.addIssue({
        code: "custom",
        message:
          "A published story needs a hero image of the work, or a drawn cover. A flat color is not a hero.",
        path: ["hero"],
      });
    }
    const seen = new Set<string>();
    story.people.forEach((person, index) => {
      const key = person.handle.toLowerCase();
      if (seen.has(key)) {
        ctx.addIssue({
          code: "custom",
          message: `Duplicate person @${person.handle}`,
          path: ["people", index, "handle"],
        });
      }
      seen.add(key);
    });
  });

export type Source = z.infer<typeof sourceSchema>;
export type Person = z.infer<typeof personSchema>;
export type ProfileRecord = z.infer<typeof profileSchema>;
export type EditionFile = z.infer<typeof editionSchema>;
export type Hero = z.infer<typeof heroSchema>;
export type StoryFrontmatter = z.infer<typeof storySchema>;
export type StoryStatus = StoryFrontmatter["status"];

export type Story = StoryFrontmatter & {
  slug: string;
  body: string;
};

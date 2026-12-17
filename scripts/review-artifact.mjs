#!/usr/bin/env node
// Screenshots of a local preview for a pull request. Does not deploy.
// See docs/review-artifact.md.
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "review-out");
const MAX_BODY = 1_200_000;

const args = process.argv.slice(2);
const base = flag("--base") ?? "origin/main";
const previewUrl = (flag("--url") ?? "http://127.0.0.1:5190").replace(/\/$/, "");
const publishTarget = flag("--publish");

function flag(name) {
  const index = args.indexOf(name);
  if (index === -1) return undefined;
  return args[index + 1];
}

function git(gitArgs) {
  try {
    return execFileSync("git", gitArgs, { cwd: root, encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

function grab(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*"?(.*?)"?\\s*$`, "m"));
  return match ? match[1] : "";
}

function readStory(relativePath) {
  const raw = readFileSync(path.join(root, relativePath), "utf8");
  const frontmatter = raw.split("---")[1] ?? "";
  return {
    file: relativePath,
    slug: path.basename(relativePath, ".md"),
    title: grab(frontmatter, "title"),
    category: grab(frontmatter, "category"),
    date: grab(frontmatter, "date"),
  };
}

function changedStories() {
  const lists = [
    git(["diff", "--name-only", "--diff-filter=AM", base, "--", "content/stories"]),
    git(["diff", "--name-only", "--diff-filter=AM", `${base}...HEAD`, "--", "content/stories"]),
    git(["ls-files", "--others", "--exclude-standard", "--", "content/stories"]),
  ];
  const files = new Set();
  for (const list of lists) {
    for (const line of list.split("\n")) {
      if (line.endsWith(".md")) files.add(line);
    }
  }
  return [...files].sort().map(readStory);
}

function esc(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function jpegData(name) {
  const bytes = readFileSync(path.join(outDir, `${name}.jpg`));
  return `data:image/jpeg;base64,${bytes.toString("base64")}`;
}

const viewports = [
  { id: "desktop", width: 1280, height: 860 },
  { id: "mobile", width: 390, height: 844 },
];

const shots = [];

function record(name, caption) {
  shots.push({ name, caption });
}

async function shot(page, name, caption) {
  const file = `${name}.jpg`;
  await page.screenshot({ path: path.join(outDir, file), type: "jpeg", quality: 42, animations: "disabled" });
  record(name, caption);
}

async function goto(page, route) {
  const response = await page.goto(`${previewUrl}${route}`, { waitUntil: "networkidle", timeout: 30_000 });
  if (!response || response.status() >= 400) {
    throw new Error(`${route} returned ${response ? response.status() : "no response"}`);
  }
  await page.waitForTimeout(250);
}

async function capture(page, viewport) {
  const prefix = viewport.id;
  await page.setViewportSize({ width: viewport.width, height: viewport.height });

  await goto(page, "/");
  const lead = await page.locator(".lead h1").innerText();
  if (!lead.includes("Kinome")) throw new Error(`Homepage lead was "${lead}"`);
  const weekCards = await page.locator("section:has(#week-heading) .story-card").count();
  if (weekCards !== 15) throw new Error(`This week showed ${weekCards} stories, expected 15`);
  await page.locator(".site-header").screenshot({
    path: path.join(outDir, `${prefix}-nav-closed.jpg`),
    type: "jpeg",
    quality: 42,
    animations: "disabled",
  });
  record(`${prefix}-nav-closed`, `${viewport.id} navigation, closed`);
  await shot(page, `${prefix}-home-top`, `${viewport.id} homepage, lead`);

  await page.locator("#week-heading").evaluate((node) => node.scrollIntoView({ block: "start" }));
  await page.waitForTimeout(200);
  await shot(page, `${prefix}-home-week`, `${viewport.id} homepage, This week`);

  const groups = page.locator("section.block h2");
  const count = await groups.count();
  for (let index = 0; index < count; index += 1) {
    const heading = groups.nth(index);
    // Desktop rails and phone shelves are both in the page. Shot only the one on screen.
    if (!(await heading.isVisible())) continue;
    const text = (await heading.innerText()).trim();
    if (text === "This week") continue;
    await heading.evaluate((node) => node.scrollIntoView({ block: "start" }));
    await page.waitForTimeout(150);
    const slug = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    await shot(page, `${prefix}-home-${slug}`, `${viewport.id} homepage, ${text}`);
  }

  await page.evaluate(() => window.scrollTo(0, 0));
  const fieldsButton = page.getByRole("button", { name: "Fields" });
  // Phones link to /fields. The dropdown button is desktop-only (desk-only).
  if (await fieldsButton.isVisible()) {
    await fieldsButton.click();
    await page.locator("#field-menu.is-open").waitFor();
    const menu = (await page.locator("#field-menu").innerText()).toLowerCase();
    if (!menu.includes("law") || !menu.includes("game development") || !menu.includes("science")) {
      throw new Error(`Fields menu is missing a group:\n${menu}`);
    }
    await page.locator(".site-header").screenshot({
      path: path.join(outDir, `${prefix}-nav-open.jpg`),
      type: "jpeg",
      quality: 42,
      animations: "disabled",
    });
    record(`${prefix}-nav-open`, `${viewport.id} navigation, Fields open`);
    await page.keyboard.press("Escape");
    await page.locator("#field-menu.is-open").waitFor({ state: "hidden" });
  } else {
    await goto(page, "/fields");
    const menu = (await page.locator("main").innerText()).toLowerCase();
    if (!menu.includes("law") || !menu.includes("game development") || !menu.includes("science")) {
      throw new Error(`Fields page is missing a group:\n${menu}`);
    }
    await shot(page, `${prefix}-nav-open`, `${viewport.id} Fields page`);
  }

  await goto(page, "/week");
  const listed = await page.locator(".field-grid .story-card").count();
  if (listed <= 15) throw new Error(`/week listed ${listed} stories`);
  await shot(page, `${prefix}-week`, `${viewport.id} all of this week`);
}

async function captureRoutes(page, viewport, routes) {
  await page.setViewportSize({ width: viewport.width, height: viewport.height });
  for (const route of routes) {
    await goto(page, route.path);
    if (route.path === "/field/gamedev") {
      if ((await page.locator(".empty-field").count()) > 0) throw new Error("Game development is empty");
      const cards = await page.locator(".field-grid .story-card").count();
      if (cards < 3) throw new Error(`Game development listed ${cards} stories`);
    }
    await shot(page, `${viewport.id}-${route.name}`, `${viewport.id} ${route.caption}`);
  }
}

function galleryHtml(items, title) {
  const figures = items
    .map((item) => {
      return `<figure><img alt="${esc(item.caption)}" src="${jpegData(item.name)}" /><figcaption>${esc(item.caption)}</figcaption></figure>`;
    })
    .join("\n");
  return `<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<style>
  body { margin: 0; background: #f3eee4; color: #1a1410; font: 18px/1.45 "Source Sans 3", sans-serif; }
  header, main { width: min(1100px, calc(100% - 2rem)); margin: 0 auto; }
  header { padding: 1.5rem 0 0.5rem; }
  h1 { font-size: 2rem; letter-spacing: -0.03em; margin: 0 0 0.4rem; }
  p { color: #5c534a; }
  figure { margin: 0 0 1.4rem; background: #fffdf8; border-radius: 16px; overflow: hidden; }
  img { width: 100%; display: block; }
  figcaption { padding: 0.6rem 0.8rem 0.8rem; }
</style>
<header>
  <h1>${esc(title)}</h1>
  <p>A local preview of the proposed site. This page does not publish anything. The live site still goes out from the maintainer's laptop.</p>
</header>
<main>
${figures}
</main>
</html>
`;
}

function chunkShots(source) {
  const chunks = [];
  let current = [];
  let size = 8_000;
  for (const item of source) {
    const bytes = readFileSync(path.join(outDir, `${item.name}.jpg`)).length;
    const encoded = Math.ceil(bytes * 1.37) + 400;
    if (current.length > 0 && size + encoded > MAX_BODY) {
      chunks.push(current);
      current = [];
      size = 8_000;
    }
    current.push(item);
    size += encoded;
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
}

function publish(prUrl) {
  const match = prUrl.match(/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)/);
  if (!match) throw new Error(`Expected a GitHub pull request URL, received ${prUrl}`);
  const [, owner, repo, number] = match;
  const endpoint = `repos/${owner}/${repo}/pulls/${number}`;
  const pull = JSON.parse(execFileSync("gh", ["api", endpoint], { cwd: root, encoding: "utf8" }));
  if (pull.state !== "open") throw new Error(`Pull request ${number} is ${pull.state}.`);
  const sha = git(["rev-parse", "HEAD"]);
  const chunks = chunkShots(shots);
  const names = [];
  chunks.forEach((items, index) => {
    const name = index === 0 ? "Site preview" : `Site preview ${index + 1}`;
    const html = galleryHtml(items, name);
    const file = path.join(outDir, `preview-${index + 1}.html`);
    writeFileSync(file, html);
    execFileSync(
      "gh",
      [
        "api",
        "--method",
        "PUT",
        `${endpoint}/artifacts/${encodeURIComponent(name)}`,
        "-H",
        "Accept: application/vnd.github+json",
        "-H",
        "X-GitHub-Api-Version: 2026-03-10",
        "-f",
        "type=embedded_html",
        "-f",
        `commit_oid=${sha}`,
        "-F",
        `body=@${file}`,
      ],
      { cwd: root, stdio: "inherit" },
    );
    names.push(name);
    console.log(`Published ${name} (${items.length} images) on ${pull.html_url}`);
  });
  writeFileSync(path.join(outDir, "publish-result.txt"), `Published ${names.join(", ")} to ${pull.html_url}\n`);
}

const stories = changedStories();
if (stories.length === 0) {
  console.error(`No story files differ from ${base}.`);
  process.exit(1);
}

const categories = [...new Set(stories.map((story) => story.category))];
mkdirSync(outDir, { recursive: true });
writeFileSync(
  path.join(outDir, "stories.json"),
  JSON.stringify({ previewUrl, base, stories, categories }, null, 2),
);

function pickChromium(mod) {
  if (mod.chromium) return mod.chromium;
  if (mod.default?.chromium) return mod.default.chromium;
  throw new Error("Playwright loaded without a chromium export.");
}

let chromium;
try {
  chromium = pickChromium(await import("playwright"));
} catch (error) {
  const extra = process.env.PLAYWRIGHT_MODULE;
  if (!extra) {
    console.error(
      "Playwright is not installed. From the repo:\n  npm install --no-save --package-lock=false playwright\n  npx playwright install chromium",
    );
    if (error instanceof Error) console.error(error.message);
    process.exit(1);
  }
  const spec = extra.startsWith("/") ? pathToFileURL(extra).href : extra;
  chromium = pickChromium(await import(spec));
}

const browser = await chromium.launch();
const page = await browser.newPage({ reducedMotion: "reduce" });
await page.addInitScript(() => {
  const style = document.createElement("style");
  style.textContent = "html { scroll-behavior: auto !important; }";
  document.documentElement.append(style);
});
try {
  for (const viewport of viewports) {
    await capture(page, viewport);
    await captureRoutes(
      page,
      viewport,
      categories.map((category) => ({
        path: `/field/${category}`,
        name: `field-${category}`,
        caption: `category ${category}`,
      })),
    );
    await captureRoutes(
      page,
      viewport,
      stories.map((story) => ({
        path: `/stories/${story.slug}`,
        name: `story-${story.slug}`,
        caption: story.title || story.slug,
      })),
    );
  }
} finally {
  await browser.close();
}

const index = galleryHtml(shots, "Site preview");
writeFileSync(path.join(outDir, "preview.html"), index);
console.log(`Wrote ${shots.length} screenshots to ${outDir}`);
console.log(`Stories: ${stories.map((story) => story.slug).join(", ")}`);
console.log(`Categories: ${categories.join(", ")}`);

if (publishTarget) {
  try {
    publish(publishTarget);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    writeFileSync(path.join(outDir, "publish-result.txt"), `Publish failed: ${message}\n`);
    console.error(message);
    process.exit(1);
  }
}

#!/usr/bin/env node
/**
 * Creates or updates "The Upside" dashboard in PostHog
 * (docs/operations/analytics.md). Every chart is defined here, so running it
 * again puts the dashboard back the way this file describes.
 *
 *   node scripts/analytics/publish-dashboard.mjs           runs each query, then publishes
 *   node scripts/analytics/publish-dashboard.mjs --check   runs each query only
 *
 * Needs POSTHOG_PERSONAL_API_KEY in .publish.vars (or the environment): a
 * personal API key limited to the PostHog project with Dashboard: Write,
 * Insight: Write, Query: Read and Project: Read. Only Node built-ins;
 * nothing to install.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const APP = "https://eu.posthog.com";
const PROJECT_NAME = "Renku Website";
const DASHBOARD_NAME = "The Upside";
const DASHBOARD_DESCRIPTION =
  "readtheupside.com: visits, stories, fields and the sources people open. Managed by scripts/analytics/publish-dashboard.mjs in the the-upside repository; edits made here are overwritten.";
const NOTE_HEAD = "## readtheupside.com";
const NOTE = `${NOTE_HEAD}\n\nVisits count everyone except visitors who chose No in the analytics banner, and are counted as sessions, because visitors who have not answered are new each day. Unique visitors are counted per day for the same reason. Link opens and other actions count only visitors who chose Yes. Local traffic is left out.`;

/* ── chart builders ── */

// Production only, and only this site's events in the shared project.
const SITE = [
  { key: "$host", value: ["readtheupside.com"], operator: "exact", type: "event" },
  { key: "surface", value: ["upside"], operator: "exact", type: "event" },
];
const SITE_SQL = `properties.$host = 'readtheupside.com' AND properties.surface = 'upside'`;

const series = (event, { math = "total", name = event, properties = [] } = {}) => ({
  kind: "EventsNode",
  event,
  name: event,
  custom_name: name,
  math,
  properties,
});

const trends = (list, { interval = "day", dateFrom = "-30d", display = "ActionsLineGraph", breakdown } = {}) => ({
  kind: "InsightVizNode",
  source: {
    kind: "TrendsQuery",
    series: list,
    interval,
    dateRange: { date_from: dateFrom },
    properties: SITE,
    ...(breakdown ? { breakdownFilter: breakdown } : {}),
    trendsFilter: { display, showLegend: true },
  },
});

const table = (query) => ({ kind: "DataVisualizationNode", source: { kind: "HogQLQuery", query }, display: "ActionsTable" });

const visits = (name = "Visits") => series("$pageview", { math: "unique_session", name });
const byEvent = (property) => ({ breakdown: property, breakdown_type: "event" });

/* ── the charts, in dashboard order (12 columns) ── */

const CHARTS = [
  {
    name: "The Upside visits by channel",
    description: "Visits to readtheupside.com per week, split by where visitors came from.",
    width: 8,
    query: trends([visits()], {
      interval: "week",
      dateFrom: "-90d",
      display: "ActionsBar",
      breakdown: { breakdown: "$channel_type", breakdown_type: "session" },
    }),
  },
  {
    name: "The Upside visits, last 30 days",
    description: "Sessions on readtheupside.com, against the 30 days before.",
    width: 4,
    query: (() => {
      const q = trends([visits()], { display: "BoldNumber" });
      q.source.compareFilter = { compare: true };
      return q;
    })(),
  },
  {
    name: "The Upside unique visitors per day",
    description:
      "Different browsers that visited each day, last 30 days. A visitor who has not answered the banner gets a new code every day, and one who clicks Yes is counted again under their new identifier, so a person can count twice on the day they answer. Use visits for totals over longer periods.",
    width: 12,
    query: trends([series("$pageview", { math: "dau", name: "Unique visitors" })], { display: "ActionsLineGraph" }),
  },
  {
    name: "The Upside visits by page type",
    description: "Visits in the last 30 days that opened each kind of page: home, story, field, week, people, about, privacy.",
    width: 6,
    query: trends([visits()], { display: "ActionsBarValue", breakdown: byEvent("section") }),
  },
  {
    name: "The Upside visits by field",
    description: "Visits per week that opened a story or a field page, by field.",
    width: 6,
    query: trends([visits()], { interval: "week", dateFrom: "-90d", display: "ActionsBar", breakdown: byEvent("category") }),
  },
  {
    name: "Top stories",
    description: "Stories opened in the last 30 days, with how many of those visits opened a source (Yes visitors only).",
    width: 12,
    height: 6,
    query: table(`
      SELECT properties.story AS story, any(properties.category) AS field,
        uniqIf($session_id, event = '$pageview') AS visits,
        uniqIf($session_id, event = 'link_opened' AND properties.what IN ('source', 'quote')) AS opened_a_source,
        countIf(event = 'video_played') AS films_played
      FROM events
      WHERE event IN ('$pageview', 'link_opened', 'video_played') AND ${SITE_SQL}
        AND properties.story IS NOT NULL AND timestamp >= now() - INTERVAL 30 DAY
      GROUP BY story
      ORDER BY visits DESC
      LIMIT 50`),
  },
  {
    name: "Where readers come from",
    description: "Visits in the last 30 days by referring website. $direct means no referrer.",
    width: 6,
    height: 6,
    query: table(`
      SELECT coalesce(properties.$referring_domain, '$direct') AS referrer, uniq($session_id) AS visits
      FROM events
      WHERE event = '$pageview' AND ${SITE_SQL} AND timestamp >= now() - INTERVAL 30 DAY
      GROUP BY referrer
      ORDER BY visits DESC
      LIMIT 25`),
  },
  {
    name: "Outside links opened",
    description: "Sources, posts and profiles followed in the last 30 days, by kind of link and website. Visitors who chose Yes only.",
    width: 6,
    height: 6,
    query: table(`
      SELECT properties.what AS link, coalesce(properties.source_type, '') AS source_type, properties.domain AS website, count() AS opens
      FROM events
      WHERE event = 'link_opened' AND ${SITE_SQL} AND timestamp >= now() - INTERVAL 30 DAY
      GROUP BY link, source_type, website
      ORDER BY opens DESC
      LIMIT 50`),
  },
  {
    name: "The Upside actions per week",
    description: "Sources and profiles opened, films played, RSS feed opened and theme switches. Visitors who chose Yes only.",
    width: 12,
    query: trends(
      [
        series("link_opened", { name: "Source opened", properties: [{ key: "what", value: ["source", "quote"], operator: "exact", type: "event" }] }),
        series("link_opened", { name: "Person opened", properties: [{ key: "what", value: ["person"], operator: "exact", type: "event" }] }),
        series("video_played", { name: "Film played" }),
        series("feed_opened", { name: "RSS opened" }),
        series("theme_changed", { name: "Theme switched" }),
      ],
      { interval: "week", dateFrom: "-90d", display: "ActionsBar" },
    ),
  },
];

/* ── publishing ── */

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

function apiKey() {
  const path = join(root, ".publish.vars");
  const line =
    existsSync(path) && readFileSync(path, "utf8").split("\n").find((l) => /^\s*POSTHOG_PERSONAL_API_KEY\s*=/.test(l));
  const key = line
    ? line.split("=").slice(1).join("=").trim().replace(/^["']|["']$/g, "")
    : process.env.POSTHOG_PERSONAL_API_KEY;
  if (!key) throw new Error("POSTHOG_PERSONAL_API_KEY is not set in .publish.vars (see docs/operations/analytics.md).");
  return key;
}

function client(key) {
  return async function request(method, path, body) {
    const res = await fetch(new URL(path, APP), {
      method,
      redirect: "error",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}),
      signal: AbortSignal.timeout(30000),
    });
    const text = await res.text();
    if (!res.ok) {
      const hint =
        res.status === 401 || res.status === 403
          ? " Give the key Dashboard: Write, Insight: Write, Query: Read and Project: Read."
          : "";
      throw new Error(`PostHog ${method} ${path} answered HTTP ${res.status}: ${text.replaceAll(key, "[key]").slice(0, 300)}${hint}`);
    }
    return text ? JSON.parse(text) : null;
  };
}

/** Lays the charts out left to right in rows of 12 columns, under the note. */
function layouts() {
  let x = 0;
  let y = 2;
  let row = 0;
  return CHARTS.map((chart) => {
    const h = chart.height ?? 5;
    if (x + chart.width > 12) {
      y += row;
      x = 0;
      row = 0;
    }
    const layout = { x, y, w: chart.width, h };
    x += chart.width;
    row = Math.max(row, h);
    return layout;
  });
}

async function main() {
  const args = process.argv.slice(2);
  if (args.some((a) => a !== "--check")) throw new Error("Usage: node scripts/analytics/publish-dashboard.mjs [--check]");
  const api = client(apiKey());
  const project = await api("GET", "/api/projects/@current/");
  if (project.name !== PROJECT_NAME) throw new Error(`The key's project is "${project.name}", not "${PROJECT_NAME}".`);
  const base = `/api/projects/${project.id}`;

  // Every query first, so a broken chart stops the run before the dashboard changes.
  const failures = [];
  for (const chart of CHARTS) {
    try {
      const result = await api("POST", `${base}/query/`, { query: chart.query.source });
      console.log(`Checked "${chart.name}": ${result.results?.length ?? 0} rows.`);
    } catch (e) {
      failures.push(`"${chart.name}": ${e.message}`);
    }
  }
  if (failures.length) throw new Error(`${failures.length} chart queries failed:\n${failures.join("\n")}`);
  if (args.includes("--check")) return;

  const all = await api("GET", `${base}/dashboards/?limit=200`);
  const found = all.results.find((d) => d.name === DASHBOARD_NAME && !d.deleted);
  const dashboard = found
    ? await api("PATCH", `${base}/dashboards/${found.id}/`, { description: DASHBOARD_DESCRIPTION })
    : await api("POST", `${base}/dashboards/`, { name: DASHBOARD_NAME, description: DASHBOARD_DESCRIPTION });
  const path = `${base}/dashboards/${dashboard.id}/`;
  const tiles = () => api("GET", path).then((d) => d.tiles.filter((t) => !t.deleted));

  let current = await tiles();
  for (const chart of CHARTS) {
    const insight = { name: chart.name, description: chart.description, query: chart.query };
    const tile = current.find((t) => t.insight?.name === chart.name);
    if (tile) await api("PATCH", `${base}/insights/${tile.insight.id}/`, insight);
    else await api("POST", `${base}/insights/`, { ...insight, dashboards: [dashboard.id] });
  }
  const note = current.find((t) => t.text?.body?.startsWith(NOTE_HEAD));
  await api("PATCH", path, {
    tiles: [note ? { id: note.id, text: { id: note.text.id, body: NOTE } } : { text: { body: NOTE } }],
  });

  current = await tiles();
  const planned = layouts();
  const positions = current.map((t, i) => {
    const at = CHARTS.findIndex((c) => c.name === t.insight?.name);
    const layout = t.text?.body?.startsWith(NOTE_HEAD)
      ? { x: 0, y: 0, w: 12, h: 2 }
      : at >= 0
        ? planned[at]
        : { x: 0, y: 100 + i * 5, w: 6, h: 5 };
    return { id: t.id, layouts: { sm: layout, xs: { x: 0, y: layout.y, w: 1, h: layout.h } } };
  });
  await api("PATCH", path, { tiles: positions });
  console.log(`Published "${DASHBOARD_NAME}" with ${CHARTS.length} charts: ${APP}/project/${project.id}/dashboard/${dashboard.id}`);
}

main().catch((e) => {
  console.error(`[analytics-dashboard] ${e.message}`);
  process.exitCode = 1;
});

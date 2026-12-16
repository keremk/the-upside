/**
 * Website analytics: the only file that talks to PostHog. The layout calls
 * `trackPage` on every route change, and a few components call `track`.
 *
 * Consent (docs/operations/analytics.md, the same model as previously.fyi):
 * - no answer yet: page views are counted and nothing else. They are held
 *   in the page until the visitor answers or leaves: Yes sends them once,
 *   under the new identifier, No drops them, and leaving or switching away
 *   sends them anonymously. So a visitor who clicks Yes is not counted twice
 *   (once anonymously, once identified). Nothing is stored in the browser; PostHog tells a day's visits apart with a code it
 *   computes on its servers and changes daily (`cookieless_mode: 'on_reject'`
 *   with `opt_out_capturing_by_default`). `before_send` cuts each page view
 *   down to `COUNT_PROPS`, so no browser, device, screen or click-id details
 *   leave the page, and drops every other event;
 * - Yes: PostHog keeps a browser identifier in localStorage and receives
 *   page views, page-leave times and the events below;
 * - No: nothing is sent. PostHog is not loaded, and if it already is,
 *   `before_send` drops every event.
 *
 * PostHog is bundled (the slim, no-external build) and loaded on demand, so
 * the CSP only needs `connect-src https://eu.i.posthog.com`. Nothing here
 * runs during prerendering: every entry point is called from an effect or a
 * click.
 */
import type { PostHog } from "posthog-js/dist/module.slim.no-external";
import { getVisibleStories } from "./catalog.ts";

// The PostHog project token is a public browser identifier, not a secret.
// It is the shared "Renku Website" project's (the free plan allows one);
// `surface` and `$host` tell this site's events apart.
const TOKEN = "phc_rTTOTmP5c7ZzNTKVMbVwEzmyofCP3dio7ZSI1Zavub6";
const HOST = "https://eu.i.posthog.com";
const SURFACE = "upside";
const CONSENT_KEY = "upside_analytics_consent";

export type Consent = "yes" | "no";

/** What kind of outside link was followed. */
export type LinkKind = "source" | "quote" | "person" | "credit" | "video" | "text";

/**
 * The events sent for visitors who chose Yes. Each one also carries the
 * story and field of the page it happened on. Properties never hold free
 * text a visitor typed.
 */
export interface Events {
  link_opened: { what: LinkKind; domain: string; source_type?: string };
  video_played: Record<string, never>;
  feed_opened: Record<string, never>;
  theme_changed: { theme: "light" | "dark" };
}

/**
 * The only properties a page view keeps before a Yes: PostHog's own fields
 * for counting (token, ids, time, library) and the page itself. Anything
 * not listed, such as browser, device, screen, timezone, language, full
 * referrer or ad click ids, is removed before sending.
 */
const COUNT_PROPS = new Set([
  "token", "distinct_id", "$device_id", "$session_id", "$window_id", "$pageview_id",
  "$cookieless_mode", "$process_person_profile", "$is_identified", "$config_defaults",
  "$lib", "$lib_version", "$insert_id", "$time", "$sent_at",
  // PostHog computes the daily code from this and does not store it; without it the event is dropped.
  "$raw_user_agent",
  "$current_url", "$host", "$pathname", "$referring_domain", "title",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
  "surface", "section", "category", "story",
]);

let posthog: PostHog | null = null;
let loading: Promise<PostHog> | null = null;
let page: Record<string, string> | null = null;
/** Page views of a visitor who has not answered yet, with the time each was viewed. */
let held: { props: Record<string, string>; at: Date }[] = [];
let pagePath = "";
let started = false;
const listeners = new Set<() => void>();
let bannerOpen = false;

/** `/stories/<slug>` → section `story`, the story and its field; `/field/<slug>` → section `field` and the field. */
export function pageProps(pathname: string): Record<string, string> {
  const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  if (path === "/") return { section: "home" };
  const simple = /^\/(about|week|people|privacy)$/.exec(path);
  if (simple) return { section: simple[1] };
  const field = /^\/field\/([a-z0-9-]+)$/.exec(path);
  if (field) return { section: "field", category: field[1] };
  const story = /^\/stories\/([a-z0-9-]+)$/.exec(path);
  const found = story && getVisibleStories().find((item) => item.slug === story[1]);
  if (found) return { section: "story", story: found.slug, category: found.category };
  return { section: "not_found" };
}

export function storedConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "yes" || value === "no" ? value : null;
  } catch {
    // Analytics stays off when browser storage is unavailable.
    return null;
  }
}

function load(): Promise<PostHog> {
  if (loading) return loading;
  loading = import("posthog-js/dist/module.slim.no-external").then(({ default: ph }) => {
    ph.init(TOKEN, {
      api_host: HOST,
      capture_pageview: false,
      capture_pageleave: true,
      // Project settings can switch these on remotely; the privacy notice promises they stay off.
      autocapture: false,
      enable_heatmaps: false,
      capture_dead_clicks: false,
      capture_performance: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_flags: true,
      persistence: "localStorage",
      person_profiles: "identified_only",
      cookieless_mode: "on_reject",
      // Before an answer PostHog counts cookieless (its "declined" state); a
      // Yes switches it to the browser identifier.
      opt_out_capturing_by_default: true,
      before_send: (event) => {
        if (!event) return null;
        const choice = storedConsent();
        if (choice === "no") return null;
        if (choice !== "yes") {
          if (event.event !== "$pageview") return null;
          const kept: Record<string, unknown> = {};
          for (const [key, value] of Object.entries(event.properties)) if (COUNT_PROPS.has(key)) kept[key] = value;
          kept.$geoip_disable = true;
          event.properties = kept as typeof event.properties;
          delete event.$set;
          delete event.$set_once;
        }
        event.properties.surface = SURFACE;
        return event;
      },
    });
    posthog = ph;
    return ph;
  });
  return loading;
}

function sendPage() {
  if (!page) return;
  const choice = storedConsent();
  if (choice === "no") return;
  if (choice === "yes") {
    posthog?.capture("$pageview", page);
    return;
  }
  // No answer yet: keep it until the visitor answers or leaves. The address,
  // title and campaign tags go with it, because it may be sent after the
  // visitor has moved on (PostHog reads them from the page at send time).
  const campaign: Record<string, string> = {};
  for (const [key, value] of new URLSearchParams(location.search)) {
    if (/^utm_(source|medium|campaign|content|term)$/.test(key) && value) campaign[key] = value;
  }
  held.push({
    props: { ...page, ...campaign, $current_url: location.href, $pathname: location.pathname, title: document.title },
    at: new Date(),
  });
}

/** Sends the held page views with the time each was viewed: anonymously before an answer, identified after a Yes. */
function sendHeld(leaving: boolean) {
  if (!posthog || held.length === 0) return;
  const batch = held;
  held = [];
  for (const { props, at } of batch) {
    posthog.capture("$pageview", props, { timestamp: at, ...(leaving ? { transport: "sendBeacon" as const } : {}) });
  }
}

/** A visitor who leaves or switches away without answering is counted anonymously. */
function sendHeldOnLeave() {
  if (storedConsent() === null) sendHeld(true);
}

/** Called once at startup: counts the visit (unless the answer was No) and asks if there is no answer. */
export function startAnalytics() {
  if (started) return;
  started = true;
  const choice = storedConsent();
  if (choice === "no") return;
  if (choice === null) {
    setBanner(true);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") sendHeldOnLeave();
    });
    window.addEventListener("pagehide", sendHeldOnLeave);
  }
  void load().then((ph) => {
    if (choice === "yes") {
      ph.opt_in_capturing({ captureEventName: false });
      sendPage();
    } else if (document.visibilityState === "hidden") {
      sendHeldOnLeave();
    }
  });
}

/**
 * Stores an answer from the banner. After a Yes the held page views go out
 * once, identified; if there are none (the visitor already left and came
 * back, so they went out anonymously), the page in view is sent only when the
 * Yes follows a No (nothing was sent for it then). After a No they are dropped.
 */
export function choose(choice: Consent) {
  const before = storedConsent();
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    return;
  }
  setBanner(false);
  if (choice === "yes") {
    void load().then((ph) => {
      ph.opt_in_capturing();
      if (held.length > 0) sendHeld(false);
      else if (before === "no") sendPage();
    });
  } else {
    held = [];
    // Removes PostHog's browser identifier; before_send drops everything from now on.
    posthog?.opt_out_capturing();
  }
}

/** The layout calls this on every location change, after the URL has changed. */
export function trackPage(pathname: string) {
  // React's StrictMode runs effects twice in development; one view per address.
  if (pathname === pagePath) return;
  pagePath = pathname;
  page = pageProps(pathname);
  sendPage();
}

export function track<E extends keyof Events>(event: E, props: Events[E]) {
  if (!posthog || storedConsent() !== "yes") return;
  const { story, category } = page ?? {};
  posthog.capture(
    event,
    { ...props, ...(story ? { story } : {}), ...(category ? { category } : {}) },
    { transport: "sendBeacon" },
  );
}

/** The host of an outside link, for `link_opened`. */
export function linkDomain(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return "unknown";
  }
}

/* ── the banner's open state, for the banner component and the footer link ── */

function setBanner(open: boolean) {
  bannerOpen = open;
  listeners.forEach((listener) => listener());
}
export const openConsent = () => setBanner(true);
export const isBannerOpen = () => bannerOpen;
export function onBannerChange(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

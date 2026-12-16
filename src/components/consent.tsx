/**
 * The analytics banner, the router's page-view tracking and the footer's
 * "Analytics choice" link. PostHog itself is behind src/lib/analytics.ts.
 *
 * The banner is never in the prerendered HTML: it opens from an effect once
 * the page has hydrated, and only when there is no stored answer.
 */
import { useEffect, useSyncExternalStore } from "react";
import { Link, useLocation } from "react-router";
import { choose, isBannerOpen, onBannerChange, openConsent, startAnalytics, trackPage } from "../lib/analytics.ts";

export function Analytics() {
  const { pathname } = useLocation();
  useEffect(() => {
    startAnalytics();
  }, []);
  useEffect(() => {
    trackPage(pathname);
  }, [pathname]);
  return <CookieBanner />;
}

function CookieBanner() {
  const open = useSyncExternalStore(onBannerChange, isBannerOpen, () => false);
  if (!open) return null;
  return (
    <aside className="cookie-banner" aria-label="Analytics choice">
      <p>
        We count page visits anonymously, without storing anything in your browser. May we also store an analytics
        identifier to learn which stories and sources people find useful? Choose No to turn analytics off completely.
        See our <Link to="/privacy">privacy notice</Link>.
      </p>
      <div className="cookie-actions">
        <button type="button" onClick={() => choose("no")}>
          No
        </button>
        <button type="button" className="yes" onClick={() => choose("yes")}>
          Yes
        </button>
      </div>
    </aside>
  );
}

/** For the footer: the privacy notice and a way to change the answer. */
export function PrivacyLinks() {
  return (
    <>
      <Link to="/privacy">Privacy</Link>
      <button type="button" className="footer-button" onClick={openConsent}>
        Analytics choice
      </button>
    </>
  );
}

import { Link } from "react-router";
import { siteConfig } from "../../site.config.ts";
import { track } from "../lib/analytics.ts";
import { PrivacyLinks } from "./consent.tsx";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <p className="kicker">Colophon</p>
        <Link to="/" className="footer-name">
          {siteConfig.name}
        </Link>
        <p className="footer-note">
          {siteConfig.tagline} The upside of AI rarely gets covered. Each story links the original sources.
        </p>
        <nav className="footer-links" aria-label="Footer">
          <Link to="/">Stories</Link>
          <Link to="/people">People to follow</Link>
          <Link to="/about">Why this site exists</Link>
          <a href="/feed.xml" onClick={() => track("feed_opened", {})}>
            RSS
          </a>
          <PrivacyLinks />
        </nav>
      </div>
    </footer>
  );
}

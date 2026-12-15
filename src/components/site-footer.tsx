import { Link } from "react-router";
import { siteConfig } from "../../site.config.ts";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <p className="kicker">Colophon</p>
        <Link to="/" className="footer-name">
          {siteConfig.name}
        </Link>
        <p className="footer-note">
          {siteConfig.tagline} One-sided on purpose. The worries are well reported elsewhere. This is the missing half,
          with the sources attached.
        </p>
        <nav className="footer-links" aria-label="Footer">
          <Link to="/">Stories</Link>
          <Link to="/people">People to follow</Link>
          <Link to="/about">Why this site exists</Link>
          <a href="/feed.xml">RSS</a>
        </nav>
      </div>
    </footer>
  );
}

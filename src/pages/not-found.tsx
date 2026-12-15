import { Link } from "react-router";
import { siteConfig } from "../../site.config.ts";

export function NotFoundPage() {
  return (
    <div className="wrap not-found">
      <p className="kicker">404</p>
      <h1>This page is not in the paper.</h1>
      <p>
        The link may be old, or the story may still be a draft. {siteConfig.name} shows published stories. Drafts stay
        off the site.
      </p>
      <p style={{ marginTop: "1.25rem" }}>
        <Link to="/">Back to the edition</Link>
      </p>
    </div>
  );
}

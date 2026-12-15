import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { formatDate } from "../lib/dates.ts";
import { getVisibleStories } from "../lib/catalog.ts";
import { applyMeta, metaForPath } from "../lib/meta.ts";
import { SiteFooter } from "./site-footer.tsx";
import { SiteHeader } from "./site-header.tsx";

function DocumentMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    applyMeta(metaForPath(pathname));
  }, [pathname]);
  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Layout() {
  const stories = getVisibleStories();
  const editionLabel = stories[0] ? `Edition of ${formatDate(stories[0].date)}` : "Awaiting a first story";

  return (
    <>
      <DocumentMeta />
      <ScrollToTop />
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <SiteHeader editionLabel={editionLabel} />
      <main id="content" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}

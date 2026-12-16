import { useEffect, useLayoutEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router";
import { formatDate } from "../lib/dates.ts";
import { getEditionDate } from "../lib/catalog.ts";
import { applyMeta, metaForPath } from "../lib/meta.ts";
import { Analytics } from "./consent.tsx";
import { SiteFooter } from "./site-footer.tsx";
import { SiteHeader } from "./site-header.tsx";

function DocumentMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    applyMeta(metaForPath(pathname));
  }, [pathname]);
  return null;
}

const SCROLL_KEY = "upside-scroll";

function readPositions(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(SCROLL_KEY) ?? "{}") as Record<string, number>;
  } catch {
    return {};
  }
}

/**
 * A new page starts at the top. Back and Forward return to where the reader
 * was on that page, so Back from a field lands on the Fields list or the
 * homepage shelf they came from. Positions are kept per history entry for
 * this tab only.
 */
function ScrollManager() {
  const { pathname, key } = useLocation();
  const navigationType = useNavigationType();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    let frame = 0;
    const save = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const positions = readPositions();
        positions[key] = Math.round(window.scrollY);
        try {
          sessionStorage.setItem(SCROLL_KEY, JSON.stringify(positions));
        } catch {
          // Storage is full or blocked: Back then starts at the top, as before.
        }
      });
    };
    window.addEventListener("scroll", save, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", save);
    };
  }, [key]);

  useLayoutEffect(() => {
    // On first load the browser has placed the page already (top, or a #anchor).
    const pathChanged = lastPath.current !== null && lastPath.current !== pathname;
    lastPath.current = pathname;
    if (navigationType === "POP") {
      const saved = readPositions()[key];
      if (saved !== undefined) {
        window.scrollTo({ top: saved, behavior: "instant" });
        return;
      }
    }
    if (pathChanged) window.scrollTo({ top: 0, behavior: "instant" });
  }, [key, pathname, navigationType]);

  return null;
}

export function Layout() {
  const editionDate = getEditionDate();
  const editionLabel = editionDate ? formatDate(editionDate) : "Awaiting a first story";

  return (
    <>
      <DocumentMeta />
      <ScrollManager />
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <SiteHeader editionDate={editionDate} editionLabel={editionLabel} />
      <main id="content" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
      <Analytics />
    </>
  );
}

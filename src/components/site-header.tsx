import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { siteConfig } from "../../site.config.ts";
import { FieldNav, SectionNav } from "./site-nav.tsx";
import { SunMark } from "./sun-mark.tsx";
import { ThemeToggle } from "./theme-toggle.tsx";

export function SiteHeader({
  editionDate,
  editionLabel,
}: {
  editionDate: string | null;
  editionLabel: string;
}) {
  const [fieldsOpen, setFieldsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setFieldsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!fieldsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFieldsOpen(false);
    };
    const onPointer = (event: MouseEvent) => {
      const header = headerRef.current;
      if (header && event.target instanceof Node && !header.contains(event.target)) {
        setFieldsOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [fieldsOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="wrap bar">
        <Link to="/" className="brand">
          <SunMark size={26} />
          <span>{siteConfig.name}</span>
        </Link>
        <SectionNav
          fieldsOpen={fieldsOpen}
          onToggleFields={() => setFieldsOpen((open) => !open)}
          onNavigate={() => setFieldsOpen(false)}
        />
        <div className="bar-tools">
          {editionDate ? (
            <time className="dateline" dateTime={editionDate}>
              {editionLabel}
            </time>
          ) : (
            <p className="dateline">{editionLabel}</p>
          )}
          <ThemeToggle />
        </div>
      </div>
      <FieldNav open={fieldsOpen} onNavigate={() => setFieldsOpen(false)} />
    </header>
  );
}

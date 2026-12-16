import { useState } from "react";
import { Link } from "react-router";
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

  return (
    <header className="site-header">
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

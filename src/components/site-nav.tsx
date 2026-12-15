import { useLocation, Link } from "react-router";
import { categories } from "../../site.config.ts";

const links = [
  {
    href: "/",
    label: "Stories",
    match: (path: string) => path === "/" || path.startsWith("/stories"),
  },
  { href: "/people", label: "People", match: (path: string) => path.startsWith("/people") },
  { href: "/about", label: "About", match: (path: string) => path.startsWith("/about") },
];

export function SectionNav({
  fieldsOpen,
  onToggleFields,
  onNavigate,
}: {
  fieldsOpen: boolean;
  onToggleFields: () => void;
  onNavigate: () => void;
}) {
  const { pathname } = useLocation();

  return (
    <nav className="nav-links" aria-label="Sections">
      {links.map((link) => {
        const current = link.match(pathname);
        return (
          <Link
            key={link.href}
            to={link.href}
            className="nav-link"
            aria-current={current ? "page" : undefined}
            onClick={onNavigate}
          >
            {link.label}
          </Link>
        );
      })}
      <button
        type="button"
        className="nav-menu"
        aria-expanded={fieldsOpen}
        aria-controls="field-menu"
        onClick={onToggleFields}
      >
        Fields
      </button>
    </nav>
  );
}

export function FieldNav({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const { pathname } = useLocation();

  return (
    <nav id="field-menu" className={open ? "field-nav is-open" : "field-nav"} aria-label="Fields">
      {categories.map((category) => {
        const href = `/field/${category.slug}`;
        const current = pathname === href;
        return (
          <Link
            key={category.slug}
            to={href}
            className="field-link"
            aria-current={current ? "page" : undefined}
            style={current ? { background: category.color, color: "#fff" } : undefined}
            onClick={onNavigate}
          >
            {category.label}
          </Link>
        );
      })}
    </nav>
  );
}

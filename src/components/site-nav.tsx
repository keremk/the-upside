import { useLocation, Link } from "react-router";
import { fieldGroups, getCategory } from "../../site.config.ts";

const links = [
  {
    href: "/",
    label: "Stories",
    match: (path: string) => path === "/" || path.startsWith("/stories") || path === "/week",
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
  const onField = pathname.startsWith("/field/");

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
        className={onField && !fieldsOpen ? "nav-menu is-here" : "nav-menu"}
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
    <nav id="field-menu" className={open ? "field-panel is-open" : "field-panel"} aria-label="Fields">
      {fieldGroups.map((group) => (
        <section key={group.id} aria-labelledby={`nav-${group.id}`}>
          <h2 id={`nav-${group.id}`}>{group.label}</h2>
          <ul>
            {group.slugs.map((slug) => {
              const category = getCategory(slug);
              if (!category) return null;
              const href = `/field/${category.slug}`;
              const current = pathname === href;
              return (
                <li key={category.slug}>
                  <Link
                    to={href}
                    aria-current={current ? "page" : undefined}
                    onClick={onNavigate}
                  >
                    <span className="field-dot" style={{ background: category.color }} aria-hidden="true" />
                    {category.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </nav>
  );
}

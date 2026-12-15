import { useLocation, Link } from "react-router";

const links = [
  {
    href: "/",
    label: "Stories",
    match: (path: string) => path === "/" || path.startsWith("/stories") || path.startsWith("/field"),
  },
  { href: "/people", label: "People", match: (path: string) => path.startsWith("/people") },
  { href: "/about", label: "About", match: (path: string) => path.startsWith("/about") },
];

export function SiteNav() {
  const { pathname } = useLocation();

  return (
    <nav className="nav-links" aria-label="Sections">
      {links.map((link) => {
        const current = link.match(pathname);
        return (
          <Link key={link.href} to={link.href} className="nav-link" aria-current={current ? "page" : undefined}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

import type { ReactNode } from "react";
import { linkDomain, track, type LinkKind } from "../lib/analytics.ts";

export function ExternalLink({
  href,
  children,
  className,
  what = "text",
  sourceType,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  /** What the link is, for the `link_opened` analytics event (visitors who chose Yes only). */
  what?: LinkKind;
  sourceType?: string;
}) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={
        external
          ? () =>
              track("link_opened", {
                what,
                domain: linkDomain(href),
                ...(sourceType ? { source_type: sourceType } : {}),
              })
          : undefined
      }
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

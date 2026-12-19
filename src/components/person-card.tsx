import type { Profile } from "../lib/profiles.ts";
import { ExternalLink } from "./external-link.tsx";
import { imgAttrs, SIZES } from "../lib/images.ts";

function monogram(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function PersonCard({ person, compact = false }: { person: Profile; compact?: boolean }) {
  return (
    <li className={compact ? "person-card person-card-compact" : "person-card"}>
      {person.avatar ? (
        <img className="avatar avatar-lg" {...imgAttrs(person.avatar, SIZES.avatar)} alt="" loading="lazy" />
      ) : (
        <span className="avatar avatar-lg avatar-fallback" aria-hidden="true">
          {monogram(person.name)}
        </span>
      )}
      <h3>{person.name}</h3>
      <ExternalLink className="handle" href={`https://x.com/${person.handle}`} what="person">
        @{person.handle}
      </ExternalLink>
      {person.why ? <p className="person-why">{person.why}</p> : null}
    </li>
  );
}

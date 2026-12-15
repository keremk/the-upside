import { Link } from "react-router";
import type { CategorySlug } from "../../site.config.ts";
import { fieldPreview, profilesInCategory } from "../lib/profiles.ts";
import { PersonCard } from "./person-card.tsx";

export function CategoryPeople({ category }: { category: CategorySlug }) {
  const people = profilesInCategory(category);
  const shown = fieldPreview(category);
  if (shown.length === 0) return null;

  return (
    <section className="field-people-block" aria-labelledby="field-people">
      <div className="block-head">
        <h2 id="field-people">People to follow</h2>
        {people.length > shown.length ? <Link to={`/people#field-${category}`}>All in this field</Link> : null}
      </div>
      <ul className="field-people">
        {shown.map((person) => (
          <PersonCard key={person.handle.toLowerCase()} person={person} compact />
        ))}
      </ul>
    </section>
  );
}

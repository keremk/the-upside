import { PersonCard } from "../components/person-card.tsx";
import { labResearchers, profilesInCategory } from "../lib/profiles.ts";
import { categories } from "../../site.config.ts";

export function PeoplePage() {
  const labs = labResearchers();
  const groups = categories
    .map((category) => ({ category, people: profilesInCategory(category.slug) }))
    .filter((group) => group.people.length > 0);

  return (
    <div className="wrap people-page">
      <header className="page-intro">
        <p className="kicker">Directory</p>
        <h1>People to follow</h1>
        <p className="dek">
          People worth reading in each field, and researchers at AI labs who share their work.
        </p>
      </header>

      {groups.map(({ category, people }) => (
        <section
          key={category.slug}
          id={`field-${category.slug}`}
          className="people-group"
          aria-labelledby={`people-${category.slug}`}
        >
          <h2 id={`people-${category.slug}`}>{category.label}</h2>
          <ul className="avatar-grid">
            {people.map((person) => (
              <PersonCard key={person.handle.toLowerCase()} person={person} />
            ))}
          </ul>
        </section>
      ))}

      {labs.length > 0 ? (
        <section id="lab-researchers" className="people-group" aria-labelledby="people-labs">
          <h2 id="people-labs">Lab researchers</h2>
          <p className="directory-note">Researchers at AI labs who share great work.</p>
          <ul className="avatar-grid">
            {labs.map((person) => (
              <PersonCard key={person.handle.toLowerCase()} person={person} />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

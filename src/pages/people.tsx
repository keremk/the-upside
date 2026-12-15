import { Link } from "react-router";
import { ExternalLink } from "../components/external-link.tsx";
import { aggregatePeople } from "../lib/people.ts";
import { profileFor } from "../lib/profiles.ts";
import { getVisibleStories } from "../lib/catalog.ts";

function monogram(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function PeoplePage() {
  const stories = getVisibleStories();
  const people = aggregatePeople(stories);

  return (
    <div className="wrap people-page">
      <header className="page-intro">
        <p className="kicker">Directory</p>
        <h1>People to follow</h1>
        <p className="dek">
          These are the X accounts cited in the stories. Following a few of them is the most direct way to see this
          kind of news from the people who did the work.
        </p>
        <p className="directory-note">
          An account is here because a story used it. That is not an endorsement of everything they post.
          {people.length > 0 ? ` ${people.length} accounts across ${stories.length} stories.` : ""}
        </p>
      </header>

      {people.length === 0 ? (
        <p className="empty-field">No accounts have been cited yet.</p>
      ) : (
        <ul className="avatar-grid">
          {people.map((person) => {
            const avatar = profileFor(person.handle)?.avatar;
            return (
              <li key={person.handle.toLowerCase()} className="person-card">
                {avatar ? (
                  <img className="avatar avatar-lg" src={avatar} alt="" />
                ) : (
                  <span className="avatar avatar-lg avatar-fallback" aria-hidden="true">
                    {monogram(person.name)}
                  </span>
                )}
                <h2>{person.name}</h2>
                <ExternalLink className="handle" href={`https://x.com/${person.handle}`}>
                  @{person.handle}
                </ExternalLink>
                <p className="person-why">{person.why}</p>
                <p className="cited">
                  Cited in{" "}
                  {person.stories.map((story, index) => (
                    <span key={story.slug}>
                      {index > 0 ? ", " : null}
                      <Link to={`/stories/${story.slug}`}>{story.title}</Link>
                    </span>
                  ))}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

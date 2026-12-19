import { Link } from "react-router";
import { categories, fieldGroups, getCategory } from "../../site.config.ts";
import { getVisibleStories } from "../lib/catalog.ts";
import { compareStories } from "../lib/story-logic.ts";
import { imgAttrs, SIZES } from "../lib/images.ts";

/**
 * Every field, grouped as on the homepage, with its story count and newest story.
 * Phones reach it from the header's Fields link. It is a page, not a menu,
 * so Back from a field returns here.
 */
export function FieldsPage() {
  const stories = getVisibleStories();

  return (
    <div className="wrap fields-page">
      <header className="field-intro">
        <p className="kicker">Browse</p>
        <h1>Fields</h1>
        <p className="field-count">
          {categories.length} fields in {fieldGroups.length} groups, each with its newest story.
        </p>
      </header>
      <div className="fields-groups">
        {fieldGroups.map((group) => (
          <section key={group.id} className="fields-group" aria-labelledby={`fields-${group.id}`}>
            <h2 id={`fields-${group.id}`}>{group.label}</h2>
            <ul className="fields-list">
              {group.slugs.map((slug) => {
                const category = getCategory(slug);
                if (!category) return null;
                const inField = stories.filter((story) => story.category === slug).sort(compareStories);
                const latest = inField[0];
                const focus = latest?.hero?.focus ?? "center";
                const position = focus === "left" ? "left center" : focus === "top" ? "center top" : "center";
                return (
                  <li key={slug}>
                    <Link to={`/field/${slug}`} className="fields-row">
                      <span className="fields-text">
                        <span className="fields-name">
                          <span className="field-dot" style={{ background: category.color }} aria-hidden="true" />
                          {category.label}
                          <span className="fields-count">
                            {inField.length}
                            <span className="sr-only"> {inField.length === 1 ? "story" : "stories"}</span>
                          </span>
                        </span>
                        <span className="fields-latest">
                          {latest ? (
                            <>
                              <span className="sr-only">Newest: </span>
                              {latest.title}
                            </>
                          ) : (
                            "Nothing here yet"
                          )}
                        </span>
                      </span>
                      <span className="fields-thumb" aria-hidden="true">
                        {latest?.hero?.image ? (
                          <img {...imgAttrs(latest.hero.image, SIZES.thumb)} alt="" loading="lazy" style={{ objectPosition: position }} />
                        ) : (
                          <span className="fields-plate" style={{ background: category.color }} />
                        )}
                      </span>
                      <span className="fields-chev" aria-hidden="true">
                        ›
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

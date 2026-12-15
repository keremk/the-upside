import { Link } from "react-router";
import { siteConfig } from "../../site.config.ts";

export function AboutPage() {
  return (
    <article className="wrap about-body">
      <header className="page-intro">
        <p className="kicker">About</p>
        <h1>Why this site exists</h1>
      </header>

      <p className="pull">
        I pick the optimistic side of AI. I say so, so you can weigh it and decide for yourself.
      </p>

      <p>
        The upside of AI rarely gets covered. I publish {siteConfig.name} to fill that void.
      </p>
      <p>
        I believe AI is more powerful than any earlier technology, because it creates a new kind of intelligence. I
        also believe it brings significant dangers. Humanity has always found its way through dangers like these and
        moved forward. History shows that.
      </p>
      <p>
        Each story explains one development in plain language and links the original post, the research, and the people
        who did the work. Read those. If my summary and the source disagree, believe the source.
      </p>
      <p>
        I do not cover doom here. Choosing this subject is not a claim that the dangers are fake, or that the technology
        is safe or finished. When a result is a lab’s own account, a demo, or still under review, the story says so.
      </p>
      <p>
        <Link to="/">Back to the stories</Link>
      </p>
    </article>
  );
}

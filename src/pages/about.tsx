import { Link } from "react-router";
import { siteConfig } from "../../site.config.ts";

export function AboutPage() {
  return (
    <article className="wrap about-body">
      <header className="page-intro">
        <p className="kicker">About</p>
        <h1>Why this site exists</h1>
        <p className="dek">The other half of the picture, labeled as such.</p>
      </header>

      <p className="pull">We know this paper is one-sided. That is the point of printing it.</p>

      <h2>A one-sided paper</h2>
      <p>
        {siteConfig.name} publishes hopeful news about artificial intelligence. We would rather say that in the
        masthead than pretend to be a neutral wire service.
      </p>
      <p>
        The rest of the press already covers the fears, often well: work that might disappear, systems used to break
        into things, arguments about whether a future model could do serious harm, the power and water behind a data
        center. If that is what you came to read, you will find it everywhere else. We are not going to repeat it here
        and call the repetition balance.
      </p>

      <h2>What we mean by hopeful</h2>
      <p>
        Hopeful does not mean impressed by a demo. A story belongs here when a person who does not follow AI can see a
        concrete good: a map of how a cell signals, a lesson a class can walk through, a computer someone can run by
        speaking, a proof a mathematician can actually check.
      </p>
      <p>
        We write the limit in the story. If the system was slow, wrong some of the time, or later disputed, that
        sentence stays in. A good thing with a boundary is still a good thing. A good thing with the boundary sanded
        off is an advertisement.
      </p>

      <h2>Sources, or it does not run</h2>
      <p>
        Every story ends with the original materials: the paper, the lab's own post, the X post when there is one, and
        the people who did the work. Read those. If our summary and the source disagree, believe the source. That
        disagreement is a correction waiting to happen.
      </p>
      <p>
        The <Link to="/people">people page</Link> gathers the X accounts those stories cite, with a short note on why
        their feed is worth having. It is not a ranking of who is right about AI. It is a way to depend on us a little
        less.
      </p>

      <h2>What you will not find</h2>
      <p>
        You will not find doom roundups. You will not find a promise that the technology is safe, finished, or on your
        side. One-sided is a choice of subject. It is not a claim that the other subject is fake.
      </p>

      <h2>What is still unsettled</h2>
      <p>
        Some pieces rest on a lab's own post, a creator's demo, or a proof that other mathematicians are still reading.
        Those limits stay in the story. A file that passes a computer check is not the same thing as a theorem the
        community has accepted. A musician's account of a practice session is not a study. Where a claim was only
        partly confirmed, the story says what was confirmed and what was not.
      </p>
      <p>
        Design samples can still be added as files. They stay off the site while <code>includeSamples</code> is false
        in <code>site.config.ts</code>. The name of the paper is the single <code>name</code> value in that same file.
      </p>

      <h2>How a story gets on the page</h2>
      <p>
        There is no content-management system. A story is a Markdown file in <code>content/stories</code>. The README
        describes every field. The site refuses to build if a file is missing a source, a date, or a plain-language
        explanation of why it matters. The archive should be something another editor, including an automated one, can
        add to without inventing a format.
      </p>

      <h2>A correction</h2>
      <p>
        If a story gets a fact wrong, the fix is the file. Change the sentence and the sources together. Until a
        corrections desk exists, that edit is the correction.
      </p>
      <p>
        <Link to="/">Return to the edition</Link>
      </p>
    </article>
  );
}

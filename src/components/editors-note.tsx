import { Link } from "react-router";

export function EditorsNote({ showingSamples }: { showingSamples: boolean }) {
  return (
    <section className="honesty" aria-labelledby="why-note">
      <div className="wrap honesty-grid">
        <div>
          <p className="kicker" id="why-note">
            Why this site exists
          </p>
          <p className="honesty-lead">We know this paper is one-sided.</p>
        </div>
        <div className="honesty-copy">
          <p>
            Mainstream coverage of AI is crowded with job losses, cyberattacks, extinction odds, and the cost of data
            centers. Those stories are easy to find, and a lot of them matter. This is the missing half: careful
            reports of AI put to a good use. Every story links to the original sources. The claim lives there.
          </p>
          {showingSamples ? (
            <p>What follows is a sample edition, marked as such, and not original reporting.</p>
          ) : null}
          <Link to="/about" className="note-link">
            Read the full note
          </Link>
        </div>
      </div>
    </section>
  );
}

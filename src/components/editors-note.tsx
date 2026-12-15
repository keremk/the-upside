import { Link } from "react-router";

export function EditorsNote({ showingSamples }: { showingSamples: boolean }) {
  return (
    <section className="honesty" aria-label="Why this site exists">
      <div className="wrap">
        <p className="honesty-line">
          <Link to="/about">I pick the optimistic side of AI. Here is why.</Link>
          {showingSamples ? <span> Sample stories are marked.</span> : null}
        </p>
      </div>
    </section>
  );
}

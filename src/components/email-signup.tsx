import { useState } from "react";

export function EmailSignup() {
  const [sent, setSent] = useState(false);

  return (
    <section className="briefing" id="briefing" aria-labelledby="briefing-title">
      <div className="wrap inner">
        <p className="kicker" style={{ color: "#d5e6dc" }}>
          The list
        </p>
        <h2 id="briefing-title">A short briefing, on the days there is something worth reading.</h2>
        <p>No countdown and no launch voice. One note, when the paper has a new story.</p>
        {sent ? (
          <p role="status">
            Nothing was saved. This preview does not keep your address and does not send mail. When the list opens, the
            form will say so here.
          </p>
        ) : (
          <form
            className="signup"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <label htmlFor="briefing-email">Email address</label>
            <div className="signup-row">
              <input
                id="briefing-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                placeholder="you@example.com"
              />
              <button type="submit">Request a note</button>
            </div>
            <p className="fine">Preview only. Submitting does not save your address and does not email you.</p>
          </form>
        )}
      </div>
    </section>
  );
}

---
title: "OpenAI’s Birch–Swinnerton-Dyer proofs verified in Lean"
date: "2026-12-20"
originalDate: "2026-12-19"
status: published
category: math
hero:
  image: /media/stories/openai-bsd-lean-verified.png
  fit: contain
  alt: "Editorial mathematical illustration of an elliptic curve over the rational numbers with rational points and an L-function curve crossing zero at s = 1, noting 48 of 48 Lean 4 kernel checks passed across six challenges."
  credit: "The Upside editorial illustration"
  creditUrl: "https://math.mit.edu/~drew/openai-bsd/"
  kind: generated
  focus: center
summary: "MIT mathematician Andrew Sutherland independently machine-checked OpenAI’s Lean 4 proofs of the weak Birch and Swinnerton-Dyer conjecture and five related theorems—48 of 48 checks passed."
whatHappened: |
  On 19 December 2026, OpenAI opened pull request #10 on its public `openai/math` repository, posting four manuscripts and 23,600 new Lean 4 source files covering the weak Birch and Swinnerton-Dyer (BSD) rank conjecture for elliptic curves over the rational numbers—one of the Clay Mathematics Institute’s seven Millennium Prize Problems—alongside finiteness of the Tate–Shafarevich group for elliptic curves over ℚ and abelian varieties over number fields, the full BSD formula over global function fields, and the Tate conjecture for divisors on surfaces over finite fields.

  Hours later on 20 December, MIT number theorist Andrew Sutherland, working with Claude Code, independently exported and rechecked all five comparator challenges plus a sixth he extracted from the BSD proof itself: the elliptic curve Riemann hypothesis over ℚ. Across 19,775 Lean modules totaling 2,937,788 lines (2,266,284 lines of code), Sutherland ran `lean4export`, `comparator`, and four additional independent Lean kernels on isolated, network-cut machines. Every single check—48 of 48, eight per challenge—exited clean using only standard Lean axioms (`propext`, `Classical.choice`, `Quot.sound`).

  Machine verification proves that each formal Lean theorem follows with mathematical certainty from Lean 4.34.1 and Mathlib’s definitions, but two caveats remain: mathematicians are still auditing the formal challenge statements and reading the roughly 1,000-page manuscripts by hand, and the full BSD leading-coefficient formula over ℚ remains open in general.
whyItMatters: |
  The Birch and Swinnerton-Dyer conjecture has stood open since the 1960s, linking the geometry of rational points on an elliptic curve to the behavior of its analytic L-function at a single point, s = 1. Until this week, it was widely regarded as one of the hardest unsolved problems in mathematics.

  Even more striking than the claim itself is the speed of independent verification. A 2.27-million-line proof that would take a human referee years to read was checked from scratch by multiple independent kernels in a single morning—extending the wave of AI-assisted proofs covered in [Beal’s conjecture](/stories/beal-conjecture-ai-proof), [the KLS conjecture](/stories/kls-conjecture-proved), and [earlier math claims under review](/stories/math-claims-under-review). As Harvard economist and mathematician Scott Duke Kominers noted on X while reading OpenAI’s Tate conjecture manuscript, the underlying "arithmetic tensor geometry" framework reframes deep number-theory questions as computational complexity resource budgets—a genuinely new conceptual bridge between computer science and pure mathematics.
sources:
  - type: other
    title: "Lean exports of OpenAI’s proofs of weak BSD and related results"
    url: "https://math.mit.edu/~drew/openai-bsd/"
    author: "Andrew Sutherland (MIT)"
    publication: "MIT Mathematics"
  - type: other
    title: "Add December 19 mathematics manuscripts and Lean formalizations (PR #10)"
    url: "https://github.com/openai/math/pull/10"
    author: "OpenAI"
    publication: "GitHub (openai/math)"
  - type: x
    url: "https://x.com/skominers/status/2134479832952037459"
    name: "Scott Duke Kominers"
    handle: skominers
    text: "Okay, this is super interesting—and possibly the most intuitive insight I've seen in an OpenAI math paper: Computational complexity as a refinement of the pigeonhole principle."
    posted: "2026-12-20"
people:
  - name: Scott Duke Kominers
    handle: skominers
    why: "Harvard mathematician and economist who highlighted the computational-complexity intuition inside OpenAI’s December 19 Tate conjecture manuscript."
---

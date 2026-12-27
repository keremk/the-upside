---
title: "OpenAI says its AI has now proved the full Birch–Swinnerton-Dyer conjecture"
date: "2026-12-27"
originalDate: "2026-12-25"
status: published
category: math
summary: "Six days after claiming the rank half of a $1 million Millennium Prize Problem, OpenAI posted eight manuscripts claiming the full Birch–Swinnerton-Dyer formula, for every abelian variety over a number field, with Lean formalizations."
whatHappened: |
  On 19 December 2026, OpenAI posted a claimed proof of the **rank** part of the Birch and Swinnerton-Dyer (BSD) conjecture for elliptic curves over the rational numbers. That result left the leading coefficient of the curve's L-function undetermined in general. On 27 December, OpenAI merged a "December 25" update to its public `openai/math` repository with eight new manuscripts, and OpenAI scientist Dan Roberts (`@danintheory`) announced it as "a (belated) merry update to our math repo."

  The headline claim, in the repository's words: "For every abelian variety over a number field, we prove that the leading coefficient of its L-function at 1 is exactly the value predicted by Birch and Swinnerton-Dyer. The order of vanishing equals the Mordell–Weil rank." Abelian varieties are higher-dimensional cousins of elliptic curves, and number fields extend the rational numbers, so the claim goes beyond the classical statement for elliptic curves over ℚ. One of the eight manuscripts is titled "The strong Birch and Swinnerton-Dyer conjecture for elliptic curves over ℚ". The others develop new machinery the repository calls "synthetic arithmetic cohomology", spread over four companion papers, plus results on Artin twists and the equivariant form of BSD.

  The same update added Lean formalizations, including comparator challenges named `StrongBSD`, `FCStrongBSD` and `NumberFieldBSD`. OpenAI president Greg Brockman (`@gdb`) shared it as "proof of the full Birch and Swinnerton-Dyer conjecture, including some related theory development."

  The caveats matter. The repository says its manuscripts were produced by an unnamed internal OpenAI model and are "best understood as a form of raw research data, rather than polished academic papers." Unlike the 19 December rank result, which MIT's Andrew Sutherland independently rechecked in Lean ([covered here](/stories/openai-bsd-lean-verified)), no outside mathematician has yet reported checking the new Lean files or reading the manuscripts. The Clay Mathematics Institute has not ruled on any BSD claim.
whyItMatters: |
  BSD, posed in the 1960s, ties the rational points on an elliptic curve to the behaviour of its L-function at a single point, s = 1. The weak form says the order of vanishing equals the rank; the strong form also pins down the exact leading coefficient, which bundles together the curve's arithmetic invariants. Settling both, and for all abelian varieties over number fields, would close one of the seven Millennium Prize Problems in its strongest form.

  The pace is the striking part. London mathematician Abhishek Saha told The Decoder the progress is "the clearest sign yet of something RSI-like going on internally," and called it "truly astonishing" that the model went from the weaker proof to the stronger one in six days while developing two new mathematical theories. It extends the run of AI math results on this site, from [Beal's conjecture](/stories/beal-conjecture-ai-proof) to the [rank part of BSD](/stories/openai-bsd-lean-verified). Until independent checks arrive, it remains a claim.
hero:
  image: /media/stories/openai-strong-bsd-full-formula.png
  alt: "Editorial illustration of an elliptic curve with rational points beside an L-function curve crossing zero, with the BSD rank formula and a note that the full leading-coefficient formula was claimed on December 25."
  credit: "The Upside editorial illustration"
  creditUrl: "https://github.com/openai/math/blob/main/history.md#december-25-2026"
  kind: generated
  focus: center
sources:
  - type: other
    title: "openai/math history: December 25, 2026"
    url: "https://github.com/openai/math/blob/main/history.md#december-25-2026"
    author: "OpenAI"
    publication: "GitHub (openai/math)"
  - type: other
    title: "Add December 25 mathematics manuscripts and Lean formalizations"
    url: "https://github.com/openai/math/commit/5fb5af031f96140e0879663415a68e2969072960"
    author: "OpenAI"
    publication: "GitHub (openai/math)"
  - type: x
    url: "https://x.com/danintheory/status/2137083755848438014"
    name: "Dan Roberts"
    handle: danintheory
    text: "We made a (belated) merry update to our math repo."
    posted: "2026-12-27"
  - type: x
    url: "https://x.com/gdb/status/2137109245749575957"
    name: "Greg Brockman"
    handle: gdb
    text: "proof of the full Birch and Swinnerton-Dyer conjecture, including some related theory development:"
    posted: "2026-12-27"
  - type: other
    title: "OpenAI says its AI has now solved the stronger version of a Millennium Prize Problem"
    url: "https://the-decoder.com/openai-says-its-ai-has-now-solved-the-stronger-version-of-a-millennium-prize-problem/"
    author: "Matthias Bastian"
    publication: "The Decoder"
people:
  - name: Dan Roberts
    handle: danintheory
    why: "OpenAI scientist who announced the December 25 update to OpenAI's math repository, which claims the full Birch–Swinnerton-Dyer formula."
  - name: Greg Brockman
    handle: gdb
    why: "OpenAI president who shared the repository update as a proof of the full Birch and Swinnerton-Dyer conjecture."
---

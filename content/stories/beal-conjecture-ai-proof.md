---
title: "OpenAI's AI claims a $1 million prize problem, and a new proof of Fermat"
date: "2026-12-16"
originalDate: "2026-12-15"
status: published
hero:
  image: /media/stories/beal-conjecture-ai-proof.png
  fit: contain
  alt: "First page of OpenAI's preprint Beal's conjecture and primes of order three, dated 14 December 2026, showing the abstract and the statement x^i + y^j = z^k."
  credit: "OpenAI, openai/math on GitHub"
  creditUrl: "https://github.com/openai/math/blob/main/history.md#december-14-2026"
  kind: photo
  focus: top
category: math
summary: "An unreleased OpenAI model has produced a proof of Beal's conjecture, a 1993 number-theory problem with a $1 million prize. The same proof gives a brand-new route to Fermat's Last Theorem. An MIT mathematician's independent machine check of the formal proof passed."
whatHappened: |
  Beal's conjecture says that if x^i + y^j = z^k in positive whole numbers, and every exponent is at least 3, then x, y, and z share a prime factor. When the exponents are equal, the same statement is Fermat's Last Theorem. The banker and amateur mathematician Andrew Beal posed the conjecture in 1993. The American Mathematical Society administers a $1 million prize for a proof.

  On 14 December, OpenAI added four manuscripts to its public openai/math repository. The 45-page preprint "Beal's conjecture and primes of order three" presents a proof of the conjecture. A companion paper presents a proof of the Erdős–Mollin–Walsh conjecture: no three consecutive whole numbers are all "powerful." OpenAI scientist Dan Roberts announced the batch with the line "We made a marginal update to our math repo."

  Andrew Sutherland at MIT then ran an independent check of OpenAI's Lean formalization: 925 modules and 176,218 lines. Everything passed, including two independent replays of the kernel, and the file uses only standard axioms. The Beal statement that was checked matches Formal Conjectures, the community's standard formal statement.

  Sutherland writes that whether the checked statements "say what the papers claim is a separate question, not settled by these checks." OpenAI says the Lean proof takes a different route from the paper, so the machine check covers the formal statement. It does not certify the paper's written argument. The other three manuscripts are not formalized. There is no peer review yet.

  Beal's conjecture is not a Millennium Prize Problem. Some coverage has described it that way. The $1 million prize is the one the American Mathematical Society administers. This is a company announcement in a month already full of AI math claims. The earlier batch is in [A rush of AI math claims, still under review](/stories/math-claims-under-review).
whyItMatters: |
  Fermat's Last Theorem took 358 years and a monumental proof by Andrew Wiles. A second, independent route, found by a machine, would be a landmark if the claim holds. This is also the first of the 2026 AI math claims attached to a famous cash prize.

  The part a reader can check today is the public file and Sutherland's independent run. A Lean check shows that a formal sentence has a proof. Whether that sentence is the famous theorem, and whether the prose paper is the same argument, is still open. Until working mathematicians sign off, this remains an unreviewed company claim.
sources:
  - type: other
    title: "openai/math: History, December 14, 2026"
    url: "https://github.com/openai/math/blob/main/history.md#december-14-2026"
    author: "OpenAI"
    publication: "GitHub"
  - type: paper
    title: "Beal's conjecture and primes of order three"
    url: "https://github.com/openai/math/blob/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf"
    author: "OpenAI"
    publication: "openai/math (preprint)"
  - type: other
    title: "Beal's conjecture and Fermat's Last Theorem: verification status"
    url: "https://math.mit.edu/~drew/beal/"
    author: "Andrew Sutherland"
    publication: "Massachusetts Institute of Technology"
  - type: other
    title: "'Alien genius': OpenAI's latest maths claims stun researchers"
    url: "https://www.nature.com/articles/d41586-026-04079-8"
    author: "Davide Castelvecchi"
    publication: "Nature"
  - type: other
    title: "OpenAI claims AI has proved Beal's conjecture"
    url: "https://www.bgnes.com/science/openai-claims-ai-has-proved-beal-s-conjecture"
    publication: "BGNES"
  - type: x
    url: "https://x.com/danintheory/status/2132744117432033454"
    name: "Dan Roberts"
    handle: danintheory
    text: "We made a marginal update to our math repo."
    posted: "2026-12-15"
people:
  - name: Dan Roberts
    handle: danintheory
    why: "OpenAI scientist who posts the company's math-repository updates, including the December batch claiming Beal's conjecture."
---

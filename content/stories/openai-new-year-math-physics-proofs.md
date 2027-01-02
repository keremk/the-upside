---
title: OpenAI's New Year papers tackle fluids, black holes and gravity
date: 2027-01-01
originalDate: 2026-12-31
status: published
category: math
summary: An unreleased OpenAI model published new results on fluid equations,
  naked singularities, gravitating bodies and the Langlands program, with Lean
  formalizations.
whatHappened: >
  On 31 December 2026, OpenAI added four families of manuscripts to its public
  mathematics repository. The work comes from an unnamed internal model, and
  OpenAI's Dan Roberts announced the update. All four families link to Lean
  documentation describing formalizations of the results.


  - **Fluids.** The Navier–Stokes equations describe how water and air move. The
  papers construct smooth starting flows that, with no outside force, break down
  after a finite time at any positive viscosity. Slightly changing the starting
  flow does not remove the breakdown. One of the Millennium Prize Problems
  concerns these equations.

  - **Black holes and light.** In 1969 Roger Penrose proposed cosmic censorship:
  gravitational collapse should hide its worst singularities inside black holes.
  OpenAI's papers construct vacuum spacetimes, meaning empty space governed by
  Einstein's equations, in which both the weak and strong versions fail. Light
  from regions of arbitrarily extreme curvature can escape in every direction.
  Caltech physicist John Preskill wrote that, if correct, this seems to settle
  in his favor a 1997 bet he and Kip Thorne made with Stephen Hawking.

  - **Gravitating bodies.** Another series studies when several bodies
  attracting one another can fly apart in finite time, and connects the
  probability of such escapes to the halting problem, the classic question no
  general algorithm can answer.

  - **Numbers and symmetry.** A 29-paper series introduces what it calls the
  arithmetic tensor curve. It presents a common approach to Langlands
  reciprocity for general linear groups and the grand Riemann hypothesis, plus
  results on the Artin, Hasse–Weil, Fontaine–Mazur and Bloch–Kato conjectures.
  OpenAI makes no priority claim for results also established elsewhere.


  OpenAI itself describes the repository as raw research data and warns that
  results without formalizations could have issues. Even formal proofs still
  need mathematicians to check that the formal statements match the classical
  problems.


  **Update, 2 January:** On 1 January 2027 Andrew Sutherland’s verification
  page reported that all **88** checks passed for OpenAI’s Lean proofs of
  eleven number-theory statements (family 389, “The arithmetic tensor curve”),
  out of a series of **39** papers—**8** checks each. The set includes the
  grand Riemann hypothesis for standard and Rankin–Selberg L-functions,
  generalized Ramanujan, strong Artin, and Langlands reciprocity cases. These
  eleven statement files total **4,598** lines, much shorter than gln’s custom
  vocabulary; each imports only Mathlib. Sutherland says whether they match
  what the scope document and papers claim is a separate question, which the
  page does not address. This is a separate proof effort from the anonymous
  [gln library](/stories/langlands-gln-lean-proof).
whyItMatters: >
  Each result tells mathematicians something concrete about the limits of famous
  theories. The fluid and black-hole papers would be counterexamples if they
  hold up: they show that widely expected behavior is not universal. The
  number-theory series offers a different, more unified route toward claims also
  made in the [anonymous Langlands Lean
  library](/stories/langlands-gln-lean-proof), and eleven of those
  Mathlib-only statements now have all independent checks green.


  The release follows earlier OpenAI work on [Beal's
  conjecture](/stories/beal-conjecture-ai-proof) and the [Birch and
  Swinnerton-Dyer conjecture](/stories/openai-bsd-lean-verified). All of it is
  public, so researchers can read the proofs and run the checks themselves.
  Passing Lean checks is not the same as confirming that the formal statements
  match the classical claims in the papers.
hero:
  image: /media/stories/openai-new-year-math-physics-proofs.jpg
  alt: Two spacetime diagrams showing light from near a singular point reaching
    distant observers
  credit: OpenAI
  creditUrl: https://github.com/openai/math/blob/main/preprints/Vacuum-gravitational-collapse-I-Failure-of-weak-and-strong-cosmic-censorship-in-vacuum-December-30-2026/paper.pdf
  kind: photo
  focus: center
  fit: contain
sources:
  - type: blog
    title: "OpenAI math repository history: December 31, 2026"
    url: https://github.com/openai/math/blob/main/history.md#december-31-2026
    author: OpenAI
    publication: GitHub
  - type: paper
    title: "Vacuum gravitational collapse I: Failure of weak and strong cosmic
      censorship in vacuum"
    url: https://github.com/openai/math/blob/main/preprints/Vacuum-gravitational-collapse-I-Failure-of-weak-and-strong-cosmic-censorship-in-vacuum-December-30-2026/paper.pdf
    author: OpenAI
    publication: GitHub
  - type: x
    url: https://x.com/danintheory/status/2138766014485864878
    name: Dan Roberts
    handle: danintheory
    posted: 2026-12-31
  - type: x
    url: https://x.com/preskill/status/2138807056434188412
    name: John Preskill
    handle: preskill
    posted: 2027-01-01
  - type: other
    title: Lean formalization scope for cosmic censorship
    url: https://github.com/openai/math/blob/main/lean/docs/390.md
    author: OpenAI
    publication: GitHub
  - type: other
    title: Verification of OpenAI Lean proofs for the arithmetic tensor curve
    url: https://math.mit.edu/~drew/arithmetic-tensor-curve/
    author: Andrew V. Sutherland
    publication: Massachusetts Institute of Technology
people:
  - name: Dan Roberts
    handle: danintheory
    why: OpenAI scientist who announced the 31 December release and studies gravity
      and deep learning.
  - name: John Preskill
    handle: preskill
    why: Caltech theoretical physicist who explained how the cosmic censorship
      result relates to his 1997 bet with Stephen Hawking.
---

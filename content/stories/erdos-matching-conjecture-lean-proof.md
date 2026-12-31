---
title: "An AI engineer's holiday proof of a 1965 Erdős conjecture"
date: "2026-12-31"
originalDate: "2026-12-22"
status: published
category: math
summary: "Rasmus Hjulskov, who calls himself an AI engineer rather than a mathematician, pointed AI tools at the Erdős matching conjecture and posted a complete Lean proof. Independent rechecks pass. No human referee yet."
whatHappened: |
  Take 9 people and list pairs of them, with one rule: you must never be able to pick 4 pairs with nobody in common. How many pairs can the list hold? In **1965** Paul Erdős conjectured that the best you can do is always one of two simple designs: all pairs among a small group (here 7 people, 21 pairs), or all pairs that touch a few fixed "hub" people (here 3 hubs, also 21 pairs). His conjecture covers groups of any size, not just pairs, and it is listed as Erdős problem #1020.

  On **22 December 2026**, **Rasmus Hjulskov** ([@RasmusHjulskov](https://x.com/RasmusHjulskov/status/2135320687929602436)), an AI systems engineer, posted that he had pointed his AI tools at it over the holidays and had a computer-assisted proof candidate. The [repository](https://github.com/rasmushjulskov/erdos-matching-conjecture) now holds a 25-page paper and a full Lean proof of the whole theorem, including exactly which families are the best.

  - The argument turns a counterexample into a system of inequalities, then uses **229 certificates** to show that system has no solution. Lean's kernel recomputes all of them.
  - The main theorem is proved against the statement in Google DeepMind's [Formal Conjectures](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/1020.lean) library. A second checker, con-ron, passed **36,581** declarations.
  - On 23 December he [reported](https://x.com/RasmusHjulskov/status/2135714511709675994) that **Erdős Problem a Day** had rebuilt it, rerun all 6,061 checks and listed it as verified (computer-assisted).

  He is blunt about the limits. The README says no human expert has reviewed it yet, and the reviews so far were done by AI systems. A third checker, NanoDa, has given no verdict. Lean also does not check whether the paper credits earlier work correctly.
whyItMatters: |
  The matching conjecture is a basic question about how much can fit before something is forced to overlap, and it stood open for six decades. A complete, machine-checked answer from someone outside the field would have been unthinkable a few years ago.

  It joins a run of AI-assisted results this site has covered, from [Brocard's factorial puzzle](/stories/brocard-ramanujan-lean-proof) to the [Langlands claim](/stories/langlands-gln-lean-proof). The Lean check settles whether the steps are valid. A human read is still the step that turns a checked file into accepted mathematics.
hero:
  image: "/media/stories/erdos-matching-conjecture-lean-proof.jpg"
  alt: "Drawn cover: on the left, seven points with every pair joined; on the right, three hub points joined to each other and to six outer points. Each design has 21 pairs and no 4 disjoint ones."
  credit: "The Upside illustration"
  creditUrl: "https://github.com/rasmushjulskov/erdos-matching-conjecture"
  kind: "generated"
sources:
  - type: "other"
    title: "Erdős matching conjecture (Problem 1020): paper and complete Lean proof"
    url: "https://github.com/rasmushjulskov/erdos-matching-conjecture"
    author: "Rasmus Hjulskov"
    publication: "GitHub"
  - type: "x"
    url: "https://x.com/RasmusHjulskov/status/2135320687929602436"
    name: "Rasmus Hjulskov"
    handle: "RasmusHjulskov"
    text: "I'm an AI engineer, not a mathematician. Over the holidays I pointed my AI tools at Erdős problem 1020, the Erdős matching conjecture. The result is a computer-assisted proof candidate. It has NOT been independently reviewed."
    posted: "2026-12-22"
  - type: "x"
    url: "https://x.com/RasmusHjulskov/status/2135714511709675994"
    name: "Rasmus Hjulskov"
    handle: "RasmusHjulskov"
    text: "Erdős Problem a Day lists my proof of the Erdős matching conjecture (#1020) as VERIFIED (computer-assisted). They rebuilt it, reran all 6,061 checks and started their own checker. The reviewers were AI. No human has refereed it yet."
    posted: "2026-12-23"
  - type: "other"
    title: "Erdős Problem 1020 in Formal Conjectures"
    url: "https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/1020.lean"
    author: "Google DeepMind"
    publication: "GitHub"
people:
  - name: "Rasmus Hjulskov"
    handle: "RasmusHjulskov"
    why: "AI systems engineer who posted the Lean proof of the Erdős matching conjecture and documents exactly what has and has not been checked."
---

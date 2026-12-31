---
title: "Only 4, 5 and 7: AI helps settle a 150-year-old factorial puzzle"
date: "2026-12-31"
originalDate: "2026-12-16"
status: published
category: math
summary: "Is n! + 1 ever a perfect square beyond 4!, 5! and 7!? Florent Tariolle and GPT-6.3 agents produced a computer-checked proof that it never is, and DeepMind's open-problem list now marks it solved."
whatHappened: |
  Multiply the numbers from 1 to 4 and you get 24; add one and you get 25, which is 5². It works for 5 (121 = 11²) and for 7 (5,041 = 71²). In **1876** Henri Brocard asked whether it ever happens again, and Srinivasa Ramanujan asked the same in **1913**. Paul Erdős listed it too, as problem #398. In 2020, Andrew Epstein and Jacob Glickman checked the first quadrillion cases and found nothing new, but that still left infinitely many.

  On **15–16 December 2026**, **Florent Tariolle** posted a [9-page paper](https://arxiv.org/abs/2612.26449) and a [Lean proof](https://github.com/Tariolle/brocard-ramanujan) that the answer is no: 4, 5 and 7 are the only ones. On [his write-up](https://tariolle.com/brocard/), titled "I solved Erdős problem #398 with GPT-6.3", he describes directing AI agents first to OpenAI's work on the abc conjecture and then to its work on [Beal's conjecture](/stories/beal-conjecture-ai-proof). An estimate from that work, applied twice in opposite directions, rules out every case from one million upward. Lean then checks each of the remaining **999,992** cases with a short arithmetic certificate.

  - The proof uses only Lean's three standard axioms, with no shortcuts that skip the checker.
  - The volunteer site **Erdős Problem a Day** rebuilt it, matched it to the statement in Google DeepMind's [Formal Conjectures](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/398.lean) library and rechecked it, in a review it describes as AI-assisted.
  - The **Palomar** registry recorded it on 18 December after three separate proof checkers passed it, and Formal Conjectures now lists problem 398 as solved, citing Tariolle.
  - Alex Berish posted a second, independent Lean proof using the same two-way idea. A [follow-up paper](https://arxiv.org/abs/2612.33466) on 20 December extends the method to related equations from a 2008 paper by Kihel and Luca.
whyItMatters: |
  This is the kind of question a schoolchild can check by hand and professionals could not close for 150 years. Here the answer comes with a proof that a computer has checked line by line, which anyone can rerun.

  It also shows a pattern. Tools that AI labs built for one famous problem, here OpenAI's formalized estimates, are being picked up by others and reused on different problems within weeks. The caveats: the papers are preprints, the reviews so far were done with AI help rather than by a journal referee, and the proof builds on OpenAI's formalized inequality rather than standing entirely on its own.
hero:
  image: "/media/stories/brocard-ramanujan-lean-proof.jpg"
  alt: "Drawn cover: grids of 5 by 5, 11 by 11 and 71 by 71 tiles labelled 4! + 1 = 5², 5! + 1 = 11² and 7! + 1 = 71², under the line that n! + 1 is a perfect square only three times."
  credit: "The Upside illustration"
  creditUrl: "https://tariolle.com/brocard/"
  kind: "generated"
sources:
  - type: "paper"
    title: "A Lean Proof of the Brocard-Ramanujan Conjecture"
    url: "https://arxiv.org/abs/2612.26449"
    author: "Florent Tariolle"
    publication: "arXiv"
  - type: "blog"
    title: "Brocard's problem: I solved Erdős problem #398 with GPT-6.3"
    url: "https://tariolle.com/brocard/"
    author: "Florent Tariolle"
    publication: "tariolle.com"
  - type: "other"
    title: "Tariolle/brocard-ramanujan: Lean proof and verification record"
    url: "https://github.com/Tariolle/brocard-ramanujan"
    author: "Florent Tariolle"
    publication: "GitHub"
  - type: "paper"
    title: "Lean Proofs of Two Generalizations of the Brocard-Ramanujan Conjecture"
    url: "https://arxiv.org/abs/2612.33466"
    author: "Florent Tariolle"
    publication: "arXiv"
  - type: "other"
    title: "Erdős Problem 398 in Formal Conjectures"
    url: "https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/398.lean"
    author: "Google DeepMind"
    publication: "GitHub"
  - type: "x"
    url: "https://x.com/Jose_A_Alonso/status/2134631053763481706"
    name: "José A. Alonso"
    handle: "Jose_A_Alonso"
    text: "A Lean proof of the Brocard-Ramanujan conjecture. ~ Florent Tariolle."
    posted: "2026-12-20"
people:
  - name: "José A. Alonso"
    handle: "Jose_A_Alonso"
    why: "Mathematician in computational logic who posts a steady stream of new Lean proofs and formal-math papers, including this one."
---

---
title: "A 67-year-old geometry conjecture now has a proof mathematicians have checked"
date: "2026-12-17"
originalDate: "2026-10-06"
status: published
category: math
summary: "OpenAI released a proof of Nagata's conjecture, a question about curves in the plane open since 1959. Since then algebraic geometers have rewritten and checked the argument, and one concluded it is reasonable to declare the conjecture a theorem."
whatHappened: |
  In 1959, the mathematician Masayoshi Nagata solved Hilbert's 14th problem. On the way, he conjectured a limit on plane curves: for 10 or more points in general position in the plane, a curve's degree has to be bigger than the sum of how many times it passes through those points, divided by the square root of the number of points. He proved it when the number of points is a square, and asked whether it holds for every number from 10 up.

  On 6 October 2026, OpenAI released a manuscript, dated 23 September, claiming a proof of the conjecture, together with a Lean formalization of the statement and the proof.

  Other mathematicians then went through it. Jenia Tevelev posted notes on 21 October giving an expanded account of what he called OpenAI's "remarkably simple proof". On 1 December, Thomas Eckl of the University of Liverpool posted a self-contained proof that follows OpenAI's manuscript as closely as possible, and checked that the Lean statement really corresponds to Nagata's conjecture. He concluded that "it is reasonable to declare that Nagata's Conjecture is a theorem". On 8 December, Atsushi Ito posted a different route, using Newton–Okounkov bodies, that also deduces the conjecture.
whyItMatters: |
  This is a case where an AI proof has been read, rewritten and re-derived by specialists, which is how a claimed proof becomes accepted mathematics. It adds to the run of AI math results on this site, from [A rush of AI math claims, still under review](/stories/math-claims-under-review) to [OpenAI's AI claims a $1 million prize problem, and a new proof of Fermat](/stories/beal-conjecture-ai-proof).

  Eckl also criticized the Lean code, calling it hard to follow, with unstructured files and long lists of assumptions. His checks confirm the formalized statement matches the conjecture; they are not a journal's peer review.
hero:
  image: /media/stories/nagata-conjecture-verified.jpg
  fit: contain
  alt: "The Lean statement of Nagata's conjecture, as reproduced in Thomas Eckl's paper checking OpenAI's formalization."
  credit: "Thomas Eckl, arXiv:2612.02169"
  creditUrl: "https://arxiv.org/abs/2612.02169"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "Nagata's Conjecture: Proof and Lean Formalization by Open AI"
    url: "https://arxiv.org/abs/2612.02169"
    author: "Thomas Eckl"
    publication: "arXiv"
  - type: paper
    title: "On OpenAI's proof of the Nagata conjecture"
    url: "https://arxiv.org/abs/2610.30050"
    author: "Jenia Tevelev"
    publication: "arXiv"
  - type: paper
    title: "Nagata's conjecture and multipoint Seshadri constants via Newton–Okounkov bodies"
    url: "https://arxiv.org/abs/2612.12634"
    author: "Atsushi Ito"
    publication: "arXiv"
  - type: paper
    title: "Nagata's Conjecture for Plane Curves"
    url: "https://github.com/openai/math/blob/main/preprints/Nagatas-Conjecture-for-Plane-Curves-September-23-2026/main.pdf"
    author: "OpenAI"
    publication: "openai/math on GitHub"
  - type: x
    url: "https://x.com/Math_files/status/2114644580947870192"
    name: Math Files
    handle: Math_files
    posted: "2026-10-26"
people:
  - name: OpenAI
    handle: OpenAI
    why: "OpenAI's research account; its openai/math repository holds the manuscripts and Lean files behind recent AI proofs, including Nagata's conjecture."
  - name: Dan Roberts
    handle: danintheory
    why: "An OpenAI scientist who posts the lab's math releases, including the batches of manuscripts with Lean formalizations."
---

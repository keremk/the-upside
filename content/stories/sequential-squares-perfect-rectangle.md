---
title: "AI helps solve a $100 puzzle: squares of side 1, 2, 3 and up fill one rectangle"
date: "2026-12-28"
originalDate: "2026-12-27"
status: published
category: math
summary: "Nao Morikawa and GPT-6.3 Astra found a way to tile one rectangle with exactly one square of every size from 1 up to n. The catch: n has 602,061 digits. Lean checked the proof."
whatHappened: |
  Take one square of side 1, one of side 2, one of side 3, and so on. Can they ever fill a single rectangle with no gaps and none left over? Puzzle maker Ed Pegg Jr. offered **$100** for such a rectangle on his MathPuzzle site, where the problem was discussed as far back as December 2006.

  On 27 December 2026, Nao Morikawa posted an answer on the preprint server Hexagon: yes. The example uses **n = 3 × 2^2,000,000** squares, a number **602,061 digits** long. The construction sets aside some squares in advance to fill the gaps left by the others, then shifts area between prepared groups until every gap is filled exactly.

  Morikawa chose the problem and directed the work. According to the provenance statement, AI assistants, including OpenAI's Codex with GPT-6.3 Astra, developed the construction, worked out the proof, drafted the paper and wrote the Lean formalization. Two fresh machines rebuilt the Lean proof the same day with matching results. Morikawa writes that they understand parts of the argument but have "not independently checked the full proof or the Lean code."

  The work builds on a recent result by the pseudonymous author Sinity, who showed the squares could be split into two or more rectangles.
whyItMatters: |
  Getting the total area right is easy. The squares from 1 to 24 add up exactly to a 70 × 70 square, yet that arrangement was proved impossible in a 2026 journal paper. This result shows that at least one solution exists.

  Nobody knows the smallest one. The paper makes no claim about 47 or 48 squares, the sizes Pegg's page mentions, and the proof has not been peer reviewed. Like [the Lean-verified BSD proof](/stories/openai-bsd-lean-verified), the confidence here rests on a machine check.
hero:
  image: /media/stories/sequential-squares-perfect-rectangle.jpg
  alt: "A drawn cover of nested colored squares beside the words '1, 2, 3 … one of each.' and '602,061 digits'. Made for this story because the paper has no figure."
  credit: "Drawn for The Upside"
  creditUrl: "https://hexagonmath.org/abs/2612.09192"
  kind: generated
sources:
  - type: paper
    title: "A perfect sequential rectangle with one square of each side from 1 to n"
    url: "https://hexagonmath.org/abs/2612.09192"
    author: "Nao Morikawa"
    publication: "Hexagon"
  - type: other
    title: "perfect-sequential-rectangle-lean"
    url: "https://github.com/cahlchang/perfect-sequential-rectangle-lean"
    author: "Nao Morikawa"
    publication: "GitHub"
  - type: other
    title: "Prize problems"
    url: "https://www.mathpuzzle.com/prizes.html"
    author: "Ed Pegg Jr."
    publication: "MathPuzzle"
  - type: paper
    title: "Consecutive squares in disjoint rectangles"
    url: "https://hexagonmath.org/abs/2612.05604"
    author: "Sinity"
    publication: "Hexagon"
people: []
---

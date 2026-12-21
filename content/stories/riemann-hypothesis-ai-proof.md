---
title: "AI helps prove the Riemann hypothesis, and Science names the math wave"
date: "2026-12-21"
originalDate: "2026-11-20"
status: published
category: math
hero:
  image: /media/stories/riemann-hypothesis-ai-proof.jpg
  alt: "Science’s 2026 Breakthrough of the Year illustration: a circuit-board butterfly rising from a glowing microchip, wings marked with mathematical symbols."
  credit: "Adrià Voltà / Science"
  creditUrl: "https://www.science.org/content/article/breakthrough-2026"
  kind: photo
  focus: center
summary: "Anthropic mathematician Levent Alpöge released a Lean proof of the Riemann hypothesis built with Claude. Independent checkers certified it, and Science made the AI math wave its 2026 Breakthrough of the Year."
whatHappened: |
  On 20 November 2026, Levent Alpöge, an in-house mathematician at Anthropic, posted a claim that he and Claude had proved the Riemann hypothesis—the 1859 conjecture about a hidden pattern in how prime numbers are spread. In plain terms, the hypothesis says that the non-trivial zeros of the Riemann zeta function all sit on one vertical line in the complex plane; if that is true, primes fluctuate around a simple curve without wild outliers. Alpöge released a Lean library of about 17 million lines that formally verifies a broad version of the claim, including the generalized Riemann hypothesis for Dirichlet L-functions.

  The next day, the Lean FRO and the Mathlib Initiative issued a joint statement certifying that both the statement and the proof are correct. The statement matches Mathlib’s vetted `RiemannHypothesis`; comparator tools confirmed that the library proves that exact statement; and several independent proof kernels accepted the export. MIT mathematician Andrew Sutherland independently recompiled and rechecked the work on isolated machines.

  On 17 December 2026, *Science* named “the AI revolution in math” its 2026 Breakthrough of the Year, with the Riemann result at the center. Experts had by then reduced the original library to about 300,000 lines, but a human-readable explanation of the ideas will take much longer. Machine verification and independent mathematicians say the formal proof holds; humans do not yet fully understand why. This site is not claiming any Clay Mathematics Institute prize outcome.
whyItMatters: |
  The Riemann hypothesis had stood open for 167 years and sits among the Clay Millennium Prize Problems. A machine-checked proof that independent groups have certified is a landmark for both number theory and AI-assisted mathematics—following earlier formal wins covered in [a rush of AI math claims](/stories/math-claims-under-review), [OpenAI’s Birch–Swinnerton-Dyer Lean checks](/stories/openai-bsd-lean-verified), and [Beal’s conjecture](/stories/beal-conjecture-ai-proof).

  The excitement comes with a hard limit: a proof no person can yet explain is only half of what mathematics usually wants. Understanding the argument remains open work, even after the Lean checks pass.
sources:
  - type: blog
    title: "Lean verification of the Riemann Hypothesis"
    url: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/"
    author: "Lean FRO and Mathlib Initiative"
    publication: "Lean community blog"
  - type: other
    title: "Verification files for the Lean proof of the Riemann Hypothesis"
    url: "https://math.mit.edu/~drew/grh/index.html"
    author: "Andrew Sutherland (MIT)"
    publication: "MIT Mathematics"
  - type: other
    title: "Science’s 2026 Breakthrough of the Year: AI transforms math"
    url: "https://www.science.org/content/article/breakthrough-2026"
    author: "Tom Howarth"
    publication: "Science"
  - type: other
    title: "AI may have solved math’s greatest mystery. Can humans understand the answer?"
    url: "https://www.science.org/content/article/ai-may-have-solved-math-s-greatest-mystery-can-humans-understand-answer"
    author: "Zack Savitsky"
    publication: "Science"
  - type: other
    title: "The AI Riemann hypothesis proof is true, independent mathematicians confirm"
    url: "https://www.scientificamerican.com/article/the-ai-riemann-hypothesis-proof-is-almost-certainly-true-independent-mathematicians-attest/"
    author: "Clara Moskowitz"
    publication: "Scientific American"
people:
  - name: Levent Alpöge
    handle: __alpoge__
    why: "Anthropic mathematician who released the Lean proof of the Riemann hypothesis produced with Claude on 20 November 2026."
---

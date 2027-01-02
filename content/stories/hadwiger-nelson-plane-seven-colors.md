---
title: "OpenAI claims the plane needs exactly seven colors for unit distance"
date: "2027-01-02"
originalDate: "2026-12-31"
status: published
category: math
summary: "A 248-page OpenAI manuscript argues that coloring the infinite plane so points one unit apart get different colors takes exactly seven colors, with a Lean formalization in its public math repository."
whatHappened: |
  OpenAI published a [248-page manuscript](https://github.com/openai/math/blob/main/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf) (dated 9 December, added to its public repository on 31 December 2026) claiming to resolve the Hadwiger–Nelson problem: exactly seven colors are needed to color every point of an infinite flat plane so that any two points exactly one unit apart have different colors.

  Edward Nelson posed the problem in 1950. John Isbell’s hexagonal tiling showed that seven colors suffice. The lower bound was four until 2018, when Aubrey de Grey showed five are needed. An earlier OpenAI paper ruled out five, leaving six or seven.

  The new paper proves that every six-coloring, without regularity assumptions, has two points of the same color one unit apart. It uses a transfer theorem and a computer-assisted classification of boundary configurations. OpenAI also provides a [Lean formalization](https://github.com/openai/math/blob/main/lean/docs/158.md) of the claimed result. That documentation is OpenAI’s own; this is OpenAI’s claimed proof with its Lean formalization, not a broad human peer review.
whyItMatters: |
  Settling a seventy-five-year-old coloring question would close one of the cleanest open problems in combinatorial geometry: a single forbidden distance that forces a seventh color. It joins other recent formal math drops on this site, from [OpenAI’s New Year math and physics papers](/stories/openai-new-year-math-physics-proofs) to the [Erdős matching conjecture in Lean](/stories/erdos-matching-conjecture-lean-proof) and [sequential squares filling a perfect rectangle](/stories/sequential-squares-perfect-rectangle).

  The result is OpenAI’s claim, with a Lean package it maintains. Independent mathematicians still need to check that the formal statements match the classical problem.
hero:
  image: /media/stories/hadwiger-nelson-plane-seven-colors.jpg
  alt: "Figure 2 from OpenAI's paper: two nearest closed hexagons of the same color, and a related hexagon 2H with a segment of length square root of 7 over 2."
  credit: "OpenAI"
  creditUrl: "https://github.com/openai/math/blob/main/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf"
  kind: photo
  focus: center
  fit: contain
sources:
  - type: paper
    title: "The chromatic number of the Euclidean plane is seven"
    url: "https://github.com/openai/math/blob/main/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf"
    author: "OpenAI"
    publication: "OpenAI math repository"
  - type: other
    title: "Lean formalization documentation for the chromatic number of the plane"
    url: "https://github.com/openai/math/blob/main/lean/docs/158.md"
    author: "OpenAI"
    publication: "GitHub"
  - type: x
    url: "https://x.com/OpenAI"
    name: "OpenAI"
    handle: OpenAI
people:
  - name: "OpenAI"
    handle: OpenAI
    why: "Published the manuscript claiming the chromatic number of the Euclidean plane is seven, with a Lean formalization in its public math repository."
---

---
title: "A Lean library puts quantum topology on the formal map"
date: "2026-12-23"
status: published
category: math
summary: "Quantum topologist David Jordan and Anthropic engineers released a Lean 4 library of 356,343 files—about 77 million lines—covering a frontier field that was almost absent from Lean, plus open tools to build and audit formal math at scale."
whatHappened: |
  On 23 December 2026, quantum topologist Prof. David Jordan published a guest post on Anthropic’s research site describing a Lean 4 formal-mathematics library for quantum topology, built with Anthropic engineers. The open repository is maintained by David Jordan and Shayne Longpre. It covers knots and braids, 3- and 4-manifolds, quantum groups, tensor categories, topological field theories, knot homologies, and topological phases—areas that were previously almost unrepresented in Lean.

  The library holds **356,343** Lean files and about **77 million** lines of Lean 4. It proves **1,819** results, organized under **421** landmark “pinnacles”: **380** are fully proved, including the cobordism hypothesis and the geometric Langlands equivalence in characteristic zero in the authors’ own formulation; **34** contain conjectures stated without proof; in **5**, Lean contradicted their reading of a listed published result or part of one; **1** leaves a result open; and **1** holds a published result not yet proved here. Beyond the pinnacles, it also proves **62** theorems that check that definitions match their sources.

  The same effort released an open-source toolkit for building, testing, and auditing formal mathematics at scale. Anthropic’s audit tools also spot-checked six external AI math repositories (**13,605** sampled entries) and found about **1%** carried critical or major errors (ranging from **0.2%** to **1.6%** across libraries)—a concrete reason automated auditing matters as AI formalization grows.
whyItMatters: |
  Formal math libraries are only as useful as their definitions. A frontier field without Lean foundations cannot host the next machine-checked proof. Putting quantum topology into a shared, audited library—and shipping the tools that built it—gives mathematicians somewhere to stand, in the same spirit as earlier Upside coverage of [the AI Riemann proof](/stories/riemann-hypothesis-ai-proof) and [the enormous theorem formalization](/stories/enormous-theorem-formalized).

  The library is a research snapshot, not a finished Mathlib merger. Audits of outside repositories flag suspected errors that still need human confirmation, and the maintainers are clear that definitions, not just proofs, are where formalization can go wrong.
hero:
  image: /media/stories/quantum-topology-lean-golden-library.jpg
  alt: "Anthropic research art for the quantum topology Lean library: a Pythagorean right-triangle diagram split between aged mathematical tables and a modern blue dotted pattern."
  credit: "Anthropic / David Jordan"
  creditUrl: "https://www.anthropic.com/research/tools-for-a-golden-library"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "Tools for building a golden library for all of mathematics"
    url: "https://www.anthropic.com/research/tools-for-a-golden-library"
    author: "David Jordan"
    publication: "Anthropic"
  - type: other
    title: "formal-math-library/quantum-topology"
    url: "https://github.com/formal-math-library/quantum-topology"
    author: "David Jordan and Shayne Longpre"
    publication: "GitHub"
  - type: x
    url: "https://x.com/AnthropicAI/status/2135847190467641383"
    name: "Anthropic"
    handle: AnthropicAI
    posted: "2026-12-23"
people:
  - name: Anthropic
    handle: AnthropicAI
    why: "Published David Jordan’s guest post on the quantum topology Lean library and the open toolkit for building and auditing formal math at scale."
---

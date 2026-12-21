---
title: "AI partially constructs the Yang-Mills field—Millennium problem still open"
date: "2026-12-21"
originalDate: "2026-11-10"
status: published
category: physics
hero:
  image: /media/stories/yang-mills-partial-construction.jpg
  alt: "Quanta Magazine illustration of a glowing four-dimensional field landscape with faint Yang-Mills equations and particle diagrams in the background."
  credit: "Kristina Armitage / Quanta Magazine"
  creditUrl: "https://www.quantamagazine.org/ai-comes-for-quantum-field-theory-partially-solving-yang-mills-millennium-problem-20261209/"
  kind: photo
  focus: center
summary: "Two AI-assisted groups built rigorous short-distance constructions of four-dimensional quantum Yang-Mills. The mass gap and uniqueness at long distances remain open, so the Millennium problem is not solved."
whatHappened: |
  Quanta Magazine reported on 9 December 2026 that two groups, using internal models from OpenAI and Anthropic, produced rigorous constructions of the four-dimensional quantum Yang-Mills field—the theory behind the force that holds protons together, and one of the Clay Millennium Prize Problems.

  OpenAI announced a partial Yang-Mills construction on 26 October. Independent “shepherds” posted its Lean code, more than a million lines, on 10 November, confirming that statistical measurements of the field approach unique values as a short-distance cutoff vanishes—completing “step one” of Tadeusz Balaban’s 1980s program. Progress on long distances was softer: measurements stay bounded, but uniqueness is not shown. The proof does not address the mass gap.

  Ethan Sussman of Northwestern and Levent Alpöge of Anthropic used Claude to extend Balaban’s program. They posted a roughly 1,400-page proof on 9 November and a Lean version on 20 November. Like OpenAI’s result, it constructs a unique field at short distances but not uniqueness at long distances, and it does not prove a mass gap. Mathematical physicist Kasia Rejzner said of the foundations: “These are appropriate mathematical foundations for describing the world.”

  OpenAI also released a complete mass-gap proof for the simpler sigma model in October, which experts are still decoding. The full Yang-Mills Millennium problem remains open.
whyItMatters: |
  Physicists have used quantum field theory with enormous experimental success for decades, while mathematicians lacked a construction of the exact interacting four-dimensional field those approximations describe. Completing Balaban’s short-distance step—twice, with machine-checked Lean—revives a dormant program and supports the way physicists already think about the theory.

  Related physics formalization on this site includes [a quantum Gibbs Markov proof](/stories/quantum-gibbs-markov-proof) and [Standard Model lattice work](/stories/standard-model-lattice). The prize problem asks for more: uniqueness over long distances and a mass gap. Neither AI construction delivers that yet.
sources:
  - type: other
    title: "AI Comes for Quantum Field Theory, Partially Solving Yang-Mills Millennium Problem"
    url: "https://www.quantamagazine.org/ai-comes-for-quantum-field-theory-partially-solving-yang-mills-millennium-problem-20261209/"
    author: "Charlie Wood"
    publication: "Quanta Magazine"
people:
  - name: Levent Alpöge
    handle: __alpoge__
    why: "Anthropic mathematician who, with Ethan Sussman, used Claude to extend Balaban’s program toward a short-distance Yang-Mills construction."
---

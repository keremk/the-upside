---
title: "GPT-6.3 Astra helps prove a major quantum physics conjecture"
date: "2026-12-19"
originalDate: "2026-12-17"
status: published
category: physics
hero:
  image: /media/stories/quantum-gibbs-markov-proof.png
  fit: contain
  alt: "Diagram of a quantum system partitioned into region A, separating buffer B of width R, and outer region C, showing the exponential decay bound on conditional mutual information."
  credit: "Hideaki Nishikawa and Tomotaka Kuwahara, arXiv:2612.29166"
  creditUrl: "https://arxiv.org/abs/2612.29166"
  kind: photo
  focus: center
summary: "Physicist Isaac Kim posted a proof of the global Markov property of quantum Gibbs states whose core argument was discovered by GPT-6.3 Astra, settling a long-standing open problem in many-body physics."
whatHappened: |
  On 17 December 2026, quantum information physicist Isaac H. Kim posted a preprint on Hexagon proving the global Markov property of quantum Gibbs states for arbitrary locally interacting many-body systems at every positive temperature. Listed as Problem B27 on Open Quantum Problems, the conjecture asks whether a separating buffer region B screens quantum correlations—measured by conditional mutual information—between two macroscopic regions A and C so that correlations decay exponentially with distance at any temperature, not just high temperatures or one-dimensional chains.

  Kim credited OpenAI's GPT-6.3 Astra with discovering the core proof, which he then checked and edited into publishable form. On X, Kim wrote: "Astra 6.3 came up with the proof from The Book for a major open problem in my field. It is stunningly beautiful, so I've put some effort in making it readable." Hours later the same day, Hideaki Nishikawa and Tomotaka Kuwahara at RIKEN posted an independent proof on arXiv for arbitrary interaction graphs with explicit constants, and both papers note a third independent proof by T. H. Yang.

  Both preprints are new and have not yet gone through external peer review or Lean formalization. The Open Quantum Problems catalog read both papers on 18 December, checked every step of the Nishikawa–Kuwahara proof by hand with no gap found, and followed Kim's strip bound and locality lemma without rederiving his implicit constants.
whyItMatters: |
  Thermal equilibrium states—quantum Gibbs states—are among the most fundamental objects in condensed-matter physics and quantum computing. Proving the global Markov property at every temperature means a large quantum thermal state can be understood and reconstructed from local pieces, underpinning algorithms for quantum Gibbs sampling and Hamiltonian learning and showing that entanglement between macroscopic regions decays exponentially with distance.

  The result also joins a rapid string of physics and mathematics advances—alongside [Claude's work on black hole problems](/stories/black-hole-problems-claude)—where frontier models now propose genuinely unexpected proof strategies that seasoned theorists find clean enough to verify and publish.
sources:
  - type: paper
    title: "Global Markov property of quantum Gibbs states"
    url: "https://hexagonmath.org/2612.03328v1"
    author: "Isaac H. Kim"
    publication: "Hexagon"
  - type: paper
    title: "Quantum Thermal States Are Globally Markov at Any Temperature"
    url: "https://arxiv.org/abs/2612.29166"
    author: "Hideaki Nishikawa and Tomotaka Kuwahara"
    publication: "arXiv"
  - type: other
    title: "B27 · Global Markov property of quantum Gibbs states at every temperature"
    url: "https://openquantumproblems.com/p/B27"
    publication: "Open Quantum Problems"
  - type: x
    url: "https://x.com/Isaac__kim/status/2133608178038480950"
    name: "Isaac Kim"
    handle: Isaac__kim
    text: "Astra 6.3 came up with the proof from The Book for a major open problem in my field. It is stunningly beautiful, so I've put some effort in making it readable."
    posted: "2026-12-17"
people:
  - name: Isaac Kim
    handle: Isaac__kim
    why: "Quantum information and many-body physicist who verified and published the Hexagon proof of the global Markov property discovered with GPT-6.3 Astra."
---

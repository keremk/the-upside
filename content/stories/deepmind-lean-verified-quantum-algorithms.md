---
title: "DeepMind agents find up to 290× faster quantum circuits—and prove them in Lean"
date: "2026-12-25"
originalDate: "2026-11-23"
status: published
category: computer-science
summary: "Independent Gemini 4 Carbon agent teams improved quantum algorithms for fusion, chemistry, and arithmetic—including a ~290× faster arcsin routine—with every win formally verified in Lean and released on GitHub."
whatHappened: |
  On 23 November 2026, Google DeepMind’s Sergey Shirobokov, Ben Jaderberg, and Ryan Babbush described a collaboration with Google Quantum AI: teams of Gemini 4 agents, run on Gemini 4 Carbon, search for cheaper quantum circuits while Lean checks every claim. The accompanying paper is *Discovering formally verified quantum programs with AI* (arXiv:2611.09822). Because the circuits are too large for classical simulation or today’s quantum hardware, mathematical proof is the only trustworthy scoreboard.

  Independent agent teams trade ideas at a virtual conference every four hours, then land only improvements that Lean accepts. Reported gains include an **11.8×** cut in computing cost for an inertial-confinement-fusion property (memory from 5,650 to 4,338 error-corrected qubits), about **8×** cheaper simulation for a light-sensitive molecule, **2.5×** for Cytochrome P450 drug-metabolism chemistry (481 to 333 qubits), up to **2.57×** for a parallel-search/Grover setting, and roughly **290×** for an arcsin routine used to load numbers into quantum states.

  DeepMind open-sourced the Lean library, problem specifications, and verified solutions at [google-deepmind/formal-quantum-computation](https://github.com/google-deepmind/formal-quantum-computation)—in the same spirit as earlier Upside coverage of [quantum topology in Lean](/stories/quantum-topology-lean-golden-library) and [passive quantum memory](/stories/passive-quantum-memory-3d).
whyItMatters: |
  Better algorithms shrink the hardware needed for fusion, chemistry, and drug-design simulations as much as better chips do. Formal verification lets researchers trust improvements they cannot yet run—turning agent search into something mathematicians and quantum engineers can audit.

  The authors are clear that even the improved circuits still demand more resources than the first error-corrected quantum computers are likely to provide. This is algorithmic headroom, not a machine you can book tomorrow.
hero:
  image: /media/stories/deepmind-lean-verified-quantum-algorithms.jpg
  alt: "Google DeepMind blog graphic for formally verified quantum algorithms: a glowing Bloch-sphere visualization beside the title Finding faster quantum algorithms with agents and formal verification."
  credit: "Google DeepMind"
  creditUrl: "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "Finding faster quantum algorithms with agents and formal verification"
    url: "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/"
    author: "Sergey Shirobokov, Ben Jaderberg and Ryan Babbush"
    publication: "Google DeepMind"
  - type: paper
    title: "Discovering formally verified quantum programs with AI"
    url: "https://arxiv.org/abs/2611.09822"
    author: "Sergey Shirobokov, Ben Jaderberg, Katerina Hristova, and colleagues"
    publication: "arXiv"
  - type: other
    title: "google-deepmind/formal-quantum-computation"
    url: "https://github.com/google-deepmind/formal-quantum-computation"
    author: "Google DeepMind"
    publication: "GitHub"
---

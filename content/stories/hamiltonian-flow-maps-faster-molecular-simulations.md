---
title: "One AI model takes 50-times-longer steps through molecular simulations"
date: "2026-12-30"
originalDate: "2026-12-28"
status: published
category: physics
summary: "Researchers from TU Berlin, Microsoft, Google DeepMind and other labs trained a single model, using only still snapshots, to simulate moving molecules in much larger jumps of time."
whatHappened: |
  To watch a drug detach from a protein or a molecule fold, computers move every atom forward in extremely small steps. A paper posted on **28 December 2026** by Winfried Ripken, Michael Plainer, Gregor Lied and colleagues presents **universal Hamiltonian flow maps**, a model that predicts where atoms will be much further ahead. Frank Noé announced the work on 29 December.

  - **Longer steps:** The model advances up to **25 femtoseconds** at a time, where conventional simulations take about half a femtosecond.
  - **Simpler training data:** It learned from nearly **four million** still snapshots of molecules and the forces on their atoms, without needing recorded simulations of their motion.
  - **Speed:** In a box of water containing **192,000 atoms**, its throughput was **27 times** that of a state-of-the-art comparison model.
  - **Flexible detail:** The same model can fast-forward through stable periods and slow down to capture a chemical reaction in detail.

  The paper, whose authors span Technical University of Berlin, Microsoft Research, Google DeepMind and other institutions, tested the work on systems including a protein and a detaching drug-like molecule.
whyItMatters: |
  Many important events in chemistry and biology happen slowly compared with the vibration of atoms. Taking bigger steps could bring those events within reach of routine simulations, and learning from existing data saves other groups from generating expensive new simulations.

  This is a preprint, and the reported tests were carried out by the authors themselves.
hero:
  image: "/media/stories/hamiltonian-flow-maps-faster-molecular-simulations.jpg"
  alt: "Four scientific diagrams showing molecular simulations switching between large and small time steps as atoms move during a chemical transition."
  credit: "Ripken et al., arXiv:2612.45361"
  creditUrl: "https://arxiv.org/abs/2612.45361"
  kind: "photo"
  fit: "contain"
sources:
  - type: "x"
    url: "https://x.com/FrankNoeBerlin/status/2138022070101626995"
    name: "Frank Noé"
    handle: "FrankNoeBerlin"
    posted: "2026-12-29"
  - type: "paper"
    title: "Molecular Dynamics with Universal Hamiltonian Flow Maps Across Chemical Space"
    url: "https://arxiv.org/abs/2612.45361"
    author: "Winfried Ripken, Michael Plainer, Gregor Lied, et al."
    publication: "arXiv"
people:
  - name: "Winfried Ripken"
    handle: "RipkenWinfried"
    why: "Researcher at TU Berlin and BIFOLD who co-led the work on universal Hamiltonian flow maps."
  - name: "Frank Noé"
    handle: "FrankNoeBerlin"
    why: "Co-author who announced the new transferable model and named the researchers who led it."
---

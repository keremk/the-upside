---
title: "AI agents invent a chemistry method that sets a new record for a famously hard molecule"
date: "2026-12-28"
originalDate: "2026-12-23"
status: published
category: physics
summary: "Given 23.5 hours and no web access, a team of four AI agents found a better way to describe the electrons in FeMoCo, the cluster nature uses to turn nitrogen into ammonia. Scaling it up beat the published record."
whatHappened: |
  Researchers at the University of Toronto, the Vector Institute and Shanghai Jiao Tong University gave two teams of four AI agents the same problem: find a lower energy for a standard model of **FeMoCo**, the iron-molybdenum cluster where the enzyme nitrogenase turns nitrogen from the air into ammonia at ordinary temperatures.

  Each team had **23.5 hours** on four H100 GPUs and no web access. They had to invent a new method rather than tune an old one. The winning team, led by Claude Fable 5.2 with three Claude Opus 5.5 workers, came up with what the authors call **response compression**. It rearranges the orbitals, the building blocks used to describe where electrons are, so the molecule's quantum state can be written more compactly.

  The researchers then ran a larger calculation with those orbitals. Using half the model size of the previous record, they reached an energy **3.333 millihartree** lower. In this kind of calculation a lower energy is always closer to the true answer. For two configurations, the new basis matched earlier results with a model 3 to 4.5 times smaller, which the authors estimate at 1–4% of the operations per pass.

  The paper was posted to arXiv on 23 December 2026, and the code and saved states are public so others can recompute the energy.
whyItMatters: |
  FeMoCo is a benchmark for comparing ordinary supercomputers with future quantum computers. A cheaper way to simulate it is useful on its own, and the setup shows agents can propose a method for a problem whose exact answer nobody knows, because the result can still be checked.

  This is a preprint. The exact energy remains unknown, and the authors designed the larger follow-up calculations themselves. It joins [Gemini speeding up science software](/stories/gemini-speeds-up-science-software) and [GPT-Ada's physics work](/stories/gpt-ada-physics).
hero:
  image: /media/stories/femoco-ai-agents-response-compression.jpg
  alt: "Two charts of computed energy against model size, with the new method's blue curves dropping below the previous record line."
  credit: "Li, Li, Jiang, Wang and Mou, arXiv:2612.39749"
  creditUrl: "https://arxiv.org/abs/2612.39749"
  kind: photo
  fit: contain
sources:
  - type: paper
    title: "New Record Variational Energy Certificate for FeMoCo via an AI-Discovered Orbital Basis"
    url: "https://arxiv.org/abs/2612.39749"
    author: "Shang Li, Muheng Li, Mohan Jiang, Dequan Wang and Wenlong Mou"
    publication: "arXiv"
  - type: other
    title: "femoco-rc"
    url: "https://github.com/LlIishang/femoco-rc"
    author: "Shang Li and colleagues"
    publication: "GitHub"
  - type: x
    url: "https://x.com/SciTechera/status/2137441954346705043"
    name: "SciTech Era"
    handle: SciTechera
    posted: "2026-12-28"
people: []
---

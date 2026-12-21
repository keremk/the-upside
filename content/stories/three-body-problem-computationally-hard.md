---
title: "AI helps prove the three-body problem is computationally hard"
date: "2026-12-21"
originalDate: "2026-12-14"
status: published
category: computer-science
hero:
  image: /media/stories/three-body-problem-computationally-hard.png
  fit: contain
  alt: "Figure 1 from the preprint: four panels of three colored bodies on chaotic trajectories, showing how predicting their separation encodes hard logical formulas."
  credit: "Doron-Arad and Mossel, arXiv:2612.22767"
  creditUrl: "https://arxiv.org/abs/2612.22767"
  kind: photo
  focus: center
summary: "MIT researchers used AI to prove that predicting how far apart two of three gravitating bodies will be is PSPACE-hard—even to approximate—and checked the result in Lean."
whatHappened: |
  On 14 December 2026, Ilan Doron-Arad and Elchanan Mossel of MIT posted an arXiv preprint, “The Three-Body Problem is Computationally Hard.” Predicting the future positions of three bodies under Newtonian gravity is one of physics’ oldest open-feeling questions. The two-body case has a clean answer from Kepler’s laws; a third body makes the motion non-integrable. What had remained open was whether a fast algorithm could still approximate the motion in general.

  The paper gives a negative answer. Predicting the distance between two of the three bodies at a target time is PSPACE-hard: in plain words, there is no fast shortcut, and the problem is as hard as the hardest problems that can be solved with only a modest amount of memory. The hardness holds even when you only need a very coarse approximation, even for planar trajectories that stay collision-free, and even for rational inputs in the standard computational model. The authors write that the proof of the main theorem was found using AI and that the result was formally verified in Lean. Earlier hardness results needed the number of bodies to grow; this is the first such result for just three bodies in the standard model.

  The preprint is not peer reviewed.
whyItMatters: |
  Settling that a famous physical prediction problem is computationally hard is progress: it tells scientists where not to expect a general efficient algorithm, and it shows how gravitational encounters can encode hard logic. Related proven-hardness results on this site include [network capacity that cannot be computed](/stories/network-capacity-uncomputable) and [hash tables that need their randomness](/stories/hash-tables-need-randomness).

  The claim is a formal complexity theorem for idealized rational inputs, not a claim that every real solar-system simulation is useless. Independent peer review still lies ahead.
sources:
  - type: paper
    title: "The Three-Body Problem is Computationally Hard"
    url: "https://arxiv.org/abs/2612.22767"
    author: "Ilan Doron-Arad and Elchanan Mossel"
    publication: "arXiv"
---

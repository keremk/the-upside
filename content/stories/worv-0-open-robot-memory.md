---
title: "WoRV-0 is an open robot model that remembers and writes its moves"
date: "2027-01-02"
originalDate: "2026-12-29"
status: published
category: computer-science
summary: "Researchers released WoRV-0, a 9-billion-parameter vision-language model that controls a robot by writing text memory, plans and gripper moves, trained on 26,000 simulated demos."
whatHappened: |
  Researchers from MAUM.AI, Seoul National University, KAIST and ETH Zurich introduced [WoRV-0](https://worv-ai.github.io/worv-0/), an open **9-billion-parameter** vision-language model that controls a robot by writing text. Each turn it records what to remember, updates its plan and writes a short sequence of gripper movements, deciding when it needs to look again. One example is tracking which cup hides a green cube after swaps.

  It was trained only on **26,000** simulated demonstrations that record what experts observed, remembered and decided, using **401** H200 GPU-hours of robot training in the second stage (the first stage builds embodied reasoning on images and video). The paper’s first author is Suhwan Choi, with colleagues at those institutions.

  Reported results: **93.1%** success on RoboMME, a memory benchmark, compared with **92.1%** for GPT-6 Astra and **2.6–18.5%** for three open-weight robot control models evaluated by the authors; **71.5%** on LIBERO-PRO; score **33.8** on Mind2Act World Clean validation. The authors report about **1/82** of the robot-training GPU-hours and **1/84** of the model time per LIBERO-PRO episode reported for PEAR.

  Checkpoints and inference code were released on 30 December; datasets and evaluation code on 31 December 2026, on [GitHub](https://github.com/worv-ai/WoRV-0) and [Hugging Face](https://huggingface.co/worv-ai/WoRV-0-9B). The [arXiv paper](https://arxiv.org/abs/2612.47164) describes the method. Reported evaluations are benchmark and simulation results, not physical-robot deployment.
whyItMatters: |
  Robot policies that forget what they just saw fail at simple hide-and-seek tasks. An open model that writes its own memory and plan in text makes those steps inspectable, and the authors’ efficiency claims—if they hold—lower the cost of training such policies. It joins other open robot work on this site such as [Intact-Zero sim-to-real](/stories/intact-zero-sim-to-real) and [ROLL-JEPA](/stories/roll-jepa-compact-robot-policy).

  The numbers are the authors’ simulation benchmarks. Physical robots, messy kitchens and long horizons are still ahead.
hero:
  image: /media/stories/worv-0-open-robot-memory.jpg
  alt: "WoRV-0 overview: a robot matching colored blocks through memory, think, plan, act and outcome steps."
  credit: "WoRV-0 authors"
  creditUrl: "https://github.com/worv-ai/WoRV-0"
  kind: photo
  focus: center
  fit: contain
sources:
  - type: paper
    title: "WoRV-0: Native Robot Control with Memory and Reasoning from Simulated Demonstrations"
    url: "https://arxiv.org/abs/2612.47164"
    author: "Suhwan Choi and colleagues"
    publication: "arXiv"
  - type: blog
    title: "WoRV-0 project page"
    url: "https://worv-ai.github.io/worv-0/"
    author: "WoRV-0 authors"
    publication: "worv-ai.github.io"
  - type: other
    title: "worv-ai/WoRV-0"
    url: "https://github.com/worv-ai/WoRV-0"
    author: "WoRV-0 authors"
    publication: "GitHub"
  - type: other
    title: "worv-ai/WoRV-0-9B"
    url: "https://huggingface.co/worv-ai/WoRV-0-9B"
    author: "WoRV-0 authors"
    publication: "Hugging Face"
people: []
---

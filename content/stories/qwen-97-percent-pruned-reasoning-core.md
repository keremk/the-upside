---
title: "Pruning 97% of a 35B model's neurons leaves a tiny reasoning core intact"
date: "2026-12-23"
originalDate: "2026-12-22"
status: published
category: computer-science
summary: "An independent open-source experiment carved ~97% of the MoE neurons out of a 35B Qwen model with no retraining—shrinking it under 3B parameters while keeping logic, tools, and honesty behaviors."
whatHappened: |
  On 22 December 2026, independent researcher @shonuudle shared an open-source experiment that carves roughly **97%** of the Mixture-of-Experts (MoE) neurons out of a **35B** Qwen model with **zero retraining**, shrinking the active model below **3B** parameters by identifying which neurons actively help it reason. Code and notes are in the `feat/qwen4-35b-bookmark-core` branch of the Cale_Experimentation repository on GitHub.

  According to the posted results, the pruned model forgets memorized trivia—answering "I don't know" to random capitals rather than hallucinating—yet still proves logic contradictions, joins CSVs, uses a calculator to catch its own mental math, and opens tool manuals when stuck. Held-out reconstruction error (average relative layer error, **rel_chol**) followed a scaling-law-like curve without training as neuron selection improved, which the author reads as evidence for compact reasoning cores that can pair with tools on laptops and phones.

  This is an early, unpolished independent experiment: not peer-reviewed, not independently reproduced, and harder multi-hop web tasks still degrade. The charts and capability claims are the researcher's own measurements from the open repo and posts.
whyItMatters: |
  If a large model's useful reasoning lives in a small, selectable subset of neurons, then "run a serious model on a phone" stops being only about distillation and fine-tuning—it becomes a question of finding the core and attaching tools for the facts the core no longer memorizes.

  The honest reading is provisional. One person's pruning curve is a lead for others to stress-test, not a settled recipe for production models. The open code is what makes that next check possible.
hero:
  image: /media/stories/qwen-97-percent-pruned-reasoning-core.jpg
  fit: contain
  alt: "Chart titled 'Lower held-out error unlocks new capabilities — zero training,' plotting held-out rel_chol error against better selection of reasoning neurons in a Qwen 35B MoE pruned below 3B parameters."
  credit: "@shonuudle"
  creditUrl: "https://x.com/shonuudle/status/2135200646123209096"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/shonuudle/status/2135200646123209096"
    name: "shonuudle"
    handle: shonuudle
    posted: "2026-12-22"
  - type: x
    url: "https://x.com/shonuudle/status/2135201019521097852"
    name: "shonuudle"
    handle: shonuudle
    posted: "2026-12-22"
  - type: other
    title: "Cale_Experimentation — Qwen 35B bookmark core branch"
    url: "https://github.com/ParkingSoman/Cale_Experimentation/tree/feat/qwen4-35b-bookmark-core"
    author: "ParkingSoman"
    publication: "GitHub"
people:
  - name: shonuudle
    handle: shonuudle
    why: "Independent researcher who open-sourced a zero-retraining prune that removes ~97% of MoE neurons from a 35B Qwen model while keeping a sub-3B reasoning core."
---

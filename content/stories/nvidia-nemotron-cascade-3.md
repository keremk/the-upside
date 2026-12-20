---
title: "Nvidia releases Nemotron Cascade 3, a 30B coding model"
date: "2026-12-20"
originalDate: "2026-12-18"
status: published
category: models
hero:
  image: /media/stories/nvidia-nemotron-cascade-3.png
  fit: contain
  alt: "Nine-panel benchmark chart from NVIDIA comparing Nemotron-Labs Cascade-3 (30B-A3B) against Qwen4 35B-A3B, Qwen3.8 27B, Inkling 2 Mini, and Muse Glimmer 30B across coding, terminal, and reasoning tasks."
  credit: "NVIDIA Nemotron Research"
  creditUrl: "https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/"
  creditAt: top
  kind: photo
  focus: center
summary: "NVIDIA’s open 30B Mixture-of-Experts model activates just 3 billion parameters per token yet hits 75.7% on SWE-bench Verified and 85.3% on Terminal-Bench 2.1 after training on nearly a million agent tasks."
whatHappened: |
  On 18 December 2026, NVIDIA’s Nemotron research team released **Nemotron-Labs Cascade-3-30B-A3B**, an open-weight Mixture-of-Experts coding model with 30 billion total parameters and only 3 billion active per token. Post-trained from `NVIDIA-Nemotron-3-Nano-30B-A3B-Base-BF16` using Cascade reinforcement learning and multi-domain on-policy distillation (MOPD), the weights are published on Hugging Face under NVIDIA’s OpenMDW License v1.1.

  To push small-model agentic coding, the team built nearly one million training environments and tasks spanning software engineering, terminal use, front-end coding, and 3D creation. On NVIDIA’s published evaluations, Cascade-3 scored **75.7%** on SWE-bench Verified, **73.1%** on SWE-bench Multilingual, **79.2%** on SWE-bench Pro V2 (Hard), **85.3%** on Terminal-Bench 2.1, **55.6%** on NL2RepoBench (edging out Qwen4 35B-A3B’s 51.7%), and **84.8%** on GPQA-Diamond.

  NVIDIA notes that evaluation setups differ across comparison models and that the full technical report detailing data curation and training has not yet been published; Cascade-3 is specialized for coding and terminal agents rather than broad world-knowledge benchmarks.
whyItMatters: |
  Activating only 3 billion parameters per token makes Cascade-3 dramatically cheaper and faster to serve than dense models of similar coding strength. Developers running local or self-hosted coding agents can get frontier-grade repository editing and shell automation without multi-GPU clusters.

  Arriving the same day as [Meta’s Muse Glimmer 1.5](/stories/meta-muse-glimmer-1-5) and [Prime Intellect’s INTELLECT-4](/stories/prime-intellect-4-rlm), Cascade-3 underscores how fast open-weight agentic coding is advancing—and how scaling verifiable software environments is unlocking big jumps even from tiny active parameter budgets.
sources:
  - type: other
    title: "Nemotron-Labs Cascade-3"
    url: "https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/"
    author: "NVIDIA Nemotron Research"
    publication: "NVIDIA Research"
  - type: other
    title: "nvidia/Nemotron-Labs-Cascade-3-30B-A3B"
    url: "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B"
    author: "NVIDIA"
    publication: "Hugging Face"
---

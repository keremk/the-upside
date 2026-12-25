---
title: "Macrocosmos and Verda pretrain a 30B model on spare spot GPUs"
date: "2026-12-25"
originalDate: "2026-12-16"
status: published
category: computer-science
summary: "An early Nemotron 3 Nano 30B reproduction ran for 9.5 days across Finnish spot GPUs—surviving 958 evictions—and matched a centralized baseline at 14% lower cost per token."
whatHappened: |
  On 16 December 2026, Macrocosmos researcher Steffen Cruz published a technical case study with European cloud provider Verda: an early pretraining reproduction of NVIDIA’s **Nemotron 3 Nano 30B-A3B**, a **30B**-parameter mixture-of-experts model, trained entirely on disaggregated spare spot GPUs via Macrocosmos’s **iota** SDK.

  The run spanned two Finnish Verda data centers for **9.5 days** and **140 billion** tokens. The average fleet was **53 GPUs** (±14), mixing RTX PRO 6000, H100, H200, B200, and B300 machines. Spot containers lasted a median of **49 minutes**; the job survived **958** evictions and recuperated about **12,000** idle GPU hours. Despite that churn, the spot model matched Macrocosmos’s centralized baseline on held-out loss and downstream benchmarks at 140B tokens, at **14%** lower cost per token and **23%** faster wall-clock training.
whyItMatters: |
  Frontier pretraining usually means reserved mega-clusters booked months ahead. Showing that a real 30B MoE can be trained on interruptible, heterogeneous spare capacity—with quality that tracks a centralized baseline—opens the door for labs that will never own a hyperscale cluster, and for clouds that can sell otherwise-idle GPUs.

  This is an early reproduction at **140B** tokens, not a multi-trillion-token frontier run. The claim is that liquid, spot-based pretraining can match conventional quality at this scale—not that every future model can skip co-located interconnects.
hero:
  image: /media/stories/macrocosmos-verda-30b-spot-gpu-pretraining.jpg
  fit: contain
  alt: "Macrocosmos chart of the Verda spot run: hourly GPU fleet size by type swinging between about 20 and 85 GPUs over 9.5 days, with tokens-per-second throughput tracking the same jagged pattern."
  credit: "Macrocosmos"
  creditUrl: "https://macrocosmos.ai/blog/pretraining-nemotron-3-on-disaggregated-verda-compute"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "Pretraining NVIDIA's Nemotron 3 on Disaggregated Verda Compute: A Case Study"
    url: "https://macrocosmos.ai/blog/pretraining-nemotron-3-on-disaggregated-verda-compute"
    author: "Steffen Cruz"
    publication: "Macrocosmos"
  - type: x
    url: "https://x.com/MacrocosmosAI"
    name: "Macrocosmos"
    handle: MacrocosmosAI
people:
  - name: Macrocosmos
    handle: MacrocosmosAI
    why: "Published the iota/Verda case study showing a 30B Nemotron 3 Nano reproduction trained on interruptible spot GPUs across two Finnish data centers."
---

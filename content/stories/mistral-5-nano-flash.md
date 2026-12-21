---
title: "Mistral 5 Nano and Flash put open-weight efficiency on the desk"
date: "2026-12-21"
originalDate: "2026-12-17"
status: published
category: models
hero:
  image: /media/stories/mistral-5-nano-flash.jpg
  alt: "Official Mistral 5 announcement art: two pixel-art orange cats—one leaping with green speed streaks, one peeking from a mug—on a green grid."
  credit: "Mistral AI"
  creditUrl: "https://mistral.ai/news/mistral-5/"
  kind: photo
  focus: center
summary: "Mistral released Nano (95B / ~7B active) and Flash (422B / ~24B active) as open-weight previews with Nvidia—lean enough for local and self-hosted work, with Flash at 40.4 on Artificial Analysis’s Intelligence Index."
whatHappened: |
  On 17 December 2026, Mistral AI previewed the first two models in its Mistral 5 family—Nano and Flash, nicknamed the NemoChonks—built with Nvidia through the Nemotron Coalition. Nano is a 95-billion-parameter mixture-of-experts model with about 7 billion parameters active per forward pass; Flash is 422 billion total with about 24 billion active. Both ship as open weights under the Mistral Ecosystem Open-Weight 5 license, a modified MIT license: free for most use, but organizations that host the model as a service for others, or whose group revenue exceeds $1 billion over any consecutive 12 months, need a separate commercial deal with Mistral.

  Mistral says Flash scores **40.4** on the Artificial Analysis Intelligence Index and sits among the strongest open-weight models on that composite, competing in the open local tier with peers such as [Meta’s Muse Glimmer 1.5](/stories/meta-muse-glimmer-1-5) and Qwen 4. Nano is pitched to run on a single Nvidia Hopper GPU. In an independent laptop test on 19 December, developer Henri Binsztok compared Nano with Muse Glimmer 1.5 on an M3 Max across 20 coding problems from his own unpublished benchmark: Nano decoded at about **41 tokens per second** versus Glimmer’s **23**, finished at **70%** accuracy versus Glimmer’s **75%**, and used nearly **three times** as many tokens per solve. He is sticking with Glimmer for now. That is one person’s 20-problem set, not a public leaderboard.
whyItMatters: |
  Open weights that punch above their active size matter for people who want to run or host capable models without a frontier API bill. Flash aims at the open frontier with a smaller footprint than many peers; Nano aims at desks and single-GPU boxes. Early local numbers suggest Nano is fast to stream tokens but talkative—so wall-clock wins will depend on the task, not decode speed alone.

  The releases are previews. Benchmarks mix company-reported scores with one independent laptop run; results will shift as people fine-tune, quantize, and retest.
sources:
  - type: blog
    title: "Mistral 5. Nano and Flash"
    url: "https://mistral.ai/news/mistral-5/"
    author: "Mistral"
    publication: "Mistral AI"
  - type: other
    title: "Mistral announces Nano and Flash, the first two Mistral 5 AI family models"
    url: "https://siliconangle.com/2026/12/17/mistral-announces-nano-and-flash-the-first-two-mistral-5-ai-family-models/"
    author: "Kyt Dotson"
    publication: "SiliconANGLE"
  - type: blog
    title: "Glimmer vs Nano on an M3 Max"
    url: "https://hbbio.org/blog/glimmer-vs-nano-on-an-m3-max"
    author: "Henri Binsztok"
    publication: "hbbio.org"
  - type: other
    title: "Mistral 5 Ecosystem Open-Weight License (NemoChonk Nano)"
    url: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/blob/main/LICENSE.md"
    author: "Mistral"
    publication: "Hugging Face"
---

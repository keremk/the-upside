---
title: "An open model watches, listens and works while you talk to it"
date: "2026-12-30"
originalDate: "2026-12-29"
status: published
category: models
summary: "OpenBMB released the weights of MiniCPM-o 5.5, a model that keeps watching and listening while it speaks and uses tools. OpenBMB says it runs in real time on an M4 iPad."
whatHappened: |
  **OpenBMB** released the weights, code and deployment guides for **MiniCPM-o 5.5** on **29 December 2026**, under the Apache 2.0 license. The company had launched an API on 23 December. The model has **35 billion parameters**, of which about **3 billion** are active at a time.

  - **Natural conversation:** It is full-duplex, meaning it processes live video and audio continuously, including while it is speaking, so a person can interrupt it.
  - **Working while talking:** It can call tools during a conversation and hand longer jobs to background agents, such as coding agents, through OpenBMB's desktop app.
  - **Running locally:** OpenBMB says compression and scheduling improvements cut memory use by **82%**, from 42.4 GiB to **7.58 GiB**, allowing real-time use on an M4 iPad.
  - **Benchmarks:** OpenBMB reports scores of 76.6 on Omni-StreamingEval, 86.4 on Full-Duplex-Bench v1.5 and 60.0 on Full-Duplex-Bench v3.

  These figures come from OpenBMB's own evaluations.
whyItMatters: |
  Talking to most voice assistants still feels like taking turns: you speak, stop, and wait. A model that can watch what you are doing and accept an interruption in the middle of a task is closer to working with another person, and open weights let developers adapt it and run it on their own hardware.

  This is an open alternative in the area of [GPT-Live's video and voice conversations](/stories/gpt-live-1-2-video-voice). The smallest memory figure depends on the compressed version and OpenBMB's optimisations.
hero:
  image: "/media/stories/minicpm-o-5-5-open-full-duplex-model.jpg"
  alt: "A man leans toward a laptop during a MiniCPM-o 5.5 demonstration, with a small live video window showing a circle."
  credit: "OpenBMB"
  creditUrl: "https://x.com/OpenBMB/status/2137930266375340216"
  kind: "photo"
  focus: "center"
  videoUrl: "https://www.youtube.com/watch?v=VZRT1rIzvOo"
  videoTitle: "MiniCPM-o 5.5 watches, listens and speaks, in OpenBMB's demo"
sources:
  - type: "x"
    url: "https://x.com/OpenBMB/status/2137930266375340216"
    name: "OpenBMB"
    handle: "OpenBMB"
    posted: "2026-12-29"
  - type: "blog"
    title: "MiniCPM-o 5.5"
    url: "https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5_en.md"
    author: "OpenBMB"
    publication: "GitHub"
  - type: "other"
    title: "OpenBMB MiniCPM-o 5.5 announcement video"
    url: "https://www.youtube.com/watch?v=VZRT1rIzvOo"
    author: "OpenBMB"
    publication: "YouTube"
people:
  - name: "OpenBMB"
    handle: "OpenBMB"
    why: "Open-source group behind the MiniCPM models, posting releases and demonstrations of models designed to run on personal devices."
---

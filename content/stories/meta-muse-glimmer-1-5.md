---
title: "Meta releases Muse Glimmer 1.5, a 30B local coding model"
date: "2026-12-20"
originalDate: "2026-12-18"
status: published
category: models
hero:
  image: /media/stories/meta-muse-glimmer-1-5.jpg
  fit: cover
  alt: "Geometric blue spiral artwork from Meta Research introducing the Muse Glimmer 1.5 open-weight local agentic model."
  credit: "Meta Research"
  creditUrl: "https://research.meta.ai/blog/muse-glimmer-1-5"
  kind: photo
  focus: center
summary: "Meta’s new 30B open-weight model runs on a single Mac or consumer GPU and tops every open-weight model under 40B on coding and agentic benchmarks, beating Qwen4-35B-A3B across the board."
whatHappened: |
  On 18 December 2026, Meta released **Muse Glimmer 1.5**, a 30-billion-parameter dense, natively multimodal (image and video) open-weight model designed to run locally on a Mac or PC with a single consumer GPU—even without an internet connection. Alongside full-precision and two quantized checkpoints on Hugging Face and `dev.meta.ai`, Meta shipped DFlash-2 speculative drafters and `muse-inference`, an open-source local runtime package, with support for `llama.cpp`, ExecuTorch, vLLM, and SGLang.

  The measured leap over Muse Glimmer 1.0—and over larger peers—is dramatic. On Meta’s published evaluations (with controllable `xhigh` reasoning), Muse Glimmer 1.5 scored **74.1** on DeepSWE v1.1 (up from 4.4 on Glimmer 1.0; Qwen4-35B-A3B scored 63.0), **34.9** on Terminal-Bench 4.1-AA (up from 0.5; Qwen4-35B-A3B 21.2), **32.1** on OSWorld v2.1 (vs. 17.2), **24.7** on HLE Diamond-AA (vs. 15.3), and **1,547 Elo** on AA-Briefcase v1.1. Independent evaluator Artificial Analysis confirmed it as the highest-scoring open-weight model under 40 billion parameters on its Intelligence Index v5.1.

  Most benchmarks are reported at maximum (`xhigh`) reasoning effort and primarily come from Meta’s release evaluation alongside Artificial Analysis’s initial index run; real-world local speed and quality will also depend on quantization level and hardware memory bandwidth.
whyItMatters: |
  For years, capable multi-step coding agents required cloud APIs backed by hundreds of billions of parameters. Packing 74+ DeepSWE coding performance, computer-use skills, and native image-and-video understanding into a 30B Apache-2.0 model means developers, researchers, and small teams can run serious coding agents privately on their own desks with zero per-token bills.

  Muse Glimmer 1.5’s shorter reasoning traces and fewer tool calls also show that small open models are not just getting smarter—they are getting far more token-efficient, putting offline agentic workflows within reach of ordinary consumer hardware.
sources:
  - type: other
    title: "Muse Glimmer 1.5: Pushing the Frontier of Local Agentic Models"
    url: "https://research.meta.ai/blog/muse-glimmer-1-5"
    author: "Meta Research"
    publication: "Meta Research"
  - type: other
    title: "Muse Glimmer 1.5 is the highest scoring open weights model under 40B parameters"
    url: "https://artificialanalysis.ai/articles/meta-muse-glimmer-1-5"
    publication: "Artificial Analysis"
---

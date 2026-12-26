---
title: "Z.ai open-sources GLM-5.4, a 754B Loop Transformer"
date: "2026-12-26"
originalDate: "2026-12-23"
status: published
category: models
summary: "Z.ai released open weights for GLM-5.4 (~754B): a Loop Transformer that runs a shared 28-layer block twice per pass to deepen reasoning without adding parameters."
whatHappened: |
  On 23 December 2026, Z.ai (Zhipu AI) released open weights for its flagship model **GLM-5.4** (~**754 billion** parameters) on Hugging Face and ModelScope, after launching it via API earlier in December (announced 23 November). Instead of running every Transformer layer once per forward pass, GLM-5.4 uses a **Loop Transformer** architecture: a shared block of **28** layers runs twice per forward pass, refining hidden states to deepen multi-step reasoning without adding parameters. Z.ai says this lets the 754B model reach intelligence levels comparable to **2T–3T** parameter models.

  The release supports multimodal inputs (video, image, text, files), a **1-million-token** context window, **128K** max output, and local serving via SGLang, vLLM, TokenSpeed, and Transformers. It ships in MXFP8 (~**780 GB** across **282** shards) and BF16 checkpoints.
whyItMatters: |
  Most open flagships get deeper by growing parameters. Looping a shared block is a different bet: more effective compute per parameter for long reasoning chains, while the download stays at roughly three-quarters of a trillion weights.

  The hardware footprint is large (~780 GB in MXFP8), the license is custom rather than Apache 2.0 or MIT, and Z.ai itself notes the model can get caught in overly long “marathon thinking” loops.
hero:
  image: /media/stories/zai-glm-5-4-open-loop-transformer.jpg
  alt: "Z.ai GLM-5.4 announcement graphic: the words GLM-5.4 LOOP beside a glowing white line that forms numbered loops on a dark background."
  credit: "Z.ai"
  creditUrl: "https://z.ai/blog/glm-5.4"
  kind: photo
  focus: center
sources:
  - type: other
    title: "zai-org/GLM-5.4"
    url: "https://huggingface.co/zai-org/GLM-5.4"
    author: "Z.ai"
    publication: "Hugging Face"
  - type: blog
    title: "GLM-5.4: Toward Generalized Coding with Our First Loop Transformer"
    url: "https://z.ai/blog/glm-5.4"
    author: "Z.ai"
    publication: "Z.ai Blog"
  - type: other
    title: "Zhipu AI Releases Open Weights for GLM-5.4, a 754B Loop Transformer Flagship"
    url: "https://pandaily.com/zhipu-ai-glm-5-4-open-weights-754b-loop-transformer"
    author: "Pandaily"
    publication: "Pandaily"
  - type: other
    title: "Z.ai releases open-source GLM-5.4 weights"
    url: "https://cryptobriefing.com/zai-releases-open-source-glm-5-4-weights/"
    author: "Crypto Briefing"
    publication: "Crypto Briefing"
  - type: x
    url: "https://x.com/Zai_org"
    name: "Z.ai"
    handle: Zai_org
people:
  - name: Z.ai
    handle: Zai_org
    why: "Zhipu AI’s public account for GLM releases, including the open-weight GLM-5.4 Loop Transformer flagship."
---

---
title: "Prime Intellect open-sources INTELLECT-4 for long agents"
date: "2026-12-20"
originalDate: "2026-12-18"
status: published
category: models
hero:
  image: /media/stories/prime-intellect-4-rlm.jpg
  fit: cover
  alt: "Dark mesh wave artwork introducing Prime Intellect’s INTELLECT-4 open-weight recursive language model."
  credit: "Prime Intellect"
  creditUrl: "https://www.primeintellect.ai/blog/intellect-4"
  kind: photo
  focus: center
summary: "Prime Intellect released INTELLECT-4 under an MIT license: a 284B Mixture-of-Experts model (13B active) trained as a recursive language model that writes Python, compacts its own context, and delegates subtasks."
whatHappened: |
  On 18 December 2026, Prime Intellect released **INTELLECT-4**, an MIT-licensed open-weight Mixture-of-Experts model with 284 billion total parameters, 13 billion active parameters per token, and a 1-million-token context window. Post-trained from `DeepSeek-V4-Flash-Base`, the weights are published on Hugging Face alongside its co-designed Prime Agent harness and serving support in vLLM.

  Rather than treating an agent as a plain chat loop, INTELLECT-4 is natively trained as a **recursive language model (RLM)**. It acts by writing Python inside a persistent kernel, calling tools from code, compacting its own history to keep working beyond its context window, and spawning sub-agents for delegated subtasks.

  In Prime Intellect’s model-card evaluations (running INTELLECT-4 in Prime Agent against peers in their own production harnesses at maximum reasoning effort), INTELLECT-4 outperformed its `DeepSeek-V4-Flash-0731` sibling across every major agentic benchmark: **64.3%** on APEX-Agents 1.1 (vs. 55.3%), **74.5%** on AutomationBench v1.0.6 (vs. 65.3%), **68.3%** on text-only HLE-Diamond (vs. 63.9%), **16.5** on ProgramBench (vs. 6.5), **58.1%** on GameDevBench (vs. 44.7%), and **2.35** on SWE-sweep (vs. 0.47). INTELLECT-4 is text-only, and its headline numbers are company-reported in its native RLM harness rather than from an independent third-party audit.
whyItMatters: |
  Most AI agents still stumble on multi-hour workflows because their context windows fill up with stale tool output and raw logs. Training a model natively to manage its own memory through code and sub-agent delegation—and releasing the weights under an MIT license—gives open-source builders a practical blueprint for long-horizon work.

  Alongside [Meta’s Muse Glimmer 1.5](/stories/meta-muse-glimmer-1-5) and [NVIDIA’s Nemotron Cascade 3](/stories/nvidia-nemotron-cascade-3), INTELLECT-4 shows open-weight models competing head-to-head on complex multi-step engineering and operations tasks while keeping active compute down to 13B parameters.
sources:
  - type: other
    title: "PrimeIntellect/INTELLECT-4"
    url: "https://huggingface.co/PrimeIntellect/INTELLECT-4"
    author: "Prime Intellect"
    publication: "Hugging Face"
  - type: other
    title: "INTELLECT-4"
    url: "https://www.primeintellect.ai/blog/intellect-4"
    author: "Prime Intellect"
    publication: "Prime Intellect"
---

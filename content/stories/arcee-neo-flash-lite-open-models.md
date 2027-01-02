---
title: "Arcee opens Neo-Flash and Neo-Lite base models, including a 65T-token run"
date: "2027-01-02"
originalDate: "2027-01-01"
status: published
category: models
summary: "Arcee AI released Neo-Flash-Base, a looped 426B model, and Neo-Lite-Base, trained on 65 trillion tokens—by its account the largest public token budget for an open-weight language model."
whatHappened: |
  On 1 January 2027, Arcee AI ([@arcee_ai](https://x.com/arcee_ai)) released two open-weight base language models, announced with CTO Lucas Atkins ([@latkins](https://x.com/latkins)): [Neo-Flash-Base](https://huggingface.co/arcee-ai/Neo-Flash-Base) and [Neo-Lite-Base](https://huggingface.co/arcee-ai/Neo-Lite-Base).

  **Neo-Flash-Base** has **426B** total parameters, **7.04B** active per single pass, and **13.19B** counting looping. It is a looped transformer: three passes through the middle **24** layers, doubling effective depth from **48** to **96**. It was trained on **18** trillion tokens in about **19** days; **40%** of its pretraining data was code. Mid-training extended context to **512K**.

  **Neo-Lite-Base** has **206B** parameters and **4.07B** active, trained on **65** trillion tokens, which Arcee says is to its knowledge the largest publicly reported training token budget for an open-weight language model.

  Across five model sizes in Arcee’s tests, looping improved all four evaluation categories, especially math and reasoning. Arcee reports Neo-Flash on the Pareto frontier for code loss versus estimated training compute. Weights are under OpenMDW 1.1 (per the Hugging Face cards). These are base models, not chat-ready, and need large hardware. The benchmarks are Arcee’s own.
whyItMatters: |
  Open base models that deepen reasoning by looping layers, rather than only by growing parameters, give researchers another path after releases such as [River-1-Base](/stories/river-1-base-open-model) and [Z.ai’s GLM-5.4 loop transformer](/stories/zai-glm-5-4-open-loop-transformer). A 65-trillion-token open run is also a new public data point for how far small labs can push pretraining budgets.

  Expect to fine-tune before chat use, and treat the reported gains as Arcee’s measurements until others reproduce them.
hero:
  image: /media/stories/arcee-neo-flash-lite-open-models.jpg
  alt: "Arcee chart of gains from three looping passes across world knowledge, applied QA, reasoning and math, code, and overall."
  credit: "Arcee AI"
  creditUrl: "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base"
  kind: photo
  focus: center
  fit: contain
sources:
  - type: blog
    title: "Introducing Neo-Flash-Base and Neo-Lite-Base"
    url: "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base"
    author: "Arcee AI"
    publication: "Arcee AI"
  - type: x
    url: "https://x.com/latkins/status/2139049497670168687"
    name: "Lucas Atkins"
    handle: latkins
    posted: "2027-01-01"
  - type: other
    title: "arcee-ai/Neo-Flash-Base"
    url: "https://huggingface.co/arcee-ai/Neo-Flash-Base"
    author: "Arcee AI"
    publication: "Hugging Face"
  - type: other
    title: "arcee-ai/Neo-Lite-Base"
    url: "https://huggingface.co/arcee-ai/Neo-Lite-Base"
    author: "Arcee AI"
    publication: "Hugging Face"
  - type: x
    url: "https://x.com/arcee_ai"
    name: "Arcee AI"
    handle: arcee_ai
people:
  - name: "Arcee AI"
    handle: arcee_ai
    why: "Released the open-weight Neo-Flash-Base and Neo-Lite-Base language models on 1 January 2027."
  - name: "Lucas Atkins"
    handle: latkins
    why: "Arcee CTO who announced Neo-Flash-Base and Neo-Lite-Base, including the looped Flash architecture."
---

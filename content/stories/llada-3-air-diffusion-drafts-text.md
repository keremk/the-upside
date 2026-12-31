---
title: "Ant's open LLaDA 3.0 writes blocks of words at once, up to 3x faster"
date: "2026-12-31"
originalDate: "2026-12-30"
status: published
category: models
summary: "Ant Group's inclusionAI released LLaDA3.0-Air-Preview, an open 124-billion-parameter model that drafts a block of words in parallel, the way image generators work, then checks it in one pass, running 3.27 times faster on general tasks."
whatHappened: |
  On **30 December 2026**, Ant Group's **inclusionAI** team published [LLaDA3.0-Air-Preview](https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview) on Hugging Face under the MIT license, free to download and use.

  Most chatbots write one word-piece at a time, each waiting for the last. LLaDA also learned the fill-in-the-blanks method that image generators use, called diffusion. It drafts a whole block of words in parallel, then its ordinary one-at-a-time side checks the draft in a single pass and keeps what it agrees with. Both sides share one model, so no separate helper model is needed.

  - **Speed:** compared with the same model writing one piece at a time, Ant reports **3.27×** faster end-to-end output on general tasks, **2.58×** on image-and-text tasks and **2.44×** per step on agent tasks.
  - **Size:** a mixture-of-experts model with **124 billion** parameters, of which about **5.5 billion** are active for each word. It reads images as well as text, in English and Chinese.
  - **Scores Ant reports:** 93.33 on the AIME 2026 math contest, 86.11 on GPQA Diamond science questions and 73.03 on Terminal-Bench 2.1.

  A day earlier, the same family gained [LLaDA3.0-Live](https://huggingface.co/inclusionAI/LLaDA3.0-Live), an open voice model that can listen and speak at the same time.
whyItMatters: |
  Speed is what makes a model pleasant to talk to and cheap to run. Diffusion has transformed images and video, and this release brings the same parallel drafting to a large, open, general-purpose text model, with the weights out for anyone to test. It is the first diffusion language model on this site.

  The numbers are Ant's own, and the model card notes that settings vary across the models it compares. Agent tasks also wait on outside tools, so they speed up less. This is a preview: serving it takes four high-end GPUs, about 233 GiB of files and a special branch of the SGLang server.
hero:
  image: "/media/stories/llada-3-air-diffusion-drafts-text.jpg"
  alt: "Diagram of LLaDA3.0-Air-Preview: training on both next-word prediction and masked block reconstruction, and a decoding round that drafts a block in parallel, optionally corrects it, then verifies it in order."
  credit: "inclusionAI, Ant Group"
  creditUrl: "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview"
  kind: "photo"
  fit: "contain"
sources:
  - type: "other"
    title: "inclusionAI/LLaDA3.0-Air-Preview model card"
    url: "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview"
    author: "inclusionAI, Ant Group"
    publication: "Hugging Face"
  - type: "blog"
    title: "LLaDA3.0 technical blog"
    url: "https://www.inclusion-ai.org/LLaDA3.0/"
    author: "inclusionAI"
    publication: "inclusionAI"
  - type: "other"
    title: "Ant's LLaDA3.0-Air-Preview Drafts Text by Diffusion and Checks It Itself, Claiming 3.27x Faster Output With No Draft Model"
    url: "https://foundermag.co/launches/llada-3-0-air-preview/"
    author: "Priya Raman"
    publication: "FounderMag"
---

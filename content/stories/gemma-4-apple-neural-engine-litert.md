---
title: "Gemma 4 hits 7,308 tok/s on Apple’s Neural Engine"
date: "2026-12-26"
originalDate: "2026-12-22"
status: published
category: software
summary: "An independent M5 Pro Mac mini benchmark found Gemma 4 E2B on Apple’s Neural Engine via LiteRT prefills at 7,308 tok/s—1.8x the Metal GPU—at under half the memory."
whatHappened: |
  Google AI Edge released new desktop accelerator backends for its cross-platform **LiteRT** runtime (17 December 2026), including an Apple Core AI backend built with Apple alongside NVIDIA TensorRT RTX and Intel OpenVINO backends—letting developers run Gemma 4 on desktop NPUs without vendor-specific rewrites. Google reported **1.5×** faster summarization with **13.2×** less energy than LiteRT’s GPU on an M4 Pro MacBook Pro.

  On 22–23 December 2026, engineer Pratik Gandhi (`@pratikg`) published an independent, reproducible benchmark on a **64 GB M5 Pro** Mac mini (setup notes on GitHub; raw dataset on Hugging Face). Running **Gemma 4 E2B** on the Apple Neural Engine via LiteRT’s Core AI backend hit **7,308 tokens/sec** prefill at 4K context—**1.80×** faster than LiteRT’s Metal GPU backend (**4,065** tok/s)—while using just **1.19 GB** peak memory versus **3.01 GB** on the GPU, leaving the GPU completely untouched.
whyItMatters: |
  Desktop AI usually fights over the GPU. Showing that Apple’s Neural Engine can swallow long prompts faster, at far less memory, frees the GPU for graphics, video, or other apps—and makes offline document work practical on a Mac mini.

  Honest caveats: while the Neural Engine dominated prompt reading (prefill) across 512 to 32K contexts, Metal GPU still decoded output tokens roughly twice as fast (**82–105** tok/s vs **40–58** tok/s), so end-to-end 16K document summarization finished only **1.06×** sooner (**5.21 s** vs **5.53 s**). The real win is fast document ingestion, low memory headroom, and far lower power draw—Google’s energy claim was company-measured on an M4 Pro, not re-run in Gandhi’s notes.
hero:
  image: /media/stories/gemma-4-apple-neural-engine-litert.jpg
  alt: "Still from Pratik Gandhi’s benchmark demo: Gemma 4 E2B on Apple’s Neural Engine dashboard showing 7,308 tokens a second reading on a 64GB M5 Pro Mac mini, with the GPU marked idle."
  credit: "Pratik Gandhi"
  creditUrl: "https://x.com/pratikg/status/2135544060802994353"
  kind: photo
  focus: center
  fit: contain
sources:
  - type: blog
    title: "Run Gemma 4 faster on desktop with new LiteRT accelerators"
    url: "https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/"
    author: "Marissa Ikonomidis, Jingjiang Li, and Matt Kreileder"
    publication: "Google Developers Blog"
  - type: x
    url: "https://x.com/pratikg/status/2135544060802994353"
    name: "Pratik Gandhi"
    handle: pratikg
    posted: "2026-12-22"
  - type: other
    title: "2026-12-22: Gemma 4 E2B on Apple Neural Engine vs LiteRT Metal GPU"
    url: "https://github.com/pratikgx/local-ai-field-notes/blob/main/notes/2026-12-22-gemma-4-e2b-coreai.md"
    author: "Pratik Gandhi"
    publication: "GitHub"
  - type: other
    title: "gemma-4-e2b-coreai-m5-pro-mac-mini-bench"
    url: "https://huggingface.co/datasets/pratikgx/gemma-4-e2b-coreai-m5-pro-mac-mini-bench"
    author: "Pratik Gandhi"
    publication: "Hugging Face"
  - type: x
    url: "https://x.com/shshnkp"
    name: "Shashank Prasanna"
    handle: shshnkp
people:
  - name: Pratik Gandhi
    handle: pratikg
    why: "Published the independent, reproducible M5 Pro Mac mini benchmark of Gemma 4 E2B on LiteRT’s Apple Core AI backend versus Metal GPU."
  - name: Shashank Prasanna
    handle: shshnkp
    why: "Apple AIML tech evangelist who covers Neural Engine acceleration for on-device models on Apple silicon."
---

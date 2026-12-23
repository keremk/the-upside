---
title: "Ai2's open Molmo 3 models beat closed frontier models on 3D spatial reasoning"
date: "2026-12-23"
originalDate: "2026-12-03"
status: published
category: models
summary: "Allen Institute for AI's open Molmo 3 4B and 8B models bring depth, surface normals, multi-view pointing, and 3D boxes into compact VLMs—and lead closed models on key geometry tests."
whatHappened: |
  On 3 December 2026, the Allen Institute for AI (Ai2) released open weights for **Molmo 3** in **4B** and **8B** sizes; fine-tuning code followed on **17 December 2026**. Molmo 3 brings 3D scene geometry, depth estimation, surface orientation, multi-view pointing, segmentation masks, and 3D bounding boxes into compact open-weight vision-language models, while keeping general image and video understanding from Molmo 2.

  Instead of writing coordinates as text, Molmo 3 uses an attention-based pointing head extending MolmoPoint, with a related mask pathway for native segmentation. In Ai2's evaluations, Molmo 3 outperforms closed models including Gemini 4 Argon and GPT-6 Astra on point-to-depth and point-to-normal prediction, leads the evaluated VLMs on 2D and 3D multi-view pointing, and as a **4B** vision-language-action backbone outperforms similarly sized Qwen models on more spatially challenging robot manipulation tasks (for example RoboTwin 2.0 Hard).

  Weights, training code, and substantial data releases are already public. Ai2 says the **full training data** release is scheduled for **early 2027**. Benchmark numbers and competitor comparisons are Ai2's own evaluations with tuned prompts.
whyItMatters: |
  Robotics, AR, and 3D reconstruction need models that know where things are in space, not only what they are called. Putting those geometry skills in open 4B and 8B weights means labs can inspect, fine-tune, and run them without waiting on a closed API.

  Open does not mean finished. The remaining data drop in early 2027 is part of the transparency claim, and specialist models still win some segmentation settings. The leap worth watching is open models matching or beating frontier closed systems on the spatial tests that matter for embodied work.
hero:
  image: /media/stories/ai2-molmo-3-open-3d-vision.png
  alt: "Ai2 Molmo 3 announcement graphic: three white wireframe cubes linked by a pink dotted pointing path on a dark background."
  credit: "Allen Institute for AI"
  creditUrl: "https://huggingface.co/blog/allenai/molmo3"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "Molmo 3: Bringing 3D understanding and grounding to an open vision-language model"
    url: "https://huggingface.co/blog/allenai/molmo3"
    author: "Kyle Wiggers / Ai2"
    publication: "Hugging Face Blog"
people:
  - name: Allen Institute for AI
    handle: allen_ai
    why: "Released open Molmo 3 4B and 8B weights and fine-tuning code for 3D geometry, pointing, and spatially grounded robot policies."
---

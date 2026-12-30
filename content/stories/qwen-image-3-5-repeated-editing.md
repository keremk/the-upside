---
title: "Qwen-Image-3.5 keeps a picture intact through 100 or more edits"
date: "2026-12-30"
originalDate: "2026-12-30"
status: published
category: models
summary: "Alibaba's new image model can change one part of a picture again and again while leaving the rest alone. It combines up to ten reference images and can output pictures with transparent backgrounds."
whatHappened: |
  Alibaba's **Qwen** team released **Qwen-Image-3.5** on **30 December 2026**. The model generates images from text and edits existing ones over several rounds of instructions.

  - **Repeated edits:** Qwen says the picture stays consistent after **100 or more rounds** of editing. Its demonstrations include chains of 42 to 500 edits on a single image.
  - **Multiple references:** One request can combine up to **ten reference images**, bringing together people, objects, scenes and styles.
  - **Transparency and text:** It can produce images with transparent backgrounds, ready to place on a poster or in a game, and renders text in dozens of languages.
  - **Rankings:** Qwen reports a score of **1,481** on Arena's Image Edit Arena, **118 points** above its predecessor.

  Qwen-Image-3.5 is a hosted model offered through Alibaba's cloud services. The claim about long editing chains rests on Qwen's own demonstrations; MarkTechPost noted that the team did not publish a measured amount of drift for each round.
whyItMatters: |
  Image editors driven by words have had a common annoyance: fix the colour of a jacket, and the person's face or the background changes a little too. After several edits, the original picture is gone. Keeping everything outside the requested change stable turns image generation into something closer to a design tool, where a creator can keep refining one piece of work.

  The editing-consistency option in Qwen's developer API is switched off by default, and it cannot be combined with the option that forces a transparent output.
hero:
  image: "/media/stories/qwen-image-3-5-repeated-editing.jpg"
  alt: "Scene from Qwen-Image-3.5's launch video showing a girl in a red hooded cloak in a forest, in a demonstration of consistent editing."
  credit: "Alibaba Qwen"
  creditUrl: "https://x.com/Alibaba_Qwen/status/2138184689110405281"
  kind: "photo"
  focus: "center"
sources:
  - type: "x"
    url: "https://x.com/Alibaba_Qwen/status/2138184689110405281"
    name: "Qwen"
    handle: "Alibaba_Qwen"
    posted: "2026-12-30"
  - type: "x"
    url: "https://x.com/Alibaba_Qwen/status/2138191457811054765"
    name: "Qwen"
    handle: "Alibaba_Qwen"
    posted: "2026-12-30"
  - type: "blog"
    title: "Qwen-Image-3.5"
    url: "https://qwen.ai/blog?id=qwen-image-3.5"
    author: "Qwen"
    publication: "Qwen"
  - type: "other"
    title: "Alibaba Qwen Releases Qwen-Image-3.5 for 100+ Round Image Editing"
    url: "https://www.marktechpost.com/2026/12/30/alibaba-qwen-image-3-5-image-editing-model/"
    author: "Michal Sutter"
    publication: "MarkTechPost"
people:
  - name: "Qwen"
    handle: "Alibaba_Qwen"
    why: "Alibaba's AI team, which announced Qwen-Image-3.5 and posted its editing demonstrations and benchmark results."
---

---
title: "Opus grades itself for 38 rounds into a lace glove"
date: "2026-12-25"
originalDate: "2026-12-23"
status: published
category: creative
summary: "Claude Opus 5.6 spent 16.5 hours, 45 helpers, and ~232M tokens across 38 memoryless critic rounds coding a WebGPU lace glove—then honestly delivered “Not passed” at 7/10."
whatHappened: |
  On 23 December 2026, Maxim Esipov (`@QwintyM`) posted a live browser demo of a woman’s left hand in a sheer floral lace glove—and the more interesting story is how it was graded. He gave **Claude Opus 5.6 High** (in Claude Code) reference photos and banned every shortcut: no downloaded meshes, no external textures, no HDRIs, no image-to-3D. Over **16.5 hours**, **45** helper agents, and about **232 million** tokens, Opus ran **38** critic rounds against a hard bar: a fresh, memoryless critic each round had to score **9/10 on seven aspects** (hand, skin, lace, ring, light, motion, any angle) to pass.

  When scores stalled around **6.5**, Opus invented its own eval loop—tagging `best` in git, spawning blind A/B judges with no memory of prior rounds, reverting losing changes, and swapping a four-minute rebuild for a five-second lace micro-bench. The biggest jump came in **round 37** (winning a blind A/B **16–0**): it stopped reading long written critiques and started measuring RGB values on **3×** zoomed crops beside the photo. Against the 9/10 pass bar, critics topped out at **7/10**, so Opus refused to fake a win and shipped with **“Not passed.”**

  What the browser plays is a conventional **Three.js / WebGPU** pipeline (~**100 fps** on a laptop RTX 3060) playing back offline-generated assets: **445,295** triangles from a Python signed-distance hand, Python-drawn **4K** lace textures, **30,000** loose 3D fibres, cloth and a springy ruffled cuff, plus soft window lighting baked in headless Blender. “Zero external assets” means Opus wrote the code that generated every mesh and texture—not that the live scene is shader-only geometry. Free orbit still sits around **6.5–7/10** away from the front view, and Esipov himself spotted **four** defects the AI critics missed (including embroidery outlines that glowed in shadow because a shader was lifting them). Code, prompt, and the 38-round log are MIT at [lace-glove-webgpu](https://github.com/Qwinty/lace-glove-webgpu); the live demo is at [hand.qwinty.my](https://hand.qwinty.my).
whyItMatters: |
  Most demos of “AI made a 3D scene” stop at the pretty still. This one is a public experiment in **self-grading**: fresh critics, a pass bar the model does not get to lower, a git-backed blind comparison loop when progress stalls, and an honest “Not passed” when 7/10 is the ceiling. That is a workflow other builders can copy—not a new rendering method.

  The technical clarity matters too. Real-time WebGPU here is playback of assets a long offline Python + Blender pipeline produced. Treat the fps and triangle counts as author-reported from the open repo, and the free-orbit and human-spotted defects as the boundary the self-grading loop still left open.
hero:
  image: /media/stories/opus-lace-glove-self-grading.jpg
  alt: "Side-by-side comparison from the lace-glove build: Round 1 render, final live WebGPU scene, and the target reference photo of a hand in a sheer floral lace glove."
  credit: "Maxim Esipov (@QwintyM)"
  creditUrl: "https://github.com/Qwinty/lace-glove-webgpu"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/QwintyM/status/2135773988819288474"
    name: "Maxim Esipov"
    handle: QwintyM
    text: "Opus 5.6 is insane.\n\nI gave it reference photos of a lace glove and banned every shortcut — no downloaded 3D meshes, no external textures, no HDRIs, no image-to-3D.\n\n16.5 hours and 38 critic rounds later, it coded this live WebGPU scene you can orbit in your browser.\n\nEvery finger, lace thread, and pearl reflection is code (~100 fps on a laptop RTX 3060).\n\nTry it live (desktop WebGPU, ~107 MB):\nhttps://hand.qwinty.my\n\nOpen-source code, prompt, and 38-round build breakdown below 🧵"
    posted: "2026-12-23"
  - type: x
    url: "https://x.com/QwintyM/status/2135773992816459985"
    name: "Maxim Esipov"
    handle: QwintyM
    text: "What 38 critic rounds look like: Round 1 (4/10) vs final live WebGPU vs target photo.\n\nThe wildest parts from Opus 5.6's build logs:\n- No sculpting: it wrote an implicit SDF hand in Python, fitted every joint to the silhouette, unwrapped the glove into two flat sewing patterns, and drew 4K floral lace strand by strand.\n- When scores stalled at 6.5/10, Opus invented its own eval loop: tagged `best` in git, spawned fresh blind A/B judges, reverted losing rounds, and built a 5-second lace micro-bench instead of 4-minute rebuilds.\n- Round 37 (won 16-0 in blind A/B) was the biggest jump — once it stopped reading long text critiques and started measuring RGB values on 3x macro crops next to the photo.\n- Against a 9/10 pass bar, its critics topped out at 7/10, so Opus refused to fake a win and delivered with \"Not passed.\"\n\nFull code, prompt, and experiment log (MIT):\nhttps://github.com/Qwinty/lace-glove-webgpu"
    posted: "2026-12-23"
  - type: x
    url: "https://x.com/QwintyM/status/2135773997174329824"
    name: "Maxim Esipov"
    handle: QwintyM
    posted: "2026-12-23"
  - type: other
    title: "Lace Glove — Real-Time WebGPU Scene (MIT)"
    url: "https://github.com/Qwinty/lace-glove-webgpu"
    author: "Maxim Esipov"
    publication: "GitHub"
  - type: other
    title: "Live lace-glove WebGPU demo"
    url: "https://hand.qwinty.my"
    author: "Maxim Esipov"
people:
  - name: Maxim Esipov
    handle: QwintyM
    why: "Posted the 38-round Opus self-grading lace-glove build, the open MIT repo, and the live WebGPU demo."
---

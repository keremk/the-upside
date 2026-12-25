---
title: "Open-source agents turn real video into editable 3D Blender code"
date: "2026-12-25"
originalDate: "2026-12-23"
status: published
category: filmmaking
summary: "Video Editing as Coding lifts footage into a reusable Blender scene program, then lets general coding agents edit cameras, physics, and characters—no video-editing training required."
whatHappened: |
  On 23 December 2026, researchers from Nanjing University, ShanghaiTech, Tsinghua, and HKUST posted *Video Editing is a Coding Problem: Editing Videos via 3D Scene Programs* (arXiv:2612.39604), with code at [nagara214/video-editing-as-coding](https://github.com/nagara214/video-editing-as-coding) and a project page. Authors: Zhengxuan Wei, Hanzhuo Huang, Xinghui Li, Xu Guo, Xunzhi Xiang, Zixuan Duan, Yucheng Wang, and Qi Fan.

  Most instruction-guided video editors still work in pixel or latent space, which makes viewpoint changes, physics, and multi-step plans hard to inspect. This system shifts the edit into **executable 3D scene code** in Blender, driven by general coding agents (such as Codex and Claude Code) with **no** video-editing training. A reconstruction agent first lifts the source clip into a reusable 3D scene program. An **inner loop** repairs and edits that code—and the first frame—without costly video generation; an **outer loop** renders the result and uses visual feedback to accept or debug.

  That structure supports edits pixel models struggle with: large viewpoint moves (including demos of roughly **260-degree** camera orbits), physics-grounded changes, and character swaps. Across four public benchmarks covering general, compositional, reasoning-heavy, and rigid-body physics editing, the framework ranked first among general-purpose video editors. It sits in the same code-to-video lane as earlier Upside coverage of [film-crew agents that write Blender Python](/stories/code-to-video-film-crew-agents).
whyItMatters: |
  When a video edit is a program, filmmakers and researchers can inspect the camera path, swap a character, or re-run physics instead of hoping a latent scrub did the right thing. General coding agents suddenly become film tools without a specialized video model.

  Results still depend on the coding model and a structure-conditioned renderer; demos and benchmark wins are research releases, not a finished post-production suite.
hero:
  image: /media/stories/video-editing-as-coding-3d-blender.jpg
  fit: contain
  alt: "Method diagram for Video Editing as Coding: a recon agent lifts source footage into a Blender white-model and scene code, an inner coding loop edits 3D and the first frame, then an outer loop renders and visually verifies the edited video."
  credit: "Wei et al."
  creditUrl: "https://arxiv.org/abs/2612.39604"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "Video Editing is a Coding Problem: Editing Videos via 3D Scene Programs"
    url: "https://arxiv.org/abs/2612.39604"
    author: "Zhengxuan Wei, Hanzhuo Huang, Xinghui Li, Xu Guo, Xunzhi Xiang, Zixuan Duan, Yucheng Wang, Qi Fan"
    publication: "arXiv"
  - type: other
    title: "nagara214/video-editing-as-coding"
    url: "https://github.com/nagara214/video-editing-as-coding"
    author: "Wei et al."
    publication: "GitHub"
  - type: other
    title: "Video Editing is a Coding Problem (project page)"
    url: "https://nagara214.github.io/video-editing-as-coding"
    author: "Wei et al."
    publication: "Project page"
  - type: x
    url: "https://x.com/mark_k/status/2136404104142315784"
    name: "Mark Kretschmann"
    handle: mark_k
    text: "What if the future of AI video generation is actually coding? A group of researchers just released an open-source project that turns AI coding agents like Codex and Claude Code into incredibly capable 3D video editors.\n\nIn this demo, they asked the AI to recreate the iconic Titanic scene in Minecraft, replace Jack with Steve and Rose with a Creeper, rotate the camera 260 degrees overhead and figure out what happens next. 😂"
    posted: "2026-12-25"
people:
  - name: Mark Kretschmann
    handle: mark_k
    why: "Shared a clear walkthrough of the Video Editing as Coding demo—Blender scene reconstruction, 260-degree orbits, and character swaps driven by coding agents."
---

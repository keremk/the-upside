---
title: "Microsoft's TRELLIS.3 generates and edits 3D shapes in one model"
date: "2027-01-02"
originalDate: "2026-12-30"
status: published
category: gamedev
summary: "Microsoft Research's TRELLIS.3 is a unified 3D model that can create a whole shape, refine a surface or edit a selected region while keeping the rest of the geometry, at up to 2048³ resolution."
whatHappened: |
  Microsoft Research presented [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/), a unified 3D generation model for creators and AI agents. The same model generates a whole shape, refines a surface, or edits a selected region while preserving surrounding geometry. The paper also describes completing missing regions, extending scenes, generating separate parts, multi-turn editing and 3D reconstruction.

  It accepts text and up to eight reference images of the same object—photos, clay renders, close-ups, different angles. There is no separate 3D variational autoencoder; the model generates geometry directly at up to 2048³ resolution. An agent can inspect the result and repeatedly choose what to change.

  Shape-generation inference code is public under the MIT license on [microsoft/TRELLIS.3](https://github.com/microsoft/TRELLIS.3). Training code is not released, and pretrained weights are “subject to approval” and not public. Running it requires Linux and an NVIDIA GPU. The [arXiv paper](https://arxiv.org/abs/2612.49085) was submitted on 30 December 2026 by Jianfeng Xiang, Sicheng Xu, Ruicheng Wang, Zelong Lv, Yue Dong and Jiaolong Yang.
whyItMatters: |
  Game and film pipelines usually need separate tools to invent a mesh, clean it up and then edit a part without breaking the rest. One model that can do all three—and that an agent can call in a loop—shortens that path. It sits with other image- and video-to-3D work on this site, such as [NVIDIA’s SceneAnything](/stories/nvidia-sceneanything-video-to-blender), [Flito image-to-3D](/stories/flito-image-to-3d) and [ActionMesh v2](/stories/actionmesh-v2-video-to-3d-animation).

  Inference code is open, but without public pretrained weights most people cannot yet reproduce the paper’s quality on their own machines.
hero:
  image: /media/stories/microsoft-trellis-3-editable-3d.jpg
  alt: "TRELLIS.3 teaser collage of clay-rendered 3D assets, scenes, parts and edits around an Agentic 3D Creation diagram."
  credit: "Microsoft Research"
  creditUrl: "https://github.com/microsoft/TRELLIS.3"
  kind: photo
  focus: center
  fit: contain
sources:
  - type: blog
    title: "TRELLIS.3 project page"
    url: "https://microsoft.github.io/TRELLIS.3/"
    author: "Microsoft Research"
    publication: "Microsoft"
  - type: other
    title: "microsoft/TRELLIS.3"
    url: "https://github.com/microsoft/TRELLIS.3"
    author: "Microsoft"
    publication: "GitHub"
  - type: paper
    title: "A Unified 3D Generation Model for the Agent Era"
    url: "https://arxiv.org/abs/2612.49085"
    author: "Jianfeng Xiang, Sicheng Xu, Ruicheng Wang, Zelong Lv, Yue Dong, Jiaolong Yang"
    publication: "arXiv"
  - type: x
    url: "https://x.com/MSFTResearch"
    name: "Microsoft Research"
    handle: MSFTResearch
people:
  - name: "Microsoft Research"
    handle: MSFTResearch
    why: "Presented TRELLIS.3, a unified open-inference 3D generation model for creating, refining and region-editing shapes."
---

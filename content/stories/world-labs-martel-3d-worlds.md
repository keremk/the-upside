---
title: "World Labs' Martel turns a single image into an editable 3D world"
date: "2026-12-23"
originalDate: "2026-12-21"
status: published
category: models
summary: "World Labs' Martel builds persistent 3D scenes—from 10-meter blocks to 80-meter villages and cities—from one photo or a top-down map, as Gaussian splats or editable meshes you can relight and walk through."
whatHappened: |
  On 21 December 2026, World Labs released **Martel**, with a technical report on arXiv (2612.35454) and a project post. The Martel Team—Zixuan Huang, Shreya Sharma, Mandy Xia, Paul Zhang, Jerry Chen, Nikunj Gupta, Eetu Martola, Chongjie Ye, with scientific leadership from Li Fei-Fei and Justin Johnson, and training data partnership with Mainframe Industries—extends World Labs' Atlas autoregressive diffusion framework so the model generates explicit, persistent 3D geometry and appearance directly, rather than only new camera views.

  From a single image or an editable top-down map, Martel can lay out a 10-meter block or compose larger scenes that span on the order of 80 meters: snowy villages, cities, desert temples, and furnished homes. It first builds geometry on a voxel grid, then generates appearance as 3D Gaussian splats or as textured triangle meshes with physically based rendering (PBR) materials. Every view comes from the same 3D scene, so objects stay put as you explore and when you return. Worlds with PBR materials can be relit; layouts from maps can be edited, and objects can be moved or copied in standard 3D tools.

  The training approach addresses 3D data scarcity by unifying native 3D assets and RGB-D reconstructions—including game-world reconstructions from Mainframe Industries' Pax Dei, with no player data—into a common volumetric representation. Martel's geometry and appearance models are described as 14-billion-parameter diffusion transformers started from Atlas weights. World Labs presents Martel as a research exploration; the blog and paper are the company's own account of what the system can do.
whyItMatters: |
  Most image-to-world models still think in views or in code. Martel is a bet that an explicit 3D world—editable, relightable, and openable in ordinary tools—is a better shared object for artists, agents, and interactive apps than a stack of predicted frames.

  Persistent geometry also makes the usual failure modes easier to see: if a wall jumps when you turn around, you can inspect the mesh. The demos and scale figures are World Labs'. The release is research software and training recipes, not a claim that every scene is production-ready.
hero:
  image: /media/stories/world-labs-martel-3d-worlds.jpg
  fit: contain
  alt: "Martel teaser figure: an 80-meter snowy village as 3D Gaussians from one input photo, first-person views inside the world, 10-meter asset blocks, and a Gaussian-splat versus textured-mesh comparison."
  credit: "World Labs / Martel Team (arXiv:2612.35454)"
  creditUrl: "https://arxiv.org/html/2612.35454"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "Martel: A Persistent 3D World Generator"
    url: "https://arxiv.org/abs/2612.35454"
    author: "Zixuan Huang, Shreya Sharma, Mandy Xia, Paul Zhang, Jerry Chen, Nikunj Gupta, Eetu Martola, Chongjie Ye, Li Fei-Fei, Justin Johnson"
    publication: "arXiv"
  - type: blog
    title: "Martel: A Persistent 3D World Generator"
    url: "https://www.worldlabs.ai/blog/martel"
    author: "Martel Team, World Labs"
    publication: "World Labs"
  - type: other
    title: "Martel HTML paper (figures)"
    url: "https://arxiv.org/html/2612.35454"
    author: "Martel Team"
    publication: "arXiv"
people:
  - name: Justin Johnson
    handle: jcjohnss
    why: "World Labs cofounder and scientific lead on Martel, the Atlas-based model that generates editable 3D worlds from a single image."
  - name: Fei-Fei Li
    handle: drfeifei
    why: "World Labs cofounder and scientific lead listed on the Martel release that turns one photo or map into persistent 3D scenes."
---

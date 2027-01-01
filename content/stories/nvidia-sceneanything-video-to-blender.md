---
title: NVIDIA's SceneAnything turns one video into editable 3D
date: 2027-01-01
originalDate: 2026-11-19
status: published
category: gamedev
summary: AI agents rebuild a filmed place in Blender as separate objects, so
  creators can move a chair, change the lighting or run a simulated robot
  through it.
whatHappened: >
  NVIDIA AI showed SceneAnything on 30 December 2026; the underlying paper first
  appeared on arXiv on 19 November. Bowen Xue and colleagues at NVIDIA, the
  University of Manchester and the University of California, San Diego built a
  system in which a planning agent studies a video and hands parts of the scene
  to other agents. Those agents write Blender programs for individual objects,
  and other agents check the result.


  The output is not a frozen 3D snapshot. Houses, trees, boats and furniture are
  separate, labeled objects with materials and lighting. The project page shows
  drone footage of Prague rebuilt as a city, a phone video of stairs where
  simulated robots walk, a kitchen where a robot arm takes apart a toy loader,
  and a cathedral interior that a simulated drone flies through.


  - The system was evaluated on 100 scenes. NVIDIA reports it is more accurate
  than asking frontier models directly to reconstruct the same videos.

  - Areas the camera never saw are completed and marked as inferred.

  - Some demonstrations add manual work: joints on gym machines were added by
  hand, and physical properties such as mass and friction are assumed.

  - The paper says the team will release the harness, agent instructions,
  reusable libraries and scenes.
whyItMatters: >
  Building a 3D level or a film set object by object takes days of manual work.
  If an ordinary phone video can produce a starting scene made of editable
  parts, game developers, filmmakers and robotics teams can spend their time
  changing and using that scene instead.


  This adds to a growing set of tools that turn footage into working 3D worlds,
  such as [World2Code](/stories/world2code-video-to-playable-world) and [agents
  that turn video into editable Blender
  code](/stories/video-editing-as-coding-3d-blender).
hero:
  image: /media/stories/nvidia-sceneanything-video-to-blender.jpg
  alt: A reconstructed hillside city of red-roofed buildings viewed from a free
    camera
  credit: NVIDIA AI
  creditUrl: https://x.com/NVIDIAAI/status/2138315060007030864
  kind: photo
  focus: center
  videoUrl: https://x.com/NVIDIAAI/status/2138315060007030864
  videoTitle: NVIDIA turns a single video into an editable 3D scene
  videoFileUrl: https://video.twimg.com/amplify_video/2138127796040015872/vid/avc1/1920x1080/QBun9D63azDepCiU.mp4
  videoFileUrlSmall: https://video.twimg.com/amplify_video/2138127796040015872/vid/avc1/1280x720/drnOq5D0OjD6iYAs.mp4
sources:
  - type: paper
    title: "SceneAnything: Agentic Reconstruction of Large-Scale Mesh Scenes from a
      Single Video"
    url: https://arxiv.org/abs/2611.25340
    author: Bowen Xue, Saeed Hadadan, Fabrice Rousselle and colleagues
    publication: arXiv
  - type: blog
    title: SceneAnything project page
    url: https://research.nvidia.com/labs/rtr/project/sceneanything/
    author: Bowen Xue and colleagues
    publication: NVIDIA Real-Time Graphics Research
  - type: x
    url: https://x.com/NVIDIAAI/status/2138315060007030864
    name: NVIDIA AI
    handle: NVIDIAAI
    posted: 2026-12-30
    text: >-
      A 3D scene you can explore and edit, built from a single video.


      SceneAnything, from @NVIDIA, uses agents to build separate, semantically
      labeled meshes in Blender. Move objects, relight the scene, or render it
      from a new camera angle. https://t.co/TBqRFRhZxB
people: []
---

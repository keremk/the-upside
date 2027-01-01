---
title: AI writes code to change a video model while it generates
date: 2027-01-01
originalDate: 2026-12-29
status: published
category: filmmaking
summary: Carnegie Mellon researchers let an AI edit the inner workings of
  generative models, changing cameras and lighting, fixing tiny details and
  building walkable scenes.
whatHappened: >
  Shantanu Jaiswal, Anurag Bagchi, Martial Hebert and Deepak Pathak of Carnegie
  Mellon University published Latent Space Programming on 29 December 2026.
  While a generative model is producing a video, sound or other output, a
  language model writes a program that inspects and changes its internal
  representations. It checks the result and revises the program. The underlying
  model is not retrained.


  In one example using footage of Tony Hawk's 900-degree spin, the system moves
  the camera around the skater while preserving his movement, synchronizes the
  backlight with the spin, and removes a speck above his hand by changing 290 of
  154,560 positions across three frames. From 16 phone photos, the researchers
  created a navigable walk through the entrance of Carnegie Mellon's School of
  Computer Science, without a simulator or 3D reconstruction model.


  Deepak Pathak reports that on the Physics-IQ Verified benchmark, the method
  raised MiniMax-H3 from 39.8% to 64.9%. The team also shows editing of images
  and audio and steering of protein folding.


  The method needs a model whose internal states can be inspected, which limits
  it mostly to accessible models. The authors note that the AI can miss mistakes
  a human reviewer spots right away. Their project page says the full paper is
  still to be released.
whyItMatters: >
  Generated video often looks convincing but is hard to direct precisely. Here,
  a director's instructions become small, reversible interventions inside the
  generation process, closer to adjusting a camera, a light or a single detail
  on a set.


  That makes filmmaking more controllable and gives researchers a way to improve
  existing models without collecting new training data. The breadth is striking:
  the same idea works across video, audio, images, molecules and robot actions.
hero:
  image: /media/stories/latent-space-programming-cmu.jpg
  alt: Checkered towers, hoops and a distant green figure in a grassy field inside
    a wooden arena
  credit: Carnegie Mellon University
  creditUrl: https://latent-space-programming.github.io
  kind: photo
  focus: center
  videoUrl: https://x.com/deepakpathak/status/2138320054005686614
  videoTitle: Carnegie Mellon demonstrates edits inside generative models
  videoFileUrl: https://video.twimg.com/amplify_video/2138318970839269376/vid/avc1/1920x1080/8kZMGdpn9oj81M0f.mp4
  videoFileUrlSmall: https://video.twimg.com/amplify_video/2138318970839269376/vid/avc1/1280x720/OvVGhruAuMnOPj6A.mp4
sources:
  - type: blog
    title: Latent Space Programming
    url: https://latent-space-programming.github.io
    author: Shantanu Jaiswal, Anurag Bagchi, Martial Hebert and Deepak Pathak
    publication: Carnegie Mellon University
  - type: x
    url: https://x.com/deepakpathak/status/2138320054005686614
    name: Deepak Pathak
    handle: deepakpathak
    posted: 2026-12-30
people:
  - name: Deepak Pathak
    handle: deepakpathak
    why: Carnegie Mellon faculty member and co-author who introduced the team's
      Latent Space Programming research.
---

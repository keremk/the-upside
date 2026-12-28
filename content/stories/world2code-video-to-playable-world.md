---
title: "World2Code turns a single video into a 3D world you can play in"
date: "2026-12-28"
originalDate: "2026-12-24"
status: published
category: gamedev
summary: "Researchers at Westlake and Zhejiang universities rebuild a video as an executable 3D world where you can walk around, move chairs and change the physics, then let a video model render the result."
whatHappened: |
  On 24 December 2026, Xuechen Wang, Yangguang Zhang and colleagues at Westlake University's AGI Lab and Zhejiang University, led by Chi Zhang (`@dr_chizhang`), posted **World2Code**. It starts from one video, either filmed or generated, and turns it into a 3D world that runs as code.

  AI agents recover the camera, the objects and how they relate, infer physical properties, and compile the scene into an executable world. A player can then move through it and interact with things. That play is recorded as a rough proxy video, and a video model renders it into a realistic clip with natural motion and detail.

  In the paper's lead example, a single block guides the generation of a tabletop city. When the user walks into a café, the video model invents the interior, and the system rebuilds that interior in 3D. The chairs become movable objects with weight and grip points, and a barista serves a latte. The team also shows editing: change how something moves in the proxy and the video model renders a different outcome.

  Six demos are available now. The full source code for the World2Code agent is listed as coming soon.
whyItMatters: |
  Video models look convincing but forget where things are. Game engines remember everything but take a lot of work to build. World2Code splits the job: code keeps track of the world, and the video model supplies the look and the fine motion. That could make it much faster to prototype interactive scenes.

  The results are qualitative, and the realistic films on the project page are prerecorded rather than rendered live. Related work on this site includes [PixRenderer](/stories/pixrenderer-structure-to-video) and [World Labs' Martel](/stories/world-labs-martel-3d-worlds).
hero:
  image: /media/stories/world2code-video-to-playable-world.jpg
  alt: "Figure showing a single block becoming a miniature city, then a café interior where a chair can be pulled out and a barista serves a latte."
  credit: "Wang et al., World2Code, arXiv:2612.41084"
  creditUrl: "https://arxiv.org/abs/2612.41084"
  kind: photo
  fit: contain
sources:
  - type: x
    url: "https://x.com/dr_chizhang/status/2136418802275606940"
    name: "Chi Zhang"
    handle: dr_chizhang
    text: "Recently, there has been a heated debate over whether coding will replace video diffusion for video generation. Reflecting on this, we propose a method that combines the strengths of both approaches."
    posted: "2026-12-25"
  - type: paper
    title: "World2Code: Rethinking the Role of Video Diffusion in Code World Models"
    url: "https://arxiv.org/abs/2612.41084"
    author: "Xuechen Wang, Yangguang Zhang, Yanming Yang, Bingshan Hu, Wenguan Wang, Weiwei Xu and Chi Zhang"
    publication: "arXiv"
  - type: blog
    title: "World2Code project page"
    url: "https://kevinwang363.github.io/World2Code/"
    author: "Westlake AGI Lab"
    publication: "Westlake University"
  - type: other
    title: "Westlake-AGI-Lab/World2Code"
    url: "https://github.com/Westlake-AGI-Lab/World2Code"
    author: "Westlake AGI Lab"
    publication: "GitHub"
  - type: x
    url: "https://x.com/Machinedelusion/status/2137273057593225711"
    name: "Machine Delusions"
    handle: Machinedelusion
    posted: "2026-12-27"
people:
  - name: "Chi Zhang"
    handle: dr_chizhang
    why: "Assistant professor at Westlake University's AGI Lab, whose group builds video world models including World2Code."
---

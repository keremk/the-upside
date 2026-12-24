---
title: "Stride brings GTA-style web character locomotion to Three.js"
date: "2026-12-23"
status: published
category: gamedev
summary: "Developer Jake released Stride, an MIT-licensed Three.js controller that runs, vaults, and climbs in the browser—built by turning Kling clips and Motion Lab matches into an Astra-tuned procedural locomotion system."
whatHappened: |
  Developer Jake (`@jakeackerm`) released **Stride**, an **MIT-licensed** open-source Three.js browser character-movement controller that brings GTA-style responsive locomotion—runs, vaults, climbs, and turns—to the web. It was built through a reusable AI-assisted animation pipeline and published on Patch.

  The workflow generated varied movement reference clips (runs, vaults, climbs from multiple angles) with **Kling 4.5**, matched a 3D rig to the character’s outline in each frame using **Blendi’s** (`@BlendiByl`) **Motion Lab**, then used **GPT-6.3 Astra** to turn those motions into a procedural Three.js controller. The controller blends animations in real time—adjusting stride, lean, and foot placement for speed, direction, and terrain—and can be tuned via prompts.

  For indie and web developers, it is a practical, open-source path to fluid third-person locomotion without a motion-capture studio. It sits beside other Upside gamedev releases such as [Meng To’s Rain Hollow skills](/stories/mengto-diablo-game-skills) and [Handcraft’s hand animation library](/stories/handcraft-hand-animation-library).

  Stride is one developer’s open-source browser controller, not a full AAA engine replacement, though it is MIT-licensed and extensible with Motion Lab.
whyItMatters: |
  Third-person movement is usually the part of a web game that looks unfinished first—feet sliding, stiff turns, no vaults. An open controller that starts from generated reference motion and ends as tunable Three.js code lowers that barrier for solo makers.

  The demo and Patch block are Jake’s release. Quality on a new character still depends on fitting the rig and tuning the style controls.
hero:
  image: /media/stories/stride-kling-astra-threejs-controller.jpg
  alt: "Stride demo still: a white training rig mid-run on the left labeled Stride rig, mirrored by a dressed character in a yellow jacket on the right labeled Your character."
  credit: "Jake (@jakeackerm)"
  creditUrl: "https://x.com/jakeackerm/status/2135751702104211835"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/jakeackerm/status/2135751702104211835"
    name: "Jake"
    handle: jakeackerm
    posted: "2026-12-23"
  - type: x
    url: "https://x.com/jakeackerm/status/2135760344102400129"
    name: "Jake"
    handle: jakeackerm
    posted: "2026-12-23"
  - type: x
    url: "https://x.com/jakeackerm/status/2135751942626312233"
    name: "Jake"
    handle: jakeackerm
    posted: "2026-12-23"
  - type: other
    title: "Stride — Three.js character controller on Patch"
    url: "https://patch.gg/jakey/stride"
    author: "Jake"
    publication: "Patch"
people:
  - name: Jake
    handle: jakeackerm
    why: "Released Stride, the MIT-licensed Three.js locomotion controller built with Kling, Motion Lab, and GPT-6.3 Astra."
  - name: Blendi
    handle: BlendiByl
    why: "Builds Motion Lab, the tool Jake used to match a 3D rig to Kling movement reference frames for Stride."
---

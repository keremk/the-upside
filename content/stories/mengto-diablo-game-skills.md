---
title: "Designer open-sources AI game skills behind Rain Hollow"
date: "2026-12-20"
originalDate: "2026-12-20"
status: published
category: gamedev
hero:
  image: /media/stories/mengto-diablo-game-skills.jpg
  fit: cover
  alt: "Gameplay frame from Rain Hollow, a Diablo-inspired Three.js action RPG showing a character facing a Hollow Brute across a moonlit forest stream."
  credit: "Meng To (@MengTo)"
  creditUrl: "https://x.com/MengTo/status/2134596906563280927"
  kind: photo
  focus: center
summary: "Designer Meng To built Rain Hollow, a Diablo-inspired Three.js RPG, with Astra 6.3 and Muse Video 2—and open-sourced the reusable agent skills for boss fights, video-to-animation rigging, and procedural dungeons."
whatHappened: |
  On 20 December 2026, designer and builder Meng To (`@MengTo`) published *Rain Hollow*, an old-school Diablo-inspired action RPG running in Three.js, alongside the open-source agent skills he wrote to build it in his public `MengTo/Skills` GitHub repository.

  Rather than keeping the workflow as a one-off demo, To packaged the exact `SKILL.md` playbooks so anyone using Codex, Claude Code, or Cursor can feed them to a coding agent. For *Rain Hollow*, he paired OpenAI’s GPT-6.3 Astra with Meta’s [Muse Video 2](/stories/muse-video-2-filmmakers)—generating short video clips to study how bosses and weapons move, then translating those motions into playable Three.js combat, visual effects, and rigged animations.

  The open-sourced *Rain Hollow* bundle ships three focused game-development skills—**Game Bosses** (designing four boss fights with distinct counters, such as dodging, blocking, or gating a chain attack), **Video to Animations** (turning five-second video clips into playable Three.js combat timing and grips), and **Procedural Dungeons** (generating five floor types and testing path connectivity)—alongside a full build guide in `RAIN-HOLLOW.md`. As a single-creator repo released today, the skills are early community playbooks rather than a battle-tested commercial engine plugin, and results still depend on the underlying coding and video models.
whyItMatters: |
  Most AI game demos stop at a flashy clip that no one else can reproduce. Turning a working Three.js pipeline—especially using a video model as a motion-reference teacher for real-time 3D combat—into modular, inspectable `SKILL.md` files turns a personal experiment into shared craft for indie developers and solo designers.

  Alongside [agent workflows for Unreal and Blender](/stories/agents-drive-unreal-and-blender) and [shader skills for video](/stories/shader-skills-and-fframes), open-sourced agent skills are quickly becoming a new way creative builders share repeatable production techniques.
sources:
  - type: x
    url: "https://x.com/MengTo/status/2134596906563280927"
    name: "Meng To"
    handle: MengTo
    text: "I made an old-school Diablo-inspired game with procedural dungeons with Astra 6.3. Muse Video 2 to three.js pretty much solved combat, vfx and boss rigging animations. Open-sourcing the skills:"
    posted: "2026-12-20"
  - type: other
    title: "MengTo/Skills — Rain Hollow game development skills"
    url: "https://github.com/MengTo/Skills#rain-hollow"
    author: "Meng To"
    publication: "GitHub"
people:
  - name: Meng To
    handle: MengTo
    why: "Designer and builder who created Rain Hollow with Astra 6.3 and Muse Video 2 and open-sourced the reusable Three.js game-development skills."
---

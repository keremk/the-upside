---
title: "Neushade runs neural path tracing at 60 fps on an RTX 4070"
date: "2026-12-25"
status: published
category: gamedev
summary: "Indie studio FrostPunchGames showed Neushade—a scratch-built engine that shades a 3D scene with tiny neural nets—hitting real-time path tracing at 60 fps on a single RTX 4070."
whatHappened: |
  On 25 December 2026, FrostPunchGames (`@FrostPunchDev`) posted **Neushade**: a game engine built from scratch that “strictly uses tiny neural networks to shade a 3D scene.” The accompanying clip is about **31 seconds** of a restaurant interior with glass, liquids, and warm lights—the kinds of materials that usually punish real-time renderers.

  Conventional path tracing, the post notes, often takes **tens of seconds** to finish one frame. Neushade is claimed to run in real time at **60 fps** on a single **RTX 4070**, and to support path-tracer features including real refraction and path-traced reflections. The account’s earlier “Neural Ray Tracing” clip (22 December) showed a related live lighting experiment on the same GPU with no baking.

  Like [INTACT-Zero](/stories/intact-zero-sim-to-real), this is an early capability demo to watch: so far there is only the short video and the line “more info soon!!”—**no released code, weights, technical write-up, or independent benchmark**. We’ll track it when those land.
whyItMatters: |
  Path-traced lighting is the gold standard for offline film frames and a perennial goal for games. If tiny neural shaders can deliver that look at interactive rates on a mid-range card, indie engines and consumer GPUs get a new path—literally—around baking and approximate lighting hacks.

  One developer’s ~31-second clip is not a shipped renderer. Treat the 60 fps claim as author-reported until there is something others can run and measure.
hero:
  image: /media/stories/neushade-realtime-neural-path-tracing.jpg
  alt: "Still from FrostPunchGames’ Neushade demo: a warmly lit restaurant interior with glassware, wooden tables, and a backlit bar, showing the kind of refraction and reflection the neural path tracer targets."
  credit: "FrostPunchGames on X"
  creditUrl: "https://x.com/FrostPunchDev/status/2136277906972172299"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/FrostPunchDev/status/2136277906972172299"
    name: "FrostPunchGames"
    handle: FrostPunchDev
    text: "Real-time Neural Path Tracing is in. This is Neushade.\n\nA  game engine I'm building from scratch that strictly uses tiny neural networks to shade a 3D scene. \n\nUsually normal path tracing takes tens of seconds to generate one frame. This runs in real-time at 60fps on my RTX 4070. it supports everything a path tracer supports, from real refraction to path traced reflections. more info soon!!\n\n#gamedev #gamedevelopment #indiedev"
    posted: "2026-12-25"
  - type: x
    url: "https://x.com/FrostPunchDev/status/2135400079863504973"
    name: "FrostPunchGames"
    handle: FrostPunchDev
    text: "This is Neural Ray Tracing. I created this small neural network that learns how light bounces around the room, live, as I change the time of day. \n\nNo baking. My own engine, one RTX 4070\n\n#gamedev #indiedev #raytracing"
    posted: "2026-12-22"
people:
  - name: FrostPunchGames
    handle: FrostPunchDev
    why: "Indie studio that posted the Neushade 60 fps neural path-tracing demo on a scratch-built engine running on an RTX 4070."
---

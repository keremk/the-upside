---
title: "AI agents now work inside Unreal Engine and Blender, and GPT-6.3 Astra made it click"
date: "2026-12-16"
originalDate: "2026-12-10"
status: published
category: gamedev
summary: "Unreal Engine 5.9 lets coding agents work directly in the editor, and Blender has an open bridge for the same. Since GPT-6.3 Astra arrived, game makers report agents shipping builds, rigging characters and fixing errors that once took days."
whatHappened: |
  On 10 December 2026, Epic released Unreal Engine 5.9. Its Unreal Assistant connects Claude Code, Codex, Cursor or OpenCode directly to the editor, with deep links to the Material or Blueprint nodes the agent changed. Unreal MCP, still experimental, now starts with the editor and keeps agent sessions connected across restarts. Agents can see viewport screenshots, render scenes, profile performance, test gameplay and build levels. MetaHuman Animator can be driven by an agent, from importing footage to exporting animation. Blender has had a similar open-source bridge, MCP for Blender by Siddharth Ahuja, which lets any model control the 3D app.

  GPT-6.3 Astra arrived a day later. Matt Workman, a long-time Unreal developer who runs content at fal, posted that he ran Astra for three days straight on one Unreal 5.9 game. He wrote that it hunted down the tiny errors that break a shipping build: "ALL OF THAT, is no more." He wrote that it worked across three large Unreal projects at once, mostly without opening the editor. In another test it generated high-detail models from concept art and turned AI-generated videos of sword attacks into game animations. He called those animations "NOT AAA" but "spacially decent" and easy to clean up. fal supplied models in his tests. Sean Pinnock wrote that the models for his Talos Engine demo were made with "blender + blender mcp" driven by Astra 6.3. Another developer, posting as d0nutptr, posted an interactive storm scene built with Astra 6.3, Unreal and Blender, and wrote "I hated Astra 6.2."
whyItMatters: |
  Unreal and Blender are where professional games, films and architectural visualizations are made, and they are notoriously hard to learn. When an agent can open the project, change it, look at the result and fix what broke, a small team can attempt what used to need many specialists. Workman, who has shipped Unreal games and apps for eight years, says the build problems he used to fix by experience are now found by the model.

  These are early reports from enthusiasts. Workman works at fal, which supplied models in the tests. Unreal MCP is still marked experimental. Earlier on this site, filmmakers used a related approach to rebuild sets, in [Filmmakers rebuild lost buildings and whole sets in 3D](/stories/film-sets-rebuilt-in-3d).
hero:
  image: /media/stories/agents-drive-unreal-and-blender.jpg
  alt: "Scene from d0nutptr's post: the bow of a wooden boat on a dark, stormy sea under a lightning bolt, built with GPT-6.3 Astra in Unreal Engine and Blender."
  credit: "d0nutptr on X"
  creditUrl: "https://x.com/d0nutptr/status/2131467056096886847"
  kind: photo
  focus: center
  videoUrl: "https://www.youtube.com/watch?v=1am17rLoeIk"
  videoTitle: "Can GPT 6.3 Astra Build and Animate AAA Game Characters?"
sources:
  - type: other
    title: "Unreal Engine 5.9 Released"
    url: "https://forums.unrealengine.com/t/unreal-engine-5-9-released/2880274"
    author: "Epic Games"
    publication: "Epic Developer Community Forums"
  - type: other
    title: "Unreal MCP in Unreal Editor"
    url: "https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor"
    author: "Epic Games"
    publication: "Unreal Engine 5.9 documentation"
  - type: other
    title: "MCP for Blender"
    url: "https://github.com/ahujasid/mcp-for-blender"
    author: "Siddharth Ahuja"
    publication: "GitHub"
  - type: x
    url: "https://x.com/mattworkman/status/2132338538947498250"
    name: Matt Workman
    handle: mattworkman
    text: "ALL OF THAT, is no more."
    posted: "2026-12-14"
  - type: x
    url: "https://x.com/mattworkman/status/2132585226551361942"
    name: Matt Workman
    handle: mattworkman
    posted: "2026-12-14"
  - type: x
    url: "https://x.com/mattworkman/status/2131608854920053125"
    name: Matt Workman
    handle: mattworkman
    posted: "2026-12-12"
  - type: x
    url: "https://x.com/SeanPinnock/status/2132935545583976492"
    name: Sean Pinnock
    handle: SeanPinnock
    text: "blender + blender mcp."
    posted: "2026-12-15"
  - type: x
    url: "https://x.com/d0nutptr/status/2131467056096886847"
    name: d0nutptr
    handle: d0nutptr
    text: "I'll be honest: I hated Astra 6.2. Here's what Astra 6.3 can do with Unreal and Blender."
    posted: "2026-12-11"
  - type: other
    title: "Can GPT 6.3 Astra Build and Animate AAA Game Characters?"
    url: "https://www.youtube.com/watch?v=1am17rLoeIk"
    author: "fal"
    publication: "YouTube"
people:
  - name: Matt Workman
    handle: mattworkman
    why: "A veteran Unreal Engine developer at fal who tests AI agents inside Unreal and Blender on real projects, and posts what works and what is not AAA yet."
  - name: Siddharth Ahuja
    handle: sidahuj
    why: "The creator of MCP for Blender, the open-source bridge that lets AI models control Blender, which many of the agent-built 3D scenes rely on."
  - name: Sean Pinnock
    handle: SeanPinnock
    why: "A game developer who built Talos Engine for AI agents, and posted that the demo's models were made in Blender through its agent bridge."
---

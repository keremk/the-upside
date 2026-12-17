---
title: "A free physics engine makes Blender's collapsing buildings and falling rocks behave"
date: "2026-12-17"
originalDate: "2026-12-16"
status: published
category: gamedev
summary: "Ravi Parikh launched Physika, a free, open-source physics engine for Blender and for AI agents. It bakes huge destruction shots up to about 22 times faster than Blender's built-in solver, and without the pieces that sag, sink or pass through each other."
whatHappened: |
  On 16 December 2026, Ravi Parikh released Physika, which he and his company Voyager describe as a free, open-source physics engine for AI agents, starting in Blender. He wrote that he built it because the Blender scenes his agents wrote kept failing at realistic physics: in demolitions or scenes with thousands of falling rocks, "objects going through other objects".

  He tested Blender's built-in rigid body solver, Bullet, on big scenes: a million dominoes falling over, a building demolition with more than 20,000 jagged pieces, and an avalanche of 100,000 rocks. In each case, he wrote, there were physics errors and the bake sometimes took hours. Physika is built on Jolt, an open-source rigid body solver used in games and VR, with extra work on top for destruction. Instead of gluing pre-cut pieces together and snapping the glue by hand-tuned force, Physika computes the forces, contact and friction, and how load travels through the bonds. Concrete crumbles, glass breaks into shards and wood splinters, and a wrecking ball can dent a wall instead of only shattering it along pre-cut lines.

  The repository publishes the comparisons. A field of 145,408 dominoes baked in 2 minutes 14 seconds with Physika, against 49 minutes 4 seconds in Blender, 21.9 times faster. 100,000 rocks took 5 minutes 10 seconds against 53 minutes 33 seconds. In the filmed tower-split shot, a 20,175-piece building, Blender took 9 minutes 7 seconds and Physika 1 minute 52 seconds; before anything hit it, 7,174 pieces had dropped more than a metre in Blender's version and none in Physika's.

  Artists get a Blender add-on with a Bake button. Agents can use it from Claude Code, Codex, Cursor or the command line, or write a scene in Python and export the animation to USD, a 3D format that Houdini, Unreal, Maya, Omniverse and Blender can import. Smoke, fire, cloth and water are listed as coming soon.
whyItMatters: |
  Physics is one of the places where AI-built 3D scenes still look wrong: buildings fold before they are hit, rocks sink through the ground. A tool that makes those shots both correct and fast lets game makers, filmmakers and agents pre-bake avalanches and collapses that used to take hours of baking and hand-tuning. It follows the agents-in-Blender trend on this site, in [AI agents now work inside Unreal Engine and Blender](/stories/agents-drive-unreal-and-blender) and [A game engine built from scratch for AI agents](/stories/talos-engine-for-agents).

  The speed and accuracy figures are the author's own benchmarks, published with the scenes so others can rerun them, not an independent test. The launch post had about 1,350 likes and 1,500 bookmarks within a day.
hero:
  image: /media/stories/physika-open-source-physics-engine.jpg
  alt: "Side-by-side from the Physika repository: on the left, Blender's solver leaves a building sagging and warped; on the right, Physika breaks the same building into slabs and rubble after the wrecking balls hit."
  credit: "Ravi Parikh and Voyager, voyager-so/physika on GitHub"
  creditUrl: "https://github.com/voyager-so/physika"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/ravisparikh/status/2133273784983355654"
    name: Ravi Parikh
    handle: ravisparikh
    text: "Today I’m launching Physika: a hyperrealistic, hyperfast physics engine, compatible with Blender."
    posted: "2026-12-16"
  - type: other
    title: "voyager-so/physika: Physics engine for AI agents"
    url: "https://github.com/voyager-so/physika"
    author: "Ravi Parikh and Voyager"
    publication: "GitHub"
  - type: other
    title: "Physika benchmarks"
    url: "https://github.com/voyager-so/physika/blob/main/docs/benchmarks.md"
    publication: "GitHub"
people:
  - name: Ravi Parikh
    handle: ravisparikh
    why: "The builder behind Physika, a free physics engine for Blender and AI agents, who publishes his benchmark scenes so others can rerun the comparisons."
---

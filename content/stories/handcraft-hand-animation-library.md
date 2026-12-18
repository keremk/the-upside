---
title: "An open library of 64 hand animations, made with GPT-6.3 Astra, gives 3D characters believable grips"
date: "2026-12-18"
originalDate: "2026-12-17"
status: published
category: gamedev
summary: "Kevin Ngo released Handcraft, a free library of 64 hand motions for Blender, Unreal Engine and the browser, which he says Astra 6.3 made. Fingers tighten before a lift, wrists give under weight, and agents can refit the clips to their own characters."
whatHappened: |
  On 17 December 2026, Kevin Ngo (@kevin_t_ngo) released Handcraft, which he described as "a library of 64 reusable hand animations" that "Astra 6.3 made". It is open source under the MIT license. Each of the 64 motions runs at 60 frames per second and works on the left or right hand.

  The library focuses on contact and weight: in its own words, "the fingers tighten before a lift, the wrist yields under load and the pads flatten against the prop". Clips include catching a rope, drawing with a stylus, passing a ball, and carrying a case or a weighted bar. The interaction rig holds 128 sided actions, with weight and prop response baked into editable tracks.

  Anyone can preview and export clips in a browser demo. There are libraries for Blender 5.2 and glTF, and a plugin for Unreal Engine 5.9. Ngo suggests pointing an AI agent at the repository and asking it to adapt the animations to a 3D character's rig. The post had about 960 likes and 950 bookmarks within a day.
whyItMatters: |
  Hands are one of the hardest parts of character animation: a grip that misses the object, or fingers that pass through it, breaks the illusion in a game or film. A free, reusable set of contact-aware hand motions, built to be adapted by agents, saves animators that work. It follows the agent-driven 3D tools on this site, such as [A free physics engine makes Blender's collapsing buildings and falling rocks behave](/stories/physika-open-source-physics-engine) and [AI agents now work inside Unreal Engine and Blender](/stories/agents-drive-unreal-and-blender).

  This is one creator's release. The clips are a starting point: the repository notes that they need fitting to each character and prop, and that physics is not live.
hero:
  image: /media/stories/handcraft-hand-animation-library.jpg
  alt: "Still from Kevin Ngo's Handcraft launch video: a robot hand holds a pencil in a pencil grip and writes on a notepad, with overlays showing pencil grip and pencil pressure."
  credit: "Kevin Ngo, launch video on X"
  creditUrl: "https://x.com/kevin_t_ngo/status/2133386894805475346"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/kevin_t_ngo/status/2133386894805475346"
    name: "Kevin Ngo"
    handle: kevin_t_ngo
    text: "Astra 6.3 made Handcraft, a library of 64 reusable hand animations it's open source - point your agent to the repo and ask it to adapt the animations to your 3D character's rig"
    posted: "2026-12-17"
  - type: other
    title: "kevintngo/handcraft"
    url: "https://github.com/kevintngo/handcraft"
    author: "Kevin Ngo"
    publication: "GitHub"
  - type: other
    title: "Handcraft: hand animation library demo"
    url: "https://kevintngo.github.io/handcraft/"
    author: "Kevin Ngo"
    publication: "GitHub Pages"
people:
  - name: Kevin Ngo
    handle: kevin_t_ngo
    why: "Builds open-source 3D and game assets with AI agents; he released Handcraft, a library of 64 hand animations for Blender and Unreal Engine made with GPT-6.3 Astra."
---

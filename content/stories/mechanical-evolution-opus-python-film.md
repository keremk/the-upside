---
title: "Opus codes a whole short film in Python and Slang"
date: "2026-12-26"
originalDate: "2026-12-25"
status: published
category: filmmaking
summary: "Pradeep Kapoor’s Mechanical Evolution is a 2:10 animated short rendered entirely from Python and Slang with Opus 5.6—no Blender, no imported models, no generative video."
whatHappened: |
  Pradeep Kapoor (`@pradeepXkapoor`) built **Mechanical Evolution**, a **2-minute-10-second** animated short rendered completely from Python and Slang code using **Opus 5.6**—no Blender, no imported 3D models, no textures, no generative video services, no stock footage, and no audio samples. The open MIT repo reports **81 hours**, **94 prompts**, **398 million** tokens, **7,136** lines of code, and **66,499** frames.

  `long_cut` renders **3 min 37 s** at **1920×1080**, **60 fps**; `fast_cut` edits that down to **2 min 10 s** and synthesizes the soundtrack and instruments in `fast_cut/score.py`. The renderer is a Slang path tracer with Open Image Denoise, run on Windows with an AMD Radeon RX 9070 XT via Vulkan hardware ray tracing and Python 3.12. The film follows a tiny machine waking on a plain of sand grains and rebuilding itself—with legs, wheels, wings, a boat, and finally into a giant—to survive obstacles.

  Alongside the film, Kapoor posted a VFX breakdown and an **11-part** how-to guide that teaches anyone how to build something similar: start from reference pictures, get a rough cut fast, perfect one piece at a time, inspect stills before long renders, use sub-agents, and rely on human taste and traditional editing. It sits with other Opus-driven craft on this site, including [Opus grading itself into a lace glove](/stories/opus-lace-glove-self-grading) and [video editing as coding in Blender](/stories/video-editing-as-coding-3d-blender).
whyItMatters: |
  Most “AI made a film” posts still lean on generative video or a 3D DCC. This one ships the full pipeline as readable code—path tracer, edit list, synthesised score—and a how-to that treats agents as craft apprentices, not one-click directors.

  The README is candid: a fresh install and full render were not tested from the published copy, the scripts that produced the precomputed `.npz` terrain, sand, and feather data are not included, and a full re-render may differ in small details from the published film.
hero:
  image: /media/stories/mechanical-evolution-opus-python-film.jpg
  alt: "Still from Mechanical Evolution: a winged, feathered machine flies over surf before a towering teal wave."
  credit: "Pradeep Kapoor (@pradeepXkapoor)"
  creditUrl: "https://x.com/pradeepXkapoor/status/2136576986609045662"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/pradeepXkapoor/status/2136576984243388456"
    name: "Pradeep Kapoor"
    handle: pradeepXkapoor
    posted: "2026-12-25"
  - type: x
    url: "https://x.com/pradeepXkapoor/status/2136576986609045662"
    name: "Pradeep Kapoor"
    handle: pradeepXkapoor
    posted: "2026-12-25"
  - type: x
    url: "https://x.com/pradeepXkapoor/status/2136576988672594343"
    name: "Pradeep Kapoor"
    handle: pradeepXkapoor
    posted: "2026-12-25"
  - type: other
    title: "pradeepxkapoor/mechanical-evolution"
    url: "https://github.com/pradeepxkapoor/mechanical-evolution"
    author: "Pradeep Kapoor"
    publication: "GitHub"
people:
  - name: Pradeep Kapoor
    handle: pradeepXkapoor
    why: "Built Mechanical Evolution entirely in Python and Slang with Opus 5.6, and open-sourced the film pipeline plus an 11-part how-to guide."
---

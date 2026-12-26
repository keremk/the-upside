---
title: "Open Blender skill teaches agents scene-aware character rigging"
date: "2026-12-26"
originalDate: "2026-12-25"
status: published
category: gamedev
summary: "gokayfem open-sourced conceptual-smooth-rigging, a Blender skill that helps AI agents keep hands on ledges, feet planted, and meshes from collapsing during parkour motion."
whatHappened: |
  Classical 3D auto-rigging tools ignore the world around a character, causing limbs to collapse, feet to slide, or hands to miss surfaces. On 25 December 2026, creative engineer `@gokayfem` (gokaygokay at fal) open-sourced **conceptual-smooth-rigging**, an installable Blender skill for AI coding agents (`npx skills add gokayfem/conceptual-smooth-rigging`).

  The skill guides agents like Codex and Cursor through scene-aware character rigging, contact with scenery (hands gripping ledges, feet staying planted), multi-angle visual review, and automated deformation checks—like measuring thigh width through a turn or repairing collapsing elbow seams. It ships with a worked orc parkour course example, a **3:42** scored demo film, before/after comparison studies, a prompt library, and reusable Python deformation and rigging checks.

  It sits in the same growing ecosystem of reusable 3D and gamedev agent skills as earlier Upside stories on [agents driving Unreal and Blender](/stories/agents-drive-unreal-and-blender) and [shader-skills and fframes](/stories/shader-skills-and-fframes).
whyItMatters: |
  Agents that can open Blender still often produce motion that looks fine from one camera and breaks from another. Packaging contact checks, deformation measurements, and review prompts as an installable skill turns “make it grip the ledge” into a repeatable workflow instead of a one-off chat.

  It requires a local Blender installation and works best as an iterative review-and-repair loop rather than one-click perfection on arbitrary meshes. Some defects remain even in the demo film; the README says so.
hero:
  image: /media/stories/conceptual-smooth-rigging-blender-skill.jpg
  alt: "Still from the conceptual-smooth-rigging orc parkour demo: a green orc in red armor running across rocky platforms in a misty fantasy city."
  credit: "gokaygokay / conceptual-smooth-rigging"
  creditUrl: "https://github.com/gokayfem/conceptual-smooth-rigging"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/gokayfem/status/2136586477966410168"
    name: "gokaygokay"
    handle: gokayfem
    posted: "2026-12-25"
  - type: other
    title: "gokayfem/conceptual-smooth-rigging"
    url: "https://github.com/gokayfem/conceptual-smooth-rigging"
    author: "gokaygokay"
    publication: "GitHub"
people:
  - name: gokaygokay
    handle: gokayfem
    why: "Creative engineer at fal who open-sourced conceptual-smooth-rigging, a Blender skill for scene-aware character rigging with agents."
---

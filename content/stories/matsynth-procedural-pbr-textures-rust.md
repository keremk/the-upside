---
title: "Matsynth grows photoreal PBR textures from 92 KB of Rust"
date: "2026-12-26"
originalDate: "2026-12-25"
status: published
category: gamedev
summary: "Andreas Xirtus open-sourced Matsynth, a Rust procedural PBR engine that simulates how bark, rock, and ground form—92 KB of code versus 11 MB of photo scans."
whatHappened: |
  Andreas Xirtus (`@andreasxirtus`) open-sourced **Matsynth** (MPL-2.0), a procedural PBR material engine in Rust that simulates how surfaces physically form—bark splitting as trunks widen, leaves falling and rotting, rock jointing and weathering—instead of shipping static photo scans that blur on close-up zoom. It is pure math and simulation, not a neural network.

  Four surfaces (forest floor, willow bark, rock face, mud and leaves) take **92 KB** of Rust and fitted curves versus **11.0 MB** of 1k JPEG photo scans. Matsynth generates tileable albedo, OpenGL normal, roughness, and height maps at any resolution (“512 to 4k and up”) with seed variations; all four bake at **1024²** in about **2.8 s** on **4** CPU cores with no GPU needed. The library includes presets fitted to CC0 Poly Haven scans (**22** barks, **35** rock faces/cliffs, **35** grounds—a few hundred KB total), **27** through-body solids, **6** layered soils, snow and ice, and an **events** module where a game reports tyre slides, boot steps, splashes, rain, or digging and re-bakes only the touched **32-texel** tiles.

  Related graphics and gamedev craft on this site includes [Neushade’s realtime neural path tracing](/stories/neushade-realtime-neural-path-tracing) and [conceptual-smooth-rigging](/stories/conceptual-smooth-rigging-blender-skill).
whyItMatters: |
  Game and film textures usually arrive as megabyte photo scans that fail when the camera gets close. Growing the same map set from a few dozen kilobytes of simulation gives infinite zoom, tiny storage, seed variations, and live interactive surface changes—an ultra-lightweight alternative to shipping scanned atlases.

  The README’s honest caveat: at forest viewing distance the grown materials hold up, while at arm’s length bark scales, grass blades, and rock joints still read as synthetic.
hero:
  image: /media/stories/matsynth-procedural-pbr-textures-rust.jpg
  alt: "Matsynth events demo sheet: tyre tracks pressed into procedural ground, with close-up insets of ruts, soil, and surface detail."
  credit: "Andreas Xirtus (@andreasxirtus) / Matsynth"
  creditUrl: "https://github.com/xirtus/Matsynth"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/andreasxirtus/status/2136524711190282720"
    name: "Andreas Xirtus"
    handle: andreasxirtus
    posted: "2026-12-25"
  - type: other
    title: "xirtus/Matsynth"
    url: "https://github.com/xirtus/Matsynth"
    author: "Andreas Xirtus"
    publication: "GitHub"
people:
  - name: Andreas Xirtus
    handle: andreasxirtus
    why: "Open-sourced Matsynth, a Rust procedural PBR engine that grows bark, rock, and ground maps from physical simulations instead of photo scans."
---

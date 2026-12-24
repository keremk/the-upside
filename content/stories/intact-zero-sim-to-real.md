---
title: "INTACT-Zero: an 18M robot policy trained only in simulation"
date: "2026-12-24"
originalDate: "2026-12-23"
status: published
category: computer-science
summary: "Zhejiang University’s RoboParty Lab posted INTACT-Zero: a ~18M-parameter policy trained only in simulation that runs contact-rich tasks on real dual-arm robots—with uncut ~20-minute demos, though weights and code are not out yet."
whatHappened: |
  On 23 December 2026, Junhan Sun (`@DavidSunok47`) of Zhejiang University’s RoboParty Lab posted **INTACT-Zero** (styled INTACT-zero on the project page): “18M 500~1000simdata sim2real results,” with a link to the demo site. The lab describes a compact **~18M-parameter** policy trained purely in simulation from scratch on **500–1,000** trajectories per task, then deployed **zero-shot** onto physical robots with no real-world fine-tuning. Inference is listed at about **5 ms** on a consumer RTX 5060.

  The demos target contact-rich work that usually breaks sim-to-real transfer: upright whiteboard marker insertion, fine-grained AirPods case insertion, bimanual Rubik’s cube face turns on a dual-arm AgileX Piper, and letter-block arrangement spelling “JEPA.” The unusual part of the release is the evidence format—full-length uncut real-robot recordings at 1× speed (about **19:37** for letter blocks, **20:11** for the cube, **11:50** for the marker, **3:37** for AirPods), plus a single continuous **6:42** take where one co-trained policy runs three tasks back to back.

  INTACT-Zero descends from the earlier **INTACT** paper (arXiv:2607.26056, July 2026) on isomorphic intent-to-action learning for search-free world models. As of this writing, the public GitHub repository hosts the demo website under Apache 2.0; the **INTACT-Zero training code, model weights, and a standalone technical paper are not released yet**. Uncut videos show capability on the recorded trials; they are not success-rate tables. Related compact-policy work on this site includes [Roll-JEPA](/stories/roll-jepa-compact-robot-policy).
whyItMatters: |
  Contact-rich robot skills—thin markers, hinged cases, two-handed cube turns—are where simulation-trained policies usually fail on real hardware. An 18-million-parameter model that crosses that gap with only simulated demos, if it holds up, would shrink how much expensive real teleoperation data a lab needs.

  The videos invite inspection; the missing weights and numbers leave the claim open for others to reproduce. Watch this space when the source and weights land.
hero:
  image: /media/stories/intact-zero-sim-to-real.jpg
  alt: "INTACT-Zero demo still: a dual-arm robot workspace with colorful JEPA letter blocks on a white table, grippers and a sensor aimed at the letters."
  credit: "Junhan Sun / RoboParty Lab"
  creditUrl: "https://roboparty.github.io/INTACT-Zero/"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/DavidSunok47/status/2135715950850867289"
    name: "Junhan Sun"
    handle: DavidSunok47
    text: "18M 500~1000simdata sim2real results.\nThe one-shot demonstration videos of multiple repeated operations can be accessed at https://roboparty.github.io/INTACT-Zero/"
    posted: "2026-12-23"
  - type: other
    title: "INTACT-zero project page"
    url: "https://roboparty.github.io/INTACT-Zero/"
    author: "RoboParty Lab"
    publication: "GitHub Pages"
  - type: other
    title: "Roboparty/INTACT-Zero"
    url: "https://github.com/Roboparty/INTACT-Zero"
    author: "RoboParty Lab"
    publication: "GitHub"
  - type: paper
    title: "INTACT: Isomorphic Intent-to-Action Learning for Search-Free World Models"
    url: "https://arxiv.org/abs/2607.26056"
    author: "Junhan Sun, Hao Zhao, Guofeng Zhang, et al."
    publication: "arXiv"
  - type: other
    title: "INTACT-Zero Trains in Simulation Only and Ships Uncut Videos"
    url: "https://0xzx.com/en/post/pst_9758ce06b4684b71"
    author: "0x Research"
    publication: "0x News"
people:
  - name: Junhan Sun
    handle: DavidSunok47
    why: "Zhejiang University PhD student who posted INTACT-Zero’s sim-to-real demos and leads the RoboParty Lab release."
---

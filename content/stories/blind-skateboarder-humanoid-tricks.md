---
title: "A humanoid robot lands skateboard tricks without seeing the board"
date: "2026-12-28"
originalDate: "2026-12-07"
status: published
category: software
summary: "Researchers at DFKI and TU Darmstadt taught a Unitree G1 humanoid eight skateboarding skills, from ollies to shove-its, using only its sense of its own joints and body motion. No cameras, no touch sensors."
whatHappened: |
  Aditya Bhatt (`@aditya_bhatt`) and colleagues at the German Research Center for Artificial Intelligence (DFKI) and TU Darmstadt, with Puze Liu of Tongji University and Jan Peters, posted **The Blind Skateboarder** on 7 December 2026. They describe it as, to their knowledge, the first humanoid system to perform skateboard tricks.

  A **Unitree G1** robot mounts the board, pushes off, dismounts, rides on the rear wheels, and attempts ollies, shove-its, kickflips and a walk-the-dog. It does all of this blind: no vision, no motion capture, no tactile or force sensors. The controllers see only joint angles and the robot's inertial sensor. When a foot presses on the deck, the leg moves slightly differently than expected, and that difference is how the robot finds the board.

  Each trick is its own policy, trained in simulation to imitate a hand-animated reference motion. The team varied the starting stance and hid the board's position from the policy, so each one learned to feel its way into the right foothold before starting the trick. That lets the skills be chained one after another. If the robot expects to fall, it bails and steps off, which let the team film outdoors without the lab tether.

  In simulation, mounting, the manual, the ollie and the pop shove-it succeeded **75%**, **89%**, **91%** and **73%** of the time. The real-robot runs are shown qualitatively, and the kickflip and walk-the-dog are only demonstrations: on the kickflip, both feet landed back on the deck before the G1 lost its balance.
whyItMatters: |
  Robots that can feel what they are standing on, through sensors they already carry, need less extra hardware and keep working when cameras are blocked. The authors' takeaway is that ordinary joint encoders can give a robot a usable sense of touch outside the lab.

  It joins other compact robot-learning work on this site, such as [INTACT-Zero](/stories/intact-zero-sim-to-real) and [Roll-JEPA](/stories/roll-jepa-compact-robot-policy). This is a preprint, and the success rates come from simulation. The project page includes a browser simulator where you can call the tricks yourself.
hero:
  image: /media/stories/blind-skateboarder-humanoid-tricks.jpg
  alt: "Editorial illustration of a Unitree G1 humanoid robot in a backward cap and cloth blindfold popping a mid-air ollie on a skateboard over sunlit asphalt, with subtle golden ripple rings beneath the wheels."
  credit: "Editorial illustration for The Upside"
  creditUrl: "https://readtheupside.com"
  kind: generated
  videoUrl: "https://www.youtube.com/watch?v=Tms2NENf1uY"
  videoTitle: "ONE MORE AI — The Blind Skateboarder (DFKI / TU Darmstadt)"
sources:
  - type: x
    url: "https://x.com/aditya_bhatt/status/2135065536379666842"
    name: "Aditya Bhatt 🤖🛹 ✈️ Humanoids 2026"
    handle: aditya_bhatt
    text: "🎉 Excited to finally share the preprint of the craziest project of my PhD, 🛹 The Blind Skateboarder 🛹\n\nWatch it pop Ollies on the street then do freestyle tricks. No vision, no motion capture, no force/torque, no current measurements, no touch sensors. Joint angles + IMU are all you need!\n\nIt doesn't need to be in a lab anymore.  We've done these demos morning to evening, in front of crowds of people.  🧵"
    posted: "2026-12-21"
  - type: x
    url: "https://x.com/aditya_bhatt/status/2135066689725440209"
    name: "Aditya Bhatt 🤖🛹 ✈️ Humanoids 2026"
    handle: aditya_bhatt
    text: "If it's blind, how does it know where to put its feet?\n\nWhen a foot presses on the deck, the leg moves a little differently than expected. The robot feels that difference through its joint encoders and we are able to estimate object poses from this proprioceptive feedback. The robot can even iteratively right upside-down boards and hop onto them! \n\nHere's one  mounting policy, four simulated starts. Watch the blue foot at bottom right. It kicks the board, catches it and kicks again."
    posted: "2026-12-21"
  - type: paper
    title: "The Blind Skateboarder: Unlocking Dexterous Robotic Skateboarding via Interactive Perception"
    url: "https://arxiv.org/abs/2612.11084"
    author: "Aditya Bhatt, Ansh Prakash, João Carvalho, Puze Liu and Jan Peters"
    publication: "arXiv"
  - type: blog
    title: "The Blind Skateboarder"
    url: "https://aditya.bhatts.org/TheBlindSkateboarder/"
    author: "Aditya Bhatt and colleagues"
    publication: "DFKI / TU Darmstadt"
people:
  - name: "Aditya Bhatt"
    handle: aditya_bhatt
    why: "Robotics PhD student at DFKI and TU Darmstadt who shares footage of humanoids manipulating objects by feel, including The Blind Skateboarder."
---

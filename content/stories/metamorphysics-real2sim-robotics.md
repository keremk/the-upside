---
title: "Metamorphysics speeds up robot training 10–20x on one GPU"
date: "2026-12-20"
originalDate: "2026-12-17"
status: published
category: software
hero:
  image: /media/stories/metamorphysics-real2sim-robotics.png
  fit: contain
  alt: "Four panels from the Metamorphysics paper: a Wuji Hand 2 reorienting a cube in parallel simulation, AgileX Piper robot arms on NIST Task Board 1, and a Unitree quadruped on the ViSiR-Parkour course."
  credit: "Erwin Coumans, Eric Heiden, and Stan Birchfield, NVIDIA (arXiv:2612.29337)"
  creditUrl: "https://arxiv.org/abs/2612.29337"
  kind: photo
  focus: center
summary: "Bullet Physics creator Erwin Coumans and NVIDIA colleagues unveiled Metamorphysics, a GPU robotics engine that pairs an online digital twin with single-CUDA-graph training for 10–20x faster learning."
whatHappened: |
  On 17 December 2026, NVIDIA researchers Erwin Coumans (creator of Bullet and PyBullet), Eric Heiden, and Stan Birchfield released *Metamorphysics* (MMP), a GPU physics engine designed for real-to-sim modeling, reinforcement learning, and sim-to-real transfer. It combines Bullet 4—the next generation of Bullet Physics—with articulated dynamics from the Tiny Differentiable Simulator, supporting both analytical and neural solvers.

  Rather than treating simulation as something a robot leaves behind after training, MMP runs a calibrated digital twin online beside a physical robot. As the arm moves, the twin compares observed and predicted motion to expose gaps between simulation and reality, previews thousands of policy rollouts from a single camera snapshot, and selects better camera viewpoints when parts are occluded—cutting median translation error from 21.9 mm to 1.08 mm under simulated occlusion.

  To remove training bottlenecks, the authors replaced PyTorch PPO with custom CUDA PPO so the physics engine, environment, and policy updates run inside a single CUDA graph. On one RTX 5090, training throughput jumped 15.0× over MuJoCo Warp + PyTorch PPO on Unitree Go2 locomotion, and 20.3× (NVIDIA Dex lifting) and 10.2× (Wuji Hand 2 cube reorientation) over Isaac Lab + PyTorch PPO. The paper is a preprint with several single-seed curriculum trials and a half-speed open-loop real-arm replay, and the public Bullet 4 release is still ahead.
whyItMatters: |
  Teaching physical robots in simulation has long hit two walls: simulators drift from real-world friction and contact physics, and training loops spend most of their time shuttling data between Python and the GPU. Metamorphysics attacks both at once, letting a single desktop GPU train 16,384 dexterous robot hands in parallel while keeping the simulator anchored to live sensor feedback.

  Coumans also noted on X that AI coding tools directly enabled the project—helping auto-translate hand-written C++/OpenCL into CUDA simulation and policy kernels. Alongside open physics tooling like [Physika](/stories/physika-open-source-physics-engine), faster real-to-sim engines lower the hardware barrier for robotics labs and startups building capable physical machines.
sources:
  - type: paper
    title: "Metamorphysics: A GPU Physics Engine for Real2Sim2Real Robotics"
    url: "https://arxiv.org/abs/2612.29337"
    author: "Erwin Coumans, Eric Heiden, and Stan Birchfield"
    publication: "arXiv"
  - type: x
    url: "https://x.com/Thom_Wolf/status/2134302679245504853"
    name: "Thomas Wolf"
    handle: Thom_Wolf
    text: "Many have missed it but this is some amazing progress in real-to-sim modeling (yes you read it well REAL-to-sim). Metamorphosis runs a digital twin alongside a real robot and compare observed and predicted motion to reveal gaps between simulation and reality."
    posted: "2026-12-19"
  - type: x
    url: "https://x.com/erwincoumans/status/2134337457596621167"
    name: "Erwin Coumans"
    handle: erwincoumans
    text: "Same here, there would be no (upcoming) Bullet 4 and Metamorphysics without AI."
    posted: "2026-12-19"
people:
  - name: Erwin Coumans
    handle: erwincoumans
    why: "Creator of Bullet Physics and lead author of Metamorphysics at NVIDIA."
  - name: Thomas Wolf
    handle: Thom_Wolf
    why: "Hugging Face co-founder who spotlighted Metamorphysics’s real-to-sim digital twin and single-CUDA-graph speedups."
---

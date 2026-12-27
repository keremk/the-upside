---
title: "PixRenderer turns rough game-engine graphics into finished video as it streams"
date: "2026-12-27"
originalDate: "2026-12-25"
status: published
category: filmmaking
summary: "Guian Fang and colleagues open-sourced PixRenderer, a 5B model that takes grey boxes, line drawings, depth, skeletons or meshes and streams back finished 720p video, with no VAE at inference—2.1× faster and 46% less peak memory than the same model with a 3D VAE."
whatHappened: |
  On 25 December 2026, Guian Fang (`@Enderfga`), a PhD student at the National University of Singapore's Show Lab, announced **PixRenderer** with "Paper, code, weights and data are open, with a live demo." The model turns "any structure video" into finished video while the structure is still arriving: a grey box, a semantic map, depth, a drawing, a point cloud, skeletons or a body mesh, from a game engine or an agent. A prompt and an optional image decide the look.

  PixRenderer is a **5B** model built on Wan2.2-TI2V-5B. Instead of a variational autoencoder (VAE), the usual component that compresses video into a latent space and decodes it back, it uses a 5.5M-parameter encoder to read the structure and a 26.7M-parameter readout that turns hidden states directly into pixels. It renders every 12 frames in four steps, at a fixed memory size however long the video runs. The authors report streaming **2.1×** faster with **46%** less memory than the same model with a 3D VAE, and Fang's post says the streaming model fits on a 24 GB GPU.

  Other features: give a character as the first frame, and a block, a ball or a stick figure can lend it motion without reshaping it; the head-to-body ratio error is 61% lower than streaming EdenLive, also 5B. A slider sets how closely fine edges are followed, and an optional second pass takes a clip to 4K. Code and weights are Apache 2.0, with a browser demo, ComfyUI nodes and a guide for training on your own footage.

  The limits: the 25.65 FPS figure in the announcement is "on two workstation GPUs (8-bit deployment)", and the README says the two-GPU engine behind that number "is not part of this release yet." The speed and quality comparisons are the authors' own.
whyItMatters: |
  Filmmakers and game makers can already block out a scene cheaply in 3D, but turning that rough version into a finished, photoreal or stylised shot usually means slow rendering or a video model that drifts from the layout. A model that follows the structure closely, streams as the scene plays, and runs on a single 24 GB card gives directors control over camera, staging and motion while AI supplies the look.

  It sits with other tools that pair 3D structure with AI on this site, such as [editable 3D animated films made with GPT-Ada](/stories/openai-animating-worlds-gpt-ada) and [Neushade's realtime neural path tracing](/stories/neushade-realtime-neural-path-tracing).
hero:
  image: /media/stories/pixrenderer-structure-to-video.jpg
  alt: "PixRenderer demo frame: a grey, untextured game-engine view of a camper van driving along a palm-lined coast road, the rough structure the model turns into finished video."
  credit: "Guian Fang (@Enderfga) / PixRenderer"
  creditUrl: "https://github.com/Enderfga/PixRenderer"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/Enderfga/status/2136321263681569196"
    name: "Guian Fang"
    handle: Enderfga
    text: "🎄 Merry Christmas! One last release for 2026: PixRenderer. Structure in. Pixels out. No VAE at inference. Feed it grey boxes, line drawings or skeletons from a game engine or an agent, and it streams back finished video while the structure is still arriving."
    posted: "2026-12-25"
  - type: paper
    title: "PixRenderer: VAE-Free Streaming Generative Reference Rendering"
    url: "https://arxiv.org/abs/2612.41443"
    author: "Guian Fang, Dongyue Lu, Shengju Qian, Hanlin Chen, Dixuan Lin, Junchao Huang, Lutao Jiang, Yuchao Gu, Xin Wang, Mike Zheng Shou"
    publication: "arXiv"
  - type: other
    title: "Enderfga/PixRenderer"
    url: "https://github.com/Enderfga/PixRenderer"
    author: "Guian Fang et al."
    publication: "GitHub"
people:
  - name: Guian Fang
    handle: Enderfga
    why: "NUS Show Lab PhD student who released PixRenderer, an open 5B model that turns rough 3D structure such as grey boxes and skeletons into streamed finished video without a VAE."
---

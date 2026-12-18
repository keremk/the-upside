---
title: "Apple's FLiTo turns one photo into a 3D model in a single step, in seconds on a laptop"
date: "2026-12-18"
originalDate: "2026-12-14"
status: published
category: creative
summary: "Apple released FLiTo, a research model that builds a 3D object from a single image in one step: about 0.2 seconds on a data-center GPU and a few seconds on a MacBook. It cuts the usual trade-off between speed and quality for image-to-3D."
whatHappened: |
  On 14 December 2026, Apple released the weights of FLiTo on Hugging Face, with code on GitHub, for research use. FLiTo takes a single image and produces a 3D object as Gaussian splats, a way of representing 3D scenes as many small colored blobs, or as a mesh.

  Most image-to-3D models improve their output over many steps, and Apple's researchers found that quality "degrade[s] rapidly" when the number of steps is cut, even with distillation, the usual trick for speeding models up. FLiTo instead trains a single-step generator with extra supervision from 2D images, including matching image features, keeping the meaning of the input image, and human preference. Apple reports that its single-step generator reduces FID, a standard measure of how realistic generated images look, by 47% over the strongest single-step baseline, and runs in 67.5 milliseconds on an NVIDIA B200 GPU and 2.5 seconds on a MacBook Pro with an M5 Max. The model card lists 0.2 seconds on a B200.

  People tried it quickly. Caleb Fahlgren (@calebfahlgren) posted that his M3 Max "generated and saved this duck's 882,112 splats in 10.17s". Apple's project page also shows FLiTo as a tool for language models: Claude wrote Three.js code for a rough version of a break room from seven photos, then called FLiTo to generate each object separately, all on a Mac.
whyItMatters: |
  Fast, good 3D from one picture matters for games, film sets, online shops and for AI agents that build 3D worlds, because they may need to generate dozens of objects per scene. Running it on a laptop puts that within reach of individual creators. It follows the 3D work on this site, such as [Walk through an abandoned pool an AI model built and lit](/stories/afterlight-pool-you-can-walk) and [Filmmakers rebuild lost buildings and whole sets in 3D](/stories/film-sets-rebuilt-in-3d).

  The weights are licensed for research use only, and the speed and quality figures are Apple's own. Timings vary by machine, as the M3 Max test shows.
hero:
  image: /media/stories/flito-image-to-3d.jpg
  alt: "FLiTo project page figure: input photos of food on the top row, the 3D objects FLiTo generated from them in one step in the middle, and the slower multi-step LiTo results below, next to a chart of image quality against runtime where FLiTo sits at the fast, high-quality corner."
  credit: "Apple, FLiTo project page"
  creditUrl: "https://apple-aiml-research.github.io/ml-flito/"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "FLiTo: Fast High-Fidelity 3D Generation via Image Supervision"
    url: "https://apple-aiml-research.github.io/ml-flito/"
    author: "Dorian Chan, Niki Nezakati, Muhammed Kocabas, Vishwanath Saragadam, Oncel Tuzel and Jen-Hao Rick Chang"
    publication: "Apple Machine Learning Research"
  - type: other
    title: "apple/FLiTo model card"
    url: "https://huggingface.co/apple/FLiTo"
    author: "Apple"
    publication: "Hugging Face"
  - type: other
    title: "apple-aiml-research/ml-flito"
    url: "https://github.com/apple-aiml-research/ml-flito"
    author: "Apple"
    publication: "GitHub"
  - type: x
    url: "https://x.com/calebfahlgren/status/2133614002139988278"
    name: "Caleb"
    handle: calebfahlgren
    posted: "2026-12-17"
people:
  - name: Caleb Fahlgren
    handle: calebfahlgren
    why: "Posts hands-on tests of new 3D generation models; his run of Apple's FLiTo on an M3 Max turned a duck image into 882,112 splats in about 10 seconds."
---

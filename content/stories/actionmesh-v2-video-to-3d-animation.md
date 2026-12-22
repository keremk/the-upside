---
title: "Meta’s ActionMeshV2 turns video into animated 3D you can open in Blender"
date: "2026-12-22"
originalDate: "2026-12-21"
status: published
category: creative
summary: "Meta released ActionMeshV2: turn a video into an animated mesh or 3D Gaussians, or animate your own model from a reference clip while keeping topology, UVs, and textures."
whatHappened: |
  Meta released **ActionMeshV2** on Hugging Face, with code on GitHub and a public demo space. The model animates a 3D asset—a mesh or 3D Gaussians—so it follows the motion in a video. From a video alone, it can generate the asset (via TripoSG for meshes or TripoSplat for Gaussians) and animate it. Or you bring your own mesh or Gaussians and a reference video: a mesh keeps its topology, UVs, and textures while it moves.

  The method factorizes the asset into a fixed identity plus **128** deformation nodes and generates only the motion of those nodes, which is how it scales to long videos. Outputs include an animated glTF you can open in Blender. Authors are Remy Sabathier, David Novotny, Niloy J. Mitra, and Tom Monnier. Victor Mustar (@victormustar) spotted the Hugging Face release.
whyItMatters: |
  Turning a clip into an editable, textured 3D character—or driving an existing asset from video without rebuilding it—is the kind of bridge creators need between footage and tools like Blender. Keeping topology and UVs means the result is not just a pretty preview; it can sit in a real pipeline.

  Weights and code are research releases. The authors’ paper and project page document the method; real-world quality will vary with subject, mask, and length of the input video.
hero:
  image: /media/stories/actionmesh-v2-video-to-3d-animation.jpg
  alt: "ActionMeshV2 project still: a running puppy split between the source video and a blue 3D mesh covered in colored deformation nodes over a Gaussian background."
  credit: "ActionMeshV2 project page"
  creditUrl: "https://actionmeshv2.rsabathier.com/"
  kind: photo
  focus: center
sources:
  - type: other
    title: "facebook/ActionMeshV2"
    url: "https://huggingface.co/facebook/ActionMeshV2"
    author: "Meta"
    publication: "Hugging Face"
  - type: other
    title: "facebookresearch/ActionMeshV2"
    url: "https://github.com/facebookresearch/ActionMeshV2"
    author: "Meta"
    publication: "GitHub"
  - type: other
    title: "ActionMeshV2 demo"
    url: "https://huggingface.co/spaces/facebook/ActionMeshV2"
    author: "Meta"
    publication: "Hugging Face Spaces"
  - type: paper
    title: "ActionMeshV2: Self-Supervised 3D Shape Factorization for Long 4D Generation"
    url: "https://arxiv.org/abs/2612.29558"
    author: "Remy Sabathier, David Novotny, Niloy J. Mitra, and Tom Monnier"
    publication: "arXiv"
  - type: other
    title: "ActionMeshV2 project page"
    url: "https://actionmeshv2.rsabathier.com/"
    author: "Remy Sabathier and colleagues"
    publication: "Project page"
  - type: x
    url: "https://x.com/victormustar/status/2134961438733005021"
    name: "Victor Mustar"
    handle: victormustar
    text: "Meta just released ActionMeshV2 on Hugging Face 🔥\n\nIt turns videos into animated 3D meshes you can open directly in Blender.\n\n(You can also bring your own 3D model and animate it using a reference video, keeping its original topology, UVs and textures 🔥)"
    posted: "2026-12-21"
people:
  - name: Victor Mustar
    handle: victormustar
    why: "Spotted Meta’s ActionMeshV2 Hugging Face release and the video-to-mesh and own-asset animation modes."
---

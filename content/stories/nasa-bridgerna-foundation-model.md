---
title: "NASA open-sources BridgeRNA for cancer and space biology"
date: "2026-12-20"
originalDate: "2026-12-01"
status: published
category: biology
hero:
  image: /media/stories/nasa-bridgerna-foundation-model.jpg
  fit: cover
  alt: "Multi-dimensional visualization of gene expression profiles across nearly one million human and mouse samples mapped by NASA’s BridgeRNA foundation model, with colors indicating tissue type."
  credit: "Walter Alvarado / NASA"
  creditUrl: "https://science.nasa.gov/science-research/biological-foundation-model-open-source/"
  kind: photo
  focus: center
summary: "NASA Ames released BridgeRNA, a 45.6M-parameter open-source Transformer trained on nearly one million human and mouse RNA-seq samples to study spaceflight health, cancer survival, and drug sensitivity."
whatHappened: |
  On 1 December 2026, NASA released **BridgeRNA**, an open-source foundation model for bulk RNA-seq gene expression built by scientist Walter Alvarado and colleagues at NASA Ames Research Center with funding from NASA’s Biological and Physical Sciences Division. The 45.6-million-parameter PyTorch Transformer (12 layers, 15,165 canonical genes) is available on Hugging Face with its full codebase on GitHub under the Apache-2.0 license.

  Trained on the NASA Advanced Supercomputing facility using nearly one million human and mouse samples from NASA’s Open Science Data Repository (including International Space Station spaceflight experiments) and NIH’s Gene Expression Omnibus via ARCHS4, BridgeRNA learns shared biological representations without requiring a species tag.

  In NASA’s benchmarks, BridgeRNA reconstructed masked tumor gene expression with a correlation of **nearly 0.90** even when **70% of the data** was removed—outperforming comparison models more than three times its size. On cancer patient survival risk across 32 cancer types, it beat at least one baseline method on **21 of 32 types** and beat both baselines on eight. NASA notes the model is intended for biological research rather than clinical diagnostics.
whyItMatters: |
  Biological experiments in space are rare and expensive, and medical datasets on Earth are often incomplete or split between mouse models and human patients. A compact, open-source model trained across both species—and across spaceflight and terrestrial cohorts—lets researchers translate findings from mice to humans and extract new signal from decades of archived RNA data.

  Joining recent open biological AI releases like [AlphaFold Kinome](/stories/alphafold-kinome) and [Nucleo for RNA structures](/stories/nucleo-rna-structures), BridgeRNA shows public science agencies turning federal research archives into free, reusable models for labs worldwide.
sources:
  - type: other
    title: "NASA Launches Foundation Model to Support Medical Research"
    url: "https://science.nasa.gov/science-research/biological-foundation-model-open-source/"
    author: "Lauren Leese"
    publication: "NASA Science"
  - type: other
    title: "nasa-compbio/NASA-BridgeRNA-Foundation-Model"
    url: "https://huggingface.co/nasa-compbio/NASA-BridgeRNA-Foundation-Model"
    author: "NASA Ames Research Center"
    publication: "Hugging Face"
  - type: other
    title: "nasa/BridgeRNA"
    url: "https://github.com/nasa/BridgeRNA"
    author: "NASA"
    publication: "GitHub"
---

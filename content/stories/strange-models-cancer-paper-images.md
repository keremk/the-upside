---
title: "A home-PC AI scan flags reused images across 866 cancer papers"
date: "2026-12-13"
status: published
category: medicine
summary: "Independent researcher Strange Models scanned 99,013 open-access oncology papers with a home-computer vision pipeline and flagged 866 with concerning image reuse—including microscopy claimed as different cancers in different journals."
whatHappened: |
  On 13 December 2026, independent researcher Strange Models (`@strangemodels`) published a write-up of an AI computer-vision pipeline that looks for microscopy images reused across oncology papers with conflicting biological labels—including rotated, cropped, stretched, or recolored matches. The post spread widely on X from 19 December 2026. The work was inspired by Casey Handmer’s Alzheimer’s image analysis, and ran on a modest home PC, with GPT-6.3 Astra coordinating Fable 5.2 and Neon for adversarial review via Codex.

  The scan covered **99,013** open-access oncology papers (about **218,000** figures) and flagged **866** papers with concerning image reuse. Striking examples include mouse prostate cancer cells from a 2018 Columbia University *Nature Communications* paper (Aytes et al., **112** citations) reappearing in a 2021 *Bioengineered* paper (Yuan et al., **66** citations) labeled as two human stomach cancer cell lines; lung cancer cells (Ren et al. 2019, **354** citations) relabeled as ovarian cancer cells (Feng et al. 2022); and one microscopy image claimed as five different types of cancer across five separate papers.

  Many flagged papers appeared in legitimate, high-impact journals such as *Molecular Cancer*, *Cell Death & Disease*, and the *Journal of Translational Medicine*, and some were linked to clinical trials. Strange Models notes that automated matches still need editorial and human investigation before any retraction, and that some overlaps can have innocent explanations.
whyItMatters: |
  Cleaning up the medical literature used to mean slow, manual image hunting. A computer-vision pipeline that runs on a home machine gives independent sleuths—and journals—a scalable way to spot data errors that citations alone will not catch.

  A flagged match is not a verdict. It is a lead for editors, authors, and platforms such as PubPeer to investigate. The optimistic part is the cost: serious image-reuse detection no longer requires a lab-scale budget.
hero:
  image: /media/stories/strange-models-cancer-paper-images.jpg
  alt: "Strange Models card titled “One photo, five papers”: a black-and-white microscopy image labeled as liver cancer treated with a miR-148a mimic in a 2014 Zhang & Liu figure."
  credit: "Strange Models"
  creditUrl: "https://strangemodels.com/cancer/"
  kind: photo
  focus: center
  fit: contain
sources:
  - type: blog
    title: "I found re-used images in cancer papers"
    url: "https://strangemodels.com/cancer/"
    author: "Strange Models"
    publication: "Strange Models"
  - type: x
    url: "https://x.com/strangemodels/status/2134150099408224705"
    name: "Strange Models"
    handle: strangemodels
    posted: "2026-12-19"
  - type: other
    title: "Duped cancer image explorer"
    url: "https://rtrd.dev/duped/cancer/"
    author: "rtrd.dev"
    publication: "rtrd.dev"
  - type: blog
    title: "Alzheimer’s research image analysis"
    url: "https://science.caseyhandmer.com/alzheimers/"
    author: "Casey Handmer"
    publication: "Casey Handmer"
people:
  - name: Strange Models
    handle: strangemodels
    why: "Built the home-PC oncology image-reuse pipeline and published the flagged matches across 99,013 open-access cancer papers."
---

---
title: "Google Research agents nail 19 of 20 unknown molecules from raw NMR"
date: "2026-12-25"
originalDate: "2026-12-17"
status: published
category: physics
summary: "A scientist-guided multi-agent system turns raw Nuclear Magnetic Resonance spectra into exact 2D and 3D molecular structures—getting the right molecule as its top pick on 19 of 20 tough test problems."
whatHappened: |
  On 17 December 2026, Google Research posted the arXiv paper *Chemically Grounded Agentic Molecular Structure Elucidation from Experimental NMR Data* (Hadi Tavassol, Wujing Xian, Eric First, Shashir Reddy, Vahab Mirrokni, MohammadHossein Bateni). A 23 December 2026 Google Research blog by Tavassol and First describes the same system in plain terms.

  The inverse NMR problem asks: given a formula and experimental 1D ¹H and ¹³C spectra, what is the exact molecule—including 2D connectivity and 3D stereochemistry? Close isomers can share nearly the same spectrum, so a single wrong bond or flipped chiral center can hide an active drug. The team built a scientist-guided multi-agent pipeline that never looks up spectral databases. It combines rule-based chemistry checks, 3D machine-learning NMR simulators (including NMRNet on Uni-Mol), and Gemini 4 Argon agents running inside Antigravity’s `/teamwork` multi-agent harness. Agents propose candidates, simulate spectra, critique mismatches, and rank structures with an auditable evidence trail.

  On a 20-compound experimental benchmark drawn from NMRBank (18 from NMRGym’s held-out set), the agents team put the exact structure in Rank 1 for **19 of 20** problems (95%) and inside the top three for **20 of 20**, nearly doubling a single-agent Gemini 4 Argon baseline and beating other frontier models on the same set. Mean top-1 Morgan Tanimoto similarity was **0.98**.
whyItMatters: |
  Drug discovery, chemical synthesis, and automated labs all need to know what they just made. Mass spectrometry gives a formula; NMR reveals the shape. Speeding that step—especially from routine 1D spectra—shortens design–make–test loops and catches misassigned natural products before years of synthesis go the wrong way.

  The benchmark is still 20 curated hard problems, not a hospital or plant floor. The authors are clear that some cases still need focused 2D NMR follow-ups when 1D data leave isomers tied.
hero:
  image: /media/stories/google-research-nmr-molecule-agents.jpg
  fit: contain
  alt: "Google Research figure of the inverse NMR problem: experimental 1D ¹H and ¹³C spectra on the left, candidate pruning of look-alike isomers in the middle, and the agentic pipeline recovering the exact structure against a weaker standalone baseline on the right."
  credit: "Google Research / Tavassol et al."
  creditUrl: "https://arxiv.org/abs/2612.28288"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "Chemically Grounded Agentic Molecular Structure Elucidation from Experimental NMR Data"
    url: "https://arxiv.org/abs/2612.28288"
    author: "Hadi Tavassol, Wujing Xian, Eric First, Shashir Reddy, Vahab Mirrokni, MohammadHossein Bateni"
    publication: "arXiv"
  - type: blog
    title: "Transforming raw NMR spectra into precise molecular structures"
    url: "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/"
    author: "Hadi Tavassol and Eric First"
    publication: "Google Research"
---

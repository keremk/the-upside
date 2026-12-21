---
title: "Cornell’s AI predicted a new superconductor—and the lab confirmed it"
date: "2026-12-21"
originalDate: "2026-12-16"
status: published
category: physics
hero:
  image: /media/stories/superconductor-predicted-confirmed.jpg
  alt: "Pixel-art illustration of three magnifying glasses inspecting a network of chemical bonds, made for Cornell’s GP-Tc superconductivity story."
  credit: "Laila Milevski / Cornell University"
  creditUrl: "https://news.cornell.edu/stories/2026/12/chemical-clue-leads-custom-ai-model-new-family-superconductors"
  kind: photo
  focus: center
summary: "A Cornell Gaussian-process model predicted PtPb₃Bi would superconduct at 2.93 K; Princeton chemists measured 2.98 K—the first quantitative match of predicted and measured Tc that Cornell reports."
whatHappened: |
  Researchers at Cornell’s NSF AI Materials Institute—led by Omri Lesser and Aaditya Panigrahi, with corresponding author Eun-Ah Kim—built GP-Tc, an interpretable Gaussian-process model trained on a century of experimental superconductivity data. Instead of reading only chemical formulas, it encoded atomic neighborhoods as graphlet histograms. Differences in electron affinity between neighboring atoms, together with interatomic distances, emerged as a key clue.

  The model screened about 185,000 inorganic crystal structures and predicted that PtPb₃Bi would become superconducting at about 2.93 K. Princeton University chemist Leslie Schoop and colleagues synthesized the crystal; magnetic and electrical measurements showed a transition at 2.98 K. Cornell’s write-up calls this the first quantitative agreement between a predicted and a measured superconducting temperature in a material. The work appeared in *Nature Materials* on 16 December 2026.

  The transition temperature is very low—about −270 °C. The news is the accurate prediction, not a room-temperature superconductor.
whyItMatters: |
  Superconductor discovery has long leaned on accident and chemical intuition. A model that can name a temperature and have the lab hit it within 0.05 K turns that search into something chemists can prioritize. The same screening flagged more than a thousand other candidates with predicted transitions above 10 K and no prior superconductivity reports in the literature search.

  GP-Tc is available through a public web interface. It does not invent a universal theory of superconductivity; it offers uncertainty-aware targets for synthesis.
sources:
  - type: paper
    title: "Electron-affinity difference distributions as an organizing principle for superconductivity and the discovery of PtPb₃Bi"
    url: "https://www.nature.com/articles/s41563-026-02819-9"
    author: "Omri Lesser, Aaditya Panigrahi, Leslie M. Schoop, Eun-Ah Kim, and colleagues"
    publication: "Nature Materials"
  - type: blog
    title: "Chemical clue leads custom AI model to new family of superconductors"
    url: "https://news.cornell.edu/stories/2026/12/chemical-clue-leads-custom-ai-model-new-family-superconductors"
    author: "Kate Blackwood"
    publication: "Cornell Chronicle"
  - type: paper
    title: "Electron-affinity difference distributions as an organizing principle for superconductivity, enabling the discovery of PtPb₃Bi"
    url: "https://arxiv.org/abs/2510.07373"
    author: "Omri Lesser, Aaditya Panigrahi, Leslie M. Schoop, Eun-Ah Kim, and colleagues"
    publication: "arXiv"
  - type: other
    title: "Machine-learning model finds new superconductor among 185,000 crystal structures"
    url: "https://interestingengineering.com/science/new-superconductor-family-predicted-transition-temperature"
    author: "Neetika Walter"
    publication: "Interesting Engineering"
---

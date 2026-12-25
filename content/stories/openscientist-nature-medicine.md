---
title: "OpenScientist: an open, air-gappable biomedical AI co-scientist"
date: "2026-12-25"
originalDate: "2026-11-16"
status: published
category: medicine
summary: "Nature Medicine published OpenScientist—an open-source agentic co-scientist that searches literature, runs code, and can work fully air-gapped—tested across five expert-reviewed biomedical case studies."
whatHappened: |
  On 16 November 2026, *Nature Medicine* published *An open agentic AI co-scientist for clinical and biomedical discovery* (doi: [10.1038/s41591-026-04808-6](https://doi.org/10.1038/s41591-026-04808-6)). Lead authors include Kaleigh F. Roberts and Zachary B. Abrams, with corresponding authors Randall J. Bateman and Justin T. Reese, across Washington University in St. Louis, Lawrence Berkeley National Laboratory, and collaborators.

  OpenScientist takes a scientist-defined query—optionally with data files—and iteratively searches PubMed, reads papers, writes and runs sandboxed Python, and stores findings in a knowledge state before compiling a report. Unlike most proprietary “AI scientist” stacks, the code is open under **Apache 2.0** at [openscientist-io/openscientist](https://github.com/openscientist-io/openscientist), with a free public interface at [openscientist.io](https://openscientist.io). For sensitive clinical data it can run **fully air-gapped**, using local PubMed and open-weight models so nothing leaves the machine.

  Domain experts evaluated five featured case studies: Alzheimer blood-biomarker analysis in the SEABIRD cohort (**325** participants), a plasma-proteomic survival model (c-index **0.796** vs **0.615** for age/sex on an internal split; **0.826** on a hidden evaluation subset), a tau–lysosome mechanism proposal, multiple-myeloma hypotheses checked in an external cohort with randomized controls, and a blinded human-versus-AI proteomic comparison. The authors describe analyses finishing in **minutes** that would otherwise take **months** of human effort. Related Upside coverage of agentic biomedical reading includes [brain-atlas agents](/stories/brain-cell-agents) and [private biomedical embeddings](/stories/embeddinggemma-biomedicine-offline-search).
whyItMatters: |
  Hospitals and labs that cannot ship charts to a cloud “AI scientist” still need literature search, coding, and hypothesis loops. An auditable, self-hostable co-scientist—especially one that works air-gapped—is the difference between a demo and something a clinical research group can actually install.

  The authors are clear that outputs need human verification: early SEABIRD runs mishandled missing values and cohort definitions until prompts and data curation were tightened. Case studies were selected from many development runs; treat results as expert-reviewed assistance, not unsupervised discovery.
hero:
  image: /media/stories/openscientist-nature-medicine.png
  fit: contain
  alt: "OpenScientist workflow schematic: a scientist specifies a task, an agent iterates through PubMed search, code execution, and knowledge-state updates with optional user feedback, then compiles a final report."
  credit: "OpenScientist / Roberts et al."
  creditUrl: "https://github.com/openscientist-io/openscientist"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "An open agentic AI co-scientist for clinical and biomedical discovery"
    url: "https://www.nature.com/articles/s41591-026-04808-6"
    author: "Kaleigh F. Roberts, Zachary B. Abrams, Luca Cappelletti, and colleagues"
    publication: "Nature Medicine"
  - type: other
    title: "openscientist-io/openscientist"
    url: "https://github.com/openscientist-io/openscientist"
    author: "OpenScientist"
    publication: "GitHub"
  - type: other
    title: "OpenScientist web interface"
    url: "https://openscientist.io"
    author: "OpenScientist"
    publication: "openscientist.io"
  - type: other
    title: "OpenScientist: Supplementary Case Study Data"
    url: "https://doi.org/10.5281/zenodo.18852838"
    author: "Roberts et al."
    publication: "Zenodo"
---

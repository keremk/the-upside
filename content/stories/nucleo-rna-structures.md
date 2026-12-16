---
title: "Nucleo, an open model that predicts RNA shapes, tops a blind contest"
date: "2026-12-16"
originalDate: "2026-12-14"
status: published
category: biology
summary: "RNA does much of the work inside cells, but its 3D shapes are hard to predict. Nucleo, an open model from Stanford, HHMI Janelia, NVIDIA and UC San Diego, ranked first in the blind CASP17 assessment for RNA."
whatHappened: |
  Researchers from Rhiju Das's lab at Stanford, HHMI's Janelia Research Campus, NVIDIA and UC San Diego released Nucleo, a model that predicts the 3D structure of RNA and of RNA bound to proteins and other molecules. It builds on AlphaFold 3 and its open reproduction Protenix, with changes made for RNA. Because real RNA structures are scarce, the team trained it on more than 815,000 predicted RNA structures, expanding the usable training data nearly 150-fold.

  On a benchmark of 60 difficult RNA structures, Nucleo reached a mean accuracy score (TM-score) of 0.59, against 0.49 for Protenix, and did better on 42 of the 60. The paper says this substantially improves on AlphaFold 3 and Protenix on that benchmark. The 0.59 versus 0.49 figure is the comparison with Protenix. In the blind CASP17 assessment for RNA, where groups predict structures before they are published, Nucleo ranked first among 103 groups. An "Agentic Folding" mode adds an AI agent that reads the research literature on a target and prepares Nucleo's inputs. The code and weights are public on GitHub and Hugging Face.
whyItMatters: |
  RNA runs the cell's protein factory, switches genes on and off, and is the basis of mRNA vaccines and many viruses. Yet experimental RNA structures are rare. The Protein Data Bank holds nearly 70 times more protein chains than RNA chains, and only 143 of more than 4,000 known RNA families have a solved 3D structure. Better predictions help scientists design RNA medicines and understand how RNA works.

  This is not an AlphaFold moment yet. One of the authors, Rishabh Anand, called it "a step in that direction". It is the first time this site has covered RNA structure prediction, and the blind-contest result is a real jump. The paper says the accuracy may now be high enough to be useful to biologists who are not specialists. The preprint has not been peer reviewed.
hero:
  image: /media/stories/nucleo-rna-structures.png
  alt: "Figure from the Nucleo preprint: two RNA molecules drawn as ribbons, Nucleo's predictions in green closely tracing the experimental structures in pink."
  credit: "Joshi et al., Nucleo preprint (Das Lab, Stanford)"
  creditUrl: "https://daslab.stanford.edu/assets/pdfs/Nucleo.pdf"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "Improved global accuracy in RNA structure prediction with Nucleo"
    url: "https://daslab.stanford.edu/assets/pdfs/Nucleo.pdf"
    author: "Chaitanya K. Joshi, Przemyslaw J. Porebski, Youhan Lee, Rhiju Das and colleagues"
    publication: "Das Lab, Stanford"
  - type: x
    url: "https://x.com/chaitjo/status/2132550696247705749"
    name: Chaitanya K. Joshi
    handle: chaitjo
    text: "In a new preprint, we introduce Nucleo, an AlphaFold style co-folding model and agentic workflow built for RNA."
    posted: "2026-12-14"
  - type: x
    url: "https://x.com/rishabh16_/status/2132568833726525609"
    name: Rishabh
    handle: rishabh16_
    text: "The community has long wondered what an \"AlphaFold moment\" for RNA 3D structure prediction would look like, and we believe Nucleo is a step in that direction"
    posted: "2026-12-14"
  - type: x
    url: "https://x.com/NVIDIAHealth/status/2132894708527739380"
    name: NVIDIA Healthcare
    handle: NVIDIAHealth
    text: "An open-source model that predicts RNA structures and RNA complexes."
    posted: "2026-12-15"
  - type: other
    title: "Nucleo"
    url: "https://github.com/RNA-Structure-AI-HHMI/nucleo"
    author: "RNA Structure AI, HHMI"
    publication: "GitHub"
  - type: other
    title: "Nucleo model weights"
    url: "https://huggingface.co/RNA-Structure-AI-HHMI/nucleo"
    author: "RNA Structure AI, HHMI"
    publication: "Hugging Face"
people:
  - name: Chaitanya K. Joshi
    handle: chaitjo
    why: "A Stanford postdoc in the Das Lab and first author of Nucleo, who explains AI models for biomolecular structure and RNA design."
  - name: Rishabh Anand
    handle: rishabh16_
    why: "An MIT PhD student visiting the Das Lab and a core contributor to Nucleo, who posts plain summaries of what the model gets right."
  - name: Das Lab
    handle: RDasLab
    why: "The Das Lab at Stanford, which studies how RNA folds and released Nucleo, an open model that ranked first in the blind CASP17 assessment for RNA."
---

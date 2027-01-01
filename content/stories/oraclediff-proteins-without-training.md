---
title: OracleDiff designs new proteins without training a neural net
date: 2027-01-01
originalDate: 2026-12-22
status: published
category: biology
summary: Generate Biomedicines researchers assemble new protein shapes from
  fragments of known ones. Their method produces a protein structure in seconds
  on an ordinary CPU.
whatHappened: >
  Most AI systems that design proteins learn from large databases over long
  training runs. On 22 December 2026, Wujie Wang, Junhao Xiong, Liam Bai and
  colleagues at Generate Biomedicines posted OracleDiff, which skips that
  training.


  OracleDiff starts with a rough structure and gradually refines it. At each
  step it retrieves fragments from unrelated known proteins and combines them,
  producing a new shape rather than a copy. The authors report that the
  resulting protein backbones are novel, diverse and suitable for further
  design, and competitive with trained models. Sampling one chain takes seconds
  on a CPU.


  The same approach can build a structure around a chosen functional fragment,
  turn a sketch into a previously unseen shape, and design a full protein with
  its sequence and side chains. Because each piece comes from identifiable
  fragments, researchers can see which existing proteins contributed.


  This is a preprint, and the reported results are computational evaluations.
  Designed proteins still need laboratory experiments to show that they fold and
  work as intended.
whyItMatters: >
  Protein design usually requires specialized hardware and large models. A
  transparent method that runs quickly on a CPU gives smaller labs a way to
  explore new proteins, and lets every researcher trace where a design came
  from.


  It complements trained systems such as the one behind [AI-designed Rubisco
  enzymes](/stories/ai-designed-rubisco-beyond-nature): different routes to the
  same goal of making useful molecules.
hero:
  image: /media/stories/oraclediff-proteins-without-training.jpg
  alt: A multicolored protein ribbon assembled from fragments linked by dotted
    lines to smaller known proteins
  credit: Wang et al., Generate Biomedicines
  creditUrl: https://arxiv.org/abs/2612.37480
  kind: photo
  focus: center
  fit: contain
sources:
  - type: paper
    title: Non-parametric diffusion models for proteins
    url: https://arxiv.org/abs/2612.37480
    author: Wujie Wang, Junhao Xiong, Liam Bai and colleagues
    publication: arXiv
  - type: x
    url: https://x.com/SuryaGanguli/status/2138874063510540731
    name: Surya Ganguli
    handle: SuryaGanguli
    posted: 2027-01-01
people:
  - name: Surya Ganguli
    handle: SuryaGanguli
    why: Stanford professor who highlighted OracleDiff and the earlier research on
      diffusion models that inspired it.
---

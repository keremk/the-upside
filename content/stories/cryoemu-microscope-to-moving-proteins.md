---
title: "CryoEmu builds moving proteins straight from microscope images"
date: "2026-12-30"
originalDate: "2026-12-28"
status: published
category: biology
summary: "The Francis Crick Institute and Microsoft Research made CryoEmu, which turns raw electron microscope images into detailed models of a protein in its different shapes, skipping a time-consuming reconstruction step."
whatHappened: |
  Proteins are machines that change shape as they work. **Cryo-electron microscopy** freezes millions of copies of a molecule and photographs them, but experts usually have time to build detailed atomic models for only a few of its most common shapes.

  On **28 December 2026**, James M. Krieger, Adam Foster, Frank Noé, Radoslav I. Enchev and colleagues at the **Francis Crick Institute** and **Microsoft Research** posted **CryoEmu**, described by Noé the following day. The model goes directly from the microscope images to a collection of all-atom structures, building on existing protein models Boltz2 or BioEmu2.

  - For **UvrA**, a bacterial protein that senses DNA damage, it recovered both activated shapes, including one that neither underlying model had produced on its own.
  - For **MsbA**, a transporter in cell membranes, it recovered shapes opening in both directions.
  - Given an unsorted set of MsbA images, it found the known shapes and showed hints of an intermediate shape that had not been characterised.

  CryoEmu is a preprint, and that possible intermediate shape remains unconfirmed.
whyItMatters: |
  Knowing every shape a protein takes helps researchers understand how it works and where a drug might attach. Reducing the expert effort between taking microscope images and having those structures could let labs study many more molecules in motion.

  The published results focus on two well-studied proteins, so further tests will show how widely the method works. It adds to other efforts on this site to make structural biology faster, such as [building protein maps in hours](/stories/protein-maps-in-hours).
hero:
  image: "/media/stories/cryoemu-microscope-to-moving-proteins.jpg"
  alt: "CryoEmu diagram showing microscope images passing through an AI model to produce a mixture of protein structures."
  credit: "Krieger et al., arXiv:2612.44996"
  creditUrl: "https://arxiv.org/abs/2612.44996"
  kind: "photo"
  fit: "contain"
sources:
  - type: "x"
    url: "https://x.com/FrankNoeBerlin/status/2138003464122736692"
    name: "Frank Noé"
    handle: "FrankNoeBerlin"
    posted: "2026-12-29"
  - type: "paper"
    title: "CryoEmu: From Raw Cryo-EM Particles to All-Atom Biomolecular Ensembles via Pair-Representation Mixtures"
    url: "https://arxiv.org/abs/2612.44996"
    author: "James M. Krieger, Adam Foster, Sarah Lewis, et al."
    publication: "arXiv"
people:
  - name: "Frank Noé"
    handle: "FrankNoeBerlin"
    why: "Microsoft Research scientist and co-corresponding author who announced the CryoEmu collaboration."
  - name: "Adam Foster"
    handle: "AdamEFoster"
    why: "Microsoft Research scientist and one of the researchers Frank Noé named as leading CryoEmu."
---

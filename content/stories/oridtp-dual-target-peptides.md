---
title: "AI designs peptides that hit two drug targets at once and beat nature's own"
date: "2026-12-17"
originalDate: "2026-11-25"
status: published
category: biology
summary: "Tencent researchers built ORIDTP, an AI platform that designs short protein chains acting on two targets. Six of its GLP-1 and glucagon co-agonists beat the strongest natural binders of each receptor, and the lead peptide drove weight loss in obese mice."
whatHappened: |
  Peptides, short chains of amino acids, can act on receptors in the body, and some medicines work better when one molecule acts on two targets at once. Designing such dual-target peptides is hard: success rates are low and the results are often weak.

  In Nature on 25 November 2026, researchers presented ORIDTP, an AI platform that combines knowledge transferred from single-target peptides with reinforcement learning that pushes designs toward both targets, then ranks the candidates. The code is public on GitHub.

  The team used it to design co-agonists for the GLP-1 receptor and the glucagon receptor, two targets in weight and blood-sugar control. Six of the designed peptides surpassed the strongest natural binders of each receptor in bioactivity. The lead peptide, GA-Dual.R5.S3, induced substantial weight loss and improved blood sugar in diet-induced obese mice, and showed antidiabetic effects in diabetic db/db mice, without inducing nausea or aversion.

  To test whether the method generalizes, they also asked it to design, without task-specific training, dual inhibitors of PD-1 and CTLA-4, two immune checkpoints that tumours use to hide from the immune system. Of 15 designed peptides, 8 blocked both checkpoint interactions, and 3 showed antitumour effects in mice.
whyItMatters: |
  Designing a molecule for one target is already difficult; designing one that works well on two has been mostly trial and error. A platform that produces potent dual-target peptides, with lab results in mice, gives drug designers a faster route to medicines for complex diseases such as obesity and diabetes.

  All of the animal results are in mice, and designed peptides have a long way to go before any become medicines. The work is a peer-reviewed paper, not a clinical result.
hero:
  image: /media/stories/oridtp-dual-target-peptides.jpg
  fit: contain
  alt: "Figure 1 of the Nature paper: how ORIDTP moves from single-target peptides to dual-target designs, with reinforcement, ranking and lab feedback."
  credit: "Lv et al., Nature"
  creditUrl: "https://www.nature.com/articles/s41586-026-11338-1"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "De novo design of high-potency dual-target therapeutic peptides with ORIDTP"
    url: "https://www.nature.com/articles/s41586-026-11338-1"
    author: "Lv, Tianxu, et al."
    publication: "Nature"
  - type: other
    title: "ORIDTP code"
    url: "https://github.com/TencentAI4S/ori/tree/master/projects/oridtp"
    publication: "GitHub"
---

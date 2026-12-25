---
title: "Gemini 4 leads medical benchmarks—and gets audited in six partner studies"
date: "2026-12-25"
originalDate: "2026-12-23"
status: published
category: medicine
summary: "Without medical fine-tuning, Gemini 4 spanned the cost-accuracy frontier and led 10 of 12 clinical benchmarks, while six partner studies showed both real workflow gains and the errors audits still catch."
whatHappened: |
  On 23 December 2026, Samuel Schmidgall and 105 co-authors across Google DeepMind, Google Research, Google for Health, and clinical partners posted *Capabilities of Gemini 4 in Medicine* (arXiv:2612.38225). Schmidgall summarized the release on X the next day.

  The team evaluated Gemini 4 Neon, Carbon, Helium, and Hydrogen—alongside Claude Opus 5.5 and GPT-6 Astra—at three effort levels on **12** benchmark suites (**11,359** tasks) spanning software agents, long charts, imaging, and telehealth. **Without** custom medical fine-tuning, Gemini 4 formed the full empirical cost-accuracy frontier and led **10 of 12** benchmarks at peak effort. Neon posted the highest overall average (**67.0%**) at about **2.6×** lower estimated API cost than Opus 5.5; Helium matched Opus-level accuracy at roughly **6.1×** lower cost.

  Six exploratory partner studies covered target discovery, clinical genomics, wet-lab oncology/drug design, hospital EHR review, outpatient prescribing, and preventive care. Models accelerated analyses and flagged upstream data problems—yet post-run audits also caught factual slips the authors publish in detail: misquoted read counts and unsupported narrative claims in a genomics report, a misdated ClinVar record in a Northwell/Cohen Children’s *TBX20* panel review, assay miscalibration, and omitted care-plan steps.
whyItMatters: |
  Medical AI is moving from exam-style quizzes into workflows clinicians actually run. A generalist model that leads most of a hard suite *and* costs less per task is the kind of efficiency that could make careful, verified use more widely available—not only at elite centers.

  The authors are candid: these are foundational research models, not products cleared for unsupervised patient care. Strong scores do not certify readiness for direct diagnosis; clinical use still needs source checks, clinician oversight, prospective trials, and regulatory review. The published audits are part of the evidence, not a footnote.
hero:
  image: /media/stories/google-gemini-4-medicine-partner-studies.jpg
  fit: contain
  alt: "Figure from Capabilities of Gemini 4 in Medicine: a 12-benchmark results table, a cost-accuracy frontier plot where Gemini 4 models form the Pareto curve, and a specialty coverage map across modalities."
  credit: "Schmidgall et al. / Google DeepMind"
  creditUrl: "https://arxiv.org/abs/2612.38225"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "Capabilities of Gemini 4 in Medicine"
    url: "https://arxiv.org/abs/2612.38225"
    author: "Samuel Schmidgall and colleagues"
    publication: "arXiv"
  - type: x
    url: "https://x.com/SRSchmidgall/status/2136167335815975090"
    name: "Samuel Schmidgall"
    handle: SRSchmidgall
    text: "Today we're sharing Capabilities of Gemini 4 in Medicine. We evaluate Gemini 4 across clinical benchmarks and six partner studies in genomics, wet-lab oncology, and clinical care, pairing cost-accuracy frontier gains with detailed audits of remaining limits."
    posted: "2026-12-24"
  - type: x
    url: "https://x.com/DeryaTR_/status/2136240473845145755"
    name: "Derya Unutmaz"
    handle: DeryaTR_
    text: "Amazing Google MedAI paper demonstrating Gemini 4's capabilities in medicine! \n\nHealthcare will never be the same in 2027 and Google is leading the way!"
    posted: "2026-12-24"
people:
  - name: Samuel Schmidgall
    handle: SRSchmidgall
    why: "Lead author of the Gemini 4 medicine evaluation across 12 benchmarks and six partner studies, and the account that announced the paper with its audit framing."
---

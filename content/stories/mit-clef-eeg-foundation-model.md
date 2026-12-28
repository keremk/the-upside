---
title: "An MIT model finds signs of disease and medication in a routine brain recording"
date: "2026-12-28"
originalDate: "2026-12-03"
status: published
category: medicine
summary: "MIT CSAIL's CLEF reads a 20-minute EEG and picks up signals tied to hundreds of conditions and drugs, including some that EEG is not normally used to look for."
whatHappened: |
  An electroencephalogram, or EEG, records the brain's electrical activity through electrodes on the scalp. Doctors mostly use it for questions such as whether someone is having seizures. **CLEF**, a model from Dina Katabi's group at MIT CSAIL, looks for much more in the same recording.

  The team trained CLEF on more than **260,000** EEG sessions, about 2 million hours, from over **108,000** patients at four Boston hospitals. It compresses a 20-minute recording into 2,048 units, much as text is split into words, and learns to match those patterns with neurologists' reports and patients' health records. Once trained, it needs only the EEG.

  On a benchmark of **234** tasks covering 120 diseases, 99 medications and 15 standard EEG findings, CLEF beat five earlier EEG foundation models on **227**. Average AUROC, where 0.5 is a coin flip and 1.0 is perfect, rose from **0.65 to 0.74**. Gains were largest for conditions EEG is not typically used for, such as cerebral palsy and the sleep medication trazodone. It also held up on data from hospitals it had not seen.

  The paper was first posted in May 2026 and revised in December for NeurIPS 2026. MIT CSAIL described the work on 3 December.
whyItMatters: |
  More than a million clinical EEGs are done in the United States each year. If those recordings carry information that goes unread today, the same test could one day tell doctors more without a new procedure. It is a similar idea to [RABIT's virtual blood proteins](/stories/stanford-rabit-virtual-blood-proteins).

  CLEF is a research foundation, not a diagnostic tool. Katabi says clinical use would need "way more checkpoints." The model summarizes a whole session at once and cannot yet explain which part of a recording drove a prediction.
hero:
  image: /media/stories/mit-clef-eeg-foundation-model.jpg
  alt: "Illustration of a head wearing EEG electrodes, with brain waves passing through a neural network toward icons of organs, a virus and medicine."
  credit: "MIT CSAIL"
  creditUrl: "https://www.csail.mit.edu/news/reading-brains-own-language-ai-model-learns-spot-diseases-and-drug-effects-directly-eeg"
  kind: photo
sources:
  - type: blog
    title: "Reading the brain’s own language: AI model learns to spot diseases and drug effects directly from EEG"
    url: "https://www.csail.mit.edu/news/reading-brains-own-language-ai-model-learns-spot-diseases-and-drug-effects-directly-eeg"
    author: "Rachel Gordon"
    publication: "MIT CSAIL"
  - type: paper
    title: "CLEF: EEG Foundation Model for Learning Clinical Semantics"
    url: "https://arxiv.org/abs/2605.10817"
    author: "Peng Cao, Ali Mirzazadeh, Jong Woo Lee, Aleksandar Videnovic and Dina Katabi"
    publication: "arXiv / NeurIPS 2026"
  - type: other
    title: "CLEF project page"
    url: "https://clef.csail.mit.edu/"
    author: "MIT CSAIL"
people: []
---

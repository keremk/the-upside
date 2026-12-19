---
title: "Neuro-symbolic AI cuts cancer trial screening to one minute"
date: "2026-12-19"
originalDate: "2026-12-01"
status: published
category: medicine
hero:
  image: /media/stories/neuro-symbolic-oncology-trial-matching.jpg
  alt: "Main entrance of Fondazione IRCCS Istituto Nazionale dei Tumori in Milan, Italy, where the prospective silent trial took place."
  credit: "Gia.cossa, Wikimedia Commons (CC BY-SA 3.0)"
  creditUrl: "https://commons.wikimedia.org/wiki/File:INTMilano.jpg"
  kind: photo
  focus: center
summary: "In a prospective silent trial on 76 lung cancer patients in Milan, a neuro-symbolic AI platform cut clinical trial matching from 4.46 minutes to 1 minute per case with 100% accuracy and zero false positives."
whatHappened: |
  Researchers at Fondazione IRCCS Istituto Nazionale dei Tumori in Milan reported results from a prospective silent trial (Abstract 124P, *Annals of Oncology*, December 2026) testing a neuro-symbolic AI platform for oncology clinical trial matching. Led by G. Leone, V. Peppoloni, A. Prelaj, and colleagues, the study ran in parallel with routine oncology care without altering patient management.

  Five oncologists independently performed manual eligibility screening for 76 lung cancer patients across 17 clinical trials, with their consensus serving as the reference standard. Instead of relying on an LLM alone, the platform combines LLM-based extraction from unstructured electronic health records with deterministic, rule-based eligibility checks and an uncertainty-aware triage layer that routes unclear cases back to clinicians.

  Across the 76 patients:
  - **Speed:** Mean screening time dropped from **4.46 minutes per case manually** to **1 minute** with the platform, saving **4 hours and 46 minutes** overall.
  - **Accuracy and safety:** Against clinician consensus, the platform reached **100% accuracy** with **no false-positive eligibility assignments** and **no unsafe automated classifications**.
  - **Human-in-the-loop triage:** The system classified **49.4%** of cases as high confidence for automated screening and referred the rest for clinician review (deferring **66.7%** of indeterminate cases).

  **Caveat:** These results come from a conference abstract (*Annals of Oncology*, Volume 37, Supplement 3, December 2026) describing a single-center, 76-patient silent trial, ahead of full peer-reviewed journal publication and live clinical deployment.
whyItMatters: |
  Enrolling cancer patients in clinical trials is often bottlenecked by fragmented medical records and painstaking manual eligibility checks—meaning eligible patients can miss promising treatments simply because oncologists lack hours to comb through dozens of protocols.

  Pairing an LLM's ability to read messy clinical notes with transparent deterministic rules and an explicit "ask a doctor when unsure" triage layer shows how medical AI can earn trust in real hospital workflows—alongside other clinical screening advances such as [AI-assisted breast MRI screening](/stories/screentrust-mri-breast). If these numbers hold up in the full peer-reviewed paper and larger multi-center trials, neuro-symbolic triage could give oncology teams hours back each week without sacrificing safety.
sources:
  - type: paper
    title: "124P A prospective silent trial of a neuro-symbolic AI platform for safe and usable clinical trial matching"
    url: "https://www.annalsofoncology.org/article/S0923-7534(26)01630-3/fulltext"
    author: "G. Leone, V. Peppoloni, G. Rebecchi, A. Prelaj and colleagues"
    publication: "Annals of Oncology (Vol. 37, Suppl. 3, S422)"
  - type: other
    title: "DOI record: 10.1016/j.annonc.2026.08.132"
    url: "https://doi.org/10.1016/j.annonc.2026.08.132"
    publication: "Annals of Oncology"
---

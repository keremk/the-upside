---
title: "Stanford’s RABIT estimates nearly 3,000 blood proteins without a draw"
date: "2026-12-25"
originalDate: "2026-11-25"
status: published
category: medicine
summary: "RABIT reads routine electronic health records and infers virtual profiles of 2,923 plasma proteins—boosting chronic disease-risk prediction at population scale without a new blood test."
whatHappened: |
  On 25 November 2026, Stanford researchers led by David Seong published **RABIT** (Real-world AI-based Biomarker Inference Technology) in *Science Translational Medicine* (*Biological augmentation of electronic health records through estimation of patient proteomes*). Coverage from EurekAlert, Inside Precision Medicine, and Medical Xpress followed.

  Proteomic panels can sharpen disease prediction, but they are expensive and hard to scale. RABIT sidesteps a fresh blood draw by parsing routine electronic health record (EHR) data—diagnoses, medications, procedures, and standard labs—into a virtual profile of **2,923** plasma proteins. The team first trained on paired EHR data and plasma samples from **53,017** UK Biobank participants, then applied the model to EHR-only cohorts of **449,223** and later **1,038,419** patients, including a Stanford Health Care external check.

  Adding the inferred proteins improved five-year risk prediction for chronic kidney disease and **13** other conditions over records alone (average gains of **33.7%** in the UK cohort and **70.3%** in the Stanford cohort on a prevalence-adjusted precision-recall measure). The estimates also tracked organ-specific aging signals and helped surface an immune signature linked to cytomegalovirus that associated with brain-tumor survival differences in a larger clinical population.
whyItMatters: |
  Most patients already have years of EHR history and will never get a research-grade proteomic panel. A virtual protein layer that rides on data hospitals already store is a practical bridge between molecular insight and everyday care—especially for chronic disease risk at population scale.

  The authors stress that RABIT **complements rather than replaces** measured assays: direct molecular tests remain essential for discovery, validation, and clinical decisions. Predictions are weaker when the medical history is thin, and this was a retrospective study—prospective clinical validation is still required before bedside use.
hero:
  image: /media/stories/stanford-rabit-virtual-blood-proteins.jpg
  fit: contain
  alt: "Science Translational Medicine figure for RABIT: OMOP EHR events flow through a 12-layer transformer encoder into a multilayer perceptron that outputs estimated levels for 2,923 plasma proteins, compared against measured proteomics."
  credit: "Science Translational Medicine / Seong et al."
  creditUrl: "https://www.science.org/doi/10.1126/scitranslmed.aeh7963"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "Biological augmentation of electronic health records through estimation of patient proteomes"
    url: "https://www.science.org/doi/10.1126/scitranslmed.aeh7963"
    author: "David Seong and colleagues"
    publication: "Science Translational Medicine"
  - type: other
    title: "RABIT in a hat: AI platform augments electronic health record data to predict health and disease at a population scale"
    url: "https://www.eurekalert.org/news-releases/1152998"
    author: "Joseph Cariz"
    publication: "EurekAlert / AAAS"
  - type: other
    title: "AI Tool Predicts Disease Risk by Turning Medical Records Into Virtual Protein Profiles"
    url: "https://www.insideprecisionmedicine.com/topics/informatics/ai-tool-predicts-disease-risk-by-turning-medical-records-into-virtual-protein-profiles/"
    author: "Inside Precision Medicine"
    publication: "Inside Precision Medicine"
  - type: other
    title: "AI platform can estimate protein profiles from existing medical records without a single blood draw"
    url: "https://medicalxpress.com/news/2026-11-ai-platform-protein-profiles-medical.html"
    author: "Medical Xpress"
    publication: "Medical Xpress"
---

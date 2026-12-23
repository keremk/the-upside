---
title: "Hospital AI spots high-risk ER patients from a single admission photo"
date: "2026-12-23"
originalDate: "2026-11-19"
status: published
category: medicine
summary: "A University of Copenhagen model trained on 27,660 ER admission face photos predicted short-term mortality better than triage vitals and Early Warning Scores—and flagged overlooked high-risk patients."
whatHappened: |
  On 19 November 2026, researchers published in *Nature Communications* a study showing that a single smartphone facial photograph taken at hospital admission carries measurable information about short-term mortality risk. Lead authors Indra Heckenbach and Rasmus Bo Hasselbalch, with Kasper Karmark Iversen, Henning Bundgaard, and senior author Morten Scheibye-Knudsen (University of Copenhagen and Herlev Hospital collaborators), trained deep neural networks on **27,660** admission photos from Danish emergency departments (median age 73; 52% male). The University of Copenhagen press release followed on 27 November 2026.

  Face-derived scores reached an AUC of **0.80** for 3-day mortality and **0.77** for 30-day mortality, outperforming triage level, vital signs, blood chemistry, and the Early Warning Score (EWS). The press release reports the model was **34%** better than EWS at predicting early death. Among patients classified as low-risk by EWS, the highest face-score quartile identified a subgroup with substantially elevated risk (odds ratio **13.39** in the paper abstract—more than thirteen-fold). Patients with both high EWS and the top face-score quartile had a **thirty-fold** increase in 30-day mortality compared with low-risk patients.

  Saliency analyses show the model focusing on central facial regions around the eyes, nose, and mouth, along with complexion—signals associated with heart disease, COPD, diabetes, chronic kidney disease, and frailty. The researchers stress that the tool is designed strictly as a supplement to clinical judgment, not a replacement for doctors, and that more studies are needed before clinical deployment.
whyItMatters: |
  Emergency departments already photograph patients for identity and safety. Turning those ordinary images into a risk signal that catches people current scores miss could change who gets a second look in a crowded waiting room—without a new scanner or lab draw.

  The work is peer-reviewed and large by ER imaging standards, but it is still a research model from one health system. The authors' own caveat is the one that matters: a face score can prompt closer monitoring; it cannot stand in for a clinician.
hero:
  image: /media/stories/er-facial-photo-mortality-ai.png
  fit: contain
  alt: "University of Copenhagen saliency figure: composite admission faces in the top row and heatmaps below showing the model attending to central regions around the eyes, nose, and forehead for higher-risk patients."
  credit: "University of Copenhagen / Nature Communications"
  creditUrl: "https://www.ku.dk/news/all-news/ai-can-predict-a-patients-risk-of-death-simply-by-looking-at-a-photograph"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "Facial photographs reveal mortality risk beyond triage and clinical risk scores"
    url: "https://www.nature.com/articles/s41467-026-79581-8"
    author: "Indra Heckenbach, Kasper Karmark Iversen, Michael Ben Ezra, Mikkel Porsborg Andersen, Henning Bundgaard, Morten Scheibye-Knudsen, Rasmus Bo Hasselbalch"
    publication: "Nature Communications"
  - type: blog
    title: "AI can predict a patient's risk of death simply by looking at a photograph"
    url: "https://www.ku.dk/news/all-news/ai-can-predict-a-patients-risk-of-death-simply-by-looking-at-a-photograph"
    author: "University of Copenhagen"
    publication: "University of Copenhagen"
---

---
title: "An AI found every confirmed kidney cancer in a UK screening trial"
date: "2026-12-17"
originalDate: "2026-12-04"
status: published
category: medicine
summary: "Cambridge researchers tested RADAR, an AI that reads plain CT scans taken without contrast dye, on nearly 4,000 people in the Yorkshire Kidney Screening Trial. It picked out all 13 confirmed kidney cancers, including a 2.3 cm mass the trial's own reporting had missed."
whatHappened: |
  Kidney cancer is often curable when found early, but nearly 9 in 10 early-stage kidney cancers cause no symptoms, and there is no reliable blood or urine test for widespread screening. Most tumours are found by chance, on scans done for something else. Confirming a suspected kidney cancer usually needs a contrast-enhanced CT scan, with a dye injected into the blood, which costs more and takes longer than a plain, non-contrast scan.

  In Nature Health on 4 December 2026, a team led by the Early Cancer Institute at the University of Cambridge described RADAR (RAdiological Domain-Adaptive Recognition). They trained it on 1,300 paired scans, each taken with and without contrast dye, so it could learn to spot on plain scans the tumours that stand out on dyed ones.

  They then applied it to scans from the Yorkshire Kidney Screening Trial, which asked whether the low-dose CT scans used to screen for lung cancer could also screen for kidney cancer. Among 3,999 participants, 13 had confirmed kidney cancers. RADAR identified all 13, plus 5 benign kidney tumours and 4 of 8 other lesions that needed assessment. The 4 lesions it missed were all 18 mm or smaller. It also flagged a 2.3 cm kidney mass that had been missed during the original trial, though it had since been found and the patient was in follow-up.

  In computer simulations of two screening pathways, sending radiologists only the scans RADAR flagged could cut screening costs by around 44% and reduce participants' radiation exposure from extra scans by around 29%.
whyItMatters: |
  Kidney cancer has no screening test like mammography or bowel screening. If an AI can triage the plain scans people already have, for example during lung cancer screening, looking for kidney cancer on a large scale becomes more practical. It is a second cancer-screening result on this site: on 30 November, AI picked out women whose mammograms looked clear but who benefited from an extra MRI, in [AI flags mammograms that may hide cancer, and an extra scan helps](/stories/screentrust-mri-breast).

  The confirmed cancers number 13, a small sample. Dr Zeyu Gao said more validation is needed before the tool could be used routinely, and it is not in clinical use. The cost and radiation figures come from simulations, not from a running programme.
hero:
  image: /media/stories/kidney-cancer-screening-radar.jpg
  fit: contain
  alt: "Figure 1 of the Nature Health paper: the data sets, RADAR's two-stage training, the internal comparison with radiologists, and the external test on the Yorkshire Kidney Screening Trial."
  credit: "McGough et al., Nature Health"
  creditUrl: "https://www.nature.com/articles/s44360-026-00223-w"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "Deep learning for kidney cancer screening using non-contrast computed tomography"
    url: "https://www.nature.com/articles/s44360-026-00223-w"
    author: "McGough, W. C., et al."
    publication: "Nature Health"
  - type: blog
    title: "AI tool detects all confirmed kidney cancers in real-world UK cancer screening trial"
    url: "https://www.cam.ac.uk/research/news/ai-tool-detects-all-confirmed-kidney-cancers-in-real-world-uk-cancer-screening-trial"
    author: "University of Cambridge"
    publication: "University of Cambridge"
people:
  - name: Eric Topol
    handle: EricTopol
    why: "A cardiologist and author who tracks AI in medicine closely and explains new screening and diagnostic studies for a general audience."
---

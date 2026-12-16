---
title: "AI agents proved a 50-year-old formula search has no answer"
date: "2026-12-16"
originalDate: "2026-12-16"
status: published
category: computer-science
summary: "For 50 years, engineers looked for a formula giving the most data a shared network can carry. Swarms of AI agents proved no such formula can exist, checked it by computer, and found better codes along the way."
whatHappened: |
  Dimitris Papailiopoulos, a Microsoft researcher on leave from the University of Wisconsin–Madison, set swarms of up to 100 AI agents on some of the hardest open problems in information theory, the mathematics of how much data a channel can carry. He used Gemini 4 Neon to orchestrate, GPT-6.2 and then GPT-6.3 Astra for proofs, Gemini 4 Carbon for alternative ideas, and Claude Opus 5.5 to review. The whole run happened inside one GitHub Copilot session of about five days, with 9,400 agent runs and 550,000 model calls, alongside numerical searches on NVIDIA GPUs.

  On 16 December he posted the results. The capacity of broadcast, interference and relay channels, and of several other multi-user networks, is uncomputable: no program can take a network's description and output its capacity, "not even approximately". Index coding and multiple-unicast network coding are undecidable. The results are in a public GitHub repository with papers, guides and Lean 4 proofs that use no unproven assumptions.

  There were positive results too. The capacity of the binary deletion channel, where bits silently go missing, was pinned down to within 0.0069 bits, the figure in the repository README, with practical codes that come close to it. Optimal detection for large wireless antenna systems was shown to run faster than cubic time at every signal-to-noise level.
whyItMatters: |
  Since the 1970s, researchers have tried to find a general formula for the capacity of networks where many people send and receive at once: phone towers, Wi-Fi, satellite broadcast. The broadcast channel was posed by Thomas Cover in 1972, so "about 50 years" is the right scale. Papailiopoulos wrote that he first hoped the agents would find a formula, and the answer turned out to be that no algorithm can compute it. A proven impossibility is progress. It closes a 50-year search and tells engineers to work with good approximations and specific cases.

  Every claim comes with a machine-checked proof or code you can run. These are new results posted on GitHub, not yet peer reviewed. "Uncomputable" is a precise mathematical statement about the general case. It does not mean real networks stop working.
hero:
  image: /media/stories/network-capacity-uncomputable.png
  alt: "Plot from the anadim/information-theory repository showing upper and lower bounds on the binary deletion channel's capacity converging across deletion probabilities."
  credit: "Dimitris Papailiopoulos, anadim/information-theory"
  creditUrl: "https://github.com/anadim/information-theory"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/DimitrisPapail/status/2133031426220016124"
    name: Dimitris Papailiopoulos
    handle: DimitrisPapail
    text: "Information theory update: broadcast channel capacity: uncomputable interference channel capacity: uncomputable relay channel capacity: uncomputable"
    posted: "2026-12-16"
  - type: x
    url: "https://x.com/DimitrisPapail/status/2133031895969517622"
    name: Dimitris Papailiopoulos
    handle: DimitrisPapail
    posted: "2026-12-16"
  - type: x
    url: "https://x.com/DimitrisPapail/status/2133037441758212303"
    name: Dimitris Papailiopoulos
    handle: DimitrisPapail
    text: "uncomputable means no computer program exists that can take a channel's description and output its capacity. Not even approximately, not even to within 1000 bits."
    posted: "2026-12-16"
  - type: other
    title: "anadim/information-theory"
    url: "https://github.com/anadim/information-theory"
    author: "Dimitris Papailiopoulos"
    publication: "GitHub"
people:
  - name: Dimitris Papailiopoulos
    handle: DimitrisPapail
    why: "A Microsoft researcher who runs swarms of AI agents on open problems in information theory, and posts the results with Lean proofs and code on GitHub."
---

---
title: "Two mathematicians and rival AI models shrink a proof's constant to 34"
date: "2026-12-30"
originalDate: "2026-12-29"
status: published
category: math
summary: "OpenAI proved Talagrand's conjecture about tipping points in random systems, but its guarantee involved a number above 1.7 trillion. Thomas Fischer and Yury Person used GPT and Claude models to bring that number down to 34."
whatHappened: |
  Many random systems have a sharp tipping point. Keep adding connections between random points and, quite suddenly, a connected network appears. Michel Talagrand proposed in **2010** that two different mathematical ways of estimating where such a threshold lies are always within a fixed factor of each other. OpenAI proved the conjecture earlier in 2026, with a factor of **25 × 512⁴**, more than **1.7 trillion**.

  On **29 December 2026**, **Thomas Fischer** and **Yury Person** of the Technical University of Ilmenau posted a simpler proof showing that **34** is enough.

  - They used OpenAI's **GPT-6.2 Astra** to recast the original proof.
  - Anthropic's **Claude Opus 5.5** helped refine it to a factor of **164**.
  - **GPT-6.3 Astra** delivered the version with **34**, which the authors rewrote further with help from Claude Opus 5.5 and 5.6.
  - GPT-6.3 Astra also found an example showing that the factor cannot be smaller than **1.2**.

  The authors write that they reviewed and edited the paper and take full responsibility for it. It is a preprint.
whyItMatters: |
  A proof can settle whether something is true and still leave a huge gap between its guarantee and reality. Bringing the factor from trillions down to 34 makes the result far more precise, and the two mathematicians' account shows people directing several different AI models in stages, checking the final argument themselves.

  The remaining gap is between 1.2 and 34. Fischer and Person say they plan to publish still better bounds in readable form soon.
hero:
  image: "/media/stories/talagrand-conjecture-constant-34.jpg"
  alt: "Illustration for The Upside showing scattered points and connections on the way to a connected network, beside the figures 1.7 trillion and 34."
  credit: "The Upside"
  creditUrl: "https://readtheupside.com"
  kind: "generated"
  focus: "center"
sources:
  - type: "paper"
    title: "Fractional vs. expectation thresholds: An exposition of a variation of OpenAI's proof of Talagrand's Conjecture"
    url: "https://arxiv.org/abs/2612.46441"
    author: "Thomas Fischer and Yury Person"
    publication: "arXiv"
people: []
---

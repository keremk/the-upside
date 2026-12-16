---
title: "AI-designed enzymes, including faster versions of photosynthesis's slow workhorse"
date: "2026-12-16"
originalDate: "2026-12-15"
status: published
hero:
  image: https://antigravity.google/assets/image/blog/enzyme-rubisco/figure-1.png
  alt: "Figure 1 from Google DeepMind's enzyme post. Diagrams show local edits, protein-language-model leaps and de novo folds, and three target enzymes drawn to scale: a model esterase, a DEHP-degrading esterase and bacterial Rubisco."
  credit: "Google DeepMind, Google Antigravity Blog"
  creditUrl: "https://antigravity.google/blog/exploring-enzyme-sequence-structure-space-with-gemini/"
  kind: photo
  focus: center
category: biology
summary: "Google DeepMind scientists had Gemini design more than 800 enzymes and tested every one in the lab. Some break down a toxic plastic additive. About a third of some 300 redesigns of Rubisco, the enzyme that captures nearly all the carbon in our food, worked faster than nature's version."
whatHappened: |
  A team co-supervised by Jue Wang and Lucy Colwell at Google DeepMind used Gemini 4 in Antigravity on three enzymes, of rising difficulty. The lab designed more than 800 enzymes and tested every one in a wet lab.

  On a model esterase, all 30 of 30 targeted edits stayed active, and the best was 1.6 times more efficient. Gemini also made working enzymes more than 90 mutations away from any natural relative. It produced what the team calls the fastest known fully de novo serine esterase, one built from scratch.

  DEHP is a toxic plastic additive that pollutes soil and water. Gemini kept 92 percent of the multi-mutation variants active and raised the yield of soluble protein by up to 2.6 times. It also spotted fixes to the wet-lab protocol that cut measurement noise six-fold.

  Rubisco is the enzyme behind nearly all biomass and more than four-fifths of the calories we eat. It is slow, and it confuses oxygen with CO₂ about one time in four. On the bacterial Rubisco from *R. rubrum*, roughly a third of about 300 designs fixed CO₂ faster than the natural enzyme, up to 1.37 times. Initial measurements suggest the specificity holds. Gemini also diagnosed why a human-led design round had failed: bugs in the pipeline, and mutations at the dimer interface. With those fixes, 90 of 93 designs were active.

  Jue Wang wrote: "It aced orchestrating tools but the really cool part was its reasoning about structure and mechanism."
whyItMatters: |
  Enzymes are how biology, and much of industry, does chemistry. Rubisco is the long-standing dream target, because a better one could one day mean crops that grow more on the same land. Every design here was made and measured in a lab, rather than only predicted on a screen.

  The gains are modest: 1.37 times at best for Rubisco. The work is on a simpler bacterial Rubisco, and the plant enzyme has 16 subunits. Google itself says "a crop-yield breakthrough will require significant further research." The write-up is a company blog post, and it is not peer-reviewed.
sources:
  - type: blog
    title: "Exploring enzyme sequence-structure space with Gemini 4"
    url: "https://antigravity.google/blog/exploring-enzyme-sequence-structure-space-with-gemini/"
    author: "Luca Schulz, Ryan Krueger, … Jue Wang, Lucy Colwell (Google DeepMind)"
    publication: "Google Antigravity Blog"
  - type: blog
    title: "How Gemini 4 is helping scientists accelerate their research"
    url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-4-accelerating-science/"
    author: "Google DeepMind Science team"
    publication: "Google"
  - type: x
    url: "https://x.com/jueseph/status/2132900705291706631"
    name: "Jue Wang"
    handle: jueseph
    text: "We used Gemini to design esterases and mutants of Rubisco (enzyme responsible for almost all biological CO2 uptake on Earth)! It aced orchestrating tools but the really cool part was its reasoning about structure and mechanism."
    posted: "2026-12-15"
people:
  - name: Jue Wang
    handle: jueseph
    why: "Google DeepMind protein designer, formerly of UW's Institute for Protein Design; co-led the Gemini enzyme work, including faster Rubisco variants."
---

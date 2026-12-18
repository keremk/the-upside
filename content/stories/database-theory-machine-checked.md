---
title: "An AI put two years of database theory proofs through Lean, and found errors in 10 results"
date: "2026-12-18"
originalDate: "2026-12-11"
status: published
category: computer-science
summary: "Two researchers in Paris had a language model turn 134 published results from database theory into machine-checked Lean proofs, on its own. 115 went through, and the checking showed that 10 published claims or proofs do not hold as written."
whatHappened: |
  In theoretical computer science, many papers prove that a problem is "hard": that it belongs to a class such as NP-complete, meaning no fast method is known to solve it. These proofs are checked by human referees and almost never by a proof assistant, software that verifies every logical step.

  Pierre Senellart and Anton Gnatenko of DI ENS in Paris took every hardness or completeness result from two years of the field's main conferences, PODS and ICDT, that fit the scope of their study: 134 results from 36 papers. A language model formalized each result in Lean, the proof assistant, working from the published text "on its own, with no statement assumed and no human help with the proofs". They ran it in two settings: one that defines complexity through logic, and one built on Turing machines, the classic model of computation.

  115 of the 134 results were proved in at least one setting, at a median cost of $21.42 per result with the logic approach and $9.43 with machines. Only 9 were out of reach in both settings, and 7 after a second attempt.

  The checking also turned up mistakes. For 10 results, the claim or its proof does not hold as published, in one case because the main theorem of its paper fails in one direction. Another 11 proved results needed a correction to the published proof. And because the logic route proves hardness using stricter "first-order" reductions, the 99 results proved that way came out stronger than most of the published versions.
whyItMatters: |
  Peer review is done by busy people reading prose. A machine-checked proof is a different level of certainty, and until recently formalizing complexity results was considered too laborious to be practical. Here a model did it for a few tens of dollars per result, in hours, and the exercise doubled as an audit of a research field. It follows the formal-proof work already on this site, such as [The OpenSSL code behind secure web connections gets its first formal proof](/stories/openssl-tls-client-formal-proof) and [AI agents checked math's longest proof, and found mistakes](/stories/enormous-theorem-formalized).

  The hard part is trusting the statement: Lean confirms that a proof proves what is written, not that what is written is the theorem the paper meant. The authors handled this with a protocol in which a human reviews the problem definition against the paper and the claim is fixed in advance. This is a preprint, and the study covers one corner of theoretical computer science.
hero:
  image: /media/stories/database-theory-machine-checked.jpg
  alt: "Figure 1 of the paper: the Lean statement files of an NP-hardness result, written with logic (top) and with Turing machines (bottom). The last line of each is the theorem the proof run is asked to prove."
  credit: "Pierre Senellart and Anton Gnatenko, arXiv:2612.18682"
  creditUrl: "https://arxiv.org/abs/2612.18682"
  kind: photo
  focus: center
sources:
  - type: paper
    title: "Machine-Checking Two Years of Database Theory Complexity Results, with Logic and with Machines"
    url: "https://arxiv.org/abs/2612.18682"
    author: "Pierre Senellart and Anton Gnatenko"
    publication: "arXiv"
people: []
---

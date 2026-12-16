---
title: "AI proves the code behind Signal's encryption meets its spec"
date: "2026-11-10"
status: published
category: computer-science
summary: "Google DeepMind used AI agents to formally verify key security properties of the actual code of the Signal protocol."
whatHappened: |
  On 10 November 2026, Pushmeet Kohli and Swarat Chaudhuri at Google DeepMind reported that researchers had guided AI agents to formally verify key security properties of the actual code of the Signal protocol. That protocol protects private messages in apps such as Signal and Google Messages. The agents generated more than six million lines of Lean proofs.

  DeepMind says it is the first time the implementation of a widely deployed protocol like this has been formally verified by any method. Human experts reviewed every specification. The announcement is the company's.
whyItMatters: |
  Billions of people rely on encrypted messaging. A mathematical proof that the code does what the specification says is a stronger assurance than testing alone, because a test can miss the case nobody thought to try.

  Experts reviewed the specifications the proof is about. The claim that this is the first such verification of a protocol at this scale is DeepMind's.
hero:
  image: /media/stories/alphaproof-code-signal.jpg
  alt: "Workflow diagram of AlphaProof Code: a specification, Signal's code, a prover team, and a gatekeeper that accepts or rejects proofs."
  credit: "Google DeepMind"
  creditUrl: "https://deepmind.google/blog/introducing-alphaproof-code/"
  kind: photo
sources:
  - type: blog
    title: "Introducing AlphaProof Code: a breakthrough in verifying complex software at depth"
    url: "https://deepmind.google/blog/introducing-alphaproof-code/"
    author: "Pushmeet Kohli and Swarat Chaudhuri"
    publication: "Google DeepMind"
  - type: x
    url: "https://x.com/GoogleDeepMind/status/2120484246401777737"
    name: "Google DeepMind"
    handle: GoogleDeepMind
people:
  - name: Pushmeet Kohli
    handle: pushmeet
    why: "A DeepMind research leader and co-author of the AlphaProof Code announcement on verifying the Signal protocol."
  - name: Google DeepMind
    handle: GoogleDeepMind
    why: "The lab that posted the formal verification of the Signal protocol's code."
---

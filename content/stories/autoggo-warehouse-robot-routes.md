---
title: AI writes better traffic rules for warehouse robot fleets
date: 2027-01-01
originalDate: 2026-12-17
status: published
category: logistics
summary: Researchers used language models to discover routing methods for
  robots. In simulations, the best ones increased throughput by up to 36.5% over
  previous methods.
whatHappened: >
  In a warehouse full of mobile robots, every robot is constantly given a new
  destination. If too many choose the same aisle, the whole floor slows down.
  Traffic planners use a guidance graph, a set of preferred directions similar
  to one-way streets, to keep robots moving.


  Yulun Zhang, Yimin Tang, Erdem Bıyık, Sven Koenig and Jiaoyang Li, from
  Carnegie Mellon University, the University of Southern California and the
  University of California, Irvine, presented AutoGGO on 17 December 2026.
  Existing methods tune these traffic rules largely through trial and error.
  AutoGGO instead asks language models to propose complete methods, tests them
  in simulation and feeds the results back.


  - The best discovered methods beat the previous state of the art on five of
  six maps, by up to 36.5%.

  - One method discovered for warehouses also worked, without further
  adjustment, on larger warehouses with similar layouts, improving throughput by
  up to 24%.

  - The discovered methods are readable, and the authors describe lessons that
  robot planners can take from them.


  All of these results come from simulations. The paper does not report a
  deployment in a working warehouse.
whyItMatters: >
  Warehouses, ports and factories increasingly coordinate hundreds of robots. A
  routing improvement that carries over to new buildings could move more goods
  without adding robots or floor space.


  Because the output is an understandable method rather than an opaque table of
  numbers, engineers can inspect it and decide whether it is safe to use.
hero:
  image: /media/stories/autoggo-warehouse-robot-routes.jpg
  alt: Charts comparing AutoGGO's discovery progress with and without simulation
    feedback
  credit: Zhang et al.
  creditUrl: https://arxiv.org/abs/2612.27881
  kind: photo
  focus: center
  fit: contain
sources:
  - type: paper
    title: "AutoGGO: LLM-Driven Auto Discovery of Guidance Graph for Lifelong
      Multi-Agent Path Finding"
    url: https://arxiv.org/abs/2612.27881
    author: Yulun Zhang, Yimin Tang, Erdem Bıyık, Sven Koenig and Jiaoyang Li
    publication: arXiv
people: []
---

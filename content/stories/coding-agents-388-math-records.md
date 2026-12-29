---
title: "Off-the-shelf AI agents set 388 new records in open math tables"
date: "2026-12-29"
originalDate: "2026-12-11"
status: published
category: math
summary: "Meta researchers let Claude Code and Codex loose on 1,796 open entries in public tables of best-known math constructions. Every result was checked by computer. The agents set 388 new records, including a network design that beats a record from 1998."
whatHappened: |
  Tuyen Tran and Raffay Hamid at Meta posted the study on arXiv on 11 December 2026. Two publicly available coding agents, **Claude Code with Opus 5.5** and **Codex with GPT-6.1 Sol**, tried to improve entries picked at random from 13 public tables of best-known constructions in nine areas of mathematics. Every result was checked exactly by programs, re-checked with third-party libraries and compared with the newest public records.

  They set **388 new records**. With one 90-minute session on each of 1,796 entries, they improved 34% of the least-studied entries and 10% of the most-studied ones, but only 2% outside two covering tables that classical search is still revising. In longer runs they found a 73-vertex graph with maximum degree 5 and diameter 3 that beats a record from 1998, and ways to multiply seven shapes of small matrices with fewer multiplications than previously known.
whyItMatters: |
  Headline AI proofs often come from the strongest, sometimes unreleased, systems. This measures what tools anyone can use do on ordinary open problems, and the answer is a lot of small, checkable progress, with every claim verified by machine.

  It is just as clear about the limits. One session each improved none of 50 classic benchmarks chosen in advance, and 12- to 24-hour sessions on well-studied entries improved only one. Success could be predicted before the runs (AUC 0.83 and 0.84), mainly by how far a record sits from its proven bound. Runs that worked picked a known algebraic structure early and checked candidates exactly from the start; most records came within 30 minutes. It is a preprint.
hero:
  image: /media/stories/coding-agents-388-math-records.jpg
  alt: "Figure 1 from the paper: bar charts of entries improved in one 90-minute session (least-studied, most-studied, classic benchmarks) and predicted against observed successes."
  credit: "Tran and Hamid, arXiv:2612.19445"
  creditUrl: "https://arxiv.org/abs/2612.19445"
  kind: photo
  fit: contain
sources:
  - type: paper
    title: "The Anatomy of AI-Assisted Mathematical Discovery: What Works, What Fails, and Why"
    url: "https://arxiv.org/abs/2612.19445"
    author: "Tuyen Tran and Raffay Hamid"
    publication: "arXiv"
people: []
---

---
title: "An AI quietly sped up the software behind drug, weather and climate research"
date: "2026-12-16"
originalDate: "2026-12-15"
status: published
hero:
  image: https://pbs.twimg.com/media/HZmRomaW0AA_kqW.jpg
  alt: "Bar chart from Google DeepMind of average time saved per simulation engine: APBS/PDB2PQR 54%, xTB 44%, AutoDock Vina 29%, LAMMPS 24%, CP2K 21%, SWAT+ 21%, WRF 20%, CESM 20%, GROMACS 5%, with merged and in-review patch counts."
  credit: "Google DeepMind, via Yoel Sevi on X"
  creditUrl: "https://x.com/yoelxq/status/2132896031725457840"
  kind: photo
  focus: left
category: physics
summary: "Working with the volunteer maintainers, Google DeepMind used Gemini to speed up 9 of the 10 most-cited open-source science simulators. 63 of its patches have already been accepted into the official code, after passing every regression test."
whatHappened: |
  Simulation engines such as CP2K, LAMMPS, xTB, GROMACS, AutoDock Vina, WRF, and CESM model how atoms, molecules, rivers, storms, and climate behave. Together they are cited in more than 37,000 papers a year, and most are kept alive by small teams of scientists.

  Yoel Sevi, Lewis Conway, and Michael V. LeVine at Google DeepMind used Gemini 4 models in Google Antigravity to look for speed-ups. Each one went out as a small pull request, typically two files and under 200 lines, and it had to pass the project's full test suite: 5,400 regression tests in CP2K, and more than 1,000 in LAMMPS.

  Google's reported results include up to 54 percent less time on average across representative workflows for APBS and PDB2PQR, which compute protein electrostatics, and up to 96 percent on a single real run of xTB, a quantum-chemistry tool. The lab says the outputs are bit-identical or within a tight numerical tolerance.

  Developers Codex audited the GitHub and GitLab trail on 15 December and found 63 merged pull requests, 40 still open, and 1 closed, matching Google's figure. A separate pass over the GitHub side, for merged pull requests by author g8j39, found 59: 19 in CP2K, 19 in APBS, 6 in SWAT+, 4 in xTB, 4 in PDB2PQR, 3 in tblite, 2 in MOM6, 1 in LAMMPS, and 1 in Vina. Four more on GROMACS's GitLab bring the total to 63.

  One example is LAMMPS pull request 5275, merged on 30 October: "Optimize PairSW and PairSWOMP three-body loops by caching per-neighbor radial terms." It reports 43 to 48 percent less time in that computation, with bit-identical output. Maintainer Axel Kohlmeyer then extended the same idea across other variants.
whyItMatters: |
  Faster shared tools give every lab that uses them more science per grant and per hour on a supercomputer. In one of Google's examples, an xTB conformer search that took two weeks now takes about one.

  The trust test was human. Volunteer maintainers reviewed the code and merged it into projects that thousands of researchers depend on.

  Every percentage is Google's own benchmark, run on isolated hardware. The averages include patches that are still in review: WRF has 0 merged and 19 open, and LAMMPS has 1 merged and 6 open. Gains can shrink at scale. One CESM change saved 28 percent on 32 cores and 12 to 14 percent on 1,792 cores. One library, dftd4, closed a pull request over the memory it cost. A figure of about 2.5 billion CPU core-hours a year is labelled illustrative. It assumes every patch is merged and every lab upgrades.
sources:
  - type: blog
    title: "Accelerating science's simulation engines with Gemini 4"
    url: "https://antigravity.google/blog/accelerating-simulation-engines-with-gemini/"
    author: "Yoel Sevi, Lewis Conway, Michael V. LeVine"
    publication: "Google Antigravity Blog"
  - type: blog
    title: "How Gemini 4 is helping scientists accelerate their research"
    url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-4-accelerating-science/"
    author: "Google DeepMind Science team"
    publication: "Google"
  - type: other
    title: "Gemini 4 Got 63 PRs Merged Into Science Code. One Library Said No"
    url: "https://developerscodex.com/gemini-4-science-code-prs/"
    author: "DC Team"
    publication: "Developers Codex"
  - type: other
    title: "Optimize PairSW and PairSWOMP three-body loops by caching per-neighbor radial terms (LAMMPS PR #5275)"
    url: "https://github.com/lammps/lammps/pull/5275"
    publication: "GitHub"
  - type: x
    url: "https://x.com/yoelxq/status/2132896031725457840"
    name: "Yoel Sevi"
    handle: yoelxq
    text: "Open-source simulation software like CP2K, LAMMPS, and xTB sits behind almost every new drug or material."
    posted: "2026-12-15"
  - type: x
    url: "https://x.com/pushmeet/status/2132980462540726387"
    name: "Pushmeet Kohli"
    handle: pushmeet
    text: "Gemini powered acceleration of scientific tools."
    posted: "2026-12-15"
people:
  - name: Yoel Sevi
    handle: yoelxq
    why: "Google DeepMind science PM and lead author of the report on Gemini speed-ups merged into nine open-source simulation engines."
  - name: Pushmeet Kohli
    handle: pushmeet
    why: "Leads Google DeepMind's science work and shared the Gemini results on simulators and enzymes."
---

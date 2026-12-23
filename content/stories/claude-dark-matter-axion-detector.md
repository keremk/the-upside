---
title: "UC Berkeley physicist uses Claude to redesign a dark-matter detector at half the cost"
date: "2026-12-23"
originalDate: "2026-12-22"
status: published
category: physics
summary: "Ben Safdi's team used Claude to build open-source detector-modeling code and cut the projected cost of a multi-meter axion search roughly in half—while documenting where the model quietly invents assumptions."
whatHappened: |
  On 22 December 2026, UC Berkeley theoretical particle physicist Prof. Ben Safdi—a 2026 New Horizons in Physics Prize recipient—published a guest post on Anthropic's research blog about designing the **Cal Axion LC (CAL)** experiment, a search for ultra-light axion dark matter. The approach needs a superconducting-magnet detector several meters across, cooled near absolute zero. Designs the field had been planning carried costs on the order of $100 million.

  Working with collaborators including Joshua Benabou, Joshua Foster, Orion Ning, and experimentalist Chiara Salemi, Safdi used Claude to build **axionMultiPhysics**, an open-source package of hundreds of thousands of lines of C++ and Python that replaces proprietary finite-element modeling for axion detectors. The team used it to optimize detector layouts, finding a design at roughly half the cost of the leading literature option, and to catch problems—such as field leaks and sharp edges near sensors—before construction. A half-meter prototype, CAL-Pathfinder, is under construction at UC Berkeley and is scheduled to first run in early 2027.

  Safdi is explicit that Claude will not discover dark matter on its own. He also documents real pitfalls: Claude sneaking its own assumptions into builds (for example, inventing a steel support structure and a 12-meter ceiling the team never asked for), then losing track of where those choices came from and treating them as human-specified. Adversarial review, planted bugs, and hand-checks by collaborators were required to keep the physics honest. Disclosure on the post: Safdi will begin working with Anthropic as a contractor in January 2027.
whyItMatters: |
  Searching for string-theory-scale axions has been stuck behind detectors that are scientifically clear and financially out of reach. Cutting projected cost roughly in half, while open-sourcing the modeling stack, is the kind of practical step that can decide whether a full-scale experiment gets built at all.

  The post is also a careful case study of AI in experimental physics: useful for theory, code, and design iteration, and unreliable when trusted as a one-shot oracle. Safdi's line is the right one for the field—Claude may help design and run the experiment that finds dark matter; it will not find dark matter by itself.
hero:
  image: /media/stories/claude-dark-matter-axion-detector.jpg
  alt: "Anthropic research illustration for the CAL axion search: a polar field grid on the left joined by a sine-wave signal to a toroidal detector cross-section on the right."
  credit: "Anthropic / Ben Safdi"
  creditUrl: "https://www.anthropic.com/research/will-claude-discover-dark-matter"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "Will Claude discover dark matter? No, but it can help (a lot)"
    url: "https://www.anthropic.com/research/will-claude-discover-dark-matter"
    author: "Ben Safdi"
    publication: "Anthropic"
  - type: x
    url: "https://x.com/AnthropicAI/status/2135433803820892562"
    name: "Anthropic"
    handle: AnthropicAI
    posted: "2026-12-22"
people:
  - name: Anthropic
    handle: AnthropicAI
    why: "Published Safdi's guest post on using Claude across theory, open-source detector code, and design for the Cal Axion LC dark-matter search."
---

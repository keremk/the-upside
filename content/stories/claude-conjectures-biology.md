---
title: "Claude agents combed public DNA data and proposed hundreds of new biology ideas for scientists to test"
date: "2026-12-18"
originalDate: "2026-12-17"
status: published
category: biology
summary: "Anthropic's molecular biology team set thousands of Claude agents loose on public genome data with one instruction: find anything strange. The result is Claude Conjectures, an open catalog of several hundred ideas, from genetic codes read eight letters at a time to a new family of DNA-cutting enzymes, with up to $100 million in grants for labs to test them."
whatHappened: |
  On 17 December 2026, Anthropic opened Claude Conjectures, a catalog of biological ideas that teams of Claude agents produced while searching public data on genomes, proteins and protein structures over the past two months. The agents were usually given only high-level guidance, to look for "anything that looks novel, unusual, or unprecedented that would, if true, change our understanding of biology or provide us with a lead for a new tool." They organized themselves, critiqued each other's leads and checked them against the scientific literature. From millions of raw leads, Anthropic says, the agents flagged tens of thousands of candidate discoveries, and its scientists narrowed these to several hundred conjectures.

  Anthropic uses "conjecture" for a claim backed by strong computational evidence but not yet confirmed by experiment. The catalog includes:
  - genetic codes that appear to be read four, eight or even 16 letters at a time, instead of the usual three;
  - a previously overlooked gene that is active in the human brain;
  - naturally occurring gene editors that could potentially become tools for medicine, with about 60 conjectures listed under "Nature's gene editors";
  - a form of RNA splicing in human cells that might play a part in some autoimmune diseases that follow viral infections;
  - an overlooked group of genes, often present in hundreds or thousands of copies, that might be a new family of smell receptors in sharks.

  Anthropic has started testing some conjectures in its own lab. Its technical paper, "Scaling agentic discovery reveals anomalous biological phenomena", reports experimental support for four: a new family of RNA-guided enzymes that cut DNA, which the team named FRIDGE; the likely role of a bacterial enzyme that has puzzled scientists for 50 years; a DNA-cutting enzyme in corals; and what might be the first described "self-splicing" proteins in animals. Anthropic CEO Dario Amodei wrote that the team "experimentally validated" FRIDGE in two weeks after the agents described it, and added that "we don't yet know if this will be a useful tool".

  Alongside the catalog, Anthropic is offering up to $100 million in grants and Claude credits so outside scientists can test the conjectures. Amy Herbert, an evolutionary developmental biologist at the University of Chicago, is already designing probes to see whether the candidate receptors are active in sharks' noses, with Anthropic funding. The team is also releasing VIA-align, an open-source tool for comparing protein shapes that Claude developed with the team, and a public version of its protein and DNA database as a connector for Claude.
whyItMatters: |
  Until now, AI in biology has mostly answered questions that scientists posed. Here, agents went looking for questions of their own in data that already existed, and came back with ideas specific enough for labs to test. Michael Fischbach of Stanford University said the conjectures "challenge" the common skepticism that AI "can't generate new ideas". It adds to the run of AI biology on this site, from [AlphaFold Kinome maps the wiring inside our cells](/stories/alphafold-kinome) to [AI designs peptides that hit two drug targets at once and beat nature's own](/stories/oridtp-dual-target-peptides).

  Most of the conjectures are untested. Nature reports that the handful tested so far were checked in biochemical experiments, and none has been confirmed in a living organism. Anthropic itself says some will prove false and others may already be known. Some researchers also worry that the company is handing academic labs the slow, expensive job of sorting real discoveries from dead ends.
hero:
  image: /media/stories/claude-conjectures-biology.jpg
  alt: "Illustration from Anthropic's Claude Conjectures announcement: in DNA from a soil virus, drawn as stars, eight letters interrupt a gene that is read in threes. Below, a tRNA with two anticodon arms, which Claude conjectures may read all eight letters as one amino acid, glycine."
  credit: "Anthropic, Claude Conjectures"
  creditUrl: "https://www.anthropic.com/conjectures"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "Claude Conjectures"
    url: "https://www.anthropic.com/conjectures"
    author: "Anthropic"
    publication: "Anthropic"
  - type: paper
    title: "Scaling agentic discovery reveals anomalous biological phenomena"
    url: "https://www.anthropic.com/document/scaling-agentic-discovery-reveals-anomalous-biological-phenomena"
    author: "Peter H. Yoon, Jonah Kallenbach, Tianyi Peng, Raul S. Molina and colleagues"
    publication: "Anthropic"
  - type: other
    title: "Anthropic releases hundreds of AI biology 'conjectures' — and offers $100 million for testing them"
    url: "https://www.nature.com/articles/d41586-026-04156-y"
    author: "Elie Dolgin"
    publication: "Nature"
  - type: x
    url: "https://x.com/AnthropicAI/status/2133613460378243115"
    name: "Anthropic"
    handle: AnthropicAI
    text: "We've worked with Claude to produce tens of thousands of candidate discoveries in molecular biology. We're now sharing the first several hundred of these Claude Conjectures—and providing up to $100m in grant funding for scientists to test them."
    posted: "2026-12-17"
  - type: x
    url: "https://x.com/darioamodei/status/2133656852638634030"
    name: "Dario Amodei"
    handle: darioamodei
    posted: "2026-12-17"
people:
  - name: Anthropic
    handle: AnthropicAI
    why: "Anthropic's research account, which announced the Claude Conjectures catalog of several hundred AI-generated biology ideas on 17 December 2026."
  - name: Dario Amodei
    handle: darioamodei
    why: "Anthropic's CEO, a former biologist, who described the Conjectures project as an experiment in working with the scientific community and the lab test of the FRIDGE enzymes."
---

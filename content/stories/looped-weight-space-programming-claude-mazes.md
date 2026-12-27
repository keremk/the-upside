---
title: "Claude writes a 19,936-weight transformer by hand, and it solves every hard maze"
date: "2026-12-27"
originalDate: "2026-11-23"
status: published
category: computer-science
summary: "MBZUAI researchers asked Claude Opus 5.5 to solve hard mazes and it managed 26%. Asked instead to set the weights of a tiny looping transformer, it produced one that solves 100%, in 39 minutes for about $19, with no training."
whatHappened: |
  Researchers at the Mohamed bin Zayed University of Artificial Intelligence (MBZUAI) gave Claude Opus 5.5 hard 30×30 mazes from the Maze-Hard benchmark, where the shortest path runs longer than 110 steps. Claude solved only **26%** of them. So they asked it for something different: a transformer that solves the mazes. In one Claude Code session, Claude set all **19,936 weights** of a small transformer itself, with no training. It finished **39 minutes** after receiving the task, at a cost of about **$19**. That transformer solves **100%** of the test mazes.

  The trick is the loop. The transformer is a single block that runs over and over, each pass pushing a shortest-path search one step further, so a bigger maze needs more passes rather than more weights. The same weights solve 100% of mazes the team generated at 60×60 and 100×100, even though Claude only checked mazes up to 45×45. Capped at 1,000 weights, a fresh session wrote a maze transformer with just **928**. The team reports that trained models such as LDT and EBR use about 1,900× more weights without reaching 100%.

  Gradient descent did not find these weights in their runs: when the team reset Claude's transformer to random weights and trained it on the same 1,000 training mazes, every run solved **0%** of the test mazes. The best model trained by gradient descent on one H200 GPU, EBR, reached 93.5%.

  Claude repeated the approach, which the team calls *looped weight-space programming*, on eight more tasks. On Sudoku-Extreme its transformer solved every one of the **141,040** test puzzles. On the Tower of Hanoi, one block of 3,686 weights loops more than 2 million times to play all **1,048,575** moves of the 20-disk puzzle without a mistake. On GraphWalks it reads prompts of up to 1 million tokens and scores 100%, against 66.8% for Claude Opus 5.5 answering in text.

  The weights, code and the exact prompts are released under the MIT license, and there is an in-browser maze demo. The results are the researchers' own; the tasks are well-known puzzles, not open-ended real-world problems.
whyItMatters: |
  Neural networks are almost always trained by gradient descent on data. Here a language model instead writes down the numbers inside a tiny network directly, and the result is a small, exact algorithm that generalises to much larger inputs than it was checked on. It builds on MIT CSAIL's earlier "Weight-Space Programming" work, and it sits alongside the looped-transformer idea in [Z.ai's GLM-5.4](/stories/zai-glm-5-4-open-loop-transformer).

  For a mainstream reader the surprise is simple: a model that fails a puzzle can still build a tiny specialist that never fails it, cheaply, and anyone can download the weights and run them.
hero:
  image: /media/stories/looped-weight-space-programming-claude-mazes.png
  alt: "Two panels from the Looped Weight-Space Programming project: on the left, Claude asked to solve a maze itself solves 26% of test mazes; on the right, Claude sets the weights of a small looping transformer that solves 100%."
  credit: "MBZUAI Oryx Lab, Looped Weight-Space Programming"
  creditUrl: "https://mbzuai-oryx.github.io/LoopedWSP/"
  kind: photo
  fit: contain
  focus: center
sources:
  - type: blog
    title: "Looped Weight-Space Programming: LLM-Written Transformers for Long Algorithmic Reasoning"
    url: "https://mbzuai-oryx.github.io/LoopedWSP/"
    author: "Abdelrahman Elsayed, Ahmed Heakl, Abdelrahman Shaker, Fahad Khan, Salman Khan"
    publication: "MBZUAI"
  - type: paper
    title: "Looped Weight-Space Programming: LLM-Written Transformers for Long Algorithmic Reasoning"
    url: "https://arxiv.org/abs/2612.41432"
    author: "Abdelrahman Elsayed, Ahmed Heakl, Abdelrahman Shaker, Fahad Khan, Salman Khan"
    publication: "arXiv"
  - type: other
    title: "mbzuai-oryx/LoopedWSP"
    url: "https://github.com/mbzuai-oryx/LoopedWSP"
    author: "MBZUAI Oryx Lab"
    publication: "GitHub"
  - type: x
    url: "https://x.com/AhmedHeaklAI/status/2124934683880304882"
    name: "Ahmed Heakl"
    handle: AhmedHeaklAI
    text: "Today we introduce Looped Weight-Space Programming.\n\nWe gave Claude Opus 5.5 a set of really hard mazes, 30×30 grids where the shortest path is over 110 steps long. It solved only 26% of them."
    posted: "2026-11-23"
people:
  - name: Ahmed Heakl
    handle: AhmedHeaklAI
    why: "MBZUAI PhD student and co-lead author of Looped Weight-Space Programming, where Claude wrote the weights of tiny looping transformers that solve mazes, Sudoku and Tower of Hanoi."
---

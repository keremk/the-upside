---
title: "GPT-Ada builds a poker bot stronger than a PhD’s years of work"
date: "2026-12-22"
originalDate: "2026-12-21"
status: published
category: computer-science
summary: "Noam Brown says GPT-Ada, in OpenAI’s Voyager program, built in a weekend the strongest heads-up no-limit Texas hold’em bot he knows of—and revived a bet-sizing research idea he had written off."
whatHappened: |
  Noam Brown (@polynoamial), who built the poker AIs Libratus and Pluribus, posted that **GPT-Ada**—the first model in OpenAI’s [Voyager](/stories/openai-voyager-gpt-ada) program—made a better heads-up no-limit Texas hold’em bot in a weekend than he produced in about six years of PhD research. He gave the model about **48 hours** and no guidance on how to approach the problem. As far as he knows, the result is the strongest bot yet for that form of poker.

  For the past year, Brown has used poker-bot building as a go-to eval. In January, GPT-5.2 and Opus 4.5 could not even make river solvers on their own. In September, GPT-6 Astra could make river solvers but still could not make a half-decent full bot. GPT-Ada is the first to succeed.

  Over **50,000** hands, the bot Brown names **Tidal7c** beat GTO Wizard v2 by **2.1 bb/100** (95% CI [+0.2, +3.9]). A second bot, **H6**, built from scratch in a 48-hour window, beat Tidal7c by **0.2 bb/100**. A stripped-down CPU policy network that imitates H6 (**H6-Policy**) beat GTO Wizard v3 by **1.3 bb/100**. Brown says neither bot had access to GTO Wizard during development.

  What surprised him most was original research. No-limit bots usually consider only a handful of bet sizes so the game stays solvable. Brown had investigated automatic bet-size choice years ago and written the idea off. GPT-Ada used gradients from the value network—how expected winnings change as the bet size changes—to optimize which sizes to consider while converging on bet, call, or fold probabilities. Brown says he never suggested that direction; he only asked for the world’s best poker bot in 48 hours. He plans to open-source an equally strong bot from his personal account.
whyItMatters: |
  Poker has long been a hard test of imperfect-information game solving. A frontier model that both ships a top bot and invents a research trick Brown had abandoned is a concrete step toward AI that does AI research, not only follows a recipe. Brown puts today’s research ability where language models’ math skills were early in the year, and thinks AI research may follow a similar trajectory.

  The numbers and history are Brown’s account, with confidence intervals he published. GTO Wizard later updated from v2 to v3. This sits next to the broader [Voyager / GPT-Ada roundup](/stories/openai-voyager-gpt-ada) on this site.
hero:
  image: /media/stories/gpt-ada-poker-bot.jpg
  alt: "Chart from Noam Brown’s post: cumulative winnings of OpenAI’s poker bot versus GTO Wizard v2 over 50,000 hands at $50/$100 blinds, climbing to about $105,000."
  credit: "Noam Brown on X"
  creditUrl: "https://x.com/polynoamial/status/2135017304492564807"
  kind: photo
  focus: center
  fit: contain
sources:
  - type: x
    url: "https://x.com/polynoamial/status/2135017304492564807"
    name: "Noam Brown"
    handle: polynoamial
    text: "I spent 6 years of my PhD researching how to make superhuman poker bots. GPT-Ada, the model in the @OpenAI Voyager program, made a better one in a weekend. Along the way, it figured out how to make a research idea work that I’d pretty much written off."
    posted: "2026-12-21"
  - type: other
    title: "OpenAI's GPT-Ada solves a research problem that stumped an expert for years"
    url: "https://the-decoder.com/openais-gpt-ada-solves-a-research-problem-that-stumped-an-expert-for-years/"
    author: "Matthias Bastian"
    publication: "THE DECODER"
  - type: blog
    title: "Introducing OpenAI Voyager"
    url: "https://openai.com/index/voyager/"
    author: "OpenAI"
    publication: "OpenAI"
people:
  - name: Noam Brown
    handle: polynoamial
    why: "Creator of Libratus and Pluribus; posted the GPT-Ada poker-bot eval, the 2.1 bb/100 result, and the bet-sizing research the model revived."
---

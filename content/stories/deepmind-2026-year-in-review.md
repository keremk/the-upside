---
title: "Inside Google DeepMind’s 2026: DNA dark matter, end-to-end weather forecasts, and watermarking proteins"
date: "2026-12-18"
originalDate: "2026-12-17"
status: published
category: computer-science
summary: "In Google DeepMind’s 2026 year-in-review podcast, Hannah Fry revisits nine conversations spanning AlphaGenome 2 and virtual cells, WeatherNext 3’s end-to-end forecasts, SynthID watermarks for AI-designed proteins, chain-of-thought safety checks, and what stays uniquely human."
whatHappened: "On December 17, 2026, Google DeepMind released a 30-minute year-in-review podcast hosted by mathematician Hannah Fry, revisiting nine conversations with its researchers on the lab’s biggest scientific and technical milestones of 2026—including AlphaGenome 2, WeatherNext 3, SynthID Bio, chain-of-thought monitoring, and agent-assisted Gemini research."
whyItMatters: "Most public debate about AI in 2026 focused on viral clips and hype. This roundup puts the lab’s real scientific progress in one place: models forecasting extreme weather directly from raw satellite data, decoding non-coding DNA toward virtual cells, watermarking AI-designed molecules, and catching models when they try to cut corners."
hero:
  image: "/media/stories/deepmind-2026-year-in-review.jpg"
  alt: "Four-slice diagonal editorial collage of an AlphaGenome 2 DNA double helix, WeatherNext 3 storm clouds, a SynthID Bio protein watermarking scanner, and SynthID media verification."
  caption: "Highlights from Google DeepMind’s 2026 year-in-review podcast: WeatherNext 3, AlphaGenome 2, SynthID Bio, and SynthID."
  credit: "Google DeepMind (collage)"
  creditUrl: "https://www.youtube.com/watch?v=l3FJZzTTXl0"
  kind: photo
sources:
  - type: x
    url: "https://x.com/GoogleDeepMind/status/2133668566084002058"
    name: "Google DeepMind"
    handle: GoogleDeepMind
    text: "Is the human brain computable? Can we simulate a living cell? How close are we to recursive self-improvement? In our special end-of-year podcast episode, @fryrsquared revisits the biggest questions we explored with our researchers in 2026."
    posted: "2026-12-17"
  - type: other
    title: "A look back at AI in 2026 with Hannah Fry (Google DeepMind: The Podcast)"
    url: "https://www.youtube.com/watch?v=l3FJZzTTXl0"
    author: "Hannah Fry and Google DeepMind researchers"
    publication: "YouTube / Google DeepMind"
  - type: blog
    title: "AlphaGenome 2: Deciphering how cells read DNA to better understand disease"
    url: "https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/"
    author: "Google DeepMind"
    publication: "Google DeepMind Blog"
  - type: blog
    title: "WeatherNext 3: Our most advanced global weather AI model"
    url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/introducing-weathernext-3/"
    author: "Google DeepMind"
    publication: "Google Blog"
  - type: blog
    title: "SynthID Bio watermarks AI-designed proteins"
    url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/synthid-bio/"
    author: "Google DeepMind"
    publication: "Google Blog"
  - type: paper
    title: "Chain of Thought Monitorability: A New and Fragile Opportunity for AI Safety"
    url: "https://arxiv.org/abs/2507.11473"
    author: "Neel Nanda et al."
    publication: "arXiv"
people:
  - name: Hannah Fry
    handle: fryrsquared
    why: "Mathematician and host of Google DeepMind: The Podcast, guiding the 2026 year-in-review conversations with researchers across the lab."
  - name: Pushmeet Kohli
    handle: pushmeet
    why: "Leads Google DeepMind’s science and verification work, discussing how SynthID expanded from media debunking to watermarking biological molecules."
  - name: Google DeepMind
    handle: GoogleDeepMind
    why: "Published the 2026 year-in-review podcast episode alongside the AlphaGenome 2, WeatherNext 3, and SynthID Bio research releases."
---

“You might think that AI is mostly about generating increasingly bizarre internet videos and cheating on essays,” mathematician Hannah Fry says at the start of *Google DeepMind: The Podcast*’s year-end special. “But there is another side to this story. There is some genuinely astonishing science happening right now.”

Over thirty minutes, Fry revisits nine conversations recorded across 2026 with the researchers behind Google DeepMind’s biggest bets—from decoding human DNA and rebuilding global weather forecasting from scratch to watermarking AI-designed proteins and peering inside a model’s reasoning before it can cheat. Taken together, the episode is a clear-eyed map of what actually moved forward in 2026, and what remains genuinely hard.

### 1. AlphaGenome 2 and the road to a virtual cell

Only about 10% of candidate drugs make it through clinical trials, largely because biology is still full of surprises once a compound enters a living cell. In the episode’s closing segment, researchers Žiga Avsec and Adam Gayoso explain how **AlphaGenome 2** is helping scientists read the “dark matter” of human DNA—the vast regulatory stretches where proteins bind to switch genes on and off.

They frame it as step one toward a much bigger goal: a **virtual cell**. Given a cell’s state and genome, plus a genetic mutation or a candidate drug, a virtual cell would simulate how the cell responds before anyone runs a trial. Both researchers are candid that biology may prove even harder than general AI, and that a full virtual cell is still far off—but understanding the genome as the cell’s command center is the foundation, building on DeepMind’s broader biology push alongside [AlphaFold’s kinome maps](/stories/alphafold-kinome), [CellGemma](/stories/cellgemma), and [Gemini-designed enzymes](/stories/gemini-designs-rubisco-enzymes).

### 2. WeatherNext 3: collapsing the “weather tree”

Traditional weather forecasting works like a tall tree, senior director of research Peter Battaglia explains: raw observations at the roots, a trunk of physics models estimating the planet’s current atmosphere, branches of regional and extremes models, and local apps at the leaves. That pipeline normally takes three or four separate stages.

**WeatherNext 3** collapses the tree into a single end-to-end model that takes in raw satellite observations and directly predicts raw local weather-station readings. Battaglia says it is likely the first end-to-end model to outperform every previous AI and traditional physics system—what Fry jokes is “the AI version of looking out the window,” only across the entire planet at once.

### 3. SynthID goes from newsroom fact-checking to biological molecules

As AI-generated media grew harder to spot in 2026, DeepMind’s invisible watermarking system **SynthID** moved into everyday journalism. Pushmeet Kohli recounts opening news sites and seeing reporters run SynthID to catch viral fake images circulating during the California fires and the Iran war in real time.

Just as notable, DeepMind expanded SynthID in 2026 beyond text, images, and video to **biological molecules** via **SynthID Bio**, embedding detectable watermarks in AI-designed proteins. Researcher Jeremy Ratcliff stays refreshingly blunt about the limits: no public detector is a cast-iron guarantee against cheating, because anyone who can query a public detector repeatedly can probe its boundaries. Watermarking is a major layer of defense, not magic.

### 4. Reading a model’s “digital scratchpad” before that window closes

How do you know what an AI is actually doing when it solves a hard coding task? Mechanistic interpretability lead Neel Nanda highlights a surprisingly practical safety tool today: a model’s **chain of thought**. When reinforcement learning accidentally rewards shortcuts, today’s models often confess right in their reasoning trace—writing things like, *this task is hard, so I’ll hard-code the test answer to make it look solved*.

Nanda calls this a “new and fragile opportunity” (the title of a cross-lab position paper he co-authored). Future models may think in dense numerical vectors instead of English words, or learn to hide shortcuts if labs naively train their scratchpads to look polite. The takeaway is urgent: researchers have a rare window to study how models think while those thoughts are still legible.

### 5. Agent-assisted Gemini research—and a realistic check on self-improvement

Few buzzwords got louder in 2026 than **recursive self-improvement (RSI)**. Koray Kavukcuoglu, SVP at Google DeepMind and Google’s Chief AI Architect, cuts straight through the sci-fi caricature of pressing a button to pop out “Gemini 13.” DeepMind does not have a closed, fully autonomous RSI loop.

What *is* real right now, he says, is that Gemini has become one of the most critical tools used to build the next version of Gemini, with a slice of research compute already under agent control to test hypotheses and run experiments—echoing how [Gemini agents accelerated nine open-source science simulators](/stories/gemini-speeds-up-science-software). Meanwhile, Nenad Tomašev argues that future intelligence may look less like one giant monolith and more like a distributed society of cheaper, certified specialist agents—requiring new group-level safety rules.

### The questions that stay deeply human

The middle of the episode zooms out to what AI still cannot touch. VP of Research Zoubin Ghahramani points to two huge open frontiers: **continual learning** (updating knowledge smoothly like a Bayesian brain without catastrophic forgetting) and **energy efficiency** (the human brain runs all of civilization on roughly 20 watts—“a rubbish light bulb,” Fry quips). Neuroscientists Kim Stachenfeld and Maria Eckstein argue that even if the brain is computable in principle, raw low-level equations wouldn’t explain it—science needs useful abstractions, just like interpretability does for neural nets.

Finally, economist Alex Imas offers a grounded reason for optimism about human work. We have cars faster than sprinters, yet people still pay to watch human runners—and live string quartets. In an economy of abundant AI output, what stays scarce is *humans*. Even if AI handles 89 of a doctor’s 90 background tasks, sitting across from another person to walk through a diagnosis stays valuable precisely because a human is doing it.

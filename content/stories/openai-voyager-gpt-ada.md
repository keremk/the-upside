---
title: "OpenAI Voyager puts GPT-Ada on many frontiers"
date: "2026-12-21"
status: published
category: models
summary: "OpenAI’s Voyager program opens GPT-Ada to select partners. Early results span chips, GPUs, games, robots, engineering, forecasts, and a safe-Rust JavaScript engine built and open-sourced in two days."
whatHappened: |
  On 21 December 2026, OpenAI launched **Voyager**, a partner program that gives select companies and research organizations earlier and custom access to frontier models. Learnings from those partnerships are meant to fold into the models OpenAI makes public. The first model in the program is **GPT-Ada**, available to Voyager partners in Codex, through the OpenAI API, and on partner platforms. OpenAI named it after Ada Lovelace.

  ### Chip design and faster GPUs

  OpenAI asked GPT-Ada to design a high-performance 64-bit RISC-V CPU core from a written specification. At maximum reasoning effort, 90% of designs met the checks, and in simulation the core boots Linux and passes a memory test. Passing designs averaged an estimated **5.0×** the throughput of a reference out-of-order core, against **2.1×** for GPT-6.3 Astra. On SemiAnalysis’s GDPx chip-design score, GPT-Ada reached **37.1** in persistent mode, more than twice Claude Fable 5.2’s **15.6**.

  On software that already runs on GPUs, a team of agents using GPT-Ada raised throughput for GPT-6.3 Astra in Codex by **more than 30%** at comparable latency. SemiAnalysis-validated benchmarks suggest GPT-Ada’s kernel work could cut a **$100 million** hardware bill for the same traffic down to as little as **$28 million**. On AMD Instinct MI355X hardware, model-written code beat the best public Nvidia GB300 NVL72 implementation of Moonshot’s Kimi K3.1-Pro on a per-dollar basis.

  ### 3D animation and games

  From a written description, a Voyager candidate model built an editable Blender rally-car scene on a wet forest road: tire-road physics checked **480 times a second**, reflections in puddles and on a driver’s visor, and **12** audio tracks written in code. Because the scene is editable, weather can change without rebuilding everything else.

  In about two weeks, OpenAI also built two playable Unreal Engine games with GPT-Ada. Working with filmmakers at **Native Foreign** and **Amersia**, a small team turned the world of the upcoming animated film *CRITTERZ* into *CRITTERZ Island*. Separately, an OpenAI team built *Bite Size Town* from scratch in Unreal Engine 5.9, drawing on guidance from specialists at Epic Games: players start tiny enough to bite objects and grow until a house fits between their jaws.

  Higgsfield reported GPT-Ada debuting at **#1** on its Code-to-Video Arena with a score of **1325** and an **89.1%** win rate, topping all three categories and five criteria. In another post, the company said its creative engineering team fed an anime made in Higgsfield Anime Studio to GPT-Ada, which then built a playable Unreal 3D world in **7 hours**.

  ### Robotics

  On OpenAI’s internal suite of **50** real and simulated robot tasks—from opening a padlock with a key to sorting blocks on a moving belt—GPT-Ada outperformed earlier OpenAI models. In one lab run, after lifting a tilted vase from a 3D printer, the model raised the robot’s free hand to get a wrist-camera view, then straightened the vase and set it down. In another, a researcher coached a robot through Tchaikovsky’s *Dance of the Sugar Plum Fairy*; in one passage it went from missing **12 of 59** notes to playing **59 of 59** in under **20 minutes**, testing hand movements in simulation between takes.

  ### Engineering and forecasting

  A Voyager candidate working with Mazda found a design that cut CX-5 **simulated** drag by **9.3%**. On Diode Computers’ PCB Gym, GPT-Ada took the top score—more than double other frontier models—on the hardest placement and routing problems. OpenAI also showed a full laptop CAD design assembled in one 3D model. On **824** ForecastBench questions from rounds after the models’ knowledge cutoffs, a Voyager candidate cut forecast error by **14.5%** versus the consensus of prediction markets and forecasting communities (Brier score).

  ### Open-source software: `jillclimb`

  In two days, a Codex engineer steered a fleet of about **70** GPT-Ada agents for more than **3,000** cumulative agent-hours to build **jillclimb**, a JavaScript engine written in safe Rust without the standard library or external dependencies. The engineer used **2,130** words across **88** messages to reach a greater than **98%** pass rate on **99,162** selected tests; agents wrote more than **375,000** non-empty lines of code and tests. OpenAI open-sourced the engine on GitHub.

  The two physics preprints that also arrived with GPT-Ada—an M-theory accelerating-universe construction and a Hamiltonian lattice path toward the Standard Model—are covered separately in [GPT-Ada helps physicists model cosmic acceleration and a Standard Model movie](/stories/gpt-ada-physics).
whyItMatters: |
  Voyager is OpenAI’s bet that frontier models get better when they are used on hard, real projects outside the lab, and that those gains should eventually reach everyone. The first wave is not a single trick: the same release shows measurable jumps in silicon design, GPU software, playable 3D worlds, robot control, physical engineering, forecasting, and a production-minded open-source runtime.

  Partners and OpenAI itself report the numbers above. Several demos are simulations, research-preview games, or company-run benchmarks; the maze of caveats lives there, not in the headline. What is new is the breadth of finished-looking work from one model family in one announcement.
hero:
  image: "/media/stories/openai-voyager-gpt-ada.jpg"
  alt: "First-person Blender render from OpenAI’s Voyager page: a helmeted rally driver on a wet forest road, with rain on the windshield and reflections on the asphalt."
  credit: "OpenAI"
  creditUrl: "https://openai.com/index/voyager/"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "Introducing OpenAI Voyager"
    url: "https://openai.com/index/voyager/"
    author: "OpenAI"
    publication: "OpenAI"
  - type: blog
    title: "The next generation of game development"
    url: "https://openai.com/index/next-generation-game-development/"
    author: "OpenAI"
    publication: "OpenAI"
  - type: other
    title: "openai/jillclimb"
    url: "https://github.com/openai/jillclimb"
    author: "OpenAI"
    publication: "GitHub"
  - type: x
    url: "https://x.com/OpenAI/status/2135014448427565210"
    name: "OpenAI"
    handle: OpenAI
    text: "We are extending the frontier of AI beyond our lab with a new program, OpenAI Voyager, giving companies and researchers access to the next major leaps in AI capabilities to solve longstanding problems and achieve previously impossible results.\n\nThe first model in this program is GPT-Ada."
    posted: "2026-12-21"
  - type: x
    url: "https://x.com/higgsfield_ai/status/2135022621385441312"
    name: "Higgsfield AI"
    handle: higgsfield_ai
    text: "GPT-Ada debuts at #1 in Higgsfield Arena: Code to Video (LLM)\n\nThe first model in OpenAI Voyager, a new program for OpenAI's most capable models.\n\n> Score: 1325\n> Win rate: 89.1%\n> #1 in all three categories\n> #1 on all five criteria"
    posted: "2026-12-21"
  - type: x
    url: "https://x.com/higgsfield_ai/status/2135044268607815852"
    name: "Higgsfield AI"
    handle: higgsfield_ai
    text: "Higgsfield creative engineering team one-shotted this open-world action game with GPT-Ada.\n\nUnreal Engine + Higgsfield Plugin for assets + Higgsfield GPU for render.\n\nAfter 40B+ tokens spent on testing, GPT-Ada is hands down the best model we’ve tested for creative work."
    posted: "2026-12-21"
  - type: x
    url: "https://x.com/higgsfield_ai/status/2135049250065334580"
    name: "Higgsfield AI"
    handle: higgsfield_ai
    text: "GPT-Ada + Higgsfield Anime Studio + Unreal Engine = AAA anime game.\n\nFirst we generated an anime with @higgsfield Anime Studio, then fed it to GPT-Ada. It then used Unreal Engine to make a playable 3D world from it.\n\n7 hours from start to finish."
    posted: "2026-12-21"
  - type: x
    url: "https://x.com/gdb/status/2135039666764259504"
    name: "Greg Brockman"
    handle: gdb
    text: "GPT-Ada and other internal models represent a leap in AI capability.\n\nAI is unlocking scientific discovery and new kinds of invention. We want to work with companies and researchers across diverse industries to explore the possibilities and solve their most important problems.\n\nWe will use what we learn from this program to advance the models we make available to everyone as quickly and safely as we can."
    posted: "2026-12-21"
  - type: x
    url: "https://x.com/Xingyu2017/status/2135042499773366338"
    name: "Xingyu Lin"
    handle: Xingyu2017
    text: "GPT-Ada is impressive at manipulation, and it’s getting faster, too. A new era of robotics deployment and products is coming as we unlock these research capabilities!"
    posted: "2026-12-21"
people:
  - name: OpenAI
    handle: OpenAI
    why: "Published the Voyager program announcement, the GPT-Ada results across domains, and the linked game-development write-up."
  - name: Greg Brockman
    handle: gdb
    why: "OpenAI president who framed Voyager as a way to put frontier models on partners’ hardest problems and fold the learnings into public models."
  - name: Higgsfield AI
    handle: higgsfield_ai
    why: "Posted GPT-Ada’s Code-to-Video Arena debut scores and the seven-hour anime-to-Unreal playable-world demo."
  - name: Xingyu Lin
    handle: Xingyu2017
    why: "OpenAI robotics researcher who highlighted GPT-Ada’s manipulation gains on the day of the Voyager launch."
---

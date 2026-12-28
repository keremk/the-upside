---
title: "StateFlow keeps a generated world moving while the camera looks away"
date: "2026-12-28"
originalDate: "2026-12-18"
status: published
category: filmmaking
summary: "A video world model from the University of Hong Kong and Adobe Research remembers that time passes off screen: look away from a filling beaker, look back, and the water has risen. Code and base weights are out."
whatHappened: |
  Most video world models treat a scene as if it were frozen. Turn the camera away and back, and a moving object may be stuck in place, reset, or gone. **StateFlow**, posted on 18 December 2026 by Sihui Ji (`@zjuJish`) of the University of Hong Kong with researchers at Adobe Research, tries to keep the world evolving out of sight.

  The model stores past frames tagged with both the camera position and the time they were made, and picks a handful that cover the scene across space and time. That way it knows how long it has been since it last saw something. Training happens in two stages: first on ordinary videos with an unrelated clip spliced into the middle to imitate looking away, then on about **600,000** clips built around camera moves that leave and return.

  In one demo, water pours into a beaker while the camera looks away twice over 30 seconds. Seven other models froze the level, lost the beaker or brought back a different one. StateFlow returned to a level that had kept rising. The authors report the best average score on their own benchmark and on the public WRBench.

  Code and the base model weights are released. The dataset, the benchmark and the faster distilled weights are still to come.
whyItMatters: |
  For filmmakers and game makers, a generated world is only useful if it behaves consistently from shot to shot. Remembering that events continue off screen is a basic part of that.

  StateFlow is a research model built on Tencent's HY-World 1.5. The paper's videos are 576 × 320 pixels, and the comparisons are the authors' own. See also [World2Code](/stories/world2code-video-to-playable-world), which handles persistence by keeping the world as code.
hero:
  image: /media/stories/stateflow-out-of-sight-video-world.jpg
  alt: "Two rows of video frames showing a red balloon rising and a kitten moving while the camera looks away and returns, with curves tracking each subject's progress."
  credit: "Ji et al., StateFlow, arXiv:2612.31529"
  creditUrl: "https://arxiv.org/abs/2612.31529"
  kind: photo
  fit: contain
  videoUrl: "https://www.youtube.com/watch?v=epJq49fUj64"
  videoTitle: "StateFlow: Modeling Out-of-Sight State Evolution of Video World Model"
sources:
  - type: x
    url: "https://x.com/zjuJish/status/2135988726018998621"
    name: "Sihui Ji"
    handle: zjuJish
    text: "🎈 Introducing StateFlow: Modeling Out-of-Sight State Evolution of Video World Model\n\nThe world keeps evolving while the camera looks away, but most video world models freeze or reset it.\n\nStateFlow predicts how far things have moved on when the camera returns. (1/7)"
    posted: "2026-12-24"
  - type: x
    url: "https://x.com/ShaotengLiu/status/2136259083980444094"
    name: "Shaoteng Liu"
    handle: ShaotengLiu
    posted: "2026-12-25"
  - type: paper
    title: "StateFlow: Modeling Out-of-Sight State Evolution of Video World Model"
    url: "https://arxiv.org/abs/2612.31529"
    author: "Sihui Ji, Tianyu Wang, Shaoteng Liu, Chongjian Ge, Zonglin Di, Zhe Lin and Hengshuang Zhao"
    publication: "arXiv"
  - type: blog
    title: "StateFlow project page"
    url: "https://sihuiji.github.io/StateFlow.github.io/"
    author: "Sihui Ji and colleagues"
    publication: "The University of Hong Kong and Adobe Research"
  - type: other
    title: "SihuiJi/StateFlow"
    url: "https://github.com/SihuiJi/StateFlow"
    author: "Sihui Ji"
    publication: "GitHub"
people:
  - name: "Sihui Ji"
    handle: zjuJish
    why: "PhD student at the University of Hong Kong and lead author of StateFlow, a video world model that tracks what changes off screen."
  - name: "Shaoteng Liu"
    handle: ShaotengLiu
    why: "Research scientist at Adobe Research and a StateFlow co-author who shares the group's video generation releases."
---

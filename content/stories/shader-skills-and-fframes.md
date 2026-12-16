---
title: "Open-source kits teach AI agents to write shaders and cut videos in code"
date: "2026-12-16"
originalDate: "2026-12-11"
status: published
category: gamedev
summary: "Two open-source projects give coding agents a craft library: shader-skills, a curated set of GLSL graphics techniques, and fframes, a fast Rust framework for rendering video from code."
whatHappened: |
  gokayfem, a creative engineer at fal, maintains shader-skills, an open-source skill that helps coding agents such as Claude Code, Codex, Cursor, GitHub Copilot and Gemini CLI write, debug and optimize GLSL shaders, the small programs that draw a game's light, water and materials. The README lists 275 distinct GLSL function names across 25 modules, a bundler and a checker, plus 43 interactive shader studies. On 18 November he posted a video he said was "just 10KB of code", made with the kit and GPT Astra 6.2. On 28 November he wrote that an agent asked for a shader "finds the closest of the 307 studies, opens the source, adapts it to your task." On 11 December he wrote that updating the repos with GPT-6.3 brought a "crazy" improvement, and showed a before-and-after of a rendered gear.

  Dmitriy Kovalenko makes fframes, an open-source framework for rendering videos from code. Every frame is an SVG tree returned by a Rust function. It is built for fast iteration with an AI agent, with a real-time preview, and its README says it renders "over 30x faster than remotion". That speed is the project's own claim. The repository had about 7,200 GitHub stars on 16 December 2026. On 28 September he posted the launch video: a clip he said was made with an agent in 48 minutes and rendered in 36 seconds.
whyItMatters: |
  Agents are only as good as the know-how they can reach. These projects package a craft, real-time graphics or motion design, into something an agent can look up and reuse, instead of reinventing it badly each time. The result is code a person can read and edit, not a black-box video. That makes it useful for games, where shaders run live, and for filmmakers who want exact control.

  An earlier story, [Songs and scenes rebuilt as short pieces of math](/stories/media-as-short-math), featured gokayfem's shader art. This one is about the toolkits.
hero:
  image: /media/stories/shader-skills-and-fframes.jpg
  alt: "Side-by-side shader renders from gokayfem's post: an original and an improved version of a pair of metal gears, one steel and one brass."
  credit: "gokaygokay on X"
  creditUrl: "https://x.com/gokayfem/status/2131526952158671069"
  kind: photo
  focus: center
sources:
  - type: other
    title: "gokayfem/shader-skills"
    url: "https://github.com/gokayfem/shader-skills"
    author: "gokaygokay"
    publication: "GitHub"
  - type: x
    url: "https://x.com/gokayfem/status/2126733037454995467"
    name: gokaygokay
    handle: gokayfem
    text: "shader-skills now uses GLSL Studies as its main library Ask your agent for a shader and it finds the closest of the 307 studies, opens the source, adapts it to your task"
    posted: "2026-11-28"
  - type: x
    url: "https://x.com/gokayfem/status/2123083869562003745"
    name: gokaygokay
    handle: gokayfem
    text: "This video is just 10KB of code. I made it with my shader-skills repo using GPT Astra 6.2"
    posted: "2026-11-18"
  - type: x
    url: "https://x.com/gokayfem/status/2131526952158671069"
    name: gokaygokay
    handle: gokayfem
    text: "updating my shader repos with GPT-6.3 the improvement is crazy"
    posted: "2026-12-11"
  - type: other
    title: "dmtrKovalenko/fframes"
    url: "https://github.com/dmtrKovalenko/fframes"
    author: "Dmitriy Kovalenko"
    publication: "GitHub"
  - type: x
    url: "https://x.com/0xfflock/status/2104432561200279774"
    name: Dmitriy Kovalenko
    handle: 0xfflock
    text: "Not many remember but 5 years ago I started working on my FAST video rendering framework. I have never released it but when I've seen that people wait 12 hours I realized that I have to do it now\n\nIntroducing fframes. This video was vibed in 48 minutes and rendered in 36 seconds"
    posted: "2026-09-28"
people:
  - name: gokaygokay
    handle: gokayfem
    why: "A creative engineer at fal who builds open-source shader skills for coding agents, and posts tiny-code graphics made with them."
  - name: Dmitriy Kovalenko
    handle: 0xfflock
    why: "The developer behind fframes, an open-source Rust framework for rendering videos from code that AI agents can iterate on quickly."
---

---
title: "Blood is an open, agent-friendly language for native apps, audio and games"
date: "2027-01-02"
originalDate: "2026-12-22"
status: published
category: computer-science
summary: "Anomaly open-sourced Blood, Kit Langton’s early pre-alpha language that compiles to native code and WebAssembly, with typed effects, no garbage collector, a native UI library, and tooling aimed at coding agents."
whatHappened: |
  On 22 December 2026, Kit Langton ([@kitlangton](https://x.com/kitlangton)) of Anomaly [announced Blood](https://x.com/kitlangton/status/2135472599459320165), a new programming language whose public home is [blood-lang.org](https://blood-lang.org) and whose code lives at [anomalyco/blood](https://github.com/anomalyco/blood) under the **MIT** license. The same day, GitHub published **v0.0.19** as the first public pre-alpha release: a self-hosting native compiler written in Blood itself. Kit works at Anomaly on [OpenCode](https://kitlangton.com) and builds Blood; his site lists other Blood-built tools such as Bloodshot, Switchblade, Spaceman and Hex.

  Blood compiles to native code and WebAssembly. The project describes itself as memory-safe with typed effects and built-in verification, and with no garbage collector. Ownership is checked at compile time. Functions declare the services they need—file system, clock, and so on—so tests can swap them. The repo ships libraries for native UI (macOS, Linux and browser), SQL, HTTP, concurrency and more in the same tree as the compiler. Incremental `blood check` and `blood test` reuse earlier results; the README reports that in Blood’s own **3.6** million lines, checking a one-line compiler change took about **0.2** seconds. The site and docs also speak directly to coding agents: an install prompt, an [`llms.txt`](https://blood-lang.org/llms.txt), and a [`skills/blood`](https://github.com/anomalyco/blood/tree/dev/skills/blood) skill so agents can set up the toolchain, follow the language rules and run checks. On launch day Kit wrote that agents seem to do much better with Blood than Rust on real-world code bases (your mileage may vary).

  That combination—fast native builds, replaceable effects, and agent-oriented docs—is why others are already writing music and games in Blood. [Retake](/stories/retake-kkfonie-ai-music-languages) and [kkfonie](/stories/retake-kkfonie-ai-music-languages) use it for real-time modeled audio; [Bloodrush](/stories/bloodrush-open-game-engine-agents) is an open game engine in Blood where worlds and shaders are source files. Kit’s own demos include Switchblade (a native launcher), Hex (voice dictation), Bloodshot (a film studio in code), and **blood sound**, physically modeled instruments he says will sit alongside Bloodshot for audio. He has also said everything in the Blood ecosystem will be open source and MIT-licensed.

  Blood is still **early pre-alpha**. As of early January 2027 the latest published compiler is **v0.0.30**. The README and changelog warn that it will change a lot, with no backward compatibility before 1.0; cryptography and TLS are unaudited and must not be used in production. Supported installs today are macOS 15+ on Apple Silicon and Linux x86-64/arm64; Windows 10/11 x86-64 is experimental. Kit has [said](https://x.com/kitlangton/status/2138738940874314189) Anomaly is about to include its own LLVM replacement to speed things up. Star counts and site speed claims are the project’s own figures and will move as the language changes.
whyItMatters: |
  Coding agents struggle when a language is slow to rebuild, hard to test in isolation, or poorly documented for machines. Blood bets the other way: a batteries-included native language with incremental checks, effectful APIs that tests can fake, and a skill file agents can read. That is a different path from verified research languages such as [Anthropic’s Rattle](/stories/anthropic-rattle-verified-language), and it is already showing up in creative tools on this site.

  Pre-alpha means APIs will break, Windows is unfinished, and the loudest demos are still the authors’ own. The useful signal is an open MIT toolchain that musicians and game makers can already compile against while the language hardens.
hero:
  image: /media/stories/blood-programming-language.jpg
  alt: "Frame from Kit Langton's Blood launch video: a red character in a Santa hat stands before an open elevator in a rendered lobby."
  credit: "Kit Langton (@kitlangton)"
  creditUrl: "https://x.com/kitlangton/status/2135472599459320165"
  kind: photo
  focus: center
  videoUrl: "https://x.com/kitlangton/status/2135472599459320165"
  videoTitle: "Kit Langton announces the Blood programming language"
  videoFileUrl: "https://video.twimg.com/amplify_video/2135455298806816768/vid/avc1/1920x1080/8TTnmj8D4we-i1tv.mp4"
  videoFileUrlSmall: "https://video.twimg.com/amplify_video/2135455298806816768/vid/avc1/1280x720/yo2Yzef9irGG9YC9.mp4"
sources:
  - type: x
    url: "https://x.com/kitlangton/status/2135472599459320165"
    name: "Kit Langton"
    handle: kitlangton
    text: "BLOOD"
    posted: "2026-12-22"
  - type: x
    url: "https://x.com/kitlangton/status/2135472601015427407"
    name: "Kit Langton"
    handle: kitlangton
    posted: "2026-12-22"
  - type: other
    title: "anomalyco/blood"
    url: "https://github.com/anomalyco/blood"
    author: "Anomaly / Kit Langton"
    publication: "GitHub"
  - type: blog
    title: "Blood: a stupidly fast language for building anything"
    url: "https://blood-lang.org"
    author: "Anomaly"
    publication: "blood-lang.org"
  - type: other
    title: "Blood v0.0.19 — first public pre-alpha release"
    url: "https://github.com/anomalyco/blood/releases/tag/v0.0.19"
    author: "Anomaly"
    publication: "GitHub Releases"
  - type: other
    title: "Blood changelog"
    url: "https://blood-lang.org/changelog.html"
    author: "Anomaly"
    publication: "blood-lang.org"
  - type: other
    title: "Kit Langton"
    url: "https://kitlangton.com"
    author: "Kit Langton"
    publication: "kitlangton.com"
  - type: x
    url: "https://x.com/kitlangton/status/2138831581842436259"
    name: "Kit Langton"
    handle: kitlangton
    posted: "2027-01-01"
  - type: x
    url: "https://x.com/kitlangton/status/2137776063476601055"
    name: "Kit Langton"
    handle: kitlangton
    posted: "2026-12-29"
  - type: x
    url: "https://x.com/kitlangton/status/2137975861542625431"
    name: "Kit Langton"
    handle: kitlangton
    posted: "2026-12-29"
  - type: x
    url: "https://x.com/kitlangton/status/2135517048054915481"
    name: "Kit Langton"
    handle: kitlangton
    text: "agents crave blood."
    posted: "2026-12-22"
  - type: x
    url: "https://x.com/kitlangton/status/2135494712543117685"
    name: "Kit Langton"
    handle: kitlangton
    posted: "2026-12-22"
  - type: x
    url: "https://x.com/kitlangton/status/2138738940874314189"
    name: "Kit Langton"
    handle: kitlangton
    posted: "2026-12-31"
  - type: x
    url: "https://x.com/kitlangton/status/2139125656650915934"
    name: "Kit Langton"
    handle: kitlangton
    posted: "2027-01-01"
  - type: other
    title: "Blood v0.0.30"
    url: "https://github.com/anomalyco/blood/releases/tag/v0.0.30"
    author: "Anomaly"
    publication: "GitHub Releases"
people:
  - name: "Kit Langton"
    handle: kitlangton
    why: "Works at Anomaly on OpenCode and builds Blood, the open pre-alpha language already powering Retake, Bloodrush and his own native demos."
---

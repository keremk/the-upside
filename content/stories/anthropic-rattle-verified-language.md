---
title: "Anthropic open-sources Rattle for mathematically proved code"
date: "2026-12-19"
originalDate: "2026-12-17"
status: published
category: software
hero:
  image: /media/stories/anthropic-rattle-verified-language.jpg
  alt: "A sunlit library room with a brick wall, armchair, and bookshelves rendered by Anthropic Rattle's mathematically verified ray tracer."
  credit: "Anthropic, Rattle ray tracer demo"
  creditUrl: "https://github.com/anthropics/rattle/tree/main/rattle/examples/ray_tracer"
  kind: photo
  focus: center
summary: "Anthropic released Rattle, an open-source Rust-like language built so AI models can write fast systems code and prove it matches its specification down to x86 machine bytes."
whatHappened: |
  On 17 December 2026, Anthropic open-sourced Rattle under the Apache 2.0 license, passing 10,000 GitHub stars within two days. Rattle is a Rust-like, dependently-typed systems programming language designed for a world where AI models write most software and can also construct the mathematical proofs that the code obeys its contracts.

  The repository ships three major pieces:
  - **The Rattle compiler:** Targets 10x faster debug builds than Rust, under 100 milliseconds from an edit to a binary in incremental mode, and a self-hosted, verified O3 optimizing backend competitive with LLVM O3.
  - **AnTT:** The dependent type theory and proof assistant where function contracts are written. Anthropic reports that AnTT has already translated and checked over 230,000 theorems from Lean's Mathlib.
  - **A formal x86 and Linux model:** Written in Lean and AnTT, complete enough to boot Linux across four processor cores and run GCC, Python, Java with its JIT, nginx, and Doom.

  To show that verified code does not have to be slow, the repo includes a verified zlib compression library that decompresses whole files about 1.5x as fast as libdeflate (the fastest unverified library in Anthropic's preliminary benchmark), including proved inline AVX-512 assembly. It also includes a verified ray tracer proved from the physics of light transport down to floating point, SIMD, and threads, performing in the ballpark of Intel's Embree.

  Anthropic stresses clear caveats: Rattle is an unmaintained research preview, not security-audited, and has known holes in both Rattle and AnTT. The surface-language frontend to its intermediate representation is currently trusted, and proofs end at the formal x86/Linux model rather than physical silicon.
whyItMatters: |
  As AI agents write larger and faster-moving codebases, testing alone struggles to catch subtle memory or logic bugs. Formal verification has long been the gold standard—as seen in [recent Lean proofs of TLS code](/stories/openssl-tls-client-formal-proof)—but it has usually been too slow and specialized for everyday high-performance software.

  Rattle points toward a different path: pairing fast compilation with AI-assisted proofs so critical libraries like compression engines, renderers, and parsers can be both mathematically verified and competitive with hand-tuned unverified C or Rust.
sources:
  - type: other
    title: "anthropics/rattle — Research preview of Rattle, AnTT, and the formal x86 model"
    url: "https://github.com/anthropics/rattle"
    author: "Anthropic"
    publication: "GitHub"
  - type: other
    title: "A Verified Ray Tracer in Rattle"
    url: "https://github.com/anthropics/rattle/blob/main/rattle/examples/ray_tracer/README.md"
    author: "Anthropic"
    publication: "GitHub"
  - type: other
    title: "Anthropic releases Rattle, a new programming language designed to mathematically prove AI-written code is correct"
    url: "https://techstartups.com/2026/12/18/anthropic-releases-rattle-a-new-programming-language-designed-to-mathematically-prove-ai-written-code-is-correct/"
    publication: "Tech Startups"
people:
  - name: Anthropic
    handle: AnthropicAI
    why: "AI lab that open-sourced the Rattle verified programming language, the AnTT proof assistant, and its formal x86/Linux model under Apache 2.0."
---

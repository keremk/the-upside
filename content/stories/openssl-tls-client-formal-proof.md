---
title: "The OpenSSL code behind secure web connections gets its first formal proof"
date: "2026-12-17"
originalDate: "2026-12-16"
status: published
category: software
summary: "Axiom and the OpenSSL Foundation announced the first formal proof that OpenSSL's TLS 1.3 client does what its specification says, checking the compiled code in Lean. The work also turned up issues that years of automated testing had missed."
whatHappened: |
  On 16 December 2026, Axiom Math and the OpenSSL Foundation announced what they call the first formal proof of functional correctness for the OpenSSL TLS 1.3 client. OpenSSL is the open-source library behind encrypted connections across much of the internet; TLS is the protocol behind HTTPS.

  Testing can only check the cases someone thought to try. A mathematical proof covers every possible execution at once. To verify OpenSSL without rewriting decades of C code or trusting a compiler, Axiom compiled the production C code of OpenSSL 4.1.0 to WebAssembly and wrote down how WebAssembly behaves in Lean 4. It then wrote lean-openssl, a Lean implementation of the TLS 1.3 client based on the protocol's specification, RFC 9846, and proved that for supported setups the compiled client and the Lean version produce exactly the same output for every possible input. An Axiom engineer wrote that the Lean proof runs to over 11 million lines.

  The proofs also surfaced several subtle issues in OpenSSL that Axiom says decades of fuzzing and testing had missed. They were disclosed to the maintainers and are being fixed privately before public advisories. Axiom also proved that forging signatures from OpenSSL's RSA-PSS implementation is as hard as breaking the underlying cryptographic assumptions.

  The scope is stated in the technical report. The proof covers one fixed client configuration: TLS 1.3 only, X25519MLKEM768 and X25519 key exchange, RSA certificates, default cipher suites and standard certificate checks, with multi-threading and assembly routines disabled. It does not cover native builds, the server side, or resistance to timing and side-channel attacks.
whyItMatters: |
  Formal verification of real production software has long been expensive and rare. A machine-checked proof that a widely used piece of internet infrastructure matches its specification is stronger assurance than testing alone, and finding bugs that testing missed shows the value directly. It follows [AI proves the code behind Signal's encryption meets its spec](/stories/alphaproof-code-signal), where Google DeepMind verified key properties of the Signal protocol.

  This is Axiom's announcement, made with the OpenSSL Foundation. The proof covers one configuration of the client, not all of OpenSSL, and the Lean code is public for others to inspect.
hero:
  image: /media/stories/openssl-tls-client-formal-proof.jpg
  fit: contain
  alt: "Diagram from Axiom's technical report: OpenSSL C source compiled to WebAssembly, checked against the lean-openssl specification built from the TLS 1.3 standard, with the security proofs alongside."
  credit: "Axiom"
  creditUrl: "https://axiommath.ai/research/technical-report-openssl/"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "Formally Verifying OpenSSL: Mathematical Proofs for Internet Infrastructure"
    url: "https://axiommath.ai/research/verifying-openssl/"
    author: "Axiom"
    publication: "Axiom"
  - type: blog
    title: "Formally Verifying OpenSSL - Technical Report"
    url: "https://axiommath.ai/research/technical-report-openssl/"
    author: "Axiom"
    publication: "Axiom"
  - type: other
    title: "AxiomMath/lean-openssl"
    url: "https://github.com/AxiomMath/lean-openssl"
    publication: "GitHub"
  - type: x
    url: "https://x.com/axiommathai/status/2133246736760242215"
    name: Axiom
    handle: axiommathai
    text: "One of computer science’s hardest problems for 40 years was proving real-world software actually works."
    posted: "2026-12-16"
  - type: x
    url: "https://x.com/axiommathai/status/2133246741353013680"
    name: Axiom
    handle: axiommathai
    text: "We disclosed them and are fixing them together with the OpenSSL maintainers."
    posted: "2026-12-16"
people:
  - name: Axiom
    handle: axiommathai
    why: "An AI company for mathematical reasoning that has moved into verifying real software, starting with a Lean proof about OpenSSL's TLS 1.3 client."
---

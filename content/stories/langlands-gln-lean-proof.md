---
title: "Anonymous Lean library claims a vast slice of Langlands"
date: "2026-12-29"
originalDate: "2026-12-29"
status: published
category: math
hero:
  image: /media/stories/langlands-gln-lean-proof.jpg
  alt: "A glowing gold bridge of equations linking a crystalline lattice of shapes to flowing wave forms against a deep star field."
  credit: "The Upside editorial illustration"
  creditUrl: "https://readtheupside.com"
  kind: generated
  focus: center
summary: "An anonymous researcher posted about 18 million Lean lines claiming Langlands for GL(n), plus Ramanujan/Selberg and grand RH. MIT checks: 6 of 8 passed, none rejected."
whatHappened: |
  On 29 December 2026, [Scientific American](https://www.scientificamerican.com/article/was-maths-grand-unified-theory-just-solved-by-ai/) reported that an anonymous researcher using AI had released about 18 million lines of code that may prove a large chunk of the Langlands program. The release is the public Lean 4 repository [constantterm/gln](https://github.com/constantterm/gln): 129,496 Lean files and 18,164,373 lines at commit `2e2c0bfdd88e`, built against Lean v4.34.1 and Mathlib v4.34.1. There is no paper and almost no prose. The README is three lines signed “anonymous,” dated “12/25/66–12/25/26,” and points readers to `Challenge.lean`.

  In plain terms, the Langlands program is a proposed dictionary between two huge parts of mathematics that look unrelated: number theory (primes, equations, whole numbers) and the theory of automorphic forms (highly symmetrical wave-like objects). If the dictionary works, a hard question on one side can be translated into a question that is easier on the other. Andrew Wiles’s proof of Fermat’s Last Theorem used one thin strand of that dictionary for a special case. The new drop claims a vastly larger strand: Langlands reciprocity for all general linear groups GL(n) over number fields—roughly, the symmetries captured by every size of square matrix of numbers, not just the small cases mathematicians had already settled.

  The same challenge file also claims the Ramanujan and Selberg conjectures for these groups, and the grand Riemann hypothesis (GRH) for their L-functions. Ramanujan/Selberg, in this setting, is a precise bound on how large certain coefficients of those symmetrical wave objects can get. The grand Riemann hypothesis is a sweeping upgrade of the classical Riemann hypothesis: instead of one famous zeta function, it asks that an enormous family of related L-functions keep their non-trivial zeros on a single critical line. Rutgers mathematician Alex Kontorovich ([@AlexKontorovich](https://x.com/AlexKontorovich/status/2137930807326978294)), a Lean formalization leader, opened a long post on the claim with: “with the claimed proof of all GL(n) Langlands, Ramanujan/Selberg, and GRH, I had to make one comment.” Reading the `gln` repo, he expected the authors to get Ramanujan out of Langlands functoriality. What he found instead, he wrote, was the reverse: “They first prove RH, and then DERIVE RAMANUJAN!!! This is totally insane!” He sketched an elementary argument for how a Riemann-hypothesis statement for an L-function forces the Ramanujan bound, and noted that MIT’s Andrew Sutherland “is still running the Lean to be sure.”

  **Update, 31 December:** Sutherland’s independent verification page, last updated 30 December 2026 at 15:40 UTC, now reads: **6 of 8 checks passed; 2 gave no verdict (the export is too large for con-ron). Nothing was rejected.** The new pass is comparator, the check that the library proves exactly the challenge’s statements using only the permitted axioms. Its first run was still going after 42 hours with Lean’s default memory settings. A rerun with a changed memory-allocator setting for Lean’s kernel finished on 30 December at 13:01 UTC, after 18 hours 30 minutes, with “Your solution is okay!” The other passes are challenge export, `con-leche --compare`, Lean paranoid, nanoda and `con-leche`. The two “no verdict” results are a size limit of one checker on the ~99.7 GB export, not failures: probing on the same machine, con-ron accepted the first 72% of the declarations before running out of room. The checks confirm that Lean accepts the formal proofs of the statements written in the author’s challenge file; they do not settle whether those 37,779 lines of custom definitions match the classical conjectures their names suggest. Hector Pasten, quoted in Scientific American, called even the GL(n) reciprocity claim “a really invaluable tool that previously we could only dream of,” if it holds.

  **Update, 2 January:** The main verification status is unchanged: **6 of 8** checks passed; **2** gave no verdict because the export is too large for con-ron; nothing rejected ([page](https://math.mit.edu/~drew/gln/) last updated 1 January 2027 16:41 UTC). Separately, Andrew Sutherland published [Statements derived from gln, and their verification](https://math.mit.edu/~drew/gln/bridges/index.html): **52** shorter statements, each written over Mathlib alone and derived in Lean from theorems of gln. Sutherland’s team wrote these statements and derivations, not gln’s authors. That addresses part of the open question about whether gln’s custom definitions lead to recognizable mathematical results. Three sets: BridgesPCurvature (**2** statements, Grothendieck’s p-curvature conjecture on the affine line)—**8 of 8** checks passed; BridgesLanglands (**22**)—**6 of 8** passed, **2** no verdict (con-ron size limit); BridgesFurther (**28**)—same, **6 of 8**. Nothing rejected. Examples include Selberg’s eigenvalue conjecture, cases of the Fontaine–Mazur and strong Artin conjectures, Ramanujan–Petersson, and the Riemann hypothesis for L-functions of classical newforms over the rationals. Each derived statement holds to the extent gln’s proofs do. Independent reviews checked whether the statements match their descriptions; descriptions and comments were corrected and no Lean proposition was changed. One statement was added after review and has not been reviewed. This does not mean the entire Langlands claim is now fully settled.
whyItMatters: |
  If the formal statements match the classical ones and the remaining checks stay clean, this would be one of the largest single advances in the Langlands program ever posted—bigger in scope than any earlier AI math claim this site has covered, including the [Lean Riemann hypothesis](/stories/riemann-hypothesis-ai-proof), [OpenAI’s Birch–Swinnerton-Dyer Lean checks](/stories/openai-bsd-lean-verified), [Beal’s conjecture](/stories/beal-conjecture-ai-proof), [coding agents setting 388 math records](/stories/coding-agents-388-math-records), and the [earlier rush of claims still under review](/stories/math-claims-under-review).

  The optimistic reading is already on the table: a public, machine-checkable library that claims the GL(n) dictionary, Ramanujan/Selberg, and grand RH in one drop, with six of eight independent checks now green, including comparator, and none rejected—and a growing set of Mathlib-only bridge statements that derive recognizable classical results from it. The work that remains is also clear: finish the oversized con-ron checks, keep auditing whether challenge definitions say what their names claim, and treat each bridge as holding only as far as gln does. That is the ordinary next step for a Lean claim of this size—not a reason to bury the news.
sources:
  - type: x
    url: "https://x.com/sciam/status/2137932682097033714"
    name: "Scientific American"
    handle: sciam
    text: "An anonymous researcher using AI just dropped 18 million lines of code that may solve a large chunk of the Langlands program, one of the field’s most visionary projects. If confirmed, the feat would be another key victory in AI’s conquest of math."
    posted: "2026-12-29"
  - type: other
    title: "Was math’s ‘grand unified theory’ just solved by AI?"
    url: "https://www.scientificamerican.com/article/was-maths-grand-unified-theory-just-solved-by-ai/"
    author: "Joseph Howlett"
    publication: "Scientific American"
  - type: other
    title: "constantterm/gln"
    url: "https://github.com/constantterm/gln"
    author: "constantterm (anonymous)"
    publication: "GitHub"
  - type: other
    title: "Verification files for Lean proofs of Langlands reciprocity for GLn and related results"
    url: "https://math.mit.edu/~drew/gln/"
    author: "Andrew V. Sutherland"
    publication: "Massachusetts Institute of Technology"
  - type: other
    title: "Statements derived from gln, and their verification"
    url: "https://math.mit.edu/~drew/gln/bridges/index.html"
    author: "Andrew V. Sutherland"
    publication: "Massachusetts Institute of Technology"
  - type: x
    url: "https://x.com/AlexKontorovich/status/2137930807326978294"
    name: "Alex Kontorovich"
    handle: AlexKontorovich
    text: "I was trying to take some nice time off from Twitter over the break; this semester had just been too insane. But with the claimed proof of all GL(n) Langlands, Ramanujan/Selberg, and GRH, I had to make one comment."
    posted: "2026-12-29"
people:
  - name: Alex Kontorovich
    handle: AlexKontorovich
    why: "Rutgers mathematician and Lean formalization leader who posted a detailed reading of the GL(n) Langlands claim and how it derives Ramanujan from RH."
  - name: Scientific American
    handle: sciam
    why: "Published the 29 December report that an anonymous AI-using researcher had released the Langlands Lean drop."
---

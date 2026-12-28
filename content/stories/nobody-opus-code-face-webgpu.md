---
title: "Nobody is a lifelike face made of code, and you can pull his cheek"
date: "2026-12-28"
originalDate: "2026-12-27"
status: published
category: creative
summary: "Ediz Ege Mercan directed Claude Opus 5.6 to write Nobody, an open-source face drawn live in the browser. Splash him, dry his hair, or slide his age from 8 to 90."
whatHappened: |
  On 27 December 2026, Ediz Ege Mercan (`@ediz_mercan`) posted **Nobody**, a man who does not exist and is drawn live by your graphics card. You can grab and pull his cheek, throw water at him, turn on a hair dryer, make it snow, or drag a slider that ages the same face from **8 to 90**.

  Mercan says Claude Opus 5.6 wrote all of the code in Claude Code between 23 and 27 December. The source runs to **17,679 lines** in 394 files, uses only TypeScript, WebGPU and Web Audio, and builds into a single HTML file of about 3.3 MB. It is released under the MIT license.

  Under the skin is a soft body of **51,855** small tetrahedra, solved 480 times a second, driven by 23 muscles. Skin color comes from simulated blood and melanin, and **197,162** hairs are drawn one by one.

  The README is open about what is not pure formula. His shape, skin and expressions were measured from portraits Gemini generated of one imaginary man, and those measurements are stored in the code as tables of numbers. The scripts that did the measuring are not included.
whyItMatters: |
  Realistic digital humans usually come from scanning rigs and large studios. Here one person directed a coding model to assemble a physically simulated face that runs in a browser tab, and published the source so others can study how it works.

  It follows the same thread as [the lace glove built by Opus](/stories/opus-lace-glove-self-grading) and [scenes rebuilt as short pieces of math](/stories/media-as-short-math). It needs a dedicated graphics card and a recent WebGPU browser, and phones run a slower, lighter version.
hero:
  image: /media/stories/nobody-opus-code-face-webgpu.jpg
  alt: "The same computer-drawn man at ages 8, 24, 58 and 90, side by side against a dark background."
  credit: "Ediz Ege Mercan (@ediz_mercan)"
  creditUrl: "https://github.com/EddizEge/nobody"
  kind: photo
sources:
  - type: x
    url: "https://x.com/ediz_mercan/status/2137246287665782863"
    name: "Ediz Ege Mercan"
    handle: ediz_mercan
    text: "this man is 17,000 lines of code. claude opus 5.6 wrote every one of them, and you can pull his cheek.\n\nno 3d scans, no image files. your browser draws him live. splash him and he flinches. drag one slider and he goes from 8 to 90.\n\ntry it yourself, link below."
    posted: "2026-12-27"
  - type: other
    title: "Nobody"
    url: "https://github.com/EddizEge/nobody"
    author: "Ediz Ege Mercan"
    publication: "GitHub"
  - type: blog
    title: "Nobody"
    url: "https://lab.edizegemercan.com/posts/nobody/"
    author: "Ediz Ege Mercan"
    publication: "Ediz Ege Mercan's lab"
  - type: other
    title: "Meet Nobody (live demo)"
    url: "https://lab.edizegemercan.com/play/nobody/"
    author: "Ediz Ege Mercan"
people:
  - name: "Ediz Ege Mercan"
    handle: ediz_mercan
    why: "Builds and open-sources AI-written browser projects, including Nobody, a physically simulated face drawn live with WebGPU."
---

---
title: "MAGI-2, a 482B video model that makes sound too, opens its weights"
date: "2026-12-29"
originalDate: "2026-12-28"
status: published
category: filmmaking
summary: "Sand AI has published the weights and code of MAGI-2, a 482-billion-parameter model that generates video and its soundtrack together, from text, a first frame or reference clips. Researchers and toolmakers can now download and study it."
whatHappened: |
  On 28 December 2026, Sand AI (`@SandAI_HQ`) released the MAGI-2 base model's weights on Hugging Face and its inference code on GitHub, 34 days after launching MAGI-2 as a paid service on 24 November.

  According to the model card, MAGI-2 has **482 billion parameters**, about 27 billion of them active per token. Video, audio and text tokens share one sequence on a common time axis, so the picture and its stereo sound are generated in one pass. It works from a text prompt, from a prompt plus a first frame, or from a prompt plus reference images, video and audio. It outputs 540p or 720p at 25 or 12.5 frames per second, in 16 denoising steps.
whyItMatters: |
  Frontier video models, especially ones that also make sound, are usually reachable only through someone else's app or API. Open weights let researchers, students and toolmakers look inside, fine-tune and build film tools on top; the SGLang team announced day-one support for running it.

  The openness has limits. The licence is non-commercial: any commercial use, even internal testing at a company, needs a separate written licence, and outputs may not be used to train other models without permission. Running it takes eight GPUs with about 240 GB of memory each (the transformer alone is about 965 GB), far beyond a home PC. The released card lists 540p and 720p, while the November launch advertised 1080p with a separate upscaling step, and there is no independent quality comparison yet.
hero:
  image: /media/stories/magi-2-open-video-model-with-sound.jpg
  alt: "A MAGI-2 generated still looking across glittering planetary rings toward a bright horizon in deep space, with dark moonlets among the ice particles."
  credit: "Sand AI"
  creditUrl: "https://sand.ai/blog/magi-2/"
  kind: photo
  videoUrl: "https://www.youtube.com/watch?v=in5bRvId5BM"
  videoTitle: "Clips made by MAGI-2, in Sand AI's launch trailer"
sources:
  - type: x
    url: "https://x.com/SandAI_HQ/status/2137579376325886436"
    name: "Sand AI"
    handle: SandAI_HQ
    posted: "2026-12-28"
  - type: other
    title: "MAGI-2 model card"
    url: "https://huggingface.co/sand-ai/MAGI-2"
    author: "Sand AI"
    publication: "Hugging Face"
  - type: other
    title: "MAGI-2 inference code"
    url: "https://github.com/SandAI-org/MAGI-2"
    author: "Sand AI"
    publication: "GitHub"
  - type: blog
    title: "MAGI-2: A 480B Frontier Video Generation Model"
    url: "https://sand.ai/blog/magi-2/"
    author: "Sand AI"
    publication: "Sand AI"
  - type: other
    title: "SGLang Diffusion and Miles Add Day-0 Support for MAGI-2"
    url: "https://www.lmsys.org/blog/2026-12-29-magi-2-day0-support/"
    publication: "LMSYS Org"
  - type: other
    title: "Sand.ai opens MAGI-2's weights, but you'll need eight 240 GB GPUs"
    url: "https://news.littlewolflabs.com/posts/2026-12-28-sand-ai-magi-2-open-weights"
    author: "Anthony Littlewolf Perez"
    publication: "Littlewolf Labs News"
people:
  - name: "Sand AI"
    handle: SandAI_HQ
    why: "The lab behind the MAGI video models, which has now released the weights and inference code of MAGI-2, a 482B model that generates video and sound together."
---

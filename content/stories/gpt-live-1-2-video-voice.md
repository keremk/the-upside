---
title: "GPT-Live-1.2 adds live video to real-time voice agents"
date: "2026-12-19"
originalDate: "2026-12-18"
status: published
category: models
hero:
  image: /media/stories/gpt-live-1-2-video-voice.jpg
  alt: "OpenAI presenter demonstrating GPT-Live-1.2 with a phone and desk timer during the live video and voice launch."
  credit: "OpenAI Developers on X"
  creditUrl: "https://x.com/OpenAIDevs/status/2133961310098583746"
  kind: photo
  focus: center
summary: "OpenAI's GPT-Live-1.2 brings native live video input to its full-duplex voice API, letting developers build agents that see, listen, and speak simultaneously over one WebRTC stream."
whatHappened: |
  On 18 December 2026, OpenAI launched GPT-Live-1.2, a full-duplex real-time model that adds live video input directly to its voice API (available at `gpt-live-1.2` via the `v1/live/sessions` endpoint). Instead of stitching together separate speech-to-text, vision, and text-to-speech pipelines, developers can now stream live camera or screen video alongside audio over a single WebRTC connection so an agent can see, listen, and respond in real time.

  The release also powers the default voice experience in ChatGPT for paid plans and in Codex. For developers building interactive apps, OpenAI added a `speech_eagerness` control (low, medium, or high) to tune how quickly the model jumps into a conversation, along with 10 new voices spanning Turkish, Mandarin, Spanish, Korean, Egyptian Arabic, and Indian English. API pricing is listed at $0.05 per active minute for audio, $0.07 per minute with video, and $0.02 per minute on standby.

  As with any real-time API launch, real-world latency and vision accuracy depend on network conditions and have not yet been independently benchmarked across third-party apps.
whyItMatters: |
  Earlier this month, [GPT-6.3 Astra brought sound and motion](/stories/astra-can-hear-and-watch) to flagship multimodal tasks. GPT-Live-1.2 puts live sight and full-duplex speech directly into a developer API, making it practical to build hands-free tutors, kitchen or workshop assistants, accessibility guides, and live coding companions that can follow what is in front of you while talking naturally.
sources:
  - type: blog
    title: "Introducing GPT-Live-1.2 with full-duplex video"
    url: "https://openai.com/index/introducing-gpt-live-1-2"
    author: "OpenAI"
    publication: "OpenAI"
  - type: blog
    title: "GPT-Live-1.2 Model Documentation"
    url: "https://developers.openai.com/api/docs/models/gpt-live-1.2"
    author: "OpenAI"
    publication: "OpenAI API"
  - type: x
    url: "https://x.com/OpenAIDevs/status/2133961310098583746"
    name: "OpenAI Developers"
    handle: OpenAIDevs
    text: "GPT-Live-1.2 is here. The model now supports live video input, so you can build voice agents with the API that see, listen, and speak at the same time. Also now powering voice in ChatGPT and Codex."
    posted: "2026-12-18"
people:
  - name: OpenAI Developers
    handle: OpenAIDevs
    why: "OpenAI's developer account, which announced GPT-Live-1.2 with native live video input over WebRTC for real-time voice agents."
---

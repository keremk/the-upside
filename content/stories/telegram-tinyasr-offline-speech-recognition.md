---
title: "Telegram frees TinyASR, a tiny offline transcriber for 75 languages"
date: "2026-12-30"
originalDate: "2026-12-29"
status: published
category: models
summary: "Telegram's TinyASR turns speech into text directly on phones, computers and browsers, in 75 languages, with each model taking roughly 30 to 38 MB. It is now free to reuse under Apache 2.0."
whatHappened: |
  Telegram built **TinyASR** for its own apps. On **29 December 2026**, Telegram founder Pavel Durov said the model had reached **number one** on Hugging Face and announced that anyone could use it in their projects under the **Apache 2.0** license.

  - **Small downloads:** Each compressed model is about **30 to 38 MiB** and uses around 100 MiB of memory. In total the models cover **75 languages and script variants**.
  - **Speed:** The model card reports transcription about **39 times faster than real time** on a Samsung Galaxy Z Fold7 and about **120 times faster** on an Apple M5 Pro.
  - **Features:** Live captions while someone is speaking, a more accurate pass over finished recordings, punctuation, timestamps and detection of the spoken language.
  - **Where it runs:** Mobile devices, desktops and web browsers, with training code and a live web demo also available.

  Durov described TinyASR as the best on-device speech-to-text model in 75 languages; that ranking is his claim. The model card itself describes its accuracy as competitive.
whyItMatters: |
  Captions and dictation are far more useful when they work without an internet connection. A model this small lets a developer add transcription to an app, a classroom tool or an accessibility aid without paying to send audio to a server.

  Telegram says the models cover 75 languages, but downloads are split into separate language packs, so an app needs to include the packs for the languages its users speak. Accuracy will vary by language and recording conditions.
hero:
  image: "/media/stories/telegram-tinyasr-offline-speech-recognition.jpg"
  alt: "Telegram's benchmark chart comparing TinyASR models with other speech recognition models by size and accuracy."
  credit: "Telegram"
  creditUrl: "https://x.com/durov/status/2137949554876313742"
  kind: "photo"
  fit: "contain"
sources:
  - type: "x"
    url: "https://x.com/durov/status/2137949554876313742"
    name: "Pavel Durov"
    handle: "durov"
    posted: "2026-12-29"
  - type: "x"
    url: "https://x.com/durov/status/2138023826835623977"
    name: "Pavel Durov"
    handle: "durov"
    posted: "2026-12-29"
  - type: "other"
    title: "TelegramMessenger/TinyASR model card"
    url: "https://huggingface.co/TelegramMessenger/TinyASR"
    author: "Telegram"
    publication: "Hugging Face"
  - type: "other"
    title: "dkaraush/tinyasr"
    url: "https://github.com/dkaraush/tinyasr"
    author: "Telegram"
    publication: "GitHub"
people:
  - name: "Pavel Durov"
    handle: "durov"
    why: "Telegram founder who announced the public Apache 2.0 release of the TinyASR speech recognition model."
---

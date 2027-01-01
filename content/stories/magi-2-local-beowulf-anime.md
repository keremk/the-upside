---
title: A compressed video model puts an AI anime on one GPU
date: 2027-01-01
originalDate: 2026-12-29
status: published
category: filmmaking
summary: Higgsfield compressed the huge MAGI-2 video model to run on a single
  workstation GPU and showed an 84-minute anime adaptation of Beowulf.
whatHappened: >
  MAGI-2, the 482-billion-parameter video model, takes up nearly a terabyte of
  memory in its original 16-bit format. On 29 December 2026, Higgsfield product
  head Axultan introduced MAGI-2 Local, a compressed version optimized for
  NVIDIA RTX GPUs.


  On a single NVIDIA RTX PRO 6000, Higgsfield says a five-second clip at 720p
  and 25 frames per second takes about eight minutes to generate. Support for
  the RTX 5090 and RTX 4090 was announced as coming in the following days.


  Adil Alimzhanov of Higgsfield shared an 84-minute anime adaptation of the Old
  English epic Beowulf made with MAGI-2 Anime. He outlined a workflow for
  others: ask Claude to turn a text into a screenplay, characters and shots,
  download the model weights, and have Claude generate and edit the shots,
  either locally or on a rented GPU. His post described this as a workflow
  people "will be able" to use.


  At eight minutes for every five seconds, generating a full feature locally
  would take a very long time. The RTX PRO 6000 is also an expensive
  professional card, and the performance figures are Higgsfield's own.
whyItMatters: >
  Open video models are most useful when creators can actually run them. Fitting
  a model of this size onto one machine gives animators a private, reusable
  studio without paying for every generated second, and the Beowulf project
  shows the kind of long-form work the workflow targets.


  It builds on [MAGI-2's open-weight
  release](/stories/magi-2-open-video-model-with-sound) and follows other
  feature-length experiments, such as the [AI anime of the
  Iliad](/stories/iliad-anime-from-ancient-greek).
hero:
  image: /media/stories/magi-2-local-beowulf-anime.jpg
  alt: Close-up of a wild-haired creature in a dark green scene from the Beowulf
    anime
  credit: Adil Alimzhanov, Higgsfield
  creditUrl: https://x.com/adilinthewild/status/2138041916512194642
  kind: photo
  focus: center
  videoUrl: https://x.com/adilinthewild/status/2138041916512194642
  videoTitle: Scenes from Higgsfield's MAGI-2 anime of Beowulf
  videoFileUrl: https://video.twimg.com/amplify_video/2138039677970194432/vid/avc1/1920x1080/O7lAAtp9CJ7nSgeC.mp4
  videoFileUrlSmall: https://video.twimg.com/amplify_video/2138039677970194432/vid/avc1/1280x720/RI5e3TOcsroTpvyl.mp4
sources:
  - type: x
    url: https://x.com/axultan/status/2138036687083385338
    name: Axultan
    handle: axultan
    posted: 2026-12-29
  - type: x
    url: https://x.com/adilinthewild/status/2138041916512194642
    name: Adil Alimzhanov
    handle: adilinthewild
    posted: 2026-12-29
people:
  - name: Axultan
    handle: axultan
    why: Higgsfield's head of product, who announced the compressed local version of
      MAGI-2 and its performance.
---

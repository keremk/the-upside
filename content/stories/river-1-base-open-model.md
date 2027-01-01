---
title: Four people train a 2.66-trillion-parameter open AI model
date: 2027-01-01
originalDate: 2026-12-31
status: published
category: models
summary: River AI released River-1-Base, a very large open-weight model built
  from scratch by a team of four in about 60 days, with room for a million
  tokens.
whatHappened: >
  River AI released River-1-Base on 31 December 2026. The model has 2.66
  trillion parameters, the adjustable numbers that store what a model learns,
  but it uses only 52.8 billion of them for each piece of text. Each layer
  chooses 16 of 1,536 specialist subnetworks.


  River says four people built the whole project in roughly 60 days, including
  their own training software, using 2,304 NVIDIA GB300 GPUs. The company
  estimates the main run cost about $7.5 million at an example market rate, and
  reports that its system kept the chips busier than earlier public runs of
  similar models. The model can take in up to one million tokens at once.


  In River's own tests on recent open-source files, scientific papers and other
  text, River-1-Base reached the lowest prediction error of the open models it
  tested. River also says it beats models trained with two to ten times as much
  computing power.


  The [weights are on Hugging
  Face](https://huggingface.co/riverai-org/River-1-Base) under the River Open
  Model License, which allows commercial use, research and fine-tuning, provided
  distributed derivatives keep "River" in their names. This is a base model, a
  starting point for further training rather than a finished chatbot. The
  benchmark comparisons are River's own, and a model of this size needs
  substantial hardware.
whyItMatters: >
  Pretraining a model at this scale has mostly been the province of large labs.
  River's release shows a small team doing it and then handing the result to
  anyone who wants to adapt it, from companies that want to own their AI to
  researchers studying sparse models.


  It is one more entry in a season of large open releases, including
  [MAGI-2](/stories/magi-2-open-video-model-with-sound) for video.
hero:
  image: /media/stories/river-1-base-open-model.jpg
  alt: River AI chart comparing held-out loss against pretraining compute, with
    River-1-Base at the lowest loss
  credit: River AI
  creditUrl: https://x.com/river_ai_inc/status/2138699333369495631
  kind: photo
  focus: center
  fit: contain
  videoUrl: https://x.com/river_ai_inc/status/2138699333369495631
  videoTitle: River AI introduces its open River-1-Base model
  videoFileUrl: https://video.twimg.com/amplify_video/2138698315344859136/vid/avc1/1920x1080/wtlNbf-U7H-69_kM.mp4
  videoFileUrlSmall: https://video.twimg.com/amplify_video/2138698315344859136/vid/avc1/1280x720/l6LGDUEkczc1UHUn.mp4
sources:
  - type: blog
    title: "Introducing River-1-Base: Open-Weight Pretraining Beyond Frontier
      Efficiency"
    url: https://river.ai/river-1-base
    author: The River AI Team
    publication: River AI
  - type: x
    url: https://x.com/river_ai_inc/status/2138699333369495631
    name: River AI
    handle: river_ai_inc
    posted: 2026-12-31
  - type: other
    title: River-1-Base model weights
    url: https://huggingface.co/riverai-org/River-1-Base
    author: River AI
    publication: Hugging Face
people: []
---

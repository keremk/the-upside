---
title: Coding agents beat specialist AI by writing vision programs
date: 2027-01-01
originalDate: 2026-12-31
status: published
category: computer-science
summary: Hokin Deng and colleagues gave an AI a video and a Python toolbox. On
  five of nine tasks, the readable programs it wrote beat dedicated computer
  vision models.
whatHappened: >
  For decades, computer vision meant people writing programs to find edges,
  corners and motion. Since the 2010s, trained neural networks have largely
  replaced those programs. A project published on 31 December 2026 by Hokin Deng
  and co-authors brings the programs back, written this time by an AI.


  Given a video and a task, such as outlining a black car going through a
  roundabout, the coding agent looks at frames and writes Python code using
  classic image-processing libraries. It cannot train a model or call another
  learned predictor, and it never sees the correct answers. It runs its code,
  checks the output and revises.


  The team's results across nine tasks:

  - The agent led on five: outlining described objects, tracking points,
  estimating depth, recovering camera movement and finding a described moment in
  a video.

  - Specialist models led on four: tracking a single object, tracking many
  objects, computing optical flow and counting repetitions.


  Deng explained in replies that the agent, GPT-6.3 Astra, can see the images
  itself, so some of its numbers come directly from the frames. It writes a
  separate program for each video. On a 50-sample subset, the median time was
  about 14 minutes per video, far too slow for real-time use, and the team has
  not tested whether the programs work on other videos. The project describes
  its code, data and experiments as open-sourced.
whyItMatters: >
  A program that explains how it found an object is something a person can read,
  correct and reuse. That is valuable whenever a decision based on an image
  needs to be inspected, from scientific measurements to video editing.


  The results are mixed, and the opening claim that coding models are the best
  at computer vision overall goes further than the five wins out of nine. Even
  so, the fact that custom programs compete at all is a meaningful change in how
  machines can be made to see.
hero:
  image: /media/stories/coding-agents-computer-vision.jpg
  alt: Research overview showing how a coding agent writes programs for nine video
    analysis tasks
  credit: Hokin Deng and colleagues
  creditUrl: https://x.com/DengHokin/status/2138704651486896176
  kind: photo
  focus: center
  fit: contain
sources:
  - type: other
    title: Coding Agents Are State-of-the-Art Computer Vision Models
    url: https://code-vision-model.com/
    author: Hokin Deng and colleagues
  - type: x
    url: https://x.com/DengHokin/status/2138704651486896176
    name: Hokin Deng
    handle: DengHokin
    posted: 2026-12-31
  - type: x
    url: https://x.com/DengHokin/status/2138912118082855171
    name: Hokin Deng
    handle: DengHokin
    posted: 2027-01-01
  - type: x
    url: https://x.com/DengHokin/status/2138912775024099579
    name: Hokin Deng
    handle: DengHokin
    posted: 2027-01-01
people:
  - name: Hokin Deng
    handle: DengHokin
    why: Researcher who shared the coding-agent computer vision project and answered
      detailed questions about its methods and limits.
---

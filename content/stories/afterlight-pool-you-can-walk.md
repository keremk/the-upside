---
title: "Walk through an abandoned pool an AI model built and lit"
date: "2026-12-16"
originalDate: "2026-12-13"
status: published
category: creative
summary: "Thomas Ricouard asked GPT-6.3 Astra to build a place he could walk around in a browser. Afterlight is an old municipal pool where afternoon sun bounces into the shade, and you can switch that bounced light off and on."
whatHappened: |
  On 13 December 2026, Thomas Ricouard published how he built Afterlight. He works on developer experience for Codex at OpenAI, and he builds with Swift. He wanted to see how far GPT-6.3 Astra could go, so he asked it, in Codex's persistent mode, to make a photorealistic place he could walk around in a browser. The lighting had to account for two things: light that falls straight onto a surface, and light that bounces onto it from whatever is nearby.

  He started with an abandoned building in late-afternoon sun. Twenty-eight minutes after the first prompt, Astra sent a link to a playable workshop. He then asked for a drained municipal pool. Before the first hour was up, he wrote, Astra was already testing that pool at 4K. The scene uses Three.js for the shapes, the camera, and the picture in the browser. Astra wrote a C++ program that traces how daylight bounces around the room and saves the result, plus the shaders that update the reflection in a puddle as you walk and estimate one bounce from a flashlight. Press G, or choose Bounced light on a touchscreen, and the sunlit patches stay where they are. What changes is how well you can see the graffiti and the green tiles in the shade.

  He kept steering it while it worked. A screenshot of odd squares on a wet floor turned out to be two surfaces at the same height, so the picture could not decide which one was in front. Astra lowered the concrete underneath. A flicker in a corridor, which the still did not show, became a test that compares two views ten micrometers apart. He later asked for a second pool that still looked open: showers running, toys in the water, and nobody there. You reach it past the filtration tanks.

  On 16 December he posted that a new zone was live. The link in that post opens the Afterlight site. He wrote that next he needs to add lore, puzzles, and "the actual game part."
whyItMatters: |
  What a reader can do is walk into the room and look. Ricouard shared Afterlight on ChatGPT Sites and said to wear headphones. The sun does not travel across the sky, because the daylight is calculated once and saved. Cut a new doorway, he wrote, and that daylight has to be calculated again. One later pass on the original pool took about 41 minutes on his Mac, and those calculations do not spend model tokens. The long waits, he wrote, are for the computer, not the model. He had a room he could walk around in after 28 minutes.

  This is one person's project, told by the person who made it. The write-up is the evidence: the prompts he used, the pictures of bounced light on and off, and the fixes he asked for after walking around. It is not a finished game. On the day the new zone went live, he said the lore, the puzzles, and the game itself were still ahead.
hero:
  image: /media/stories/afterlight-pool-you-can-walk.jpg
  alt: "A still from Thomas Ricouard's video: a tiled corridor with a wet floor, looking through tall windows into a pool where hoops stand in the water."
  credit: "Thomas Ricouard on X"
  creditUrl: "https://x.com/Dimillian/status/2133090075328106971"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "Building a photorealistic browser game with GPT-6.3 Astra"
    url: "https://developers.openai.com/blog/building-afterlight-with-astra"
    author: "Thomas Ricouard"
    publication: "OpenAI Developers"
  - type: x
    url: "https://x.com/Dimillian/status/2133090075328106971"
    name: Thomas Ricouard
    handle: Dimillian
    text: "It's live now: https://t.co/YF7PpfwVMm And here is the new zone in motion! I think next I need to add lore, puzzle and the actual game part of the ... game"
    posted: "2026-12-16"
people:
  - name: Thomas Ricouard
    handle: Dimillian
    why: "A Swift developer who works on developer experience for Codex at OpenAI. He asked GPT-6.3 Astra to build Afterlight and wrote how the pool is lit."
---

---
title: "A four-minute animated film drawn entirely by code, open-sourced"
date: "2026-12-27"
originalDate: "2026-12-26"
status: published
category: filmmaking
summary: "Filmmaker sarpstar made \"Anything Anywhere\", a four-minute animated film set in 2036 in which every one of its 5,760 frames is drawn by JavaScript written with Claude Opus 5.6—no video model, no image generator—and released the code under MIT."
whatHappened: |
  On 26 December 2026, the filmmaker behind `@sarpstar` posted a four-minute animated film and its source code. The repository, **anything-anywhere**, describes it as "a four minute animated film, drawn entirely by code": "Claude Opus 5.6 wrote the code; the code draws all 5,760 frames, up to 4K. No video model, no image generator, no graphics library."

  The story is set in 2036, where, as the README puts it, "AI did not destroy us. It translated the whales, it found the other sock," and one night helps a woman invent a sheet of paper that can turn into anything. Sheet number 312 becomes a cup, and then she asks it what *it* wants to be. The film moves through a port city, a #9 tram, a whale and a mountain, in a hand-painted gouache-and-ink style.

  Under the hood, a frame number goes in and a picture comes out. No movement depends on the frame before, so any frame can be drawn on its own. A fold engine creases a sheet layer on layer so objects open into something else; people are posed from bones, clothes and faces; and WebGL2 shaders paint one crisp shadow, gouache, ink lines with pressure and the grain of print. The film has twenty scenes. The creator says it took around 20 hours, and the README says the 4K render took about 0.4 seconds a frame on an Apple M4, 40 minutes in all.

  Not everything is code: the human bodies start from Blender Studio's CC0 base meshes, twelve frames are printed on the pages of a rewind scene, and the sound is separate—the narrator is a clone of the creator's own voice, with other voices, music and most effects from ElevenLabs. The code is MIT licensed, and anyone can open the film in Chrome and step through it frame by frame.
whyItMatters: |
  Most AI films are made of generated pixels that are hard to edit afterwards. A film that is a program can be re-rendered at any resolution, fixed shot by shot, and studied line by line. It continues the code-drawn filmmaking on this site, from [the 4K code-to-video film crew](/stories/code-to-video-film-crew-agents) to [Mechanical Evolution, rendered from Python and Slang](/stories/mechanical-evolution-opus-python-film), and shows the craft moving from demos toward finished, stylised storytelling.

  Derya Unutmaz called it "a masterpiece AI video" with "incredible taste." It is one filmmaker's project, and the open repository is what lets others check how it was made.
hero:
  image: /media/stories/anything-anywhere-opus-code-film.jpg
  alt: "Still from Anything Anywhere: a huge whale rises from the water beside a harbour promenade at night, with people watching and a sound-wave display on a boardwalk sign, drawn by code."
  credit: "sarpstar (@sarpstar), anything-anywhere"
  creditUrl: "https://github.com/sarpstar/anything-anywhere"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/sarpstar/status/2136862474318021098"
    name: "sarpstar"
    handle: sarpstar
    text: "Holy shit, Opus 5.6.\n\nThe craziest film I've ever seen an AI make. Honestly was not expecting this kind of craft.\n\nZERO freakin video models. No Kling, no Seedance. Opus drew every single frame, ALL IN CODE."
    posted: "2026-12-26"
  - type: x
    url: "https://x.com/sarpstar/status/2136862477233402313"
    name: "sarpstar"
    handle: sarpstar
    text: "The film's code is here:"
    posted: "2026-12-26"
  - type: x
    url: "https://x.com/sarpstar/status/2136862805618045012"
    name: "sarpstar"
    handle: sarpstar
    text: "Every frame: code written by Claude Opus 5.6\nNarrator: my own voice, cloned with ElevenLabs\nOther voices, music and most sound effects: ElevenLabs\nMore sounds: Kenney, Versilian Studios, Pixabay and CC0 recordings\nBase body models: Blender Studio (CC0)\nWorld map: Natural Earth"
    posted: "2026-12-26"
  - type: other
    title: "sarpstar/anything-anywhere"
    url: "https://github.com/sarpstar/anything-anywhere"
    author: "sarpstar"
    publication: "GitHub"
people:
  - name: sarpstar
    handle: sarpstar
    why: "Filmmaker and creator of cinecode who made Anything Anywhere, a four-minute animated film drawn entirely by Opus 5.6-written code, and open-sourced it under MIT."
---

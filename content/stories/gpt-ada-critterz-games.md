---
title: "GPT-Ada builds two Unreal games in two weeks"
date: "2026-12-21"
status: published
category: gamedev
summary: "With Native Foreign and Amersia, OpenAI turned the CRITTERZ film world into a playable Unreal island, then built Bite Size Town from scratch—dozens of prototypes, breakable wood grain, and research-preview downloads."
whatHappened: |
  On 21 December 2026, OpenAI published [The next generation of game development](https://openai.com/index/next-generation-game-development/), a deeper look at what GPT-Ada—the first model in its [Voyager partner program](/stories/openai-voyager-gpt-ada)—can do inside real game pipelines. In about two weeks, a small OpenAI team used the model to ship two playable Unreal Engine prototypes.

  ### *CRITTERZ* island

  Working with filmmakers at [Native Foreign](https://nativeforeign.co/) and [Amersia](https://amersia.ai/), the team adapted the upcoming *CRITTERZ* animated film into a playable island. From film clips and 2D concept art, GPT-Ada built Skye—the film’s main character—as a 3D player avatar with geometry, textures, materials, and motion that stay true to how she moves on screen, including new moments that never appeared in the film (climbing out of a pond and shaking dry). Codex also helped build **Character Studio**, a tool for artists to tweak eyebrows, eyelids, and mouth independently.

  GPT-Ada sculpted the landscape—ridges, roots, ferns—plus grass that bends as Skye passes, lake reflections, and glider physics that account for wind and gravity. For missions, the team used another Codex-built tool to place characters, write dialogue, and draw a route on a 3D map; OpenAI says that about an hour after handing over the map and details, they were playing the quest. The research-preview build is downloadable for Mac and Windows (about **1.8 GB**); OpenAI notes performance may vary and it may not run on all devices.

  ### *Bite Size Town*

  The second project started as a one-week game jam with early concept art from ChatGPT Images 2.6. With GPT-Ada in Codex, the team could play early versions of competing ideas in a single afternoon. After testing dozens of prototypes—and drawing on conversations with Epic Games specialists across art, design, lighting, physics, and rendering—they landed on *Bite Size Town*: you begin as a stapler small enough to bite a wooden apple, then grow until a house fits between your jaws. The build uses Unreal Engine **5.9**. Mac and Windows downloads are listed as coming soon; OpenAI expects Windows 11 and macOS 14 or later.

  The hard problem was convincing destruction at many scales. For a wooden duck example, GPT-Ada produced the model plus **16** larger chunks and **37** smaller fragments, mapped wood grain continuously across pieces, set up a nested Geometry Collection for Unreal’s Chaos Physics, and animated the chomp—work OpenAI says took about **four hours** with Codex and design references, then scaled to roughly **600** distinct breakable objects.

  OpenAI also shows how raising GPT-Ada’s reasoning effort improves concept-art-to-3D character, animation, and visual-effects examples in Unity (with the Unity CLI), Unreal Engine, and Blender, and includes prompts so others can try the same steps.
whyItMatters: |
  Film studios usually wait until a movie is finished before adapting it as a game. Here a playable *CRITTERZ* island and an original Unreal prototype grew beside the film and the model, with filmmakers saying player-side discoveries are feeding ideas back into the movie. For game teams, the practical gain is parallel prototyping: more ideas get a playable afternoon instead of a weeks-long bet on one sketch.

  This sits next to the agent-in-editor shift already on this site—[Unreal Engine 5.9 and Blender bridges](/stories/agents-drive-unreal-and-blender), [Talos Engine for agents](/stories/talos-engine-for-agents), and [Physika’s open physics bake](/stories/physika-open-source-physics-engine). Both games are OpenAI research previews and company-reported builds, not shipped commercial titles.
hero:
  image: "/media/stories/gpt-ada-critterz-games.jpg"
  alt: "Third-person CRITTERZ gameplay still from OpenAI: a fluffy white horned character stands in tall grass and ferns facing a mossy woven village along a stream, with a compass HUD showing a nearby objective."
  credit: "OpenAI"
  creditUrl: "https://openai.com/index/next-generation-game-development/"
  kind: photo
  focus: center
  videoUrl: "https://vimeo.com/1256886992"
  videoTitle: "A gameplay tour of the island in CRITTERZ"
sources:
  - type: blog
    title: "The next generation of game development"
    url: "https://openai.com/index/next-generation-game-development/"
    author: "OpenAI"
    publication: "OpenAI"
  - type: blog
    title: "Introducing OpenAI Voyager"
    url: "https://openai.com/index/voyager/"
    author: "OpenAI"
    publication: "OpenAI"
  - type: other
    title: "CRITTERZ research preview (Mac)"
    url: "https://cdn.openai.com/ctf-cdn/17bce258-4161-41af-982f-6ce1a4db4be9/01c428075145282b0f4aacfde4f8c357.zip"
    author: "OpenAI"
    publication: "OpenAI CDN"
  - type: other
    title: "CRITTERZ research preview (Windows)"
    url: "https://cdn.openai.com/ctf-cdn/4bcd248e-1cd1-484b-89e8-189a00488009/f1885ba2c225daafa9039f35bd6468d3.zip"
    author: "OpenAI"
    publication: "OpenAI CDN"
  - type: other
    title: "Native Foreign"
    url: "https://nativeforeign.co/"
    publication: "Native Foreign"
  - type: other
    title: "Amersia"
    url: "https://amersia.ai/"
    publication: "Amersia"
people:
  - name: OpenAI
    handle: OpenAI
    why: "Published the GPT-Ada game-development write-up, the CRITTERZ and Bite Size Town research previews, and the Voyager program that supplies the model."
---

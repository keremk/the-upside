---
title: "Claude Opus 5.6 models all of Istanbul in Blender, building by building"
date: "2026-12-27"
originalDate: "2026-12-24"
status: published
category: filmmaking
summary: "Erman Anit of Yonder Vast reports that Claude Opus 5.6 modelled Istanbul in Blender on real footprints, streets and terrain—1.16 million buildings and more, by his figures—and is wiring camera moves and 3D renders into a video pipeline with a lens-simulation module called Look."
whatHappened: |
  On 24 December 2026, Erman Anit (`@ermnanit`), co-founder of Yonder Vast (`@yondervastai`), posted that Claude Opus 5.6 had modelled **all of Istanbul in Blender** on real building footprints, street layouts and terrain, using reference photos, architectural drawings, open mapping data and municipal parcel records, and delegating work to sub-agents. His reported figures for that first sprint: in **58 hours**, **1.16 million** buildings, **36,000 km** of roads, **55,000** named streets, **40 million** trees, **300** landmarks built one by one, the old city walls stone by stone, and **1.7 million** gravestones—and "the whole city opens on a Mac mini."

  By 26 December he said the run had reached **104h20m**, with finer details underway. He describes a camera setup, the model finding a matching street, and a video model enhancing the 3D render so geography, camera angles and building placement stay fixed rather than left to the video model's imagination. Landmark interiors and home furnishing by neighbourhood were still in progress.

  On 27 December the clock stood at **125h18m**. Windows were being done facade by facade; groups of agents were researching neighbourhoods ahead of interiors. The planned workflow feeds camera moves and 3D renders into a video model, then through a lens-simulation module called **Look** inside Yonder Vast, eventually in one UI. In a reply on method, Anit wrote that Blender starts from real footprints, streets and terrain, then uses reference photos and drawings, and that "the model decides how to break down the work and delegate it to sub-agents."

  The project is unfinished and not open source. There is no public repo or demo. Anit says they will probably open-source it later but are building it for their own platform for now, and are aiming for early access in mid-January. The scale figures are his own reports.

  **Update, 2 January:** On 28 December 2026 Anit posted previously unrecorded progress: the Istanbul scene file had reached **41 GB** without materials. He can fly around the city with WASD, go down to street level and scout locations. A virtual camera switches between **18mm** and **200mm** lenses, aperture **f/2** to **f/16**, ISO **100** to **3200**, and aspect ratios including **2.39:1** and **9:16**; he can change the time of day. Some stone textures went from around **4 MB** to **400 KB** after optimization, with no visible quality loss by his account. Loading detailed neighborhoods can still stutter; Zone 1 is the most detailed. On 29 December he compared 18mm and 200mm shots of the city. No newer Istanbul release or open-sourcing has appeared; the caveats above still hold.
whyItMatters: |
  A walkable, geographically fixed 3D city gives filmmakers camera control that generative video alone does not: you pick the street and the move, then let a video model finish the look. It sits with other reconstructed places and sets on this site, from [Constantinople circa 1150 in Unreal](/stories/constantinople-1150-unreal) to [filmmakers rebuilding lost buildings and sets in 3D](/stories/film-sets-rebuilt-in-3d), and with [OpenCities](/stories/opencities-open-source-3d-map), the open map of real cities anyone can build on.

  This remains one team's work-in-progress demo for their own platform, not a finished product others can download today.
hero:
  image: /media/stories/istanbul-3d-opus-blender.jpg
  alt: "Sunlit hillside of red-roofed Istanbul buildings in the 3D Blender model, with a red clock-tower building under a dome and a white domed pavilion in the foreground."
  credit: "Erman Anit (@ermnanit)"
  creditUrl: "https://x.com/ermnanit/status/2137147691083694566"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/ermnanit/status/2136114171053789210"
    name: "Erman Anit"
    handle: ermnanit
    text: "Claude Opus 5.6 is absolutely insane.\n\nIn 58 hours, it modelled all of Istanbul in Blender, on real footprints, real streets and real terrain:\n\n1.16 million buildings\n36,000 km of roads\n55,000 named streets\n40 million trees\n300 landmarks, built one by one\nThe old city walls, stone by stone, half-ruined like they are today\n1.7 million gravestones\n\nAnd the whole city opens on a Mac mini.\n\nSoon I'll type in a street name and jump straight into it.\n\nThe entire city is mine now. And I won't have to ask anyone for permission to experiment with it. 😎😎"
    posted: "2026-12-24"
  - type: x
    url: "https://x.com/ermnanit/status/2136826935921549422"
    name: "Erman Anit"
    handle: ermnanit
    text: "Opus 5.6 has been running for 104 hours and 20 minutes now, and it’s still going.\n\nI’ve been feeding it some of your comments, and it’s started delegating them to sub-agents. I guess @claudeai doesn’t want to lose focus on the main task.\n\nWe’ve already modelled 1.16 million buildings across Istanbul in 3d. We're still working on the finer details, but we’re finally starting to see tangible results.\n\nWe haven’t hooked up the UI yet, but I can already describe a camera setup and the kind of shot I want, and it can find a street in Istanbul that fits.\n\nIt then takes the 3D render and enhances it with a video model. This way, we’re not leaving the geography, camera angles, or building placement to the video model’s imagination.\n\nIt’s still working on the interiors of some landmarks. Next up is furnishing homes based on the neighbourhoods they’re in.\n\nLet’s see how far we can push this.\n\nIstanbul wasn’t built in a week either, so I’d say we’re doing alright :)"
    posted: "2026-12-26"
  - type: x
    url: "https://x.com/ermnanit/status/2137147691083694566"
    name: "Erman Anit"
    handle: ermnanit
    text: "☕️ Opus 5.6 just passed 125 hours and 18 minutes working on Istanbul. Every time I give it feedback on a sprint, a few more tasks end up in the queue. So somehow the to-do list keeps getting longer.\n\nThe progress is pretty good though.\n\nOne of the biggest realism improvements has been the building facades. Instead of randomly placing windows, it’s now working on individual facades. I’m sure quite a few of them are still off, but once you pull the camera back for a wide shot, it looks pretty damn good.\n\nA little more on how the agents are working together.\n\nI mostly talk to one agent, and it decides how to split the work among the others. Right now, groups of agents are researching the socioeconomic makeup of individual neighbourhoods. They’ll use that information when they start working on the interiors.\n\nI’m particularly curious about this one because they’ve actually gone out and collected photos of how people decorate their homes in those neighbourhoods. They’re making very good use of Wikimedia.\n\nThe group working on historical buildings and major landmarks does nothing else. Researching the history of a single church in Balat somehow took them all the way to Vienna.\n\nWhat I find interesting is how much the orchestrating agent learns from each of these little groups. They keep coming back with incredibly specific bits of information.\n\nI’ve also had to hire some building inspectors.\n\nThere’s a random cube sitting in the middle of Bebek. So I sent a group of agents out to look for similar empty boxes across the city. They report back with the locations, and another group will handle them. :)\n\nMy part is figuring out how to shoot in this city.\n\nWe’re building a workflow that takes camera movement and renders from the 3D scene and feeds them into a video model, along with various texture and cinematography references.\n\nThe output then goes through a module we’ve built inside @yondervastai called Look.\n\nLook basically simulates the way different cinema lenses displace pixels across the frame. I find that introducing some of those optical imperfections makes AI-generated footage feel a lot more believable.\n\nYou can apply different lens simulations to both stills and video. We could skip this step entirely, but honestly, it looks way cooler with it on.\n\nEventually all of this will be wired up to a single UI.\n\nLet’s see how that turns out. I’ll keep you guys posted.\n\nHopefully that cube will be gone by the next update."
    posted: "2026-12-27"
  - type: x
    url: "https://x.com/ermnanit/status/2137115690096001526"
    name: "Erman Anit"
    handle: ermnanit
    text: "Hey Stelios! We’re using Blender. It starts with real building footprints, street layouts and terrain data, then uses reference photos and architectural drawings to work out proportions and finer details.\n\nThe model decides how to break down the work and delegate it to sub-agents. We just give it the search skills it needs to find the relevant data. Everything it’s working with comes from publicly available sources on the internet."
    posted: "2026-12-27"
  - type: x
    url: "https://x.com/ermnanit/status/2136943354990780633"
    name: "Erman Anit"
    handle: ermnanit
    text: "@oteberiden35_ @claudeai İleride muhtemelen açık kaynak yapacağız. Ama  şu an kendi platformumuz @yondervastai için geliştiriyoruz."
    posted: "2026-12-26"
  - type: x
    url: "https://x.com/ermnanit/status/2136918134384713855"
    name: "Erman Anit"
    handle: ermnanit
    text: "Thanks Murad! We’re building this for our own platform, @yondervastai. We’re aiming for early access in mid-January.\n\nWe’ve just added a token counter, but we don’t have an accurate cost estimate yet since we’re part of the Claude Startup Program.\n\nWe’re also planning to let users import their own 3D models, along with a built-in asset library. But that’s coming a little later.\n\nAs for the cats, I don’t think we can legally call it Istanbul without them 😸"
    posted: "2026-12-26"
  - type: x
    url: "https://x.com/ermnanit/status/2137611983255962012"
    name: "Erman Anit"
    handle: ermnanit
    posted: "2026-12-28"
  - type: x
    url: "https://x.com/ermnanit/status/2137900169030975881"
    name: "Erman Anit"
    handle: ermnanit
    posted: "2026-12-29"
people:
  - name: Erman Anit
    handle: ermnanit
    why: "Yonder Vast co-founder posting the Claude Opus 5.6 Blender build of Istanbul on real footprints and streets, with agent-driven detail work and a Look lens-simulation pipeline."
---

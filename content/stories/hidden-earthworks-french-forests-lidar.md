---
title: "A student and three AI agents map 116 earthworks under French forests"
date: "2026-12-31"
originalDate: "2026-12-21"
status: published
category: work
summary: "Columbia student Hassam Gani had Codex, Gemini and Claude scan France's public laser maps through the trees for 47 hours, and flagged 116 possible earthworks he could not find in heritage records. The coordinates are now with archaeologists."
whatHappened: |
  France's national mapping agency, IGN, publishes a laser survey of the whole country, LiDAR HD. An aircraft fires laser pulses down through the canopy, and enough of them reach the forest floor to map the ground under the trees. **Hassam Gani** ([@HassamAbdulGani](https://x.com/HassamAbdulGani/status/2135050162708123857)), who studies computer science and math at Columbia, used it to look for human-made banks, ditches and enclosures hidden in woodland.

  His [write-up](https://beneath-the-trees.vercel.app/writeup) lays out the run:

  - He started with **22,070 km²** across 119 forest zones and set aside open or steep ground, leaving **5,813 km²** for close screening.
  - From one Mac, three agents running on standard subscriptions looked at shaded terrain maps one square kilometre at a time: Codex on GPT-6.3 Astra (2,493 km²), Gemini 4 Neon (1,907 km²) and Claude Opus 5.5 (1,413 km²). The search ran **47 hours**, from 17 to 19 December 2026.
  - Each flagged shape was checked against the original heights, aerial photographs and maps going back to the 1750s, and against public heritage records. That left **116** sites he could not find in public heritage records.

  He keeps the exact locations private to protect the sites. He has [sent the coordinate files](https://x.com/HassamAbdulGani/status/2135050163949564415) to France's regional archaeology offices and published a SHA-256 receipt so the list can be matched later.
whyItMatters: |
  Laser surveys have already revealed lost Maya cities and Roman roads, but each scan still has to be read by someone. Here, ordinary AI subscriptions did a first pass over an area bigger than many countries' forests in two days. That turns a public dataset into a list of places for experts to visit.

  None of the 116 is confirmed yet. Some may turn out to be natural landforms or old forestry work, and only archaeologists on the ground can say. The method is public and repeatable, so the regional offices can test it and other people can run it on other countries' open scans.
hero:
  image: "/media/stories/hidden-earthworks-french-forests-lidar.jpg"
  alt: "A shaded 3D model of bare forest floor in Indre, with trees removed from the laser scan, showing a rectangular enclosure of raised banks."
  credit: "Hassam Gani, Beneath the Trees (IGN LiDAR HD data)"
  creditUrl: "https://beneath-the-trees.vercel.app/writeup"
  kind: "photo"
sources:
  - type: "blog"
    title: "How I found 116 earthworks in French forests"
    url: "https://beneath-the-trees.vercel.app/writeup"
    author: "Hassam Gani"
    publication: "Beneath the Trees"
  - type: "x"
    url: "https://x.com/HassamAbdulGani/status/2135050162708123857"
    name: "Hassam Gani"
    handle: "HassamAbdulGani"
    text: "I've found 116 hidden earthworks under French forests. France released public 0.5 m LiDAR scans that see straight through dense forest canopy. So I had AI sweep 22,070 km² in 47 hours and check the finds against 270 years of maps and public heritage records."
    posted: "2026-12-21"
  - type: "x"
    url: "https://x.com/HassamAbdulGani/status/2135050163949564415"
    name: "Hassam Gani"
    handle: "HassamAbdulGani"
    posted: "2026-12-21"
people:
  - name: "Hassam Gani"
    handle: "HassamAbdulGani"
    why: "Columbia student who ran three AI agents over France's open laser scans and published the method, the checks and a receipt for the 116 sites."
---

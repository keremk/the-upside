---
title: "OpenCities puts real cities in 3D so game makers stop rebuilding them"
date: "2026-12-27"
originalDate: "2026-12-24"
status: published
category: gamedev
summary: "William Zhu launched OpenCities, an open-source three.js map of cities, towns and national parks—156 places so far—that anyone can roam in the browser, embed with mountCity, or grow with coding agents."
whatHappened: |
  On 24 December 2026, William Zhu (`@WilliamZhu3541`) started **OpenCities**, a 3D map of cities, towns and national parks anyone can build on, so developers do not rebuild a whole city for each game. Launch posts for Tokyo and Paris put it plainly: "Every time a developer wants to set a game in Tokyo, they have to build the whole city from scratch. So we made OpenCities."

  The site is [opencities.dev](https://opencities.dev); the code is on GitHub under the **MIT** license, and the city data is mostly **ODbL**. A browser **three.js** viewer shows outlines, streets and water from OpenStreetMap. Many heights come from public laser scans or city records; the rest are estimated. Window patterns and most wall colours are typical of each place rather than per-building records. Visitors roam on foot, in a jumping car or on a magic carpet and can meet others. The map embeds with `mountCity` and no key, and there is a read-only MCP server.

  On 27 December the places index listed **156** places, still growing through contributor pull requests. The map is **not** a generative model. It is built for contributions by coding agents—the README ships a paste-in prompt for Claude Code, Codex, Antigravity or Grok Build—and building facts are fetched live from the web by Exa.
whyItMatters: |
  Game and interactive projects often spend a large share of their budget rebuilding places that already exist on open maps. A shared, free 3D base that agents can improve one building at a time lowers that cost, and sits with other agent-driven 3D craft on this site such as [agents working inside Unreal Engine and Blender](/stories/agents-drive-unreal-and-blender) and [Claude Opus modelling Istanbul in Blender](/stories/istanbul-3d-opus-blender).

  Heights and facades are still a mix of measured, estimated and typical looks, and live facts from the web can be wrong until a contributor adds a checked source.
hero:
  image: /media/stories/opencities-open-source-3d-map.jpg
  alt: "OpenCities Paris view: the Eiffel Tower and the Seine with an avatar on a magic carpet over the city."
  credit: "William Zhu (@WilliamZhu3541) / OpenCities, map data © OpenStreetMap contributors"
  creditUrl: "https://x.com/WilliamZhu3541/status/2136779067710226706"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/WilliamZhu3541/status/2136276660970242515"
    name: "William Zhu"
    handle: WilliamZhu3541
    text: "Every time a developer wants to set a game in Tokyo, they have to build the whole city from scratch.\n\nSo we made OpenCities, a 3D map of cities, towns, and national parks that anyone can build on.\n\nIt's 100% open source, so you can use Tokyo in your own project for free or add your own city.\n\nLink in comments."
    posted: "2026-12-25"
  - type: x
    url: "https://x.com/WilliamZhu3541/status/2136779067710226706"
    name: "William Zhu"
    handle: WilliamZhu3541
    text: "Every time a developer wants to set a game in Paris, they have to build the whole city from scratch.\n\nSo we made OpenCities, a 3D map of cities, towns, and national parks that anyone can build on.\n\nIt's 100% open source, so you can use Paris in your own project for free or add your own city.\n\nLink in comments."
    posted: "2026-12-26"
  - type: x
    url: "https://x.com/WilliamZhu3541/status/2136081728754143260"
    name: "William Zhu"
    handle: WilliamZhu3541
    text: "william-wei-zhu started OpenCities, the open-source 3D map. https://opencities.dev/contributors/william-wei-zhu"
    posted: "2026-12-24"
  - type: other
    title: "OpenCities"
    url: "https://opencities.dev"
    author: "William Zhu"
    publication: "opencities.dev"
  - type: other
    title: "william-wei-zhu/opencities"
    url: "https://github.com/william-wei-zhu/opencities"
    author: "William Zhu"
    publication: "GitHub"
people:
  - name: William Zhu
    handle: WilliamZhu3541
    why: "Launched OpenCities, the open-source three.js 3D map of real cities and parks that coding agents and developers can grow and embed without a key."
---

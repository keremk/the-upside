---
title: "Harvard's Mobilio app helps blind walkers navigate with a phone"
date: "2027-01-02"
originalDate: "2026-08-24"
status: published
category: accessibility
summary: "Harvard SEAS researchers built Mobilio, an on-phone navigation app for people who are blind or have low vision; a small trial found faster outdoor routes and fewer indoor obstacle contacts than Google Maps with a cane."
whatHappened: |
  Harvard SEAS researchers developed Mobilio, a smartphone app for people who are blind or have low vision. First author Raymond Liu (then a PhD student) worked with Patrick Slade. The work was published on 24 August 2026 in [*Nature Biomedical Engineering*](https://www.nature.com/articles/s41551-026-01772-x).

  Before building it, the team surveyed over **100** blind or low-vision people. The app uses the phone camera, GPS, motion sensors and LiDAR if available, and runs entirely on the phone. A computer-vision model trained on pedestrian-view images recognizes sidewalks, crosswalks and roads, because many datasets come from cars. Continuous directional beeps guide the user, and the app personalizes the cues while the person walks. Code is on [Harvard-Slade-Lab/Mobilio](https://github.com/Harvard-Slade-Lab/Mobilio).

  In a trial, **14** volunteers from the Carroll Center for the Blind in Newton, Massachusetts, compared Mobilio plus cane with Google Maps plus cane. Outdoor routes were completed about **13%** faster; contact with obstacles on an indoor course fell by about **41%**. Reliability was comparable to a human guide.

  Liu has an older brother who is blind; supporting his independence shaped the project. The study is small; the team plans wider tests in Boston, and the technology is being pursued for commercialization. It is not yet available in app stores.
whyItMatters: |
  Phone maps built for sighted drivers often fail people who navigate by cane and sound. An app that runs on the device, learns from pedestrian views and personalizes beeps while walking is a concrete step toward independence. It sits with other accessibility tools on this site such as [StreetReaderAI](/stories/streetreaderai-open-source) and [Cornell’s Emote smart glasses](/stories/cornell-emote-smartglasses).

  Fourteen people is a first trial, not a city-wide rollout, and the product is not yet something anyone can download from a store.
hero:
  image: /media/stories/harvard-mobilio-blind-navigation.jpg
  alt: "Study participant walking outdoors with a white cane and a phone harness for Mobilio navigation."
  credit: "Liu et al. / Nature Biomedical Engineering"
  creditUrl: "https://www.nature.com/articles/s41551-026-01772-x"
  kind: photo
  focus: center
  fit: contain
sources:
  - type: blog
    title: "Smartphone navigation app for people with blindness and low vision"
    url: "https://seas.harvard.edu/news/smartphone-navigation-app-people-blindness-and-low-vision"
    author: "Harvard SEAS"
    publication: "Harvard John A. Paulson School of Engineering and Applied Sciences"
  - type: paper
    title: "Improving outdoor navigation for people with blindness using an AI-driven smartphone application and personalized audio guidance"
    url: "https://www.nature.com/articles/s41551-026-01772-x"
    author: "Raymond Liu, Patrick Slade and colleagues"
    publication: "Nature Biomedical Engineering"
  - type: other
    title: "Harvard-Slade-Lab/Mobilio"
    url: "https://github.com/Harvard-Slade-Lab/Mobilio"
    author: "Harvard Slade Lab"
    publication: "GitHub"
people: []
---

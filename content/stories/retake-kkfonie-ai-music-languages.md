---
title: "Two musicians are building programming languages so people and AI can write music"
date: "2027-01-02"
originalDate: "2027-01-01"
status: published
category: creative
summary: "Matthias Georgi launched Retake, an open music studio agents can drive as code, and Kieran Klaassen introduced kkfonie, a music language where modeled instruments and playing styles are written as text."
whatHappened: |
  Two musicians with deep code backgrounds are each building a programming language for music, so people and AI agents can write notes, instruments and performance detail as editable source rather than opaque audio files. They are parallel efforts, not a joint project.

  **Matthias Georgi and Retake.** On 27 December 2026, Matthias Georgi ([@mgeorgi](https://x.com/mgeorgi)) launched [Retake](https://nodetool.ai/retake/), describing it as “Not another prompt-to-MP3 generator. Retake is a music studio your agent can drive.” He said every note, synth and vocal is code: select a bar, describe the change, the agent updates the code, and you hear the new take live. It is local, open source and free under the [MIT-licensed nodetool-ai/retake](https://github.com/nodetool-ai/retake) repo. Under the hood it uses synthesized Minimoog-style synths, vocal modeling and drums, written in the [Blood](/stories/blood-programming-language) programming language for real-time audio; the agent changes only the highlighted bars and preserves manual edits. A built-in comparison lets B play the previous version. There is no built-in AI model; the project has been tested with Claude Code. Platforms are macOS and Linux, with Windows experimental.

  By 28 December he had added MIDI recording and MIDI Learn, then a sampler, audio tracks, time-stretching, looping, global shuffle and 29 instruments, and said everything heard in [his feature video](https://x.com/mgeorgi/status/2137628760832627040) was made in Retake. He described Retake as an early prototype for writing music as code with control over every note and parameter; some modeling is in C++, with strings in Blood.

  **Kieran Klaassen and kkfonie.** On 1 January 2027, Kieran Klaassen ([@kieranklaassen](https://x.com/kieranklaassen)), who studied classical composition and works on Every’s frontier team, [introduced kkfonie](https://x.com/kieranklaassen/status/2139036958034665621), his own programming language for music—named as a play on “cacophony” with his initials. It starts with an orchestra of strings, brass, winds, voices, piano and effects. There are no samples; everything is modeled in code. The writer specifies notes and how they are played, such as vibrato, bow force and sul tasto (near the fingerboard). He says violin legato still does not sound right, and plans to blend instrument models for new sounds. In his demo he says Opus 5.6 and Astra 6.3 wrote the tracks while he worked on how they sound.

  Compositions are written as text and can be exported; he uses Blood as the compiler, and is trying to make an AI-expressive notation. On 2 January he shared further experiments, including a gamelan-inspired piece and a piece after Messiaen with musical birdsong. kkfonie is **not open-sourced yet**. He wrote “More coming soon, and I'm open sourcing it,” and when asked on 1 January when he would release it, [replied](https://x.com/kieranklaassen/status/2139045843311194221) “Early next week.”

  On 2 January the two discussed modularity: Kieran told Matthias that his physical modeling is modular and that he is adding package support for Blood.
whyItMatters: |
  Most AI music tools hide the score inside a prompt-to-file box. Retake and kkfonie push the other way: music as source code that an agent can read, change and audition, with human edits kept. That sits with other audio work on this site, from [Meta’s Stem Fission music separation](/stories/meta-stem-fission-music-separation) and [media as short math](/stories/media-as-short-math) to [OpenAI’s sound generation in ChatGPT and Codex](/stories/openai-sound-generation-chatgpt-codex).

  Retake is already public and free to run locally; kkfonie is still a creator demo awaiting its promised open release. Both are early, and instrument realism—especially strings—is still being chased.
hero:
  image: /media/stories/retake-kkfonie-ai-music-languages.jpg
  alt: "Kieran Klaassen at his laptop beside the kkfonie demo interface listing unfinished tracks and mastering controls."
  credit: "Kieran Klaassen (@kieranklaassen)"
  creditUrl: "https://x.com/kieranklaassen/status/2139036958034665621"
  kind: photo
  focus: center
  videoUrl: "https://x.com/kieranklaassen/status/2139036958034665621"
  videoTitle: "Kieran Klaassen demonstrates his kkfonie music language"
  videoFileUrl: "https://video.twimg.com/amplify_video/2139036660956332032/vid/avc1/1280x720/SI6UyDLIrdda-o2q.mp4"
  videoFileUrlSmall: "https://video.twimg.com/amplify_video/2139036660956332032/vid/avc1/640x360/UZTfGYho0EmfQaUX.mp4"
sources:
  - type: x
    url: "https://x.com/mgeorgi/status/2137230422157177255"
    name: "Matthias Georgi"
    handle: mgeorgi
    text: "Not another prompt-to-MP3 generator. Retake is a music studio your agent can drive."
    posted: "2026-12-27"
  - type: x
    url: "https://x.com/mgeorgi/status/2137231021674569749"
    name: "Matthias Georgi"
    handle: mgeorgi
    posted: "2026-12-27"
  - type: x
    url: "https://x.com/mgeorgi/status/2137628760832627040"
    name: "Matthias Georgi"
    handle: mgeorgi
    posted: "2026-12-28"
  - type: x
    url: "https://x.com/mgeorgi/status/2137535613536813518"
    name: "Matthias Georgi"
    handle: mgeorgi
    posted: "2026-12-28"
  - type: x
    url: "https://x.com/mgeorgi/status/2137687345638101091"
    name: "Matthias Georgi"
    handle: mgeorgi
    posted: "2026-12-28"
  - type: other
    title: "nodetool-ai/retake"
    url: "https://github.com/nodetool-ai/retake"
    author: "Matthias Georgi / NodeTool"
    publication: "GitHub"
  - type: other
    title: "Retake"
    url: "https://nodetool.ai/retake/"
    author: "NodeTool"
    publication: "nodetool.ai"
  - type: x
    url: "https://x.com/kieranklaassen/status/2139036958034665621"
    name: "Kieran Klaassen"
    handle: kieranklaassen
    posted: "2027-01-01"
  - type: x
    url: "https://x.com/kieranklaassen/status/2139048527045046403"
    name: "Kieran Klaassen"
    handle: kieranklaassen
    posted: "2027-01-01"
  - type: x
    url: "https://x.com/kieranklaassen/status/2139050057110548689"
    name: "Kieran Klaassen"
    handle: kieranklaassen
    posted: "2027-01-01"
  - type: x
    url: "https://x.com/kieranklaassen/status/2139092661101277357"
    name: "Kieran Klaassen"
    handle: kieranklaassen
    posted: "2027-01-01"
  - type: x
    url: "https://x.com/kieranklaassen/status/2139045843311194221"
    name: "Kieran Klaassen"
    handle: kieranklaassen
    text: "Early next week"
    posted: "2027-01-01"
  - type: x
    url: "https://x.com/kieranklaassen/status/2139303889191252015"
    name: "Kieran Klaassen"
    handle: kieranklaassen
    posted: "2027-01-02"
  - type: x
    url: "https://x.com/kieranklaassen/status/2139303893985005901"
    name: "Kieran Klaassen"
    handle: kieranklaassen
    posted: "2027-01-02"
  - type: x
    url: "https://x.com/kieranklaassen/status/2139303896929739094"
    name: "Kieran Klaassen"
    handle: kieranklaassen
    posted: "2027-01-02"
  - type: x
    url: "https://x.com/kieranklaassen/status/2139281061565890939"
    name: "Kieran Klaassen"
    handle: kieranklaassen
    posted: "2027-01-02"
people:
  - name: "Matthias Georgi"
    handle: mgeorgi
    why: "Musician and engineer with decades in music and code who launched the open-source, agent-driven Retake music studio at NodeTool."
  - name: "Kieran Klaassen"
    handle: kieranklaassen
    why: "Works at Every and studied classical composition; introduced kkfonie, a music programming language of modeled instruments written as code."
---

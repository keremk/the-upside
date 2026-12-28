---
title: "Three lines of Python read handwritten digits in 154 bytes"
date: "2026-12-28"
originalDate: "2026-12-27"
status: published
category: computer-science
summary: "Cambridge's Miles Cranmer used Astra and his PySR search tool to find a handwritten-digit classifier that scores 95% on MNIST and fits, weights included, in 154 bytes of code."
whatHappened: |
  On 27 December 2026, Miles Cranmer (`@MilesCranmer`), an assistant professor at the University of Cambridge, posted a classifier for **MNIST**, the classic set of handwritten digits. It is three short lines of Python. Cranmer says it reaches **95%** accuracy in **154 bytes**, weights included, and that he found it with **Astra** and **PySR**, the symbolic-regression tool he created.

  The program first measures how brightness changes across the image, then runs that through an inverse Fourier transform and keeps **57** numbers. The odd string of 57 characters in the code is the model itself: raising each character's value to ten different powers produces a table of **570** weights. Multiplying the two gives a score for each digit from 0 to 9.

  Cranmer set his own rules: plain Python, only printable characters, no imports besides NumPy, and no fitting on the test set, which he notes "relies on trust." Within hours, others in the replies posted shorter variants. One user, aiusecaneverything (`@SolsticeEm73365`), shared a 147-byte version it says scores 95.26%.
whyItMatters: |
  A single raw MNIST image takes 784 bytes, so the whole recognizer is smaller than one picture it reads. Shrinking a model this far forces the search to find a clever structure rather than more parameters, which is the same idea behind using AI to find compact equations in science.

  MNIST is a toy benchmark, and 95% is well below what ordinary networks reach on it. The accuracy is the author's own figure. It sits next to [Claude's hand-written maze transformer](/stories/looped-weight-space-programming-claude-mazes) as another case of AI helping design a tiny model.
hero:
  image: /media/stories/mnist-classifier-154-bytes.jpg
  alt: "A hand-drawn digit 8 beside its classification as 8, with the three lines of Python code below."
  credit: "Miles Cranmer (@MilesCranmer)"
  creditUrl: "https://x.com/MilesCranmer/status/2137236204248764563"
  kind: photo
  fit: contain
sources:
  - type: x
    url: "https://x.com/MilesCranmer/status/2137236204248764563"
    name: "Miles Cranmer"
    handle: MilesCranmer
    text: "I made the world's smallest MNIST classifier (95% in 154 bytes, weights included)!\n\nfrom numpy import*\nd=gradient\np=argmin([*b\"+0GZe1hI-YUmra./_J&UyWxx=xq3f+2_e|#p&fw&0 &SsG-R.b%]Ho@9P\"]**c_[11:21]@\nfft.irfftn(X*d(d(X))).T[:,:3].flat[:57])\n\nFound with Astra + PySR. How it works:"
    posted: "2026-12-27"
  - type: x
    url: "https://x.com/MilesCranmer/status/2137489204334506114"
    name: "Miles Cranmer"
    handle: MilesCranmer
    text: "Self-imposed rules:\n* Only Python. Using a \"golf language\" to compress things is much less interesting than finding algorithmic improvements.\n* Only printable ASCII characters.\n* Only import is numpy. I consider this reasonable because it's found in most environments and handles basic numerical processing. Using pylab to shorten the fft module doesn't count (astra suggested this, which I rejected).\n* No fitting weights on the test set. (This one relies on trust!)"
    posted: "2026-12-28"
  - type: x
    url: "https://x.com/SolsticeEm73365/status/2137307196853739661"
    name: "aiusecaneverything"
    handle: SolsticeEm73365
    posted: "2026-12-27"
  - type: other
    title: "Can an AI Model Be Built With Just 154 Bytes? 3 Lines of Code Deliver 95% High Accuracy"
    url: "https://eu.36kr.com/en/p/4131369041077760"
    author: "机器之心"
    publication: "36Kr"
people:
  - name: "Miles Cranmer"
    handle: MilesCranmer
    why: "Cambridge assistant professor working on AI for the physical sciences and creator of PySR, who posts compact, inspectable models found with AI."
---

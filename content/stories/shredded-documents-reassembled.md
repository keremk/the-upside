---
title: "An AI rebuilt shredded pages from one photo, a puzzle computers have chased since 1964"
date: "2026-12-16"
originalDate: "2026-12-15"
status: published
category: computer-science
summary: "A student cut four documents in what he called a cross-cut shredder, took one overhead photo of the pile, and GPT-6.3 Astra put every page back together in about 20 minutes."
whatHappened: |
  On 15 December 2026, thijs, a 20-year-old Stanford student who previously worked on robotics at OpenAI, posted a one-minute video. He fed four documents through what he called a cross-cut shredder, spread the strips on a table, photographed them from above, and gave that single scan to GPT-6.3 Astra. He wrote that the model had "no prior context on the documents, or even how many", and that they "were recovered perfectly in just 20 minutes." The video shows the pile of strips on one side and the pages reassembling on the other, including a photo of a dog.

  The next day he added that in his experiments the reconstruction time grew far more slowly than the number of possible arrangements, and that documents that look different from each other can be worked on in parallel. The post passed 79,000 likes. He has offered original footage to journalists.

  This is one person's demonstration, not a published study. Some replies questioned how fine the shredder's cuts were. A community note pointed out that a 2011 DARPA contest had already shown shredded documents can be rebuilt.
whyItMatters: |
  Putting torn things back together is one of the oldest problems in computer vision. In 1964, Herbert Freeman and Lorenzo Garder published a computer method for solving jigsaw puzzles from the shapes of the pieces alone. In 2007, Erik and Martin Demaine showed that jigsaw puzzles belong to a class of problems computer scientists call NP-complete, the kind that get explosively harder as they grow. In 2010, an MIT team rebuilt pictures from more than 400 square tiles, then the largest puzzle solved in the research literature, after fixing only four to six tiles in place. Three years later, a genetic-algorithm solver took on puzzles of a size no one had attempted. Since 2016, solving jigsaw puzzles has even been used as a training exercise for vision networks.

  Shredded paper is the hard version. In 2011, DARPA's Shredder Challenge drew about 9,000 teams. The winners, a San Francisco team called "All Your Shreds Are Belong to U.S.", rebuilt five documents shredded into more than 10,000 pieces. It took them 33 days and nearly 600 person-hours. Custom vision software suggested matches, and people checked them.

  Torn archives are the sibling problem. The German Federal Archives hold about 16,000 bags of Stasi files torn up by hand in 1989 and 1990. People have rebuilt 1.7 million pages from 600 bags by hand, and a computer-assisted pilot reassembled about 91,000 pages from 23 bags. The archive says the bags that had been machine-shredded were destroyed in 1991 and were not rebuilt.

  What is new here is not that reassembly can be done. It is that a general-purpose model, given one photo and no special software, did it in minutes. thijs pointed in the same direction: "there's so much more it can do in scientific discovery and recovering ancient artifacts." The same skill applies to torn archives, broken pottery and damaged manuscripts. It has not been shown to be faster than every existing tool. That comparison has not been run.
hero:
  image: /media/stories/shredded-documents-reassembled.jpg
  alt: "Frame from thijs's video: a pile of shredded paper strips on the left and, on the right, the strips reassembled into a photo of a dog."
  credit: "thijs on X"
  creditUrl: "https://x.com/thijs/status/2132926162313920640"
  kind: photo
  focus: center
sources:
  - type: x
    url: "https://x.com/thijs/status/2132926162313920640"
    name: thijs
    handle: thijs
    text: "6.3 astra can reconstruct shredded documents given just an overhead scan of the shreds. i shredded four documents with a cross cut (secure) shredder. they were recovered perfectly in just 20 minutes. it had no prior context on the documents, or even how many!"
    posted: "2026-12-15"
  - type: x
    url: "https://x.com/thijs/status/2133025229496865203"
    name: thijs
    handle: thijs
    text: "if it can do this with shredded documents, there's so much more it can do in scientific discovery and recovering ancient artifacts. go explore!"
    posted: "2026-12-16"
  - type: x
    url: "https://x.com/thijs/status/2133122018803630527"
    name: thijs
    handle: thijs
    posted: "2026-12-16"
  - type: other
    title: "\"All Your Shreds Are Belong to U.S.\" Wins $50,000 DARPA Shredder Challenge"
    url: "https://techcrunch.com/2011/12/02/all-your-shreds-are-belong-to-u-s-wins-50000-darpa-shredder-challenge/"
    author: "TechCrunch"
    publication: "TechCrunch"
  - type: other
    title: "Shredder Challenge solved"
    url: "https://phys.org/news/2011-12-shredder.html"
    author: "DARPA"
    publication: "phys.org"
  - type: other
    title: "The Reconstruction of Torn Documents"
    url: "https://www.bundesarchiv.de/en/stasi-records-archive/the-reconstruction-of-torn-documents/"
    author: "German Federal Archives"
    publication: "Stasi Records Archive"
  - type: paper
    title: "Apictorial Jigsaw Puzzles: The Computer Solution of a Problem in Pattern Recognition"
    url: "https://doi.org/10.1109/PGEC.1964.263781"
    author: "H. Freeman and L. Garder"
    publication: "IEEE Transactions on Electronic Computers"
  - type: paper
    title: "Jigsaw Puzzles, Edge Matching, and Polyomino Packing: Connections and Complexity"
    url: "https://erikdemaine.org/papers/Jigsaw_GC/paper.pdf"
    author: "Erik D. Demaine and Martin L. Demaine"
    publication: "Graphs and Combinatorics"
  - type: paper
    title: "A Probabilistic Image Jigsaw Puzzle Solver"
    url: "https://people.csail.mit.edu/taegsang/JigsawPuzzle.html"
    author: "Taeg Sang Cho, Shai Avidan and William T. Freeman"
    publication: "CVPR 2010"
  - type: paper
    title: "A Genetic Algorithm-Based Solver for Very Large Jigsaw Puzzles"
    url: "https://openaccess.thecvf.com/content_cvpr_2013/html/Sholomon_A_Genetic_Algorithm-Based_2013_CVPR_paper.html"
    author: "Dror Sholomon, Omid David and Nathan S. Netanyahu"
    publication: "CVPR 2013"
  - type: paper
    title: "Unsupervised Learning of Visual Representations by Solving Jigsaw Puzzles"
    url: "https://arxiv.org/abs/1603.09246"
    author: "Mehdi Noroozi and Paolo Favaro"
    publication: "ECCV 2016"
people:
  - name: thijs
    handle: thijs
    why: "A Stanford student and builder who made the shredded-document demo, and posts follow-ups on how the reconstruction scales and what else it could recover."
---

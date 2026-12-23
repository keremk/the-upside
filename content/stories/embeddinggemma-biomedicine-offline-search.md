---
title: "DeepMind's EmbeddingGemma brings private, offline multimodal search to hospitals and labs"
date: "2026-12-23"
originalDate: "2026-12-17"
status: published
category: biology
summary: "EmbeddingGemma for Biomedicine maps medical images, clinical text, and single-cell profiles into one 768-dimensional space small enough to run search and RAG without patient records leaving the building."
whatHappened: |
  On 17 December 2026, Google DeepMind researchers Pranav Palleti and Shanfeng Zhang released **EmbeddingGemma for Biomedicine**, an open, lightweight multimodal embedding model built on Gemma 4. It maps medical images (chest X-rays, mammograms, pathology slides), clinical text, and single-cell gene expression profiles into a shared **768-dimensional** space so developers can search and retrieve across those modalities together.

  The model is modular: **270 million** parameters for text-only (~**550 MB** of model weight memory) or **440 million** for text and images (~**880 MB**), with compressed on-device versions starting under **200 MB** via LiteRT-LM and an **8,192-token** context window. Google DeepMind reports that it beats MedSigLIP on **26 of 27** imaging and clinical-text benchmarks in the model card, and that pairing it with open models such as [MedGemma 2](/stories/medgemma-2-for-developers) improves on-premises retrieval-augmented generation so hospitals and labs can run private, offline search and agentic RAG without patient records leaving their servers.

  Downloads are available on Hugging Face, Kaggle, and the Gemini platform under HAI-DEF terms, with demos for classification, similar-case search, guideline retrieval, and pathology. The demos are illustrative, not approved clinical products.
whyItMatters: |
  Health systems generate multimodal data they often cannot send to a cloud model. A compact, open embedding layer that stays inside the firewall is the missing piece between "we have the records" and "we can actually search them."

  Benchmark wins are Google DeepMind's own evaluations. The useful claim for a hospital is architectural: private multimodal retrieval that can ground a local model like MedGemma 2 without shipping charts off-site.
hero:
  image: /media/stories/embeddinggemma-biomedicine-offline-search.png
  alt: "Google DeepMind graphic for EmbeddingGemma for Biomedicine: medical imaging, clinical notes, cellular diagrams, and pathology slides arranged around the model name on a dark grid."
  credit: "Google DeepMind"
  creditUrl: "https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/"
  kind: photo
  focus: center
sources:
  - type: blog
    title: "Introducing EmbeddingGemma for Biomedicine"
    url: "https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/"
    author: "Pranav Palleti, Shanfeng Zhang"
    publication: "Google"
  - type: other
    title: "EmbeddingGemma for Biomedicine developer docs"
    url: "https://developers.google.com/health-ai-developer-foundations/embeddinggemma-biomed"
    author: "Google"
    publication: "Health AI Developer Foundations"
---

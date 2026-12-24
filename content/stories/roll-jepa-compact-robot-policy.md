---
title: "Roll-JEPA trains a compact robot policy on one consumer GPU"
date: "2026-12-22"
status: published
category: computer-science
summary: "Fan Yang and colleagues released Roll-JEPA, a 20–28M-parameter robot policy that reaches 96.7% on 40 LIBERO tasks after about two hours on one RTX 5090—and improves real-arm plug insertion and block stacking."
whatHappened: |
  Researchers from Tianjin University, HKUST, and Shenzhen University of Advanced Technology (SUAT)—Fan Yang and colleagues—released **Roll-JEPA** (arXiv:2612.37438), with open-source code on GitHub. It is a compact **20–28M-parameter** Joint-Embedding Predictive Architecture (JEPA) for robot manipulation.

  The technical idea is to train a visual encoder end-to-end with two complementary objectives: action-conditioned future latent prediction, which compresses away task-irrelevant appearance noise, and action supervision, which preserves control details and prevents representation collapse—**without** a separate target encoder, stop-gradient, or explicit anti-collapse loss.

  Efficiency and benchmarks: the base policy trains in about **2 hours** on a single consumer RTX 5090, reaching **96.7%** base (**97.3%** augmented) success across **40** LIBERO tasks (**86.1%** on LIBERO-Plus without fine-tuning), **86.3%** clean / **83.7%** randomized on **50** bimanual RoboTwin 2.0 tasks, **64.3%** on DexJoCo, and **91.7%** on Meta-World MT50. Compressing visual tokens from 384 dimensions down to 32 principal components without retraining still succeeded in **113** of **120** closed-loop trials.

  On a real **AgileX PiPER** robotic arm (50 trials per task), future prediction improved plug insertion from **58%** to **68%** and block stacking from **64%** to **76%**. The authors release base LIBERO code now; RoboTwin, DexJoCo, and Meta-World benchmark code releases are listed as planned.
whyItMatters: |
  Many robot policies either balloon in size or need exotic training tricks to keep representations from collapsing. Roll-JEPA’s claim is simpler: a small JEPA that predicts the future *and* the action can train on one consumer GPU and still transfer to a physical arm.

  Numbers are from the authors’ paper and project page. Real-world gains are on two PiPER tasks with fixed trial counts, and some benchmark code is still forthcoming.
hero:
  image: /media/stories/roll-jepa-compact-robot-policy.png
  alt: "Roll-JEPA highlights graphic: benchmark success rates for LIBERO, LIBERO-Plus, Meta-World, RoboTwin 2.0, and DexJoCo, plus single-GPU training times."
  credit: "Fan Yang et al. / Roll-JEPA"
  creditUrl: "https://teee000.github.io/Roll-JEPA/"
  kind: photo
  focus: center
  fit: contain
sources:
  - type: paper
    title: "Roll-JEPA: Compressing the World Without Losing Control"
    url: "https://arxiv.org/abs/2612.37438"
    author: "Fan Yang et al."
    publication: "arXiv"
  - type: other
    title: "teee000/Roll-JEPA"
    url: "https://github.com/teee000/Roll-JEPA"
    author: "Fan Yang et al."
    publication: "GitHub"
  - type: other
    title: "Roll-JEPA project page"
    url: "https://teee000.github.io/Roll-JEPA/"
    author: "Fan Yang et al."
    publication: "Project page"
---

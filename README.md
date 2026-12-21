<div align="center">

# Gravity & Flight

### Evidence-grounded reasoning for fine-grained remote sensing.

<p align="center"><em>“Flight is not the absence of gravity, but the art of working within its constraints.”</em></p>

<p align="center">
  <a href="https://arxiv.org/abs/2611.16408"><img src="https://img.shields.io/badge/arXiv-2611.16408-b31b1b.svg?style=flat-square" alt="G&amp;F paper on arXiv" height="24"></a>
  &nbsp;
  <a href="https://z0ngl1ng.github.io/Gravity-and-Flight/web/"><img src="https://img.shields.io/badge/Project-Website-3d637c.svg?style=flat-square" alt="Project website" height="24"></a>
  &nbsp;
  <a href="https://huggingface.co/zongling/Gravity_and_Flight-4B"><img src="https://img.shields.io/badge/HF_Model-Preview-80613b.svg?logo=huggingface&amp;style=flat-square" alt="Hugging Face model preview" height="24"></a>
  &nbsp;
  <a href="https://huggingface.co/datasets/zongling/Gravity_and_Flight-2K"><img src="https://img.shields.io/badge/HF_Dataset-Samples-526e80.svg?logo=huggingface&amp;style=flat-square" alt="Hugging Face dataset samples" height="24"></a>
</p>

<p align="center"><strong>English</strong> · <a href="README_zh.md">简体中文</a></p>

</div>

## Overview

Gravity and Flight (G&F) trains **Qwen3.5-4B** to use local visual evidence when answering questions about remote sensing images. In the harbor below, which waterfront is better suited for staging vehicles? Rows of vehicles, open pavement, and the proximity of berths all matter.

Our earlier work, [Filling Before Advancing (FBA)](https://github.com/Z0ngL1ng/filling-before-advancing), explored how models transfer knowledge across related scenes. G&F focuses on changes within a single domain. When the evidence changes, should the model revise its judgment, keep it, or give a less specific answer?

![G&F motivation: connect recognized objects and local evidence to a vehicle-staging judgment.](web/assets/papers/gf-motivation.webp)

*The two waterfronts appear in a single input image.*

## Method

![G&F's two-stage method: Evidence-of-Thought supervised fine-tuning followed by Relational Transfer Policy Optimization.](web/assets/papers/gf-method.webp)

1. **EoT-SFT** uses 1,008 demonstrations across 888 harbor images to teach the model to describe the scene, analyze the evidence, and answer the question.
2. **RTPO** uses 500 Anchor–Bridging image pairs. The model answers the same question independently for each image, then learns from feedback on the paired responses.

**Gravity** checks observations against the image. **Flight** checks how the model uses those observations and adapts its reasoning across the pair. **Task Check** scores each final answer. [How the checks work](docs/RESEARCH.md#complementary-verification)

> **Inference uses one image and one question.**

## Experimental Results

G&F improves on the base model across all six harbor evaluation sets, gaining **9.76 points** overall.

| Checkpoint | Overall | Δ vs. Base |
| --- | ---: | ---: |
| Qwen3.5-4B Base | 59.36 | — |
| EoT-SFT | 64.56 | +5.20 |
| **G&F** | **69.12** | **+9.76** |

**Overall** is the equal-weight mean of six scores on a 0–100 scale. We use HarborEval, OpenEval, and the single-image harbor subsets of VRSBench, RSVQA, OmniEarth, and VLRS-Bench. Each set uses its own scoring protocol. [Full comparison](docs/RESEARCH.md#harbor-evaluation)

## Resources

| Resource | Entry |
| --- | --- |
| **Paper** | [Gravity and Flight: Learning to Navigate Fine-Grained Remote Sensing Scenes](https://arxiv.org/abs/2611.16408) |
| **Research notes** | [Method and experiments](docs/RESEARCH.md) |
| **Dataset samples** | [Stage 1](https://huggingface.co/datasets/zongling/Gravity_and_Flight-2K/tree/main/stage1) · [Stage 2](https://huggingface.co/datasets/zongling/Gravity_and_Flight-2K/tree/main/stage2) · 3 demonstrations + 3 image pairs |
| **Release status** | [Follow artifact releases](RELEASE_STATUS.md) |
| **Documentation** | [Website source](web/) · [Local preview](docs/WEBSITE.md#view-the-website) · [Paper figures](docs/FIGURES.md) · [License scope](LICENSE_SCOPE.md) |

**Model weights and the full dataset are planned for staged release after paper acceptance.** The training and evaluation code is not yet public.

<details>
<summary><strong>Related work · Filling Before Advancing</strong></summary>

Zong et al. (2026), *Filling Before Advancing*.

| Paper | Project | Model | Dataset |
| :---: | :---: | :---: | :---: |
| [arXiv](https://arxiv.org/abs/2607.22205) | [Website](https://z0ngl1ng.github.io/filling-before-advancing/) | [HF preview](https://huggingface.co/zongling/FBA) | [CPRS preview](https://huggingface.co/datasets/zongling/CPRS) |

</details>

## Citation

FBA and G&F form a research line on remote sensing scene specialization. The BibTeX entries for both papers are provided below.

### Filling Before Advancing (FBA)

```bibtex
@article{zong2026fba,
  title   = {Filling Before Advancing: Capability-Gap-Driven Post-Training for Scenario-Specialized Remote Sensing {MLLMs}},
  author  = {Zong, Yuheng and Wang, Minghua and Zhao, Xin and Zhan, Zhi-Hui and Plaza, Antonio and Benediktsson, Jon Atli},
  journal = {arXiv preprint arXiv:2607.22205},
  year    = {2026},
  doi     = {10.48550/arXiv.2607.22205},
  url     = {https://arxiv.org/abs/2607.22205}
}
```

### Gravity and Flight (G&F)

```bibtex
@article{zong2026gravityandflight,
  title   = {Gravity and Flight: Learning to Navigate Fine-Grained Remote Sensing Scenes},
  author  = {Zong, Yuheng and Wang, Minghua and Zhao, Xin and Liu, Xiaobin and Deng, Yongjian and Eom, Chanho},
  journal = {arXiv preprint arXiv:2611.16408},
  year    = {2026},
  doi     = {10.48550/arXiv.2611.16408},
  url     = {https://arxiv.org/abs/2611.16408}
}
```

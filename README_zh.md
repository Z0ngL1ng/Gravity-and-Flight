<div align="center">

# Gravity & Flight

### 面向遥感视觉语言模型的细粒度证据化推理

<p align="center"><em>“飞行并非摆脱重力，而是与其约束相处的艺术。”</em></p>

<p align="center">
  <a href="https://arxiv.org/abs/2611.16408"><img src="https://img.shields.io/badge/arXiv-2611.16408-b31b1b.svg?style=flat-square" alt="G&amp;F 论文（arXiv）" height="24"></a>
  &nbsp;
  <a href="https://z0ngl1ng.github.io/Gravity-and-Flight/web/"><img src="https://img.shields.io/badge/Project-Website-3d637c.svg?style=flat-square" alt="Project website" height="24"></a>
  &nbsp;
  <a href="https://huggingface.co/zongling/Gravity_and_Flight-4B"><img src="https://img.shields.io/badge/HF_Model-Preview-80613b.svg?logo=huggingface&amp;style=flat-square" alt="Hugging Face model preview" height="24"></a>
  &nbsp;
  <a href="https://huggingface.co/datasets/zongling/Gravity_and_Flight-2K"><img src="https://img.shields.io/badge/HF_Dataset-Samples-526e80.svg?logo=huggingface&amp;style=flat-square" alt="Hugging Face dataset samples" height="24"></a>
</p>

<p align="center"><a href="README.md">English</a> · <strong>简体中文</strong></p>

</div>

## 概览

Gravity and Flight（G&F）训练 **Qwen3.5-4B** 根据遥感图像中的局部证据回答问题。以下图为例，哪一侧岸线更适合车辆集结？判断时需要结合车辆排列、可用硬化场地以及泊位的位置。

我们在前作 [Filling Before Advancing（FBA）](https://github.com/Z0ngL1ng/filling-before-advancing) 中探索了相关场景间的知识迁移。G&F 进一步关注同类场景中的细微变化。当局部证据发生变化时，模型应该调整结论、保持原判断，还是给出更保守的回答？

![G&F 动机：将物体识别与局部证据连接到车辆集结任务的判断。](web/assets/papers/gf-motivation.webp)

*图中两处岸线位于同一张输入图像中。*

## 方法

![G&F 两阶段方法：Evidence-of-Thought 监督微调与 Relational Transfer Policy Optimization。](web/assets/papers/gf-method.webp)

1. **EoT-SFT** 使用覆盖 888 张港口图像的 1,008 条示范，让模型学会描述场景、分析证据并回答问题。
2. **RTPO** 使用 500 对 Anchor–Bridging 图像。模型针对同一问题分别看图作答，再根据对两份回答的联合评价优化策略。

**Gravity** 检查观察是否符合图像。**Flight** 检查模型如何使用观察到的证据，以及两次回答之间的推理变化是否合理。**Task Check** 评估最终答案的正确性。[查看评分方法](docs/RESEARCH.md#complementary-verification)

> **推理时只需一张图像与一个问题。**

## 实验结果

G&F 在六个港口评测集上的得分均高于基座模型，综合得分提升 **9.76 分**。

| 模型阶段 | Overall | 相较 Base 提升 |
| --- | ---: | ---: |
| Qwen3.5-4B Base | 59.36 | — |
| EoT-SFT | 64.56 | +5.20 |
| **G&F** | **69.12** | **+9.76** |

**Overall** 为六项得分（0–100 分）的等权平均值。评测涵盖 HarborEval、OpenEval 以及 VRSBench、RSVQA、OmniEarth 和 VLRS-Bench 的单图港口子集，各项沿用原有评分规则。[查看完整对比](docs/RESEARCH.md#harbor-evaluation)

## 资源

| 资源 | 入口 |
| --- | --- |
| **论文** | [Gravity and Flight: Learning to Navigate Fine-Grained Remote Sensing Scenes](https://arxiv.org/abs/2611.16408) |
| **研究说明** | [方法与实验结果](docs/RESEARCH.md) |
| **数据集样例** | [Stage 1](https://huggingface.co/datasets/zongling/Gravity_and_Flight-2K/tree/main/stage1) · [Stage 2](https://huggingface.co/datasets/zongling/Gravity_and_Flight-2K/tree/main/stage2) · 3 条示范 + 3 个图像对 |
| **发布状态** | [查看资源开放进展](RELEASE_STATUS.md) |
| **仓库文档** | [网站源码](web/) · [本地预览](docs/WEBSITE.md#view-the-website) · [论文插图](docs/FIGURES.md) · [授权范围](LICENSE_SCOPE.md) |

**模型权重与完整数据集计划在论文录用后逐步开放。** 训练与评测代码尚未公开。

<details>
<summary><strong>前作引用与资源 · Filling Before Advancing</strong></summary>

Zong 等（2026），*Filling Before Advancing*。

| 论文 | 项目 | 模型 | 数据集 |
| :---: | :---: | :---: | :---: |
| [arXiv](https://arxiv.org/abs/2607.22205) | [项目官网](https://z0ngl1ng.github.io/filling-before-advancing/) | [HF 预览](https://huggingface.co/zongling/FBA) | [CPRS 预览](https://huggingface.co/datasets/zongling/CPRS) |

</details>

## 引用

FBA 与 G&F 构成面向遥感场景专精的系列工作。两篇论文的 BibTeX 引用如下。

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

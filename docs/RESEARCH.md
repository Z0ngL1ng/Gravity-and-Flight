# Gravity & Flight — method and experiments

[Paper](https://arxiv.org/abs/2611.16408) · [Project website](https://z0ngl1ng.github.io/Gravity-and-Flight/web/) · [中文概览](../README_zh.md) · [Release status](../RELEASE_STATUS.md)

When does a change in the image call for a different answer? Two harbors can both contain ships and quays, yet only one may have the open space near a berth needed to stage vehicles. We train the model to identify the observations that matter for the question and adjust its judgment as those observations change.

## Method

Our earlier work, [Filling Before Advancing (FBA)](https://github.com/Z0ngL1ng/filling-before-advancing), used Bridging-Conv to learn patterns shared across related scenes. G&F brings this idea to pairs of images within one domain. We start from **Qwen3.5-4B**, use LoRA, and keep the vision encoder frozen.

### Two stages and the training unit

1. **Evidence-of-Thought supervised fine-tuning (EoT-SFT).** We use 1,008 demonstrations covering 888 harbor images. Each demonstration connects a scene description to an analysis and a final answer.
2. **Relational Transfer Policy Optimization (RTPO).** We use 500 pairs of distinct images, each with a shared question. The model answers independently for each image. Comparing the two responses lets us reward how the model adapts its reasoning to the evidence.

The pairs cover three situations. In 372 pairs, a decisive detail changes the answer. In 77, irrelevant differences leave the judgment intact. In 51, limited visibility calls for a less specific answer.

**At inference, the model takes one image and one question.**

### Complementary verification

During training, each image has an Evidence Card listing visible facts. A Boundary Card for the pair records the task conditions, acceptable answers, and how the judgments relate. The model sees only the image and question.

| Check | What it measures | Score |
| --- | --- | ---: |
| Gravity G1 · Visual fidelity | Do the image and Evidence Card support the visual claims throughout the response? | 0–3 |
| Gravity G2 · Coverage | Does the initial description cover the relevant objects, attributes, and relations? | 0–3 |
| Flight F1 · Evidence use | Does the analysis apply the observations to the question and its conditions? | 0–5 |
| Flight F2 · Paired adaptation | Does the relationship between the two judgments follow from the evidence? | 0–5 |
| Task Check · Correctness | Does the final answer meet the requirements for that image? | 0–1 |

Gravity and Flight use separate calls to the same fixed judge. Flight works from the descriptions, analyses, and permitted task information. This lets us assess the reasoning separately from the accuracy of its visual premises. F2 assigns one score to the pair. The other checks score each response individually.

### Sampling, reward, and update

For each training pair, we sample six responses per image and randomly match them one-to-one. The reward combines task correctness, Gravity, and Flight, giving both images equal weight. We normalize rewards within the group and apply the same advantage to both responses in each matched pair. A KL penalty keeps the policy close to the frozen EoT-SFT checkpoint.

## Harbor evaluation

We evaluate on **HarborEval**, **OpenEval**, and the **single-image harbor subsets** of VRSBench, RSVQA, OmniEarth, and VLRS-Bench. Views of the same scene stay in the same split. Each set keeps its own scoring protocol. Open-ended evaluation uses a judge separate from the training verifier and includes blinded human review.

**Overall** is the equal-weight mean of the six scores on a 0–100 scale. G&F improves over Qwen3.5-4B on all six sets and leads on five. RSThinker scores highest on the VRSBench harbor subset.

### Main comparison

The scores below follow Table 1 of the [paper](https://arxiv.org/abs/2611.16408). Models differ in size and training budget. Data counts follow each model’s own accounting convention, and `n/r` means the count was unavailable.

| Model | Parameters | Data scale | Overall | HarborEval | VRSBench | RSVQA | OpenEval | OmniEarth | VLRS-Bench |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| LLaVA-1.5 | 7B | 1.2M | 36.87 | 46.22 | 37.44 | 27.26 | 45.75 | 32.32 | 32.20 |
| Qwen3.5 Base | 4B | n/r | 59.36 | 73.15 | 37.21 | 58.69 | 67.34 | 80.39 | 39.39 |
| GeoChat | 7B | 318K | 41.61 | 47.49 | 53.44 | 51.46 | 21.78 | 41.42 | 34.09 |
| SkySenseGPT | 7B | 3.00M | 39.25 | 47.24 | 42.99 | 42.98 | 35.78 | 29.38 | 37.12 |
| EarthDial | 4B | 11.11M | 44.01 | 65.02 | 42.33 | 53.96 | 34.31 | 38.50 | 29.92 |
| VHM | 7B | 1.58M | 46.30 | 57.62 | 49.70 | 52.13 | 54.44 | 32.44 | 31.44 |
| SkyEyeGPT | 7B | 968K | 25.98 | 28.28 | 36.72 | 36.72 | 12.33 | 21.36 | 20.45 |
| LHRS-Bot-Nova | 8B | 2.02M | 34.64 | 39.73 | 28.40 | 31.15 | 22.96 | 48.48 | 37.12 |
| RS-EoT | 7B | 65.7K | 56.26 | 74.54 | 31.86 | 63.98 | 58.19 | 67.34 | 41.67 |
| RSThinker | 9B | 380K | 55.02 | 69.06 | 67.67 | 50.07 | 42.53 | 66.33 | 34.47 |
| **G&F (Qwen3.5)** | **4B** | **2K**¹ | **69.12** | **82.57** | **54.19** | **67.18** | **82.07** | **80.99** | **47.73** |

¹ G&F’s 2K entry reflects 1,008 demonstrations and 1,000 images organized into 500 pairs. Other rows may count full pretraining or instruction-tuning datasets.

## Ablations and controls

For the harbor RL comparisons, we start from the same EoT-SFT checkpoint and match image–question exposure, generation limits, and optimization settings. When removing a reward component, we keep the other coefficients fixed. We evaluate every model on single images.

| Setting | Overall | Δ vs. Base |
| --- | ---: | ---: |
| Base | 59.36 | +0.00 |
| EoT-SFT | 64.56 | +5.20 |
| Without Gravity & Flight | 63.34 | +3.98 |
| Without Flight | 65.11 | +5.75 |
| Without Gravity | 66.32 | +6.96 |
| Single-image RL | 65.12 | +5.76 |
| Paired RL without F2 | 66.79 | +7.43 |
| Shuffled F2 feedback | 64.71 | +5.35 |
| Joint-input RL | 66.49 | +7.13 |
| Full G&F | 69.12 | +9.76 |

EoT-SFT adds **5.20 points** over Base, and RTPO adds **4.56** more. Removing Gravity lowers Overall by 2.80 points. Removing Flight lowers it by 4.01.

The paired controls examine how the model uses feedback across images. Adding F2 to paired RL raises Overall from 66.79 to 69.12. Shuffling F2 scores among candidate responses to the same image pair gives 64.71. See Table 2 of the [paper](https://arxiv.org/abs/2611.16408) for the training comparisons.

## Verifier reliability

Two annotators independently scored 24 sampled training units, with disagreements resolved through adjudication. We compared the verifier with their reference scores and repeated each call to measure scoring consistency.

| Dimension | Items | Within one point of humans (%) | Repeat-change rate (%) |
| --- | ---: | ---: | ---: |
| G1 | 48 | 91.67 | 22.92 |
| G2 | 48 | 100.00 | 12.50 |
| F1 | 48 | 89.58 | 27.08 |
| F2 | 24 | 83.33 | 29.17 |

The first percentage counts initial scores within one point of the human reference. The second counts scores that changed on a repeated call with identical inputs. Both rates use scorable items.

## Urban specialization

We train a separate urban model from **Qwen3.5-4B** using 160 demonstrations and 60 image pairs. We keep the harbor scoring criteria and reward weights, then evaluate on three fixed urban subsets with images held out from training.

| Checkpoint | EarthVQA Urban | VRSBench Urban | RSVQA HR |
| --- | ---: | ---: | ---: |
| Base model | 11.00 | 23.33 | 15.00 |
| Urban Stage 1 | 29.50 | 54.17 | 39.00 |
| **Urban G&F** | **31.43** | **56.25** | **43.67** |
| **Gain over Urban Stage 1** | **+1.93** | **+2.08** | **+4.67** |

## Response analysis

For six randomly sampled image–question pairs, we compare one Base response and one G&F response to the same input. We annotate phrases that identify relevant visual evidence or draw a valid inference from it. The [token plot](FIGURES.md#reading-the-figures) shows all twelve responses.

| Measure across the six cases | Base | G&F |
| --- | ---: | ---: |
| Mean full response length | 355.50 tokens | 179.50 tokens |
| Mean share of task-related content | 22.35% | 39.91% |
| Answers matching the reference | 3/6 | 6/6 |

For each response, we divide the number of evidence and inference tokens by the number of content tokens, then average the six proportions. Full response length includes formatting tokens.

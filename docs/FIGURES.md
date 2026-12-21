# Paper figures

The tables below link to the original PDFs and WebP versions of two FBA figures and four [Gravity & Flight](https://arxiv.org/abs/2611.16408) figures. Both READMEs feature the G&F motivation and method figures. The project website also shows the corresponding FBA figures.

See [release status](../RELEASE_STATUS.md) and [license scope](../LICENSE_SCOPE.md) for availability and reuse terms.

## Source mapping and display files

| Figure | Source file | Original PDF | Full WebP (px) | Preview WebP (px) |
| --- | --- | --- | --- | --- |
| FBA motivation | FBA · `fig1.pdf` | [PDF](../web/assets/papers/fba-motivation.pdf) | [2800 × 1107](../web/assets/papers/fba-motivation.webp) | [1400 × 554](../web/assets/papers/fba-motivation-1400.webp) |
| FBA method | FBA · `fig3.pdf` | [PDF](../web/assets/papers/fba-method.pdf) | [2800 × 1205](../web/assets/papers/fba-method.webp) | [1400 × 603](../web/assets/papers/fba-method-1400.webp) |
| G&F motivation | G&F · `fig1.pdf` | [PDF](../web/assets/papers/gf-motivation.pdf) | [2800 × 953](../web/assets/papers/gf-motivation.webp) | [1400 × 477](../web/assets/papers/gf-motivation-1400.webp) |
| G&F method | G&F · `fig2.pdf` | [PDF](../web/assets/papers/gf-method.pdf) | [2800 × 1392](../web/assets/papers/gf-method.webp) | [1400 × 696](../web/assets/papers/gf-method-1400.webp) |
| G&F qualitative cases | G&F · `fig3.pdf` | [PDF](../web/assets/papers/gf-qualitative-cases.pdf) | [2800 × 1361](../web/assets/papers/gf-qualitative-cases.webp) | [1400 × 681](../web/assets/papers/gf-qualitative-cases-1400.webp) |
| G&F token analysis | G&F · `fig4.pdf` | [PDF](../web/assets/papers/gf-token-analysis.pdf) | [2800 × 1659](../web/assets/papers/gf-token-analysis.webp) | [1400 × 830](../web/assets/papers/gf-token-analysis-1400.webp) |

The four G&F PDFs match the manuscript revision `b51cf1882030d8008983c71ef829d0221b0690ce` dated **2026-10-30**.

Each WebP displays the full PDF page on white at 1400 or 2800 pixels wide. For pages with a soft mask, compositing the image and mask on white at the original resolution before resizing prevents gray edges along transparent margins. WebP quality is 92–93, with 93 for both sizes of masked images.

## Reading the figures

| Figure | What it shows |
| --- | --- |
| **FBA motivation** | A harbor report illustrates the alignment, modality, and task capabilities needed for scene specialization. |
| **FBA method** | In the second of three stages, Bridging-Conv learns shared priors across target and related scenes. |
| **G&F motivation** | Two waterfronts in a single image illustrate how local evidence informs a vehicle-staging decision. |
| **G&F method** | G&F adapts Qwen3.5-4B through EoT-SFT and RTPO. Training pairs responses to two images under a shared question. Inference uses one image and one question. See the [method notes](RESEARCH.md#method). |
| **G&F qualitative cases** | Base and G&F answer the same question on each of two held-out harbor images. The first case examines parking and quay access. The second distinguishes an open quay from an enclosed dock. |
| **G&F token analysis** | Six cases pair a Base response (peach) with a G&F response (blue). Dark marks identify annotated evidence (E) and inference (I) phrases. |

In the token plot, each track ends at the final content token. **NA** in Base case 5 means the response contains no analytical tokens. The [response analysis](RESEARCH.md#response-analysis) uses full responses, including formatting tokens, to measure response length.

## Original PDF checksums

| Public PDF | SHA-256 |
| --- | --- |
| `fba-motivation.pdf` | `a9c58054718b9aa0920795de18f7c22dda90cb11ce72d134577b28e4fa640ae9` |
| `fba-method.pdf` | `c22a08dd3b4652910ccfe05c505c792ef38354038c13c99ea05358ae4488e178` |
| `gf-motivation.pdf` | `ff343d2a27d7cc5a1c7b9d40f8c19e4ace6afa8e44822d01ec4d1c86f2d0cfd6` |
| `gf-method.pdf` | `4420d814e5697d8e392844fcd6bb78a686c937c03deb54dc0365881905823d9c` |
| `gf-qualitative-cases.pdf` | `e318df43ddf8bd7ad7d5db2c6092f88803efd352ea3f48fa15c0827337346275` |
| `gf-token-analysis.pdf` | `20aa32e97721d1e13c086e8f159da57775a40be9412074861284097f8f0c5f02` |

## 中文说明

上表收录两幅 FBA 插图和四幅 [G&F 论文](https://arxiv.org/abs/2611.16408)插图的原始 PDF、WebP 版本及 PDF 校验值。中英文 README 均展示 G&F 的动机图和方法图，项目网站还展示 FBA 的对应插图。

G&F 动机图中的两处岸线来自同一张图像。两组定性案例分别展示停车区与码头通行关系、开放式码头与封闭船坞的区别。token 分析图对比六个案例中基座模型与 G&F 的回答，图中轨道只计内容 token，完整回答长度则包含格式 token。

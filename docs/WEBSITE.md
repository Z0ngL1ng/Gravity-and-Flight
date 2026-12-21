# Project website

The English and Chinese project pages share a static HTML, CSS, and JavaScript site. All fonts and images are local. The site runs directly from the repository without a build step.

## View the website

The [project homepage](https://z0ngl1ng.github.io/Gravity-and-Flight/) redirects to [`web/`](https://z0ngl1ng.github.io/Gravity-and-Flight/web/).

For a local preview, run the following command from the repository root.

```sh
python3 -m http.server 8765
```

Open [localhost:8765/web/](http://localhost:8765/web/).

[访问项目网站](https://z0ngl1ng.github.io/Gravity-and-Flight/)。如需本地预览，在仓库根目录运行上方命令，再打开本地链接。页面默认显示英文，可在导航栏切换到中文。

## Publish with GitHub Pages

GitHub Pages publishes the root of `main`. To restore the [publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) if the configuration changes, follow these steps.

1. Open [Settings → Pages](https://github.com/Z0ngL1ng/Gravity-and-Flight/settings/pages).
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select **main** and **/(root)**, then save.
4. After the build completes, open the public site. If its URL changed, update both READMEs and the [release status](../RELEASE_STATUS.md).

The root `.nojekyll` file bypasses Jekyll. The root `index.html` redirects to `web/`, where relative asset paths support the `/Gravity-and-Flight/` project prefix. See [REPOSITORY.md](REPOSITORY.md) for the repository description, homepage, and topics.

## Structure

| File | Purpose |
| --- | --- |
| [`web/index.html`](../web/index.html) | English content and results available without JavaScript |
| [`web/styles.css`](../web/styles.css) | Typography, responsive layout, reduced motion, and print styles |
| [`web/i18n.js`](../web/i18n.js) | English and Chinese text |
| [`web/research-data.js`](../web/research-data.js) | Scores and labels for interactive comparisons |
| [`web/main.js`](../web/main.js) | Language switching, figure viewer, animations, evidence tabs, benchmark selection, navigation, and clipboard feedback |
| [`web/assets/`](../web/assets/) | Photographs, vector illustrations, paper figures, and fonts |
| [`web/assets/papers/`](../web/assets/papers/) | Original PDFs and responsive WebP figures |

## Design system

The page pairs warm `#FCF1EB` for Base with cool `#EFF5FB` for G&F. Labels and values identify each model alongside the colors. The layout expands to 2200 pixels and stacks columns on smaller screens.

Headings use system serif fonts led by Times New Roman. The site hosts [Instrument Serif](https://github.com/google/fonts/tree/main/ofl/instrumentserif) for numeric highlights and [DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans) for text and controls. Chinese text uses system fonts. See the [font licenses](../LICENSE_SCOPE.md#bundled-fonts).

The [design references](https://azivor.github.io/reference/#anthropic) informed the page layout. The field study and airfoil sketch are original illustrations. The airfoil uses [NASA Glenn’s terminology](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/) for lift and weight.

## Language, motion, and figure viewing

Each visit starts in English. The language switch changes the current page while preserving the original labels inside paper figures. Content is readable without JavaScript. Sections below the first screen animate once as they enter the viewport. The reduced-motion setting disables these animations and smooth scrolling.

The browser selects a 1400- or 2800-pixel WebP for each paper figure. Selecting a figure opens the full image with **Fit** and **1:1** views. Browsers without dialog or JavaScript support open the full image directly. [Paper figures](FIGURES.md) lists the original PDFs, checksums, and figure descriptions.

## Maintain the research content

The [paper](https://arxiv.org/abs/2611.16408) and [research notes](RESEARCH.md) describe the experiments. The [harbor comparison](RESEARCH.md#harbor-evaluation) averages six evaluation sets equally. The urban results use a separately trained model, and the response analysis covers six cases.

When scores change, update the data module, English HTML, and both language entries together. For changed stylesheets, scripts, or paper figures, refresh the corresponding `?v=` values in `web/index.html` with the first 12 characters of each file’s SHA-256 digest.

## Validate changes

Run the same checks as the repository workflow from the repository root.

```sh
python3 scripts/check_site.py
node --check web/main.js
node --check web/i18n.js
node --check web/research-data.js
```

For layout or interaction changes, preview the site on desktop and mobile.

- Switch between English and Chinese, reload to confirm the English default, and check the English page with JavaScript disabled.
- Test Overall and the six individual evaluation sets, keyboard navigation in the evidence tabs, the mobile menu, table expansion, and the Copy project link button.
- Open each figure, switch between **Fit** and **1:1**, and press Escape to close. Test reduced motion and check for overflow, failed assets, console errors, and broken links under the project URL prefix.

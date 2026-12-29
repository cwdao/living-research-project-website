# Living Research Project Website

[View the website](https://cwdao.github.io/living-research-project-website/) · [中文概览](https://cwdao.github.io/living-research-project-website/#zh/home)

## Publishing

Keep the source on `main`. GitHub Pages serves the root of `gh-pages`, which contains only the reviewed contents of `dist/`. Preserve `dist/.nojekyll` and use relative asset URLs. For future releases, commit the reviewed changes to `main` and publish the new `HEAD:dist` tree as a child of the current `gh-pages` tip. Check the live site in both languages after deployment.

Open `dist/index.html` in a browser. No dependency installation, build step, or network connection is required for the content and figures. External publication links open only on request. To recreate the self-contained offline copy, run `node preview.cjs` from this directory. The generated `preview.html` has the same content and stays outside Git.

## Maintaining the site

- Add one entry per published week to `reports` in `dist/journal.js`. Use a unique `YYYY-MM-DD` ID, bilingual week range, title, summary and next step. Point `render` to a dedicated function in `dist/weekly.js` with that week’s text, figures and references. Keep existing reports and their IDs. The archive sorts by ID, newest first. The home page shows the latest three. Use a dated permalink for a specific study.
- Pair English and Chinese in that order. Edit chapter text and figure captions in `dist/studies.js`. Edit the overview and gesture viewer in `dist/site.js`. Each chapter ID appears in its URL, so keep existing IDs stable. When adding figures, include their dimensions in the figure list and add the asset to the explicit list in `preview.cjs`. The gesture viewer shows rows of one source figure. Recheck the row positions when replacing that figure.
- Keep illustrations and measurements distinct. Keep sample scope, units, limitations and unresolved checks next to the relevant findings. Preserve all three topics as peers. The shared primer (#zh/home/cs and #en/home/cs) and 2025 feasibility study live in dist/feasibility.js. Figures 1–5 follow the numbering of the short paper.
- For each update, verify both language versions, topic links, date links, mobile layout and the full image. Regenerate the offline copy after edits.
- Only reviewed static files in `dist/` belong in a deployment. Review all files, images, commit identity and history before a public push. The local review folder and the offline copy must remain untracked.

Keep figures for all published reports. Use unique asset names for new figures. Register figure sizes in weekFigures and include the same assets in preview.cjs. Keep sampling comparisons distinct from gesture-session results.

Related work lives in dist/related.js. Preserve paper IDs in shared links. Use a DOI or a stable institutional URL. Check the original source before setting the citation number in the ref field. Comparison counts follow readingGroups. Keep direct citations and method comparisons separate.

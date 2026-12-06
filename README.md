# OneTake

**OneTake** is the public publishing, documentation, and binary distribution hub for software tools created by [1Upper](https://github.com/1Upper).

- **Website:** https://1upper.github.io/OneTake/
- **QuickMarkPad:** [English](https://1upper.github.io/OneTake/quickmarkpad/en/) · [Simplified Chinese](https://1upper.github.io/OneTake/quickmarkpad/zh-cn/)
- **QuickSearch:** [English](https://1upper.github.io/OneTake/quicksearch/en/) · [Simplified Chinese](https://1upper.github.io/OneTake/quicksearch/zh-cn/)
- **QuickTranslator (Lingua):** [English](https://1upper.github.io/OneTake/quicktranslator/en/) · [Simplified Chinese](https://1upper.github.io/OneTake/quicktranslator/zh-cn/)
- **Releases:** https://github.com/1Upper/OneTake/releases
- **Support & Issue Tracker:** https://github.com/1Upper/OneTake/issues

> **Note about GitHub "Source code" release archives:**
> GitHub automatically attaches `Source code (zip)` and `Source code (tar.gz)` links to every GitHub Release. Those archives contain **this OneTake website and documentation repository**, not the application source code of QuickMarkPad or any other published product. Application development takes place in separate development repositories.

---

## Repository Structure

```text
OneTake/
├── .github/workflows/pages.yml   # Least-privilege GitHub Pages deployment workflow
├── assets/                       # Shared CSS, minimal JS, favicon, and product media
│   ├── favicon.svg
│   ├── site.js
│   ├── styles.css
│   ├── quickmarkpad/             # Public icon and verified screenshots for QuickMarkPad
│   ├── quicksearch/              # Public icon and verified screenshots for QuickSearch
│   └── quicktranslator/          # Public icon and verified screenshots for QuickTranslator
├── quickmarkpad/
│   ├── index.html                # Redirects to /OneTake/quickmarkpad/en/
│   ├── en/index.html             # QuickMarkPad English product page & docs
│   └── zh-cn/index.html          # QuickMarkPad Simplified Chinese product page & docs
├── quicksearch/
│   ├── index.html                # Redirects to /OneTake/quicksearch/en/
│   ├── en/index.html             # QuickSearch English product page & docs
│   └── zh-cn/index.html          # QuickSearch Simplified Chinese product page & docs
├── quicktranslator/
│   ├── index.html                # Redirects to /OneTake/quicktranslator/en/
│   ├── en/index.html             # QuickTranslator English product page & docs
│   └── zh-cn/index.html          # QuickTranslator Simplified Chinese product page & docs
├── 404.html                      # Fallback page for unknown routes
├── index.html                    # OneTake hub landing page
└── README.md                     # Maintainer documentation (never deployed to Pages)
```

---

## What Must Never Be Published Here

OneTake is a **public** repository and website. Never commit, upload, or deploy any of the following:

- Product application source code, private build scripts, or development Git history.
- Submodules or mirrors of development repositories.
- AI/Agent instruction or configuration files (`AGENTS.md`, `CLAUDE.md`, prompts, `.github/copilot-*`, etc.).
- Internal design specs, internal meeting notes, roadmaps, or private documentation verbatim.
- Credentials, API tokens, signing keys, `.env` files, or private build logs/artifacts.
- Installers or binary archives inside Git history or the GitHub Pages site (all downloadable packages belong strictly in GitHub Releases; `.gitignore` blocks common binary extensions as a safeguard).

Before uploading any release asset to OneTake, inspect the artifact to verify it contains only intended public application binaries/resources and matches its `SHA256SUMS.txt` checksum.

---

## Maintenance Guide

### 1. Updating a Product Page and Its Translations

1. Edit the default English page first (for example, `quickmarkpad/en/index.html`).
2. Mirror every user-facing content change across all localized pages for that product (for example, `quickmarkpad/zh-cn/index.html`), including navigation, headings, download labels, version badges, instructions, and alt text.
3. Keep all shared assets, filenames, CSS/JS code comments, commit messages, and this `README.md` in English. Localized text belongs only in the localized HTML page.
4. Preview locally (for example, `python -m http.server` from the repository root) and verify relative paths, language switcher links, and mobile layout before pushing to `main`.

### 2. Publishing a Product-Prefixed Release

Always use **product-prefixed tags** so multiple tools can coexist cleanly in OneTake's Releases:

- Pattern: `<product-slug>-v<semver>` (for example, `quickmarkpad-v1.0.0`, `another-tool-v2.0.0`).
- Preserve the original application version number from the development repository.

Steps to publish a release:

1. Obtain the verified release artifacts and `SHA256SUMS.txt` from the development build.
2. Verify every file's SHA-256 checksum matches `SHA256SUMS.txt` and confirm no source code, prompts, Agent files, secrets, or internal material are bundled.
3. Create the GitHub Release in `1Upper/OneTake` with English release notes describing each asset's platform, architecture, package format, and signing status:

   ```bash
   gh release create quickmarkpad-v1.0.0 \
     ./dist-assets/* \
     --repo 1Upper/OneTake \
     --target main \
     --title "QuickMarkPad v1.0.0" \
     --notes-file release-notes.md \
     --latest=false
   ```

   Using `--latest=false` (or avoiding repository-wide latest links) prevents a release for one tool from misleading users of another tool.

### 3. Updating Download Links

- Always link download buttons to the **specific product-prefixed release tag and asset**, for example:
  - Release notes: `https://github.com/1Upper/OneTake/releases/tag/quickmarkpad-v1.0.0`
  - Direct asset: `https://github.com/1Upper/OneTake/releases/download/quickmarkpad-v1.0.0/<filename>`
- **Never** link to `https://github.com/1Upper/OneTake/releases/latest`, because OneTake hosts releases for multiple independent tools.
- When bumping a product version, update:
  1. The product's version badge and release link on `index.html`.
  2. The version badges, direct asset URLs, file sizes, `SHA256SUMS.txt` link, and release notes links on every language page for that product (e.g., `quickmarkpad/en/index.html` and `quickmarkpad/zh-cn/index.html`).

### 4. Adding Another Tool

1. Create a new product directory using a lowercase slug:
   - `<tool-slug>/index.html` (default English entry or redirect to `./en/`)
   - `<tool-slug>/en/index.html` (English product page and documentation)
   - Additional locale directories as needed (e.g., `<tool-slug>/zh-cn/index.html`)
2. Place any public icons or verified screenshots in `assets/<tool-slug>/`.
3. Add a new `<article class="tool-card">` block in the root `index.html` and link it from the header/footer if desired.
4. Add `"<tool-slug>"` to the `WEBSITE_PATHS` allowlist in `.github/workflows/pages.yml` so GitHub Pages deploys the new product directory while continuing to exclude non-website files.
5. Publish the tool's verified installers under `<tool-slug>-v<version>` in GitHub Releases and link directly to that tag and its assets.

---

## GitHub Pages Deployment

`.github/workflows/pages.yml` deploys only the explicit allowlist of public website files (`index.html`, `404.html`, `assets/`, and listed product directories) plus `.nojekyll` into `_site/` and publishes via `actions/deploy-pages@v4`.

- No private repositories, personal access tokens, or secrets are required.
- Job permissions follow least privilege: `contents: read` for assembly, and `pages: write` + `id-token: write` for deployment.

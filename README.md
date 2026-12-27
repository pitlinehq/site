# pitline.dev

Marketing site and documentation for [Pitline](https://pitline.dev), built by [Astro](https://astro.build) with [Starlight](https://starlight.astro.build) for `/docs/`. The result is plain static files in `dist/` that work on any static host. Every page reads fully with JavaScript off.

This checkout is the launch draft. Keep it unpublished until the [release checklist](RELEASE-CHECKLIST.md) passes. Download links are prepared for the launch binaries; their current availability is not a readiness claim. Homebrew is omitted until a formula is available.

Pitline’s source repository is private and stays private (owner decision, December 26, 2026). The release binaries are licensed under Apache-2.0 (owner decision, September 26, 2026), and the site may state that license. Do not link it, and do not describe Pitline as open source. Binary downloads use the public release repository.

## Run and build

Needs Node 22.23.4 or newer and pnpm (the version is pinned in `package.json`).

```sh
pnpm install --frozen-lockfile
pnpm dev       # live preview on http://localhost:7431 (search works only in a build)
pnpm build     # writes dist/ (--force: a config change must not reuse old rendered Markdown)
pnpm check     # checks links, anchors, assets, canonicals, headings, images, JSON-LD and the sitemap in dist/
pnpm preview   # serves dist/ on http://localhost:7431
```

Dependencies have exact versions, and no package may run an install script (`pnpm-workspace.yaml`).

## Add a page

**Documentation:** add `src/content/docs/docs/<name>.md`, then list `<name>` in `docsGroups` in `src/data/site.mjs`. It appears at `/docs/<name>/`. The command reference, `cli.md`, is generated: run `node scripts/cli-reference.mjs <path to pitline>` for each release and commit the result.

```md
---
title: Page heading
description: "One sentence for search results, up to 165 characters."
sidebar:
  label: Short menu name
---

Text, starting with ## headings. The title is the page's only h1.
```

Optional: `seoTitle` replaces the default browser title “<title> · Pitline docs”, and `image` (`src`, `alt`) sets the share image. Commands are fenced blocks with a label: ` ```sh title="Create a plain terminal" `.

**Marketing:** add `src/pages/<name>.md` (or `.mdx`, to use components) with `layout: ../layouts/Page.astro`, `title` and `description`, and write the heading as `# Heading`. `breadcrumb` adds breadcrumb data, `image` a share image and `noindex: true` keeps the page out of search and the sitemap. Pages that need components are `.astro` files, like `index.astro` and `install.astro`.

**Guide or comparison:** add `src/pages/guides/<name>.md` or `src/pages/compare/<name>.md` with the same layout, `title`, `description` and `checked` (the day its facts were checked), without a `#` heading, and list it in `sections` in `src/data/site.mjs`. The layout adds the heading, the date, breadcrumbs and article data. Recheck the statements about other tools every month and update `checked`.

Links are root-relative with a trailing slash: `/docs/terminals/`. The build stops when a title or description is missing, repeated or too long (65 and 165 characters).

## Where things are

- `src/data/site.mjs`: company facts, header and footer links, and the docs sidebar.
- `src/data/notices.mjs`: statements to check at each release: the privacy date, the file permission limit, the macOS service note, and the table of what leaves the computer (used by `/privacy/` and `/security/`).
- `src/data/jsonld.mjs`: structured data.
- `src/components/SeoHead.astro`: the `<head>` of every page. It loads `src/scripts/analytics.js`, which adds the Google tag (`analyticsId` in `src/data/site.mjs`) only on https://pitline.dev, and only for browsers whose time zone is clearly outside the EEA, the UK and Switzerland, that send no privacy signal, and where the visitor has not turned it off on `/privacy/`. Change these rules and `/privacy/` together.
- `src/components/starlight/`: the Starlight parts this site replaces, including search.
- `src/styles/site.css`: marketing pages. `src/styles/docs.css`: documentation colours and type.
- `src/scripts/`: copy buttons and operating system tabs.
- `src/assets/`: images that are resized and converted at build. See `src/assets/SCREENSHOTS.md` for where they come from: the real compiled interface with fictional sample sessions, not evidence of live vendor behavior.
- `src/components/Shot.astro`: a screenshot, whole or cropped, with its “Sample sessions” caption. Pictures are WebP only, because AVIF made builds many times slower.
- `scripts/share-images.mjs`: makes the share images in `public/assets/` from HTML and the screenshots. Run it by hand when a headline or screenshot changes.
- `src/integrations/site-files.mjs`: checks page metadata and writes `sitemap.xml`, `llms.txt` and a Markdown copy of each docs page, guide and comparison (`/docs/<name>/index.md`), and the pages that forward old addresses (`forwards` in `src/data/site.mjs`). Sitemap dates are the last commit of each page's source file, so CI needs the full git history.
- `public/`: files copied as they are, including `CNAME`, `.nojekyll` and `robots.txt`.

## Publish

`.github/workflows/ci.yml` builds and checks pull requests. `.github/workflows/pages.yml` deploys to GitHub Pages, only when started by hand; the repository's Pages source must be “GitHub Actions”. `.github/workflows/aws.yml` deploys to S3 and CloudFront, also by hand; `production` waits for an approval. It uses `scripts/upload-aws.sh`, which also uploads a preview from your own machine. Only one of the two serves pitline.dev.

After an upload to pitline.dev, `node scripts/indexnow.mjs https://pitline.dev <dist that was live before>` tells Bing and other search engines which pages changed, through [IndexNow](https://www.indexnow.org/). With `--all` instead of the folder it sends every page. Add `--dry-run` to only list them. Nothing runs it automatically. Its key is the file `public/<32 hex digits>.txt`.

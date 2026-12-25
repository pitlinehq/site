// Runs after the pages are built: checks every title and description, then writes
// sitemap.xml, llms.txt, a Markdown copy of each documentation page and article, and the forwards.
import { execFileSync } from 'node:child_process';
import { existsSync, globSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { docsGroups, forwards, sections, site } from '../data/site.mjs';

const TITLE_MAX = 65;
const DESCRIPTION_MAX = 165;

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const decode = (text = '') =>
  text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (match, hex, dec, name) =>
    hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(+dec) : (entities[name] ?? match),
  );

function readPages(dist) {
  return globSync('**/*.html', { cwd: dist }).sort().map((file) => {
    const html = readFileSync(join(dist, file), 'utf8');
    return {
      path: '/' + file.replace(/(^|\/)index\.html$/, '$1'),
      title: decode(html.match(/<title>([^<]*)<\/title>/)?.[1]).trim(),
      description: decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1]).trim(),
      noindex: /<meta name="robots" content="[^"]*noindex/.test(html),
    };
  });
}

function checkMetadata(pages) {
  const problems = [];
  for (const [field, max] of [['title', TITLE_MAX], ['description', DESCRIPTION_MAX]]) {
    const seen = new Map();
    for (const page of pages) {
      const value = page[field];
      if (!value) {
        problems.push(`${page.path}: no ${field}`);
        continue;
      }
      if (value.length > max) problems.push(`${page.path}: ${field} is ${value.length} characters, the limit is ${max}`);
      if (seen.has(value)) problems.push(`${page.path}: same ${field} as ${seen.get(value)}`);
      seen.set(value, page.path);
    }
  }
  if (problems.length) throw new Error(`Page metadata:\n  ${problems.join('\n  ')}`);
}

/** The file in src/ a page is written in. */
function sourceFile(root, path) {
  const name = path === '/' ? 'index' : path.replace(/^\/|\/$|\.html$/g, '');
  const bases = [`src/pages/${name}`, `src/pages/${name}/index`, `src/content/docs/${name}`, `src/content/docs/${name}/index`];
  const file = bases.flatMap((base) => ['.astro', '.md', '.mdx'].map((ext) => base + ext)).find((f) => existsSync(join(root, f)));
  if (!file) throw new Error(`No source file found for ${path}`);
  return file;
}

/** Returns a function giving the date of the last commit that changed a file, or '' when git cannot tell. */
function lastCommit(root) {
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  let usable = false;
  try {
    // A shallow clone reports its one commit as the date of every file.
    usable = git('rev-parse', '--is-shallow-repository') === 'false';
  } catch {}
  return (file) => (usable ? git('log', '-1', '--format=%cs', '--', file) : '');
}

export default function siteFiles() {
  let root;
  return {
    name: 'site-files',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = fileURLToPath(config.root);
      },
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const pages = readPages(dist);
        checkMetadata(pages);

        const listed = pages.filter((page) => !page.noindex);
        const abs = (path) => site.url + path;
        const isDoc = ({ path }) => path.startsWith('/docs/');
        const isArticle = ({ path }) => sections.some((section) => path.startsWith(section.path));
        const hasCopy = (page) => (isDoc(page) || isArticle(page)) && sourceFile(root, page.path).endsWith('.md');

        // sitemap.xml
        const committed = lastCommit(root);
        let undated = 0;
        const urls = listed.map(({ path }) => {
          const date = committed(sourceFile(root, path));
          if (!date) undated++;
          return `  <url><loc>${abs(path)}</loc>${date && `<lastmod>${date}</lastmod>`}</url>`;
        });
        if (undated) logger.warn(`${undated} pages have no lastmod in sitemap.xml: not committed yet, or a shallow clone.`);
        writeFileSync(
          join(dist, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
        );

        // Markdown copies
        for (const { path, description } of listed.filter(hasCopy)) {
          const source = readFileSync(join(root, sourceFile(root, path)), 'utf8');
          const [, frontmatter, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
          const heading = frontmatter.match(/^title: *(["']?)(.*)\1$/m)[2];
          writeFileSync(
            join(dist, path, 'index.md'),
            `# ${heading}\n\n> ${description}\n\n${body.trim().replaceAll('](/', `](${site.url}/`)}\n`,
          );
        }

        // llms.txt
        const left = new Map(listed.map((page) => [page.path, page]));
        const take = (path) => {
          const page = left.get(path);
          if (!page) throw new Error(`${path} is listed in src/data/site.mjs but was not built`);
          left.delete(path);
          return page;
        };
        const group = (label, items) =>
          `## ${label}\n\n${items
            .map((page) => `- [${page.title}](${abs(page.path)}${hasCopy(page) ? 'index.md' : ''}): ${page.description}`)
            .join('\n')}\n`;
        const home = take('/');
        const install = take('/install/');
        const docs = docsGroups.map(({ label, items }) =>
          group(`Docs: ${label}`, items.map((id) => take(id === 'index' ? '/docs/' : `/docs/${id}/`))),
        );
        const articles = sections.map(({ label, path, items }) =>
          group(label, [path, ...items.map((id) => `${path}${id}/`)].map(take)),
        );
        const rest = [...left.values()];
        const missing = rest.filter((page) => isDoc(page) || isArticle(page)).map((page) => page.path);
        if (missing.length) throw new Error(`Add to docsGroups or sections in src/data/site.mjs: ${missing.join(', ')}`);
        const isAgent = ({ path }) => path.startsWith('/agents/');
        writeFileSync(
          join(dist, 'llms.txt'),
          [
            `# ${site.name}\n\n> ${home.description}\n`,
            group('Product', [home, install]),
            group('Agents', rest.filter(isAgent)),
            ...docs,
            ...articles,
            group('More', rest.filter((page) => !isAgent(page))),
          ].join('\n'),
        );

        // Forwards from old addresses. Plain files, so they work on any host.
        for (const [from, to] of Object.entries(forwards)) {
          writeFileSync(
            join(dist, from),
            `<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>This page has moved</title><meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${abs(to)}"></head><body><h1>This page has moved</h1><p><a href="${to}">Go to ${abs(to)}</a></p></body></html>\n`,
          );
        }
        // Pagefind also writes its own search boxes. The site has Starlight's and loads none of them.
        for (const file of globSync('pagefind/pagefind-*ui.{js,css}', { cwd: dist })) rmSync(join(dist, file));

        logger.info(`${pages.length} pages checked; sitemap.xml, llms.txt, Markdown copies and forwards written.`);
      },
    },
  };
}

// Runs after the pages are built: checks every title and description, then writes
// sitemap.xml, llms.txt, a Markdown copy of each documentation page and article, and the forwards.
import { globSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { docsGroups, forwards, sections, site } from '../data/site.mjs';
import { faqPageNode } from '../data/jsonld.mjs';
import { lastCommit, sourceFile } from '../data/source.mjs';

const TITLE_MAX = 65;
const DESCRIPTION_MAX = 165;

const entities = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ndash: '–',
  mdash: '—',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  hellip: '…',
  middot: '·',
  copy: '©',
  times: '×',
};
const decode = (text = '') =>
  text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (match, hex, dec, name) =>
    hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(+dec) : (entities[name.toLowerCase()] ?? match),
  );

const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const BLOCK_TAGS = new Set([
  'article',
  'blockquote',
  'details',
  'div',
  'figure',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'hr',
  'li',
  'ol',
  'p',
  'pre',
  'section',
  'summary',
  'table',
  'ul',
]);

function parseHtml(html) {
  const cleaned = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const root = { type: 'element', tag: 'root', attrs: {}, classes: new Set(), children: [] };
  const stack = [root];
  const tagRe = /<(\/?)([a-z][\w-]*)((?:\s+[^\s=>"'/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*(\/?)>/gi;
  let lastIndex = 0;

  for (const match of cleaned.matchAll(tagRe)) {
    if (match.index > lastIndex) {
      stack.at(-1).children.push({ type: 'text', text: decode(cleaned.slice(lastIndex, match.index)) });
    }
    lastIndex = match.index + match[0].length;
    const [, close, name, rawAttrs, selfClose] = match;
    const tag = name.toLowerCase();

    if (close) {
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === tag) {
          stack.length = i;
          break;
        }
      }
      continue;
    }

    const attrs = {};
    for (const [, key, a, b, c] of rawAttrs.matchAll(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
      attrs[key.toLowerCase()] = decode(a ?? b ?? c ?? '');
    }
    const classes = new Set((attrs.class ?? '').split(/\s+/).filter(Boolean));
    const node = { type: 'element', tag, attrs, classes, children: [] };
    stack.at(-1).children.push(node);
    if (!VOID_TAGS.has(tag) && !selfClose) stack.push(node);
  }

  if (lastIndex < cleaned.length) {
    stack.at(-1).children.push({ type: 'text', text: decode(cleaned.slice(lastIndex)) });
  }
  return root;
}

const isElement = (node, tag) => node.type === 'element' && (!tag || node.tag === tag);
const isBlock = (node) => node.type === 'element' && BLOCK_TAGS.has(node.tag);
const shouldSkip = (node) =>
  node.type === 'element' &&
  (node.tag === 'figure' ||
    node.tag === 'button' ||
    node.tag === 'form' ||
    node.tag === 'script' ||
    node.tag === 'style' ||
    node.tag === 'h1' ||
    (node.tag === 'p' && node.classes.has('shots-note')) ||
    (node.tag === 'div' && (node.classes.has('os-tabs') || node.classes.has('analytics-switch'))));

function findFirst(node, predicate) {
  if (predicate(node)) return node;
  if (node.type === 'element') {
    for (const child of node.children) {
      const found = findFirst(child, predicate);
      if (found) return found;
    }
  }
  return null;
}

function collectAll(node, predicate, out = []) {
  if (predicate(node)) out.push(node);
  if (node.type === 'element') {
    for (const child of node.children) collectAll(child, predicate, out);
  }
  return out;
}

const rawText = (node) => (node.type === 'text' ? node.text : node.children.map(rawText).join(''));

function inlineCode(text) {
  const content = text.replace(/\r?\n/g, ' ');
  const runs = content.match(/`+/g);
  if (!runs) return `\`${content}\``;
  const fence = '`'.repeat(Math.max(...runs.map((r) => r.length)) + 1);
  const pad = content.startsWith('`') || content.endsWith('`') ? ' ' : '';
  return `${fence}${pad}${content}${pad}${fence}`;
}

function fencedCode(text) {
  const code = text.replace(/^\n+|\n+$/g, '');
  const runs = code.match(/`{3,}/g);
  const fence = '`'.repeat(runs ? Math.max(...runs.map((r) => r.length)) + 1 : 3);
  return `${fence}\n${code}\n${fence}`;
}

const resolveHref = (href = '') => (href.startsWith('/') ? site.url + href : href);

function wrapInline(nodes, marker) {
  const raw = renderInline(nodes);
  const lead = raw.match(/^\s*/)[0];
  const trail = raw.match(/\s*$/)[0];
  const core = raw.trim();
  return core ? `${lead}${marker}${core}${marker}${trail}` : raw;
}

function renderInline(nodes) {
  let out = '';
  for (const node of nodes) {
    if (node.type === 'text') {
      out += node.text.replace(/\s+/g, ' ');
      continue;
    }
    if (shouldSkip(node)) continue;
    if (node.tag === 'br') out += '\n';
    else if (node.tag === 'code') out += inlineCode(rawText(node));
    else if (node.tag === 'strong' || node.tag === 'b') out += wrapInline(node.children, '**');
    else if (node.tag === 'em' || node.tag === 'i') out += wrapInline(node.children, '*');
    else if (node.tag === 'a') {
      const href = node.attrs.href ?? '';
      const text = cleanInline(node.children);
      if (text) out += href ? `[${text}](${resolveHref(href)})` : text;
    } else {
      out += renderInline(node.children);
    }
  }
  return out;
}

const cleanInline = (nodes) =>
  renderInline(nodes)
    .replace(/[ \t]*\n[ \t]*/g, '\n')
    .replace(/ {2,}/g, ' ')
    .trim();

function renderTable(table) {
  const blocks = [];
  const caption = table.children.find((c) => isElement(c, 'caption'));
  if (caption) {
    const captionText = cleanInline(caption.children);
    if (captionText) blocks.push(`**${captionText}**`);
  }

  const thead = table.children.find((c) => isElement(c, 'thead'));
  const tbody = table.children.find((c) => isElement(c, 'tbody'));
  const headerRows = thead ? thead.children.filter((c) => isElement(c, 'tr')) : [];
  const bodyRows = tbody
    ? tbody.children.filter((c) => isElement(c, 'tr'))
    : table.children.filter((c) => isElement(c, 'tr'));

  if (!headerRows.length && bodyRows.length) headerRows.push(bodyRows.shift());
  if (!headerRows.length) return blocks;

  const toCells = (tr) =>
    tr.children
      .filter((c) => isElement(c, 'th') || isElement(c, 'td'))
      .map((cell) => cleanInline(cell.children).replace(/\s*\n\s*/g, ' ').replaceAll('|', '\\|'));

  const head = toCells(headerRows[0]);
  const rows = [...headerRows.slice(1), ...bodyRows].map(toCells);
  const cols = Math.max(head.length, ...rows.map((r) => r.length));
  const rowLine = (cells) => `| ${Array.from({ length: cols }, (_, i) => cells[i] ?? '').join(' | ')} |`;

  blocks.push([rowLine(head), `| ${Array.from({ length: cols }, () => '---').join(' | ')} |`, ...rows.map(rowLine)].join('\n'));
  return blocks;
}

function renderList(listNode, ctx) {
  const items = listNode.children.filter((c) => isElement(c, 'li'));
  if (listNode.classes.has('article-list')) {
    return items.flatMap((li) => renderBlocks(li.children, ctx));
  }

  const ordered = listNode.tag === 'ol';
  const formatted = [];
  for (const [index, li] of items.entries()) {
    const itemBlocks = renderBlocks(li.children, ctx);
    if (!itemBlocks.length) continue;
    const marker = ordered ? `${index + 1}. ` : '- ';
    const indent = ' '.repeat(marker.length);
    const head = itemBlocks[0]
      .split('\n')
      .map((line, i) => (i === 0 ? marker + line : line ? indent + line : ''))
      .join('\n');
    const tail = itemBlocks.slice(1).map((block) =>
      block
        .split('\n')
        .map((line) => (line ? indent + line : ''))
        .join('\n'),
    );
    formatted.push({ text: [head, ...tail].join('\n\n'), loose: itemBlocks.length > 1 || itemBlocks[0].includes('\n') });
  }
  if (!formatted.length) return [];
  const sep = formatted.some((item) => item.loose) ? '\n\n' : '\n';
  return [formatted.map((item) => item.text).join(sep)];
}

function renderBlocks(nodes, ctx) {
  const blocks = [];
  let inlineBuf = [];
  const flushInline = () => {
    if (!inlineBuf.length) return;
    const text = cleanInline(inlineBuf);
    inlineBuf = [];
    if (text) blocks.push(text);
  };

  for (const node of nodes) {
    if (!isBlock(node)) {
      inlineBuf.push(node);
      continue;
    }
    flushInline();
    if (shouldSkip(node)) continue;

    if (node.tag === 'section' && node.classes.has('os-panel')) {
      blocks.push(...renderBlocks(node.children, { ...ctx, headingBump: ctx.headingBump + 1 }));
    } else if (node.tag === 'p' && node.classes.has('os-name')) {
      const text = cleanInline(node.children);
      if (text) blocks.push(`## ${text}`);
    } else if (node.tag === 'div' && node.classes.has('actions')) {
      const links = collectAll(node, (n) => isElement(n, 'a'))
        .filter((a) => a.attrs.href !== '#how')
        .map((a) => renderInline([a]).trim())
        .filter(Boolean);
      if (links.length) blocks.push(links.join(' · '));
    } else if (node.tag === 'div' && node.classes.has('cmd')) {
      const labelNode = findFirst(node, (n) => isElement(n, 'span') && n.classes.has('command-label'));
      const codeNode = findFirst(node, (n) => isElement(n, 'code')) ?? findFirst(node, (n) => isElement(n, 'pre'));
      const label = labelNode ? cleanInline(labelNode.children) : '';
      const fenced = codeNode ? fencedCode(rawText(codeNode)) : '';
      if (label && fenced) blocks.push(`**${label}:**\n\n${fenced}`);
      else if (fenced) blocks.push(fenced);
      else if (label) blocks.push(`**${label}:**`);
    } else if (node.tag === 'pre') {
      const codeNode = findFirst(node, (n) => isElement(n, 'code')) ?? node;
      blocks.push(fencedCode(rawText(codeNode)));
    } else if (/^h[2-6]$/.test(node.tag)) {
      const level = Math.min(6, Number(node.tag[1]) + ctx.headingBump);
      const text = cleanInline(node.children);
      if (text) blocks.push(`${'#'.repeat(level)} ${text}`);
    } else if (node.tag === 'details') {
      const summary = node.children.find((c) => isElement(c, 'summary'));
      if (summary) {
        const level = Math.min(6, 3 + ctx.headingBump);
        const text = cleanInline(summary.children);
        if (text) blocks.push(`${'#'.repeat(level)} ${text}`);
      }
      const rest = node.children.filter((c) => c !== summary);
      blocks.push(...renderBlocks(rest, ctx));
    } else if (node.tag === 'table') {
      blocks.push(...renderTable(node));
    } else if (node.tag === 'ul' || node.tag === 'ol') {
      blocks.push(...renderList(node, ctx));
    } else if (node.tag === 'p') {
      if (node.children.some(isBlock)) {
        blocks.push(...renderBlocks(node.children, ctx));
      } else {
        const text = cleanInline(node.children);
        if (text) blocks.push(text);
      }
    } else if (node.tag === 'blockquote') {
      const inner = renderBlocks(node.children, ctx).join('\n\n');
      if (inner) blocks.push(inner.split('\n').map((line) => (line ? `> ${line}` : '>')).join('\n'));
    } else if (node.tag === 'hr') {
      blocks.push('---');
    } else {
      blocks.push(...renderBlocks(node.children, ctx));
    }
  }

  flushInline();
  return blocks;
}

function plainText(nodes) {
  let out = '';
  for (const node of nodes) {
    if (node.type === 'text') {
      out += node.text;
      continue;
    }
    if (shouldSkip(node)) continue;
    if (node.tag === 'br') out += ' ';
    else if (isBlock(node)) {
      const inner = plainText(node.children).trim();
      if (inner) out += (out && !/\s$/.test(out) ? ' ' : '') + inner + ' ';
    } else {
      out += plainText(node.children);
    }
  }
  return out;
}

const cleanPlain = (nodes) => plainText(nodes).replace(/\s+/g, ' ').trim();

function extractFaqs(html) {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  if (!mainMatch) return [];
  const root = parseHtml(mainMatch[1]);
  const lists = collectAll(root, (n) => isElement(n, 'div') && n.classes.has('faq-list'));
  const items = [];
  for (const list of lists) {
    for (const details of list.children.filter((c) => isElement(c, 'details'))) {
      const summary = details.children.find((c) => isElement(c, 'summary'));
      if (!summary) continue;
      const question = cleanPlain(summary.children);
      const answer = cleanPlain(details.children.filter((c) => c !== summary));
      if (question && answer) items.push({ question, answer });
    }
  }
  return items;
}

function injectFaqJsonLd(html, path) {
  const faqs = extractFaqs(html);
  if (!faqs.length) return null;
  const re = /(<script[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/i;
  const match = html.match(re);
  if (!match) throw new Error(`${path}: has .faq-list but no JSON-LD script to extend`);
  const data = JSON.parse(match[2]);
  if (!Array.isArray(data['@graph'])) throw new Error(`${path}: JSON-LD has no @graph array`);
  data['@graph'] = [...data['@graph'].filter((node) => node?.['@type'] !== 'FAQPage'), faqPageNode(path, faqs)];
  const serialized = JSON.stringify(data).replaceAll('<', '\\u003c');
  return html.replace(re, (_, open, _body, close) => `${open}${serialized}${close}`);
}

function htmlToMarkdown(html, description, path) {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  if (!mainMatch) throw new Error(`No <main> element found in built HTML for ${path}`);
  const root = parseHtml(mainMatch[1]);
  const h1 = findFirst(root, (n) => isElement(n, 'h1'));
  if (!h1) throw new Error(`No <h1> element found in <main> for ${path}`);
  const heading = cleanInline(h1.children);
  const body = renderBlocks(root.children, { headingBump: 0 }).join('\n\n');
  return `# ${heading}\n\n> ${description}\n\n${body}\n`;
}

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
        const isMarkdownSource = (page) => (isDoc(page) || isArticle(page)) && sourceFile(root, page.path).endsWith('.md');
        const htmlCopyPaths = new Set(['/', '/install/', '/security/', '/guides/', '/changelog/', '/privacy/', '/terms/', '/contact/']);
        const isHtmlCopy = ({ path }) => htmlCopyPaths.has(path) || path.startsWith('/agents/');
        const hasCopy = (page) => isMarkdownSource(page) || isHtmlCopy(page);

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

        // FAQPage JSON-LD derived strictly from rendered <div class="faq-list"> blocks
        for (const page of listed) {
          const htmlFile = join(dist, page.path, 'index.html');
          const html = readFileSync(htmlFile, 'utf8');
          const updated = injectFaqJsonLd(html, page.path);
          if (updated) writeFileSync(htmlFile, updated);
        }

        // Markdown copies
        const copies = new Map();
        for (const page of listed.filter(hasCopy)) {
          const { path, description } = page;
          let markdown;
          if (isMarkdownSource(page)) {
            const source = readFileSync(join(root, sourceFile(root, path)), 'utf8');
            const [, frontmatter, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
            const heading = frontmatter.match(/^title: *(["']?)(.*)\1$/m)[2];
            markdown = `# ${heading}\n\n> ${description}\n\n${body.trim().replaceAll('](/', `](${site.url}/`)}\n`;
          } else {
            const html = readFileSync(join(dist, path, 'index.html'), 'utf8');
            markdown = htmlToMarkdown(html, description, path);
          }
          copies.set(path, markdown);
          writeFileSync(join(dist, path, 'index.md'), markdown);
        }

        // llms.txt and llms-full.txt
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
        const docGroups = docsGroups.map(({ label, items }) => ({
          label,
          pages: items.map((id) => take(id === 'index' ? '/docs/' : `/docs/${id}/`)),
        }));
        const articleGroups = sections.map(({ label, path, items }) => ({
          label,
          pages: [path, ...items.map((id) => `${path}${id}/`)].map(take),
        }));
        const docs = docGroups.map(({ label, pages: items }) => group(`Docs: ${label}`, items));
        const articles = articleGroups.map(({ label, pages: items }) => group(label, items));
        const rest = [...left.values()];
        const missing = rest.filter((page) => isDoc(page) || isArticle(page)).map((page) => page.path);
        if (missing.length) throw new Error(`Add to docsGroups or sections in src/data/site.mjs: ${missing.join(', ')}`);
        const isAgent = ({ path }) => path.startsWith('/agents/');
        const agentPages = rest.filter(isAgent);
        const morePages = rest.filter((page) => !isAgent(page));
        const keyFacts = [
          '## Key facts\n',
          `- Current public release: v${site.version} (see [Changelog](${abs('/changelog/')}))`,
          '- Price and license: Free binaries under Apache-2.0; the source code is private (not open source)',
          '- Platforms: macOS and Linux (x86-64 and ARM; Intel Mac and Linux ARM builds not yet tested on real hardware); no Windows version',
          '- Agents: Claude Code, Codex, Grok, Antigravity and OpenCode; Pi in a terminal',
          '- Privacy: Runs on your own computer; no Pitline account and no telemetry; Pitline sends nothing to Pitline Inc. (your agents still contact their own vendors)',
          '- Phone access: Browser over a private network such as Tailscale; no native phone app and no phone push notifications yet\n',
        ].join('\n');
        writeFileSync(
          join(dist, 'llms.txt'),
          [
            `# ${site.name}\n\n> ${home.description}\n\nFull Markdown text of the core pages, guides, comparisons and docs (excluding the CLI reference): [llms-full.txt](${abs('/llms-full.txt')})\n`,
            keyFacts,
            group('Product', [home, install]),
            group('Agents', agentPages),
            ...docs,
            ...articles,
            group('More', morePages),
          ].join('\n'),
        );

        const fullPages = [
          home,
          install,
          ...agentPages,
          ...articleGroups.flatMap(({ pages: items }) => items),
          ...morePages.filter(hasCopy),
          ...docGroups.flatMap(({ pages: items }) => items).filter(({ path }) => path !== '/docs/cli/'),
        ];
        writeFileSync(
          join(dist, 'llms-full.txt'),
          [
            `# ${site.name}\n\n> ${home.description}\n\nThis file concatenates the Markdown copies of Pitline’s pages (excluding the CLI reference). For the full command reference, see [Command reference](${abs('/docs/cli/index.md')}).\n`,
            keyFacts,
            ...fullPages.map(({ path }) => `---\nSource: ${abs(path)}index.md\n\n${copies.get(path).trim()}\n`),
            `---\nSource: ${abs('/docs/cli/index.md')}\n\n# Command reference\n\nFor every \`pitline\` command and option, read [Command reference](${abs('/docs/cli/index.md')}).\n`,
          ].join('\n'),
        );

        // Forwards from old addresses. Plain files, so they work on any host.
        for (const [from, to] of Object.entries(forwards)) {
          writeFileSync(
            join(dist, from),
            `<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>This page has moved</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${abs(to)}"></head><body><h1>This page has moved</h1><p><a href="${to}">Go to ${abs(to)}</a></p></body></html>\n`,
          );
        }
        // Pagefind also writes its own search boxes. The site has Starlight's and loads none of them.
        for (const file of globSync('pagefind/pagefind-*ui.{js,css}', { cwd: dist })) rmSync(join(dist, file));

        logger.info(`${pages.length} pages checked; sitemap.xml, llms.txt, llms-full.txt, Markdown copies and forwards written.`);
      },
    },
  };
}

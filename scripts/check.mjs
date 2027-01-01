// Checks the built site in dist/: links, anchors, assets, canonicals, headings, images,
// structured data, sitemap, llms.txt, and that no file holds an email address. Run `pnpm build` first.
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { forwards, site } from '../src/data/site.mjs';

const dist = new URL('../dist/', import.meta.url).pathname;
const read = (file) => readFileSync(join(dist, file), 'utf8');
const problems = [];
const report = (where, what) => problems.push(`${where}: ${what}`);

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/ is missing. Run pnpm build first.');
  process.exit(1);
}

const unescape = (text) => text.replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&#38;', '&').replaceAll('&amp;', '&');

/** Attributes of every tag in the page that is markup, not script or style text. */
function parseTags(html) {
  const markup = html.replace(/<!--[\s\S]*?-->/g, '').replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/g, '$1');
  return [...markup.matchAll(/<([a-z][\w-]*)((?:\s+[^\s=>"'/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*\/?>/gi)].map(([, name, raw]) => {
    const attrs = {};
    for (const [, key, a, b, c] of raw.matchAll(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
      attrs[key.toLowerCase()] = unescape(a ?? b ?? c ?? '');
    }
    return { name: name.toLowerCase(), attrs };
  });
}

const pages = new Map(
  globSync('**/*.html', { cwd: dist }).sort().map((file) => {
    const html = read(file);
    const path = '/' + file.replace(/(^|\/)index\.html$/, '$1');
    const tags = parseTags(html);
    const ids = tags.map((tag) => tag.attrs.id).filter(Boolean);
    return [path, { html, tags, ids }];
  }),
);

/** Reports a same-site URL that does not lead to a built file, or to a missing anchor. */
let links = 0;
function checkUrl(from, value) {
  let url;
  try {
    url = new URL(value, site.url + from);
  } catch {
    return report(from, `invalid URL ${value}`);
  }
  if (url.origin !== site.url) return;
  links++;
  const path = decodeURIComponent(url.pathname);
  const page = pages.get(path);
  if (!page) {
    const file = join(dist, path);
    if (existsSync(file) && statSync(file).isFile()) return;
    return report(from, `broken link ${value}`);
  }
  if (url.hash && !page.ids.includes(decodeURIComponent(url.hash.slice(1)))) report(from, `no anchor for ${value}`);
}

const indexable = [];
for (const [path, { html, tags, ids }] of pages) {
  const find = (name, key, value) => tags.filter((tag) => tag.name === name && tag.attrs[key] === value);

  const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  if (duplicates.length) report(path, `repeated id ${duplicates.join(', ')}`);

  const h1 = tags.filter((tag) => tag.name === 'h1').length;
  if (h1 !== 1) report(path, `${h1} h1 headings`);

  const canonical = find('link', 'rel', 'canonical').map((tag) => tag.attrs.href);
  const target = forwards[path];
  if (canonical.length !== 1 || canonical[0] !== site.url + (target ?? path)) report(path, `canonical is ${canonical.join(', ') || 'missing'}`);

  if (target) {
    if (find('meta', 'http-equiv', 'refresh')[0]?.attrs.content !== `0; url=${target}`) report(path, `does not forward to ${target}`);
    if (!find('meta', 'name', 'robots').some((tag) => tag.attrs.content.includes('noindex'))) report(path, 'forward stub missing noindex');
    checkUrl(path, target);
    continue;
  }

  if (!find('meta', 'name', 'robots').some((tag) => tag.attrs.content.includes('noindex'))) indexable.push(site.url + path);

  for (const { name, attrs } of tags) {
    for (const key of ['href', 'src', 'poster']) if (attrs[key] !== undefined) checkUrl(path, attrs[key]);
    for (const candidate of attrs.srcset?.split(',') ?? []) checkUrl(path, candidate.trim().split(/\s+/)[0]);
    if (name === 'meta' && /^(og:image|og:url|twitter:image)$/.test(attrs.property ?? attrs.name)) checkUrl(path, attrs.content);
  }

  const images = tags.filter((tag) => tag.name === 'img');
  for (const { attrs } of images) {
    if (!attrs.width || !attrs.height || attrs.alt === undefined) report(path, `image without width, height or alt: ${attrs.src}`);
  }
  if (images[0]?.attrs.loading === 'lazy') report(path, 'the first image is lazy');

  const faqBlocks = [...html.matchAll(/<div\b[^>]*class="[^"]*\bfaq-list\b[^"]*"[^>]*>([\s\S]*?)<\/div>/gi)];
  const expectedFaqs = faqBlocks.reduce((sum, [, inner]) => sum + [...inner.matchAll(/<details\b/gi)].length, 0);
  const faqNodes = [];

  for (const [, json] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      if (data['@context'] !== 'https://schema.org') report(path, 'JSON-LD without a schema.org context');
      const graphNodes = Array.isArray(data['@graph']) ? data['@graph'] : [data];
      for (const node of graphNodes) if (node?.['@type'] === 'FAQPage') faqNodes.push(node);
      const visit = (node) => {
        if (Array.isArray(node)) node.forEach(visit);
        else if (node && typeof node === 'object') Object.values(node).forEach(visit);
        else if (typeof node === 'string' && node.startsWith(site.url) && !node.includes('#')) checkUrl(path, node);
      };
      visit(data);
    } catch (error) {
      report(path, `JSON-LD does not parse: ${error.message}`);
    }
  }

  if (expectedFaqs > 0) {
    if (faqNodes.length !== 1) report(path, `expected 1 FAQPage JSON-LD node for ${expectedFaqs} .faq-list items, found ${faqNodes.length}`);
    else {
      const faq = faqNodes[0];
      const entities = Array.isArray(faq.mainEntity) ? faq.mainEntity : [];
      if (entities.length !== expectedFaqs) report(path, `FAQPage has ${entities.length} questions, expected ${expectedFaqs}`);
      if (faq['@id'] !== site.url + path + '#faq') report(path, `FAQPage @id is ${faq['@id']}`);
      if (faq.url !== site.url + path) report(path, `FAQPage url is ${faq.url}`);
      if (faq.inLanguage !== 'en') report(path, `FAQPage inLanguage is ${faq.inLanguage}`);
      if (faq.isPartOf?.['@id'] !== site.url + '/#website') report(path, 'FAQPage missing isPartOf /#website');
      if (faq.about?.['@id'] !== site.url + '/#software') report(path, 'FAQPage missing about /#software');
      for (const [i, item] of entities.entries()) {
        if (item?.['@type'] !== 'Question' || !item.name?.trim()) report(path, `FAQPage item ${i} missing Question.name`);
        if (item?.acceptedAnswer?.['@type'] !== 'Answer' || !item.acceptedAnswer.text?.trim()) report(path, `FAQPage item ${i} missing Answer.text`);
      }
    }
  } else if (faqNodes.length > 0) {
    report(path, `unexpected FAQPage JSON-LD without .faq-list`);
  }
}

const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc);
for (const url of indexable) if (!sitemap.includes(url)) report('sitemap.xml', `missing ${url}`);
for (const url of sitemap) if (!indexable.includes(url)) report('sitemap.xml', `lists ${url}, which is not an indexable page`);
if (new Set(sitemap).size !== sitemap.length) report('sitemap.xml', 'repeated URLs');
if (!read('robots.txt').includes(`Sitemap: ${site.url}/sitemap.xml`)) report('robots.txt', 'does not name the sitemap');
if (!read('index.html').includes('name="google-site-verification"')) report('/', 'no google-site-verification tag');

for (const file of ['llms.txt', 'llms-full.txt', ...globSync('**/*.md', { cwd: dist })]) {
  for (const [, url] of read(file).matchAll(/\]\((https?:[^)\s]+)\)/g)) checkUrl('/' + file, url);
}
for (const file of ['CNAME', '.nojekyll', '404.html', 'llms.txt', 'llms-full.txt', ...Object.keys(forwards)]) if (!existsSync(join(dist, file))) report(file, 'missing from dist/');

// The key of scripts/indexnow.mjs: one file whose name and content are the same.
const keys = globSync('*.txt', { cwd: dist }).filter((file) => /^[\da-f]{32}\.txt$/.test(file));
if (keys.length !== 1 || read(keys[0]) !== keys[0].slice(0, -4)) report('IndexNow', 'needs exactly one key file that contains its own name');

// Spam programs collect addresses, so the site shows none. People write to us with the form on /contact/.
for (const file of globSync('**/*', { cwd: dist, withFileTypes: true }).filter((entry) => entry.isFile())) {
  const path = join(file.parentPath, file.name);
  const text = readFileSync(path, 'latin1').toLowerCase();
  const encoded = text.replace(/&#0*64;|&#x0*40;|&commat;|%40/g, '@');
  for (const address of ['@pitline.dev', 'max@', 'hello@', 'pitline dot dev']) if (encoded.includes(address)) report(path.slice(dist.length), `contains ${address}`);
  if (path.endsWith('.html') && text.includes('mailto:')) report(path.slice(dist.length), 'contains mailto:');
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problems in ${pages.size} pages.`);
  process.exit(1);
}
console.log(`${pages.size} pages, ${links} internal links and assets, ${sitemap.length} sitemap URLs: no problems.`);

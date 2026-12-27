// Tells search engines that take part in IndexNow (Bing and others, not Google) which pages changed.
// Run it by hand after an upload to pitline.dev. Nothing else calls it, so a build or a preview sends nothing.
//
//   node scripts/indexnow.mjs https://pitline.dev <dist of the build that was live before> [--dry-run]
//   node scripts/indexnow.mjs https://pitline.dev --all [--dry-run]
//
// The first form compares the live pages with that earlier build and sends the addresses that are new, changed
// or gone. --all sends every page of the live sitemap.xml, for search engines that don't know the site yet.
// --dry-run only lists them. The key is the name of the one file public/<32 hex digits>.txt, which
// search engines read to see that the message comes from us. Rules: https://www.indexnow.org/documentation
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { site } from '../src/data/site.mjs';

const ENDPOINT = 'https://api.indexnow.org/indexnow';

function stop(message) {
  console.error(message);
  process.exit(1);
}

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const all = args.includes('--all');
const [address, before, ...rest] = args.filter((arg) => arg !== '--dry-run' && arg !== '--all');
if (address !== site.url || all === Boolean(before) || before?.startsWith('-') || rest.length) {
  stop(`usage: node scripts/indexnow.mjs ${site.url} <earlier dist> | --all  [--dry-run]\nOnly the live address is accepted.`);
}
if (before && !existsSync(join(before, 'sitemap.xml'))) stop(`${before} is not a build: it has no sitemap.xml.`);

const keyFile = readdirSync(new URL('../public/', import.meta.url)).find((name) => /^[\da-f]{32}\.txt$/.test(name));
if (!keyFile) stop('public/ has no key file.');
const key = keyFile.slice(0, -4);

const load = (url) => fetch(url, { cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(20_000) });
async function live(url) {
  const response = await load(url);
  if (response.status !== 200) stop(`${url} answers ${response.status}. Nothing was sent.`);
  return response.text();
}

const listed = (sitemap) => [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
/** What a reader or a search engine sees of a page. Names of bundled files change with every build and don't count. */
const content = (html) =>
  [/<title>[\s\S]*?<\/title>/, /<meta name="description"[^>]*>/, /<main[\s\S]*<\/main>/]
    .map((part) => html.match(part)?.[0] ?? '')
    .join('\n')
    .replace(/\/_astro\/[^"'\s,)]+/g, '');

const now = listed(await live(`${site.url}/sitemap.xml`));
if (!now.length) stop('The live sitemap.xml lists no pages. Nothing was sent.');
const earlier = before ? listed(readFileSync(join(before, 'sitemap.xml'), 'utf8')) : [];
const foreign = [...now, ...earlier].find((url) => !url.startsWith(`${site.url}/`));
if (foreign) stop(`${foreign} is not a page of ${site.url}. Nothing was sent.`);

const changes = await Promise.all(
  now.map(async (url) => {
    const html = await live(url);
    if (all) return ['listed', url];
    const file = join(before, new URL(url).pathname, 'index.html');
    if (!earlier.includes(url) || !existsSync(file)) return ['new', url];
    return content(html) === content(readFileSync(file, 'utf8')) ? undefined : ['changed', url];
  }),
);
for (const url of earlier.filter((entry) => !now.includes(entry))) changes.push(['gone', url]);

const found = changes.filter(Boolean);
for (const [what, url] of found) console.log(`${what.padEnd(8)}${url}`);
if (!found.length) {
  console.log(`${now.length} pages compared, none changed. Nothing was sent.`);
} else if (dryRun) {
  console.log(`${found.length} addresses. Dry run: nothing was sent.`);
} else {
  if ((await live(`${site.url}/${keyFile}`)).trim() !== key) stop('The live key file has other content. Nothing was sent.');
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(site.url).host, key, urlList: found.map(([, url]) => url) }),
    signal: AbortSignal.timeout(30_000),
  });
  // 202: received, the key is checked later.
  if (response.status !== 200 && response.status !== 202) stop(`IndexNow answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
  console.log(`${found.length} addresses sent. IndexNow answered ${response.status}.`);
}

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** The file in src/ a page is written in. */
export function sourceFile(root, path) {
  const name = path === '/' ? 'index' : path.replace(/^\/|\/$|\.html$/g, '');
  const bases = [`src/pages/${name}`, `src/pages/${name}/index`, `src/content/docs/${name}`, `src/content/docs/${name}/index`];
  const file = bases.flatMap((base) => ['.astro', '.md', '.mdx'].map((ext) => base + ext)).find((f) => existsSync(join(root, f)));
  if (!file) throw new Error(`No source file found for ${path}`);
  return file;
}

const byRoot = new Map();

/** Returns a function giving the date of the last commit that changed a file, or '' when git cannot tell. */
export function lastCommit(root = process.cwd()) {
  if (byRoot.has(root)) return byRoot.get(root);
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  let usable = false;
  try {
    // A shallow clone reports its one commit as the date of every file.
    usable = git('rev-parse', '--is-shallow-repository') === 'false';
  } catch {}
  const cache = new Map();
  const lookup = (file) => {
    if (!usable) return '';
    if (!cache.has(file)) cache.set(file, git('log', '-1', '--format=%cs', '--', file));
    return cache.get(file);
  };
  byRoot.set(root, lookup);
  return lookup;
}

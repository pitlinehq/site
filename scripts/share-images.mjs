// Makes the 1200 × 630 share images in public/assets/ from HTML and the screenshots in
// src/assets/shots/. The output is committed; run this again when a headline or screenshot changes:
//   node scripts/share-images.mjs
// Needs Chrome or Chromium. Set CHROME to its path when it is not found as google-chrome.
// The crops leave out other companies' logos. Keep it that way.
import { execFile } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const root = new URL('../', import.meta.url);
const file = (path) => new URL(path, root).href;

/** One part of a desktop screenshot: x, y, width and height in its 1440 × 900 pixels, and the scale to show it at. */
const crop = (shot, [x, y, w, h], scale, style = '') =>
  `<div class="crop" style="width:${w * scale}px;height:${h * scale}px;${style}"><img src="${file(`src/assets/shots/${shot}.webp`)}" style="width:${1440 * scale}px;left:${-x * scale}px;top:${-y * scale}px"></div>`;

const agentList = (scale) => crop('approval-desktop', [8, 172, 296, 262], scale, 'right:56px;top:103px');
const images = {
  'pitline-og': {
    title: 'All your coding agents in one place.',
    promise: 'See which one needs you.',
    picture: agentList(1.62),
  },
  'share-claude-code': {
    title: 'Claude Code in your browser and on your phone.',
    promise: 'Read the command, then approve it.',
    picture: crop('approval-desktop', [377, 495, 390, 170], 1.4, 'right:-20px;top:196px'),
  },
  'share-codex': {
    title: 'A browser and phone view for Codex CLI.',
    promise: 'Read the diff where the work happened.',
    picture: crop('diff-desktop', [412, 173, 440, 318], 1.2, 'right:-20px;top:116px'),
  },
  'share-grok': {
    title: 'Follow and approve Grok CLI in your browser.',
    promise: 'On its own, or as a helper in a team.',
    picture: crop('overview-desktop', [368, 176, 446, 330], 1.2, 'right:-20px;top:116px'),
  },
  'share-antigravity': {
    title: 'Run Antigravity CLI from your browser or phone.',
    promise: 'In one list with your other agents.',
    picture: agentList(1.62),
  },
  'share-opencode': {
    title: 'OpenCode in your browser with your other agents.',
    promise: 'Chat and its terminal stay open together.',
    picture: agentList(1.62),
  },
};

const page = ({ title, promise, picture }) => `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{position:relative;width:1200px;height:630px;overflow:hidden;background:#101315;color:#f4f1e8;font-family:system-ui,sans-serif}
.logo{position:absolute;left:64px;top:60px;width:210px}
.text{position:absolute;left:64px;bottom:62px;width:545px}
h1{font-size:54px;line-height:1.1;letter-spacing:-.035em;font-weight:600}
p{margin-top:22px;font-size:29px;line-height:1.3;color:#cfff3d}
.crop{position:absolute;overflow:hidden;border:2px solid #3b4441;border-radius:14px;background:#191d1f}
.crop img{position:absolute;max-width:none}
</style><img class="logo" src="${file('src/assets/pitline-lockup-dark.png')}"><div class="text"><h1>${title}</h1><p>${promise}</p></div>${picture}`;

const work = mkdtempSync(join(tmpdir(), 'pitline-share-'));
const run = promisify(execFile);
try {
  await Promise.all(
    Object.entries(images).map(async ([name, image]) => {
      const html = join(work, `${name}.html`);
      writeFileSync(html, page(image));
      await run(
        process.env.CHROME ?? 'google-chrome',
        [
          '--headless=new',
          '--hide-scrollbars',
          '--allow-file-access-from-files',
          '--force-device-scale-factor=1',
          '--window-size=1200,630',
          `--user-data-dir=${join(work, name)}`,
          `--screenshot=${new URL(`public/assets/${name}.png`, root).pathname}`,
          pathToFileURL(html).href,
        ],
        { timeout: 60_000 },
      );
      console.log(`public/assets/${name}.png`);
    }),
  );
} finally {
  rmSync(work, { recursive: true, force: true });
}

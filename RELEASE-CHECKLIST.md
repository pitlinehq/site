# Website release gate

The website draft assumes release binaries will be published. This checklist is the final validation gate; editing the draft does not establish download availability or authorize publication.

## First: before anything here reaches `master`

- [ ] Set the repository's Pages source to "GitHub Actions". The root `index.html` is gone, so the old "deploy from branch" setting breaks the live homepage. Then start "Deploy to GitHub Pages" by hand. Not needed once pitline.dev is served from AWS.

## Order on release day

1. Publish the release, without announcing it. The install command on the site returns 404 until then.
2. Test the install command and the checks below against that release.
3. Put the new site live and check `/`, `/install/` and `/docs/`. The program links to https://pitline.dev/docs/, or in older builds to `/guide.html`; its NOTICE links to `/install.html`, `/privacy.html` and `/terms.html`. All four `.html` addresses must forward.
4. Announce.

## Release artifacts and public destinations

- [x] Publish the intended release, then verify the shell installer URL used on `src/pages/install.astro` returns the intended script and installs that release. Done for v0.1.0, December 25, 2026.
- [ ] Verify every advertised OS/architecture archive exists, downloads successfully, and matches the published checksum. Test the advertised Linux libc variants as applicable.
- [ ] Confirm release notes state actual platform requirements, signing/notarization status, known limitations, and upgrade instructions. Add tested OS/agent versions only after recording evidence.
- [ ] Reconcile installer destination/PATH output with the installation instructions. Verify manual archive installation and checksum instructions against the final assets.
- [ ] Confirm release history, contact, privacy and terms links are publicly accessible.
- [ ] Keep the private source repository unlinked and do not describe Pitline as open source: the source stays private (decided December 26, 2026). The binaries are licensed under Apache-2.0 (decided September 26, 2026); the site may state that license and refer to the LICENSE, NOTICE and THIRD-PARTY-NOTICES shipped with the binaries.
- [ ] Keep Homebrew off the public instructions unless a working formula is published and independently tested.

## Checks against the release build

- [x] Run `node scripts/cli-reference.mjs <path to pitline>` with the released program and commit the result. Done for v0.1.0, December 25, 2026.
- [ ] Compare button names on the pages with the released interface, and retake the screenshots with it.
- [ ] Run the steps in the documentation that were written from code only: `install-service`, `uninstall-service`, agent browsers, image descriptions, switching agents. Add the page about several computers only after a test on two computers.
- [ ] Confirm that removing the hooks works as `docs/update-and-remove` says.
- [ ] Check every statement about another vendor's product again, and update the date beside it.

## Clean-machine installation

- [ ] On clean macOS environments for the released architectures, install, handle any actual Gatekeeper prompt, start the launchd services, and run `pitline doctor`.
- [ ] On clean Linux environments for the released architectures, install, confirm PATH, start systemd user services, run `pitline doctor`, and verify the linger success/warning path.
- [ ] Verify browser startup, config paths, authentication defaults, and agent executable discovery when installed through common local tool managers.
- [ ] Test updating an existing installation and reconnecting to a keeper-backed native terminal. Test uninstall-service and document what remains on disk; check agent-hook cleanup.

## Real agent workflow

- [ ] Install and authenticate each advertised agent version, then validate New agent → Launch folder → Chat → Start → message → response.
- [ ] For each promoted integration—Claude Code, Codex, Grok and OpenCode—verify both Chat and the original agent TUI through Terminal. Switch Chat → Terminal → Chat during the same session and verify session continuity and expected controls in both views.
- [ ] Verify both views for supported externally started sessions, distinguishing view access from ownership-gated Chat input and approvals.
- [ ] Exercise a real supported approval and denial; confirm work resumes or stops as expected. Verify interrupt/steer controls only where advertised.
- [ ] Recheck the managed/external compatibility table, including Codex shared-server versus standalone TUI, external Claude hook opt-in and fallback, Grok ownership, and OpenCode external visibility.
- [ ] Confirm the known external Claude plan-approval limitation against the release agent version and adjust the guide if behavior has changed.
- [ ] Validate Pi lifecycle monitoring in a terminal without promising structured Chat or standalone agent-card membership.
- [ ] Verify ordinary native shell launch and workspace, tab and pane controls. Do not advertise Herdr or tmux (owner decision, December 2, 2026).
- [ ] Verify reconnect after browser closure, a daemon restart and a temporary network interruption. Do not describe keeper restart or host reboot as preserving live sessions.

## Phone access and access control

- [ ] Follow the guide verbatim with two devices on an encrypted private network, a private-address bind and token auth.
- [ ] Verify browser sign-in and HTTP/WebSocket rejection without valid credentials. Confirm credentials do not appear in page URLs or screenshots.
- [ ] Confirm network access controls restrict the intended devices and the chosen bind does not unintentionally expose a LAN interface.
- [ ] Test phone Chat, approval/denial, navigation, terminal input and terminal resizing. Verify expected behavior while the host sleeps or goes offline.
- [ ] Keep plain HTTP, encrypted private-network transport and any separately configured HTTPS proxy distinct in the instructions; a port number never implies TLS.

## Website and product proof

- [ ] Check desktop and phone layouts, keyboard navigation, OS-tab arrow/Home/End controls, focus visibility and command-copy feedback, including unavailable clipboard handling.
- [ ] Run `pnpm build` and `pnpm check`, then check all local links, anchors, external destinations, metadata, icons and any sitemap/robots settings on the final public origin.
- [ ] Replace or supplement any labeled product-preview fixture with captures of the release build showing an actual task, permission request, browser response and resumed work; include a phone capture.
- [ ] Keep fixture or illustrative images visibly labeled until replaced. Never present a staged preview as a recorded live run or test evidence.
- [ ] Reconcile all homepage and docs (`src/content/docs/docs/`) claims with the release build; agent management remains primary and terminals supporting. Relay, mobile apps and push are planned.
- [ ] Review business/legal details and support destination. Record the tested release tag, date, platforms and agent versions below.

## Launch refresh — December 2, 2026

The holding page on `master` was made indexable on December 2 (f7501fc): robots.txt, sitemap, canonical, social tags
and Organization/WebSite/SoftwareApplication JSON-LD. The draft was refreshed on December 2 (06335a6): new homepage, Claude Code, Codex, Grok and Antigravity pages, guide additions, a changelog stub and per-page SEO.

- [x] Fill `src/pages/changelog.md` with the first public release. The build adds every page to `sitemap.xml`. Done for v0.1.0, December 25, 2026.
- [ ] Check `macServiceNote` in `src/data/notices.mjs` against the release.
- [ ] Before `/security/` goes live, check on the final build that other users of the computer can't read what Pitline stores (`filePermissionLimit` in `src/data/notices.mjs`, also `/docs/secrets/`): files of a new installation, files left by an older version after an update, and the folder `newer` and the restored `pitline.db` after the steps for going back.
- [x] Check whether the release archives contain NOTICE and THIRD-PARTY-NOTICES, name what they contain in `src/pages/terms.md`, and set the effective date there to the day the page goes live. Do the same for the privacy notice: `privacyEffectiveDate` in `src/data/notices.mjs`. Done for v0.1.0, December 25, 2026.
- [ ] `src/pages/privacy.mdx` names AWS as the host and says what the access logs hold. Publish it only on AWS, and change it when the log settings change.
- [ ] Google Analytics (`src/scripts/analytics.js`) goes live only together with the “Google Analytics” text in `src/pages/privacy.mdx`, and only after the owner has approved both.
- [ ] Recheck what a restart of Pitline does to chats against the release: with a real Claude and a real OpenCode chat on Linux, and all kinds on a Mac. The text is on the homepage table, `/docs/terminals/#what-survives`, `/docs/update-and-remove/`, `/guides/keep-agents-running/` and the Claude Code page. It was tested on Linux with test programs on December 23, 2026. Promise nothing about Claude background jobs on a Mac before that is checked.
- [ ] Texts taken from code or from tests of other builds on December 23, 2026: check them with the release.
  - `/docs/update-and-remove/`: going back to an earlier version, with the published commands on the final build. They passed on Ubuntu 24.04 with a test build on December 23, 2026. Updating the service on a Mac, then remove "We have not tested updating the service on a Mac yet".
  - `/install/`, macOS: what macOS asks, `install-service` over SSH, a copy blocked by macOS. `/docs/phone-access/`: the Mac firewall. `/docs/terminals/`: logging out of a Mac.
  - `/install/` and `/security/`: the released installer must use `shasum` where there is no `sha256sum` (macOS 14 and older), and stop with "cannot check the download" where there is neither. Older builds skipped the check.
- [x] Take the installer's last lines from the release for "You should see" on `/install/`. Done for v0.1.0, December 25, 2026.
- [ ] Check against the release build that each session appears in exactly one list:
  - a terminal running an agent moves to Agents, and back to Terminals when the agent exits;
  - Teams holds launch trees and marked team leads.
- [ ] Before launch:
  - the install link needs a non-pre-release in `pitlinehq/releases` (only `v0.1.0-rc.1`, a pre-release, exists, so
    `/releases/latest/download/` returns 404), or a fixed-tag URL;
  - confirm which Google account owns the Search Console property (the DNS TXT and the homepage meta tag carry
    different verification tokens);
  - submit the sitemap to Google and Bing.
- [ ] Keep the binaries-only wording: Apache-2.0 binaries, no source link, no "open source"; the source stays private
  (owner decision, December 2, 2026).

## Draft verification — September 7, 2026

Completed locally before release artifacts exist:

- All seven HTML pages of the earlier hand-written site: local links, fragment targets, referenced assets, unique IDs and one main heading validated; sitemap XML parsed.
- Shared JavaScript syntax and git whitespace checks passed.
- Homepage inspected at 320px, 390px, 768px and desktop widths without page overflow; installation and guide inspected at phone width. Supporting pages also checked for phone-width overflow.
- OS-tab ArrowLeft/End navigation and selected-panel state, sample approval walkthrough state changes, FAQ keyboard disclosure, and copy success feedback exercised in the browser. Independent clipboard contents and permission-denied behavior remain final checks.
- Product screenshots captured from the actual app UI with fictional fixtures; every saved asset visually inspected. No real vendor session was run.

These checks do not replace final public-origin checks, real phone testing or the release gates above.

## Sign-off

- Release tag:
- Validation date:
- Tested platforms / architectures:
- Tested agent versions:
- Known limitations / follow-ups:
- Reviewer:

Publish only after the release gates above are satisfied and publication is authorized.

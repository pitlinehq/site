// Writes the command reference from the binary's own --help.
//
//   node scripts/cli-reference.mjs <path to pitline> [output file]
//
// Commit the output: the site builds without the binary. The script stops when a command is in no
// group, when something has no description, or when the text names something the site leaves out.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [bin, out = new URL('../src/content/docs/docs/cli.md', import.meta.url).pathname] = process.argv.slice(2);
if (!bin) {
  console.error('Usage: node scripts/cli-reference.mjs <path to pitline> [output file]');
  process.exit(1);
}

// Top-level commands by task. `see` is the page that explains them, `intro` a text of the group's own.
const groups = [
  { title: 'Agents', see: ['Teams and helpers', '/docs/teams/'], commands: ['agents', 'launch', 'agent', 'whoami', 'route'] },
  { title: 'Approvals', see: ['Approvals and questions', '/docs/approvals/'], commands: ['approvals'] },
  { title: 'Roles and team blueprints', see: ['Team blueprints', '/docs/team-blueprints/'], commands: ['role', 'team'] },
  { title: 'Terminals', see: ['Terminals', '/docs/terminals/'], commands: ['new', 'ls', 'pane', 'kill', 'archive', 'archive-operation'] },
  { title: 'Background jobs', see: ['Background jobs', '/docs/jobs/'], commands: ['job'] },
  { title: 'Schedules', see: ['Schedules', '/docs/schedules/'], commands: ['schedule'] },
  { title: 'Artifacts', see: ['Artifacts', '/docs/artifacts/'], commands: ['artifact'] },
  { title: 'Usage', see: ['Usage and quotas', '/docs/usage/'], commands: ['usage'] },
  { title: 'Secrets', see: ['Secrets for agents', '/docs/secrets/'], commands: ['secret'] },
  { title: 'Agent browsers', see: ['Browsers for agents', '/docs/agent-browsers/'], commands: ['browser'] },
  { title: 'Images', see: ['Image descriptions', '/docs/image-descriptions/'], commands: ['vision'] },
  { title: 'Hooks, skill and MCP', see: ['Tools for your agents', '/docs/agent-tools/'], commands: ['integration', 'skill', 'mcp'] },
  { title: 'Service, access and settings', see: ['Configuration', '/docs/configuration/'], commands: ['install-service', 'uninstall-service', 'run', 'bind', 'token', 'doctor', 'settings', 'errors', 'db'] },
  { title: 'Several computers', commands: ['node'] },
  { title: 'External bridges', intro: 'For an outside agent fleet that you connect with a webhook and a token. Every command here also takes `--bridge`, `--as` (the peer name), `--token-file` and `--url`, or the matching `PITLINE_BRIDGE…` variable.', commands: ['bridge'] },
];
const leftOut = ['provider', 'help'];
const banned = /herdr|tmux|voice|§|https?:\/\/github/i;

// Same meaning in every command: described once at the top of the page.
const common = ['--help', '--version', '--allow-root', '--json'];
const bridgeCommon = ['--bridge', '--as', '--token-file', '--url'];

// Used where the binary prints no description.
const commandText = {
  'role ls': 'List roles: your own library and the ones in the current repository.',
  'role show': 'Show one role, with its soul.',
  'role save': 'Create or replace a role. Only you can run it, not an agent.',
  'role rm': 'Remove a role. Only you can run it, not an agent.',
  'team ls': 'List team blueprints.',
  'team show': 'Show one blueprint, with its members and souls.',
  'team export': 'Save a permanent agent and its permanent helpers as a blueprint.',
  'team up': 'Create the missing members of a blueprint and update the existing ones. Only you can run it, not an agent.',
  'secret request': 'Ask the person for one or more secrets with a form in the Inbox.',
  'secret set': 'Store a secret. Reads the value from a hidden prompt, or from standard input with --stdin.',
  'secret ls': 'List secrets by name. Values are never shown.',
  'secret rm': 'Delete a secret. Only you can run it, not an agent.',
  'agent apply-soul': "Deliver a changed soul to the running agent.",
  'agent lifecycle': 'Make an agent permanent, or a worker again.',
  'agent lock': 'Stop other agents from changing this agent’s profile.',
  'agent unlock': 'Let its parent agent change this agent’s profile again.',
  'bridge agents': 'List the agents this bridge may see.',
  'bridge show': 'Show one agent.',
  'bridge read': "Print an agent's last messages.",
  'bridge send': 'Send a message to an agent.',
  'bridge artifact list': 'List artifacts.',
  'bridge artifact show': 'Show one artifact and its versions.',
  'bridge artifact add': 'Publish a file or folder as a new artifact.',
  'bridge artifact update': 'Publish a new version of an artifact.',
  'bridge artifact fetch': 'Copy the files of an artifact into a folder.',
  'bridge approvals': 'List what waits for an answer.',
  'bridge usage': 'Show usage, or quotas with --quotas.',
  'bridge peers': 'List the peers of this bridge.',
};
const optionText = {
  '--all': 'Include everything, not only your own.',
  '--anchor': 'The project folder or team the secret belongs to.',
  '--apply': 'Deliver the change to the running agent now.',
  '--base-hash': 'Refuse the change if the configuration file has changed since this hash.',
  '--cancel-on-timeout': 'Close the request when the wait times out.',
  '--clear': 'Remove the soul.',
  '--command-id': 'A key of your own, to retry a send safely.',
  '--cwd': 'The folder to work from.',
  '--description': 'A short description.',
  '--double': 'Double click.',
  '--dir': 'Write the blueprint to this folder.',
  '--dotenv': 'Store it in a .env file of the project instead.',
  '--dry-run': 'Print the plan and change nothing.',
  '--entry': 'For a folder: the file to open.',
  '--field': 'One field of the form; repeat for several.',
  '--file': 'Read the soul from this file.',
  '--from-agent': 'Copy the soul from this agent.',
  '--from-role': 'Copy the soul from this role.',
  '--idempotency-key': 'A key of your own, so a retry does not create a second request.',
  '--id': 'The id of the secret, when a name is used twice.',
  '--include-hidden': 'Include archived artifacts.',
  '--keep': 'How long the secret is kept.',
  '--kind': 'report, doc, mockup, image, data, plan or other.',
  '--label': 'A label.',
  '--last': 'How many messages.',
  '--lifecycle': 'worker (default) or permanent.',
  '--live': 'Only agents that run now.',
  '--locked': 'Stop other agents from changing its profile. Only you can set it.',
  '--mode': 'How the agent starts.',
  '--multiline': 'Accept a value of several lines.',
  '--name': 'The name to show.',
  '--no-queue': 'Refuse when the agent cannot take the message now.',
  '--no-review': 'Clear the “Needs review” mark.',
  '--no-notify': 'Do not tell your agent how runs ended.',
  '--no-wait': 'Return at once; the answer arrives later.',
  '--note': 'A line about this version.',
  '--option': 'A launch option, `key=value`; repeatable.',
  '--out': 'Where to write the result.',
  '--parent': 'The id of the node this one runs under.',
  '--permanent': 'Same as `--lifecycle permanent`.',
  '--preset': 'The agent to start, as `pitline launch --list` prints it.',
  '--project': 'Work on the project-local copy.',
  '--prompt': 'The first task.',
  '--purpose': 'Why it is needed. Shown to the person.',
  '--quotas': 'Show quotas instead of usage.',
  '--reason': 'Why. Shown to the person.',
  '--replace': 'Overwrite an existing value.',
  '--review': 'Mark it “Needs review”.',
  '--role': 'Start from this role.',
  '--scope': 'Who can use the secret.',
  '--secret': 'The name of the stored secret.',
  '--section': 'Only this section, such as `daemon`.',
  '--selector': 'Fill the field that matches this CSS selector.',
  '--session': 'Only artifacts of this session.',
  '--set': 'The new soul, as text.',
  '--slug': 'A short id, used for file names.',
  '--soul': 'Standing instructions, as text.',
  '--soul-file': 'Read the standing instructions from this file.',
  '--soul-from': 'Copy the standing instructions from this agent.',
  '--surface': 'The page, or the whole browser window with its dialogs.',
  '--terminal': "Type into the agent's terminal instead.",
  '--timeout': 'Give up after this long.',
  '--title': 'The title to show.',
  '--trust': 'How much the node may do.',
  '--urgency': 'How urgent the message is.',
  '--version': 'Only this version.',
  '--wait': 'Wait for the result.',
  '--cron': 'A new cron expression.',
  '--at': 'A new date and time.',
  '--in': 'Once, after this long.',
  '--tz': 'A new time zone.',
  '--catch-up': 'What to do with a run missed while the computer was off.',
  '--button': 'Which mouse button.',
  'secret request --title': 'The title of the form.',
  'secret request --timeout': 'Seconds to wait for the answer.',
  'settings request-secret --timeout': 'Seconds to wait for the answer.',
  'browser sign-in --timeout': 'Seconds to wait for the answer.',
  'new --title': 'The title of the terminal.',
  'new --cwd': 'The folder it starts in.',
  'bridge launch --name': 'Name for the new agent.',
  'role save --soul': 'The soul, as text.',
  'node pair --label': 'A name for the other computer.',
};
// Replaces wording that only makes sense inside the product's own repository.
const reword = [
  [/ \((?:see )?spec §[^)]*\)/g, ''],
  [/, spec §[\d.]+/g, ''],
  [/Human-only/g, 'Only you can run it, not an agent'],
  [/\bpitline\b(?= (?:tells|needs|did|wrote|hosts|how))/g, 'Pitline'],
  [/under pitline/g, 'under Pitline'],
];
const clean = (text) => reword.reduce((t, [from, to]) => t.replace(from, to), text.replace(/\s+/g, ' ').trim());

const home = mkdtempSync(join(tmpdir(), 'pitline-help-'));
const help = (path) => execFileSync(bin, [...path, '--help'], { encoding: 'utf8', env: { PATH: '/usr/bin:/bin', HOME: home, COLUMNS: '400' } });

/** Entries of one help section: `name` as printed, `text` as one line. */
function entries(body) {
  const list = [];
  for (const line of body.split('\n')) {
    const start = line.match(/^ {2,6}((?:-|<|\[)\S.*?|\S+)(?: {2,}(.*))?$/);
    if (start) list.push({ name: start[1].trim(), text: start[2] ?? '' });
    else if (line.trim() && list.length) list.at(-1).text += ` ${line.trim()}`;
  }
  return list.map(({ name, text }) => ({ name, text: clean(text) }));
}

function parse(path) {
  const text = help(path);
  const parts = text.split(/^(Usage|Commands|Arguments|Options|Examples):/m);
  const page = { path, about: parts[0].trim().split(/\n\s*\n/).map(clean).filter(Boolean) };
  for (let i = 1; i < parts.length; i += 2) page[parts[i].toLowerCase()] = parts[i + 1].replace(/^\n/, '').trimEnd();
  page.commands = page.commands ? entries(page.commands).map(({ name }) => name).filter((name) => name !== 'help') : [];
  return page;
}

const problems = [];
const anchorless = (text) => text.replace(/([<>])/g, (c) => (c === '<' ? '&lt;' : '&gt;'));
/** Plain help text as Markdown: angle brackets outside code are escaped. */
const prose = (text) => text.split(/(`[^`]*`)/).map((part, i) => (i % 2 ? part : anchorless(part).replace(/([*_])/g, '\\$1'))).join('');

function render(page) {
  const key = page.path.join(' ');
  const about = page.about.length ? page.about : [commandText[key]].filter(Boolean);
  if (!about.length) problems.push(`no description: ${key}`);
  const lines = [`### pitline ${key}`, '', ...about.flatMap((p) => [prose(p), ''])];
  if (page.commands.length) {
    lines.push(`Subcommands: ${page.commands.map((c) => `[\`${c}\`](#pitline-${[...page.path, c].join('-')})`).join(', ')}.`, '');
  } else {
    lines.push('```sh frame="none"', page.usage.trim().replace(/\s+/g, ' '), '```', '');
  }
  const list = [];
  if (page.arguments) for (const { name, text } of entries(page.arguments)) if (text) list.push([name, text]);
  if (!page.commands.length) {
    for (const { name, text } of entries(page.options ?? '')) {
      const flag = name.match(/--[\w-]+/)?.[0];
      const pagesOwn = flag === '--version' && name.includes('<');
      if (common.includes(flag) && !pagesOwn) continue;
      if (key.startsWith('bridge') && bridgeCommon.includes(flag)) continue;
      const bare = text.replace(/\[(?:default|possible values|env|aliases)[^\]]*\]/g, '').trim();
      const own = optionText[`${key} ${flag}`] ?? optionText[flag];
      if (!bare && !own) problems.push(`no description: ${key} ${flag}`);
      list.push([name, bare ? text : `${own ?? ''} ${text}`.trim()]);
    }
  }
  if (list.length) lines.push(...list.map(([name, text]) => `- \`${name}\`: ${prose(text)}`), '');
  if (page.examples) lines.push('```sh title="Examples"', page.examples.split('\n').map((l) => l.trim()).filter(Boolean).join('\n'), '```', '');
  return lines;
}

const walk = (path) => {
  const page = parse(path);
  return [page, ...page.commands.flatMap((name) => walk([...path, name]))];
};

const top = parse([]);
const known = [...groups.flatMap((group) => group.commands), ...leftOut];
for (const name of top.commands) if (!known.includes(name)) problems.push(`in no group: ${name}`);
for (const name of known) if (name !== 'help' && !top.commands.includes(name)) problems.push(`not in the binary: ${name}`);

const version = execFileSync(bin, ['--version'], { encoding: 'utf8' }).trim().replace(/^pitline /, '');
const body = groups.flatMap(({ title, see, intro, commands }) => [
  `## ${title}`, '',
  ...(see ? [`Explained in [${see[0]}](${see[1]}).`, ''] : []),
  ...(intro ? [intro, ''] : []),
  ...commands.flatMap((name) => walk([name]).flatMap(render)),
]);
rmdirSync(home);

const page = `---
title: Command reference
description: "Every pitline command with its options, grouped by task: agents, approvals, terminals, jobs, schedules, artifacts, secrets, access and settings."
sidebar:
  label: Command reference
tableOfContents:
  maxHeadingLevel: 2
---

This is the text of \`pitline --help\` for version ${version}, grouped by task. Add \`--help\` to any command to read the same in your terminal.

These options mean the same everywhere:

- \`-h\`, \`--help\`: print help. \`pitline --version\` prints the version.
- \`--json\`: print the result as JSON, on the commands that list it in their help.
- \`--allow-root\`: run as root. Pitline refuses that by default.

Some commands work only inside an agent's session, because they act for that agent. Others are only for you, and Pitline refuses them to agents. Without the [login](/security/#who-can-open-pitline), Pitline can't tell whether you or an agent uses the page.

${body.join('\n').trimEnd()}
`;
const hit = page.split('\n').find((line) => banned.test(line));
if (hit) problems.push(`left-out subject: ${hit.slice(0, 200)}`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
writeFileSync(out, page);
console.log(`${out}: ${(page.match(/^### /gm) ?? []).length} commands, version ${version}`);

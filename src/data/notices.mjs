// Statements that change with a release or a legal review. Each is used by the pages named beside it.

/** /privacy/: set to the release date before the site is published. */
export const privacyEffectiveDate = 'December 23, 2026';

/** /security/: the one statement about file permissions. Check it against every release. */
export const filePermissionLimit =
  'Pitline creates its data files with your system’s default permissions, so on a shared computer other users may be able to read them if your home folder is open to them.';

/** /install/, macOS tab. Empty it once the background service has been tested on a Mac. */
export const macServiceNote =
  'We haven’t tested this service on a Mac yet. If it doesn’t start, run “pitline run” in a terminal, and tell us what you saw.';

/** /privacy/ and /security/: what leaves the computer. Both pages show this list, so a change here changes the privacy notice. `code` marks a command. */
export const dataRecipients = [
  {
    what: 'Your conversations with a coding agent, including code the agent reads',
    who: 'The company behind that agent',
    when: 'Whenever you use the agent, with or without Pitline',
  },
  {
    what: 'Checks of your subscription limits',
    who: 'The company behind each installed agent. Pitline asks the agent’s own program, which may contact its company',
    when: 'On their own, while Pitline runs',
  },
  {
    what: 'Images you or an agent have described with `pitline vision`',
    who: 'OpenAI, through your Codex login, or the company behind a helper agent when Codex can’t be used',
    when: 'When the feature is used',
  },
  {
    what: 'The text of a conversation, to write a summary of it',
    who: 'OpenAI, through your Codex login, unless you choose another model',
    when: 'When you switch or compact an agent and choose Summary',
  },
  {
    what: 'The summary, or the newest messages copied word for word',
    who: 'The company behind the agent you switch to',
    when: 'When you switch agents, unless you choose None',
  },
  {
    what: 'Voice recordings with word hints, which can include agent names, and text to be read aloud',
    who: 'The speech server you set up',
    when: 'Only after you set one up. Off by default',
  },
  {
    what: 'Pull request lookups',
    who: 'GitHub, through your own `gh` login',
    when: 'Only if you turn them on. Off by default',
  },
  {
    what: 'Session data and messages',
    who: 'Other computers and services you connect to Pitline yourself',
    when: 'Only if you set them up',
  },
  {
    what: 'Whatever an agent opens or enters in its own browser',
    who: 'The websites it visits',
    when: 'Only if you turn agent browsers on. Off by default',
  },
];

import type { Block } from './compare/types.ts';

// Official BMAD sources, checked on 7 December 2026.
const repo = 'https://github.com/bmad-code-org/BMAD-METHOD';
const license = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/LICENSE';
const trademark = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/TRADEMARK.md';
const v6 = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/V6.12/README.md';
const docs = 'https://docs.bmad-method.org/';
const validate = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-agent-po/references/validate.md';
const validateChecks = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-agent-po/references/validate-checks.md';
const quality = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/.github/workflows/quality.yaml';

const them = (a: string, href: string): Block[number] => ({ a, href, kind: 'them' });
const page = (a: string, href: string): Block[number] => ({ a, href });

export const bmadEnTitle = '9 BMAD Method alternatives compared (2026) | SpecsCore';
export const bmadEnHeadline = '9 BMAD Method alternatives compared (2026)';
export const bmadEnDescription =
  'BMAD alternatives: SpecsCore checks spec format in CI; GitHub Spec Kit and OpenSpec are agent workflows; plus Kiro, Tessl, Task Master AI and Markdown.';
export const bmadEnUpdated = 'Updated 7 December 2026';
export const bmadEnUpdatedDate = '2026-12-07';

export const bmadEnHero: Block = [
  'The BMAD Method (Breakthrough Method for Agile Ai Driven Development, the name on its ',
  them('GitHub repository', repo),
  ') is an ',
  them('open-source', repo),
  ' agile method, delivered as AI agent skills, for planning and building software with AI coding tools. It produces briefs, specifications and architecture. ',
  page('What is the BMAD Method?', '/articles/bmad-method/'),
  ' explains the method on its own. ',
  page('Spec-driven development', '/spec-driven-development/'),
  ' (SDD) means recording intended behavior before implementation and using the spec to guide code. A product requirements document (PRD) is the prose that states what to build and for whom. Continuous integration (CI) is an automatic check on every proposed change; ',
  page('lint specs in CI', '/articles/lint-specs-in-ci/'),
  ' shows that check for a specification. These nine BMAD alternatives range from narrower agent workflows to a checkable spec format.',
];

export const bmadEnQuickLead = 'Nine alternatives to BMAD Method, one line each.';

export const bmadEnQuick: { id: string; name: string; when: string }[] = [
  { id: 'specscore', name: 'SpecsCore', when: 'the specification has to pass structure, reference and status checks in CI' },
  { id: 'spec-kit', name: 'GitHub Spec Kit', when: 'you want an agent led through a feature spec, a plan and tasks' },
  { id: 'openspec', name: 'OpenSpec', when: 'each proposed change should live in its own folder with a structure check' },
  { id: 'kiro', name: 'Kiro', when: 'requirements, design and tasks should be drafted inside its development environment' },
  { id: 'tessl', name: 'Tessl', when: 'the team is standardizing agent skills, or using its spec-driven development tile' },
  { id: 'task-master-ai', name: 'Task Master AI', when: 'a product requirements document (PRD) already exists and needs to become tasks' },
  { id: 'codespeak', name: 'CodeSpeak', when: 'intent from agent chats should become requirements mapped to code inside its product' },
  { id: 'datarim', name: 'Datarim', when: 'you want staged agent commands, a PRD and a backlog in the repository' },
  { id: 'plain-markdown', name: 'Plain Markdown', when: 'the team will keep the file structure and the checks itself' },
];

export const bmadEnVs: { title: string; body: Block }[] = [
  {
    title: 'BMAD vs SpecsCore',
    body: [
      'BMAD organizes planning artifacts and agent roles. SpecsCore defines a Markdown and YAML spec format with CLI checks for structure, references and status. See ',
      page('SpecsCore vs the BMAD Method', '/vs/bmad-method/'),
      '.',
    ],
  },
  {
    title: 'BMAD vs GitHub Spec Kit',
    body: [
      'BMAD covers planning stages and agent roles. GitHub Spec Kit leads a coding agent through feature specification, planning and tasks. See ',
      page('SpecsCore vs GitHub Spec Kit', '/vs/spec-kit/'),
      ' and ',
      page('A spec kit for specifications', '/articles/spec-kit/'),
      '.',
    ],
  },
  {
    title: 'BMAD vs OpenSpec',
    body: [
      'BMAD is the wider agent method. OpenSpec organizes proposed changes in folders and validates their structure. See ',
      page('SpecsCore vs OpenSpec', '/vs/openspec/'),
      ' and ',
      page('OpenSpec alternatives', '/alternatives/openspec/'),
      '.',
    ],
  },
  {
    title: 'BMAD vs Kiro',
    body: [
      'BMAD organizes planning artifacts and agent roles. Kiro drafts EARS requirements, design and tasks inside its development environment. See ',
      page('SpecsCore vs Kiro', '/vs/kiro/'),
      ' and ',
      page('Kiro alternatives', '/alternatives/kiro/'),
      '.',
    ],
  },
  {
    title: 'BMAD vs Tessl',
    body: [
      'BMAD is a software-delivery method with agent roles. Tessl manages agent skills, and its separate tile writes .spec.md files and includes validation scripts. See ',
      page('SpecsCore vs Tessl', '/vs/tessl/'),
      ' and ',
      page('What is Tessl?', '/articles/tessl/'),
      '.',
    ],
  },
  {
    title: 'BMAD vs Task Master AI',
    body: [
      'BMAD produces briefs, specifications and architecture. Task Master AI parses a product requirements document (PRD) into tasks for coding agents. See ',
      page('SpecsCore vs Task Master AI', '/vs/task-master-ai/'),
      ' and ',
      page('What is Task Master AI?', '/articles/task-master-ai/'),
      '.',
    ],
  },
  {
    title: 'BMAD vs CodeSpeak',
    body: [
      'BMAD keeps briefs, specifications and architecture you can carry into another workflow. CodeSpeak captures intent from agent chats as requirements mapped to code inside its product. See ',
      page('SpecsCore vs CodeSpeak', '/vs/codespeak/'),
      ' and ',
      page('What is CodeSpeak?', '/articles/codespeak/'),
      '.',
    ],
  },
  {
    title: 'BMAD vs Datarim',
    body: [
      'BMAD is the wider agile method. Datarim runs staged agent commands, keeps a PRD and a backlog, and checks implementation when asked. See ',
      page('SpecsCore vs Datarim', '/vs/datarim/'),
      ' and ',
      page('Datarim alternatives', '/alternatives/datarim/'),
      '.',
    ],
  },
  {
    title: 'BMAD vs plain Markdown',
    body: [
      'BMAD prescribes agent roles and planning artifacts. Plain Markdown leaves the file structure and the checks to the team. See ',
      page('SpecsCore vs plain Markdown', '/vs/plain-markdown/'),
      '.',
    ],
  },
];

export const bmadEnFaqs: { q: string; a: Block }[] = [
  {
    q: 'What is BMAD Method?',
    a: [
      'The BMAD Method is an agile method for AI-driven development that produces briefs, specifications and architecture. It is the Breakthrough Method for Agile Ai Driven Development, the name on its ',
      them('GitHub repository', repo),
      ', and is published there as ',
      them('open-source', repo),
      ' AI agent skills. ',
      page('What is the BMAD Method?', '/articles/bmad-method/'),
      ' explains the agents, workflow and documents.',
    ],
  },
  {
    q: 'What are the alternatives to BMAD Method?',
    a: [
      'SpecsCore, GitHub Spec Kit, OpenSpec, Kiro, Tessl, Task Master AI, CodeSpeak, Datarim and plain Markdown cover different parts of spec-driven development. The quick answer above is one line per alternative, with the format, agent integration and licence in the table further down.',
    ],
  },
  {
    q: 'BMAD Method vs SpecsCore: which should I choose?',
    a: [
      'BMAD helps agents produce planning artifacts and can feed another workflow. SpecsCore defines the spec artifact and runs deterministic structure, reference and status checks. Choose SpecsCore when a pull request must prove that its specification still passes those checks. The full comparison is ',
      page('SpecsCore vs the BMAD Method', '/vs/bmad-method/'),
      '.',
    ],
  },
  {
    q: 'What is the best BMAD Method alternative?',
    a: [
      'There is no single best BMAD Method alternative; it depends on the work you want the tool to do. Pick SpecsCore when the specification has to pass structure, reference and status checks in CI. Pick GitHub Spec Kit or OpenSpec for a narrower agent workflow, Kiro if the work lives in its development environment, Tessl for an agent-skills platform, Task Master AI to decompose a PRD into tasks, CodeSpeak to capture intent from agent chats, Datarim for staged commands and a backlog, or plain Markdown if the team will keep the structure itself. The quick answer above is one line per tool.',
    ],
  },
  {
    q: 'Is the BMAD Method free, and what is its licence?',
    a: [
      'Yes. The official ',
      them('README', repo),
      ', checked 7 December 2026, says BMad is free and ',
      them('open source', repo),
      ', with no paywalled workflows, and the repository is published under the ',
      them('MIT License', license),
      ', with a trademark notice in that file. ',
      them('TRADEMARK.md', trademark),
      ' states the trademark guidelines.',
    ],
  },
  {
    q: 'Does BMAD validate specs in CI?',
    a: [
      'The official ',
      them('README', repo),
      ', checked 7 December 2026, describes planning artifacts and agent workflows. It names CI for the headless installer, ',
      { c: 'npx bmad-method install' },
      ', for scripts and CI. It does not document a format linter you can run in CI on a specification tree. Product Owner skills include ',
      them('validation checks', validateChecks),
      ' that ',
      them('agents run', validate),
      ' on tickets, dependencies and closure before approval or execution. The method’s own repository has a ',
      them('Quality & Validation GitHub Actions workflow', quality),
      ' that lints and tests the BMAD project. SpecsCore’s ',
      { c: 'specscore spec lint' },
      ' is the command this site uses for that CI check; see ',
      page('lint specs in CI', '/articles/lint-specs-in-ci/'),
      '.',
    ],
  },
  {
    q: 'What is BMAD Method v7?',
    a: [
      'The official ',
      them('README', repo),
      ', checked 7 December 2026, presents BMad Method v7 as the current method. The interactive installer is ',
      { c: 'npx bmad-method' },
      '. Legacy v6.12 remains available with ',
      { c: 'npx bmad-method@6 install' },
      ', and the README links the ',
      them('V6.12 README', v6),
      ' on a branch it describes as frozen aside from bug fixes.',
    ],
  },
];

export const bmadEnSourcesNote =
  'BMAD facts on this page were checked against the official repository on 7 December 2026. Comparison rows for the other tools follow the sourced tools roundup.';

export const bmadEnSources: { href: string; label: string }[] = [
  { href: repo, label: 'BMAD-METHOD repository and README' },
  { href: license, label: 'BMAD-METHOD licence (MIT)' },
  { href: trademark, label: 'BMAD-METHOD trademark notice' },
  { href: v6, label: 'BMAD-METHOD v6.12 README (legacy branch)' },
  { href: docs, label: 'BMad documentation: Build Software with BMad' },
  { href: validate, label: 'BMad Product Owner skill: Validating tickets' },
  { href: validateChecks, label: 'BMad Product Owner skill: Validation checks' },
  { href: quality, label: 'BMAD-METHOD Quality & Validation workflow' },
  { href: 'https://github.com/specscore/specscore', label: 'SpecsCore format repository' },
  { href: 'https://github.com/specscore/specscore-cli', label: 'SpecsCore CLI repository' },
  { href: 'https://github.com/github/spec-kit', label: 'GitHub Spec Kit repository' },
  { href: 'https://github.com/Fission-AI/OpenSpec', label: 'OpenSpec repository' },
  { href: 'https://kiro.dev/docs/specs/feature-specs/', label: 'Kiro feature specs documentation' },
  { href: 'https://docs.tessl.io/', label: 'Tessl documentation' },
  { href: 'https://github.com/eyaltoledano/claude-task-master', label: 'Task Master AI repository' },
];

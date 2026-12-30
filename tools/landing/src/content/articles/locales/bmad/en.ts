import type { Block, BmadArticleCopy } from '../../types.ts';

// Official BMAD sources, checked on 30 December 2026.
const repo = 'https://github.com/bmad-code-org/BMAD-METHOD';
const readme = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/README.md';
const license = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/LICENSE';
const release = 'https://github.com/bmad-code-org/BMAD-METHOD/releases/tag/v7.3.0';
const v6 = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/V6.12/README.md';
const docs = 'https://docs.bmad-method.org/';
const how = 'https://docs.bmad-method.org/start/how-bmad-works/';
const install = 'https://docs.bmad-method.org/start/install-bmad/';
const agents = 'https://docs.bmad-method.org/agents/agents/';
const skills = 'https://docs.bmad-method.org/reference/skills-and-agents/';
const tickets = 'https://docs.bmad-method.org/reference/ticket-tree/';
const bmadAgent = 'https://docs.bmad-method.org/start/the-bmad-agent/';
const upgrade = 'https://docs.bmad-method.org/start/upgrade-from-v6/';
const maintainer = 'https://bmadcode.com';

const formatRepo = 'https://github.com/specscore/specscore';
const formatLicense = 'https://github.com/specscore/specscore/blob/main/LICENSE';
const cliRepo = 'https://github.com/specscore/specscore-cli';
const cliLicense = 'https://github.com/specscore/specscore-cli/blob/main/LICENSE';
const dogfood = 'https://github.com/specscore/specscore/blob/main/.github/workflows/dogfood.yml';

const them = (a: string, href: string): Block[number] => ({ a, href, kind: 'them' });
const us = (a: string, href: string): Block[number] => ({ a, href, kind: 'us' });
const page = (a: string, href: string): Block[number] => ({ a, href });

export const bmad: BmadArticleCopy = {
  metaTitle: 'BMAD Method: what BMAD stands for, agents, workflow (2026) | SpecsCore',
  metaDescription:
    'BMAD stands for Breakthrough Method for Agile AI-Driven Development. Meet its agents and workflow, and learn how to install it.',
  h1: 'What is the BMAD Method?',
  updated: 'Last updated: 30 December 2026. BMAD facts checked that day against the official repository and docs.bmad-method.org.',
  updatedDate: '2026-12-30',
  publishedDate: '2026-12-08',
  breadcrumb: 'Articles',
  hero: [
    'According to its ',
    them('GitHub repository', repo),
    ', BMAD stands for Breakthrough Method for Agile AI-Driven Development. The BMAD Method is an ',
    them('open-source', repo),
    ' agile method that runs as skills inside AI coding tools such as Claude Code, Codex, or Cursor. People use it to turn an idea or a change request into working software while keeping the important decisions written down. ',
    page('Spec-driven development', '/spec-driven-development/'),
    ' (SDD) means writing down what software should do before writing the code. BMAD is one way to work this way.',
  ],
  glance: {
    title: 'BMAD Method at a glance',
    rows: [
      {
        label: 'What BMAD stands for',
        value: ['Breakthrough Method for Agile AI-Driven Development. The docs write the product name as BMad.'],
      },
      {
        label: 'Who maintains it',
        value: [
          them('BMad Code', maintainer),
          ', with open-source contributors. The ',
          them('licence file', license),
          ' names BMad Code, LLC.',
        ],
      },
      {
        label: 'Official repo and docs',
        value: [them('github.com/bmad-code-org/BMAD-METHOD', repo), ' and ', them('docs.bmad-method.org', docs), '.'],
      },
      {
        label: 'Current version',
        value: [them('v7.3.0', release), ', released 23 December 2026, checked 30 December 2026.'],
      },
      {
        label: 'Licence',
        value: [them('MIT', license), ', with the code in the public repository ', them('bmad-code-org/BMAD-METHOD', repo), '.'],
      },
      {
        label: 'Difference from SpecsCore',
        value: [
          'SpecsCore is a specification format. Its CLI checks that format in continuous integration (CI). See ',
          page('SpecsCore', '/'),
          ' and the ',
          page('SpecsCore CLI', '/cli/'),
          '.',
        ],
      },
    ],
  },
  sections: [
    {
      id: 'what',
      title: 'What the BMAD Method is',
      paragraphs: [
        [
          'BMAD is an agile way to use AI for the whole development process: deciding what to build, designing it, and changing it as you learn. Decisions stay explicit, context carries forward, and the process sizes itself to the job (',
          them('BMAD-METHOD README', readme),
          ').',
        ],
        [
          'BMad adds named commands, called skills, to the coding tool. Some skills help you think through an idea. Others help you build. In v7 the BMad Agent (',
          { c: 'bmad' },
          ') is the in-tool guide for setup, updates, and what to run next (',
          them('The BMad Agent', bmadAgent),
          ').',
        ],
      ],
    },
    {
      id: 'agents',
      title: 'BMAD agents',
      paragraphs: [
        [
          'Every install includes the BMad Agent. The BMad Method module adds six specialists. You can talk to one of them in plain language; a small, clear code change can go straight to Amelia (',
          them('Meet the Agents', agents),
          ').',
        ],
      ],
      table: {
        headers: ['Name', 'Role', 'What they do', 'Skill ID'],
        rows: [
          [['BMad'], ['Chief of Staff'], ['Setup, updates, modules, and what to run next'], [{ c: 'bmad' }]],
          [
            ['Mary'],
            ['Business analyst'],
            ['Ideas, research, briefs, and draft launch announcements with customer questions (PRFAQs)'],
            [{ c: 'bmad-agent-analyst' }],
          ],
          [
            ['John'],
            ['Product manager'],
            ['Plans from a small change or prototype through a product requirements document (PRD) or launch plan'],
            [{ c: 'bmad-agent-pm' }],
          ],
          [
            ['Sofia'],
            ['Product owner'],
            ['Turns notes or a PRD into initiatives, epics, and stories'],
            [{ c: 'bmad-agent-po' }],
          ],
          [
            ['Sally'],
            ['User experience (UX) designer'],
            ['Designs how the product looks and works'],
            [{ c: 'bmad-agent-ux-designer' }],
          ],
          [
            ['Winston'],
            ['System architect'],
            ['Shared technical rules, migrations, security, and architecture decisions'],
            [{ c: 'bmad-agent-architect' }],
          ],
          [
            ['Amelia'],
            ['Developer'],
            ['Build, review, tests, and the epic retrospective'],
            [{ c: 'bmad-agent-dev' }],
          ],
        ],
      },
    },
    {
      id: 'workflow',
      title: 'BMAD workflow',
      paragraphs: [
        [
          'BMad works in four activities: Clarify, Plan, Build and verify, and Learn and adjust. You start at the activity that matches what you already have, and you can return to any of them (',
          them('How BMad Works', how),
          ').',
        ],
        [
          'Everyday tracked work lives in a ticket tree of initiatives, epics, and stories. Sofia writes the tickets. Each initiative or epic file is the specification at that level (',
          them('The Ticket Tree', tickets),
          ').',
        ],
        [
          'You need uv, Node.js 22 or later with npm, Git, and an AI coding tool that supports skills. Then run ',
          { c: 'npx bmad-method' },
          ' and ask ',
          { c: 'bmad' },
          ' to run ',
          { c: 'bmad setup' },
          '. Setup writes configuration under ',
          { c: '_bmad/' },
          '. Planning documents and tickets go in ',
          { c: '_bmad-output/' },
          ' (',
          them('How to Install BMad', install),
          ').',
        ],
      ],
    },
    {
      id: 'example',
      title: 'A small change and a larger one',
      paragraphs: [
        [
          'Where you start depends on how clear the work is. One clear, self-contained change or a small new app goes to Make a Small Change: you run ',
          { c: 'bmad-agent-dev' },
          ' and describe the change. Amelia plans it, writes the code, reviews it, and records the result.',
        ],
        [
          'Raw notes, a vague idea, or doubt that the work is worth doing start at Clarify the Idea, usually with Mary. If several people must agree on a feature first, Plan a Feature as a Team starts with a PRD from John, then UX, architecture, and stories before anyone builds. Those routes are listed on ',
          them('How BMad Works', how),
          ' and the ',
          them('documentation home page', docs),
          '.',
        ],
      ],
    },
    {
      id: 'documents',
      title: 'What documents BMAD produces',
      paragraphs: [
        [
          'Typical outputs are Mary’s briefs, John’s PRDs, Sally’s ',
          { c: 'DESIGN.md' },
          ' and ',
          { c: 'EXPERIENCE.md' },
          ', Winston’s architecture documents, and Sofia’s tickets (',
          them('Meet the Agents', agents),
          '). A PRD is useful when several people must agree on what the product is. A SpecsCore ',
          page('PRD and feature spec template', '/articles/feature-spec-template/'),
          ' is one way to keep those agreed requirements in a file CI can check.',
        ],
      ],
    },
    {
      id: 'sdlc',
      title: 'BMAD and the SDLC',
      paragraphs: [
        [
          'The software development life cycle (SDLC) is the usual path from an idea through planning, building, testing, and later change. BMAD does not call itself an SDLC method. Here’s how BMAD’s activities correspond to the stages of software development. The mapping is ours, using the activity names on ',
          them('How BMad Works', how),
          '.',
        ],
      ],
      table: {
        caption: 'Our mapping of BMAD activities onto usual SDLC stages.',
        headers: ['SDLC stage', 'BMAD activity', 'Who does it'],
        rows: [
          [['Analysis'], ['Clarify'], ['Mary']],
          [['Planning and design'], ['Plan'], ['John, Sally, Winston, Sofia']],
          [['Implementation and test'], ['Build and verify'], ['Amelia']],
          [['Review and change'], ['Learn and adjust'], ['Amelia, then Sofia']],
        ],
      },
    },
    {
      id: 'skills',
      title: 'BMAD skills and modules',
      paragraphs: [
        [
          'Core Tools, required on every install, includes the ',
          { c: 'bmad' },
          ' agent plus shared jobs such as brainstorming, research, and facilitation. The Method module adds the six specialists and delivery skills such as ',
          { c: 'bmad-code-review' },
          ' and ',
          { c: 'bmad-retrospective' },
          '. Optional modules include Toolsmith, Founder, Creative, Test Architect, BMad Loop, and Game Dev Studio. The full catalog is on ',
          them('Skills and Agents', skills),
          '; optional modules are listed in the ',
          them('README', readme),
          '.',
        ],
      ],
    },
    {
      id: 'versions',
      title: 'BMAD v7 and the v6.12 line',
      paragraphs: [
        [
          'v7 installs as skills and uses a ticket tree for planning files. v6 is the legacy version and uses a different installer. To stay on v6.12, run ',
          { c: 'npx bmad-method@6 install' },
          ' and use the ',
          them('V6.12 README', v6),
          '. Before upgrading from v6, back up ',
          { c: '_bmad/' },
          ' and the output folder. The official steps are on ',
          them('Upgrade from BMad v6', upgrade),
          '.',
        ],
      ],
    },
    {
      id: 'sdd',
      title: 'BMAD, SDD, and SpecsCore',
      paragraphs: [
        [
          'BMAD writes specifications as it goes: tickets, and sometimes a short spec file Amelia drafts from a plain prompt. SpecsCore is a Markdown and YAML format for features, requirements, and acceptance criteria, published in ',
          us('specscore/specscore', formatRepo),
          ' under ',
          us('Creative Commons Attribution 4.0', formatLicense),
          '. ',
          page('SpecsCore', '/'),
          ' is the format home page.',
        ],
        [
          'The SpecsCore CLI’s ',
          { c: 'specscore spec lint' },
          ' checks a specification’s structure, references and status. When CI runs it on every pull request, the check fails if the specification is invalid. The CLI is in ',
          us('specscore/specscore-cli', cliRepo),
          ' under ',
          us('Apache-2.0', cliLicense),
          '. In the format repository, ',
          us('dogfood.yml', dogfood),
          ' runs that lint on every pull request. BMAD’s own delivery path includes Build and verify, code review, and tests. A team can use BMAD to plan and build the work, and write the agreed requirements as SpecsCore files that CI checks on each pull request. See ',
          page('SpecsCore vs the BMAD Method', '/vs/bmad-method/'),
          ', ',
          page('BMAD Method alternatives', '/alternatives/bmad-method/'),
          ', and ',
          page('What is OpenSpec?', '/articles/openspec/'),
          '.',
        ],
      ],
    },
  ],
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'What does BMAD stand for?',
      a: [
        'According to its ',
        them('GitHub repository', repo),
        ', BMAD stands for Breakthrough Method for Agile AI-Driven Development. The documentation writes BMad.',
      ],
    },
    {
      q: 'Is BMAD an SDLC methodology?',
      a: [
        'BMAD describes its work as four flexible activities: Clarify, Plan, Build and verify, and Learn and adjust. Together they cover the usual stages of software development.',
      ],
    },
    {
      q: 'What agents does the BMAD Method use?',
      a: ['The BMad Agent, plus Mary, John, Sofia, Sally, Winston, and Amelia.'],
    },
    {
      q: 'How does the BMAD workflow work?',
      a: ['You start at the activity that matches what you already have, and the ticket carries the specification into the next session.'],
    },
    {
      q: 'Is the BMAD Method free?',
      a: [
        'Yes. The code is in the public ',
        them('BMAD-METHOD repository', repo),
        ' under the ',
        them('MIT License', license),
        '.',
      ],
    },
    {
      q: 'Which AI coding tools does BMAD work with?',
      a: [
        'An AI coding tool that supports skills. The install guide names Claude Code, Codex, and Cursor as examples (',
        them('How to Install BMad', install),
        ').',
      ],
    },
  ],
  sourcesTitle: 'Sources',
  sourcesNote: 'BMAD facts checked on 30 December 2026 against the official repository, release v7.3.0, and docs.bmad-method.org.',
  sources: [
    { href: readme, label: 'BMAD-METHOD README' },
    { href: repo, label: 'BMAD-METHOD repository' },
    { href: docs, label: 'BMad documentation: Build Software with BMad' },
    { href: how, label: 'BMad documentation: How BMad Works' },
    { href: install, label: 'BMad documentation: How to Install BMad' },
    { href: upgrade, label: 'BMad documentation: Upgrade from BMad v6' },
    { href: bmadAgent, label: 'BMad documentation: The BMad Agent' },
    { href: agents, label: 'BMad documentation: Meet the Agents' },
    { href: skills, label: 'BMad documentation: Skills and Agents' },
    { href: tickets, label: 'BMad documentation: The Ticket Tree' },
    { href: release, label: 'BMAD-METHOD release v7.3.0 (23 December 2026)' },
    { href: v6, label: 'BMAD-METHOD v6.12 README (legacy branch)' },
    { href: license, label: 'BMAD-METHOD licence (MIT)' },
    { href: maintainer, label: 'BMad Code' },
    { href: formatRepo, label: 'SpecsCore format repository' },
    { href: formatLicense, label: 'SpecsCore format licence (Creative Commons Attribution 4.0)' },
    { href: cliRepo, label: 'SpecsCore CLI repository' },
    { href: cliLicense, label: 'SpecsCore CLI licence (Apache-2.0)' },
    { href: dogfood, label: 'specscore/specscore dogfood CI workflow' },
  ],
  relatedTitle: 'Related',
  related: [
    { href: '/', label: 'SpecsCore' },
    { href: '/vs/bmad-method/', label: 'SpecsCore vs the BMAD Method' },
    { href: '/alternatives/bmad-method/', label: 'BMAD Method alternatives' },
    { href: '/alternatives/', label: 'SDD alternatives' },
    { href: '/spec-driven-development/tools/', label: 'Spec-driven development tools' },
    { href: '/spec-driven-development/', label: 'Spec-driven development' },
    { href: '/cli/', label: 'SpecsCore CLI' },
    { href: '/articles/', label: 'Articles' },
    { href: '/articles/feature-spec-template/', label: 'PRD and feature spec template in Markdown' },
    { href: '/articles/openspec/', label: 'What is OpenSpec?' },
    { href: '/articles/lint-specs-in-ci/', label: 'Lint specs in CI' },
  ],
  ctaTitle: 'Keep the specification checkable.',
  ctaInstall: 'Install the CLI',
  ctaSkills: 'AI skills',
  ctaGithub: 'Format on GitHub',
};

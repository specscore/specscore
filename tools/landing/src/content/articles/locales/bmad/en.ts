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
    'BMAD Method stands for Breakthrough Method for Agile AI-Driven Development. This page covers its agents, SDLC workflow phases, and how it relates to SDD.',
  h1: 'What is the BMAD Method?',
  updated: 'Last updated: 30 December 2026. BMAD facts checked that day against the official repository and docs.bmad-method.org.',
  updatedDate: '2026-12-30',
  breadcrumb: 'Articles',
  hero: [
    'BMAD stands for Breakthrough Method for Agile Ai Driven Development, the expansion on the ',
    them('BMAD-METHOD repository', repo),
    '. The BMAD Method is an ',
    them('open-source', repo),
    ' agile method that runs as skills inside AI (artificial intelligence) coding tools such as Claude Code, Codex, or Cursor. People use it to turn an idea or a change request into working software while keeping the important decisions written down. The nearby practice of writing intended behavior before code is ',
    page('spec-driven development', '/spec-driven-development/'),
    ' (SDD).',
  ],
  glance: {
    title: 'BMAD Method at a glance',
    rows: [
      {
        label: 'What BMAD stands for',
        value: ['Breakthrough Method for Agile Ai Driven Development. The docs write the product name as BMad.'],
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
        value: [
          them('v7.3.0', release),
          ', released 23 December 2026, checked 30 December 2026.',
        ],
      },
      {
        label: 'Licence',
        value: [them('MIT', license), ', with the code in the public repository ', them('bmad-code-org/BMAD-METHOD', repo), '.'],
      },
      {
        label: 'Difference from SpecsCore',
        value: [
          'SpecsCore is a specification format. Its CLI can lint that format in continuous integration (CI). See the ',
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
          'AI-driven development covers the whole effort: what to build, how it holds together, and how it changes as you learn. The BMAD Method is the agile way to do that work. Decisions stay explicit, context carries forward, and the process sizes itself to the job (',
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
          '). User experience (UX) is how a product looks, feels, and works. A PRFAQ is a press release written with frequently asked questions, used to test whether an idea is worth building. A product requirements document (PRD) is the written agreement on what a product or feature must do, who it serves, and what is out of scope.',
        ],
      ],
      table: {
        headers: ['Name', 'Role', 'What they do', 'Skill ID'],
        rows: [
          [
            ['BMad'],
            ['Chief of Staff'],
            ['Setup, updates, modules, and what to run next'],
            [{ c: 'bmad' }],
          ],
          [
            ['Mary'],
            ['Business analyst'],
            ['Ideas, research, briefs, business cases, and PRFAQs'],
            [{ c: 'bmad-agent-analyst' }],
          ],
          [
            ['John'],
            ['Product manager'],
            ['Plans from a small change or prototype through a PRD or launch plan'],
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
            ['UX designer'],
            ['Brand, screens, flows, and design handoff'],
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
          'To install, run ',
          { c: 'npx bmad-method' },
          ', then ask ',
          { c: 'bmad' },
          ' to run ',
          { c: 'bmad setup' },
          ' in the coding tool. Setup writes configuration under ',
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
          'The official routes split on what you already know. One clear, self-contained change or a small new app goes to Make a Small Change: you run ',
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
      id: 'sdlc',
      title: 'BMAD and the SDLC',
      paragraphs: [
        [
          'The software development life cycle (SDLC) is the usual sequence of work from an idea through planning, building, testing, and later change. BMAD does not call itself an SDLC method. Its activities still map onto those usual stages. The table below is our mapping, using the activity names on ',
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
          'A skill is a named command you invoke in the coding tool. Core Tools, required on every install, includes the ',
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
          'v7 installs as skills and uses a ticket tree for planning files. The older v6 installer and its planning layout are a separate line. To stay on v6.12, run ',
          { c: 'npx bmad-method@6 install' },
          ' and use the ',
          them('V6.12 README', v6),
          '. Before upgrading from v6, back up ',
          { c: '_bmad/' },
          ' and the output folder (',
          them('BMAD-METHOD README', readme),
          ').',
        ],
      ],
    },
    {
      id: 'sdd',
      title: 'BMAD, SDD, and SpecsCore',
      paragraphs: [
        [
          'BMAD writes specifications as it goes: tickets, and sometimes a short spec file Amelia drafts from a plain prompt. That is one way to practice SDD. SpecsCore is a different piece: a Markdown and YAML format for features, requirements, and acceptance criteria, published in ',
          us('specscore/specscore', formatRepo),
          ' under ',
          us('Creative Commons Attribution 4.0', formatLicense),
          '.',
        ],
        [
          'Continuous integration (CI) is an automatic check on every proposed change. SpecsCore’s CLI, in ',
          us('specscore/specscore-cli', cliRepo),
          ' under ',
          us('Apache-2.0', cliLicense),
          ', can lint the SpecsCore format in CI. In the format repository, ',
          us('dogfood.yml', dogfood),
          ' runs ',
          { c: 'specscore spec lint' },
          ' on every pull request. BMAD’s own delivery path includes Build and verify, code review, and tests. The two can sit together: BMAD can run the work, and a SpecsCore file can hold the requirements a pull request must still lint. See ',
          page('SpecsCore vs the BMAD Method', '/vs/bmad-method/'),
          ' and ',
          page('BMAD Method alternatives', '/alternatives/bmad-method/'),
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
        'Breakthrough Method for Agile Ai Driven Development, the expansion on the ',
        them('GitHub repository', repo),
        '. The documentation writes BMad.',
      ],
    },
    {
      q: 'Is BMAD an SDLC methodology?',
      a: [
        'BMAD does not call itself an SDLC method. Its Clarify, Plan, Build and verify, and Learn and adjust activities still cover the usual stages of a software development life cycle.',
      ],
    },
    {
      q: 'What agents does the BMAD Method use?',
      a: [
        'The BMad Agent, plus Mary, John, Sofia, Sally, Winston, and Amelia. The table above lists each role and skill ID.',
      ],
    },
    {
      q: 'How does the BMAD workflow work?',
      a: [
        'You start at Clarify, Plan, Build and verify, or Learn and adjust, depending on what you already have. The ticket holds the specification for the next session.',
      ],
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
        'An AI coding tool that supports skills. The README names Claude Code, Codex, and Cursor as examples (',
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
    { href: '/vs/bmad-method/', label: 'SpecsCore vs the BMAD Method' },
    { href: '/alternatives/bmad-method/', label: 'BMAD Method alternatives' },
    { href: '/alternatives/', label: 'SDD alternatives' },
    { href: '/spec-driven-development/tools/', label: 'Spec-driven development tools' },
    { href: '/spec-driven-development/', label: 'Spec-driven development' },
    { href: '/cli/', label: 'SpecsCore CLI' },
    { href: '/articles/', label: 'Articles' },
    { href: '/articles/lint-specs-in-ci/', label: 'Lint specs in CI' },
  ],
  ctaTitle: 'Keep the specification checkable.',
  ctaInstall: 'Install the CLI',
  ctaSkills: 'AI skills',
  ctaGithub: 'Format on GitHub',
};

import type { Block, BmadArticleCopy } from '../../types.ts';

// Official BMAD sources, checked on 30 December 2026.
const repo = 'https://github.com/bmad-code-org/BMAD-METHOD';
const readme = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/README.md';
const license = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/LICENSE';
const changelog = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/main/CHANGELOG.md';
const tags = 'https://github.com/bmad-code-org/BMAD-METHOD/tags';
const release = 'https://github.com/bmad-code-org/BMAD-METHOD/releases/tag/v7.3.0';
const v6 = 'https://github.com/bmad-code-org/BMAD-METHOD/blob/V6.12/README.md';
const npm = 'https://www.npmjs.com/package/bmad-method';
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
  h1: 'What is the BMAD Method? What BMAD stands for, agents, and workflow',
  updated:
    'Last updated: 30 December 2026. BMAD facts checked that day against the BMAD-METHOD README, changelog, GitHub release v7.3.0 (23 December 2026), npm bmad-method 7.3.0 (published 23 December 2026), and docs.bmad-method.org.',
  updatedDate: '2026-12-30',
  breadcrumb: 'Articles',
  hero: [
    'The BMAD Method is an ',
    them('open-source', repo),
    ' agile method, delivered as skills inside an AI (artificial intelligence) coding tool, for planning and building software. BMAD stands for Breakthrough Method for Agile Ai Driven Development, the name printed on the ',
    them('BMAD-METHOD repository', repo),
    '; the documentation spells the product BMad. ',
    page('Spec-driven development', '/spec-driven-development/'),
    ' (SDD) is the practice of writing what software must do before the code, then treating that written specification as the record the work is checked against. The software development life cycle (SDLC) is the sequence of work from an idea through planning, building, testing, and later change. A product requirements document (PRD) is the written agreement on what a product or feature must do, who it serves, and what is out of scope, as ',
    them('How BMad Works', how),
    ' defines the term. Continuous integration (CI) is an automatic check on every proposed change; ',
    page('lint specs in CI', '/articles/lint-specs-in-ci/'),
    ' shows that check for a specification. The comparison with SpecsCore is ',
    page('SpecsCore vs the BMAD Method', '/vs/bmad-method/'),
    '. Other tools are listed in ',
    page('BMAD Method alternatives', '/alternatives/bmad-method/'),
    '.',
  ],
  glance: {
    title: 'BMAD Method at a glance',
    rows: [
      {
        label: 'What BMAD stands for',
        value: [
          'Breakthrough Method for Agile Ai Driven Development, as written on the ',
          them('bmad-code-org/BMAD-METHOD', repo),
          ' repository. The docs site writes the same name as BMad.',
        ],
      },
      {
        label: 'Who maintains it',
        value: [
          'The ',
          them('README', readme),
          ' says BMad Method is built and maintained by ',
          them('BMad Code', maintainer),
          ', together with its open-source contributors. The ',
          them('licence file', license),
          ' names BMad Code, LLC.',
        ],
      },
      {
        label: 'Official repo and docs',
        value: [
          them('github.com/bmad-code-org/BMAD-METHOD', repo),
          ' and ',
          them('docs.bmad-method.org', docs),
          '.',
        ],
      },
      {
        label: 'Current version',
        value: [
          'As of 30 December 2026, the GitHub ',
          them('release v7.3.0', release),
          ' (published 23 December 2026) and npm ',
          them('bmad-method 7.3.0', npm),
          ' (published 23 December 2026) are the current v7 line. The ',
          them('changelog', changelog),
          ' dates v7.3.0 to 22 December 2026. Legacy v6.12 stays on ',
          { c: 'npx bmad-method@6 install' },
          '.',
        ],
      },
      {
        label: 'Licence',
        value: [
          them('MIT', license),
          ', with the code in the public repository ',
          them('bmad-code-org/BMAD-METHOD', repo),
          '. The README calls the method free and ',
          them('open source', repo),
          '.',
        ],
      },
      {
        label: 'Difference from SpecsCore',
        value: [
          'SpecsCore is a specification format. ',
          { c: 'specscore spec lint' },
          ' checks that format in CI. See the ',
          page('SpecsCore CLI', '/cli/'),
          ' and ',
          page('SpecsCore vs the BMAD Method', '/vs/bmad-method/'),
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
          'The ',
          them('README', readme),
          ' describes AI-driven development as the whole effort, not only the code: what to build, how it holds together, and how it changes as you learn. BMad Method is its agile way to do that. Decisions stay explicit, context carries forward, and the process sizes itself to the work. A small change goes straight to build. Larger work picks up shared specs, UX, architecture, and tickets when the work needs them.',
        ],
        [
          'The ',
          them('documentation home page', docs),
          ' says BMad adds named commands, called skills, to AI coding tools such as Claude Code, Codex, and Cursor. Some skills help you think: explore an idea, research it, challenge its weak spots, and write down what you settle on. Others help you build. In v7 the BMad Agent (',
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
          them('Meet the Agents', agents),
          ' lists a core BMad Agent plus six specialist agents in the BMad Method module. You do not need to talk to everyone on every project. A small, clear code change can go straight to Amelia.',
        ],
        [
          'BMad, the BMad Agent (',
          { c: 'bmad' },
          '): installed with Core Tools. It answers from the modules you actually have installed, recommends the next step, and handles setup, updates, and modules (',
          them('Skills and Agents', skills),
          ').',
        ],
        [
          'Mary, Business Analyst (',
          { c: 'bmad-agent-analyst' },
          '): explores rough ideas, researches markets, competitors, or the codebase, and writes briefs, business cases, and PRFAQs.',
        ],
        [
          'John, Product Manager (',
          { c: 'bmad-agent-pm' },
          '): plans work at any scale, from a small change or prototype to a PRD, pitch, or launch plan.',
        ],
        [
          'Sofia, Product Owner (',
          { c: 'bmad-agent-po' },
          '): turns notes, briefs, or a PRD into a tree of initiatives, epics, and stories, tracks what is ready next, and replans when scope shifts.',
        ],
        [
          'Sally, UX Designer (',
          { c: 'bmad-agent-ux-designer' },
          '): designs how the product looks, feels, and works. Typical files named on Meet the Agents include ',
          { c: 'DESIGN.md' },
          ', ',
          { c: 'EXPERIENCE.md' },
          ', and ',
          { c: 'BRAND.md' },
          '.',
        ],
        [
          'Winston, System Architect (',
          { c: 'bmad-agent-architect' },
          '): settles shared technical rules, weighs build-versus-buy, plans migrations, reviews security, and records architecture decisions.',
        ],
        [
          'Amelia, Developer (',
          { c: 'bmad-agent-dev' },
          '): drafts a quick spec when needed, builds interactively or in ',
          { c: 'auto' },
          ' mode, reviews code, adds tests, and wraps up a finished epic. The v7.3.0 release notes say ',
          { c: 'bmad-build' },
          ' and ',
          { c: 'bmad-build-auto' },
          ' are deprecated aliases; new work should call ',
          { c: 'bmad-agent-dev' },
          '.',
        ],
      ],
    },
    {
      id: 'workflow',
      title: 'BMAD workflow',
      paragraphs: [
        [
          them('How BMad Works', how),
          ' describes four activities, not a rigid queue. Clarify asks why to build it and whether it is worth it. Plan asks what exactly, how, and in what order. Build and verify asks whether the result works as intended. Learn and adjust asks what to change after a built epic or a mid-flight change. A small fix starts at Build and verify, a rough idea at Clarify, and you can return to any activity.',
        ],
        [
          'The same page says everyday tracked work lives in a ticket tree: initiative, epic, and story, with an optional program above related initiatives. Each initiative and epic file is the specification at its level: numbered requirements, constraints, what done looks like, what is out of scope, and links to shared UX or architecture documents. Sofia writes and maintains those tickets. ',
          them('The Ticket Tree', tickets),
          ' documents the folder layout under ',
          { c: '_bmad-output/' },
          '.',
        ],
        [
          'A build session is one focused goal, roughly 500 changed lines excluding tests, in a handful of files. Amelia builds one story at a time. A story stays at ',
          { c: 'built' },
          ' until a person, or a script or agent session that person explicitly directs, marks it done. How BMad Works also sizes larger work: an epic is one cohesive capability a person can see working by itself; an initiative groups several capabilities toward one outcome.',
        ],
        [
          'Install is documented on ',
          them('How to Install BMad', install),
          '. The recommended command is ',
          { c: 'npx bmad-method' },
          ', which always includes Core Tools. After install, you open the coding tool in the project and ask ',
          { c: 'bmad' },
          ' to run ',
          { c: 'bmad setup' },
          '. Setup writes configuration and helper scripts under ',
          { c: '_bmad/' },
          '. Planning documents and tickets go in ',
          { c: '_bmad-output/' },
          '.',
        ],
      ],
    },
    {
      id: 'sdlc',
      title: 'BMAD and the SDLC (software development life cycle)',
      paragraphs: [
        [
          'BMAD’s official pages do not use the letters SDLC. They do name the activities that cover a software development life cycle, and they say those activities are not a sequence. The mapping below uses the names on ',
          them('How BMad Works', how),
          ', not older BMAD phase labels.',
        ],
        [
          'Requirements and analysis sit in Clarify. Mary, brainstorming, deep recon, and idea-forging decide whether the work is worth doing and write a brief, business case, or PRFAQ. Planning and design sit in Plan: John writes the PRD or another planning document, Sally designs UX, Winston settles architecture, and Sofia slices the work into stories. Implementation and verification sit in Build and verify: Amelia implements one story, reviews it, and records the result. Maintenance and learning sit in Learn and adjust: Amelia runs the retrospective, then Sofia validates, closes, or replans.',
        ],
        [
          'A one-line fix can skip Clarify and Plan and enter at Build and verify. A vague idea starts at Clarify. A change discovered while building returns through Learn and adjust. That is the official loop, not a waterfall of analysis, planning, solutioning, and implementation.',
        ],
      ],
    },
    {
      id: 'skills',
      title: 'BMAD skills and modules',
      paragraphs: [
        [
          them('Skills and Agents', skills),
          ' defines a skill as a named capability installed into the coding tool. You type the skill name in chat, or load an agent persona and ask in plain language. Core Tools ships with every install and includes ',
          { c: 'bmad' },
          ', advanced elicitation, review, customize, brainstorming, deep recon, forge-idea, facilitate, party mode, shard-pro, and distill.',
        ],
        [
          'The BMad Method module adds the six specialist agents plus workflow skills such as ',
          { c: 'bmad-project-context' },
          ', ',
          { c: 'bmad-code-review' },
          ', ',
          { c: 'bmad-walkthrough' },
          ', and ',
          { c: 'bmad-retrospective' },
          '. The ',
          them('README', readme),
          ' lists optional modules: Toolsmith (Smithy), Founder (Nadia), Creative (Clio), Test Architect (Murat), BMad Loop, and Game Dev Studio, which the README currently marks as v6.12 with v7 coming soon. Every skills module requires Core Tools; Method is needed for software delivery.',
        ],
      ],
    },
    {
      id: 'documents',
      title: 'What documents BMAD produces',
      paragraphs: [
        [
          them('Meet the Agents', agents),
          ' names typical outputs by role: Mary’s research briefs and business cases, John’s PRDs and plans, Sofia’s ticket tree and acceptance criteria, Sally’s ',
          { c: 'DESIGN.md' },
          ', ',
          { c: 'EXPERIENCE.md' },
          ', and ',
          { c: 'BRAND.md' },
          ', Winston’s architecture documents and decision records, and Amelia’s code, tests, result files, and epic retrospectives. Brainstorming writes ',
          { c: 'ideas.md' },
          '. Facilitate coaches structured documents from module templates, including briefs, PRDs, UX, and architecture (',
          them('Skills and Agents', skills),
          ').',
        ],
        [
          'How BMad Works says you write a PRD when several people must agree on what the product is, or when stakes, unclear requirements, or shared technical contracts pull the work into planning. A single clear change can go straight to Amelia with no planning documents at all (',
          them('documentation home page', docs),
          ').',
        ],
      ],
    },
    {
      id: 'versions',
      title: 'BMAD v7.3 and the legacy v6.12 line',
      paragraphs: [
        [
          'On 30 December 2026 the ',
          them('README', readme),
          ' presents BMad Method v7 and recommends ',
          { c: 'npx bmad-method' },
          '. GitHub ',
          them('release v7.3.0', release),
          ' was published 23 December 2026. npm lists ',
          them('bmad-method 7.3.0', npm),
          ' as latest, published the same day. The changelog entry is dated 22 December 2026. That release rebuilt Build into Amelia, rewrote code review, and retired ',
          { c: 'bmad-qa-generate-e2e-tests' },
          ' in favor of Amelia’s ',
          { c: 'TEST' },
          ' action, and ',
          { c: 'bmad-ingest' },
          ' in favor of ',
          { c: 'bmad-distill' },
          '.',
        ],
        [
          'The same README points legacy v6.12 at ',
          { c: 'npx bmad-method@6 install' },
          ' and at the ',
          them('V6.12 README', v6),
          ' on a branch it describes as frozen aside from bug fixes. Before upgrading from v6, the README asks you to back up ',
          { c: '_bmad/' },
          ' and the output folder.',
        ],
      ],
    },
    {
      id: 'sdd',
      title: 'Is BMAD spec-driven development?',
      paragraphs: [
        [
          'BMAD is a method, not a specification format. It produces specifications along the way: the ticket is the spec at each level, and Amelia can also write a short ',
          { c: 'spec-<slug>.md' },
          ' when you start from a plain prompt. In SDD terms, it is a workflow for writing those records and building from them.',
        ],
        [
          'SDD tools differ on whether the specification itself is checked as a repository format. ',
          page('SpecsCore', '/'),
          ' defines a Markdown and YAML format for features, requirements, and acceptance criteria. The format lives in ',
          us('specscore/specscore', formatRepo),
          ' under ',
          us('Creative Commons Attribution 4.0', formatLicense),
          '. The ',
          page('command-line interface', '/cli/'),
          ' (CLI) lives in ',
          us('specscore/specscore-cli', cliRepo),
          ' under ',
          us('Apache-2.0', cliLicense),
          '. ',
          { c: 'specscore spec lint' },
          ' checks structure, references, and status. In the format repository, ',
          us('dogfood.yml', dogfood),
          ' installs a pinned CLI release and runs that lint on every pull request.',
        ],
      ],
    },
    {
      id: 'together',
      title: 'Using BMAD with a CI-validated spec format',
      paragraphs: [
        [
          'BMAD and SpecsCore answer different questions, so they can be used together. BMAD’s agents decide what to build and build it. The requirements they settle can be written as SpecsCore feature files, and a CI job can lint them on every pull request. Then a pull request fails when its specification is structurally wrong, not only when the code breaks. SpecsCore’s format is validated automatically in CI by the specscore linter; BMAD’s official docs describe tickets and planning files, and they do not document that same CI format gate.',
        ],
        [
          page('SpecsCore vs the BMAD Method', '/vs/bmad-method/'),
          ' has the full comparison. ',
          page('BMAD Method alternatives', '/alternatives/bmad-method/'),
          ' lists other tools, and ',
          page('spec-driven development tools', '/spec-driven-development/tools/'),
          ' puts them on one page.',
        ],
      ],
    },
  ],
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'What does BMAD stand for?',
      a: [
        'BMAD stands for Breakthrough Method for Agile Ai Driven Development, as written on the ',
        them('BMAD-METHOD repository', repo),
        '. The project’s documentation spells the product BMad.',
      ],
    },
    {
      q: 'What is the BMAD Method?',
      a: [
        'The BMAD Method is an agile method for AI-driven development. The ',
        them('README', readme),
        ' says decisions stay explicit, context carries forward, and the process sizes itself to the work. It is delivered as skills in an AI coding tool, documented at ',
        them('docs.bmad-method.org', docs),
        '.',
      ],
    },
    {
      q: 'Is BMAD an SDLC methodology?',
      a: [
        'BMAD covers the software development life cycle without calling itself an SDLC standard. ',
        them('How BMad Works', how),
        ' names four activities — Clarify, Plan, Build and verify, and Learn and adjust — and says they are not a sequence. A small change can start at Build and verify; a rough idea starts at Clarify.',
      ],
    },
    {
      q: 'What agents does the BMAD Method use?',
      a: [
        'Core Tools installs the BMad Agent (',
        { c: 'bmad' },
        '). The BMad Method module adds Mary, John, Sofia, Sally, Winston, and Amelia. Roles and skill IDs are listed on ',
        them('Meet the Agents', agents),
        ' and ',
        them('Skills and Agents', skills),
        '.',
      ],
    },
    {
      q: 'How does the BMAD workflow work?',
      a: [
        'You start at the activity that matches what you already have. Clarify settles whether to build. Plan writes requirements, UX, architecture, and stories. Build and verify implements one story. Learn and adjust reviews a finished epic or a mid-flight change and loops back to Plan. The ticket carries the specification through that loop (',
        them('How BMad Works', how),
        ').',
      ],
    },
    {
      q: 'Is the BMAD Method free?',
      a: [
        'Yes. The ',
        them('README', readme),
        ' says BMad is free and ',
        them('open source', repo),
        ', with no paywalled workflows, and the code is under the ',
        them('MIT License', license),
        '.',
      ],
    },
    {
      q: 'Which AI coding tools does BMAD work with?',
      a: [
        'The ',
        them('README', readme),
        ' requires an AI coding tool that supports skills, and names Claude Code, Codex, and Cursor as examples. ',
        them('Skills and Agents', skills),
        ' lists skills directories for those tools plus Windsurf, Cline, and others.',
      ],
    },
    {
      q: 'What is the difference between BMAD and spec-driven development?',
      a: [
        'SDD is the practice: specify behavior before code. BMAD is one method for doing that work with AI agents. A spec format such as SpecsCore is the artifact the specification is written in, which ',
        { c: 'specscore spec lint' },
        ' can check in CI. See ',
        page('SpecsCore vs the BMAD Method', '/vs/bmad-method/'),
        '.',
      ],
    },
  ],
  sourcesTitle: 'Sources',
  sourcesNote:
    'BMAD facts checked on 30 December 2026 against the README, the changelog, GitHub release v7.3.0 (23 December 2026), npm bmad-method 7.3.0 (published 23 December 2026), and docs.bmad-method.org.',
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
    { href: changelog, label: 'BMAD-METHOD changelog' },
    { href: release, label: 'BMAD-METHOD release v7.3.0 (23 December 2026)' },
    { href: tags, label: 'BMAD-METHOD tags' },
    { href: npm, label: 'npm: bmad-method (7.3.0, published 23 December 2026)' },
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
    { href: '/articles/feature-spec-template/', label: 'PRD and feature spec template in Markdown' },
    { href: '/articles/openspec/', label: 'What is OpenSpec?' },
    { href: '/articles/lint-specs-in-ci/', label: 'Lint specs in CI' },
  ],
  ctaTitle: 'Keep the specification checkable.',
  ctaInstall: 'Install the CLI',
  ctaSkills: 'AI skills',
  ctaGithub: 'Format on GitHub',
};

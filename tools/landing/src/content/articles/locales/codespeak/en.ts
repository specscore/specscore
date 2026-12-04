import type { Block, CodeSpeakArticleCopy } from '../../types.ts';

// Official CodeSpeak sources, checked on 2 December 2026.
// codespeak.dev/docs returns a redirect to the 13 July 2026 announcement,
// so this copy cites pages that still return their own text.
const home = 'https://codespeak.dev/';
const announcement = 'https://codespeak.dev/blog/spindle-20260713';
const takeover = 'https://codespeak.dev/blog/takeover-20260420';
const terms = 'https://codespeak.dev/terms-of-service';
const org = 'https://github.com/codespeak-dev';
const plugins = 'https://github.com/codespeak-dev/codespeak-claude-plugins-marketplace';

const them = (a: string, href: string): Block[number] => ({ a, href, kind: 'them' });
const us = (a: string, href: string): Block[number] => ({ a, href, kind: 'us' });
const page = (a: string, href: string): Block[number] => ({ a, href });

export const codeSpeak: CodeSpeakArticleCopy = {
  metaTitle: 'What is CodeSpeak? Spec-as-source explained | SpecScore',
  metaDescription:
    'What is CodeSpeak? CodeSpeak turns agent-chat intent into structured requirements. This explains how it works, and how SpecScore\'s CI-linted spec differs.',
  h1: 'What is CodeSpeak? Spec-as-source explained',
  updated:
    'Last updated: 2 December 2026. CodeSpeak facts checked against codespeak.dev and the codespeak-dev GitHub organization on 2 December 2026.',
  updatedDate: '2026-12-02',
  breadcrumb: 'Articles',
  hero: [
    'CodeSpeak is an agentic engineering toolkit for writing programs in structured human language. That is the definition on the ',
    them('CodeSpeak homepage', home),
    '. Spec-driven development (SDD) is the practice of writing what software must do, and keeping that writing as the record the implementation is checked against. ',
    page('Spec-driven development', '/spec-driven-development/'),
    ' is the longer guide. A large language model (LLM) is software that drafts text, including code, from a prompt. Continuous integration (CI) is an automatic check on every proposed change. ',
    page('Lint specs in CI', '/articles/lint-specs-in-ci/'),
    ' shows that check for a specification. Spec-as-source means the specification is the artifact you change, and the implementation follows from that specification. ',
    page('SpecScore vs CodeSpeak', '/vs/codespeak/'),
    ' is the full comparison. ',
    page('CodeSpeak alternatives', '/alternatives/codespeak/'),
    ' lists other tools.',
  ],
  sections: [
    {
      id: 'what',
      title: 'What CodeSpeak is',
      paragraphs: [
        [
          'The ',
          them('homepage', home),
          ' says CodeSpeak captures intent from agent chats, turns that intent into structured requirements mapped to the code, and enforces those requirements on every change. It names three steps. Capture means you talk to the agent, and CodeSpeak records each requirement and spots conflicts with past intent. Review means you see which requirements a change adds or updates before the agent builds. Confirm means you see that each requirement you care about was implemented.',
        ],
        [
          'The same page says CodeSpeak will keep intent captured automatically. Until that launches, a web tool recovers what is already buried in your chats, so you can keep it as context for agents or as docs for the team. The page also says each requirement stays mapped to the code and is updated as the system changes, and that the relevant requirements are fed back into the agent’s context on later tasks.',
        ],
        [
          'The ',
          them('terms of service', terms),
          ', effective 3 March 2026, name the provider as CodeSpeak Ltd. The ',
          them('13 July 2026 announcement', announcement),
          ' is by Andrey Breslav. The ',
          them('28 April 2026 takeover post', takeover),
          ' is by Dmitry Savvinov and Andrey Breslav.',
        ],
      ],
    },
    {
      id: 'spec',
      title: 'The CodeSpeak spec, and spec-as-source',
      paragraphs: [
        [
          'Breslav’s ',
          them('13 July 2026 post', announcement),
          ' describes spec-driven development as moving the source of truth from the code to spec documents written in human language. In that post’s words, specs can be 5–10x shorter than the code, and so easier to review and maintain. The post splits the tools into two classes. A change spec lives while you are making that change. A living spec lives as long as the functionality it describes: you change the system by changing the spec, and the post says those specs act like higher-level code.',
        ],
        [
          'The post places CodeSpeak in the living-spec camp. It says the first generation of the product was spec files with the suffix ',
          { c: '.cs.md' },
          ' that evolve alongside the code. It states a test for a source of truth: an edit in the spec becomes a diff in the code. For the next version, the post says a spec is a set of interconnected requirements, and that every word is grounded in the person’s own words and in code they accepted.',
        ],
        [
          'The same post says people mostly do not want to write those documents, and that a spec generated by a model is a derivative of human intent. The announced direction reads the prompts you already give an agent, extracts atomic requirements, and keeps them structured as the intent changes. The post says the ',
          { c: 'codespeak' },
          ' command-line interface (CLI) is being retired, at least for now, and that the next version is planned as plugins for agents, including Claude and Codex. A later item on that roadmap, which the post lists as future work, is editing a requirement so CodeSpeak instructs the agent to implement the edit. The post says the plans can change.',
        ],
        [
          'On 2 December 2026, ',
          them('codespeak.dev/docs', 'https://codespeak.dev/docs'),
          ' redirects to that July announcement, so the programming-system guide is the same page. The public GitHub organization ',
          them('codespeak-dev', org),
          ' includes ',
          them('codespeak-claude-plugins-marketplace', plugins),
          ', whose description is “Repository for CodeSpeak-distributed Claude Code plugins.” That repository has no LICENSE file, checked the same day.',
        ],
      ],
    },
    {
      id: 'takeover',
      title: 'How codespeak takeover recovers a spec',
      paragraphs: [
        [
          'The ',
          them('28 April 2026 post', takeover),
          ' is still on the site and describes ',
          { c: 'codespeak takeover' },
          '. The post calls the process Intent Recovery. Takeover reads existing specs, inspects the code and git history, maps the architecture, and generates a readable spec for each module. The post says each word in the spec is grounded in something the person said or did while talking to the agent. The post opens with an Alpha Preview warning.',
        ],
        [
          'The walkthrough says takeover reads Claude Code session history after a per-project permission prompt, and that only Claude Code sessions are supported in that version. Support for other agents is described as on the roadmap. Run with no paths, and the post says CodeSpeak proposes a module split in a browser wizard. You can split, merge, and choose which modules to hand over. Confirming the plan writes one spec per module, adds ',
          { c: 'import' },
          ' directives between them, and registers them with the project.',
        ],
        [
          'The example is Folio, a Go file manager of about 3,000 lines, built with Claude Code. The post says the wizard produced five modules (',
          { c: 'app' },
          ', ',
          { c: 'panel' },
          ', ',
          { c: 'filesystem' },
          ', ',
          { c: 'terminal' },
          ', and ',
          { c: 'theming' },
          '): about 430 lines of Markdown describing about 2,938 lines of Go. On ',
          { c: 'terminal.go' },
          ', the post compares an older takeover spec of 126 lines with a newer spec of 21 lines, and calls the newer spec six times shorter. Those figures are that post’s example. The July post’s “5–10x shorter” sentence is a general claim about specs and code. This article keeps the two numbers on the pages that state them.',
        ],
        [
          'The April post’s command and the homepage’s web tool are two surfaces. Takeover is the Intent Recovery flow in the April post. The homepage’s web tool recovers chats until automatic capture launches. The April post also calls the coding agent an LLM when it explains why a session can forget a requirement.',
        ],
      ],
    },
    {
      id: 'suits',
      title: 'Who CodeSpeak suits',
      paragraphs: [
        [
          'The ',
          them('homepage', home),
          ' describes someone whose codebase is growing and who wants to review the meaning of a change, keep complexity in structured requirements, and have each requirement remembered on the next task. The ',
          them('July post', announcement),
          ' addresses professional developers who build production systems with agents and want the human’s intent kept as the structured record. The post says anything a model generates is a derivative artifact, and that the source of truth is the intent coming from the human.',
        ],
      ],
    },
    {
      id: 'compare',
      title: 'How a CI-validated spec format differs',
      paragraphs: [
        [
          page('SpecScore', '/'),
          ' is a Markdown and YAML format for features, requirements, and acceptance criteria, plus a ',
          page('command-line interface', '/cli/'),
          ' whose ',
          { c: 'specscore spec lint' },
          ' checks the spec tree. The format is in ',
          us('specscore/specscore', 'https://github.com/specscore/specscore'),
          ' under the ',
          us('Creative Commons Attribution 4.0 licence', 'https://github.com/specscore/specscore/blob/main/LICENSE'),
          ', and the CLI is in ',
          us('specscore/specscore-cli', 'https://github.com/specscore/specscore-cli'),
          ' under the ',
          us('Apache-2.0 licence', 'https://github.com/specscore/specscore-cli/blob/main/LICENSE'),
          '. In this repository, ',
          us('dogfood.yml', 'https://github.com/specscore/specscore/blob/main/.github/workflows/dogfood.yml'),
          ' installs a pinned CLI release and runs ',
          { c: 'specscore spec lint' },
          ' on every pull request. That job checks the SpecScore format. The code stays the deliverable the team writes and reviews.',
        ],
        [
          'CodeSpeak’s July 2026 post puts the product in the living-spec camp: you change the spec, and that edit is meant to become a change in the system. The homepage says requirements are mapped to the code and enforced on every change. SpecScore keeps the specification as a contract a CI job can reject when ',
          { c: 'specscore spec lint' },
          ' reports a violation, including in a repository that does not install CodeSpeak. ',
          page('SpecScore vs CodeSpeak', '/vs/codespeak/'),
          ' has the full comparison.',
        ],
      ],
    },
    {
      id: 'alternatives',
      title: 'CodeSpeak alternatives',
      paragraphs: [
        [
          page('CodeSpeak alternatives', '/alternatives/codespeak/'),
          ' lists other ways to keep a specification next to the code. The ',
          page('alternatives hub', '/alternatives/'),
          ' collects those guides, and ',
          page('spec-driven development tools', '/spec-driven-development/tools/'),
          ' puts the same tools on one page. ',
          page('What is OpenSpec?', '/articles/openspec/'),
          ', ',
          page('What is Tessl?', '/articles/tessl/'),
          ', ',
          page('What is the BMAD Method?', '/articles/bmad-method/'),
          ' (Breakthrough Method for Agile AI-Driven Development), and ',
          page('What is Task Master AI?', '/articles/task-master-ai/'),
          ' are the other explainers in this collection.',
        ],
      ],
    },
  ],
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'What is CodeSpeak?',
      a: [
        'An agentic engineering toolkit for writing programs in structured human language, from CodeSpeak Ltd. The ',
        them('homepage', home),
        ' says it captures intent from agent chats, turns that intent into structured requirements mapped to the code, and enforces those requirements on every change.',
      ],
    },
    {
      q: 'Who made CodeSpeak?',
      a: [
        'The ',
        them('terms of service', terms),
        ', effective 3 March 2026, name CodeSpeak Ltd as the company that provides the Service. The ',
        them('13 July 2026 announcement', announcement),
        ' is by Andrey Breslav. The ',
        them('28 April 2026 takeover post', takeover),
        ' is by Dmitry Savvinov and Andrey Breslav.',
      ],
    },
    {
      q: 'Is CodeSpeak open source?',
      a: [
        'The ',
        them('terms of service', terms),
        ' state that CodeSpeak Ltd retains the Service, including its software and source code. The public ',
        them('codespeak-dev organization', org),
        ' publishes examples, forks, and ',
        them('a Claude plugins repository', plugins),
        '. That plugins repository has no LICENSE file. Checked on 2 December 2026, the organization does not publish the Service’s source code.',
      ],
    },
    {
      q: 'How is CodeSpeak different from SpecScore?',
      a: [
        'CodeSpeak’s ',
        them('July 2026 post', announcement),
        ' treats a living spec as the artifact you change so the system changes with it. The ',
        them('homepage', home),
        ' says requirements are mapped to the code and enforced on every change. SpecScore is a specification format that ',
        { c: 'specscore spec lint' },
        ' can check in CI. See ',
        page('SpecScore vs CodeSpeak', '/vs/codespeak/'),
        ' and ',
        page('CodeSpeak alternatives', '/alternatives/codespeak/'),
        '.',
      ],
    },
  ],
  sourcesTitle: 'Sources',
  sourcesNote: 'CodeSpeak facts checked on 2 December 2026. codespeak.dev/docs redirected to the 13 July 2026 announcement on that date.',
  sources: [
    { href: home, label: 'CodeSpeak homepage' },
    { href: announcement, label: 'CodeSpeak blog — What’s next for CodeSpeak (13 July 2026), by Andrey Breslav' },
    { href: takeover, label: 'CodeSpeak blog — Intent Recovery (28 April 2026), by Dmitry Savvinov and Andrey Breslav' },
    { href: terms, label: 'CodeSpeak — Terms of service (effective 3 March 2026)' },
    { href: org, label: 'codespeak-dev GitHub organization' },
    { href: plugins, label: 'codespeak-dev/codespeak-claude-plugins-marketplace' },
    { href: 'https://github.com/specscore/specscore', label: 'SpecScore format repository' },
    { href: 'https://github.com/specscore/specscore/blob/main/LICENSE', label: 'SpecScore format licence (Creative Commons Attribution 4.0)' },
    { href: 'https://github.com/specscore/specscore-cli', label: 'SpecScore CLI repository' },
    { href: 'https://github.com/specscore/specscore-cli/blob/main/LICENSE', label: 'SpecScore CLI licence (Apache-2.0)' },
    { href: 'https://github.com/specscore/specscore/blob/main/.github/workflows/dogfood.yml', label: 'specscore/specscore — dogfood CI workflow' },
  ],
  relatedTitle: 'Related',
  related: [
    { href: '/vs/codespeak/', label: 'SpecScore vs CodeSpeak' },
    { href: '/alternatives/codespeak/', label: 'CodeSpeak alternatives' },
    { href: '/alternatives/', label: 'Alternatives' },
    { href: '/spec-driven-development/tools/', label: 'Spec-driven development tools' },
    { href: '/spec-driven-development/', label: 'Spec-driven development' },
    { href: '/articles/lint-specs-in-ci/', label: 'Lint specs in CI' },
    { href: '/articles/spec-drift/', label: 'Spec drift: how to keep specs and code in sync' },
    { href: '/articles/openspec/', label: 'What is OpenSpec?' },
    { href: '/articles/tessl/', label: 'What is Tessl?' },
    { href: '/articles/bmad-method/', label: 'What is the BMAD Method?' },
    { href: '/articles/task-master-ai/', label: 'What is Task Master AI?' },
  ],
  ctaTitle: 'Keep the specification checkable.',
  ctaInstall: 'Install the CLI',
  ctaSkills: 'AI skills',
  ctaGithub: 'Format on GitHub',
};

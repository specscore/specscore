import type { Block, DriftArticleCopy } from '../../types.ts';

// SpecsCore facts checked 30 November 2026 against specscore-cli v0.59.5
// (published 28 November 2026) and dogfood.yml in specscore/specscore.
// Competitor pages were read the same day.
const formatRepo = 'https://github.com/specscore/specscore';
const formatLicense = 'https://github.com/specscore/specscore/blob/main/LICENSE';
const cliRepo = 'https://github.com/specscore/specscore-cli';
const cliLicense = 'https://github.com/specscore/specscore-cli/blob/main/LICENSE';
const cliReadme = 'https://github.com/specscore/specscore-cli/blob/v0.59.5/README.md';
const cliRelease = 'https://github.com/specscore/specscore-cli/releases/tag/v0.59.5';
const dogfood = 'https://github.com/specscore/specscore/blob/main/.github/workflows/dogfood.yml';
const openSpecRepo = 'https://github.com/Fission-AI/OpenSpec';
const openSpecCli = 'https://github.com/Fission-AI/OpenSpec/blob/main/docs/cli.md';
const specKitRepo = 'https://github.com/github/spec-kit';
const specKitSdd = 'https://github.github.io/spec-kit/reference/agentic-sdd.html';
const kiroSpecs = 'https://kiro.dev/docs/specs/';
const kiroPractices = 'https://kiro.dev/docs/specs/best-practices/';
const kiroIntro = 'https://kiro.dev/blog/introducing-kiro/';

const them = (a: string, href: string): Block[number] => ({ a, href, kind: 'them' });
const us = (a: string, href: string): Block[number] => ({ a, href, kind: 'us' });
const page = (a: string, href: string): Block[number] => ({ a, href });

export const drift: DriftArticleCopy = {
  metaTitle: 'Spec drift: how to keep specs and code in sync',
  metaDescription:
    'Spec drift is when the spec says one thing and the code does another. Keep specs and code in sync with repo files, pull-request review, and a CI lint.',
  h1: 'Spec drift: how to keep specs and code in sync',
  updated:
    'Last updated: 30 November 2026. SpecsCore commands checked against specscore-cli v0.59.5 (published 28 November 2026) and against dogfood.yml in this repository. OpenSpec, Spec Kit, and Kiro pages were read on 30 November 2026.',
  updatedDate: '2026-11-30',
  breadcrumb: 'Articles',
  hero: [
    'Spec drift, also called specification drift, is the gap where the specification says one thing and the code does another. ',
    page('Spec-driven development', '/spec-driven-development/'),
    ' (SDD) is the practice of writing that specification before the code and checking the code against it. ',
    page('Continuous integration', '/articles/lint-specs-in-ci/'),
    ' (CI) is an automatic check on every proposed change. An ',
    page('acceptance criterion', '/articles/acceptance-criteria/'),
    ' (AC) is a condition that must be true before a change counts as done. Living documentation is a specification that is updated when the behavior changes, so the document still describes the code.',
  ],
  sections: [
    {
      id: 'why',
      title: 'Why specs and code fall out of sync',
      paragraphs: [
        [
          'Documentation drift is the wider case: a document of any kind no longer matches the product. Spec drift is that gap for the specification. Spec-driven development drift is the same gap after a team has already chosen the specification as the source of truth, and the code has since moved on without it.',
        ],
        [
          'AI coding agents make the gap easy to open. The specification is edited in the chat and never written back to a file. The ',
          them('OpenSpec README', openSpecRepo),
          ' says AI coding assistants are unpredictable when requirements live only in chat history, which is why that project keeps a spec layer you agree on before code is written. A transcript is not a file a later session, or a reviewer, can diff.',
        ],
        [
          'The code changes and the specification file is left as it was. A pull request that touches only the implementation leaves the specification describing the old behavior. The next agent then reads a stale file and treats it as current.',
        ],
        [
          'The specification lives in a tool outside the repository. A reviewer of the code change cannot see the specification diff, because the specification is not in the same commit. ',
          page('spec management in git', '/articles/spec-management/'),
          ' is the practice of keeping that file in the repository, where the diff is visible.',
        ],
      ],
    },
    {
      id: 'detect',
      title: 'How to detect spec drift',
      paragraphs: [
        [
          'Keep the specification as files in the same git repository as the code. A change to the specification is then a diff, the same way a change to the code is. Review that diff in the same pull request as the code. If the behavior changed and the specification diff is missing, the review asks whether the behavior actually stayed the same.',
        ],
        [
          'Lint the specification format in CI. A structural failure — a missing section, a broken reference, a status the format does not allow, an index row that does not match its feature file — fails the pull request before merge. That check does not prove a sentence still matches the code. It does catch the specification becoming internally inconsistent while the code moves. ',
          page('What SpecsCore validates', '/validators/'),
          ' lists both halves.',
        ],
        [
          'Write acceptance criteria that can be checked. A criterion names an observable condition. A person can apply it while reading the diff. Where the repository also has an executable scenario for that criterion, a command can run the scenario and report pass or fail. The ',
          page('acceptance criteria article', '/articles/acceptance-criteria/'),
          ' is the writing guide.',
        ],
      ],
    },
    {
      id: 'specscore',
      title: 'What SpecsCore checks today',
      paragraphs: [
        [
          'The format is Markdown in the public repository ',
          us('specscore/specscore', formatRepo),
          ', under the ',
          us('CC BY 4.0 licence', formatLicense),
          '. In this repository the specification tree is ',
          { c: 'spec/' },
          '. A feature is a directory with a ',
          { c: 'README.md' },
          '. The command-line interface (CLI) is ',
          { c: 'specscore' },
          ', in the public repository ',
          us('specscore/specscore-cli', cliRepo),
          ', under the ',
          us('Apache-2.0 licence', cliLicense),
          '.',
        ],
        [
          'The ',
          us('CLI README at release v0.59.5', cliReadme),
          ', published ',
          us('28 November 2026', cliRelease),
          ', documents ',
          { c: 'specscore spec lint' },
          ' as the command that lints the current spec tree. This repository’s workflow, ',
          us('dogfood.yml', dogfood),
          ', pins ',
          { c: 'SPECSCORE_VERSION' },
          ' to ',
          { c: 'v0.39.1' },
          ' and runs ',
          { c: 'specscore spec lint' },
          ' on pull requests and on pushes to main. The job does not pass ',
          { c: '--fix' },
          '. The step fails when the command exits non-zero.',
        ],
        [
          'That command checks structure: links, required sections, status, and an index row that does not match its feature file. It does not decide whether the code implements the requirement. A sentence that has drifted from the code still needs a person to read the diff. ',
          page('spec management in git', '/articles/spec-management/'),
          ' states that limit, and the ',
          page('validators page', '/validators/'),
          ' lists drift between the specification and the code among the things the linter does not catch.',
        ],
        [
          'The same README documents ',
          { c: 'specscore rehearse run' },
          '. It executes Markdown acceptance scenarios that name the acceptance criterion they verify, and it reports pass or fail for each scenario. That checks the scenarios the repository already contains. It does not, by itself, compare every sentence in the specification to the codebase. ',
          us('dogfood.yml', dogfood),
          ' runs the linter and does not call rehearse.',
        ],
      ],
    },
    {
      id: 'checklist',
      title: 'A short checklist',
      paragraphs: [
        [
          'Use this when a change can move the specification and the code apart, including a change an AI coding agent makes.',
        ],
      ],
      items: [
        [
          'Keep the specification as files in the same git repository as the code.',
        ],
        [
          'When behavior changes, update the specification in the same pull request as the code.',
        ],
        [
          'Run ',
          { c: 'specscore spec lint' },
          ' in CI so a structurally broken specification fails the pull request. This repository does that in ',
          us('dogfood.yml', dogfood),
          '.',
        ],
        [
          'Write ',
          page('acceptance criteria', '/articles/acceptance-criteria/'),
          ' a person can check. Where the repository has executable scenarios, run ',
          { c: 'specscore rehearse run' },
          '.',
        ],
        [
          'Do not leave the only copy of the specification in a chat transcript, or in a tool the pull request cannot diff.',
        ],
      ],
    },
    {
      id: 'others',
      title: 'How OpenSpec, Spec Kit, and Kiro describe staying in sync',
      paragraphs: [
        [
          'The notes below are from those projects’ own pages, read on 30 November 2026. They are not a ranking, and they do not count how often drift happens.',
        ],
        [
          them('OpenSpec', openSpecRepo),
          ' stores each proposed change as a folder under ',
          { c: 'openspec/changes/' },
          ' with ',
          { c: 'proposal.md' },
          ', ',
          { c: 'specs/' },
          ', ',
          { c: 'design.md' },
          ', and ',
          { c: 'tasks.md' },
          '. The ',
          them('CLI reference', openSpecCli),
          ' describes ',
          { c: 'openspec validate' },
          ' as a check of changes and specs for structural issues, including a change’s MODIFIED requirements against the main specs they would replace. The same page shows ',
          { c: 'openspec validate --all --json' },
          ' with JSON (JavaScript Object Notation) output for CI and scripts. Its ',
          { c: '--archived' },
          ' option checks that archived changes have every ',
          { c: 'tasks.md' },
          ' checkbox ticked. ',
          page('OpenSpec alternatives', '/alternatives/openspec/'),
          ' compares that workflow with other tools.',
        ],
        [
          'The ',
          them('GitHub Spec Kit agentic SDD reference', specKitSdd),
          ', in the public repository ',
          them('github/spec-kit', specKitRepo),
          ', describes ',
          { c: '/speckit.analyze' },
          ' as a read-only check across ',
          { c: 'spec.md' },
          ', ',
          { c: 'plan.md' },
          ', and ',
          { c: 'tasks.md' },
          '. It reports conflicts, gaps, and ambiguities, and it never edits files. The page says to run it before implementation, and that you can run it again after implementation as an extra review. ',
          { c: '/speckit.converge' },
          ' assesses the codebase against that feature’s spec, plan, and tasks after ',
          { c: '/speckit.implement' },
          '. It is append-only: it reports that the implementation converged, or it appends remaining work as tasks. The page presents both as slash commands a coding agent runs.',
        ],
        [
          them('Kiro’s specs documentation', kiroSpecs),
          ' says a spec is ',
          { c: 'requirements.md' },
          ', ',
          { c: 'design.md' },
          ', and ',
          { c: 'tasks.md' },
          '. The ',
          them('best-practices page', kiroPractices),
          ', which prints “Page updated: September 25, 2026”, says to store specs in the project repository alongside the code. After requirements or design change, it says to open ',
          { c: 'tasks.md' },
          ' and choose Sync Files so the tasks map to the new requirements. If some tasks are already implemented, Sync Files marks completed tasks, or you can ask in a spec session. The ',
          them('Introducing Kiro', kiroIntro),
          ' post says specs stay synced with the evolving codebase: you can author code and ask Kiro to update specs, or update specs manually to refresh tasks. That post also says each user story includes acceptance criteria in EARS (Easy Approach to Requirements Syntax); the ',
          page('EARS article', '/articles/ears-requirements/'),
          ' explains that sentence pattern.',
        ],
      ],
    },
  ],
  faqTitle: 'FAQ',
  faqs: [
    {
      q: 'What is spec drift?',
      a: [
        'Spec drift is the gap where the specification says one thing and the code does another. Specification drift is the same gap. Living documentation is the opposite: the specification is updated when the behavior changes, so the document still describes the code.',
      ],
    },
    {
      q: 'How do you prevent spec drift with AI coding agents?',
      a: [
        'Keep the specification as files in the repository, change those files in the same pull request as the code, and run a format check in CI. An agent that edits the specification only in chat, or changes the code without updating the file, leaves the two out of sync. Review the diff before you merge. The checklist on this page is the short version.',
      ],
    },
    {
      q: 'Can CI detect spec drift?',
      a: [
        'CI can fail the pull request when the specification’s structure is wrong, if the job runs a checker. In this repository, ',
        us('dogfood.yml', dogfood),
        ' runs ',
        { c: 'specscore spec lint' },
        '. That command reports structural problems, including an index row that does not match its feature file. It does not decide whether a sentence still describes the code. The OpenSpec CLI reference shows ',
        { c: 'openspec validate --all --json' },
        ' for CI and scripts; that command validates OpenSpec changes and specs for structural issues. GitHub Spec Kit’s ',
        { c: '/speckit.analyze' },
        ' and ',
        { c: '/speckit.converge' },
        ' commands are agent commands on the ',
        them('agentic SDD page', specKitSdd),
        ', which describes them as steps a coding agent runs.',
      ],
    },
  ],
  sourcesTitle: 'Sources',
  sourcesNote:
    'SpecsCore commands read 30 November 2026 from the specscore-cli v0.59.5 README (release published 28 November 2026) and from dogfood.yml in specscore/specscore. OpenSpec, Spec Kit, and Kiro pages were read the same day. The Kiro best-practices page prints “Page updated: September 25, 2026”. The Introducing Kiro post is dated 14 July 2025.',
  sources: [
    { href: formatRepo, label: 'specscore/specscore' },
    { href: formatLicense, label: 'specscore/specscore — CC BY 4.0 licence' },
    { href: cliRepo, label: 'specscore/specscore-cli' },
    { href: cliLicense, label: 'specscore-cli — Apache-2.0 licence' },
    { href: cliReadme, label: 'specscore-cli v0.59.5 — README (specscore spec lint, specscore rehearse run)' },
    { href: cliRelease, label: 'specscore-cli v0.59.5 release (28 November 2026)' },
    { href: dogfood, label: 'specscore/specscore — dogfood.yml (CLI v0.39.1)' },
    { href: openSpecRepo, label: 'Fission-AI/OpenSpec — README' },
    { href: openSpecCli, label: 'Fission-AI/OpenSpec — docs/cli.md (openspec validate)' },
    { href: specKitRepo, label: 'github/spec-kit' },
    { href: specKitSdd, label: 'GitHub Spec Kit — agentic SDD reference' },
    { href: kiroSpecs, label: 'Kiro — Specs' },
    { href: kiroPractices, label: 'Kiro — Specs best practices' },
    { href: kiroIntro, label: 'Kiro — Introducing Kiro' },
  ],
  relatedTitle: 'Related',
  related: [
    { href: '/articles/spec-management/', label: 'Spec management: specification management in git' },
    { href: '/articles/lint-specs-in-ci/', label: 'Lint specs in CI with a spec linter' },
    { href: '/articles/acceptance-criteria/', label: 'How to write acceptance criteria AI agents can verify' },
    { href: '/spec-driven-development/', label: 'Spec-driven development' },
    { href: '/alternatives/openspec/', label: 'OpenSpec alternatives' },
    { href: '/validators/', label: 'What SpecsCore validates' },
    { href: '/cli/', label: 'CLI' },
    { href: '/articles/ears-requirements/', label: 'EARS requirements syntax explained, with examples' },
  ],
  ctaTitle: 'Keep the specification in the same pull request as the code.',
  ctaInstall: 'Install the CLI',
  ctaSkills: 'AI skills',
  ctaGithub: 'Format on GitHub',
};

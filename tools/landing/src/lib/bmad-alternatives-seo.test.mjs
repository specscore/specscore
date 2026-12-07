import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const landingSrc = join(here, '..');

const TITLE = '9 BMAD Method alternatives compared (2026) | SpecsCore';
const HEADLINE = '9 BMAD Method alternatives compared (2026)';
const DESCRIPTION =
  'BMAD alternatives: SpecsCore checks spec format in CI; GitHub Spec Kit and OpenSpec are agent workflows; plus Kiro, Tessl, Task Master AI and Markdown.';

function read(path) {
  return readFileSync(path, 'utf8');
}

describe('BMAD Method alternatives English SEO', () => {
  const copy = read(join(landingSrc, 'content/bmad-alternatives-en.ts'));
  const component = read(join(landingSrc, 'components/CompetitorAlternatives.astro'));

  it('sets a title and meta under the SERP limits, led by the query', () => {
    assert.equal(TITLE.length, 54);
    assert.ok(TITLE.length <= 60, `title is ${TITLE.length} characters`);
    assert.equal(DESCRIPTION.length, 151);
    assert.ok(DESCRIPTION.length <= 155, `description is ${DESCRIPTION.length} characters`);
    assert.ok(copy.includes(`bmadEnTitle = '${TITLE}'`));
    assert.ok(copy.includes(`bmadEnHeadline = '${HEADLINE}'`));
    assert.ok(copy.includes(DESCRIPTION));
    assert.match(TITLE, /^9 BMAD Method alternatives/);
    assert.match(TITLE, /compared/);
    assert.match(TITLE, /\(2026\)/);
    assert.match(TITLE, /\| SpecsCore$/);
    assert.match(DESCRIPTION, /BMAD alternatives/);
    assert.match(DESCRIPTION, /spec format/);
    assert.match(DESCRIPTION, /agent workflow/);
    assert.match(DESCRIPTION, /CI/);
    for (const name of ['SpecsCore', 'GitHub Spec Kit', 'OpenSpec', 'Kiro', 'Tessl', 'Task Master AI', 'Markdown']) {
      assert.match(DESCRIPTION, new RegExp(name));
    }
  });

  it('defines BMAD, SDD, CI and PRD in the first paragraph and links the required pages', () => {
    assert.match(copy, /Breakthrough Method for Agile Ai Driven Development/);
    assert.match(copy, /Spec-driven development/);
    assert.match(copy, /\(SDD\)/);
    assert.match(copy, /Continuous integration \(CI\)/);
    assert.match(copy, /product requirements document \(PRD\)/);
    assert.match(copy, /page\('What is the BMAD Method\?', '\/articles\/bmad-method\/'\)/);
    assert.match(copy, /page\('Spec-driven development', '\/spec-driven-development\/'\)/);
    assert.match(copy, /page\('lint specs in CI', '\/articles\/lint-specs-in-ci\/'\)/);
    assert.match(copy, /them\('GitHub repository', repo\)/);
    assert.match(copy, /them\('open-source', repo\)/);
    assert.match(copy, /These nine BMAD alternatives range from narrower agent workflows to a checkable spec format/);
  });

  it('lists nine alternatives with a pick-it-when line and a BMAD vs one-liner', () => {
    for (const name of [
      'SpecsCore',
      'GitHub Spec Kit',
      'OpenSpec',
      'Kiro',
      'Tessl',
      'Task Master AI',
      'CodeSpeak',
      'Datarim',
      'Plain Markdown',
    ]) {
      assert.match(copy, new RegExp(`name: '${name}'`));
    }
    assert.equal(copy.match(/when: '/g)?.length, 9);
    assert.match(component, /pick it when \{row\.when\}/);
    assert.match(copy, /bmadEnQuickLead = 'Nine alternatives to BMAD Method, one line each\.'/);
    assert.match(component, /bmadEnQuickLead/);
    for (const title of [
      'BMAD vs SpecsCore',
      'BMAD vs GitHub Spec Kit',
      'BMAD vs OpenSpec',
      'BMAD vs Kiro',
      'BMAD vs Tessl',
      'BMAD vs Task Master AI',
      'BMAD vs CodeSpeak',
      'BMAD vs Datarim',
      'BMAD vs plain Markdown',
    ]) {
      assert.match(copy, new RegExp(`title: '${title}'`));
    }
    assert.match(copy, /page\('SpecsCore vs the BMAD Method', '\/vs\/bmad-method\/'\)/);
    assert.match(copy, /page\('A spec kit for specifications', '\/articles\/spec-kit\/'\)/);
    assert.match(copy, /page\('OpenSpec alternatives', '\/alternatives\/openspec\/'\)/);
    assert.match(copy, /page\('Kiro alternatives', '\/alternatives\/kiro\/'\)/);
    assert.match(copy, /page\('What is Tessl\?', '\/articles\/tessl\/'\)/);
    assert.match(copy, /page\('What is Task Master AI\?', '\/articles\/task-master-ai\/'\)/);
    assert.match(copy, /page\('What is CodeSpeak\?', '\/articles\/codespeak\/'\)/);
    assert.match(copy, /page\('Datarim alternatives', '\/alternatives\/datarim\/'\)/);
    assert.match(copy, /page\('SpecsCore vs plain Markdown', '\/vs\/plain-markdown\/'\)/);
  });

  it('adds licence, CI validation, best-alternative and v7 FAQ answers with a 7 December 2026 check note', () => {
    for (const q of [
      'What is BMAD Method?',
      'What are the alternatives to BMAD Method?',
      'BMAD Method vs SpecsCore: which should I choose?',
      'What is the best BMAD Method alternative?',
      'Is the BMAD Method free, and what is its licence?',
      'Does BMAD validate specs in CI?',
      'What is BMAD Method v7?',
    ]) {
      assert.match(copy, new RegExp(`q: '${q.replace(/[?]/g, '\\?')}'`));
    }
    assert.match(copy, /checked 7 December 2026/);
    assert.match(copy, /MIT License/);
    assert.match(copy, /does not document a format linter/);
    assert.match(copy, /no single best BMAD Method alternative/);
    assert.match(copy, /presents BMad Method v7 as the current method/);
    assert.match(copy, /npx bmad-method@6 install/);
    assert.match(copy, /CodeSpeak, Datarim and plain Markdown/);
    assert.match(copy, /BMAD facts on this page were checked against the official repository on 7 December 2026/);
    assert.match(copy, /bmadEnUpdated = 'Updated 7 December 2026'/);
    assert.match(copy, /bmadEnUpdatedDate = '2026-12-07'/);
  });

  it('wires the English BMAD overrides only, and keeps FAQPage markup', () => {
    assert.match(component, /from '\.\.\/content\/bmad-alternatives-en\.ts'/);
    assert.match(component, /!ru && slug === 'bmad-method'/);
    assert.match(component, /bmadEnTitle/);
    assert.match(component, /bmadEnHeadline/);
    assert.match(
      component,
      /const headline = !ru && slug === 'bmad-method'\s*\? bmadEnHeadline/,
    );
    assert.match(
      component,
      /const title = !ru && slug === 'bmad-method'\s*\? bmadEnTitle/,
    );
    assert.match(component, /bmadEnDescription/);
    assert.match(component, /bmadEnHero/);
    assert.match(component, /bmadEnQuick/);
    assert.match(component, /bmadEnVs/);
    assert.match(component, /bmadEnFaqs/);
    assert.match(component, /bmadEnSourcesNote/);
    assert.match(component, /id="quick-answer-title"/);
    assert.match(component, /id="bmad-vs-title"/);
    assert.match(component, /datetime=\{bmadEnUpdatedDate\}/);
    assert.match(component, /faq-item__q/);
    assert.match(component, /faq-item__a/);
    assert.match(component, /Аналоги \$\{target\.name\} в 2026: SpecsCore и другие/);
  });
});

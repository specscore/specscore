import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const landingSrc = join(here, '..');
const copyDir = join(landingSrc, 'content/articles/locales/bmad');

function read(path) {
  return readFileSync(path, 'utf8');
}

function stringField(source, name) {
  const re = new RegExp(`${name}:\\s*(?:\\n\\s*)?'([^']*)'`);
  const match = source.match(re);
  assert.ok(match, `${name} missing`);
  return match[1];
}

describe('BMAD Method explainer SEO copy', () => {
  const en = read(join(copyDir, 'en.ts'));
  const ru = read(join(copyDir, 'ru.ts'));

  it('keeps unique Russian and English titles and descriptions within the length limits', () => {
    for (const [label, source] of [
      ['ru', ru],
      ['en', en],
    ]) {
      const title = stringField(source, 'metaTitle');
      const description = stringField(source, 'metaDescription');
      const titleLead = title.replace(/ \| SpecsCore$/, '');
      assert.ok(titleLead.length <= 60, `${label} title lead is ${titleLead.length} characters`);
      assert.ok(description.length <= 155, `${label} description is ${description.length} characters`);
      assert.match(title, /BMAD/);
      assert.match(description, /BMAD/);
    }
    assert.notEqual(stringField(ru, 'metaTitle'), stringField(en, 'metaTitle'));
    assert.notEqual(stringField(ru, 'metaDescription'), stringField(en, 'metaDescription'));
  });

  it('keeps the Russian BMAD facts, source links, and required internal links', () => {
    assert.match(ru, /Breakthrough Method for Agile AI-Driven Development/);
    assert.match(ru, /bmad-agent-dev/);
    assert.match(ru, /bmad-build/);
    assert.match(ru, /bmad-build-auto/);
    assert.match(ru, /v7\.3\.0/);
    assert.match(ru, /ideas\.md/);
    assert.match(ru, /brainstorm\.html/);
    assert.match(ru, /brainstorm-<topic>\.md/);
    assert.match(ru, /publishedDate: '2026-12-08'/);
    assert.match(ru, /updatedDate: '2027-01-01'/);
    assert.match(ru, /npx bmad-method'/);
    assert.match(ru, /npx bmad-method@6 install/);
    assert.match(ru, /href: '\/spec-driven-development\/'/);
    assert.match(ru, /href: '\/vs\/bmad-method\/'/);
    assert.match(ru, /href: '\/ru\/alternatives\/bmad-method\/'/);
    assert.match(ru, /href: '\/cli\/'/);
    assert.match(ru, /href: '\/articles\/'/);
    assert.match(ru, /https:\/\/github.com\/bmad-code-org\/BMAD-METHOD'/);
    assert.match(ru, /https:\/\/github.com\/bmad-code-org\/BMAD-METHOD\/blob\/main\/LICENSE'/);
    assert.match(ru, /https:\/\/github.com\/bmad-code-org\/BMAD-METHOD\/releases\/tag\/v7\.3\.0'/);
    assert.match(ru, /https:\/\/docs.bmad-method.org\/reference\/skills-and-agents\/'/);
    assert.match(ru, /MIT/);
    assert.match(ru, /specscore spec lint/);
    assert.match(ru, /https:\/\/github.com\/specscore\/specscore'/);
    assert.match(ru, /https:\/\/github.com\/specscore\/specscore\/blob\/main\/LICENSE'/);
    assert.match(ru, /https:\/\/github.com\/specscore\/specscore-cli'/);
    assert.match(ru, /https:\/\/github.com\/specscore\/specscore-cli\/blob\/main\/LICENSE'/);
    const questions = [...ru.matchAll(/q: '([^']+)'/g)].map((match) => match[1]);
    assert.ok(questions.length >= 4, `Russian FAQ has ${questions.length} questions`);
  });

  it('renders the Russian glance table and localized publication label', () => {
    assert.match(ru, /glance:/);
    const component = read(join(landingSrc, 'components/BmadArticle.astro'));
    const markdown = read(join(landingSrc, 'content/articles/render-md.ts'));
    assert.match(component, /page\.glance/);
    assert.match(component, /article-glance/);
    assert.match(component, /publishedDate/);
    assert.match(component, /Опубликовано/);
    assert.match(markdown, /copy\.glance/);
    assert.match(markdown, /copy\.publishedDate/);
    assert.match(markdown, /Опубликовано/);
  });

  it('keeps the English BMAD facts, source links, and required internal links', () => {
    assert.match(en, /Breakthrough Method for Agile AI-Driven Development/);
    assert.match(en, /href: '\/spec-driven-development\/'/);
    assert.match(en, /href: '\/alternatives\/bmad-method\/'/);
    assert.match(en, /href: '\/vs\/bmad-method\/'/);
    assert.match(en, /href: '\/'/);
    assert.match(en, /href: '\/articles\/feature-spec-template\/'/);
    assert.match(en, /href: '\/articles\/openspec\/'/);
    assert.match(en, /https:\/\/github.com\/bmad-code-org\/BMAD-METHOD'/);
    assert.match(en, /specscore spec lint/);
    assert.match(en, /npx bmad-method'/);
    assert.match(en, /npx bmad-method@6 install/);
    assert.match(en, /bmad-agent-dev/);
    assert.match(en, /bmad-agent-analyst/);
    assert.match(en, /v7\.3\.0/);
    assert.match(en, /publishedDate: '2026-12-08'/);
    assert.match(en, /updatedDate: '2027-01-01'/);
    assert.match(en, /glance:/);
    assert.match(en, /table:/);
    const questions = [...en.matchAll(/q: '([^']+)'/g)].map((match) => match[1]);
    assert.ok(questions.length >= 4, `English FAQ has ${questions.length} questions`);
    assert.doesNotMatch(en, /preview alpha/);
    assert.doesNotMatch(en, /tickets\.toml/);
  });

  it('renders English tables and FAQ headings for structured data', () => {
    const component = read(join(landingSrc, 'components/BmadArticle.astro'));
    const markdown = read(join(landingSrc, 'content/articles/render-md.ts'));
    assert.match(component, /section\.table/);
    assert.match(component, /faq-item__q/);
    assert.match(component, /publishedDate/);
    assert.match(markdown, /section\.table/);
    assert.match(markdown, /copy\.publishedDate/);
  });

  it('nests FAQ questions under the section heading on both languages', () => {
    const component = read(join(landingSrc, 'components/BmadArticle.astro'));
    assert.match(component, /<h2 id="faq-title"/);
    assert.match(component, /<h3 class="faq-item__q">/);
    assert.doesNotMatch(component, /<h2 class="faq-item__q">/);
  });

  it('links the Russian page from the articles hub, the comparison, and the alternatives guide', () => {
    const index = read(join(landingSrc, 'content/articles/locales/ru.ts'));
    const compare = read(join(landingSrc, 'components/CompareArticle.astro'));
    const alternatives = read(join(landingSrc, 'components/CompetitorAlternatives.astro'));
    const roundup = read(join(landingSrc, 'components/ToolsRoundup.astro'));
    const page = read(join(landingSrc, 'pages/ru/articles/bmad-method/index.astro'));
    assert.match(index, /href: '\/articles\/bmad-method\/'/);
    assert.match(compare, /href="\/ru\/articles\/bmad-method\/"/);
    assert.match(alternatives, /href="\/ru\/articles\/bmad-method\/"/);
    assert.match(roundup, /href="\/ru\/articles\/bmad-method\/"/);
    assert.match(page, /BmadArticle/);
  });

  it('links the English explainer from the articles hub, comparison, alternatives, and tools pages', () => {
    const index = read(join(landingSrc, 'content/articles/locales/en.ts'));
    const compare = read(join(landingSrc, 'content/compare/locales/en/bmad.ts'));
    const comparePage = read(join(landingSrc, 'components/CompareArticle.astro'));
    const alternatives = read(join(landingSrc, 'components/CompetitorAlternatives.astro'));
    const alternativesCopy = read(join(landingSrc, 'content/bmad-alternatives-en.ts'));
    const hub = read(join(landingSrc, 'components/AlternativesHub.astro'));
    const roundup = read(join(landingSrc, 'components/ToolsRoundup.astro'));
    assert.match(index, /href: '\/articles\/bmad-method\/'/);
    assert.match(compare, /href: '\/articles\/bmad-method\/'/);
    assert.match(comparePage, /href="\/articles\/bmad-method\/"/);
    assert.match(alternatives, /href="\/articles\/bmad-method\/"/);
    assert.match(alternativesCopy, /\/articles\/bmad-method\//);
    assert.match(hub, /href="\/articles\/bmad-method\/"/);
    assert.match(roundup, /href="\/articles\/bmad-method\/"/);
  });
});

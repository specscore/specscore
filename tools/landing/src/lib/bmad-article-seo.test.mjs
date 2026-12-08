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

  it('keeps a unique Russian title and description within the length limits', () => {
    const title = stringField(ru, 'metaTitle');
    const description = stringField(ru, 'metaDescription');
    assert.ok(title.length <= 60, `ru title is ${title.length} characters`);
    assert.ok(description.length <= 155, `ru description is ${description.length} characters`);
    assert.match(title, /BMAD/);
    assert.match(title, /Что такое BMAD/);
    assert.match(description, /BMAD/);
    assert.match(description, /BMAD — это/);
    assert.match(description, /Что такое BMAD Method/);
    assert.notEqual(title, stringField(en, 'metaTitle'));
    assert.notEqual(description, stringField(en, 'metaDescription'));
  });

  it('defines BMAD, SDD, the assistant, PRD and CI in the first paragraph and links the required pages', () => {
    assert.match(ru, /BMAD Method — это/);
    assert.match(ru, /Breakthrough Method for Agile Ai Driven Development/);
    assert.match(ru, /spec-driven development, SDD/);
    assert.match(ru, /ИИ-ассистент программирования/);
    assert.match(ru, /product requirements document, PRD/);
    assert.match(ru, /continuous integration, CI/);
    assert.match(ru, /href: '\/spec-driven-development\/'/);
    assert.match(ru, /href: '\/vs\/bmad-method\/'/);
    assert.match(ru, /href: '\/ru\/alternatives\/bmad-method\/'/);
    assert.match(ru, /https:\/\/github.com\/bmad-code-org\/BMAD-METHOD'/);
  });

  it('asks the three FAQ questions and links the public repository for open source and the licence', () => {
    assert.match(ru, /q: 'Что такое BMAD Method\?'/);
    assert.match(ru, /q: 'BMAD — это open source\?'/);
    assert.match(ru, /q: 'Чем BMAD отличается от SpecsCore\?'/);
    assert.match(ru, /https:\/\/github.com\/bmad-code-org\/BMAD-METHOD'/);
    assert.match(ru, /https:\/\/github.com\/bmad-code-org\/BMAD-METHOD\/blob\/main\/LICENSE'/);
    assert.match(ru, /MIT/);
    assert.match(ru, /https:\/\/github.com\/specscore\/specscore'/);
    assert.match(ru, /https:\/\/github.com\/specscore\/specscore\/blob\/main\/LICENSE'/);
    assert.match(ru, /https:\/\/github.com\/specscore\/specscore-cli'/);
    assert.match(ru, /https:\/\/github.com\/specscore\/specscore-cli\/blob\/main\/LICENSE'/);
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
});

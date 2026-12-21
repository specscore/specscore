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
    const titleLead = title.replace(/ \| SpecsCore$/, '');
    assert.ok(titleLead.length >= 55 && titleLead.length <= 65, `ru title lead is ${titleLead.length} characters`);
    assert.ok(description.length >= 145 && description.length <= 158, `ru description is ${description.length} characters`);
    assert.match(title, /^BMAD Method/);
    assert.match(title, /BMAD метод/);
    assert.match(description, /BMAD Method/);
    assert.match(description, /BMAD метод/);
    assert.match(description, /SpecsCore/);
    assert.notEqual(title, stringField(en, 'metaTitle'));
    assert.notEqual(description, stringField(en, 'metaDescription'));
  });

  it('defines BMAD, SDD, the assistant, PRD and CI in the first paragraph and links the required pages', () => {
    assert.match(ru, /BMAD Method \(BMAD метод\) — это/);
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

  it('adds a Russian at-a-glance table, a dated start section, and the extra FAQ questions', () => {
    assert.match(ru, /title: 'Коротко о BMAD Method'/);
    assert.match(ru, /label: 'Расшифровка'/);
    assert.match(ru, /label: 'Тип'/);
    assert.match(ru, /label: 'Роли и агенты'/);
    assert.match(ru, /label: 'Фазы цикла'/);
    assert.match(ru, /label: 'Лицензия'/);
    assert.match(ru, /label: 'Отличие от SpecsCore'/);
    assert.match(ru, /title: 'Как устроен старт с BMAD'/);
    assert.match(ru, /updatedDate: '2026-12-21'/);
    assert.match(ru, /21 декабря 2026/);
    assert.match(ru, /npx bmad-method'/);
    assert.match(ru, /bmad setup/);
    assert.match(ru, /href: '\/cli\/'/);
    assert.match(ru, /href: '\/articles\/'/);
    const component = read(join(landingSrc, 'components/BmadArticle.astro'));
    const markdown = read(join(landingSrc, 'content/articles/render-md.ts'));
    assert.match(component, /page\.glance/);
    assert.match(component, /article-glance/);
    assert.match(markdown, /copy\.glance/);
  });

  it('asks the FAQ questions and links the public repository for open source and the licence', () => {
    assert.match(ru, /q: 'Что такое BMAD Method\?'/);
    assert.match(ru, /q: 'Как расшифровывается BMAD метод\?'/);
    assert.match(ru, /q: 'Какие агенты входят в BMAD Method\?'/);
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

  it('says SpecsCore checks specifications in CI, and includes the directed agent session', () => {
    const index = read(join(landingSrc, 'content/articles/locales/ru.ts'));
    const compare = read(join(landingSrc, 'components/CompareArticle.astro'));
    assert.match(ru, /SpecsCore, который проверяет спецификации в CI/);
    assert.doesNotMatch(ru, /который проверяется в CI/);
    assert.match(index, /формата SpecsCore, который проверяет спецификации в CI/);
    assert.match(compare, /отличие от SpecsCore, который проверяет спецификации в CI/);
    assert.match(ru, /явно запущенный им скрипт или сессия агента/);
  });

  it('dates the English explainer to the 8 December 2026 v7 release check', () => {
    assert.match(en, /updatedDate: '2026-12-08'/);
    assert.match(en, /npx bmad-method'/);
    assert.match(en, /7\.2\.1/);
    assert.match(en, /published 7 December 2026/);
    assert.match(en, /npx bmad-method@6 install/);
    assert.match(en, /v6\.12\.0/);
    assert.match(en, /3 September 2026/);
    assert.match(en, /two-section spec/);
    assert.match(en, /npx skills add/);
    assert.match(en, /Toolsmith/);
    assert.match(en, /advanced elicitation/);
    assert.doesNotMatch(en, /preview alpha/);
    assert.doesNotMatch(en, /names v6\.12 as the stable release/);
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
});

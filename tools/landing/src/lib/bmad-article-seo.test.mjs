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
    assert.ok(titleLead.length <= 60, `ru title lead is ${titleLead.length} characters`);
    assert.ok(description.length <= 155, `ru description is ${description.length} characters`);
    assert.match(title, /^BMAD Method/);
    assert.match(title, /что это/);
    assert.match(title, /SDD/);
    assert.match(description, /BMAD Method/);
    assert.match(description, /Breakthrough Method for Agile AI-Driven Development/);
    assert.match(description, /SDD/);
    assert.match(description, /SpecsCore/);
    assert.doesNotMatch(title, /BMAD метод/);
    assert.doesNotMatch(description, /BMAD метод/);
    assert.notEqual(title, stringField(en, 'metaTitle'));
    assert.notEqual(description, stringField(en, 'metaDescription'));
  });

  it('defines BMAD, SDD, the assistant, PRD and CI in the first paragraph and links the required pages', () => {
    assert.match(ru, /BMAD Method — это/);
    assert.match(ru, /Breakthrough Method for Agile AI-Driven Development/);
    assert.equal([...ru.matchAll(/BMAD метод/g)].length, 0);
    assert.match(ru, /искусственного интеллекта \(ИИ\)/);
    assert.match(ru, /spec-driven development, SDD/);
    assert.match(ru, /Разработка на основе спецификаций/);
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
    assert.match(ru, /updatedDate: '2027-01-01'/);
    assert.match(ru, /1 января 2027/);
    assert.match(ru, /npx bmad-method'/);
    assert.match(ru, /bmad setup/);
    assert.match(ru, /bmad-agent-dev/);
    assert.match(ru, /устаревшими псевдонимами/);
    assert.match(ru, /v7\.3\.0/);
    assert.doesNotMatch(ru, /переда[^\n]*bmad-build/);
    assert.doesNotMatch(ru, /Навык',\s*\n\s*\{ c: 'bmad-build'/);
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
    assert.match(ru, /q: 'Как расшифровывается метод BMAD\?'/);
    assert.match(ru, /Метод BMAD расшифровывается как/);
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
    assert.match(ru, /specscore spec lint/);
    assert.match(ru, /проверяет в CI|проверяет дерево в CI/);
    assert.doesNotMatch(ru, /который проверяется в CI/);
    assert.match(index, /формата SpecsCore, который проверяет спецификации в CI/);
    assert.match(compare, /отличие от SpecsCore, который проверяет спецификации в CI/);
    assert.match(ru, /явно запущенный им скрипт или сессия агента/);
  });

  it('keeps a unique English title and description within the length limits', () => {
    const title = stringField(en, 'metaTitle');
    const description = stringField(en, 'metaDescription');
    const titleLead = title.replace(/ \| SpecsCore$/, '');
    assert.ok(titleLead.length <= 60, `en title lead is ${titleLead.length} characters`);
    assert.ok(description.length <= 155, `en description is ${description.length} characters`);
    assert.match(title, /BMAD Method/);
    assert.match(description, /BMAD/);
    assert.notEqual(title, stringField(ru, 'metaTitle'));
    assert.notEqual(description, stringField(ru, 'metaDescription'));
  });

  it('keeps the English BMAD facts, source links, and required internal links', () => {
    assert.match(en, /h1: '/);
    assert.match(en, /BMAD stands for Breakthrough Method for Agile AI-Driven Development, according to the '/);
    assert.match(en, /BMAD-METHOD repository on GitHub/);
    assert.match(en, /Meet its agents, see how it works, and learn how to install it/);
    assert.match(en, /Here’s how BMAD’s activities, as named on /);
    assert.match(en, /Brand, screens, flows, and design handoff/);
    assert.match(en, /page\('SpecsCore', '\/'\)/);
    assert.doesNotMatch(en, /SpecsCore is the format home page/);
    assert.match(en, /Breakthrough Method for Agile AI-Driven Development/);
    assert.match(en, /spec-driven development/i);
    assert.match(en, /href: '\/spec-driven-development\/'/);
    assert.match(en, /href: '\/alternatives\/bmad-method\/'/);
    assert.match(en, /href: '\/vs\/bmad-method\/'/);
    assert.match(en, /href: '\/'/);
    assert.match(en, /href: '\/articles\/feature-spec-template\/'/);
    assert.match(en, /href: '\/articles\/openspec\/'/);
    assert.match(en, /https:\/\/github.com\/bmad-code-org\/BMAD-METHOD'/);
    assert.match(en, /specscore spec lint/);
    assert.match(en, /structure, references and status/);
    assert.match(en, /fails if the specification is invalid/);
    assert.match(en, /npx bmad-method'/);
    assert.match(en, /npx bmad-method@6 install/);
    assert.match(en, /bmad-agent-dev/);
    assert.match(en, /Node\.js 22/);
    assert.match(en, /uv/);
  });

  it('renders English glance, agent, and SDLC tables, with FAQ questions for structured data', () => {
    assert.match(en, /glance:/);
    assert.match(en, /v7\.3\.0/);
    assert.match(en, /23 December 2026/);
    assert.match(en, /30 December 2026/);
    const questions = [...en.matchAll(/q: '([^']+)'/g)].map((match) => match[1]);
    assert.ok(questions.length >= 4, `English FAQ has ${questions.length} questions`);
    assert.match(en, /table:/);
    assert.match(en, /bmad-agent-analyst/);
    assert.match(en, /bmad-agent-dev/);
    assert.match(en, /Clarify/);
    assert.match(en, /Learn and adjust/);
    const component = read(join(landingSrc, 'components/BmadArticle.astro'));
    const markdown = read(join(landingSrc, 'content/articles/render-md.ts'));
    assert.match(component, /section\.table/);
    assert.match(component, /faq-item__q/);
    assert.match(component, /publishedDate/);
    assert.match(markdown, /section\.table/);
    assert.match(markdown, /copy\.publishedDate/);
  });

  it('keeps the English publication date and the 1 January 2027 update', () => {
    assert.match(en, /publishedDate: '2026-12-08'/);
    assert.match(en, /updatedDate: '2027-01-01'/);
    assert.doesNotMatch(en, /preview alpha/);
    assert.doesNotMatch(en, /tickets\.toml/);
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

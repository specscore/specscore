import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const landingSrc = join(here, '..');
const copyDir = join(landingSrc, 'content/articles/locales/kiro');

function read(path) {
  return readFileSync(path, 'utf8');
}

function stringField(source, name) {
  const re = new RegExp(`${name}:\\s*(?:\\n\\s*)?'([^']*)'`);
  const match = source.match(re);
  assert.ok(match, `${name} missing`);
  return match[1];
}

describe('Kiro explainer SEO copy', () => {
  const en = read(join(copyDir, 'en.ts'));
  const ru = read(join(copyDir, 'ru.ts'));
  const pl = read(join(copyDir, 'pl.ts'));

  it('keeps unique titles and descriptions within the length limits', () => {
    const titles = {
      en: stringField(en, 'metaTitle'),
      ru: stringField(ru, 'metaTitle'),
      pl: stringField(pl, 'metaTitle'),
    };
    const descriptions = {
      en: stringField(en, 'metaDescription'),
      ru: stringField(ru, 'metaDescription'),
      pl: stringField(pl, 'metaDescription'),
    };
    for (const [locale, title] of Object.entries(titles)) {
      assert.ok(title.length <= 60, `${locale} title is ${title.length} characters`);
      assert.match(title, /Kiro/);
    }
    for (const [locale, description] of Object.entries(descriptions)) {
      assert.ok(description.length <= 155, `${locale} description is ${description.length} characters`);
      assert.match(description, /Kiro/);
      assert.match(description, /spec-driven development/);
    }
    assert.match(titles.en, /What is Kiro\?/);
    assert.match(titles.ru, /Что такое Kiro/);
    assert.match(titles.pl, /Kiro AI co to/);
    assert.notEqual(titles.en, titles.ru);
    assert.notEqual(titles.en, titles.pl);
    assert.notEqual(descriptions.en, descriptions.ru);
    assert.notEqual(descriptions.en, descriptions.pl);
  });

  it('defines Kiro and expands the abbreviations in the first paragraph, and links the required pages', () => {
    assert.match(en, /agentic AI \(artificial intelligence\)/);
    assert.match(en, /integrated development environment \(IDE\)/);
    assert.match(en, /Amazon Web Services \(AWS\)/);
    assert.match(en, /Spec-driven development \(SDD\)/);
    assert.match(en, /EARS \(Easy Approach to Requirements Syntax\)/);
    assert.match(en, /Continuous integration \(CI\)/);
    assert.match(en, /Model Context Protocol \(MCP\)/);
    assert.match(en, /Agent Client Protocol \(ACP\)/);
    assert.match(en, /JSON \(JavaScript Object Notation\)/);
    assert.match(en, /href: '\/spec-driven-development\/'/);
    assert.match(en, /href: '\/articles\/ears-requirements\/'/);
    assert.match(en, /href: '\/alternatives\/kiro\/'/);
    assert.match(en, /href: '\/vs\/kiro\/'/);

    assert.match(ru, /Kiro — это/);
    assert.match(ru, /artificial intelligence/);
    assert.match(ru, /integrated development environment/);
    assert.match(ru, /Amazon Web Services \(AWS\)/);
    assert.match(ru, /spec-driven development, SDD/);
    assert.match(ru, /Easy Approach to Requirements Syntax/);
    assert.match(ru, /continuous integration, CI/);
    assert.match(ru, /Model Context Protocol \(MCP\)/);
    assert.match(ru, /href: '\/spec-driven-development\/'/);
    assert.match(ru, /href: '\/articles\/ears-requirements\/'/);
    assert.match(ru, /href: '\/ru\/alternatives\/kiro\/'/);
    assert.match(ru, /href: '\/vs\/kiro\/'/);

    assert.match(pl, /Kiro AI co to/);
    assert.match(pl, /artificial intelligence/);
    assert.match(pl, /integrated development environment/);
    assert.match(pl, /Amazon Web Services \(AWS\)/);
    assert.match(pl, /spec-driven development, SDD/);
    assert.match(pl, /Easy Approach to Requirements Syntax/);
    assert.match(pl, /continuous integration, CI/);
    assert.match(pl, /Model Context Protocol \(MCP\)/);
    assert.match(pl, /href: '\/spec-driven-development\/'/);
    assert.match(pl, /href: '\/articles\/ears-requirements\/'/);
    assert.match(pl, /href: '\/alternatives\/kiro\/'/);
    assert.match(pl, /href: '\/vs\/kiro\/'/);
  });

  it('asks the FAQ questions and cites the official Kiro pages for the free tier, EARS, and the licence', () => {
    assert.match(en, /q: 'What is Kiro\?'/);
    assert.match(en, /q: 'Is Kiro free\?'/);
    assert.match(en, /q: 'Does Kiro use EARS\?'/);
    assert.match(en, /q: 'What are Kiro alternatives\?'/);
    assert.match(en, /Kiro alternatives and Kiro competitors/);
    assert.match(ru, /q: 'Что такое Kiro\?'/);
    assert.match(ru, /q: 'Kiro бесплатный\?'/);
    assert.match(ru, /q: 'Kiro использует EARS\?'/);
    assert.match(ru, /q: 'Какие есть аналоги Kiro\?'/);
    assert.match(ru, /замена Kiro/);
    assert.match(pl, /q: 'Czym jest Kiro\?'/);
    assert.match(pl, /q: 'Czy Kiro jest darmowe\?'/);
    assert.match(pl, /q: 'Czy Kiro używa EARS\?'/);
    assert.match(pl, /q: 'Jakie są alternatywy dla Kiro\?'/);
    for (const source of [en, ru, pl]) {
      assert.match(source, /https:\/\/kiro\.dev\/'/);
      assert.match(source, /https:\/\/kiro\.dev\/docs\/specs\/feature-specs\/'/);
      assert.match(source, /https:\/\/kiro\.dev\/pricing\/'/);
      assert.match(source, /https:\/\/kiro\.dev\/license\/'/);
      assert.match(source, /requirements\.md/);
      assert.match(source, /design\.md/);
      assert.match(source, /tasks\.md/);
      assert.match(source, /10 December 2026|10 декабря 2026|10 grudnia 2026/);
      assert.match(source, /https:\/\/github.com\/specscore\/specscore'/);
      assert.match(source, /https:\/\/github.com\/specscore\/specscore-cli'/);
      assert.match(source, /dogfood\.yml/);
    }
  });

  it('nests FAQ questions under the section heading', () => {
    const component = read(join(landingSrc, 'components/KiroArticle.astro'));
    assert.match(component, /<h2 id="faq-title"/);
    assert.match(component, /<h3 class="faq-item__q">/);
    assert.doesNotMatch(component, /<h2 class="faq-item__q">/);
  });

  it('links the page from the articles hub, the comparison, the alternatives guide, the tools roundup, and the EARS article', () => {
    const index = read(join(landingSrc, 'content/articles/locales/en.ts'));
    const indexRu = read(join(landingSrc, 'content/articles/locales/ru.ts'));
    const indexPl = read(join(landingSrc, 'content/articles/locales/pl.ts'));
    const compare = read(join(landingSrc, 'components/CompareArticle.astro'));
    const alternatives = read(join(landingSrc, 'components/CompetitorAlternatives.astro'));
    const roundup = read(join(landingSrc, 'components/ToolsRoundup.astro'));
    const page = read(join(landingSrc, 'pages/articles/kiro/index.astro'));
    const pageRu = read(join(landingSrc, 'pages/ru/articles/kiro/index.astro'));
    const pagePl = read(join(landingSrc, 'pages/pl/articles/kiro/index.astro'));
    assert.match(index, /href: '\/articles\/kiro\/'/);
    assert.match(indexRu, /href: '\/articles\/kiro\/'/);
    assert.match(indexPl, /href: '\/articles\/kiro\/'/);
    assert.match(compare, /href=\{locale === 'ru' \? '\/ru\/articles\/kiro\/'/);
    assert.match(alternatives, /href="\/articles\/kiro\/"/);
    assert.match(alternatives, /href="\/ru\/articles\/kiro\/"/);
    assert.match(roundup, /href="\/articles\/kiro\/"/);
    assert.match(roundup, /href="\/ru\/articles\/kiro\/"/);
    assert.match(roundup, /href="\/pl\/articles\/kiro\/"/);
    assert.match(page, /KiroArticle/);
    assert.match(pageRu, /KiroArticle/);
    assert.match(pagePl, /KiroArticle/);
    assert.match(index, /t\('What is Kiro\?', '\/articles\/kiro\/'\)/);
  });
});

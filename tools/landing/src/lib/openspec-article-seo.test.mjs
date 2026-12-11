import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const copyDir = join(here, '../content/articles/locales/openspec');

function read(locale) {
  return readFileSync(join(copyDir, `${locale}.ts`), 'utf8');
}

function stringField(source, name) {
  const re = new RegExp(`${name}:\\s*(?:\\n\\s*)?'([^']*)'`);
  const match = source.match(re);
  assert.ok(match, `${name} missing`);
  return match[1];
}

describe('OpenSpec explainer SEO copy', () => {
  const en = read('en');
  const ru = read('ru');
  const pl = read('pl');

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
      assert.match(title, /OpenSpec/);
    }
    for (const [locale, description] of Object.entries(descriptions)) {
      assert.ok(description.length <= 155, `${locale} description is ${description.length} characters`);
      assert.match(description, /OpenSpec/);
    }
    assert.equal(titles.ru, 'Что такое OpenSpec: что это и как работает | SpecsCore');
    assert.match(descriptions.ru, /что это/);
    assert.match(descriptions.ru, /папки изменений/);
    assert.match(descriptions.ru, /команды/);
    assert.match(descriptions.ru, /SpecsCore/);
    assert.match(titles.pl, /OpenSpec co to/);
    assert.notEqual(titles.en, titles.ru);
    assert.notEqual(titles.en, titles.pl);
    assert.notEqual(descriptions.en, descriptions.ru);
  });

  it('defines OpenSpec, SDD, the assistant, and CI in the first paragraph and links the required pages', () => {
    assert.match(en, /lightweight spec layer/);
    assert.match(en, /Spec-driven development \(SDD\)/);
    assert.match(en, /AI coding assistant is software/);
    assert.match(en, /Continuous integration \(CI\)/);
    assert.match(en, /href: '\/spec-driven-development\/'/);
    assert.match(en, /href: '\/vs\/openspec\/'/);
    assert.match(en, /href: '\/alternatives\/openspec\/'/);
    assert.match(en, /href: '\/articles\/lint-specs-in-ci\/'/);

    assert.match(ru, /OpenSpec — это/);
    assert.match(ru, /spec-driven development, SDD/);
    assert.match(ru, /Разработка через спецификации/);
    assert.match(ru, /ИИ-ассистент программирования/);
    assert.match(ru, /artificial intelligence/);
    assert.match(ru, /continuous integration, CI/);
    assert.match(ru, /command-line interface, CLI/);
    assert.match(ru, /href: '\/spec-driven-development\/'/);
    assert.match(ru, /page\('Интерфейс командной строки', '\/cli\/'\)/);
    assert.match(ru, /href: '\/vs\/openspec\/'/);
    assert.match(ru, /href: '\/ru\/alternatives\/openspec\/'/);
    assert.match(ru, /open spec/);

    assert.match(pl, /OpenSpec to lekka warstwa specyfikacji/);
    assert.match(pl, /spec-driven development, SDD/);
    assert.match(pl, /Asystent kodowania AI/);
    assert.match(pl, /continuous integration, CI/);
    assert.match(pl, /href: '\/spec-driven-development\/'/);
    assert.match(pl, /href: '\/vs\/openspec\/'/);
    assert.match(pl, /href: '\/alternatives\/openspec\/'/);
  });

  it('asks the three FAQ questions and links the public repository for the licence', () => {
    assert.match(en, /q: 'What is OpenSpec\?'/);
    assert.match(en, /q: 'Is OpenSpec open source\?'/);
    assert.match(en, /q: 'How is OpenSpec different from SpecsCore\?'/);
    assert.match(ru, /q: 'Что такое OpenSpec\?'/);
    assert.match(ru, /q: 'OpenSpec — это открытый исходный код\?'/);
    assert.match(ru, /q: 'OpenSpec бесплатный\? Какая лицензия\?'/);
    assert.match(ru, /q: 'Есть ли OpenSpec на русском\?'/);
    assert.match(ru, /openspec\.dev\/ru\//);
    assert.match(ru, /q: 'Чем OpenSpec отличается от SpecsCore\?'/);
    assert.match(pl, /q: 'OpenSpec co to\?'/);
    assert.match(pl, /q: 'Czy OpenSpec jest open source\?'/);
    assert.match(pl, /q: 'Czym OpenSpec różni się od SpecsCore\?'/);
    for (const source of [en, ru, pl]) {
      assert.match(source, /https:\/\/github.com\/Fission-AI\/OpenSpec'/);
      assert.match(source, /https:\/\/github.com\/Fission-AI\/OpenSpec\/blob\/main\/LICENSE'/);
      assert.match(source, /MIT/);
    }
  });
});

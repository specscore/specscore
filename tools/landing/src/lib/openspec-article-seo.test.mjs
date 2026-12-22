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
    assert.equal(titles.ru, 'OpenSpec: что это и как пользоваться (2026) | SpecsCore');
    assert.equal(stringField(ru, 'h1'), 'OpenSpec: что это и как пользоваться (2026)');
    assert.match(titles.ru, /^OpenSpec:/);
    assert.match(descriptions.ru, /^OpenSpec/);
    assert.match(descriptions.ru, /что это и как пользоваться/);
    assert.match(descriptions.ru, /установка/);
    assert.match(descriptions.ru, /первые команды/);
    assert.match(descriptions.ru, /папки изменений/);
    assert.match(descriptions.ru, /SpecsCore/);
    const index = readFileSync(join(here, '../content/articles/locales/ru.ts'), 'utf8');
    assert.match(index, /title: 'OpenSpec: что это и как пользоваться \(2026\)'/);
    assert.match(
      index,
      /OpenSpec — что это и как пользоваться: установка, первые команды, папки изменений и сравнение со SpecsCore, который проверяет спецификации в CI\./,
    );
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
    assert.match(ru, /Разработка по спецификациям \(spec-driven development, SDD\)/);
    assert.doesNotMatch(ru, /через спецификации/);
    assert.match(ru, /Определение, установка, быстрый старт, лицензия MIT и язык официальных страниц сверены с README репозитория Fission-AI\/OpenSpec, openspec\.dev\/docs, openspec\.dev\/docs\/installation и openspec\.dev\/docs\/quickstart 22 декабря 2026 года/);
    assert.match(ru, /Факты об OpenSpec сверены 22 декабря 2026 года\. Формулировка README «30\+ tools» и матрица поддерживаемых инструментов прочитаны в тот же день\. README не публикует цену\./);
    assert.match(ru, /ИИ-ассистент программирования/);
    assert.match(ru, /artificial intelligence/);
    assert.match(ru, /continuous integration, CI/);
    assert.match(ru, /command-line interface, CLI/);
    assert.match(ru, /href: '\/spec-driven-development\/'/);
    assert.match(ru, /page\('Интерфейс командной строки', '\/cli\/'\)/);
    assert.match(ru, /href: '\/vs\/openspec\/'/);
    assert.match(ru, /href: '\/ru\/alternatives\/openspec\/'/);
    assert.match(ru, /open spec/);
    assert.match(ru, /Open Spec/);
    assert.match(ru, /опенспек/);
    assert.match(ru, /updatedDate: '2026-12-22'/);
    assert.match(ru, /tocTitle: 'Содержание'/);
    assert.match(ru, /title: 'Как пользоваться OpenSpec: быстрый старт'/);
    assert.match(ru, /curl -fsSL https:\/\/openspec\.dev\/cli\/install\.sh \| sh/);
    assert.match(ru, /openspec init/);
    assert.match(ru, /\/openspec-propose/);
    assert.match(ru, /page\('«Как пользоваться OpenSpec: быстрый старт»', '\/articles\/openspec\/#quick-start'\)/);
    assert.match(en, /title: 'How to use OpenSpec: a quick start'/);
    assert.match(pl, /title: 'Jak korzystać z OpenSpec: szybki start'/);
    const component = readFileSync(join(here, '../components/OpenSpecArticle.astro'), 'utf8');
    const markdown = readFileSync(join(here, '../content/articles/render-md.ts'), 'utf8');
    assert.match(component, /page\.tocTitle/);
    assert.match(component, /article-toc/);
    assert.match(markdown, /copy\.tocTitle/);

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
    assert.match(ru, /q: 'Как пользоваться OpenSpec\?'/);
    assert.match(ru, /q: 'Как установить OpenSpec\?'/);
    assert.match(ru, /q: 'OpenSpec — это открытый исходный код\?'/);
    assert.match(ru, /q: 'OpenSpec бесплатный\? Какая лицензия\?'/);
    assert.match(ru, /q: 'Есть ли OpenSpec на русском\?'/);
    assert.match(ru, /openspec\.dev\/ru\//);
    assert.match(ru, /q: 'Чем OpenSpec отличается от SpecsCore\?'/);
    assert.match(en, /q: 'How do I use OpenSpec\?'/);
    assert.match(en, /q: 'How do I install OpenSpec\?'/);
    assert.match(pl, /q: 'OpenSpec co to\?'/);
    assert.match(pl, /q: 'Jak korzystać z OpenSpec\?'/);
    assert.match(pl, /q: 'Jak zainstalować OpenSpec\?'/);
    assert.match(pl, /q: 'Czy OpenSpec jest open source\?'/);
    assert.match(pl, /q: 'Czym OpenSpec różni się od SpecsCore\?'/);
    for (const source of [en, ru, pl]) {
      assert.match(source, /https:\/\/github.com\/Fission-AI\/OpenSpec'/);
      assert.match(source, /https:\/\/github.com\/Fission-AI\/OpenSpec\/blob\/main\/LICENSE'/);
      assert.match(source, /MIT/);
    }
  });
});

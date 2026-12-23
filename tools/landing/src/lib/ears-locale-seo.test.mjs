import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const localesDir = join(here, '../content/articles/locales');

const expected = {
  es: {
    title: 'Notación EARS: formato y ejemplos de requisitos | SpecsCore',
    description:
      'La notación EARS (Easy Approach to Requirements Syntax) es un formato para requisitos: patrones, ejemplos y un requisito SpecsCore que pasa el linter.',
    h1: 'Notación EARS: formato y ejemplos de requisitos',
    term: 'notación EARS',
    lintAnchor: 'Cómo lintear especificaciones en CI',
    whatIsAnchor: 'Qué es SpecsCore',
  },
  'pt-br': {
    title: 'Notação EARS: formato e exemplos de requisitos | SpecsCore',
    description:
      'A notação EARS (Easy Approach to Requirements Syntax) é um formato para requisitos: padrões, exemplos e um requisito SpecsCore que passa no linter.',
    h1: 'Notação EARS: formato e exemplos de requisitos',
    term: 'notação EARS',
    lintAnchor: 'Como lintar especificações na CI',
    whatIsAnchor: 'O que é o SpecsCore',
  },
  'zh-tw': {
    title: 'EARS 格式與需求記法：句式與範例 | SpecsCore',
    description:
      'EARS 格式（Easy Approach to Requirements Syntax）是一種需求記法。句式、範例，以及一條能通過檢查器的 SpecsCore 需求。',
    h1: 'EARS 格式與需求記法：句式與範例',
    term: 'EARS 格式',
    lintAnchor: '如何在 CI 中檢查規格說明',
    whatIsAnchor: 'SpecsCore 是什麼',
  },
  ja: {
    title: 'EARS記法とは？5つの文型・書き方・読み方と要件定義の例 | SpecsCore',
    description:
      'EARS記法（EARS形式）の読み方（イアーズ）と、要件定義の5つの文型と例。KiroでのEARSの使い方と、CIで検査されるSpecsCoreのREQも紹介します。',
    h1: 'EARS記法とは？5つの文型・書き方・読み方と要件定義の例',
    term: 'EARS記法',
    lintAnchor: 'CIで仕様をリントする方法',
    whatIsAnchor: 'SpecsCoreとは',
  },
};

function earsBlock(code) {
  const src = readFileSync(join(localesDir, `${code}.ts`), 'utf8');
  const start = src.indexOf('const ears: EarsArticleCopy');
  assert.ok(start >= 0, `${code} ears copy`);
  const end = src.indexOf('    originTitle:', start);
  return src.slice(start, end);
}

describe('EARS article locale SEO', () => {
  it('sets Spanish, Brazilian Portuguese, Traditional Chinese and Japanese title and meta to the searched terms', () => {
    for (const [code, want] of Object.entries(expected)) {
      const block = earsBlock(code);
      assert.match(block, new RegExp(`metaTitle: '${want.title.replace(/[()?？|]/g, '\\$&')}'`));
      assert.match(block, new RegExp(`h1: '${want.h1.replace(/[()：?？]/g, '\\$&')}'`));
      assert.ok(block.includes(want.description), `${code} meta description`);
      assert.ok(want.title.length <= 70, `${code} title is ${want.title.length} characters`);
      assert.ok(want.description.length <= 155, `${code} description is ${want.description.length} characters`);
      assert.match(want.title, /\| SpecsCore$/);
    }
  });

  it('uses the local term once in the first paragraph and links the explainer and the CI lint guide', () => {
    for (const [code, want] of Object.entries(expected)) {
      const block = earsBlock(code);
      const heroStart = block.indexOf('hero:');
      const hero = block.slice(heroStart);
      const termCount = hero.split(want.term).length - 1;
      assert.equal(termCount, 1, `${code} hero should use "${want.term}" once, got ${termCount}`);
      assert.match(hero, /Easy Approach to Requirements Syntax/);
      assert.match(hero, /\bREQ\b/);
      assert.match(hero, /\bCI\b|（CI|CI，|CI、/);
      assert.match(hero, /\bSDD\b/);
      assert.match(hero, new RegExp(`t\\('${want.lintAnchor.replace(/[()]/g, '\\$&')}', lintHref\\.article\\)`));
      assert.match(hero, new RegExp(`t\\('${want.whatIsAnchor}', '/what-is-specscore/'\\)`));
    }
  });

  it('leaves the English EARS title unchanged', () => {
    const en = earsBlock('en');
    assert.match(en, /metaTitle: 'EARS Requirements Syntax Explained, with Examples \| SpecsCore'/);
  });

  it('leads the Korean title, H1 and meta with EARS 표기법', () => {
    const ko = earsBlock('ko');
    assert.ok(ko.includes("metaTitle: 'EARS 표기법이란? 5가지 문장 패턴·작성법·예제 | SpecsCore'"));
    assert.ok(ko.includes("h1: 'EARS 표기법이란? 5가지 문장 패턴·작성법·예제'"));
    assert.ok(ko.includes("'EARS 표기법(Easy Approach to Requirements Syntax): "));
  });

  it('gives JA and KO a five-pattern quick-reference table and JA a reading FAQ', () => {
    for (const code of ['ja', 'ko']) {
      const src = readFileSync(join(localesDir, `${code}.ts`), 'utf8');
      for (const kw of ['The <system> shall', 'When <trigger>', 'While <precondition>', 'If <trigger>, then', 'Where <feature is included>']) {
        assert.ok(src.includes(kw), `${code} table has ${kw}`);
      }
    }
    const ja = readFileSync(join(localesDir, 'ja.ts'), 'utf8');
    assert.ok(ja.includes("q: 'EARS記法の読み方は？'"));
    assert.ok(ja.includes('イアーズ'));
  });
});

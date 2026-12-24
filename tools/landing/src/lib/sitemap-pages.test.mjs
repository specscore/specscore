import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { urlForDocsSlug, urlsFromPages, withHreflang } from './sitemap-pages.mjs';

describe('docs sitemap URLs', () => {
  it('uses trailing slashes only for directory indexes', () => {
    assert.equal(urlForDocsSlug('docs'), 'https://specscore.org/docs/');
    assert.equal(urlForDocsSlug('blog'), 'https://specscore.org/blog/');
    assert.equal(urlForDocsSlug('feature-specification'), 'https://specscore.org/feature-specification');
    assert.equal(urlForDocsSlug('ru/about/tech-stack'), 'https://specscore.org/ru/about/tech-stack/');
  });

  it('includes HTML pages and blog posts, not the overwritten home', () => {
    const urls = urlsFromPages(
      [
        { slug: 'index' },
        { slug: 'docs' },
        { slug: 'feature-specification' },
        { slug: 'blog' },
      ],
      ['2026-04-14-what-is-spec-driven-development.md', 'README.md'],
    );
    assert.deepEqual(urls, [
      'https://specscore.org/blog/',
      'https://specscore.org/blog/what-is-spec-driven-development',
      'https://specscore.org/docs/',
      'https://specscore.org/feature-specification',
    ]);
    assert.ok(urls.every((url) => !url.endsWith('.md')));
  });
});

describe('withHreflang', () => {
  it('adds x-default on the English URL when translations exist', () => {
    const item = withHreflang({
      url: 'https://specscore.org/es/faq/',
      links: [
        { url: 'https://specscore.org/faq/', lang: 'en' },
        { url: 'https://specscore.org/es/faq/', lang: 'es' },
      ],
    });
    const xdefault = item.links.find((link) => link.lang === 'x-default');
    assert.equal(xdefault.url, 'https://specscore.org/faq/');
    assert.equal(item.links.length, 3);
  });

  it('self-references an English-only docs page', () => {
    const item = withHreflang({ url: 'https://specscore.org/feature-specification' });
    assert.deepEqual(item.links, [
      { url: 'https://specscore.org/feature-specification', lang: 'en' },
      { url: 'https://specscore.org/feature-specification', lang: 'x-default' },
    ]);
  });

  it('keeps a Russian-only page on ru', () => {
    const url = 'https://specscore.org/ru/blog/specs-are-dead-long-live-specs/';
    const item = withHreflang({ url });
    assert.deepEqual(item.links.map((link) => link.lang), ['ru', 'x-default']);
    assert.ok(item.links.every((link) => link.url === url));
  });
});

describe('directory index slugs', () => {
  it('gives lean-as-specification the trailing slash its canonical uses', () => {
    assert.equal(urlForDocsSlug('lean-as-specification'), 'https://specscore.org/lean-as-specification/');
    assert.equal(urlForDocsSlug('docs'), 'https://specscore.org/docs/');
    assert.equal(urlForDocsSlug('specifications'), 'https://specscore.org/specifications');
  });
});

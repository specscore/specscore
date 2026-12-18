import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  canonicalUrlForSlug,
  clipMeta,
  descriptionFromMarkdown,
  descriptionMetaTag,
  htmlOutputRelative,
  hreflangLinkTags,
  jsonLdScript,
  publicHrefForSlug,
} from './page-meta.js';

describe('canonical URLs', () => {
  it('uses a trailing slash for directory indexes and the site root', () => {
    assert.equal(canonicalUrlForSlug('index'), 'https://specscore.org/');
    assert.equal(canonicalUrlForSlug('docs'), 'https://specscore.org/docs/');
    assert.equal(canonicalUrlForSlug('blog'), 'https://specscore.org/blog/');
    assert.equal(canonicalUrlForSlug('new'), 'https://specscore.org/new/');
  });

  it('leaves spec pages without a trailing slash', () => {
    assert.equal(canonicalUrlForSlug('feature-specification'), 'https://specscore.org/feature-specification');
    assert.equal(publicHrefForSlug('feature-specification'), '/feature-specification');
    assert.equal(htmlOutputRelative('feature-specification'), 'feature-specification.html');
  });

  it('writes docs and blog as directory indexes', () => {
    assert.equal(htmlOutputRelative('docs'), 'docs/index.html');
    assert.equal(htmlOutputRelative('blog'), 'blog/index.html');
    assert.equal(publicHrefForSlug('docs'), '/docs/');
    assert.equal(publicHrefForSlug('blog'), '/blog/');
  });

  it('serves the Lean as Specification guide at a trailing-slash URL', () => {
    assert.equal(canonicalUrlForSlug('lean-as-specification'), 'https://specscore.org/lean-as-specification/');
    assert.equal(htmlOutputRelative('lean-as-specification'), 'lean-as-specification/index.html');
    assert.equal(publicHrefForSlug('lean-as-specification'), '/lean-as-specification/');
  });

  it('writes every localized tech stack route as a directory index', () => {
    for (const slug of ['about/tech-stack', 'ru/about/tech-stack', 'pt-br/about/tech-stack']) {
      assert.equal(htmlOutputRelative(slug), `${slug}/index.html`);
      assert.equal(canonicalUrlForSlug(slug), `https://specscore.org/${slug}/`);
    }
  });
});

describe('descriptionFromMarkdown', () => {
  it('uses the Summary section when one is present', () => {
    const markdown = `---
format: https://specscore.org/feature-specification
---

# Feature: Feature

> studio toolbar

**Status:** Stable

## Summary

A feature is the atomic unit of product specification in SpecsCore. It describes a capability.

## Problem

Something else.
`;
    const description = descriptionFromMarkdown(markdown);
    assert.match(description, /^A feature is the atomic unit/);
    assert.ok(!description.includes('Something else'));
    assert.ok(!description.includes('Stable'));
  });

  it('falls back to the first prose paragraph and strips markdown', () => {
    const markdown = `# SpecsCore for Developers

SpecsCore gives developers [clear specs](/feature-specification) to build against — \`specscore.yaml\` included.
`;
    assert.equal(
      descriptionFromMarkdown(markdown),
      'SpecsCore gives developers clear specs to build against — specscore.yaml included.',
    );
  });
});

describe('head tags', () => {
  it('clips meta descriptions and escapes quotes', () => {
    const long = 'Word '.repeat(50);
    const clipped = clipMeta(long);
    assert.ok(clipped.length <= 160);
    assert.ok(clipped.endsWith('…'));
    const tag = descriptionMetaTag('Specs & "plans"');
    assert.match(tag, /content="Specs &amp; &quot;plans&quot;"/);
  });

  it('emits en and x-default hreflang for an English docs page', () => {
    const tags = hreflangLinkTags('https://specscore.org/feature-specification');
    assert.match(tags, /hreflang="en"/);
    assert.match(tags, /hreflang="x-default"/);
    assert.equal((tags.match(/feature-specification/g) || []).length, 2);
  });

  it('advertises all translated tech stack pages', () => {
    const tags = hreflangLinkTags('https://specscore.org/about/tech-stack/', 'about/tech-stack');
    assert.match(tags, /hreflang="ru" href="https:\/\/specscore\.org\/ru\/about\/tech-stack\/"/);
    assert.match(tags, /hreflang="pt-BR"/);
    assert.equal((tags.match(/rel="alternate"/g) || []).length, 15);
  });

  it('marks the localized tech stack page as AboutPage', () => {
    const script = jsonLdScript({
      slug: 'ru/about/tech-stack',
      title: 'Технологии SpecsCore',
      content: '<h1>Технологии SpecsCore</h1>',
      canonical: 'https://specscore.org/ru/about/tech-stack/',
    });
    assert.match(script, /"@type":"AboutPage"/);
    assert.match(script, /"inLanguage":"ru"/);
    assert.match(script, /"item":"https:\/\/specscore\.org\/ru\/"/);
  });

  it('builds TechArticle JSON-LD from the visible heading and description', () => {
    const script = jsonLdScript({
      slug: 'feature-specification',
      title: 'Feature Specification',
      content: '<h1>Feature: Feature</h1><p>A feature is the atomic unit.</p>',
      canonical: 'https://specscore.org/feature-specification',
      description: 'A feature is the atomic unit.',
    });
    assert.match(script, /"@type":"TechArticle"/);
    assert.match(script, /"headline":"Feature: Feature"/);
    assert.match(script, /"description":"A feature is the atomic unit\."/);
    assert.match(script, /"@type":"BreadcrumbList"/);
    assert.match(script, /"name":"SpecsCore"/);
    assert.ok(!script.includes('aggregateRating'));
  });

  it('uses Article for blog posts and includes the visible date', () => {
    const script = jsonLdScript({
      slug: 'blog/what-is-spec-driven-development',
      title: 'What Is Spec-Driven Development?',
      content: '<h1>What Is Spec-Driven Development?</h1>',
      canonical: 'https://specscore.org/blog/what-is-spec-driven-development',
      description: 'Running one AI agent on one task works fine.',
      datePublished: '2026-04-14',
    });
    assert.match(script, /"@type":"Article"/);
    assert.match(script, /"datePublished":"2026-04-14"/);
  });
});

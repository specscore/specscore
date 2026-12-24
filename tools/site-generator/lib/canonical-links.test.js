import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { canonicalizeDomainLinks, canonicalizeBareDomainText } from './canonical-links.js';

describe('canonicalizeDomainLinks', () => {
  it('moves ordinary specscore.md links to specscore.org', () => {
    assert.equal(
      canonicalizeDomainLinks('<a href="https://specscore.md/articles/feature-spec-template/">x</a> [y](http://specscore.md) <a href="http://specscore.md/">z</a>'),
      '<a href="https://specscore.org/articles/feature-spec-template/">x</a> [y](https://specscore.org) <a href="https://specscore.org/">z</a>',
    );
  });

  it('keeps *-specification format identifiers unchanged', () => {
    const input = '<a href="https://specscore.md/feature-specification">https://specscore.md/feature-specification</a> <code>https://specscore.md/decision-specification</code> `https://specscore.md/plan-specification`';
    assert.equal(canonicalizeDomainLinks(input), input);
  });
});

describe('canonicalizeBareDomainText', () => {
  it('rewrites bare prose mentions but not code', () => {
    assert.equal(
      canonicalizeBareDomainText('<p>files on <a href="http://specscore.md">specscore.md</a> and <code>specscore.md</code></p><pre><code>specscore.md</code></pre>'),
      '<p>files on <a href="http://specscore.md">specscore.org</a> and <code>specscore.md</code></p><pre><code>specscore.md</code></pre>',
    );
  });

  it('leaves format identifiers in prose alone', () => {
    const input = '<p>https://specscore.md/rule-specification</p>';
    assert.equal(canonicalizeBareDomainText(input), input);
  });
});

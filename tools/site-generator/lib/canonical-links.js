/**
 * Points ordinary links to the former specscore.md domain at the canonical
 * https://specscore.org domain (decision 0021).
 *
 * Format identifiers of the form `https://specscore.md/<type>-specification`
 * are deliberately left unchanged: the pinned specscore-cli still validates
 * them against specscore.md, and specscore.md 301-redirects to specscore.org.
 *
 * Applied only to published docs HTML pages and their Markdown companions,
 * never to llms-full.txt.
 *
 * @param {string} content - HTML or Markdown output
 * @returns {string}
 */
const FORMAT_ID = /^\/[^/?#]*-specification(?:[/?#]|$)/;

export function canonicalizeDomainLinks(content) {
  // Markdown links and autolinks: [text](https://specscore.md/...)
  let out = content.replace(
    /(\]\()(https?:\/\/(?:www\.)?specscore\.md)([^)\s]*)/g,
    (match, open, _domain, rest) => (FORMAT_ID.test(rest) ? match : `${open}https://specscore.org${rest}`),
  );
  // HTML href/src attributes.
  out = out.replace(
    /((?:href|src)=")(https?:\/\/(?:www\.)?specscore\.md)([^"]*)/g,
    (match, open, _domain, rest) => (FORMAT_ID.test(rest) ? match : `${open}https://specscore.org${rest}`),
  );
  return out;
}

/**
 * Bare mentions of the old domain in prose are linkified by markdown-it to
 * http://specscore.md. Only prose text nodes are touched; code spans and
 * code blocks keep the literal domain they document.
 *
 * @param {string} html
 * @returns {string}
 */
export function canonicalizeBareDomainText(html) {
  return html
    .split(/(<(?:code|pre)\b[\s\S]*?<\/(?:code|pre)>)/)
    .map((part, i) => (i % 2 === 1 ? part : part.replace(/(^|[\s(>])((?:https?:\/\/)?(?:www\.)?)specscore\.md\b(?!\/)/g, '$1$2specscore.org')))
    .join('');
}

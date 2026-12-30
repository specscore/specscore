import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = 'https://specscore.org';
const ORG_ID = `${ORIGIN}/#organization`;
const STUDIO_URL = 'https://specscore.studio/';
const PUBLISHER = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Sneat Co.',
  url: `${ORIGIN}/`,
};
const HOME_URL = /^https:\/\/specscore\.org\/(?:(?:es|de|fr|it|pl|pt-br|ru|tr|uk|ja|zh-cn|zh-tw|ko)\/)?$/;
const COMPARE_PATH = /\/(?:vs\/(?:[^/]+\/)?|spec-driven-development\/tools\/|articles\/(?:[^/]+\/)?|alternatives\/[^/]+\/|what-is-specscore\/)$/;

export function stripTags(html) {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function classList(attrs) {
  const match = attrs.match(/\bclass="([^"]*)"/);
  return match ? match[1].split(/\s+/) : [];
}

function elementByClass(html, tag, className) {
  const re = new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)<\\/${tag}>`, 'gi');
  let match;
  while ((match = re.exec(html))) {
    if (classList(match[1]).includes(className)) return stripTags(match[2]);
  }
  return '';
}

function faqAnswer(html) {
  const withoutMore = String(html).replace(/<a\b[^>]*\bfaq-teaser__more\b[^>]*>[\s\S]*?<\/a>/gi, ' ');
  return stripTags(withoutMore);
}

function faqItems(html) {
  const items = [];
  const patterns = [
    // The class must be on the opening tag. A leading non-FAQ h2 must not
    // swallow the first real question by stretching to the next </h2>.
    /<h2\b[^>]*\bfaq-item__q\b[^>]*>([\s\S]*?)<\/h2>\s*<div\b[^>]*\bfaq-item__a\b[^>]*>([\s\S]*?)<\/div>/gi,
    // Article explainers nest each question under the FAQ section title.
    /<h3\b[^>]*\bfaq-item__q\b[^>]*>([\s\S]*?)<\/h3>\s*<div\b[^>]*\bfaq-item__a\b[^>]*>([\s\S]*?)<\/div>/gi,
    /<summary\b[^>]*\bfaq-teaser__q\b[^>]*>([\s\S]*?)<\/summary>\s*<div\b[^>]*\bfaq-teaser__a\b[^>]*>([\s\S]*?)<\/div>/gi,
    /<p\b[^>]*\bsdd-faq__q\b[^>]*>([\s\S]*?)<\/p>\s*<p\b[^>]*\bsdd-faq__a\b[^>]*>([\s\S]*?)<\/p>/gi,
  ];
  for (const re of patterns) {
    let match;
    while ((match = re.exec(html))) {
      const question = stripTags(match[1]);
      const answer = faqAnswer(match[2]);
      if (question && answer) items.push({ question, answer });
    }
  }
  return items;
}

function githubSameAs(html) {
  const urls = [];
  if (html.includes('https://github.com/specscore/')) urls.push('https://github.com/specscore');
  for (const url of [
    'https://github.com/specscore/specscore',
    'https://github.com/specscore/specscore-cli',
    'https://github.com/specscore/specstudio-skills',
  ]) {
    if (html.includes(url)) urls.push(url);
  }
  return urls;
}

function contentDates(html) {
  const dates = [...html.matchAll(/<time\b[^>]*\bdatetime="(\d{4}-\d{2}-\d{2})"/gi)].map((match) => match[1]);
  if (!dates.length) return {};
  return { datePublished: dates[0], dateModified: dates[dates.length - 1] };
}

function canonicalUrl(html) {
  const match = html.match(/<link\b[^>]*rel="canonical"[^>]*>/i);
  if (!match) return '';
  const href = match[0].match(/\bhref="([^"]+)"/);
  return href ? href[1] : '';
}

function wordmarkUrl(html) {
  const match = html.match(/<a\b[^>]*class="wordmark"[^>]*>/i);
  if (!match) return `${ORIGIN}/`;
  const href = match[0].match(/\bhref="([^"]+)"/);
  if (!href) return `${ORIGIN}/`;
  return new URL(href[1], `${ORIGIN}/`).href;
}

function breadcrumbLink(html) {
  const block = html.match(/<p\b[^>]*class="[^"]*\bhero__breadcrumb\b[^"]*"[^>]*>([\s\S]*?)<\/p>/i);
  if (!block) return null;
  const anchor = block[1].match(/<a\b([^>]*)>([\s\S]*?)<\/a>/i);
  if (!anchor) return null;
  const href = anchor[1].match(/\bhref="([^"]+)"/);
  const name = stripTags(anchor[2]);
  if (!href || !name) return null;
  return { name, url: new URL(href[1], `${ORIGIN}/`).href };
}

function pageLang(html) {
  const match = html.match(/<html\b[^>]*\blang="([^"]+)"/i);
  return match ? match[1] : 'en';
}

/**
 * JSON-LD derived only from text and links present in the HTML.
 * Returns null when the page already has structured data or nothing to add.
 * @param {string} html
 * @returns {string | null} replacement HTML
 */
export function injectHtml(html) {
  if (html.includes('application/ld+json')) return html;
  if (!html.includes('</head>')) return html;

  const url = canonicalUrl(html);
  if (!url) return html;
  const lang = pageLang(html);
  const h1 = elementByClass(html, 'h1', 'hero__headline')
    || elementByClass(html, 'h1', 'faq-hero__headline')
    || elementByClass(html, 'h1', 'sdd-hero__headline')
    || stripTags((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '');
  const heroSub = elementByClass(html, 'p', 'hero__sub');
  const path = new URL(url).pathname;
  const isHome = HOME_URL.test(url);
  const graph = [];

  const sameAs = githubSameAs(html);
  if (isHome) {
    const org = {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Sneat Co.',
      url: `${ORIGIN}/`,
    };
    // Raster logo rendered from favicon.svg: search engines need a PNG of
    // at least 112x112 for the Organization logo.
    org.logo = {
      '@type': 'ImageObject',
      url: `${ORIGIN}/logo-512.png`,
      contentUrl: `${ORIGIN}/logo-512.png`,
      width: 512,
      height: 512,
    };
    if (sameAs.length) org.sameAs = sameAs;
    graph.push(org);
    graph.push({
      '@type': 'WebSite',
      '@id': `${ORIGIN}/#website`,
      name: 'SpecsCore',
      url: `${ORIGIN}/`,
      inLanguage: lang,
      publisher: { '@id': ORG_ID },
    });
  }

  if (isHome && heroSub) {
    const app = {
      '@type': 'SoftwareApplication',
      name: 'SpecsCore',
      applicationCategory: 'DeveloperApplication',
      description: heroSub,
      url,
      inLanguage: lang,
      author: { '@id': ORG_ID },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    };
    if (sameAs.length) app.sameAs = sameAs;
    graph.push(app);

    if (html.includes('https://github.com/specscore/specscore')) {
      const format = {
        '@type': 'SoftwareSourceCode',
        name: 'SpecsCore',
        description: heroSub,
        url,
        codeRepository: 'https://github.com/specscore/specscore',
        license: 'https://github.com/specscore/specscore/blob/main/LICENSE',
        author: { '@id': ORG_ID },
      };
      if (/\bMarkdown\b/.test(html)) format.programmingLanguage = 'Markdown';
      graph.push(format);
    }
    if (html.includes('https://github.com/specscore/specscore-cli')) {
      const cli = {
        '@type': 'SoftwareSourceCode',
        name: 'specscore CLI',
        url: `${ORIGIN}/cli/`,
        codeRepository: 'https://github.com/specscore/specscore-cli',
        license: 'https://github.com/specscore/specscore-cli/blob/main/LICENSE',
        author: { '@id': ORG_ID },
      };
      if (html.includes('Go CLI')) cli.programmingLanguage = 'Go';
      graph.push(cli);
    }
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${STUDIO_URL}#software`,
      name: 'SpecsCore Studio',
      url: STUDIO_URL,
      applicationCategory: 'DeveloperApplication',
      description: 'SpecsCore Studio connects the open SpecsCore format, agent skills for writing specifications, and a browser workspace for browsing specs in GitHub repositories.',
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
    });
  }

  const questions = faqItems(html);
  if (questions.length) {
    graph.push({
      '@type': 'FAQPage',
      url,
      inLanguage: lang,
      mainEntity: questions.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }

  if (!isHome && COMPARE_PATH.test(path) && h1 && heroSub) {
    const guide = path.includes('/spec-driven-development/');
    graph.push({
      '@type': guide ? 'TechArticle' : 'Article',
      headline: h1,
      description: heroSub,
      inLanguage: lang,
      url,
      mainEntityOfPage: url,
      author: { ...PUBLISHER },
      publisher: { ...PUBLISHER },
      ...contentDates(html),
    });
  }

  if (!isHome && h1) {
    const crumbs = [{ name: 'SpecsCore', url: wordmarkUrl(html) }];
    const middle = breadcrumbLink(html);
    if (middle) crumbs.push(middle);
    crumbs.push({ name: h1, url });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    });
  }

  if (graph.length === 0) return html;
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  const script = `<script type="application/ld+json">${json}</script>`;
  return html.replace('</head>', `${script}\n</head>`);
}

async function walkHtml(dir, found = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walkHtml(full, found);
    else if (entry.name.endsWith('.html')) found.push(full);
  }
  return found;
}

export async function injectStructuredData(dir) {
  const root = typeof dir === 'string' ? dir : fileURLToPath(dir);
  const files = await walkHtml(root);
  for (const file of files) {
    const html = await readFile(file, 'utf8');
    const next = injectHtml(html);
    if (next !== html) await writeFile(file, next);
  }
}

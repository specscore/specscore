import { copyFile, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { collectDocsPageUrls, SITEMAP_LOCALES, withHreflang } from './src/lib/sitemap-pages.mjs';
import { injectStructuredData } from './src/lib/structured-data.mjs';
import { writeLlmsFiles } from './src/lib/llms.mjs';

const repoRoot = fileURLToPath(new URL('../..', import.meta.url));
const root = dirname(fileURLToPath(import.meta.url));
const emitScript = join(root, 'scripts/emit-compare-md.ts');
const emitRoundupScript = join(root, 'scripts/emit-roundup-md.ts');
const emitArticlesScript = join(root, 'scripts/emit-articles-md.ts');

function emitMarkdown(script, outDir, label) {
  const dest = outDir instanceof URL ? fileURLToPath(outDir) : String(outDir);
  const result = spawnSync(
    process.execPath,
    ['--experimental-strip-types', script, dest],
    { cwd: root, stdio: 'inherit' },
  );
  if (result.status !== 0) {
    throw new Error(`${label} markdown emit failed`);
  }
}

function emitCompareMarkdown(outDir) {
  emitMarkdown(emitScript, outDir, 'compare');
}

function emitRoundupMarkdown(outDir) {
  emitMarkdown(emitRoundupScript, outDir, 'roundup');
}

function emitArticlesMarkdown(outDir) {
  emitMarkdown(emitArticlesScript, outDir, 'articles');
}

function compareMarkdown() {
  return {
    name: 'compare-markdown',
    hooks: {
      'astro:build:done': ({ dir }) => {
        emitCompareMarkdown(dir);
        emitRoundupMarkdown(dir);
        emitArticlesMarkdown(dir);
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const url = (req.url || '').split('?')[0];
          const compare = /^\/(?:[a-z-]+\/)?vs\/[a-z0-9-]+\.md$/.test(url);
          const roundup = /^\/(?:[a-z-]+\/)?spec-driven-development\/tools\.md$/.test(url);
          const article = /^\/(?:[a-z-]+\/)?articles(?:\/[a-z0-9-]+)?\.md$/.test(url);
          if (!compare && !roundup && !article) return next();
          const script = compare ? emitScript : roundup ? emitRoundupScript : emitArticlesScript;
          const result = spawnSync(
            process.execPath,
            ['--experimental-strip-types', script, '--print', url],
            { cwd: root, encoding: 'utf8' },
          );
          if (result.status !== 0 || !result.stdout) return next();
          res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
          res.end(result.stdout);
        });
      },
    },
  };
}

// Static output by default — no adapter needed for Cloudflare Pages.
// The output is plain static HTML/CSS/JS in `dist/`, which the deploy
// pipeline merges into the parent repo's `public/` folder.

export default defineConfig({
  site: 'https://specscore.org',
  trailingSlash: 'always',
  // Astro's HTML compressor collapses source newlines right before inline tags
  // (<a>, <strong>, <em>, <code>), fusing adjacent words across components.
  compressHTML: false,
  // No `base` — this page is served from the site root.
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: SITEMAP_LOCALES,
      },
      customPages: collectDocsPageUrls(repoRoot),
      serialize: withHreflang,
      filter: (page) => !new URL(page).pathname.split('/').includes('README'),
    }),
    {
      name: 'sitemap-xml',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const out = fileURLToPath(dir);
          // @astrojs/sitemap writes sitemap-0.xml plus a sitemap index.
          // /sitemap.xml is the URL we publish in robots.txt.
          await copyFile(join(out, 'sitemap-0.xml'), join(out, 'sitemap.xml'));
        },
      },
    },
    {
      name: 'structured-data',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await injectStructuredData(dir);
        },
      },
    },
    compareMarkdown(),
    {
      name: 'llms-txt',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await writeLlmsFiles(dir, repoRoot);
        },
      },
    },
    {
      // Route directories keep README.md files per repo policy. Astro treats
      // Markdown in src/pages as pages, so remove their generated HTML routes.
      name: 'exclude-route-readmes',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const out = fileURLToPath(dir);
          for (const locale of ['', 'ru/']) {
            await rm(join(out, `${locale}alternatives/README`), { recursive: true, force: true });
            for (const slug of ['openspec', 'spec-kit', 'kiro', 'tessl', 'bmad-method', 'task-master-ai', 'datarim', 'codespeak']) {
              await rm(join(out, `${locale}alternatives/${slug}/README`), { recursive: true, force: true });
            }
          }
        },
      },
    },
  ],
  build: {
    // Inline tiny CSS — keeps the rendered HTML self-contained for the
    // Cloudflare Pages deploy flow described in the parent repo's
    // WEBSITE-STACK.md.
    inlineStylesheets: 'auto',
  },
});

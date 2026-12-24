import { readFile, writeFile, mkdir, cp, rm, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadConfig } from './lib/load-config.js';
import { rewriteLinks } from './lib/rewrite-links.js';
import { canonicalizeDomainLinks, canonicalizeBareDomainText } from './lib/canonical-links.js';
import { renderMermaidBlocks } from './lib/render-mermaid.js';
import { renderMarkdownToHtml, injectIntoTemplate } from './lib/render-page.js';
import { descriptionFromMarkdown, htmlOutputRelative } from './lib/page-meta.js';
import { writeLlmsFiles } from './lib/build-llms.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');
const OUTPUT = join(ROOT, 'public');

async function build() {
  const config = await loadConfig(new URL('./site-config.json', import.meta.url));
  const template = await readFile(join(__dirname, 'template.html'), 'utf-8');

  // Clean and create output directory
  await rm(OUTPUT, { recursive: true, force: true });
  await mkdir(OUTPUT, { recursive: true });

  // Copy static assets
  await mkdir(join(OUTPUT, 'assets'), { recursive: true });
  await cp(
    join(__dirname, 'assets', 'style.css'),
    join(OUTPUT, 'assets', 'style.css')
  );

  await cp(join(__dirname, 'assets', 'feedback.js'), join(OUTPUT, 'assets', 'feedback.js'));

  // Adopter-facing badge served at https://specscore.org/badge.svg.
  // Referenced from README badges in projects that adopt SpecsCore.
  await cp(
    join(__dirname, 'assets', 'badge.svg'),
    join(OUTPUT, 'badge.svg')
  );

  // Auto-generated-directory notice for AI agents and humans who land
  // in `public/` and might be tempted to edit it directly. Excluded from
  // the deployed site by the trailing `rm` in tools/cf-build.sh.
  await cp(
    join(__dirname, 'public-readme.md'),
    join(OUTPUT, 'README.md')
  );

  // CLI installer scripts — served at /install/get-cli (sh) and
  // /install/get-cli.ps1 (PowerShell). Old paths /get-cli and /get-cli.ps1
  // are 301-redirected to the canonical URLs via _redirects.
  //
  // Source of truth: synchestra-io/specscore-cli/scripts/install.{sh,ps1}.
  // Override the ref via SPECSCORE_CLI_REF (defaults to `main`) if the upstream
  // installer is broken and you need to pin to a known-good revision.
  {
    const cliRef = process.env.SPECSCORE_CLI_REF || 'main';
    const baseUrl = `https://raw.githubusercontent.com/synchestra-io/specscore-cli/${cliRef}/scripts`;

    const installers = [
      { src: 'install.sh',  out: 'install/get-cli',     mode: 0o755 },
      { src: 'install.ps1', out: 'install/get-cli.ps1', mode: 0o644 },
    ];

    await mkdir(join(OUTPUT, 'install'), { recursive: true });

    for (const { src, out, mode } of installers) {
      const url = `${baseUrl}/${src}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Failed to fetch ${src} from ${url}: ${res.status} ${res.statusText}`);
      }
      const body = await res.text();
      await writeFile(join(OUTPUT, out), body, { mode });
      console.log(`  ${out} (fetched from specscore-cli@${cliRef})`);
    }
  }

  console.log(`Building ${config.pages.length} pages...`);

  for (const page of config.pages) {
    if (!page.source) continue;  // blog index — built separately

    // Landing page: inject hand-crafted HTML instead of rendering markdown
    if (page.slug === 'index') {
      const landingContent = await readFile(join(__dirname, 'landing.html'), 'utf-8');
      const htmlPage = injectIntoTemplate(template, {
        title: page.title,
        content: landingContent,
        slug: page.slug,
        sidebarGroups: config.sidebarGroups,
        eyebrow: '',
        showViewMarkdown: false,
      });
      await writeFile(join(OUTPUT, 'index.html'), htmlPage, 'utf-8');
      console.log('  index.html (landing)');
      continue;
    }

    const sourcePath = join(ROOT, page.source);
    const rawMarkdown = await readFile(sourcePath, 'utf-8');

    // 1. Rewrite links for HTML output
    const htmlMarkdown = rewriteLinks(rawMarkdown, page.source, config.sourceToSlug, 'html');

    // 2. Convert ```mermaid``` fences to <pre class="mermaid"> (client-side rendered)
    const { markdown: mermaidRendered, hasMermaid } = renderMermaidBlocks(htmlMarkdown);

    // 3. Render markdown to HTML
    const renderedContent = canonicalizeDomainLinks(canonicalizeBareDomainText(renderMarkdownToHtml(mermaidRendered)));
    const htmlContent = page.slug.endsWith('about/tech-stack')
      ? `<nav aria-label="Breadcrumb"><a href="/${page.locale === 'en' ? '' : `${page.locale}/`}">SpecsCore</a> / ${page.title}</nav>\n${renderedContent}`
      : renderedContent;

    // 4. Inject into template (Mermaid script loaded only on pages with diagrams)
    const htmlPage = injectIntoTemplate(template, {
      title: page.title,
      content: htmlContent,
      slug: page.slug,
      locale: page.locale || 'en',
      sidebarGroups: config.sidebarGroups,
      eyebrow: page.navGroup || '',
      hasMermaid,
      description: descriptionFromMarkdown(rawMarkdown),
    });

    // 5. Write HTML file. /docs is a directory index so the public URL keeps
    // its trailing slash, matching the Astro pages.
    const htmlFile = join(OUTPUT, htmlOutputRelative(page.slug));
    await mkdir(dirname(htmlFile), { recursive: true });
    await writeFile(htmlFile, htmlPage, 'utf-8');

    // 6. Rewrite links for markdown output and write .md file
    const mdContent = canonicalizeDomainLinks(rewriteLinks(rawMarkdown, page.source, config.sourceToSlug, 'md'));
    const mdFile = join(OUTPUT, `${page.slug}.md`);
    await mkdir(dirname(mdFile), { recursive: true });
    await writeFile(mdFile, mdContent, 'utf-8');

    console.log(`  ${htmlOutputRelative(page.slug)} + ${page.slug}.md`);
  }

  // --- New-artefact template gallery (/new/) ---
  // Raw, ready-to-fill skeletons for each SpecsCore artefact type. Sources
  // live in `new/` at the repo root (outside `spec/`, so `specscore spec lint`
  // does not dispatch them as real artefacts) and are published verbatim at
  // /new/<type>.md, with a browsable index at /new/.
  const newDir = join(ROOT, 'new');
  let templateFiles = [];
  try {
    templateFiles = (await readdir(newDir)).filter(f => f.endsWith('.md')).sort();
  } catch {
    // new/ directory doesn't exist yet — skip
  }

  let schemaFiles = [];
  try {
    schemaFiles = (await readdir(newDir)).filter(f => f.endsWith('.schema.json')).sort();
  } catch {
    // new/ directory doesn't exist yet — skip
  }

  if (templateFiles.length > 0 || schemaFiles.length > 0) {
    await mkdir(join(OUTPUT, 'new'), { recursive: true });

    const entries = [];
    for (const file of templateFiles) {
      const body = await readFile(join(newDir, file), 'utf-8');
      // Published byte-for-byte: the file IS the template.
      await writeFile(join(OUTPUT, 'new', file), body, 'utf-8');
      entries.push({ type: file.replace(/\.md$/, ''), file });
      console.log(`  new/${file}`);
    }

    const schemaEntries = schemaFiles.map(file => ({
      type: file.replace(/\.schema\.json$/, ''),
      file,
    }));
    const listItems = entries.map(e =>
      `<li><a href="/new/${e.file}"><code>/new/${e.file}</code></a> — ${e.type} template</li>`
    ).concat(schemaEntries.map(e =>
      `<li><a href="/new/${e.file}"><code>/new/${e.file}</code></a> — ${e.type} JSON Schema</li>`
    )).join('\n');
    const indexContent = `<h1>New-Artefact Templates</h1>
<p>Blank, ready-to-fill skeletons for each SpecsCore artefact type. Each link returns the raw Markdown you start a new artefact from — copy it, fill the prompts, and save it to its canonical path in your spec tree.</p>
<ul>
${listItems}
</ul>`;
    const indexPage = injectIntoTemplate(template, {
      title: 'New-Artefact Templates',
      content: indexContent,
      slug: 'new',
      sidebarGroups: config.sidebarGroups,
      eyebrow: '',
      showViewMarkdown: false,
    });
    await writeFile(join(OUTPUT, htmlOutputRelative('new')), indexPage, 'utf-8');
    console.log('  new/index.html (index)');

    // Machine-readable contracts are published verbatim and in sorted order so
    // clients and CLI implementations consume the same bytes as the specs.
    for (const file of schemaFiles) {
      await cp(join(newDir, file), join(OUTPUT, 'new', file));
      console.log(`  new/${file}`);
    }
  }

  // --- Blog ---
  const { parseBlogPost, buildBlogIndex } = await import('./lib/build-blog.js');

  const blogDir = join(ROOT, 'blog');
  let blogFiles = [];
  try {
    blogFiles = (await readdir(blogDir)).filter(f => f.endsWith('.md') && f !== 'README.md').sort();
  } catch {
    // blog/ directory doesn't exist yet — skip
  }

  if (blogFiles.length > 0) {
    const blogPostTemplate = await readFile(join(__dirname, 'blog-post.html'), 'utf-8');
    const blogIndexTemplate = await readFile(join(__dirname, 'blog-index.html'), 'utf-8');

    const posts = [];
    for (const file of blogFiles) {
      const raw = await readFile(join(blogDir, file), 'utf-8');
      const post = parseBlogPost(raw, file);
      posts.push(post);

      // Render individual post
      const htmlContent = renderMarkdownToHtml(post.body);
      const postContent = blogPostTemplate
        .replace('{{postDate}}', post.date)
        .replace('{{content}}', htmlContent);

      const htmlPage = injectIntoTemplate(template, {
        title: post.title,
        content: postContent,
        slug: post.slug,
        sidebarGroups: config.sidebarGroups,
        eyebrow: 'Blog',
        description: descriptionFromMarkdown(post.body),
        datePublished: post.date,
      });

      const postFile = join(OUTPUT, htmlOutputRelative(post.slug));
      await mkdir(dirname(postFile), { recursive: true });
      await writeFile(postFile, htmlPage, 'utf-8');
      console.log(`  ${post.slug}.html (blog)`);
    }

    // Render blog index
    const sorted = buildBlogIndex(posts);
    const blogEntries = sorted.map(p =>
      `<li>
        <a href="/${p.slug}">${p.title}</a>
        <span class="blog-entry-date">${p.date}</span>
        ${p.description ? `<div class="blog-entry-desc">${p.description}</div>` : ''}
      </li>`
    ).join('\n');

    const indexContent = blogIndexTemplate.replace('{{blogEntries}}', blogEntries);
    const blogIndexPage = injectIntoTemplate(template, {
      title: 'Blog',
      content: indexContent,
      slug: 'blog',
      sidebarGroups: config.sidebarGroups,
      eyebrow: '',
      showViewMarkdown: false,
    });
    await writeFile(join(OUTPUT, htmlOutputRelative('blog')), blogIndexPage, 'utf-8');
    console.log('  blog/index.html (index)');
  }

  // --- llms.txt + llms-full.txt for AI agents ---
  await writeLlmsFiles(config, OUTPUT, ROOT);
  console.log('  llms.txt + llms-full.txt');

  // Cloudflare Pages config (_headers, _redirects) is intentionally NOT
  // copied into public/. CF Pages builds from sources and is responsible
  // for placing those files at its own publish-dir root.

  console.log(`\nDone. Output: ${OUTPUT}`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});

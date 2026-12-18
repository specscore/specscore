import { deliveryMarkdown, deliveryRoute, deliverySlug } from '../src/content/articles/delivery.ts';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { langs, localeHref, type LangCode } from '../src/lib/languages.ts';
import {
  acceptanceArticleMdHref,
  acceptanceSlug,
  articlesIndexMdHref,
  bmadSlug,
  specKitArticleMdHref,
  specKitSlug,
  taskMasterArticleMdHref,
  taskMasterSlug,
  tesslArticleMdHref,
  tesslSlug,
  codeSpeakArticleMdHref,
  codeSpeakSlug,
  kiroSlug,
  openSpecSlug,
  driftArticleMdHref,
  driftSlug,
  earsArticleMdHref,
  earsSlug,
  agentsArticleMdHref,
  agentsSlug,
  lintArticleMdHref,
  lintSlug,
  manageArticleMdHref,
  manageSlug,
  templateArticleMdHref,
  templateSlug,
} from '../src/content/articles/facts.ts';
import { acceptanceCopy, agentsCopy, bmadCopy, codeSpeakCopy, driftCopy, earsCopy, indexCopy, kiroCopy, lintCopy, manageCopy, openSpecCopy, specKitCopy, taskMasterCopy, templateCopy, tesslCopy } from '../src/content/articles/pages.ts';
import { renderAcceptanceMarkdown, renderAgentsMarkdown, renderBmadMarkdown, renderCodeSpeakMarkdown, renderDriftMarkdown, renderEarsMarkdown, renderIndexMarkdown, renderKiroMarkdown, renderLintMarkdown, renderManageMarkdown, renderOpenSpecMarkdown, renderSpecKitMarkdown, renderTaskMasterMarkdown, renderTemplateMarkdown, renderTesslMarkdown } from '../src/content/articles/render-md.ts';

function markdownFor(locale: LangCode, slug: string | undefined): string | undefined {
  if (slug === deliverySlug) return deliveryMarkdown(locale);
  if (slug === undefined) {
    const canonical = `https://specscore.org${localeHref(locale, '/articles/')}`;
    return renderIndexMarkdown(indexCopy(locale), locale, canonical);
  }
  if (slug === earsSlug) {
    const canonical = `https://specscore.org${localeHref(locale, '/articles/ears-requirements/')}`;
    return renderEarsMarkdown(earsCopy(locale), locale, canonical);
  }
  if (slug === acceptanceSlug) {
    const canonical = `https://specscore.org${localeHref(locale, '/articles/acceptance-criteria/')}`;
    return renderAcceptanceMarkdown(acceptanceCopy(locale), locale, canonical);
  }
  if (slug === lintSlug) {
    const canonical = `https://specscore.org${localeHref(locale, '/articles/lint-specs-in-ci/')}`;
    return renderLintMarkdown(lintCopy(locale), locale, canonical);
  }
  if (slug === templateSlug) {
    const canonical = `https://specscore.org${localeHref(locale, '/articles/feature-spec-template/')}`;
    return renderTemplateMarkdown(templateCopy(locale), locale, canonical);
  }
  if (slug === agentsSlug) {
    const canonical = `https://specscore.org${localeHref(locale, '/articles/claude-code-specs/')}`;
    return renderAgentsMarkdown(agentsCopy(locale), locale, canonical);
  }
  if (slug === bmadSlug) {
    if (locale !== 'en' && locale !== 'ru') return undefined;
    const canonical = `https://specscore.org${localeHref(locale, '/articles/bmad-method/')}`;
    return renderBmadMarkdown(bmadCopy(locale), canonical, locale);
  }
  if (slug === specKitSlug) {
    if (locale !== 'en') return undefined;
    return renderSpecKitMarkdown(specKitCopy(), 'https://specscore.org/articles/spec-kit/');
  }
  if (slug === taskMasterSlug) {
    if (locale !== 'en') return undefined;
    return renderTaskMasterMarkdown(taskMasterCopy(), 'https://specscore.org/articles/task-master-ai/');
  }
  if (slug === tesslSlug) {
    if (locale !== 'en') return undefined;
    return renderTesslMarkdown(tesslCopy(), 'https://specscore.org/articles/tessl/');
  }
  if (slug === codeSpeakSlug) {
    if (locale !== 'en') return undefined;
    return renderCodeSpeakMarkdown(codeSpeakCopy(), 'https://specscore.org/articles/codespeak/');
  }
  if (slug === openSpecSlug) {
    if (locale !== 'en' && locale !== 'ru' && locale !== 'pl') return undefined;
    const canonical = `https://specscore.org${localeHref(locale, '/articles/openspec/')}`;
    return renderOpenSpecMarkdown(openSpecCopy(locale), canonical, locale);
  }
  if (slug === kiroSlug) {
    if (locale !== 'en' && locale !== 'ru' && locale !== 'pl') return undefined;
    const canonical = `https://specscore.org${localeHref(locale, '/articles/kiro/')}`;
    return renderKiroMarkdown(kiroCopy(locale), canonical, locale);
  }
  if (slug === driftSlug) {
    if (locale !== 'en') return undefined;
    return renderDriftMarkdown(driftCopy(), 'https://specscore.org/articles/spec-drift/');
  }
  if (slug === manageSlug) {
    const canonical = `https://specscore.org${localeHref(locale, '/articles/spec-management/')}`;
    return renderManageMarkdown(manageCopy(locale), locale, canonical);
  }
  return undefined;
}

const printUrl = process.argv[2] === '--print' ? process.argv[3] : undefined;

function fromUrl(url: string): { locale: LangCode; slug: string | undefined } | undefined {
  const match = url.match(/^\/(?:([a-z-]+)\/)?articles(?:\/([a-z0-9-]+))?\.md$/);
  if (!match) return undefined;
  const locale = (match[1] ?? 'en') as LangCode;
  if (match[1] && !langs.some((lang) => lang.code === locale)) return undefined;
  return { locale, slug: match[2] };
}

if (printUrl) {
  const parsed = fromUrl(printUrl);
  if (!parsed) process.exit(1);
  const body = markdownFor(parsed.locale, parsed.slug);
  if (!body) process.exit(1);
  process.stdout.write(body);
} else {
  const outDir = process.argv[2];
  if (!outDir) {
    console.error('usage: emit-articles-md.ts <outDir> | --print <url>');
    process.exit(1);
  }
  for (const lang of langs) {
    const files: [string, string | undefined][] = [
      [articlesIndexMdHref(lang.code), undefined],
      [localeHref(lang.code, deliveryRoute.replace(/\/$/, '.md')), deliverySlug],
      [acceptanceArticleMdHref(lang.code), acceptanceSlug],
      [earsArticleMdHref(lang.code), earsSlug],
      [lintArticleMdHref(lang.code), lintSlug],
      [templateArticleMdHref(lang.code), templateSlug],
      [agentsArticleMdHref(lang.code), agentsSlug],
      [manageArticleMdHref(lang.code), manageSlug],
      ...(lang.code === 'en' ? [[specKitArticleMdHref, specKitSlug] as [string, string], [taskMasterArticleMdHref, taskMasterSlug] as [string, string], [tesslArticleMdHref, tesslSlug] as [string, string], [codeSpeakArticleMdHref, codeSpeakSlug] as [string, string], [driftArticleMdHref, driftSlug] as [string, string]] : []),
      ...((lang.code === 'en' || lang.code === 'ru') ? [[localeHref(lang.code, '/articles/bmad-method.md'), bmadSlug] as [string, string]] : []),
      ...((lang.code === 'en' || lang.code === 'ru' || lang.code === 'pl') ? [[localeHref(lang.code, '/articles/openspec.md'), openSpecSlug] as [string, string]] : []),
      ...((lang.code === 'en' || lang.code === 'ru' || lang.code === 'pl') ? [[localeHref(lang.code, '/articles/kiro.md'), kiroSlug] as [string, string]] : []),
    ];
    for (const [relHref, slug] of files) {
      const body = markdownFor(lang.code, slug);
      if (!body) continue;
      const dest = join(outDir, relHref.replace(/^\//, ''));
      await mkdir(dirname(dest), { recursive: true });
      await writeFile(dest, body);
    }
  }
}

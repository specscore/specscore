import type { LangCode } from '../../lib/languages.ts';
import { localeHref } from '../../lib/languages.ts';
import {
  checklistExample,
  featureReadme,
  featuresIndex,
  gwtExample,
  inlineAc,
  localizedPrefixes,
  rehearseExample,
  repoConfig,
  scenarioExample,
  specReadme,
  thinAc,
  dogfoodLintSteps,
  manageDogfoodLintSteps,
  lintCleanOutput,
  lintFailureOutput,
  agentSetupCommand,
  agentSetupPaths,
  planReadme,
  taskReadme,
} from './facts.ts';
import { acceptanceSourcesFor, agentsSourcesFor, earsSourcesFor, lintSourcesFor, manageSourcesFor, patternsFor, templateSourcesFor } from './pages.ts';
import type { AcceptanceArticleCopy, AgentsArticleCopy, Block, BmadArticleCopy,
  CodeSpeakArticleCopy, DriftArticleCopy, KiroArticleCopy, OpenSpecArticleCopy, SpecKitArticleCopy, TaskMasterArticleCopy, TesslArticleCopy, EarsArticleCopy, IndexCopy, Inline, LintArticleCopy, ManageArticleCopy, TemplateArticleCopy } from './types.ts';

function isLanding(href: string): boolean {
  return localizedPrefixes.some((prefix) => href === prefix || href.startsWith(prefix));
}

function abs(href: string, locale: LangCode): string {
  if (href.startsWith('/') && !href.startsWith('//')) {
    const path = isLanding(href) ? localeHref(locale, href) : href;
    return `https://specscore.org${path}`;
  }
  return href;
}

function linked(href: string, locale: LangCode): string {
  if (href.startsWith('/') && !href.startsWith('//')) return abs(href, locale);
  return href;
}

function inlineToMd(part: Inline, locale: LangCode): string {
  if (typeof part === 'string') return part;
  if ('c' in part) return `\`${part.c}\``;
  if ('s' in part) return `**${part.s}**`;
  if ('e' in part) return `*${part.e}*`;
  return `[${part.a}](${abs(part.href, locale)})`;
}

function block(parts: Block, locale: LangCode): string {
  return parts.map((part) => inlineToMd(part, locale)).join('').replace(/[ \t]+\n/g, '\n').replace(/[ \t]{2,}/g, ' ').trim();
}

function fence(lang: string, text: string): string {
  const body = text.replace(/\n$/, '');
  const tick = body.includes('```') ? '~~~~' : '```';
  return [tick + lang, body, tick].join('\n');
}

export function renderEarsMarkdown(copy: EarsArticleCopy, locale: LangCode, canonical: string): string {
  const lines: string[] = [
    `# ${copy.h1}`,
    '',
    `Canonical: ${canonical}`,
    '',
    copy.updated,
    '',
    block(copy.hero, locale),
    '',
    `## ${copy.originTitle}`,
    '',
  ];
  for (const paragraph of copy.origin) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.patternsTitle}`, '');
  for (const paragraph of copy.patternsIntro) lines.push(block(paragraph, locale), '');
  for (const pattern of patternsFor(copy)) {
    lines.push(
      `### ${pattern.name}`,
      '',
      `\`${pattern.form}\``,
      '',
      block(pattern.body, locale),
      '',
      `**${copy.exampleLabel}:** ${pattern.example}`,
      '',
    );
  }

  lines.push(`## ${copy.mistakesTitle}`, '');
  for (const mistake of copy.mistakes) {
    lines.push(`### ${mistake.title}`, '', block(mistake.body, locale), '');
  }

  lines.push(`## ${copy.kiroTitle}`, '');
  for (const paragraph of copy.kiro) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.mapTitle}`, '');
  for (const paragraph of copy.map) lines.push(block(paragraph, locale), '');
  lines.push(
    `### ${copy.featureCaption}`,
    '',
    fence('markdown', featureReadme),
    '',
    `### ${copy.indexCaption}`,
    '',
    fence('markdown', featuresIndex),
    '',
    `### ${copy.specReadmeCaption}`,
    '',
    fence('markdown', specReadme),
    '',
    `### ${copy.configCaption}`,
    '',
    fence('yaml', repoConfig),
    '',
  );
  for (const paragraph of copy.mapAfter) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');

  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of earsSourcesFor(copy)) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}

export function renderAcceptanceMarkdown(copy: AcceptanceArticleCopy, locale: LangCode, canonical: string): string {
  const lines: string[] = [
    `# ${copy.h1}`,
    '',
    `Canonical: ${canonical}`,
    '',
    copy.updated,
    '',
    block(copy.hero, locale),
    '',
    `## ${copy.whatTitle}`,
    '',
  ];
  for (const paragraph of copy.what) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.verifiableTitle}`, '');
  for (const paragraph of copy.verifiable) lines.push(block(paragraph, locale), '');
  for (const check of copy.checks) {
    lines.push(`### ${check.title}`, '', block(check.body, locale), '');
  }

  lines.push(`## ${copy.formatsTitle}`, '');
  for (const paragraph of copy.formatsIntro) lines.push(block(paragraph, locale), '');
  lines.push(`### ${copy.gwtCaption}`, '', fence('gherkin', gwtExample), '');
  lines.push(`### ${copy.checklistCaption}`, '', fence('markdown', checklistExample), '');
  for (const paragraph of copy.formatsAfter) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.earsTitle}`, '');
  for (const paragraph of copy.ears) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.examplesTitle}`, '');
  for (const pair of copy.pairs) {
    lines.push(
      `### ${pair.title}`,
      '',
      `**${copy.badLabel}**`,
      '',
      fence('text', pair.bad),
      '',
      `**${copy.goodLabel}**`,
      '',
      fence('text', pair.good),
      '',
      block(pair.why, locale),
      '',
    );
  }

  lines.push(`## ${copy.specscoreTitle}`, '');
  for (const paragraph of copy.specscore) lines.push(block(paragraph, locale), '');
  lines.push(
    `### ${copy.inlineCaption}`,
    '',
    fence('markdown', inlineAc),
    '',
    `### ${copy.thinCaption}`,
    '',
    fence('markdown', thinAc),
    '',
    `### ${copy.scenarioCaption}`,
    '',
    fence('markdown', scenarioExample),
    '',
    `### ${copy.rehearseCaption}`,
    '',
    fence('markdown', rehearseExample),
    '',
  );
  for (const paragraph of copy.specscoreAfter) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');

  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of acceptanceSourcesFor(copy)) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}

export function renderLintMarkdown(copy: LintArticleCopy, locale: LangCode, canonical: string): string {
  const lines: string[] = [
    `# ${copy.h1}`,
    '',
    `Canonical: ${canonical}`,
    '',
    copy.updated,
    '',
    block(copy.hero, locale),
    '',
    `## ${copy.whatTitle}`,
    '',
  ];
  for (const paragraph of copy.what) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.checksTitle}`, '');
  for (const paragraph of copy.checksIntro) lines.push(block(paragraph, locale), '');
  for (const check of copy.checks) {
    lines.push(`### ${check.title}`, '', block(check.body, locale), '');
  }

  lines.push(`## ${copy.ciTitle}`, '');
  for (const paragraph of copy.ci) lines.push(block(paragraph, locale), '');
  lines.push(`### ${copy.workflowCaption}`, '', fence('yaml', dogfoodLintSteps), '');
  lines.push(`### ${copy.outputCaption}`, '', fence('text', lintFailureOutput), '');
  lines.push(`### ${copy.cleanCaption}`, '', fence('text', lintCleanOutput), '');
  for (const paragraph of copy.ciAfter) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.compareTitle}`, '');
  for (const paragraph of copy.compare) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');

  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of lintSourcesFor(copy)) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}

export function renderTemplateMarkdown(copy: TemplateArticleCopy, locale: LangCode, canonical: string): string {
  const lines: string[] = [
    `# ${copy.h1}`,
    '',
    `Canonical: ${canonical}`,
    '',
    copy.updated,
    '',
    block(copy.hero, locale),
    '',
    `## ${copy.whatTitle}`,
    '',
  ];
  for (const paragraph of copy.what) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.featureTitle}`, '');
  for (const paragraph of copy.feature) lines.push(block(paragraph, locale), '');
  lines.push(`### ${copy.featureCaption}`, '', fence('markdown', featureReadme), '');
  lines.push(`### ${copy.indexCaption}`, '', fence('markdown', featuresIndex), '');
  lines.push(`### ${copy.specCaption}`, '', fence('markdown', specReadme), '');
  lines.push(`### ${copy.configCaption}`, '', fence('yaml', repoConfig), '');
  for (const paragraph of copy.featureAfter) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.traceTitle}`, '');
  for (const paragraph of copy.traceIntro) lines.push(block(paragraph, locale), '');
  for (const item of copy.trace) lines.push(`### ${item.title}`, '', block(item.body, locale), '');
  lines.push(`### ${copy.scenarioCaption}`, '', fence('markdown', scenarioExample), '');
  for (const paragraph of copy.traceAfter) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.planTitle}`, '');
  for (const paragraph of copy.plan) lines.push(block(paragraph, locale), '');
  lines.push(`### ${copy.planCaption}`, '', fence('markdown', planReadme), '');
  lines.push(`### ${copy.taskCaption}`, '', fence('markdown', taskReadme), '');
  for (const paragraph of copy.planAfter) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.ciTitle}`, '');
  for (const paragraph of copy.ci) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.claudeTitle}`, '');
  for (const paragraph of copy.claude) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');

  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of templateSourcesFor(copy)) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}

export function renderAgentsMarkdown(copy: AgentsArticleCopy, locale: LangCode, canonical: string): string {
  const lines: string[] = [
    `# ${copy.h1}`,
    '',
    `Canonical: ${canonical}`,
    '',
    copy.updated,
    '',
    block(copy.hero, locale),
    '',
    `## ${copy.splitTitle}`,
    '',
  ];
  for (const paragraph of copy.split) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.setupTitle}`, '');
  for (const paragraph of copy.setup) lines.push(block(paragraph, locale), '');
  lines.push(`### ${copy.commandCaption}`, '', fence('text', agentSetupCommand), '');
  lines.push(`### ${copy.pathsCaption}`, '', fence('text', agentSetupPaths), '');
  for (const paragraph of copy.setupAfter) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.loopTitle}`, '');
  for (const paragraph of copy.loopIntro) lines.push(block(paragraph, locale), '');
  for (const step of copy.steps) lines.push(`### ${step.title}`, '', block(step.body, locale), '');

  lines.push(`## ${copy.skillsTitle}`, '');
  for (const paragraph of copy.skills) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.ciTitle}`, '');
  for (const paragraph of copy.ci) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');

  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of agentsSourcesFor(copy)) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}

export function renderManageMarkdown(copy: ManageArticleCopy, locale: LangCode, canonical: string): string {
  const lines: string[] = [
    `# ${copy.h1}`,
    '',
    `Canonical: ${canonical}`,
    '',
    copy.updated,
    '',
  ];
  for (const paragraph of copy.hero) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.whatTitle}`, '');
  for (const paragraph of copy.what) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.howTitle}`, '');
  for (const paragraph of copy.how) lines.push(block(paragraph, locale), '');
  copy.howSteps.forEach((step, index) => {
    lines.push(`${index + 1}. **${step.title}.** ${block(step.body, locale)}`);
  });
  lines.push('');
  if (copy.howSample) {
    lines.push(`### ${copy.howSampleCaption ?? 'Feature file'}`, '', fence('markdown', copy.howSample), '');
  }
  for (const paragraph of copy.howAfter ?? []) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.storeTitle}`, '');
  for (const paragraph of copy.store) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.versionTitle}`, '');
  for (const paragraph of copy.version) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.reviewTitle}`, '');
  for (const paragraph of copy.review) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.currentTitle}`, '');
  for (const paragraph of copy.current) lines.push(block(paragraph, locale), '');
  lines.push(`### ${copy.workflowCaption}`, '', fence('yaml', locale === 'en' || locale === 'de' ? manageDogfoodLintSteps : dogfoodLintSteps), '');
  for (const paragraph of copy.currentAfter) lines.push(block(paragraph, locale), '');

  if (copy.lookForTitle && copy.lookFor) {
    lines.push(`## ${copy.lookForTitle}`, '');
    for (const paragraph of copy.lookForIntro ?? []) lines.push(block(paragraph, locale), '');
    for (const item of copy.lookFor) {
      lines.push(`- **${item.title}.** ${block(item.body, locale)}`);
    }
    lines.push('');
    for (const paragraph of copy.lookForAfter ?? []) lines.push(block(paragraph, locale), '');
  }

  lines.push(`## ${copy.toolsTitle}`, '');
  for (const paragraph of copy.toolsIntro) lines.push(block(paragraph, locale), '');
  lines.push(
    `| ${copy.colTool} | ${copy.colStore} | ${copy.colVersion} | ${copy.colReview} | ${copy.colCheck} |`,
    '| --- | --- | --- | --- | --- |',
  );
  for (const row of copy.toolRows) {
    const cell = (parts: Block) => block(parts, locale).replace(/\|/g, '\\|').replace(/\n/g, ' ');
    lines.push(`| ${cell(row.name)} | ${cell(row.store)} | ${cell(row.version)} | ${cell(row.review)} | ${cell(row.check)} |`);
  }
  lines.push('');
  for (const paragraph of copy.toolsAfter) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.compareTitle}`, '');
  for (const paragraph of copy.compare) lines.push(block(paragraph, locale), '');

  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');

  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of manageSourcesFor(copy)) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}

export function renderBmadMarkdown(copy: BmadArticleCopy, canonical: string, locale: LangCode = 'en'): string {
  const lines: string[] = [`# ${copy.h1}`, '', `Canonical: ${canonical}`, ''];
  if (copy.publishedDate && copy.publishedDate !== copy.updatedDate) {
    lines.push(`${locale === 'ru' ? 'Опубликовано' : 'Published'}: ${copy.publishedDate}`, '');
  }
  lines.push(copy.updated, '', block(copy.hero, locale), '');
  if (copy.glance) {
    lines.push(`## ${copy.glance.title}`, '');
    lines.push('| | |', '| --- | --- |');
    for (const row of copy.glance.rows) {
      const cell = block(row.value, locale).replace(/\|/g, '\\|').replace(/\n/g, ' ');
      lines.push(`| ${row.label} | ${cell} |`);
    }
    lines.push('');
  }
  for (const section of copy.sections) {
    lines.push(`## ${section.title}`, '');
    for (const paragraph of section.paragraphs) lines.push(block(paragraph, locale), '');
    if (section.table) {
      if (section.table.caption) lines.push(section.table.caption, '');
      lines.push(`| ${section.table.headers.join(' | ')} |`);
      lines.push(`| ${section.table.headers.map(() => '---').join(' | ')} |`);
      for (const row of section.table.rows) {
        const cells = row.map((cell) => block(cell, locale).replace(/\|/g, '\\|').replace(/\n/g, ' '));
        lines.push(`| ${cells.join(' | ')} |`);
      }
      lines.push('');
    }
    for (const subsection of section.subsections ?? []) {
      lines.push(`### ${subsection.title}`, '');
      for (const paragraph of subsection.paragraphs) lines.push(block(paragraph, locale), '');
    }
  }
  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');
  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of copy.sources) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}

export function renderTaskMasterMarkdown(copy: TaskMasterArticleCopy, canonical: string): string {
  return renderBmadMarkdown(copy, canonical);
}

export function renderTesslMarkdown(copy: TesslArticleCopy, canonical: string): string {
  return renderBmadMarkdown(copy, canonical);
}

export function renderCodeSpeakMarkdown(copy: CodeSpeakArticleCopy, canonical: string): string {
  return renderBmadMarkdown(copy, canonical);
}

export function renderKiroMarkdown(copy: KiroArticleCopy, canonical: string, locale: LangCode): string {
  if (!copy.glance) return renderOpenSpecMarkdown(copy, canonical, locale);
  const lines: string[] = [`# ${copy.h1}`, '', `Canonical: ${canonical}`, '', copy.updated, '', block(copy.hero, locale), ''];
  lines.push(`## ${copy.glance.title}`, '', '| | |', '| --- | --- |');
  for (const row of copy.glance.rows) {
    const cell = block(row.value, locale).replace(/\|/g, '\\|').replace(/\n/g, ' ');
    lines.push(`| ${row.label} | ${cell} |`);
  }
  lines.push('');
  for (const section of copy.sections) {
    lines.push(`## ${section.title}`, '');
    for (const paragraph of section.paragraphs) lines.push(block(paragraph, locale), '');
  }
  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');
  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of copy.sources) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}

export function renderOpenSpecMarkdown(copy: OpenSpecArticleCopy, canonical: string, locale: LangCode): string {
  const lines: string[] = [`# ${copy.h1}`, '', `Canonical: ${canonical}`, '', copy.updated, '', block(copy.hero, locale), ''];
  if (copy.tocTitle) {
    lines.push(`## ${copy.tocTitle}`, '');
    for (const section of copy.sections) lines.push(`- [${section.title}](#${section.id})`);
    lines.push('');
  }
  for (const section of copy.sections) {
    lines.push(`## ${section.title}`, '');
    for (const paragraph of section.paragraphs) lines.push(block(paragraph, locale), '');
  }
  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');
  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of copy.sources) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}

export function renderDriftMarkdown(copy: DriftArticleCopy, canonical: string): string {
  const locale: LangCode = 'en';
  const lines: string[] = [`# ${copy.h1}`, '', `Canonical: ${canonical}`, '', copy.updated, '', block(copy.hero, locale), ''];
  for (const section of copy.sections) {
    lines.push(`## ${section.title}`, '');
    for (const paragraph of section.paragraphs) lines.push(block(paragraph, locale), '');
    if (section.items?.length) {
      section.items.forEach((item, index) => {
        lines.push(`${index + 1}. ${block(item, locale)}`);
      });
      lines.push('');
    }
  }
  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');
  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of copy.sources) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}

export function renderIndexMarkdown(copy: IndexCopy, locale: LangCode, canonical: string): string {
  const lines = [
    `# ${copy.h1}`,
    '',
    `Canonical: ${canonical}`,
    '',
    block(copy.hero, locale),
    '',
    `## ${copy.listLabel}`,
    '',
  ];
  for (const article of copy.articles) {
    lines.push(`- [${article.title}](${abs(article.href, locale)})`, '', article.summary, '');
  }
  return lines.join('\n');
}

export function renderSpecKitMarkdown(copy: SpecKitArticleCopy, canonical: string): string {
  const locale: LangCode = 'en';
  const lines: string[] = [`# ${copy.h1}`, '', `Canonical: ${canonical}`, '', copy.updated, '', block(copy.hero, locale), ''];
  for (const section of copy.sections) {
    lines.push(`## ${section.title}`, '');
    for (const paragraph of section.paragraphs) lines.push(block(paragraph, locale), '');
    for (const sample of section.samples ?? []) {
      lines.push(sample.caption, '', fence('text', sample.code), '');
    }
  }
  lines.push(`## ${copy.faqTitle}`, '');
  for (const faq of copy.faqs) lines.push(`### ${faq.q}`, '', block(faq.a, locale), '');
  lines.push(`## ${copy.sourcesTitle}`, '', copy.sourcesNote, '');
  for (const source of copy.sources) lines.push(`- [${source.label}](${linked(source.href, locale)})`);
  lines.push('', `## ${copy.relatedTitle}`, '');
  for (const link of copy.related) lines.push(`- [${link.label}](${abs(link.href, locale)})`);
  lines.push('');
  return lines.join('\n');
}


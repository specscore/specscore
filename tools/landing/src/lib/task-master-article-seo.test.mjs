import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const landingSrc = join(here, '..');
const copy = readFileSync(join(landingSrc, 'content/articles/locales/task-master/en.ts'), 'utf8');
const index = readFileSync(join(landingSrc, 'content/articles/locales/en.ts'), 'utf8');
const tools = readFileSync(join(landingSrc, 'components/ToolsRoundup.astro'), 'utf8');
const alternatives = readFileSync(join(landingSrc, 'components/CompetitorAlternatives.astro'), 'utf8');
const compare = readFileSync(join(landingSrc, 'content/compare/locales/en/task-master.ts'), 'utf8');

function stringField(source, name) {
  const re = new RegExp(`${name}:\\s*(?:\\n\\s*)?'([^']*)'`);
  const match = source.match(re);
  assert.ok(match, `${name} missing`);
  return match[1];
}

describe('Task Master AI explainer SEO copy', () => {
  const title = stringField(copy, 'metaTitle');
  const description = stringField(copy, 'metaDescription');
  const beforeBrand = title.split(' | ')[0];

  it('keeps a unique title and description within the length limits', () => {
    assert.equal(title, 'What is Task Master AI (Taskmaster) for Claude Code | SpecsCore');
    assert.ok(beforeBrand.length <= 60, `title before the brand is ${beforeBrand.length} characters`);
    assert.match(beforeBrand, /Task Master AI/);
    assert.match(beforeBrand, /Taskmaster/);
    assert.match(beforeBrand, /Claude Code/);
    assert.ok(description.length <= 155, `description is ${description.length} characters`);
    assert.match(description, /Task Master AI/);
    assert.match(description, /Taskmaster/);
    assert.match(description, /claude-task-master/);
    assert.match(description, /Claude Code/);
    assert.match(description, /SpecsCore is the spec format CI can lint/);
  });

  it('defines Task Master, its other names, and the abbreviations in the first paragraph', () => {
    const hero = copy.slice(copy.indexOf('hero: ['), copy.indexOf('sections: ['));
    assert.match(hero, /task management system for artificial intelligence \(AI\) coding agents/);
    assert.match(hero, /spell the product Taskmaster/);
    assert.match(hero, /eyaltoledano\/claude-task-master/);
    assert.match(hero, /task-master-ai/);
    assert.match(hero, /product requirements document \(PRD\)/);
    assert.match(hero, /Model Context Protocol \(MCP\)/);
    assert.match(hero, /command-line interface \(CLI\)/);
    assert.match(hero, /page\('CLI page', '\/cli\/'\)/);
    assert.match(hero, /page\('Spec-driven development', '\/spec-driven-development\/'\)/);
    assert.match(hero, /' \(SDD\) is the practice/);
    assert.match(hero, /Continuous integration \(CI\)/);
    assert.match(hero, /page\('Spec-driven development with Claude Code', '\/articles\/claude-code-specs\/'\)/);
  });

  it('covers Claude Code setup and README CLI commands', () => {
    assert.match(copy, /title: 'Using Task Master with Claude Code'/);
    assert.match(copy, /title: 'Task Master CLI commands'/);
    assert.match(copy, /claude mcp add taskmaster-ai -- npx -y task-master-ai/);
    assert.match(copy, /claude mcp add task-master-ai --scope user --env TASK_MASTER_TOOLS="core" -- npx -y task-master-ai@latest/);
    assert.match(copy, /claude-code\/sonnet/);
    assert.match(copy, /claude-code\/opus/);
    assert.match(copy, /task-master init/);
    assert.match(copy, /task-master parse-prd your-prd\.txt/);
    assert.match(copy, /task-master list/);
    assert.match(copy, /task-master next/);
    assert.match(copy, /task-master show 1,3,5/);
    assert.match(copy, /task-master init --rules cursor,windsurf,vscode/);
    assert.match(copy, /docs\/examples\/claude-code-usage\.md/);
  });

  it('asks the naming and Claude Code questions and links the public repository for open source', () => {
    assert.match(copy, /q: 'Is Taskmaster the same as claude-task-master\?'/);
    assert.match(copy, /q: 'Does Task Master AI work with Claude Code\?'/);
    assert.match(copy, /q: 'Is Task Master AI open source\?'/);
    assert.match(copy, /https:\/\/github.com\/eyaltoledano\/claude-task-master'/);
    assert.match(copy, /https:\/\/github.com\/eyaltoledano\/claude-task-master\/blob\/main\/LICENSE'/);
    assert.match(copy, /MIT License with Commons Clause/);
    assert.match(copy, /Tasks are not specs/);
  });

  it('is linked from the English articles index, the tools page, the alternatives page, and the comparison', () => {
    assert.match(index, /href: '\/articles\/task-master-ai\/'/);
    assert.match(index, /What is Task Master AI \(Taskmaster\) for Claude Code/);
    assert.match(tools, /href="\/articles\/task-master-ai\/"/);
    assert.match(alternatives, /href="\/articles\/task-master-ai\/"/);
    assert.match(compare, /href: '\/articles\/task-master-ai\/'/);
  });
});

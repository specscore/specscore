# Landing — pages

Astro file-based routes. One file per route.

| File | Route | Purpose |
|---|---|---|
| `index.astro` | `/` | The SpecsCore homepage. Imports all section components in IA order and renders them inside `BaseLayout`. |
| `what-is-specscore/index.astro` | `/what-is-specscore/` | English explainer: what SpecsCore is and what a spec score means (`WhatIsSpecScorePage.astro`). |
| `articles/index.astro` | `/articles/` | Index of informational articles. |
| `articles/acceptance-criteria/index.astro` | `/articles/acceptance-criteria/` | How to write acceptance criteria an AI agent can verify. |
| `articles/ears-requirements/index.astro` | `/articles/ears-requirements/` | EARS requirements syntax. |
| `articles/lint-specs-in-ci/index.astro` | `/articles/lint-specs-in-ci/` | How to lint specifications in CI. |
| `articles/feature-spec-template/index.astro` | `/articles/feature-spec-template/` | A PRD and feature spec template in Markdown for AI coding. |
| `articles/claude-code-specs/index.astro` | `/articles/claude-code-specs/` | Spec-driven development with Claude Code and Cursor. |
| `articles/spec-management/index.astro` | `/articles/spec-management/` | Spec management and specification management: how to manage specifications in git, and how tools store, version, review, and check them. |
| `articles/spec-drift/index.astro` | `/articles/spec-drift/` | Spec drift: how to keep specs and code in sync. English only (`DriftArticle.astro`, copy in `content/articles/locales/drift/`). |
| `articles/tessl/index.astro` | `/articles/tessl/` | What is Tessl? English only (`TesslArticle.astro`, copy in `content/articles/locales/tessl/`). |
| `articles/codespeak/index.astro` | `/articles/codespeak/` | What is CodeSpeak? English only (`CodeSpeakArticle.astro`, copy in `content/articles/locales/codespeak/`). |
| `articles/openspec/index.astro` | `/articles/openspec/` | What is OpenSpec? English, plus Russian and Polish (`OpenSpecArticle.astro`, copy in `content/articles/locales/openspec/`). |
| `articles/kiro/index.astro` | `/articles/kiro/` | What is Kiro? English, plus Russian and Polish (`KiroArticle.astro`, copy in `content/articles/locales/kiro/`). |
| `articles/bmad-method/index.astro` | `/articles/bmad-method/` | What is the BMAD Method? English, plus Russian (`BmadArticle.astro`, copy in `content/articles/locales/bmad/`). |
| `articles/spec-kit/index.astro` | `/articles/spec-kit/` | A spec kit for specifications (format, linter, and CLI). English only (`SpecKitArticle.astro`, copy in `content/articles/locales/spec-kit/`). |
| `articles/task-master-ai/index.astro` | `/articles/task-master-ai/` | What is Task Master AI? English only (`TaskMasterArticle.astro`, copy in `content/articles/locales/task-master/`). |
| `alternatives/index.astro` | `/alternatives/` | Hub of the alternatives guides (`AlternativesHub.astro`); Russian counterpart under `ru/`. |
| `alternatives/openspec/index.astro` | `/alternatives/openspec/` | English OpenSpec alternatives article; Russian counterpart under `ru/`. |
| `alternatives/{spec-kit,kiro,tessl,bmad-method,task-master-ai,datarim,codespeak}/index.astro` | `/alternatives/<slug>/` | Seven competitor alternatives articles in English, with Russian counterparts under `ru/`. |

Locale copies of those routes live in the locale directories (`es/`, `de/`, and the rest). Product pages, comparisons, and the spec-driven development guide are Astro routes in this tree as well.

The docs site (`tools/site-generator/`) still serves `/docs/`, the specification pages, and the blog.

## Open Questions

None at this time.

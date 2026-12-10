# Articles

Source for `/articles/`. Each locale module holds the acceptance-criteria article, the EARS article, the lint-specs-in-ci article, the feature-spec-template article, the Claude Code and Cursor article, the spec-management article, and the index. Translated lint copy lives in [`locales/lint/`](locales/lint/). Translated feature-spec-template copy lives in [`locales/template/`](locales/template/). Translated Claude Code and Cursor copy lives in [`locales/agents/`](locales/agents/). Translated spec-management copy lives in [`locales/manage/`](locales/manage/). `ArticlePage.astro` renders the article for the current URL. `ArticlesIndex.astro` lists them. Each page has a raw `.md` sibling.

| File | Purpose |
|---|---|
| `types.ts` | Inline prose, the articles, and the index. |
| `facts.ts` | Public URLs, EARS templates, and the English format samples shared by every locale. |
| `pages.ts` | Locale → copy. A missing locale throws at render. |
| `render-md.ts` | Raw Markdown companions, same facts as the HTML pages. |
| [`locales/`](locales/) | One module per locale. Lint translations are in [`locales/lint/`](locales/lint/). Feature-spec-template translations are in [`locales/template/`](locales/template/). Claude Code and Cursor translations are in [`locales/agents/`](locales/agents/). Spec-management translations are in [`locales/manage/`](locales/manage/). |

`tools/landing/scripts/emit-articles-md.ts` writes `/{locale}/articles.md`, `/{locale}/articles/acceptance-criteria.md`, `/{locale}/articles/ears-requirements.md`, `/{locale}/articles/lint-specs-in-ci.md`, `/{locale}/articles/feature-spec-template.md`, `/{locale}/articles/claude-code-specs.md`, and `/{locale}/articles/spec-management.md` into the Astro build output. The HTML `<head>` points at that file with `rel="alternate" type="text/markdown"`. The root `_headers` file adds the matching Cloudflare `Link` header.

The BMAD Method explainer (`/articles/bmad-method/`) has English and Russian copies in [`locales/bmad/`](locales/bmad/). `BmadArticle.astro` renders the copy for the current URL, and the emitter writes `/articles/bmad-method.md` and `/ru/articles/bmad-method.md`.
The specification-kit explainer (`/articles/spec-kit/`) is English only: its copy is [`locales/spec-kit/en.ts`](locales/spec-kit/en.ts), `SpecKitArticle.astro` renders it, and the emitter writes `/articles/spec-kit.md` for English only.
The Task Master AI explainer (`/articles/task-master-ai/`) is English only: its copy is [`locales/task-master/en.ts`](locales/task-master/en.ts), `TaskMasterArticle.astro` renders it, and the emitter writes `/articles/task-master-ai.md` for English only.
The spec-drift explainer (`/articles/spec-drift/`) is English only: its copy is [`locales/drift/en.ts`](locales/drift/en.ts), `DriftArticle.astro` renders it, and the emitter writes `/articles/spec-drift.md` for English only.
The Tessl explainer (`/articles/tessl/`) is English only: its copy is [`locales/tessl/en.ts`](locales/tessl/en.ts), `TesslArticle.astro` renders it, and the emitter writes `/articles/tessl.md` for English only.
The CodeSpeak explainer (`/articles/codespeak/`) is English only: its copy is [`locales/codespeak/en.ts`](locales/codespeak/en.ts), `CodeSpeakArticle.astro` renders it, and the emitter writes `/articles/codespeak.md` for English only.
The OpenSpec explainer (`/articles/openspec/`) has English, Russian, and Polish copies in [`locales/openspec/`](locales/openspec/). `OpenSpecArticle.astro` renders the copy for the current URL, and the emitter writes `/articles/openspec.md`, `/ru/articles/openspec.md`, and `/pl/articles/openspec.md`.
The Kiro explainer (`/articles/kiro/`) has English, Russian, and Polish copies in [`locales/kiro/`](locales/kiro/). `KiroArticle.astro` renders the copy for the current URL, and the emitter writes `/articles/kiro.md`, `/ru/articles/kiro.md`, and `/pl/articles/kiro.md`.

`delivery.ts` and [`locales/delivery/`](locales/delivery/) own the weekly delivery article and its homepage introduction in all 14 locales. `DeliveryArticle.astro` renders it; the shared emitter produces its Markdown companion and includes it in the localized article indexes.

## Outstanding Questions

None at this time.

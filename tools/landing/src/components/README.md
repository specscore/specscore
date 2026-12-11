# Landing — components

One Astro component per IA section, in render order, plus a header and a footer.

| File | IA section | Role |
|---|---|---|
| `SiteHeader.astro` | — | Sticky header: clef wordmark + GitHub link. No theme toggle (landing is light-only). |
| `Hero.astro` | 1 | Hero — headline, stakes, GitHub stars, CTAs, copyable CLI bar, specimen stage, editorial definition strip. Shared styles live in `global.css`. |
| `HeroInstallBar.astro` | — | Shared one-click copyable CLI install strip rendered in all 14 homepage Hero variants. |
| `HeroFilmStage.astro` | — | Shared tabbed drafting specimen frame (`FilmEmbed` + score sheet) for the English and Russian heroes. |
| `HeroScoreStage.astro` | — | Shared drafting specimen frame (`hero.webp` with pass/fail marks) for the 12 non-film locale heroes. |
| `FilmEmbed.astro` | — | Click-to-load product film, shown in the hero's right column specimen frame on the English and Russian pages (other locales show the framed score illustration only). Copy lives in `Hero.astro` / `HeroRu.astro`; styles in `global.css`. |
| `Problem.astro` | 2 | The Problem — only section in technical-but-warm voice. |
| `WhatSpecScoreIs.astro` | 3 | Format definition + hierarchy SVG + example spec block. |
| `LinterDemo.astro` | 4 | Terminal block. Green/red marks match the hero illustration. |
| `WhatShips.astro` | 5 | Two cards: format + linter, with wireframe icons. |
| `ToolAgnostic.astro` | 6 | Short pivot. No logos. |
| `Quickstart.astro` | 7 | Tabbed install (auto-detect Win/macOS-Linux) + lint demo. |
| `Ecosystem.astro` | 8 | Three quiet cards: Rehearse, SpecsCore Studio, Synchestra (alphabetical). |
| `FinalCta.astro` | 9 | "Specs that pass." headline + Star + Read the docs. |
| `SiteFooter.astro` | — | Four-column footer. |
| `CompareArticle.astro` | — | Shared structure for a `/vs/` article. Copy comes from `src/content/compare/`. |
| `ArticlePage.astro` | — | Chooses the article renderer from the URL. |
| `AgentsArticle.astro` | — | `/articles/claude-code-specs/`. Copy comes from `src/content/articles/`. |
| `AcceptanceArticle.astro` | — | `/articles/acceptance-criteria/`. Copy comes from `src/content/articles/`. |
| `EarsArticle.astro` | — | `/articles/ears-requirements/`. Copy comes from `src/content/articles/`. |
| `DeliveryArticle.astro` | — | Localized weekly delivery article, worksheet, and CommittedMe introduction. |
| `DeliveryPromo.astro` | — | Quiet homepage entry to the localized delivery article. |
| `LeanPromo.astro` | — | Homepage entry to the English Lean as Specification page and the runnable example, after What ships. Copy for every locale lives in `src/content/lean-promo.ts`. |
| `ArticlesIndex.astro` | — | Index of `/articles/`. |
| `DriftArticle.astro` | — | `/articles/spec-drift/`. English only. Copy comes from `src/content/articles/locales/drift/`. |
| `TesslArticle.astro` | — | `/articles/tessl/`. English only. Copy comes from `src/content/articles/locales/tessl/`. |
| `CodeSpeakArticle.astro` | — | `/articles/codespeak/`. English only. Copy comes from `src/content/articles/locales/codespeak/`. |
| `OpenSpecArticle.astro` | — | `/articles/openspec/`, `/ru/articles/openspec/`, and `/pl/articles/openspec/`. Copy comes from `src/content/articles/locales/openspec/`. |
| `KiroArticle.astro` | — | `/articles/kiro/`, `/ru/articles/kiro/`, and `/pl/articles/kiro/`. Copy comes from `src/content/articles/locales/kiro/`. |
| `MoreComparisons.astro` | — | Cross-links to the other comparison pages. |
| `Inlines.astro` | — | Renders a typed prose run (text, links, code). |

Source of truth for **what each section should contain** lives in the marketing repo: [`branding/website/homepage-ia.md`](https://github.com/specscore/marketing/blob/main/branding/website/homepage-ia.md) (structure) and [`branding/website/homepage-copy.md`](https://github.com/specscore/marketing/blob/main/branding/website/homepage-copy.md) (literal text).

## Outstanding Questions

None at this time.

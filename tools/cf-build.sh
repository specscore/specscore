#!/bin/sh
# Cloudflare Pages build orchestrator.
#
# Runs both sub-project builds and assembles `public/` for deploy.
# Designed to be called as the entire CF Pages "Build command":
#
#     sh tools/cf-build.sh
#
# Why a script instead of inlining the command in the CF dashboard:
# the dashboard's build-command input is a single string field, but
# any newline that sneaks into the pasted value (e.g., from a copy
# that wrapped in a different UI) breaks the shell chain in a hard-
# to-debug way. A script in the repo is version-controlled, reviewable
# in PRs, and immune to that class of bug.
#
# See WEBSITE-STACK.md for the broader dual-stack rationale.

set -eu

echo "==> Building docs site (tools/site-generator)"
pnpm --dir tools/site-generator install --frozen-lockfile
pnpm --dir tools/site-generator build

echo "==> Building landing (tools/landing — Astro)"
pnpm --dir tools/landing install --frozen-lockfile
pnpm --dir tools/landing build

echo "==> Merging landing into public/ (Astro index.html wins)"
cp -r tools/landing/dist/. public/

echo "==> Placing Cloudflare-only config files at publish-dir root"
cp _headers _redirects public/

# The docs generator copies tools/site-generator/public-readme.md to
# public/README.md as a local-dev notice ("this dir is auto-generated").
# Cloudflare Pages has no native publish-dir ignore mechanism, so we delete
# it here to keep it from being served at https://specscore.org/README.md.
echo "==> Removing local-dev README (excluded from CF Pages deploy)"
rm -f public/README.md

# Landing comparison pages ship a raw Markdown sibling. The Astro build writes
# /llms.txt and /llms-full.txt, including those comparisons. This append is a
# fallback when an older index is missing the Kiro page.
if ! grep -q '/vs/kiro.md' public/llms.txt; then
  cat >> public/llms.txt << 'EOF'

## Comparisons

- [SpecsCore vs Kiro](https://specscore.org/vs/kiro.md): Kiro is AWS's agentic IDE that writes EARS requirements. SpecsCore is an open spec format linted in CI.
- [SpecsCore vs Tessl](https://specscore.org/vs/tessl.md): Tessl is an agent-skills platform; its tile and 2025 essay treat the spec as source. SpecsCore lints a portable format in CI.
- [SpecsCore vs the BMAD Method](https://specscore.org/vs/bmad-method.md): The BMAD Method is an agile AI-agent workflow. SpecsCore is the spec format a CI job can lint.
- [SpecsCore vs Task Master AI](https://specscore.org/vs/task-master-ai.md): Task Master parses a PRD into tasks. SpecsCore is the lintable spec those tasks can cite.
EOF
fi

# The docs generator owns these localized pages. Astro writes the final
# llms.txt, so include their HTML URLs after merging the two builds.
if ! grep -q 'https://specscore.org/about/tech-stack/' public/llms.txt; then
  cat >> public/llms.txt << 'EOF'

## About SpecsCore

- [Tech stack](https://specscore.org/about/tech-stack/): Website generator, open format, and CLI
- [Español](https://specscore.org/es/about/tech-stack/)
- [Deutsch](https://specscore.org/de/about/tech-stack/)
- [Français](https://specscore.org/fr/about/tech-stack/)
- [Italiano](https://specscore.org/it/about/tech-stack/)
- [Polski](https://specscore.org/pl/about/tech-stack/)
- [Português](https://specscore.org/pt-br/about/tech-stack/)
- [Русский](https://specscore.org/ru/about/tech-stack/)
- [Türkçe](https://specscore.org/tr/about/tech-stack/)
- [Українська](https://specscore.org/uk/about/tech-stack/)
- [日本語](https://specscore.org/ja/about/tech-stack/)
- [简体中文](https://specscore.org/zh-cn/about/tech-stack/)
- [繁體中文](https://specscore.org/zh-tw/about/tech-stack/)
- [한국어](https://specscore.org/ko/about/tech-stack/)
EOF
fi

echo "==> Done. public/ ready for Cloudflare Pages deploy."

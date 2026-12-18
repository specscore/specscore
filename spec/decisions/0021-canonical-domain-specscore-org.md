---
format: https://specscore.md/decision-specification
status: Approved
---

# Decision: Canonical Domain Migration from specscore.md to specscore.org

**Status:** Approved
**Date:** 2026-12-18
**Owner:** trakhimenok
**Tags:** domain,seo,infrastructure,website,branding
**Source Idea:** —
**Supersedes:** —
**Superseded By:** —

## Context

The SpecsCore website and documentation were originally published on `https://specscore.md` as a nod to Markdown (`.md`), while `https://specscore.org` was registered and configured to 301-redirect to `https://specscore.md`.

Two pieces of empirical evidence revealed that `.md` imposes an avoidable international SEO penalty:

1. **Google ccTLD classification:** Google maintains an official list of country-code TLDs treated as generic/global (`.io`, `.ai`, `.tv`, `.co`, `.me`, etc.) at <https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites>. **`.md` (Moldova) is not on that list.** As a result, Google defaults to treating `specscore.md` as country-targeted to Moldova, and Google Search Console no longer provides an International Targeting override to declare a ccTLD global.
2. **Global audience and brand-query ranking:** Search Console data (28 days to 2026-12-16) confirms the audience is global — Russia 1,913 impressions, US 1,289 impressions, Japan 483, Korea 371, Germany 341 — compared to only 29 impressions in Moldova. While `hreflang` and localized content allow global ranking, the `.md` ccTLD still creates a tie-breaker penalty outside Moldova. On the exact brand query `specscore`, Google ranked generic-TLD pages (`specscore.studio`, `github.com/specscore/specscore`, `trakhimenok.com/specscore`) ahead of `specscore.md` in organic results even while citing SpecsCore in AI Overview.

We already own `specscore.org`, a true generic top-level domain (gTLD) with no geographic targeting bias.

## Decision

Migrate the canonical SpecsCore website, documentation, installer endpoints, structured data, sitemaps, and `llms.txt` corpus from `https://specscore.md` to `https://specscore.org`, and configure permanent HTTP 301 path- and query-preserving redirects from `https://specscore.md/*`, `https://www.specscore.md/*`, and `https://www.specscore.org/*` to `https://specscore.org/*`.

## Rationale

Moving the canonical domain to `https://specscore.org` permanently eliminates the Moldova ccTLD geo-targeting penalty, aligns the brand's primary web presence with a true generic TLD, and establishes one unambiguous global home for SpecsCore alongside `specscore.studio`.

Because `specscore.org` is already owned and hosted on the same Cloudflare account, cutover can be executed with zero downtime by detaching the old `specscore.org -> specscore.md` redirect, attaching `specscore.org` directly to the Cloudflare Workers deployment, and switching `specscore.md` and `www.specscore.md` to permanent 301 redirects that preserve both path and query string. Keeping the 301 redirects active indefinitely (at least 1+ year) ensures all existing backlinks, CLI install commands, and `https://specscore.md/*-specification` format URLs continue resolving without breakage.

## Declined Alternatives

### Keep `https://specscore.md` as the canonical domain

Retain `.md` for its Markdown wordplay and rely solely on `hreflang` and authority building to overcome the ccTLD bias.

Declined: `.md` is not on Google's gccTLD list and Search Console offers no override. Even on exact brand queries, generic-TLD sister properties outranked `specscore.md`. Accepting a permanent geo-targeting handicap for a domain pun is a worse long-term trade-off than taking a one-time 2–6 week migration window while weekly traffic is ~3,500 impressions.

## Consequences at Decision Time

- Positive: Permanently removes the Moldova ccTLD tie-breaker penalty in Google Search across all global markets.
- Positive: Consolidates brand signals onto a true gTLD (`https://specscore.org`) and cleans up the homepage `<title>` brand naming (`SpecsCore` without the `(Specs Core)` split).
- Positive: Existing `https://specscore.md/*` links (including `/install/get-cli`, `/get-cli`, documentation paths, and format specification URLs) continue working seamlessly via permanent path- and query-preserving 301 redirects.
- Negative (accepted trade-off): Expect a temporary 2–6 week ranking and impression fluctuation (~3,500 weekly impressions) while Google processes the 301 redirects and Change of Address transfer.
- Follow-up: Pinned `specscore-cli` (`v0.65.3` in `dogfood.yml`) currently validates `format:` frontmatter and adherence-footer URIs against `https://specscore.md/*-specification`. Those spec-lint URI identifiers in `spec/` remain `https://specscore.md/*-specification` until a coordinated `specscore-cli` release accepts `https://specscore.org/*-specification` (and `specscore.md/*` permanently 301-redirects to `specscore.org/*` in the meantime).

## Migration Checklist

- [x] Record this decision (`0021`) and index it in `spec/decisions/README.md`.
- [x] Update canonical site URLs, `robots.txt`, sitemaps, `llms.txt`, structured data, `_headers`, CI workflows, docs, blog, `new/` templates, and homepage titles in `specscore/specscore`.
- [x] Update GitHub repository homepage URL for `specscore/specscore` to `https://specscore.org`.
- [x] Update sister properties (`specscore.studio`, `trakhimenok.com`) to link to `https://specscore.org`.
- [x] Execute zero-downtime Cloudflare cutover: remove `specscore.org` -> `specscore.md` redirect, attach `specscore.org` to Cloudflare Workers, and enable 301 path/query-preserving redirects from `www.specscore.org`, `specscore.md`, and `www.specscore.md` to `https://specscore.org`.
- [x] Verify HTTP responses, canonical tags, `hreflang`, `robots.txt`, sitemap, and `/install/get-cli` on `https://specscore.org`.
- [ ] Submit `https://specscore.org/sitemap.xml` / `sitemap-index.xml` and run Google Search Console Change of Address from `specscore.md` to `specscore.org` (owner action).
- [ ] Follow up in `specscore/specscore-cli` to accept `https://specscore.org/*-specification` in `format:` and adherence-footer lint rules, then migrate `spec/` artifact URIs.

## Observed Consequences

None observed yet.

## Affected Features

None.

---
*This document follows the https://specscore.md/decision-specification*

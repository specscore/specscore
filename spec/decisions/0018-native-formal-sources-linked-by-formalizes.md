---
format: https://specscore.md/decision-specification
status: In Review
---

# Decision: Native Formal Sources, Linked to Requirements by specscore:formalizes

**Status:** In Review
**Date:** 2026-12-10
**Owner:** claude
**Tags:** lean4,source-references,authoring,ownership
**Source Idea:** —
**Supersedes:** —
**Superseded By:** —

## Context

A formal specification can be authored four ways: (A) native `.lean` files referenced from Markdown; (B) Lean in fenced blocks inside Markdown; (C) a hybrid of both; (D) Lean-first literate files whose documentation is generated. SpecsCore also already has a way for source files to point at requirements: `specscore:implements|verifies|references` directives ([source-references](../features/source-references/README.md)). The proof of concept put a `-- specscore:formalizes` line in each proposition's doc comment and read it back from the compiled environment with a small audit program. `specscore code deps` already scans `.lean` files. Source-references only recognises a directive after a comment prefix (`comment-prefix-required`); written that way, `specscore` 0.62.0 reports `unknown source relation "formalizes"`, as `typed-relations` requires. An earlier draft of this decision said the relation was dropped silently: that run used directives without the prefix, which the scanner correctly does not treat as directives.

## Decision

1. **Canonical formal content lives in native `.lean` files** in a Lake project, versioned with the specification (approach A). Markdown never holds the editable source of a formal declaration.
2. **The link points from the proposition to the requirement**, as a new source-reference relation `specscore:formalizes {REQ or AC}`, written on its own line with a comment prefix inside the proposition's doc comment (Lean: `-- specscore:formalizes …` within `/-- … -/`). The prefix satisfies the existing scanner, and the doc comment carries the link into the compiled environment. SpecsCore derives the reverse index; requirement files carry no hand-maintained list of declarations.
3. **Rendered copies are generated**, marked with their source and statement fingerprint. Inline Lean in Markdown is allowed only as an illustrative, non-executed example (an unregistered fence, which Rehearse already ignores).
4. **Lean-first literate files (approach D) are allowed** for model-centric specifications (algorithms, protocols, reusable domain models): the doc comments carry the prose and the `formalizes` links; documentation is generated from them.

## Rationale

Native files keep everything Lean's own tools give for free — Lake builds and imports, the language server, go-to-definition, rename refactoring, `#print axioms`, diagnostics with correct positions — and they are portable outside SpecsCore. Pointing the link from the declaration means a rename in Lean moves the link with the declaration, and the reference survives compilation, so tools can read it from the environment instead of re-parsing text. Embedding executable Lean in Markdown would need an extractor, a source map for diagnostics, a way to identify blocks stably and to share imports between blocks — a custom build system — and it creates the two-editable-copies problem the brief explicitly rules out. The research found no maintained tool that checks Lean fences inside `.md` files: Verso renders `.lean` files, and LiterateLean goes the other way, putting Markdown inside `.lean` files ([research](../features/formal-specifications/research.md#lean-inside-markdown)).

## Declined Alternatives

### Markdown-embedded executable Lean (B)

Pleasant for very small examples. Declined: it duplicates Lake, loses editor support and diagnostic positions, and makes AI agents edit Lean inside a format their tools do not type-check.

### Hybrid with inline executable blocks (C)

Declined for the MVP for the same reasons; the "progress from inline to module" path is better served by starting in a one-file Lake project, which is just as small.

### Requirement-side references (`Declaration: WalletSpec.monetary_credits_first` in the Markdown)

Declined as the authored link: it breaks silently on every Lean rename and duplicates information the declaration already carries. The reverse index gives the same view, generated.

### A Lean attribute (`@[specscore "…"]`) instead of a doc-comment directive

Stronger typing, but it needs a Lean package every formal project must depend on. Declined for now; reconsider if doc-comment parsing proves fragile.

## Consequences at Decision Time

- Positive: no new SpecsCore parser for Lean; `formalizes` is one more relation in an existing grammar.
- Positive: works for any formal language with comments.
- Negative: the source-references relation set changes (`typed-relations` REQ amended); the CLI must learn `formalizes`. Until it does, `code deps --check` rejects every formal project's links as unknown, which is the correct fail-closed behaviour.
- Negative: readers who want to see the formal statement next to the requirement depend on generated rendering.

## Observed Consequences

None observed yet.

## Affected Features

- formal-specifications
- source-references

---
*This document follows the https://specscore.md/decision-specification*

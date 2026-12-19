---
format: https://specscore.org/feature-specification
status: Implementing
---

# Feature: Effort

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/specscore/specscore/spec/features/effort?op=explore) | [Edit](https://specscore.studio/app/github.com/specscore/specscore/spec/features/effort?op=edit) | [Ask question](https://specscore.studio/app/github.com/specscore/specscore/spec/features/effort?op=ask) | [Request change](https://specscore.studio/app/github.com/specscore/specscore/spec/features/effort?op=request-change) |

**Status:** Implementing
**Source Ideas:** —

## Summary

An **Effort** is a focused, optionally nested objective providing continuity across multiple attempts, repositories, worktrees, and agent sessions in SpecsCore. Efforts complement existing `Feature`, `Plan`, and `Task` artifacts by implementing the strict Sneat Dev domain invariants (`E1`–`E24`) without mutating existing `Plan`/`Task` behavior (`I3`).

## Problem

Existing SpecsCore `Plan` documents auto-roll up to `Implemented` via `lint --fix` (colliding with `E15`), `Task` changes type to `Plan` when subtasks are added (colliding with `E5` and `E10`), and status bands merge lifecycle with execution (colliding with `E18`). A first-class `Effort` document type preserves standalone `Plan`/`Task` compatibility while enforcing immutable types, nested continuity, acyclic dependencies, separated state dimensions, five-facet progress, and explicit human completion.

## Behavior

### Effort location and layout

An Effort lives under `spec/efforts/` in a slug-named directory containing `README.md`:

```text
spec/efforts/
  README.md
  {effort-slug}/
    README.md
```

#### REQ: effort-location

Every Effort MUST reside at `spec/efforts/{effort-slug}/README.md` where `{effort-slug}` is lowercase, hyphen-separated, and URL-safe.

#### REQ: effort-immutable-type

Once created, an Effort's entity type is immutable (`E5`). Adding nested child Efforts or Tasks MUST NOT mutate the Effort into another type, and `format:` MUST remain `https://specscore.md/effort-specification`.

### Effort header fields, type, and separated state dimensions

```markdown
---
format: https://specscore.md/effort-specification
status: Draft
---

# Effort: <Title>

**Type:** feature
**Lifecycle:** Draft
**Execution:** idle
**Readiness:** ready
**Attention:** none
**Epic:** —
**Parent:** —
**Depends on:** —
**Projects:** —
**Stage:** —
**Date:** YYYY-MM-DD
**Owner:** @handle
```

#### REQ: effort-builtin-types

Every Effort MUST declare a `**Type:**` field from the built-in vocabulary: `feature`, `bugfix`, `refactor`, `research`, `migration`, `release`, `ops`, or `other` (`E9`).

#### REQ: effort-separated-state

Every Effort MUST separate **Lifecycle** (`Draft | In Review | Approved | Active | Paused | Completed | Cancelled`), **Execution** (`idle | queued | running | waiting | failed`), **Readiness** (`ready | blocked | prerequisites_incomplete`), and **Attention** (`none | informational | action_required | critical`) into distinct fields (`E18`).

#### REQ: effort-acyclic-hierarchy

An Effort MAY declare at most one optional `**Parent:**` referencing another Effort slug (`E11`) and an optional `**Epic:**` association. Cycles in the parent chain MUST be rejected deterministically by lint.

#### REQ: effort-acyclic-dependencies

An Effort MAY declare comma-separated prerequisite Effort slugs in `**Depends on:**` (`E12`). Cycles in the dependency graph MUST be rejected deterministically by lint.

#### REQ: effort-explicit-completion

An Effort MUST NOT be auto-transitioned to `Completed` by `specscore spec lint --fix`, merged PRs, or child completion (`E15`). When all child Efforts/Tasks are complete, tooling MAY surface `completion_suggested: true`, while keeping `Lifecycle` unchanged until an explicit authorized decision records `**Completed by:**` and `**Completed at:**`.

#### REQ: effort-five-facet-progress

Progress reporting for an Effort (`E24`) MUST expose five explicit facets — child task/effort counts, associated maturity stage (`E7`), active blockers, verified outcomes, and non-stale acceptance evidence — rather than collapsing progress into an opaque percentage.

## Acceptance Criteria

### AC: effort-lint-enforces-invariants

Given an Effort document under `spec/efforts/<slug>/README.md`, when `specscore spec lint` runs, then invalid `Type`, invalid separated state values, parent cycles, dependency cycles, and unattributed `Completed` lifecycle are rejected deterministically.

### AC: effort-never-auto-completes

Given an active Effort whose child items are all complete, when `specscore spec lint --fix` runs, then the Effort stays open and is never auto-transitioned to `Completed`, while `specscore effort info` reports `completion_suggested: true`.

## Open Questions

None at this time.

---
*This document follows the https://specscore.org/feature-specification*

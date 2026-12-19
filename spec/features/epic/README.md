---
format: https://specscore.org/feature-specification
status: Implementing
---

# Feature: Epic

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/specscore/specscore/spec/features/epic?op=explore) | [Edit](https://specscore.studio/app/github.com/specscore/specscore/spec/features/epic?op=edit) | [Ask question](https://specscore.studio/app/github.com/specscore/specscore/spec/features/epic?op=ask) | [Request change](https://specscore.studio/app/github.com/specscore/specscore/spec/features/epic?op=request-change) |

**Status:** Implementing
**Source Ideas:** —

## Summary

An **Epic** is a strategic, optionally nested, cross-project objective in SpecsCore. Epics group related [Efforts](../effort/README.md) (and optional sub-Epics) under a shared strategic outcome without owning repository or project hierarchies.

Epics preserve five hard invariants: immutable entity type (`E5`), single optional acyclic parent (`E11`), independent acyclic prerequisite dependencies (`E12`), explicit human completion (`E15` — tooling may suggest completion but MUST NEVER auto-complete an Epic), and separated lifecycle/execution/readiness/attention state dimensions (`E18`).

## Problem

SpecsCore already defines `Feature` (what), `Decision` (which path), `Plan` (decomposition of a Feature), and `Task` (leaf work item). Large multi-effort initiatives need a portable, lintable strategic container that spans multiple repositories and Projects without overloading `Plan` (which auto-rolls up status and changes type on nesting).

## Behavior

### Epic location and layout

An Epic lives under `spec/epics/` in a slug-named directory containing `README.md`:

```text
spec/epics/
  README.md
  {epic-slug}/
    README.md
```

#### REQ: epic-location

Every Epic MUST reside at `spec/epics/{epic-slug}/README.md` where `{epic-slug}` is lowercase, hyphen-separated, and URL-safe.

#### REQ: epic-immutable-type

Once created, an Epic's entity type is immutable (`E5`). Adding or removing child Epics or Efforts MUST NOT convert an Epic into another artifact type, and `format:` MUST remain `https://specscore.md/epic-specification`.

### Epic header fields and separated state dimensions

```markdown
---
format: https://specscore.md/epic-specification
status: Draft
---

# Epic: <Title>

**Lifecycle:** Draft
**Execution:** idle
**Readiness:** ready
**Attention:** none
**Parent:** —
**Depends on:** —
**Projects:** —
**Stage:** —
**Date:** YYYY-MM-DD
**Owner:** @handle
```

#### REQ: epic-separated-state

Every Epic MUST separate **Lifecycle** (`Draft | In Review | Approved | Active | Paused | Completed | Cancelled`), **Execution** (`idle | queued | running | waiting | failed`), **Readiness** (`ready | blocked | prerequisites_incomplete`), and **Attention** (`none | informational | action_required | critical`) into distinct fields (`E18`).

#### REQ: epic-acyclic-hierarchy

An Epic MAY declare at most one optional `**Parent:**` referencing another Epic slug (`E11`). Cycles in the parent chain MUST be rejected deterministically by lint.

#### REQ: epic-acyclic-dependencies

An Epic MAY declare comma-separated prerequisite Epic slugs in `**Depends on:**` (`E12`). Cycles in the dependency graph MUST be rejected deterministically by lint.

#### REQ: epic-explicit-completion

An Epic MUST NOT be auto-transitioned to `Completed` by `specscore spec lint --fix` or by child completion (`E15`). When all linked child Epics and Efforts are `Completed`, tooling MAY report `completion_suggested`, while keeping `Lifecycle` unchanged until an explicit authorized completion decision is recorded with `**Completed by:**` and `**Completed at:**`.

#### REQ: epic-cross-project-associations

`Projects` and `Stage` are optional associations (`E6`, `E7`) that MUST NOT constrain or own the Epic's parent-child hierarchy.

## Acceptance Criteria

### AC: epic-lint-enforces-invariants

Given an Epic document under `spec/epics/<slug>/README.md`, when `specscore spec lint` runs, then invalid separated state values, parent cycles, dependency cycles, and unattributed completion are deterministically rejected while valid Epics pass with zero errors.

### AC: epic-never-auto-completes

Given an active Epic whose child Efforts are all `Completed`, when `specscore spec lint --fix` runs, then the Epic remains in its current `Lifecycle` status and is never auto-transitioned to `Completed`.

## Open Questions

None at this time.

---
*This document follows the https://specscore.org/feature-specification*

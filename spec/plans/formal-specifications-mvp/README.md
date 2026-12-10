---
format: https://specscore.md/plan-specification
status: Draft
---
# Plan: Formal Specifications MVP

**Status:** Draft
**Source Feature:** formal-specifications
**Date:** 2026-12-10
**Owner:** claude
**Supersedes:** —

## Summary

This plan delivers the MVP from [decision 0020](../../decisions/0020-formal-specification-product-responsibilities-and-mvp.md):

- the format changes: the `formalizes` relation, the evidence subject, the `formal:` opt-in, and the policy and invalidation semantics;
- fixes for the three `specscore` CLI defects that the proof of concept found;
- a published Lean check for Lean 4.35 or later, built on `lake check`;
- one real product rule set formalized as a pilot, to measure the cost.

It replaces the brief's seven-stage roadmap. Everything after the pilot is planned only once the pilot's evidence is in.

## Approach

### Journey

1. **The founder reviews decisions 0016–0020** and approves or amends them. Nothing below starts before that.
2. **A spec author adds the format changes** to the affected features in this repository. The changes cover `source-references`, `rehearse-differential` and `repo-config`.
3. **A CLI maintainer fixes the three defects** in `specscore/specscore-cli`. With the fixes, nested projects resolve correctly, an unknown relation is an error, and a missing binary is inconclusive.
4. **A maintainer publishes the Lean check.**
   - It runs `lake check` and adds the checks `lake check` lacks: `formalizes` links, non-vacuity witnesses, the approval record and the evidence JSON.
   - It runs on a Linux CI runner with a working sandbox.
5. **A product team formalizes one real rule set**, using an agent for proofs and a person for statements.
   - The rule set is owned by that product. Money rules belong to Paymentus, in its own repository.
   - The team records its effort for model, proofs, review and upgrades.
6. **The founder decides what comes next**, based on the pilot's numbers. The candidates are CLI verbs, Cockpit views, AI formalization lanes and a second provider.

### Ordering

- Task 1 gates everything else.
- Tasks 2 to 4 are independent of each other and can run in parallel.
- Task 5 needs tasks 3 and 4, because the Lean check emits the evidence format that task 3 defines.
- The pilot needs all of the above.
- The retrospective needs the pilot.

## Tasks

### Task 1: Review and decide on the proposal

**Id:** task-1
**Verifies:** formal-specifications#ac:optional-for-everyone-else
**Depends-On:** —
**Status:** planning

The founder reviews the idea, the feature and decisions 0016–0020, and approves, amends or rejects each through `specscore ... change-status`.

- **Observable result:** each decision is Approved or Rejected, and the idea and feature change status to match.
- **Risk:** low.
- **Complexity:** S.

### Task 2: Add the formalizes relation to source references

**Id:** task-2
**Verifies:** formal-specifications#ac:one-source-linked-from-declarations
**Depends-On:** task-1
**Status:** planning

Extend the [source-references](../../features/source-references/README.md) feature with the `formalizes` relation: where it may appear, that it points from the declaration to the REQ or AC, and that an unknown relation is an error.

- **Observable result:** the feature's REQs and ACs are lint-clean.
- **Risk:** low.
- **Complexity:** S.

### Task 3: Add the evidence subject and the formal opt-in

**Id:** task-3
**Verifies:** formal-specifications#ac:model-evidence-never-verifies-code, formal-specifications#ac:conformance-is-testing, formal-specifications#ac:stale-evidence-shown-stale
**Depends-On:** task-1
**Status:** planning

Extend [rehearse-differential](../../features/rehearse-differential/README.md) with three things:

- the evidence subject, `model` or `implementation`;
- the model and conformance evidence records;
- the invalidation table.

Extend [repo-config](../../features/repo-config/README.md) with the optional `formal:` block.

- **Observable result:** a model-evidence record cannot set an implementation verification status anywhere in the format.
- **Risk:** medium. Older readers may ignore the new field; see the feature's first open question.
- **Complexity:** M.

### Task 4: Fix the three CLI defects

**Id:** task-4
**Verifies:** formal-specifications#ac:fail-closed-and-sandboxed
**Depends-On:** task-1
**Status:** planning

File issues on `specscore/specscore-cli` for the three defects, and fix them:

- `code deps --check` silently ignores an unknown relation;
- nested projects resolve Studio links and `code deps` against the repository root;
- Rehearse reports a missing required binary as `skipped` with exit 0, when it should be inconclusive.

- **Observable result:** the Lean wallet example lints with zero errors as a nested project, and its scenarios no longer need their own `command -v` guards.
- **Risk:** low.
- **Complexity:** M.

### Task 5: Publish the Lean check

**Id:** task-5
**Verifies:** formal-specifications#ac:green-build-is-not-proof, formal-specifications#ac:fail-closed-and-sandboxed
**Depends-On:** task-3, task-4
**Status:** planning

Replace the example's `formal-audit` with a published check for Lean 4.35 or later. It:

- runs `lake check`, and maps its exit 2 to inconclusive;
- reads `formalizes` links from the exported declarations instead of loading `.olean` files in its own process;
- checks non-vacuity witnesses and the approval record;
- emits the evidence format from task 3.

Ship it with a CI recipe for a Linux runner with `bubblewrap`.

- **Observable result:** on that runner, the six failing modules in the wallet example are rejected or inconclusive, and the real model passes.
- **Risk:** medium. The approval record (fingerprint or `lake comparator` challenge) is still an open question.
- **Complexity:** M.

### Task 6: Pilot one real rule set

**Id:** task-6
**Verifies:** formal-specifications#ac:conformance-is-testing, formal-specifications#ac:green-build-is-not-proof
**Depends-On:** task-2, task-5
**Status:** planning

A product team formalizes one real rule set with a differential test against its production code:

- an agent writes the proofs;
- a person approves the statements;
- the team records its effort.

- **Observable result:**
  - the rule set's linked propositions pass the Lean check;
  - the differential test runs in the product's CI;
  - a cost record covers model, proofs, review and one toolchain upgrade.
- **Risk:** high. Proof effort may be larger than expected, and independent benchmarks suggest agents will help less than hoped.
- **Complexity:** L.

### Task 7: Retrospective and next decision

**Id:** task-7
**Verifies:** formal-specifications#ac:optional-for-everyone-else
**Depends-On:** task-6
**Status:** planning

Compare the pilot's cost with the bugs and confidence it produced. Then record a decision on each of: CLI verbs, Cockpit views, AI formalization lanes and a second provider.

- **Observable result:** a new decision record, and a follow-on plan or an explicit stop.
- **Risk:** low.
- **Complexity:** S.

## Open Questions

- Which product owns the pilot rule set? A money rule must be piloted in Paymentus, the owner of money behaviour, and not in a product's own ledger.
- Is a Linux runner with unprivileged user namespaces available in the CI used by the pilot product?

---
*This document follows the https://specscore.md/plan-specification*

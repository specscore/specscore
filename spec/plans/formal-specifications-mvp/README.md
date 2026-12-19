---
format: https://specscore.org/plan-specification
status: Executing
---
# Plan: Formal Specifications MVP

**Status:** Executing
**Source Feature:** formal-specifications
**Date:** 2026-12-10
**Owner:** claude
**Supersedes:** —

## Summary

This plan delivers the MVP from [decision 0020](../../decisions/0020-formal-specification-product-responsibilities-and-mvp.md):

- the format changes: the `formalizes` relation, the `model_proved` evidence class, the `formal:` opt-in, and the policy and invalidation semantics;
- their implementation in the `specscore` CLI and in Rehearse, plus fixes for the three CLI defects the proof of concept found;
- a published Lean check for Lean 4.35 or later, built on `lake check`;
- one real product rule set formalized as a pilot, in two parts, to measure the cost against a cheaper baseline.

It replaces the brief's seven-stage roadmap. Everything after the pilot is planned only once the pilot's evidence is in.

## Approach

### Journey

1. **The founder reviews decisions 0016–0020** and approves or amends them. Nothing below starts before that.
2. **A spec author adds the format changes** to the affected features in this repository: `source-references`, `rehearse-differential` and `repo-config`.
3. **A CLI maintainer fixes the three defects and implements the format** in `specscore/specscore-cli`: `code deps` resolves `formalizes` links and builds the reverse index; Rehearse knows the `model_proved` class, reports a missing binary as inconclusive, and reports explicitly excluded scenarios as not run.
4. **A maintainer publishes the Lean check.**
   - It runs `lake check` and adds what it lacks: the theorem-only rule, `formalizes` links, non-vacuity witnesses, the approval record for statements and models, the check on compiler overrides, and the evidence JSON.
   - It runs on a Linux CI runner with a working sandbox, with the checker and the approval record taken from the trusted base branch.
5. **A product team pilots one real rule set, in two parts.**
   - Part 1: an executable model, a differential test against the production code and property-based tests of the invariants, with no proofs. This is the cheaper baseline.
   - Part 2: propositions and proofs about the same model, an agent writing proofs and a person approving statements; then a fidelity review by someone who did not write the model.
   - The rule set is owned by that product. Money rules belong to Paymentus, in its own repository.
   - The team records its effort for each part.
6. **The founder decides what comes next**, based on what part 2 found that part 1 did not. The candidates are CLI verbs, Cockpit views, AI formalization lanes and a second provider.

### Ordering

- Task 1 gates everything else.
- Tasks 2, 3 and 4 are independent of each other and can run in parallel.
- Task 5 needs tasks 2, 3 and 4; task 6 needs tasks 3 and 4.
- Task 7 needs tasks 2, 3 and 4, because the Lean check reads the links task 2 defines and emits the evidence task 3 defines.
- Pilot part 1 needs task 6; part 2 needs tasks 5 and 7 and part 1.
- The retrospective needs both pilot parts.

## Tasks

### Task 1: Review and decide on the proposal

**Id:** task-1
**Verifies:** formal-specifications#ac:optional-for-everyone-else
**Depends-On:** —
**Status:** complete
**Note:** Founder, 2026-12-11: "Approve all five" (decisions 0016-0020), then "OK, plan and implement". Moving the Idea, the Feature and this plan to Approved is the implementing agent's reading of the second instruction, not a separate ruling.

The founder reviews the idea, the feature and decisions 0016–0020, and approves, amends or rejects each through `specscore ... change-status`. The review checks in particular that nothing in the proposal makes Lean a dependency for teams that do not opt in.

- **Observable result:** each decision is Approved or Rejected, and the idea and feature change status to match.
- **Risk:** low.
- **Complexity:** S.

### Task 2: Add the formalizes relation to source references

**Id:** task-2
**Verifies:** formal-specifications#ac:one-source-linked-from-declarations
**Depends-On:** task-1
**Status:** complete
**Evidence:** https://github.com/specscore/specscore/pull/128

Extend the [source-references](../../features/source-references/README.md) feature with the `formalizes` relation: its source is a proposition, its target a REQ or AC, it is written on a comment-prefixed line in the proposition's doc comment, and the reverse index is generated.

- **Observable result:** the feature's REQs and ACs are lint-clean.
- **Risk:** low.
- **Complexity:** S.

### Task 3: Add the model evidence class and the formal opt-in

**Id:** task-3
**Verifies:** formal-specifications#ac:model-evidence-never-verifies-code, formal-specifications#ac:conformance-is-testing, formal-specifications#ac:stale-evidence-shown-stale, formal-specifications#ac:optional-for-everyone-else
**Depends-On:** task-1
**Status:** complete
**Evidence:** https://github.com/specscore/specscore/pull/128

Extend [rehearse-differential](../../features/rehearse-differential/README.md) with:

- the `model_proved` evidence class;
- the model and conformance evidence records;
- the invalidation table and the meaning of stale;
- explicit exclusion of formal scenarios, reported as not run.

Extend [repo-config](../../features/repo-config/README.md) with the optional `formal:` block. Extend rehearse-differential's `ai-proposal-authority-guard` and `category-f-cci-cache-and-dirty-guard` to cover `model_proved`.

- **Observable result:** the format gives a model-evidence record no way to set an implementation verification status, and a reader that does not know `model_proved` rejects it.
- **Risk:** low.
- **Complexity:** M.

### Task 4: Fix the three CLI defects

**Id:** task-4
**Verifies:** formal-specifications#ac:fail-closed-and-sandboxed
**Depends-On:** task-1
**Status:** complete
**Implemented-by:** specscore/specscore-cli@7997615a35c6f50144534cbbc06712b58d786498
**Note:** Landed in specscore-cli#258, released in 0.65.5; the wallet scenarios dropped their command -v guards in this repository's follow-up.
**Evidence:** https://github.com/specscore/specscore-cli/pull/258

File issues on `specscore/specscore-cli` for the three defects, and fix them:

- nested projects resolve Studio links and `code deps` against the repository root;
- Rehearse reports a missing required binary as `skipped` with exit 0, when it should be inconclusive;
- `code deps` scans gitignored build output and fails on compiled binaries.

- **Observable result:** the Lean wallet example lints with zero errors as a nested project, `code deps` runs on it after a build without `--path`, and its scenarios no longer need their own `command -v` guards.
- **Risk:** low.
- **Complexity:** M.

### Task 5: Implement formalizes in the CLI

**Id:** task-5
**Verifies:** formal-specifications#ac:one-source-linked-from-declarations, formal-specifications#ac:optional-for-everyone-else
**Depends-On:** task-2, task-3, task-4
**Status:** complete
**Implemented-by:** specscore/specscore-cli@b3fbf83c1547c44dfc9caaffeb43e213bf4ee750
**Note:** Landed in specscore-cli#265, released in 0.66.0.
**Evidence:** https://github.com/specscore/specscore-cli/pull/265

Teach `specscore code deps` the `formalizes` relation: resolve each target to an existing REQ or AC, report an unresolvable one as an error, and list the directive locations (file and line) per requirement; the Lean check of task 7 attaches the declaration names, so SpecsCore needs no Lean parser. Teach the CLI's configuration loader the optional `formal:` block, validating that each listed project exists and pins its toolchain.

- **Observable result:** `code deps --check` on the Lean wallet example reports no unknown relation; the reverse index replaces the example's hand-kept formalization table; a malformed `formal:` block is a configuration error.
- **Risk:** low.
- **Complexity:** S.

### Task 6: Implement the evidence changes in Rehearse

**Id:** task-6
**Verifies:** formal-specifications#ac:model-evidence-never-verifies-code, formal-specifications#ac:conformance-is-testing, formal-specifications#ac:stale-evidence-shown-stale, formal-specifications#ac:optional-for-everyone-else
**Depends-On:** task-3, task-4
**Status:** complete
**Implemented-by:** specscore/specscore-cli@b3fbf83c1547c44dfc9caaffeb43e213bf4ee750
**Note:** Landed in specscore-cli#265, released in 0.66.0.
**Evidence:** https://github.com/specscore/specscore-cli/pull/265

Implement task 3's format in Rehearse: derive `model_proved` from the provider check output (a provider-supplied class is rejected) under the extended guards, never derive an implementation status from it, record conformance evidence (method, seed, case count, input domain, mismatches) as testing, show evidence as stale when its recorded inputs changed, and support excluding formal scenarios with a not-run report.

- **Observable result:** a run of the wallet example's scenarios records the model scenario as `model_proved` and the conformance scenario as testing; with the formal scenarios excluded, the report lists them as not run; and a project with no `formal:` block, on a machine with no Lean, runs exactly as before.
- **Risk:** medium. Existing evidence consumers must be checked for an older Rehearse reading new records.
- **Complexity:** M.

### Task 7: Publish the Lean check

**Id:** task-7
**Verifies:** formal-specifications#ac:green-build-is-not-proof, formal-specifications#ac:fail-closed-and-sandboxed
**Depends-On:** task-2, task-3, task-4
**Status:** complete
**Implemented-by:** specscore/specscore-cli@b3fbf83c1547c44dfc9caaffeb43e213bf4ee750
**Note:** Landed in specscore-cli#265, released in 0.66.0.
**Evidence:** https://github.com/specscore/specscore-cli/pull/265

Replace the example's `formal-audit` with a published check for Lean 4.35 or later, shipped as a Lake package in `lean/` of `specscore/specscore-cli` and versioned with the CLI's tags (founder, 2026-12-11, decision dialog: "lean/ in specscore-cli (Recommended)"). It:

- runs `lake check` and maps its exit 2 to inconclusive;
- rejects any linked declaration that is not a theorem;
- reads `formalizes` links, like compiler-override attributes, from the compiled environment, since Lean's kernel export carries neither; that step loads compiled `.olean` files, so it runs in its own credential-free container or virtual machine, separate from `lake check`'s build sandbox;
- checks non-vacuity witnesses and the approval record, including the model definitions behind each statement;
- rejects compiler overrides of those definitions that the kernel does not check;
- emits the provider check output from task 3: the facts per declaration, with no `evidence_class` (Rehearse derives it).

Ship it with a CI recipe for a Linux runner with `bubblewrap`, which takes the checker, the approval record, the toolchain allow-list and the scenario definitions from the base branch.

- **Observable result:** on that runner, every failing module in the wallet example is rejected, a model changed after approval fails, the real model passes, and a run without a working sandbox is inconclusive.
- **Risk:** medium. The approval record is fingerprints with a model digest, as in the proof of concept (founder, 2026-12-11: "Fingerprints (Recommended)"); a toolchain upgrade therefore asks for re-approval.
- **Complexity:** M.

### Task 8: Pilot, part 1 — executable model and differential test

**Id:** task-8
**Verifies:** formal-specifications#ac:conformance-is-testing
**Depends-On:** task-6
**Status:** planning

A product team writes an executable Lean model of one real rule set, a differential test of its production code against it, and property-based tests of the rule set's intended invariants, with no propositions or proofs yet. Together these are the no-prover baseline from [decision 0017](../../decisions/0017-lean-4-first-formal-provider.md). The model is written in Lean so that part 2 can reuse it; the team also estimates what the same model would have cost in the product's own language.

- **Observable result:**
  - the differential and property-based tests run in the product's CI, and their evidence is recorded as testing;
  - a cost record covers the model and the tests, with the estimate for a model in the product's language;
  - every bug the test finds is logged.
- **Risk:** medium.
- **Complexity:** M.

### Task 9: Pilot, part 2 — propositions, proofs and fidelity review

**Id:** task-9
**Verifies:** formal-specifications#ac:green-build-is-not-proof, formal-specifications#ac:one-source-linked-from-declarations
**Depends-On:** task-5, task-7, task-8
**Status:** planning

The same team states propositions about the part 1 model and links them to the REQs:

- an agent writes the proofs;
- a person approves each statement and the model behind it;
- someone who did not write the model reviews fidelity against the REQs, with one deliberately wrong proposition seeded to test the review.

- **Observable result:**
  - the linked propositions pass the Lean check;
  - a fidelity review record exists, and says whether the seeded error was caught;
  - a cost record covers proofs, review and one toolchain upgrade;
  - every bug found that part 1 had not found is logged.
- **Risk:** high. Proof effort may be larger than expected, and published benchmarks suggest agents will help less than hoped.
- **Complexity:** L.

### Task 10: Retrospective and next decision

**Id:** task-10
**Verifies:** formal-specifications#ac:optional-for-everyone-else
**Depends-On:** task-9
**Status:** planning

Compare part 2's cost with what it found beyond part 1, and use part 1's estimate to judge whether writing the model in Lean rather than in the product's own language paid off. Then record a decision on each of: CLI verbs, Cockpit views, AI formalization lanes and a second provider. If part 2 found nothing that part 1 missed, the default is to keep formal proofs optional and rare.

- **Observable result:** a new decision record, and a follow-on plan or an explicit stop.
- **Risk:** low.
- **Complexity:** S.

## Open Questions

- Which product owns the pilot rule set? A money rule must be piloted in Paymentus, the owner of money behaviour, and not in a product's own ledger.
- Is a Linux runner with unprivileged user namespaces available in the CI used by the pilot product?

---
*This document follows the https://specscore.org/plan-specification*

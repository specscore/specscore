---
format: https://specscore.md/decision-specification
status: In Review
---

# Decision: Formal Specifications: Product Responsibilities, Conformance Strategy and MVP

**Status:** In Review
**Date:** 2026-12-10
**Owner:** claude
**Tags:** architecture,rehearse,codegrapher,workbench,cockpit,mvp
**Source Idea:** —
**Supersedes:** —
**Superseded By:** —

## Context

The brief proposed responsibilities for SpecsCore, Rehearse, Sneat Workbench, Sneat Cockpit and CodeGrapher, a provider architecture for many formal tools, and a seven-stage roadmap. The proof of concept ran end to end with: Lean source files; a doc-comment directive; a JSON-lines oracle compiled from the model (68 lines); a per-declaration audit (about 280 lines); three Rehearse scenarios using only `bash` steps; and a Go differential test. No SpecsCore, Rehearse, Workbench, Cockpit or CodeGrapher change was needed to run it. Three existing defects were found: nested SpecsCore projects resolve links against the repository root; Rehearse reports a missing required binary as `skipped` with exit 0; `code deps` scans gitignored build output and fails on Lean's compiled binaries. (An earlier claim that `code deps --check` drops `formalizes` silently was retracted: the directives tested lacked the required comment prefix. With the prefix, the CLI correctly reports an unknown relation.) Lean 4.35 and later already ship the sandboxed kernel check (`lake check`) and statement comparison (`lake comparator`) that a custom checker would otherwise have to provide.

## Decision

1. **Responsibilities** are as in the [formal-specifications Product Responsibilities table](../features/formal-specifications/README.md#product-responsibilities): SpecsCore owns semantics and links; Rehearse runs checks and records evidence; the provider (Lean tooling) builds, audits and executes the model; CodeGrapher indexes links for impact; Workbench runs workflows and sandboxes; Cockpit displays dimensions and approvals. No product duplicates another's role.
2. **No provider-neutral abstraction yet.** A provider is a command with a *check* capability (per-declaration model evidence JSON) and an optional *execute* capability (JSON-lines oracle), run from a Rehearse scenario. A shared interface is designed when the second provider (most likely TLA+) is integrated.
3. **Conformance strategy:** the executable reference model plus differential testing (and property-based testing where an oracle is impractical). Formally verified production code is out of scope.
4. **MVP** = the format changes (`formalizes`, the `model_proved` evidence class, `formal:` opt-in, policy and invalidation semantics) + a published Lean check for Lean 4.35 or later, which runs `lake check` and adds only what it lacks (the theorem-only rule, resolving `formalizes` links, non-vacuity witnesses, the approval record for statements and models, the check on compiler overrides, the evidence JSON) + the three CLI defect fixes + one real product rule set formalized as a pilot. No custom proof checker is built. Everything else in the brief's roadmap (CLI verbs, Cockpit views, AI formalization lanes, more providers) waits for the pilot's evidence.

## Rationale

The PoC showed the expensive-looking parts of the roadmap are already served by existing seams: Rehearse runs any command, so a dedicated Lean step kind adds little; Lean's own tools cover editing and diagnostics; the format needs two small additions to stop overclaiming. Defining a cross-tool provider interface now would encode Lean's shape (proofs, axioms) as the general one, which fits TLA+ (traces, model checking) and Alloy (bounded instances) badly.

## Declined Alternatives

### Build the seven-stage roadmap as proposed

Declined: stages 2–6 assume tooling the PoC did not need. Re-plan after the pilot.

### A `lean` Rehearse step kind in the MVP

Declined for now: a `bash` step that runs `lake` does the same, and the step kind would inherit Rehearse's current `skipped`-on-missing-binary behaviour. Reconsider once missing binaries are inconclusive.

### `wb specs formalize|verify|evidence` CLI verbs

Declined for the MVP: `wb` has no `specs` namespace and delegates spec work to the `specscore` CLI. Any new verbs belong in `specscore`, after the pilot.

## Consequences at Decision Time

- Positive: the MVP is small, mostly format and one audit tool; nothing becomes a mandatory dependency.
- Positive: the pilot produces real cost data (agent proof attempts, human review time) before larger investment.
- Negative: until Cockpit shows dimensions, evidence is read from JSON and scenario output.
- Negative: the second provider will force an interface redesign — accepted, as it will be informed by two real cases.

## Observed Consequences

None observed yet.

## Affected Features

- formal-specifications
- source-references
- rehearse-differential
- repo-config

---
*This document follows the https://specscore.md/decision-specification*

---
format: https://specscore.md/decision-specification
status: In Review
---

# Decision: Formal Verification and Evidence Semantics

**Status:** In Review
**Date:** 2026-12-10
**Owner:** claude
**Tags:** evidence,verification,policy,ai-agents,rehearse
**Source Idea:** —
**Supersedes:** —
**Superseded By:** —

## Context

The proof of concept measured what Lean 4.36.0 actually reports. A `sorry` placeholder is a warning and the build exits 0. A custom axiom compiles with no diagnostic at all. `native_decide` adds a compiler-trust axiom. A proposition whose hypotheses can never hold is "proved" with standard axioms. A proposition weakened under its approved name compiles cleanly. Five of six cheating formalizations built with exit code 0. Separately, Rehearse's draft evidence taxonomy (`rehearse-differential`) classifies evidence by how it was obtained (`deterministically_verified`, …) but not by *what it is about*, so a passing proof check bound to an AC with `**Verifies:**` would mark the AC verified although only a model was checked. AI agents are expected to write most proofs, and an agent under pressure to make a check pass has every cheat above available.

Lean 4.35 added two upstream checkers. `lake check` replays the build through the kernel and rejects any non-standard axiom; `lake comparator` checks that each named theorem in a solution proves exactly the statement in a trusted challenge. Both build inside a `bwrap` sandbox that needs Linux; on macOS they exit 2. Run without the sandbox on the proof of concept's own code, `lake check` rejected the placeholder, custom-axiom and `native_decide` cheats and **accepted** the vacuous and the weakened theorems, which use only standard axioms. `lake comparator`, given a challenge generated from the approved statements, accepted the real proofs and rejected the weakened theorem ("statement do not match"). Receipts are in the [research report](../features/formal-specifications/research.md#local-receipts).

## Decision

1. **An exit code is never evidence.** A provider reports per linked declaration: transitive axioms, placeholder use, non-vacuity, and statement identity. Where the toolchain has its own kernel check (Lean: `lake check`), the provider runs it and builds only what it lacks: non-vacuity, the `formalizes` links, approved statements and the evidence record.
2. **Default proof policy:** no placeholder; axioms within the provider's standard set (Lean: `propext`, `Classical.choice`, `Quot.sound`); a non-vacuity witness for every linked proposition with a hypothesis; every approved statement unchanged and present. Extra axioms only by explicit configuration, named in the evidence.
3. **Humans approve propositions; proofs are free.** A person approves each statement; the approval record (a fingerprint, or a `lake comparator` challenge) is generated from the source, never hand-edited. Changing or deleting an approved proposition fails the policy until re-approved. Proofs may be rewritten by anyone, including agents; the deterministic verifier judges them.
4. **Every evidence record has a subject**, `model` or `implementation`. Model evidence never sets an implementation verification status.
5. **Conformance evidence is testing.** It records method, seed, case count, input domain and mismatches, and is labelled as testing on the inputs tried.
6. **Invalidation follows the table in** [formal-specifications `invalidation-rules`](../features/formal-specifications/README.md#req-invalidation-rules); stale evidence is shown as stale.
7. **A checker that could not run is inconclusive**, never a pass: a missing toolchain, or `lake check` exiting 2 for lack of a sandbox.

## Rationale

These rules close each cheat the proof of concept demonstrated. Lean already exposes what is needed: `lake check` and `lake comparator` upstream, and `collectAxioms`, doc strings and statement expressions for a small audit (154 lines of Lean in the proof of concept). SpecsCore therefore needs no checker of its own, only the links, the non-vacuity rule, the approval record and the evidence semantics. Approving statements rather than proofs puts human attention where it matters — on *what* is claimed — and lets agents do the expensive part. Separating subject from method keeps the existing `evidence_class` meaning intact and makes the overclaim impossible to express.

## Declined Alternatives

### Trust the build with warnings as errors

`-DwarningAsError=true` catches `sorry` but not custom axioms, `native_decide`, vacuity or weakening. Declined as insufficient alone; recommended in addition.

### Rely on `lake check` alone

It is upstream, sandboxed and replays the kernel. Declined as insufficient alone: it accepted the vacuous and the weakened theorems, because both use only standard axioms. Required in addition.

### Encode "about the model" as new `evidence_class` values

Fails closed in old readers (unknown classes are rejected), which is attractive. Declined for now because it mixes two questions — how evidence was obtained and what it is about — into one enum; kept as the main open question.

### Let the authoring agent certify its own proofs

Declined: the agent is not the authority on its own proof (the verifier is), and is never the authority on whether the proposition is the right one (a person is).

## Consequences at Decision Time

- Positive: an agent cannot turn a red check green by weakening, deleting or assuming; it can only change proofs.
- Positive: reviewers review statements, not tactic scripts.
- Negative: every statement change needs a human approval round trip, including mechanical ones after a toolchain upgrade (re-confirmation).
- Negative: the `rehearse-differential` evidence model gains a field that its consumers must honour.
- Negative: the strict gate (`lake check`, `lake comparator`) needs a Linux runner with unprivileged user namespaces; on a developer Mac only the unsandboxed audit of trusted code is available.
- Negative: `lake check` also rejects `bv_decide` proofs (each adds its own `_native` axiom), although Lean's reference treats `bv_decide`'s trusted code as vetted. A project that wants them must allow those axioms explicitly.

## Observed Consequences

None observed yet.

## Affected Features

formal-specifications, rehearse-differential, source-references

---
*This document follows the https://specscore.md/decision-specification*

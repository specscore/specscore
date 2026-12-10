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

The proof of concept measured what Lean 4.36.0 actually reports. A `sorry` placeholder is a warning and the build exits 0. A custom axiom compiles with no diagnostic at all. `native_decide` adds a compiler-trust axiom. A proposition whose hypotheses can never hold is "proved" with standard axioms. A proposition weakened under its approved name compiles cleanly. Linked to a requirement, a declaration that is an `unsafe def` rather than a theorem also compiles, and so does a vacuous theorem whose "witness" proves something else. Seven of eight cheating formalizations built with exit code 0. Separately, Rehearse's draft evidence taxonomy (`rehearse-differential`) classifies evidence by how it was obtained (`deterministically_verified`, …) but not by *what it is about*, so a passing proof check bound to an AC with `**Verifies:**` would mark the AC verified although only a model was checked. AI agents are expected to write most proofs, and an agent under pressure to make a check pass has every cheat above available.

Lean 4.35 added two upstream checkers. `lake check` replays the build through the kernel and rejects any non-standard axiom; `lake comparator` checks that each named theorem in a solution proves exactly the statement in a trusted challenge. Both build inside a `bwrap` sandbox that needs Linux; on macOS they exit 2. Run without the sandbox on the proof of concept's own code, `lake check` rejected the placeholder, custom-axiom and `native_decide` cheats and **accepted** the `unsafe def`, both vacuous theorems (with and without a bogus witness) and the weakened theorem, none of which uses a non-standard axiom. `lake comparator`, given a challenge generated from the approved statements, accepted the real proofs and rejected the weakened theorem ("statement do not match"). Receipts are in the [research report](../features/formal-specifications/research.md#local-receipts).

## Decision

1. **An exit code is never evidence.** A provider reports per linked declaration: transitive axioms, placeholder use, non-vacuity, and statement identity. Where the toolchain has its own kernel check (Lean: `lake check`), the provider runs it and builds only what it lacks: the theorem-only rule, non-vacuity, the `formalizes` links, approved statements and models, the check on compiler overrides of the model, and the evidence record.
2. **Default proof policy:** every linked declaration is a theorem; no placeholder; axioms within the provider's standard set (Lean: `propext`, `Classical.choice`, `Quot.sound`); for every linked proposition with a hypothesis, a witness theorem, under the same policy, whose statement is exactly that the hypotheses can hold together; every approved statement unchanged and present, with unchanged model definitions behind it; no compiler override of those definitions that the kernel does not check. Axioms beyond the standard set are out of scope for the MVP: `native_decide` and `bv_decide` axioms are named per use, and whether `lake comparator` can permit them by pattern is untested.
3. **Humans approve propositions; proofs are free.** A person approves each statement, the model definitions it depends on, and its `formalizes` links; the approval record is generated from the source, never hand-edited: fingerprints with a model digest and the approved links, or a `lake comparator` challenge with a link record beside it and either a model digest or generation against the approved commit's model. A comparator challenge checks theorem statements only; it never sees `formalizes` links. A linked proposition without an approval fails. Changing or deleting an approved proposition, or changing a model definition behind one, fails the policy until re-approved. Proofs may be rewritten by anyone, including agents; the deterministic verifier judges them.
4. **Model evidence has its own class**, `model_proved`, added to the `rehearse-differential` taxonomy. Unknown classes already fail validation there, so a reader that does not know the class rejects the record instead of counting it as verification of code: the change fails closed. Model evidence never sets an implementation verification status.
5. **Conformance evidence is testing.** It records method, seed, case count, input domain and mismatches, and is labelled as testing on the inputs tried.
6. **Invalidation follows the table in** [formal-specifications `invalidation-rules`](../features/formal-specifications/README.md#req-invalidation-rules); stale evidence is shown as stale.
7. **A checker that could not run is inconclusive**, never a pass: a missing toolchain, or `lake check` exiting 2 for lack of a sandbox.

## Rationale

These rules close each cheat the proof of concept demonstrated. Lean already exposes what is needed: `lake check` and `lake comparator` upstream, and `collectAxioms`, doc strings and statement expressions for a small audit (about 340 lines of Lean in the proof of concept). SpecsCore therefore needs no checker of its own, only the links, the non-vacuity rule, the approval record and the evidence semantics. Approving statements rather than proofs puts human attention where it matters — on *what* is claimed — and lets agents do the expensive part. A separate class for model evidence makes the overclaim impossible to express, and fails closed in readers that predate it.

## Declined Alternatives

### Trust the build with warnings as errors

`-DwarningAsError=true` catches `sorry` but not custom axioms, `native_decide`, vacuity or weakening. Declined as insufficient alone; recommended in addition.

### Rely on `lake check` alone

It is upstream, sandboxed and replays the kernel. Declined as insufficient alone: it accepted the `unsafe def`, both vacuous theorems and the weakened theorem, because none uses a non-standard axiom. Required in addition.

### A separate `subject` field (`model` / `implementation`) on every evidence record

Cleaner in principle: it keeps "how the evidence was obtained" and "what it is about" as two fields. Declined: an older reader ignores a field it does not know and would count a model proof as verification of code, so the change fails open. A field can be added later together with a schema version that old readers reject.

### Let the authoring agent certify its own proofs

Declined: the agent is not the authority on its own proof (the verifier is), and is never the authority on whether the proposition is the right one (a person is).

## Consequences at Decision Time

- Positive: an agent cannot turn a red check green by weakening, deleting or assuming; it can only change proofs.
- Positive: reviewers review statements, not tactic scripts.
- Negative: every statement change needs a human approval round trip, including mechanical ones after a toolchain upgrade (re-confirmation).
- Negative: every change to a model definition behind an approved statement needs one too, even a refactoring that keeps every proof passing. Behaviour work on a formalized model therefore always waits for a reviewer.
- Negative: the `rehearse-differential` taxonomy gains a sixth class, which mixes what the evidence is about into an enum that otherwise says how it was obtained.
- Negative: the strict gate (`lake check`, `lake comparator`) needs a Linux runner with unprivileged user namespaces; on a developer Mac only the unsandboxed audit of trusted code is available.
- Negative: `lake check` also rejects `bv_decide` proofs (each adds its own `_native` axiom), although Lean's reference treats `bv_decide`'s trusted code as vetted. The MVP therefore does not allow them.

## Observed Consequences

None observed yet.

## Affected Features

- formal-specifications
- rehearse-differential
- source-references

---
*This document follows the https://specscore.md/decision-specification*

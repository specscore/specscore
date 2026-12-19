---
format: https://specscore.org/idea-specification
status: Specified
---

# Idea: Progressive Formalization with Lean 4

**Status:** Specified
**Date:** 2026-12-10
**Owner:** claude
**Promotes To:** formal-specifications
**Supersedes:** —
**Related Ideas:** —

## Problem Statement

How might we let a team make a few critical requirements machine-checkable, without making anyone else learn formal methods?

## Context

AI agents now write most of the implementation. Two human abilities matter more as a result: saying what is wanted, and knowing whether it was achieved. SpecsCore covers the first with Markdown requirements and acceptance criteria, and the second with [Rehearse](https://specscore.md/rehearse) scenarios. Both are informal or example-based. For a handful of rules — money movements, allocation, lifecycle invariants — a counterexample costs real money, and examples are not enough.

Lean 4 is a functional language whose propositions are machine-checked. One Lean file can hold an executable model of the behaviour, the properties that model must have, and their proofs. The [Lean wallet example](../../examples/lean-wallet/README.md) tried this on a paid + bonus credit wallet and ran it with real tooling:

- the first-draft wallet model compiles on core Lean 4.36.0 with no Mathlib;
- seven of eight cheating formalizations (`sorry`, a custom axiom, `native_decide`, an `unsafe def` posing as a proof, a vacuous hypothesis with and without a bogus witness, a weakened statement) build with exit code 0; Lean's own `lake check` accepts four of them, and a per-declaration audit rejects all seven;
- the proved model differs from the production rules it was based on in four ways no proof could reveal;
- a Go implementation agrees with the model on 5,039 differential cases, and a seeded rounding bug is caught.

Prior art: AWS Cedar (Lean models, proofs and differential random testing against the Rust implementation), the Meaningful Engineering principle that verification must scale with generation, and the backstage non-goal of *mandating* theorem proving. Research and comparison with TLA+, Alloy, Dafny, F*, Rocq, SMT, contracts and property-based testing: [formal-specifications/research.md](../features/formal-specifications/research.md).

## Recommended Direction

Make **progressive formalization** a SpecsCore principle: *specifications are as informal as human understanding needs and as formal as machine checking can practically make them*. Formalization is optional, per requirement, and justified by risk. A product may have thousands of Markdown requirements and five formally checked invariants.

Represent formalization as **independent evidence dimensions**, not a maturity ladder. A proof about a model and an integration test about a deployment establish different things; neither is "higher". For each REQ or AC, report separately: intent approved, formalized, formalization reviewed for fidelity, model proofs valid under policy, implementation conformance, evidence freshness and accepted assumptions.

Adopt Lean 4 as the first, optional formal provider, with formal content in native `.lean` files linked to requirements by a `-- specscore:formalizes` line in the proposition's doc comment. Make the executable model the bridge to production code: differential testing against it is the conformance evidence, recorded as testing, never as proof. The MVP needs almost no new tooling: the example ran on plain Rehearse `bash` steps, a JSON oracle and an audit program of about 340 lines.

Progressive formalization in one picture: every requirement starts in Markdown, and only the few that justify it gain formal evidence. Each step adds a separate dimension; none replaces the ones before it.

```mermaid
flowchart TB
    A["All requirements<br/>Markdown REQs + ACs"] --> B["Most<br/>+ Rehearse scenarios, property-based tests"]
    B --> C["A few critical invariants<br/>+ formal model and propositions (Lean)"]
    C --> D["+ proofs under policy<br/>(about the model)"]
    C --> E["+ differential tests against the model<br/>(about the code; testing)"]
```

## Alternatives Considered

- **Markdown-embedded Lean as the canonical source.** Loses Lake builds, imports, editor support and diagnostics positions, and invites two editable copies. Kept as a rendering of native declarations, not a source.
- **A provider-neutral formal verification abstraction first.** TLA+, Alloy and Lean differ in what they produce (traces, counterexamples, proofs). Designing the common interface before a second provider exists would encode Lean's shape as the general one.
- **A reference model in the product's own language, with property-based and differential testing, and no prover.** Much cheaper and readable by every engineer; it gives the oracle half of the Cedar pattern. It samples inputs, so it cannot show a property holds for every input or expose a vacuous or weakened statement. It is the baseline the pilot must beat ([0017](../decisions/0017-lean-4-first-formal-provider.md)).
- **Dafny or TLA+ as the first provider.** Dafny verifies implementation code and compiles to Go, but its proofs are SMT-driven and brittle for review; TLA+ is the better tool for concurrency and liveness and remains the recommended second provider. Lean's single language for executable model, properties and proofs fits the "reference model + conformance" strategy best.
- **Do nothing; rely on property-based testing.** PBT is cheaper and stays the default for most rules. It cannot show a property holds for every input or expose a vacuous or weakened statement; that gap is what this idea addresses, only where the risk justifies it.

## MVP Scope

One requirement set formalized end to end in a real repository, with evidence a reviewer can trust: native `.lean` sources linked by `specscore:formalizes`; Lean's own sandboxed `lake check` (it rejects placeholders and unapproved axioms) plus a small audit for what it does not catch (declarations that are not theorems, vacuous propositions, and statements or models changed since approval); Rehearse scenarios that check the model and run differential conformance; and evidence that never reports a model proof as implementation verification. Timebox: the pilot itself (the plan's last two build tasks) gets two weeks of one team's time; an overrun is a result to record, not a reason to extend.

## Not Doing (and Why)

- Mandatory formal methods for any SpecsCore user — the backstage `semantics-of-systems` non-goal and progressive adoption both forbid it.
- A custom theorem prover, Lean editor or Markdown-to-Lean compiler — Lean, Lake, the Lean language server and Verso exist.
- Formally verified production Go or TypeScript — no mature path exists; Aeneas (Rust to Lean) shows the cost. Conformance testing against the model is the practical bridge.
- A single "formally verified %" score — it would suggest a system is verified because some requirements have proofs.
- A generic multi-provider plug-in interface before a second provider is needed.

## Key Assumptions to Validate

| Tier | Assumption | How to validate |
|------|------------|-----------------|
| Must-be-true | A reviewer who does not know Lean can judge whether a proposition says what the requirement means | Fidelity review of the pilot's propositions by a product owner who did not write them. A plain-language explanation may help, but the reviewer judges the statement against the REQ; an AI-written explanation is an aid, never evidence. Seed one deliberately wrong proposition and record whether the review catches it |
| Must-be-true | AI agents can write and repair proofs for product-scale models at acceptable cost | Formalize one more real rule set (for example 1dollar.spot allocation) with an agent; record attempts, tokens and human time |
| Should-be-true | Differential testing against the model finds bugs that the product's own tests miss | Run the oracle against a real implementation and compare with its existing test suite |
| Should-be-true | Teams will keep the formal model in step with requirement changes | Track staleness signals over one quarter on the pilot repository |
| Might-be-true | TLA+ is needed for the concurrency properties (allocation races, idempotency) | Try the 1dollar.spot exclusive-allocation rule in Lean first; switch only if the model needs temporal properties |

## SpecsCore Integration

- **New Features this would create:** formal-specifications
- **Existing Features affected:** source-references (new `formalizes` relation), rehearse-differential (a `model_proved` evidence class), repo-config (opt-in `formal:` block), acceptance-criteria (dimensions in AC status views)
- **Dependencies:** decisions 0016–0020 (Approved 2026-12-11)

## Decision Summary

As of 2026-12-11. The founder approved decisions 0016–0020 ("Approve all five") and then said "OK, plan and implement". Moving this Idea, the formal-specifications Feature and the MVP plan to Approved is the implementing agent's reading of that second instruction, not a separate ruling. The strategic-document proposals below are not applied.

| Outcome | Items |
|---|---|
| **Done in specscore/specscore#127** | Research report; the runnable Lean wallet example; the [Lean as Specification](../../docs/lean-as-specification.md) page; this Idea and the formal-specifications Feature; decisions 0016–0020; the [MVP plan](../plans/formal-specifications-mvp/README.md) |
| **Approved 2026-12-11** | 0016 progressive formalization as a principle; 0017 Lean 4 as the first optional provider (core only, 4.35 minimum); 0018 native `.lean` files linked by `specscore:formalizes`; 0019 evidence semantics (exit code is not evidence, theorem-only, witnesses, approved statements and models, a separate evidence class for model results); 0020 responsibilities and the small MVP |
| **Recommended against** | Mandatory formal methods; Mathlib by default; build success as proof; executable Lean in Markdown; a custom prover, editor or compiler; a "% verified" score; the seven-stage roadmap; a `lean` Rehearse step kind now; `wb specs` verbs; a provider abstraction before a second provider; AI-written statements without human approval |
| **Deferred until the pilot** | TLA+ as a second provider; CLI verbs; Cockpit views; AI formalization lanes |
| **Uncertain** | Whether a later version replaces the MVP's fingerprint approval record (chosen 2026-12-11) with a `lake comparator` challenge; who approves statements; where shared models live; the real cost of proofs with agents; Linux sandbox availability in product CI |
| **Next steps** | The [MVP plan](../plans/formal-specifications-mvp/README.md): tasks 1–3 are done (approvals and the format changes); task 4 (three CLI defects) is in progress in `specscore/specscore-cli`; then the CLI tasks 5–7 and the pilot, tasks 8–10 |

## Strategic Document Proposals

Proposals only. Each document has its own owner and change process, and none is edited by this change.

- **Meaningful Engineering manifesto (next version, through its comment window):** under "Verification must scale with generation", add: *"Formalize where the cost of being wrong justifies it. A proof covers a model; tests tie the model to the code. Never report one as the other."*
- **Sneat developer-tools vision:** name sandboxed formal checks as a Workbench responsibility, and evidence dimensions (never a single score) as a Cockpit view.
- **Ecosystem overview:** list Lean 4 as an optional SpecsCore formal provider, with Rehearse running its checks and the executable model as a differential-test oracle.

## Open Questions

- Who may approve a proposition's statement: the requirement owner only, or any reviewer with the formal-model role?
- Where should shared formal models live when several products reuse one (for example a Paymentus wallet model)?

---
*This document follows the https://specscore.org/idea-specification*

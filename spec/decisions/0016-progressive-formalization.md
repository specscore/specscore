---
format: https://specscore.md/decision-specification
status: In Review
---

# Decision: Progressive Formalization Is Optional, Risk-Driven and Reported as Dimensions

**Status:** In Review
**Date:** 2026-12-10
**Owner:** claude
**Tags:** principles,formal-methods,evidence,verification
**Source Idea:** —
**Supersedes:** —
**Superseded By:** —

## Context

SpecsCore was asked to evaluate Lean 4 as a formal-specification language and "progressive formalization" as a foundational principle. Two pressures meet here. AI agents write more of the implementation, so "has the intent been achieved?" needs stronger evidence for the rules where a mistake is costly. But the ecosystem is built on progressive adoption (Sneat Dev decision 7), and the backstage `semantics-of-systems` idea lists *mandating* formal theorem proving as a non-goal. The proof of concept ([`examples/lean-wallet`](../../examples/lean-wallet/README.md)) showed that a proof and a test establish different things: a proof covers every input to a model, a differential test covers the inputs tried against real code, and neither says whether the model means what the requirement means.

## Decision

Adopt **progressive formalization** as a SpecsCore principle: *specifications are as informal as human understanding needs and as formal as machine checking can practically make them.* Formalization is optional, chosen per requirement, and justified by risk. Its results are reported as **independent evidence dimensions** — intent approval, formalization, fidelity review, model proof status, implementation conformance, freshness and accepted assumptions — never as a linear maturity level, a single score or a percentage.

## Rationale

A linear ladder (prose → ACs → tests → contracts → proofs → verified code) implies a proof is "more assurance" than a test. It is not: a proof of a model says nothing about the deployed Go code, and an integration test says nothing about inputs nobody tried. Treating them as dimensions lets a reviewer see what is actually established and stops a dashboard from implying a system is verified because some requirements have proofs. Keeping formalization optional and risk-driven matches how teams will actually use it: a product may have thousands of Markdown requirements and five formally checked invariants.

## Declined Alternatives

### A linear maturity model

Easy to explain and to chart. Declined because it ranks incomparable evidence and encourages formalizing for the score rather than for risk.

### Graph of evidence only, no named dimensions

The underlying data is a graph (requirement → proposition → proof → evidence). Declined as the *presentation*: people need a small, fixed set of questions answered per requirement. The graph stays the storage model.

### Not adopting the principle

Leave formal methods to individual teams. Declined because without shared semantics, the first team to wire a theorem prover into CI will report "verified" from an exit code.

## Consequences at Decision Time

- Positive: formal methods can be introduced for one requirement without touching the rest; evidence cannot overclaim by construction.
- Positive: the same dimensions apply to non-formal evidence (tests, runtime observations).
- Negative: status views get wider than a single badge; tooling must compute several dimensions.
- Negative: the principle needs a wording change in Meaningful Engineering material, which is governed by its own versioning (a v0.2 proposal, not an edit).

## Observed Consequences

None observed yet.

## Affected Features

- formal-specifications
- acceptance-criteria
- rehearse-differential

---
*This document follows the https://specscore.md/decision-specification*

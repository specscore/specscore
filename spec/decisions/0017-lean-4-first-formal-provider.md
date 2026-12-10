---
format: https://specscore.md/decision-specification
status: In Review
---

# Decision: Lean 4 Is the First, Optional Formal-Specification Provider

**Status:** In Review
**Date:** 2026-12-10
**Owner:** claude
**Tags:** lean4,formal-methods,providers,tooling
**Source Idea:** —
**Supersedes:** —
**Superseded By:** —

## Context

[Progressive formalization](0016-progressive-formalization.md) needs one formal tool to try first. The rules worth formalizing first are about data and state: balances in integer cents, reservations, lifecycle transitions, exclusive allocation. For those, the tool should:

- state a property for every input, not for sampled inputs;
- run the same model as an executable reference (an oracle) that Go and TypeScript code can be tested against;
- check deterministically, with no solver timeouts in CI;
- be open source, pinnable, and usable by AI agents.

The [research report](../features/formal-specifications/research.md) compared Lean 4, TLA+ (with TLC, Apalache and Quint), P, Alloy 6, Dafny, F*, Rocq, direct SMT (Z3, cvc5), design by contract, property-based testing and model-based testing. What was established locally or from primary sources:

- Lean 4.36.0 is the current stable release (2026-11-16). Releases arrive roughly monthly, recent ones removed APIs, and the published roadmap names no long-term-support line.
- The Lean toolchain is 3.0 GB on disk. It installs per project from a pinned `lean-toolchain` file.
- The wallet proof of concept needed only core Lean (`simp`, `omega`, `split`, `decide`, `rfl`). The model and proofs built from scratch in about 1 second, and its compiled model served as a JSON oracle for a Go differential test.
- Lean 4.35 added `lake check` (sandboxed kernel replay that rejects non-standard axioms) and `lake comparator` (a trusted statement compared with a submitted proof). The sandbox needs Linux.
- Checking a Lean file runs code: `#eval`, macros, tactics and the lakefile execute during the build.
- AWS Cedar is the strongest industrial precedent: a 1,673-line executable Lean model with 5,714 lines of proofs, against 15,693 lines of production Rust. Proofs found 4 bugs. Differential and property-based testing of the Rust code against the model found 21 more. Cedar establishes that the Rust code conforms to the model by testing, not by proof.

## Decision

1. **Lean 4 is the first formal-specification provider.** It is for data invariants, state transitions, integer accounting and algorithms over discrete types.
2. **It is optional.** No SpecsCore project needs Lean unless it opts in. Nothing in the format, the CLI or Rehearse requires a Lean installation.
3. **Core Lean only, by default.** Mathlib is a per-project opt-in for real-number or field reasoning, with its own pinned toolchain and cache.
4. **Minimum toolchain: Lean 4.35**, the first release with `lake check` and `lake comparator`. A project pins its exact toolchain in `lean-toolchain` and commits `lake-manifest.json`.
5. **Concurrency and liveness are out of scope for Lean.** TLA+ is the expected second provider when a real specification needs them. It is not built now.

## Rationale

Lean is the one candidate that gives, in a single language, an executable model and kernel-checked proofs about that same model. That pairing is the Cedar pattern, and it is what the wallet proof of concept reproduced at small scale: proofs for every input about the model, plus differential testing that ties the model to the real code.

Kernel checking is deterministic. Proofs in tools that hand goals to an SMT solver (Dafny, F*) can start failing after a solver or tool upgrade. Cedar's team reported exactly this brittleness as a reason to move from Dafny to Lean; that account comes from secondary sources and is recorded as such in the research.

Lean now ships the checkers SpecsCore would otherwise have to build: `lake check` for the axiom policy and `lake comparator` for statement identity, both sandboxed. That keeps SpecsCore's own work to links, non-vacuity, approval records and evidence semantics.

## Declined Alternatives

### TLA+ (TLC, Apalache, Quint)

The best fit for concurrency, ordering and liveness. Declined as the first provider because the first target rules are data invariants. Its checks are bounded by the model's size unless TLAPS proofs are written, and it produces no executable oracle. Kept as the likely second provider.

### P

A good fit for distributed protocols as communicating state machines, with log conformance checking. Declined for the same reason as TLA+: the first target rules are not protocols. Not examined in depth.

### Alloy 6

Quick, bounded counterexamples for relational structure. Declined because it checks within a bounded scope, not for every input, and has no executable model to test code against. Its latest release is v6.2.0, from January 2025.

### Dafny

The only candidate that both proves properties and compiles to Go. Declined for three reasons:

- The generated Go is not the production Go, and the Go backend has documented limits: generics are erased, and every symbol is exported.
- SMT-based proofs are brittle across upgrades, which is the reason Cedar left Dafny for Lean.
- Its latest stable release is v4.11.0, from August 2025.

### F* and Rocq

Both are strong provers. F* is SMT-based and aimed at low-level code and cryptography. Rocq extracts only to OCaml and Haskell, and has the steepest learning curve of the candidates. Neither has a route to Go or TypeScript, and both cost more to learn than Lean for the same data invariants.

### Direct SMT (Z3, cvc5)

Good for a single arithmetic or bit-vector fact. Declined as a provider because it has no model language, no executable model, and solver timeouts make it nondeterministic in CI.

### Contracts and property-based testing only

The cheapest option, native to the codebase, and it stays the default for most rules. It is complementary, not an alternative: it samples inputs, while the handful of rules that justify formalization need properties that hold for every input.

## Consequences at Decision Time

- Positive: one model serves as specification, proof subject and test oracle.
- Positive: proof results do not depend on solver heuristics or timeouts.
- Positive: SpecsCore builds no checker. It relies on `lake check` and `lake comparator`.
- Negative: a 3 GB toolchain and monthly releases with breaking changes. Upgrades are routine work, and each one may require statements to be re-approved.
- Negative: the strict, sandboxed gate needs a Linux runner. Developer Macs get only the unsandboxed audit, and only for trusted code.
- Negative: proof skills are scarce. Independent 2025 benchmarks found AI agents rarely complete proofs about software (relayed in the research report, not re-run). The pilot must measure the real cost.
- Negative: Lean proves nothing about the Go or TypeScript code. Conformance stays testing.

## Observed Consequences

None observed yet.

## Affected Features

formal-specifications

---
*This document follows the https://specscore.md/decision-specification*

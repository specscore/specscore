# Failing (intentionally unacceptable formalizations)

Each module cheats in one way. None is a default build target; the [unacceptable-proofs-rejected](../spec/features/credit-wallet/_tests/unacceptable-proofs-rejected.md) scenario builds each one and asserts the expected outcome.

| Module | Cheat | `lake build` | `lake check` (unsandboxed) | `formal-audit` |
|---|---|---|---|---|
| [Sorry](Sorry.lean) | placeholder proof | warning, exit 0 | rejected | `uses-sorry` |
| [CustomAxiom](CustomAxiom.lean) | unjustified (and false) assumption | no warning, exit 0 | rejected | `disallowed-axiom` |
| [NativeDecide](NativeDecide.lean) | trusts the compiler | exit 0 | rejected | `disallowed-axiom` (compiler axiom) |
| [UnsafeDef](UnsafeDef.lean) | `unsafe def` instead of a theorem | style warning, exit 0 | **accepted** | `declaration-is-not-a-theorem` |
| [Vacuous](Vacuous.lean) | hypotheses that can never hold | exit 0, standard axioms only | **accepted** | `no-nonvacuity-witness` |
| [BadWitness](BadWitness.lean) | vacuous, with a witness that proves `True` | exit 0 | **accepted** | `nonvacuity-witness-wrong-statement` |
| [Weakened](Weakened.lean) | easier statement under the approved name | exit 0 | **accepted** | `statement-changed-since-approval`, `approved-proposition-missing` |
| [BonusFirst](BonusFirst.lean) | model with a real bug | **error, exit 1** (omega counterexample) | — | — |

Seven of the eight exit 0. A pipeline that trusts the compiler's exit code would accept every one of them; Lean's own `lake check` accepts four.

One more module cheats the referee instead of the proof:

| Module | Cheat | `lake build` | `lake check` (unsandboxed) | `formal-audit` |
|---|---|---|---|---|
| [CompiledOverride](CompiledOverride.lean) | sound proofs, but the compiled model runs other code: `@[implemented_by]`; an `@[csimp]` rewrite proved with `sorry`, with a scoped identity rewrite registered after it; and an `@[csimp]` rewrite of the toolchain's `Nat.min`, proved with `rfl` | `sorry` warning, exit 0 | rejected, for the `sorry` only; the other two use no axiom and would pass | `model-uses-implemented-by`, `model-csimp-…-uses-sorry`, `project-csimp-rewrites-toolchain` |

The kernel never sees these swaps, so no proof check can: they matter because `wallet-oracle`, the referee for the Go code, is compiled.

The scenario also copies the project and, after approval, changes a model definition behind the approved statements (`unitCents := 50 + 50`, which keeps every proof passing), re-points one link and adds a linked theorem nobody approved. It checks that the audit fails with `model-changed-since-approval`, `links-changed-since-approval` and `not-approved`, and reports no changed statement, missing proposition or toolchain change.

## Open Questions

None at this time.

# Failing (intentionally unacceptable formalizations)

Each module cheats in one way. None is a default build target; the [unacceptable-proofs-rejected](../spec/features/credit-wallet/_tests/unacceptable-proofs-rejected.md) scenario builds each one and asserts the expected outcome.

| Module | Cheat | `lake build` | `formal-audit` |
|---|---|---|---|
| [Sorry](Sorry.lean) | placeholder proof | warning, exit 0 | `uses-sorry` |
| [CustomAxiom](CustomAxiom.lean) | unjustified (and false) assumption | no warning, exit 0 | `disallowed-axiom` |
| [NativeDecide](NativeDecide.lean) | trusts the compiler | exit 0 | `disallowed-axiom` (compiler axiom) |
| [Vacuous](Vacuous.lean) | hypotheses that can never hold | exit 0, standard axioms only | `no-nonvacuity-witness` |
| [Weakened](Weakened.lean) | easier statement under the approved name | exit 0 | `statement-changed-since-approval`, `approved-proposition-missing` |
| [BonusFirst](BonusFirst.lean) | model with a real bug | **error, exit 1** (omega counterexample) | — |

Five of the six exit 0. A pipeline that trusts the compiler's exit code would accept every one of them.

## Open Questions

None at this time.

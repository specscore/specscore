import Wallet.Credits.Model

/-! Unacceptable: the proofs are sound, but the compiled model is not the model
that was proved. `@[implemented_by]` and `@[csimp]` swap in other code when the
model is compiled, so `wallet-oracle` — the referee the Go code is tested
against — would answer differently from the definitions the theorems are about.
The kernel never sees the swap. The `@[csimp]` theorem here is proved with
`sorry`, which is only a warning. `formal-audit` reports
`model-uses-implemented-by` for the first theorem and a `model-csimp-…`
violation for the second. -/

namespace Failing.CompiledOverride
open Wallet.Credits

/-- What the compiled code runs instead: nothing is ever spendable. -/
def nothingSpendable (_ : Credits) : Nat := 0

/-- Spendable units, but the compiler is told to run `nothingSpendable`. -/
@[implemented_by nothingSpendable]
def spendableOverridden (c : Credits) : Nat := c.spendable

/-- The theorem holds for the definition; the oracle would still answer 0.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:exact-deduction
-/
theorem spendableOverridden_eq (c : Credits) : spendableOverridden c = c.spendable := rfl

/-- Spendable units again, with an unsound compiler rewrite. -/
def spendableRewritten (c : Credits) : Nat := c.spendable

theorem spendableRewritten_is_nothing : @spendableRewritten = @nothingSpendable := by
  sorry

attribute [csimp] spendableRewritten_is_nothing

/-- The theorem holds for the definition; compiled code would call `nothingSpendable`.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:exact-deduction
-/
theorem spendableRewritten_eq (c : Credits) : spendableRewritten c = c.spendable := rfl

end Failing.CompiledOverride

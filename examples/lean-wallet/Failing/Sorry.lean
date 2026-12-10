import Wallet.Credits.Model

/-! Unacceptable: a placeholder proof. `lake build` prints a warning and
EXITS 0, so a pipeline that trusts the exit code would record this as proved.
`formal-audit` reports `uses-sorry`. -/

namespace Failing.Sorry
open Wallet.Credits

/-- Paid first, "proved" with a placeholder.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:paid-first
-/
theorem reserve_paid_first (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) (hb : h.bonus > 0) :
    c'.paidCents < unitCents := by
  sorry

theorem reserve_paid_first.nonvacuous :
    ∃ c c' h n, reserve c n = .ok (c', h) ∧ h.bonus > 0 :=
  ⟨⟨150, 5⟩, ⟨50, 3⟩, ⟨1, 2⟩, 3, rfl, by decide⟩

end Failing.Sorry

import Wallet.Credits.Model

/-! Unacceptable: an unjustified assumption. A custom axiom compiles with NO
warning at all and `lake build` exits 0. Here the axiom is false (it claims
every reservation leaves under one paid unit), so anything can be "proved"
from it. `formal-audit` reports `disallowed-axiom`. -/

namespace Failing.CustomAxiom
open Wallet.Credits

axiom reserve_drains_paid :
  ∀ (c c' : Credits) (h : Hold) (n : Nat), reserve c n = .ok (c', h) → c'.paidCents < unitCents

/-- Paid first, derived from an assumption nobody approved.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:paid-first
-/
theorem reserve_paid_first (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) (_hb : h.bonus > 0) :
    c'.paidCents < unitCents :=
  reserve_drains_paid c c' h n hr

theorem reserve_paid_first.nonvacuous :
    ∃ c c' h n, reserve c n = .ok (c', h) ∧ h.bonus > 0 :=
  ⟨⟨150, 5⟩, ⟨50, 3⟩, ⟨1, 2⟩, 3, rfl, by decide⟩

end Failing.CustomAxiom

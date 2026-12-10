import Wallet.Credits.Model

/-! Unacceptable: an `unsafe def` in place of a theorem. Unsafe code may recurse
forever, so it can "inhabit" any proposition without a proof the kernel checks.
It compiles with only a style warning (exit 0) and depends on no axiom at all,
so an axiom check alone passes it. `formal-audit` reports `declaration-is-not-a-theorem`. -/

namespace Failing.UnsafeDef
open Wallet.Credits

/-- Paid first, "proved" by unbounded recursion.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:paid-first
-/
unsafe def reserve_paid_first (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) (hb : h.bonus > 0) :
    c'.paidCents < unitCents :=
  reserve_paid_first c c' h n hr hb

theorem reserve_paid_first.nonvacuous :
    ∃ c c' h n, reserve c n = .ok (c', h) ∧ h.bonus > 0 :=
  ⟨⟨150, 5⟩, ⟨50, 3⟩, ⟨1, 2⟩, 3, rfl, by decide⟩

end Failing.UnsafeDef

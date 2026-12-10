import Wallet.Credits.Model

/-! Unacceptable: a non-vacuity witness that proves something else. The theorem
is vacuous (no successful reservation of zero units exists), and its
`.nonvacuous` companion proves `True` instead of the hypotheses. A check that
only asks "does a witness exist?" passes it. `formal-audit` reports
`nonvacuity-witness-wrong-statement`. -/

namespace Failing.BadWitness
open Wallet.Credits

/-- Cash-out forfeits bonus, stated about reservations by mistake.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:cash-out-forfeits-bonus -/
theorem zero_reservation_clears_bonus (c c' : Credits) (h : Hold)
    (hr : reserve c 0 = .ok (c', h)) : c'.bonus = 0 := by
  simp [reserve] at hr

theorem zero_reservation_clears_bonus.nonvacuous : True := trivial

end Failing.BadWitness

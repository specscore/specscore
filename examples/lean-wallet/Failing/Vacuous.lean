import Wallet.Credits.Model

/-! Unacceptable: a vacuous proposition. Its hypotheses can never hold together
(a successful reservation of zero units does not exist), so it is "proved" and
means nothing. It compiles cleanly and uses only standard axioms.
`formal-audit` reports `no-nonvacuity-witness`; no witness can be written. -/

namespace Failing.Vacuous
open Wallet.Credits

/-- Cash-out forfeits bonus, stated about reservations by mistake.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:cash-out-forfeits-bonus -/
theorem forfeits_bonus (c c' : Credits) (h : Hold)
    (hr : reserve c 0 = .ok (c', h)) :
    c'.bonus = 0 := by
  simp [reserve] at hr

end Failing.Vacuous

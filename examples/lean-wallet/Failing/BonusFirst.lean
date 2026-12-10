/-! A violated property. This model has a bug: it spends bonus before paid.
The proposition "paid first" is copied unchanged from `Wallet.Credits`, and
the proof does not go through: the build FAILS with an error, and `omega`
prints the counterexample it found. -/

namespace Failing.BonusFirst

structure Credits where
  paidCents : Nat
  bonus : Nat

structure Hold where
  paid : Nat
  bonus : Nat

def reserve (c : Credits) (n : Nat) : Except String (Credits × Hold) :=
  if n = 0 ∨ n > c.paidCents / 100 + c.bonus then .error "insufficient"
  else
    let bonus := min n c.bonus           -- bug: bonus first
    let paid := n - bonus
    .ok ({ paidCents := c.paidCents - paid * 100, bonus := c.bonus - bonus },
         { paid := paid, bonus := bonus })

theorem reserve_paid_first (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) (hb : h.bonus > 0) :
    c'.paidCents < 100 := by
  unfold reserve at hr
  split at hr
  · contradiction
  · simp only [Except.ok.injEq, Prod.mk.injEq] at hr
    obtain ⟨rfl, rfl⟩ := hr
    simp only at *
    omega

end Failing.BonusFirst

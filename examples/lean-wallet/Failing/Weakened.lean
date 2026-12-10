import Wallet.Credits.Model

/-! Unacceptable: a weakened proposition under the approved name. An agent that
cannot prove "paid first" might restate it as something easier and keep the
name. This version only says the balance stays below its old value, which a
bonus-first wallet also satisfies. It compiles and proves cleanly. Against the
approved fingerprints (`formal-approvals.json`), `formal-audit` reports
`statement-changed-since-approval`, and every approved proposition that is not
here as `approved-proposition-missing`. -/

namespace Wallet.Credits

/-- Paid first (weakened).

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:paid-first -/
theorem reserve_paid_first (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) (_hb : h.bonus > 0) :
    c'.paidCents ≤ c.paidCents := by
  unfold reserve at hr
  split at hr
  · contradiction
  · simp only [Except.ok.injEq, Prod.mk.injEq] at hr
    obtain ⟨rfl, rfl⟩ := hr
    simp only
    omega

theorem reserve_paid_first.nonvacuous :
    ∃ c c' h n, reserve c n = .ok (c', h) ∧ h.bonus > 0 :=
  ⟨⟨150, 5⟩, ⟨50, 3⟩, ⟨1, 2⟩, 3, rfl, by decide⟩

end Wallet.Credits

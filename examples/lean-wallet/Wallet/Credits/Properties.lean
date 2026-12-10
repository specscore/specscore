import Wallet.Credits.Model

/-!
# Two-balance credit wallet: propositions

Each proposition below constrains the behaviour in `Wallet.Credits.Model`.
Its doc comment carries a `-- specscore:formalizes <url>` line naming the
requirement it formalizes. The `--` is the comment prefix that SpecsCore source
references require, so the CLI scanner sees the line; and because the line is
inside the doc comment, it also survives in the compiled environment, where
`formal-audit` reads it back.

What a proof here establishes: the **model** has the property, under the
model's assumptions. It says nothing about any Go, TypeScript or SQL
implementation. Conformance of an implementation is separate evidence: see the
differential test in `go/credits`.

Every proposition with a hypothesis has a `<name>.nonvacuous` companion that
proves its hypotheses can hold together: exactly `∃ <data binders>, hyp₁ ∧ …`.
Without one, a theorem whose hypotheses can never be satisfied would be
"proved" and mean nothing. `formal-audit` checks that the companion exists, is
a theorem under the same axiom policy, and has exactly that statement.
-/

namespace Wallet.Credits

/-- Paid first: a reservation takes bonus units only once fewer than one whole
paid unit is left.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:paid-first -/
theorem reserve_paid_first (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) (hb : h.bonus > 0) :
    c'.paidCents < unitCents := by
  unfold reserve at hr
  split at hr
  · contradiction
  · simp only [Except.ok.injEq, Prod.mk.injEq] at hr
    obtain ⟨rfl, rfl⟩ := hr
    simp only [Credits.spendable, Credits.paidUnits, unitCents] at *
    omega

theorem reserve_paid_first.nonvacuous :
    ∃ c c' h n, reserve c n = .ok (c', h) ∧ h.bonus > 0 :=
  ⟨⟨150, 5⟩, ⟨50, 3⟩, ⟨1, 2⟩, 3, rfl, by decide⟩

/-- Paid first, exact split: the paid part of a reservation is as large as it
can be.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:paid-first -/
theorem reserve_split (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) :
    h.paid = min n c.paidUnits ∧ h.paid + h.bonus = n := by
  unfold reserve at hr
  split at hr
  · contradiction
  · simp only [Except.ok.injEq, Prod.mk.injEq] at hr
    obtain ⟨rfl, rfl⟩ := hr
    exact ⟨rfl, by simp only; omega⟩

theorem reserve_split.nonvacuous :
    ∃ c c' h n, reserve c n = .ok (c', h) :=
  ⟨⟨150, 5⟩, ⟨50, 5⟩, ⟨1, 0⟩, 1, rfl⟩

/-- Exact deduction: a successful reservation of `n` units lowers the spendable
total by exactly `n`, and raises neither balance.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:exact-deduction -/
theorem reserve_exact (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) :
    c'.spendable + n = c.spendable ∧ c'.paidCents ≤ c.paidCents ∧ c'.bonus ≤ c.bonus := by
  unfold reserve at hr
  split at hr
  · contradiction
  · simp only [Except.ok.injEq, Prod.mk.injEq] at hr
    obtain ⟨rfl, rfl⟩ := hr
    simp only [Credits.spendable, Credits.paidUnits, unitCents] at *
    omega

theorem reserve_exact.nonvacuous :
    ∃ c c' h n, reserve c n = .ok (c', h) :=
  reserve_split.nonvacuous

/-- No overdraft. `Nat` subtraction stops at zero, so "no balance is negative"
holds by type and proves nothing on its own. This is the property that
matters: a reservation never takes more than each balance holds.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:no-overdraft -/
theorem reserve_never_overdraws (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) :
    h.paid * unitCents ≤ c.paidCents ∧ h.bonus ≤ c.bonus := by
  unfold reserve at hr
  split at hr
  · contradiction
  · simp only [Except.ok.injEq, Prod.mk.injEq] at hr
    obtain ⟨rfl, rfl⟩ := hr
    simp only [Credits.spendable, Credits.paidUnits, unitCents] at *
    omega

theorem reserve_never_overdraws.nonvacuous :
    ∃ c c' h n, reserve c n = .ok (c', h) :=
  reserve_split.nonvacuous

/-- Rejection is exact: a reservation is refused if and only if it asks for zero
units or for more than is spendable. A refused reservation changes nothing,
because it returns no new balance.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:reject-insufficient -/
theorem reserve_rejects_iff (c : Credits) (n : Nat) :
    reserve c n = .error .insufficient ↔ (n = 0 ∨ n > c.spendable) := by
  unfold reserve
  split <;> simp_all

/-- Sub-unit remainder: paid cents below one whole unit are never spent.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:sub-unit-remainder -/
theorem reserve_keeps_remainder (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) :
    c'.paidCents % unitCents = c.paidCents % unitCents := by
  unfold reserve at hr
  split at hr
  · contradiction
  · simp only [Except.ok.injEq, Prod.mk.injEq] at hr
    obtain ⟨rfl, rfl⟩ := hr
    simp only [Credits.spendable, Credits.paidUnits, unitCents] at *
    omega

theorem reserve_keeps_remainder.nonvacuous :
    ∃ c c' h n, reserve c n = .ok (c', h) :=
  reserve_split.nonvacuous

/-- Release restores: releasing a reservation's hold gives back exactly the
balances held before the reservation.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:release-restores -/
theorem release_reserve (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) :
    release c' h = c := by
  obtain ⟨paid, bonus⟩ := c
  unfold reserve at hr
  split at hr
  · contradiction
  · simp only [Except.ok.injEq, Prod.mk.injEq] at hr
    obtain ⟨rfl, rfl⟩ := hr
    simp only [release, Credits.spendable, Credits.paidUnits, unitCents, Credits.mk.injEq] at *
    omega

theorem release_reserve.nonvacuous :
    ∃ c c' h n, reserve c n = .ok (c', h) :=
  reserve_split.nonvacuous

/-- Cash-out pays out paid credits only. It pays exactly the amount asked for,
or the whole paid balance when the amount is zero, and the paid balance falls
by exactly the amount paid out.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:cash-out-paid-only -/
theorem cashOut_paid_only (c c' : Credits) (r : CashOut) (a : Nat)
    (hr : cashOut c a = .ok (c', r)) :
    r.paidOutCents = (if a = 0 then c.paidCents else a) ∧
      c'.paidCents + r.paidOutCents = c.paidCents := by
  simp only [cashOut] at hr
  split at hr
  · contradiction
  · rename_i hne
    simp only [Except.ok.injEq, Prod.mk.injEq] at hr
    obtain ⟨rfl, rfl⟩ := hr
    refine ⟨rfl, ?_⟩
    simp only [cashOutAmount] at *
    by_cases ha : a = 0 <;> simp_all <;> omega

theorem cashOut_paid_only.nonvacuous :
    ∃ c c' r a, cashOut c a = .ok (c', r) :=
  ⟨⟨250, 4⟩, ⟨150, 0⟩, ⟨100, 4⟩, 100, rfl⟩

/-- A full cash-out (amount zero) pays out the whole paid balance. -/
example : cashOut ⟨250, 4⟩ 0 = .ok (⟨0, 0⟩, ⟨250, 4⟩) := rfl

/-- Cash-out rejection is exact: a cash-out is refused if and only if there is
nothing paid to pay out, or it asks for more than the paid balance.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:cash-out-paid-only -/
theorem cashOut_rejects_iff (c : Credits) (a : Nat) :
    cashOut c a = .error .exceedsPaidBalance ↔ (c.paidCents = 0 ∨ a > c.paidCents) := by
  simp only [cashOut]
  split
  · rename_i h
    refine ⟨fun _ => ?_, fun _ => rfl⟩
    simp only [cashOutAmount] at h
    by_cases ha : a = 0 <;> simp_all <;> omega
  · rename_i h
    refine ⟨fun e => (by cases e), fun hp => ?_⟩
    exfalso
    simp only [cashOutAmount] at h
    by_cases ha : a = 0 <;> simp_all <;> omega

/-- Any cash-out forfeits the whole bonus balance, as a recorded amount, whether
the cash-out is partial or full.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:cash-out-forfeits-bonus -/
theorem cashOut_forfeits_bonus (c c' : Credits) (r : CashOut) (a : Nat)
    (hr : cashOut c a = .ok (c', r)) :
    c'.bonus = 0 ∧ r.forfeitedBonus = c.bonus := by
  simp only [cashOut] at hr
  split at hr
  · contradiction
  · simp only [Except.ok.injEq, Prod.mk.injEq] at hr
    obtain ⟨rfl, rfl⟩ := hr
    exact ⟨rfl, rfl⟩

theorem cashOut_forfeits_bonus.nonvacuous :
    ∃ c c' r a, cashOut c a = .ok (c', r) :=
  cashOut_paid_only.nonvacuous

/-- The forfeiture is not trivially zero: a partial cash-out from a wallet with
bonus forfeits all of it. -/
example : ∃ c c' r a, cashOut c a = .ok (c', r) ∧ r.forfeitedBonus > 0 :=
  ⟨⟨250, 4⟩, ⟨150, 0⟩, ⟨100, 4⟩, 100, rfl, by decide⟩

end Wallet.Credits

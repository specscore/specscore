/-!
# The illustrative wallet, as first proposed

This is the `Wallet.lean` example from the Lean-as-specification brief, kept so
its claims can be checked. Two edits were needed and nothing else:

* `import Mathlib` is removed. Every tactic used (`simp`, `omega`, `split`,
  `rfl`) ships with core Lean, so the example needs no dependency at all.
* The `#eval` lines became `rfl` examples, which the kernel checks. An `#eval`
  only prints; it never fails the build.

Everything compiles on the pinned toolchain. Compiling is not the same as being
faithful to the requirements, and this model is not. Findings, in the order of
the requirement IDs:

* WALLET-001 and WALLET-008 hold for this model. Together they fix the order.
* WALLET-003 (`spending_conserves_credits`) carries the real weight. WALLET-002
  follows from it.
* WALLET-005 and WALLET-006 are proved by `rfl`: the theorems restate the
  definitions, so they cannot fail and add no assurance beyond reading `refund`.
* WALLET-006 says a full refund clears bonus. The model also zeroes the monetary
  balance, which the requirement never stated; the theorem
  `refund_clears_monetary` has no requirement behind it.
* WALLET-007 ("no balance can become negative") holds because `Nat` cannot be
  negative: `Nat` subtraction stops at zero. The property that matters is that a
  spend never takes more than a balance holds; it is not stated here. In this
  model it happens to follow from WALLET-003, but a model with a bug in the
  bonus branch would still satisfy WALLET-007. See `reserve_never_overdraws` in
  `Wallet.Credits.Properties` for the stated form.
* `spend _ 0` succeeds and returns the wallet unchanged. Whether a zero spend is
  allowed is a requirement nobody wrote down.
* Hidden assumptions: one currency, integer units, no partial refunds, no holds
  that can be released, no concurrency and no idempotency.

The production wallet this was based on differs in ways no proof about this
model can reveal: spending is counted in whole paid units with a sub-unit
remainder that is never spent; a cash-out may be partial and any cash-out
forfeits all bonus; reserved units can be released back. `Wallet.Credits`
models those rules. A proof is only as good as the model it is about.
-/

namespace WalletSpec

structure Wallet where
  monetary : Nat
  bonus : Nat
  deriving Repr, DecidableEq

def Wallet.total (w : Wallet) : Nat :=
  w.monetary + w.bonus

def spend (w : Wallet) (amount : Nat) : Option Wallet :=
  if amount > w.total then
    none
  else
    some {
      monetary := w.monetary - amount
      bonus := w.bonus - (amount - w.monetary)
    }

def refundable (w : Wallet) : Nat :=
  w.monetary

def refund (w : Wallet) : Nat × Wallet :=
  (refundable w, { monetary := 0, bonus := 0 })

-- WALLET-001
theorem monetary_credits_first
    (w : Wallet) (amount : Nat)
    (h : amount ≤ w.monetary) :
    spend w amount =
      some {
        monetary := w.monetary - amount
        bonus := w.bonus
      } := by
  simp [spend, Wallet.total, Nat.sub_eq_zero_of_le h,
    show ¬ amount > w.monetary + w.bonus by omega]

-- WALLET-008
theorem monetary_exhausted_before_bonus
    (w : Wallet) (amount : Nat)
    (h₁ : w.monetary < amount)
    (h₂ : amount ≤ w.total) :
    spend w amount =
      some {
        monetary := 0
        bonus := w.bonus - (amount - w.monetary)
      } := by
  have hm : w.monetary - amount = 0 := by omega
  have ht : ¬ amount > w.total := by omega
  simp [spend, hm, ht]

-- WALLET-003
theorem spending_conserves_credits
    (w result : Wallet) (amount : Nat)
    (h : spend w amount = some result) :
    result.total + amount = w.total := by
  unfold spend at h
  split at h
  · contradiction
  · simp only [Option.some.injEq] at h
    subst result
    simp [Wallet.total] at *
    omega

-- WALLET-002
theorem spending_never_increases_balance
    (w result : Wallet) (amount : Nat)
    (h : spend w amount = some result) :
    result.total ≤ w.total := by
  have hc := spending_conserves_credits w result amount h
  omega

-- WALLET-004
theorem insufficient_credits_rejected
    (w : Wallet) (amount : Nat)
    (h : amount > w.total) :
    spend w amount = none := by
  simp [spend, h]

-- WALLET-005
theorem refund_only_monetary (w : Wallet) :
    (refund w).1 = w.monetary := by
  rfl

-- WALLET-006
theorem refund_clears_bonus (w : Wallet) :
    (refund w).2.bonus = 0 := by
  rfl

theorem refund_clears_monetary (w : Wallet) :
    (refund w).2.monetary = 0 := by
  rfl

end WalletSpec

open WalletSpec in
example : spend { monetary := 100, bonus := 30 } 40 = some { monetary := 60, bonus := 30 } := rfl
open WalletSpec in
example : spend { monetary := 100, bonus := 30 } 110 = some { monetary := 0, bonus := 20 } := rfl
open WalletSpec in
example : spend { monetary := 100, bonus := 30 } 140 = none := rfl
open WalletSpec in
example : refund { monetary := 100, bonus := 30 } = (100, { monetary := 0, bonus := 0 }) := rfl
-- Unstated behaviour, now visible: a zero spend succeeds.
open WalletSpec in
example : spend { monetary := 100, bonus := 30 } 0 = some { monetary := 100, bonus := 30 } := rfl

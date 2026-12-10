/-!
# Two-balance credit wallet: behavioural model

An illustrative formal model of a wallet that holds **paid credits** (real money,
in integer cents) and **bonus credits** (promotional whole units that are never
paid out). It is modelled on a real paid + bonus wallet in a Sneat product, but
it is a teaching example for SpecsCore, not that product's specification. Money
behaviour for Sneat products is owned by Paymentus.

This file holds **behaviour only**: what each operation does. The propositions
that constrain the behaviour live in `Wallet.Credits.Properties`. Keeping them
apart means a change to behaviour cannot quietly change what is required, and a
reviewer can approve the propositions without reading every proof.

Requirements: `examples/lean-wallet/spec/features/credit-wallet/README.md`.

Deliberately out of scope (see the requirements file):
* payment rails, card refunds and the cash-in cap on withdrawals,
* concurrency, transactions and idempotency (one call = one atomic step here),
* bounded machine integers (Lean `Nat` is unbounded; the Go mirror is `int64`).
-/

namespace Wallet.Credits

/-- Cents in one whole paid unit. A spend is counted in whole units. -/
def unitCents : Nat := 100

/-- Wallet balances. `Nat` makes a negative balance unrepresentable, which also
means subtraction truncates at zero: see `reserve_never_overdraws`. -/
structure Credits where
  paidCents : Nat
  bonus : Nat
  deriving Repr, DecidableEq

/-- What a successful reservation took, so it can be released exactly. -/
structure Hold where
  paid : Nat
  bonus : Nat
  deriving Repr, DecidableEq

/-- The result of a successful cash-out. -/
structure CashOut where
  paidOutCents : Nat
  forfeitedBonus : Nat
  deriving Repr, DecidableEq

inductive Rejection where
  | insufficient
  | exceedsPaidBalance
  deriving Repr, DecidableEq

/-- Whole paid units. A remainder below `unitCents` is not spendable. -/
def Credits.paidUnits (c : Credits) : Nat := c.paidCents / unitCents

/-- Units a spend may draw on. -/
def Credits.spendable (c : Credits) : Nat := c.paidUnits + c.bonus

/-- Reserve `n` units: whole paid units first, then bonus units.
Zero units, or more units than are spendable, are rejected. -/
def reserve (c : Credits) (n : Nat) : Except Rejection (Credits × Hold) :=
  if n = 0 ∨ n > c.spendable then
    .error .insufficient
  else
    let paid := min n c.paidUnits
    .ok ({ paidCents := c.paidCents - paid * unitCents
           bonus := c.bonus - (n - paid) },
         { paid := paid, bonus := n - paid })

/-- Return what a reservation took (an unplayed reservation is given back). -/
def release (c : Credits) (h : Hold) : Credits :=
  { paidCents := c.paidCents + h.paid * unitCents
    bonus := c.bonus + h.bonus }

/-- The amount a cash-out request asks for: `0` means the whole paid balance. -/
def cashOutAmount (c : Credits) (amountCents : Nat) : Nat :=
  if amountCents = 0 then c.paidCents else amountCents

/-- Cash out paid credits. Any successful cash-out, partial or full, forfeits
the whole bonus balance. -/
def cashOut (c : Credits) (amountCents : Nat) : Except Rejection (Credits × CashOut) :=
  let amount := cashOutAmount c amountCents
  if amount = 0 ∨ amount > c.paidCents then
    .error .exceedsPaidBalance
  else
    .ok ({ paidCents := c.paidCents - amount, bonus := 0 },
         { paidOutCents := amount, forfeitedBonus := c.bonus })

end Wallet.Credits

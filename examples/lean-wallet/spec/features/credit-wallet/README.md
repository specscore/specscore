---
format: https://specscore.md/feature-specification
status: Draft
---

# Feature: Credit Wallet

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet?op=explore) | [Edit](https://specscore.studio/app/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet?op=edit) | [Ask question](https://specscore.studio/app/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet?op=ask) | [Request change](https://specscore.studio/app/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet?op=request-change) |

**Status:** Draft
**Source Ideas:** —

## Summary

An illustrative two-balance credit wallet: **paid credits** (real money, integer cents) and **bonus credits** (promotional whole units that are never paid out). It exists to demonstrate how a SpecsCore requirement, a Lean 4 formal model, machine-checked propositions and a Go implementation fit together, and what each kind of evidence does and does not establish.

It is modelled on a real paid + bonus wallet in a Sneat product but is **not** that product's specification. Money behaviour for Sneat products is owned by Paymentus; nothing here should be copied into a product.

## Problem

Wallet rules sound simple and hide decisions: which balance is spent first, what happens to a part unit, whether a partial cash-out keeps the bonus, whether "no negative balance" means anything when the arithmetic cannot go negative. A wrong answer moves real money. Tests check the examples someone thought of; a formal model with proved propositions checks every input to the model, and a differential test ties the model to the code.

## Behavior

Amounts: paid credits are integer cents; one paid **unit** is 100 cents. Bonus credits are whole units. A **reservation** takes whole units (to place something); a **release** gives an unused reservation back; a **cash-out** pays paid cents back to the customer.

#### REQ: paid-first

A reservation MUST take whole paid units before any bonus unit. Bonus units MUST be taken only when fewer than one whole paid unit remains.

#### REQ: exact-deduction

A successful reservation of `n` units MUST lower the spendable total (whole paid units plus bonus units) by exactly `n`. A reservation MUST NOT increase any balance.

#### REQ: no-overdraft

A reservation MUST NOT take more paid cents, or more bonus units, than the wallet holds. No balance can become negative.

#### REQ: reject-insufficient

A reservation of zero units, or of more units than are spendable, MUST be rejected and MUST leave the wallet unchanged.

#### REQ: sub-unit-remainder

Paid cents below one whole unit MUST NOT be taken by a reservation; they stay in the wallet and remain available to cash-out.

#### REQ: release-restores

Releasing a reservation MUST restore exactly the paid cents and bonus units that reservation took.

#### REQ: cash-out-paid-only

A cash-out MUST pay out only paid cents, never more than the paid balance, and MUST lower the paid balance by exactly the amount paid out. A requested amount of zero means the whole paid balance. Bonus units MUST NOT be paid out.

#### REQ: cash-out-forfeits-bonus

Any successful cash-out, partial or full, MUST forfeit the whole bonus balance and MUST report the forfeited amount.

### Out of scope

These are real concerns of a production wallet, deliberately left out of this example. A proof about this model says nothing about them.

- **Payment rails:** card refunds, the cap on withdrawals by what was paid in, refund failures after a forfeit.
- **Concurrency and atomicity:** each operation is one atomic step here. In production, a transaction per action provides that.
- **Idempotency:** replaying a request is not modelled.
- **Bounded integers:** Lean `Nat` is unbounded, while the Go implementation uses `int64`. The differential test stays far from the `int64` limit.
- **Inputs outside the model's domain:** negative numbers exist in Go but not in the model.

### Formalization

The formal model is Lean 4, in [`Wallet/Credits/`](../../../Wallet/Credits/). Behaviour (`Model.lean`) and the propositions that constrain it (`Properties.lean`) are separate files. Each proposition links back here with a `-- specscore:formalizes` line in its doc comment. The Go implementation links here with `specscore:implements`. The index below is generated from those links, so the links in source stay the only authored copy. To regenerate it, run this in `examples/lean-wallet`:

```bash
specscore code deps --path 'Wallet/**/*.lean'
```

The `--path` filter keeps `Failing/` out, because its modules are deliberately bad and must not count as formalizing a REQ. Each `formalizes` line is a proposition in `Wallet/Credits/Properties.lean`, and the line number is where its link sits. The Go links (`specscore:implements`) show with `--path 'go/**/*.go'`.

```text
examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:cash-out-forfeits-bonus
examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:cash-out-paid-only
examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:exact-deduction
examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:no-overdraft
examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:paid-first
examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:reject-insufficient
examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:release-restores
examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:sub-unit-remainder

formalizes:
  examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:cash-out-forfeits-bonus
    Wallet/Credits/Properties.lean:207
  examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:cash-out-paid-only
    Wallet/Credits/Properties.lean:162
    Wallet/Credits/Properties.lean:188
  examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:exact-deduction
    Wallet/Credits/Properties.lean:69
  examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:no-overdraft
    Wallet/Credits/Properties.lean:90
  examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:paid-first
    Wallet/Credits/Properties.lean:30
    Wallet/Credits/Properties.lean:50
  examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:reject-insufficient
    Wallet/Credits/Properties.lean:111
  examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:release-restores
    Wallet/Credits/Properties.lean:140
  examples/lean-wallet/spec/features/credit-wallet@github.com/specscore/specscore#req:sub-unit-remainder
    Wallet/Credits/Properties.lean:120
```

`no-overdraft` is the honest form of "no balance can become negative". With `Nat`, a negative balance is unrepresentable and subtraction stops at zero, so the type alone would hide an over-deduction. The proposition states that nothing more is taken than is held.

## Acceptance Criteria

### AC: reservations

**Requirements:** credit-wallet#req:paid-first, credit-wallet#req:exact-deduction, credit-wallet#req:no-overdraft, credit-wallet#req:reject-insufficient, credit-wallet#req:sub-unit-remainder, credit-wallet#req:release-restores

**Given** any wallet balance and any reservation request in the model's domain
**When** the implementation reserves or releases units
**Then** it returns exactly what the formal model returns: the same new balances, the same hold, or the same rejection.

### AC: cash-outs

**Requirements:** credit-wallet#req:cash-out-paid-only, credit-wallet#req:cash-out-forfeits-bonus

**Given** any wallet balance and any cash-out request in the model's domain
**When** the implementation cashes out
**Then** it returns exactly what the formal model returns: the same new balances, amount paid out and bonus forfeited, or the same rejection.

### AC: formal-model-sound

**Requirements:** credit-wallet#req:paid-first, credit-wallet#req:exact-deduction, credit-wallet#req:no-overdraft, credit-wallet#req:reject-insufficient, credit-wallet#req:sub-unit-remainder, credit-wallet#req:release-restores, credit-wallet#req:cash-out-paid-only, credit-wallet#req:cash-out-forfeits-bonus

**Given** the Lean model and its linked propositions at the pinned toolchain
**When** the model is built and audited against the approved proposition fingerprints
**Then** every linked declaration is a theorem, proved with no placeholder and no axiom beyond `propext`, `Classical.choice` and `Quot.sound`; every proposition with a hypothesis has a witness, under the same policy, proving exactly that its hypotheses can hold; and every approved proposition exists with its approved statement, model definitions and links.

This AC is about the **model**. Passing it does not verify the Go implementation; the `reservations` and `cash-outs` ACs do that, by differential testing.

### AC: unacceptable-proofs-rejected

**Requirements:** credit-wallet#req:paid-first

**Given** formalizations that use a placeholder proof, a custom axiom, `native_decide`, an `unsafe def` instead of a theorem, a vacuous hypothesis with no witness, a vacuous hypothesis with a witness that proves something else, or a weakened statement; a model whose compiled code is overridden (`@[implemented_by]`, `@[csimp]`); a copy in which, after approval, the model changed, a link was re-pointed and a linked proposition was added; and a model with a bonus-first bug
**When** each is built and audited
**Then** the build of each unacceptable formalization succeeds, but the audit fails it with the matching violation; the copy fails the approval check once for each change; and the buggy model does not build.

## Open Questions

- Should a SpecsCore AC be able to say "established in the model" separately from "verified in the implementation", instead of needing a separate model AC such as `formal-model-sound`? See the [formal-specifications](https://specscore.md/lean-as-specification/) proposal.

---
*This document follows the https://specscore.md/feature-specification*

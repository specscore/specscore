// Package credits is a small, production-style Go implementation of the
// two-balance credit wallet whose formal model is ../../Wallet/Credits/Model.lean.
//
// The Lean proofs establish properties of the model only. This package is
// connected to the model by differential testing (differential_test.go), which
// is evidence of conformance on the inputs tried, not a proof.
package credits

import "errors"

// UnitCents is the number of cents in one whole paid unit.
const UnitCents int64 = 100

// Credits holds a wallet's paid cents and bonus units.
type Credits struct {
	PaidCents int64
	Bonus     int64
}

// Hold records what a reservation took, so it can be released exactly.
type Hold struct {
	Paid  int64
	Bonus int64
}

// CashOut is the result of a successful cash-out.
type CashOut struct {
	PaidOutCents   int64
	ForfeitedBonus int64
}

var (
	// ErrInsufficient rejects a reservation of zero units or more than is spendable.
	ErrInsufficient = errors.New("insufficient")
	// ErrExceedsPaidBalance rejects a cash-out above the paid balance.
	ErrExceedsPaidBalance = errors.New("exceeds-paid-balance")
)

// paidUnits returns the whole paid units in c.
func paidUnits(c Credits) int64 {
	if seededBug {
		return (c.PaidCents + UnitCents - 1) / UnitCents // rounds a part unit up
	}
	return c.PaidCents / UnitCents
}

// Reserve takes n units, whole paid units first, then bonus units.
//
// specscore:implements https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:paid-first
// specscore:implements https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:exact-deduction
// specscore:implements https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:no-overdraft
// specscore:implements https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:reject-insufficient
// specscore:implements https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:sub-unit-remainder
func Reserve(c Credits, n int64) (Credits, Hold, error) {
	units := paidUnits(c)
	if n <= 0 || n > units+c.Bonus {
		return c, Hold{}, ErrInsufficient
	}
	paid := min(n, units)
	h := Hold{Paid: paid, Bonus: n - paid}
	return Credits{PaidCents: c.PaidCents - paid*UnitCents, Bonus: c.Bonus - h.Bonus}, h, nil
}

// Release gives back exactly what a reservation took.
//
// specscore:implements https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:release-restores
func Release(c Credits, h Hold) Credits {
	return Credits{PaidCents: c.PaidCents + h.Paid*UnitCents, Bonus: c.Bonus + h.Bonus}
}

// CashOutPaid pays out amountCents of paid credits (0 means the whole paid
// balance) and forfeits the whole bonus balance.
//
// specscore:implements https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:cash-out-paid-only
// specscore:implements https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:cash-out-forfeits-bonus
func CashOutPaid(c Credits, amountCents int64) (Credits, CashOut, error) {
	amount := amountCents
	if amount == 0 {
		amount = c.PaidCents
	}
	if amount <= 0 || amount > c.PaidCents {
		return c, CashOut{}, ErrExceedsPaidBalance
	}
	return Credits{PaidCents: c.PaidCents - amount}, CashOut{PaidOutCents: amount, ForfeitedBonus: c.Bonus}, nil
}

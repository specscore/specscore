package credits

// Differential conformance test: the Go implementation against the executable
// Lean model (wallet-oracle). Both receive the same requests; every result
// must match. This is evidence that Go agrees with the model on the inputs
// tried. It is not a proof, and it says nothing about inputs outside the
// generated domain (negative numbers, values near the int64 limit).

import (
	"bufio"
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"math/rand/v2"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
	"time"
)

// request is sent to the oracle. Every field is always encoded: the oracle
// refuses a request with a missing field rather than guessing a default.
type request struct {
	Op          string `json:"op"`
	PaidCents   int64  `json:"paidCents"`
	Bonus       int64  `json:"bonus"`
	N           int64  `json:"n"`
	HoldPaid    int64  `json:"holdPaid"`
	HoldBonus   int64  `json:"holdBonus"`
	AmountCents int64  `json:"amountCents"`
}

// result mirrors the oracle's output. Absent fields stay zero; ok=false
// results carry only error.
type result struct {
	OK             bool   `json:"ok"`
	Error          string `json:"error,omitempty"`
	PaidCents      int64  `json:"paidCents,omitempty"`
	Bonus          int64  `json:"bonus,omitempty"`
	HoldPaid       int64  `json:"holdPaid,omitempty"`
	HoldBonus      int64  `json:"holdBonus,omitempty"`
	PaidOutCents   int64  `json:"paidOutCents,omitempty"`
	ForfeitedBonus int64  `json:"forfeitedBonus,omitempty"`
}

func goResult(t *testing.T, r request) result {
	t.Helper()
	c := Credits{PaidCents: r.PaidCents, Bonus: r.Bonus}
	var out result
	switch r.Op {
	case "reserve":
		c2, h, err := Reserve(c, r.N)
		if err != nil {
			if c2 != c || h != (Hold{}) {
				return result{Error: "changed-on-rejection"} // a rejection must leave the wallet as it was
			}
			return result{Error: err.Error()}
		}
		out = result{OK: true, PaidCents: c2.PaidCents, Bonus: c2.Bonus, HoldPaid: h.Paid, HoldBonus: h.Bonus}
	case "release":
		c2 := Release(c, Hold{Paid: r.HoldPaid, Bonus: r.HoldBonus})
		out = result{OK: true, PaidCents: c2.PaidCents, Bonus: c2.Bonus}
	case "cashOut":
		c2, co, err := CashOutPaid(c, r.AmountCents)
		if err != nil {
			if c2 != c || co != (CashOut{}) {
				return result{Error: "changed-on-rejection"}
			}
			return result{Error: err.Error()}
		}
		out = result{OK: true, PaidCents: c2.PaidCents, Bonus: c2.Bonus, PaidOutCents: co.PaidOutCents, ForfeitedBonus: co.ForfeitedBonus}
	default:
		t.Fatalf("unknown op %q", r.Op)
	}
	if out.PaidCents < 0 || out.Bonus < 0 {
		// The model cannot express a negative balance; Go can. Flag it even
		// if the oracle somehow agreed.
		out.Error = "negative-balance"
	}
	return out
}

// edgeCases are the executable examples from Wallet/Credits/Examples.lean plus
// unit boundaries around 100 cents.
func edgeCases() []request {
	cs := []request{
		{Op: "reserve", PaidCents: 1000, Bonus: 30, N: 4},
		{Op: "reserve", PaidCents: 250, Bonus: 3, N: 4},
		{Op: "reserve", PaidCents: 99, Bonus: 0, N: 1},
		{Op: "reserve", PaidCents: 1000, Bonus: 30, N: 0},
		{Op: "reserve", PaidCents: 250, Bonus: 3, N: 6},
		{Op: "release", PaidCents: 50, Bonus: 1, HoldPaid: 2, HoldBonus: 2},
		{Op: "cashOut", PaidCents: 250, Bonus: 3, AmountCents: 100},
		{Op: "cashOut", PaidCents: 250, Bonus: 3, AmountCents: 0},
		{Op: "cashOut", PaidCents: 250, Bonus: 3, AmountCents: 251},
		{Op: "cashOut", PaidCents: 0, Bonus: 3, AmountCents: 0},
		{Op: "cashOut", PaidCents: 0, Bonus: 3, AmountCents: 10},
		{Op: "cashOut", PaidCents: 250, Bonus: 3, AmountCents: 250},
		{Op: "cashOut", PaidCents: 50, Bonus: 2, AmountCents: 0},
		{Op: "cashOut", PaidCents: 50, Bonus: 2, AmountCents: 50},
		{Op: "cashOut", PaidCents: 300, Bonus: 0, AmountCents: 100},
	}
	for _, p := range []int64{0, 1, 99, 100, 101, 199, 200, 201} {
		for _, n := range []int64{1, 2, 3} {
			cs = append(cs, request{Op: "reserve", PaidCents: p, Bonus: 1, N: n})
		}
	}
	return cs
}

func randomCases(rng *rand.Rand, count int) []request {
	cs := make([]request, 0, count)
	for range count {
		paid := rng.Int64N(2001)
		if rng.IntN(20) == 0 {
			paid = rng.Int64N(1 << 40) // large, but far from the int64 limit
		}
		bonus := rng.Int64N(51)
		switch rng.IntN(3) {
		case 0:
			cs = append(cs, request{Op: "reserve", PaidCents: paid, Bonus: bonus, N: rng.Int64N(41)})
		case 1:
			cs = append(cs, request{Op: "release", PaidCents: paid, Bonus: bonus, HoldPaid: rng.Int64N(21), HoldBonus: rng.Int64N(21)})
		default:
			// Bias towards the boundaries: everything (0), exactly the balance, one cent over.
			amount := rng.Int64N(paid + 201)
			switch rng.IntN(4) {
			case 0:
				amount = 0
			case 1:
				amount = paid
			case 2:
				amount = paid + 1
			}
			cs = append(cs, request{Op: "cashOut", PaidCents: paid, Bonus: bonus, AmountCents: amount})
		}
	}
	return cs
}

// envInt reads an unsigned setting. A malformed value fails the test rather
// than silently running with a different seed or case count.
func envInt(t *testing.T, name string, def uint64) uint64 {
	t.Helper()
	v := os.Getenv(name)
	if v == "" {
		return def
	}
	n, err := strconv.ParseUint(v, 10, 64)
	if err != nil {
		t.Fatalf("%s=%q is not an unsigned integer: %v", name, v, err)
	}
	return n
}

func TestDifferentialAgainstLeanModel(t *testing.T) {
	oracle := os.Getenv("WALLET_ORACLE")
	if oracle == "" {
		oracle = filepath.Join("..", "..", ".lake", "build", "bin", "wallet-oracle")
	}
	if _, err := os.Stat(oracle); err != nil {
		// Fail closed: a missing reference model must never read as "pass".
		t.Fatalf("INCONCLUSIVE: reference model %s not available (%v); run `lake build wallet-oracle` in examples/lean-wallet", oracle, err)
	}
	seed := envInt(t, "WALLET_SEED", uint64(time.Now().UnixNano()))
	cases64 := envInt(t, "WALLET_CASES", 5000)
	if cases64 > 10_000_000 {
		t.Fatalf("WALLET_CASES=%d is above the 10,000,000 limit", cases64)
	}
	count := int(cases64)
	t.Logf("seed=%d cases=%d (rerun with WALLET_SEED=%d)", seed, count, seed)

	cases := append(edgeCases(), randomCases(rand.New(rand.NewPCG(seed, seed^0x9e3779b97f4a7c15)), count)...)
	var in bytes.Buffer
	enc := json.NewEncoder(&in)
	for _, c := range cases {
		if err := enc.Encode(c); err != nil {
			t.Fatal(err)
		}
	}
	cmd := exec.Command(oracle)
	cmd.Stdin = &in
	var stderr bytes.Buffer
	cmd.Stderr = &stderr
	out, err := cmd.Output()
	if err != nil {
		t.Fatalf("oracle failed: %v\n%s", err, stderr.String())
	}

	sc := bufio.NewScanner(bytes.NewReader(out))
	sc.Buffer(make([]byte, 1<<20), 1<<20)
	mismatches := 0
	i := 0
	for ; sc.Scan(); i++ {
		if i >= len(cases) {
			t.Fatalf("oracle returned more lines than requests")
		}
		var want result
		if err := json.Unmarshal(sc.Bytes(), &want); err != nil {
			t.Fatalf("case %d: bad oracle output %q: %v", i, sc.Text(), err)
		}
		got := goResult(t, cases[i])
		if got != want {
			mismatches++
			if mismatches <= 10 {
				req, _ := json.Marshal(cases[i])
				t.Errorf("mismatch on %s\n  lean: %+v\n  go:   %+v", req, want, got)
			}
		}
	}
	if err := sc.Err(); err != nil {
		t.Fatalf("reading oracle output: %v", err)
	}
	if i != len(cases) {
		t.Fatalf("oracle answered %d of %d requests", i, len(cases))
	}
	writeEvidence(t, seed, len(cases), mismatches)
	if mismatches > 0 {
		t.Fatalf("%d of %d cases disagree with the Lean model (seed=%d)", mismatches, len(cases), seed)
	}
}

// writeEvidence records the run when WALLET_EVIDENCE names a file, in the
// conformance output that `**Formal:** conformance` Rehearse scenarios read.
// It carries no evidence class: Rehearse records the run as testing and gives
// the scenario the class its result earns.
func writeEvidence(t *testing.T, seed uint64, cases, mismatches int) {
	path := os.Getenv("WALLET_EVIDENCE")
	if path == "" {
		return
	}
	verdict := "pass"
	if mismatches > 0 {
		verdict = "fail"
	}
	// The project and implementation paths are repository-root-relative.
	pin, err := os.ReadFile(filepath.Join("..", "..", "lean-toolchain"))
	if err != nil {
		t.Errorf("read the Lean toolchain pin: %v", err)
		return
	}
	ev := map[string]any{
		"method": "differential",
		"implementation": map[string]any{
			"name":  "go:credits",
			"paths": []string{"examples/lean-wallet/go/credits"},
		},
		"reference_model": map[string]any{
			"provider":     "lean4",
			"project":      "examples/lean-wallet",
			"toolchain":    strings.TrimPrefix(strings.TrimSpace(string(pin)), "leanprover/lean4:v"),
			"declarations": []string{"Wallet.Credits.reserve", "Wallet.Credits.release", "Wallet.Credits.cashOut"},
		},
		"generator":    "edge cases plus seeded random requests (wallet-oracle)",
		"seed":         seed,
		"cases":        cases,
		"domain":       "non-negative numbers, far from the int64 limits",
		"exclusions":   []string{"negative numbers", "values near the int64 limits"},
		"mismatches":   mismatches,
		"result":       verdict,
		"establishes":  "agreement with the model on the generated inputs only",
		"doesNotProve": "correctness of the Go code on all inputs",
	}
	b, err := json.MarshalIndent(ev, "", "  ")
	if err == nil {
		err = os.WriteFile(path, append(b, '\n'), 0o644)
	}
	if err != nil {
		t.Errorf("write evidence: %v", err)
	}
}

func TestErrorsMatchOracleNames(t *testing.T) {
	for _, e := range []error{ErrInsufficient, ErrExceedsPaidBalance} {
		if !errors.Is(e, e) || e.Error() == "" {
			t.Fatal("bad error value")
		}
	}
	if fmt.Sprint(ErrInsufficient) != "insufficient" || fmt.Sprint(ErrExceedsPaidBalance) != "exceeds-paid-balance" {
		t.Fatal("error names must match the oracle's rejection names")
	}
}

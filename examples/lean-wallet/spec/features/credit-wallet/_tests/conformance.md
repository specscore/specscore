---
format: https://specscore.md/scenario-specification
---

# Rehearse: Go implementation conforms to the Lean model

**Status:** pending
**Verifies:** credit-wallet#ac:reservations, credit-wallet#ac:cash-outs

Scenario source: [../README.md](../README.md) → `### AC: reservations`, `### AC: cash-outs`.

Scenario: differential testing against the executable model
Given the Lean model compiled into `wallet-oracle` and the Go package `credits`
When the same edge cases and seeded random requests go to both
Then every result is identical, and the same test fails against a build with a seeded rounding bug.

This is evidence that Go agrees with the model on the inputs tried. It is not a proof that the Go code is correct on all inputs.

## Given the reference model is built

```bash
set -euo pipefail
cd "${LEAN_WALLET_DIR:?set LEAN_WALLET_DIR to the absolute path of examples/lean-wallet}"
command -v lake >/dev/null || { echo "INCONCLUSIVE: lake (Lean 4) is not installed; nothing was verified"; exit 1; }
command -v go >/dev/null || { echo "INCONCLUSIVE: go is not installed; nothing was verified"; exit 1; }
lake build wallet-oracle
```

## When Go and Lean answer the same requests

```bash
set -euo pipefail
WORK="$PWD"
cd "${LEAN_WALLET_DIR:?}/go"
WALLET_SEED="${WALLET_SEED:-20261210}" WALLET_EVIDENCE="$WORK/conformance.json" \
  go test -count=1 ./credits/
grep -q '"result": "pass"' "$WORK/conformance.json"
grep -q '"mismatches": 0' "$WORK/conformance.json"
```

## Then a seeded bug is caught

```bash
set -euo pipefail
WORK="$PWD"
cd "${LEAN_WALLET_DIR:?}/go"
if WALLET_SEED="${WALLET_SEED:-20261210}" go test -tags walletbug -count=1 -run Differential ./credits/ > "$WORK/bug.log" 2>&1; then
  echo "the differential test did not detect the seeded rounding bug"; exit 1
fi
grep -q "disagree with the Lean model" "$WORK/bug.log"
echo "seeded bug detected: $(grep -o '[0-9]* of [0-9]* cases disagree' "$WORK/bug.log")"
```

---
*This document follows the https://specscore.md/scenario-specification*

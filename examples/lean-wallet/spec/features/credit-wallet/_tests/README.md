---
format: https://specscore.md/scenarios-index-specification
---

# Credit Wallet Scenarios

Executable Rehearse scenarios for the [Credit Wallet](../README.md) feature. Each runs plain `bash` steps, so no Lean-specific Rehearse support is needed. Run them from the repository root:

```bash
LEAN_WALLET_DIR="$PWD/examples/lean-wallet" specscore rehearse run examples/lean-wallet/spec/features/credit-wallet/_tests/
```

| Scenario | Validates |
|---|---|
| [formal-model-sound](formal-model-sound.md) | [credit-wallet#ac:formal-model-sound](../README.md#ac-formal-model-sound) |
| [conformance](conformance.md) | [credit-wallet#ac:reservations](../README.md#ac-reservations), [credit-wallet#ac:cash-outs](../README.md#ac-cash-outs) |
| [unacceptable-proofs-rejected](unacceptable-proofs-rejected.md) | [credit-wallet#ac:unacceptable-proofs-rejected](../README.md#ac-unacceptable-proofs-rejected) |

A missing `lake` or `go` makes a scenario fail with `INCONCLUSIVE`; it never passes. (Rehearse's own handling of a missing binary reports `skipped` and exits 0, which is why these scenarios check for the tools themselves.)

## Open Questions

None at this time.

# Go implementation

A small production-style Go implementation of the credit wallet (`credits`), plus a differential test that checks it against the Lean model's executable form (`wallet-oracle`).

| Path | Contents |
|---|---|
| [credits/](credits/README.md) | `Reserve`, `Release`, `CashOutPaid`; the differential test; a seeded-bug build tag |

```bash
(cd .. && lake build wallet-oracle)
WALLET_SEED=20261210 go test ./credits/
go test -tags walletbug ./credits/   # must FAIL: seeded rounding bug
```

## Open Questions

None at this time.

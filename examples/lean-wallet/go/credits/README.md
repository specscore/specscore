# credits

Go implementation of the [Credit Wallet](../../spec/features/credit-wallet/README.md). Each exported function carries `specscore:implements` directives naming its requirements.

- `differential_test.go` sends the same edge cases and seeded random requests to Go and to `wallet-oracle`, and fails on any difference. It fails (never skips) when the oracle is missing. Set `WALLET_SEED` to reproduce a run, `WALLET_CASES` for the number of random cases, and `WALLET_EVIDENCE=<file>` to write a conformance evidence record.
- `bug_on.go` (build tag `walletbug`) switches on a deliberate rounding bug, to show the test catches it.

## Open Questions

None at this time.

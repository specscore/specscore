# Wallet.Credits

The formal model of the [Credit Wallet](../../spec/features/credit-wallet/README.md) feature.

| File | Role | May change without re-approval? |
|---|---|---|
| [Model.lean](Model.lean) | Behaviour: what `reserve`, `release` and `cashOut` do | Only if every approved proposition still holds and the conformance test still passes |
| [Properties.lean](Properties.lean) | Propositions, each linked to a REQ by `specscore:formalizes`, with proofs and `.nonvacuous` witnesses | Proofs: yes. Statements: no — their fingerprints are approved in [`formal-approvals.json`](../../formal-approvals.json) |
| [Examples.lean](Examples.lean) | Executable input/output examples, checked by the kernel at build time | Yes, if they still hold |

## Open Questions

None at this time.

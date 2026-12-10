# Wallet.Credits

The formal model of the [Credit Wallet](../../spec/features/credit-wallet/README.md) feature.

| File | Role | May change without re-approval? |
|---|---|---|
| [Model.lean](Model.lean) | Behaviour: what `reserve`, `release` and `cashOut` do | No. A digest of every definition behind each approved proposition is recorded in [`formal-approvals.json`](../../formal-approvals.json), so any change needs re-approval, even one that keeps every proof passing; the conformance test must also still pass |
| [Properties.lean](Properties.lean) | Propositions, each linked to a REQ by a `-- specscore:formalizes` line in its doc comment, with proofs and `.nonvacuous` witnesses | Proofs: yes. Statements and links: no — their fingerprints and targets are approved in [`formal-approvals.json`](../../formal-approvals.json) |
| [Examples.lean](Examples.lean) | Executable input/output examples, checked by the kernel at build time | Yes, if they still hold |

## Open Questions

None at this time.

# Lean wallet example

A runnable proof of concept for [Lean 4 as a SpecsCore formal specification](https://specscore.md/lean-as-specification/). One small domain — a paid + bonus credit wallet — carried through every layer:

```text
SpecsCore requirement (Markdown, REQ ids)
   │  specscore:formalizes            ◄── in each Lean proposition's doc comment
   ▼
Lean behaviour model  ──constrained by──►  Lean propositions + proofs
   │ compiled                                   │ checked by Lean, audited by formal-audit
   ▼                                            ▼
wallet-oracle (executable model)          evidence about the MODEL
   │ same requests
   ▼
Go implementation ── differential test ──► evidence about the CODE (on inputs tried)
   ▲  specscore:implements
```

A proof here is about the Lean model. It is never presented as a proof about the Go code; the differential test is the bridge, and it is testing, not proof.

## What is here

| Path | Contents |
|---|---|
| [spec/](spec/README.md) | The [Credit Wallet](spec/features/credit-wallet/README.md) feature: eight REQs, four ACs, three Rehearse scenarios |
| [Wallet/](Wallet/README.md) | The canonical formal source: behaviour, propositions, executable examples; plus the brief's original example with fidelity findings |
| [Failing/](Failing/README.md) | Six intentionally unacceptable formalizations and what catches each |
| [go/](go/README.md) | Go implementation and the differential test against the Lean model |
| [Oracle.lean](Oracle.lean) | `wallet-oracle`: the model as a JSON-lines executable |
| [Audit.lean](Audit.lean) | `formal-audit`: per-declaration evidence (axioms, placeholders, non-vacuity, approved statements) |
| [formal-approvals.json](formal-approvals.json) | Approved proposition fingerprints; a changed or deleted proposition fails the audit |
| `lean-toolchain`, `lakefile.toml` | Pinned toolchain (`leanprover/lean4:v4.36.0`); core Lean only, **no Mathlib** |

## Run it

Needs [elan](https://github.com/leanprover/elan) (it installs the pinned Lean on first use) and Go 1.26+.

```bash
cd examples/lean-wallet
lake build Wallet wallet-oracle formal-audit      # model, proofs, examples, oracle, audit
lake exe formal-audit --approvals formal-approvals.json Wallet
(cd go && WALLET_SEED=20261210 go test ./credits/)

# Linux with bubblewrap only: Lean's own sandboxed kernel replay of the default target
lake check

# or all of it, as SpecsCore acceptance evidence, from the repository root:
cd ../..
LEAN_WALLET_DIR="$PWD/examples/lean-wallet" specscore rehearse run examples/lean-wallet/spec/features/credit-wallet/_tests/
```

## Results

Recorded on 2026-12-10 with Lean 4.36.0, Lake 5.0.0, Go 1.27.3 and `specscore` 0.62.0 (macOS arm64). From scratch, `lake build` (model, proofs, examples) takes about 1 second and the two executables about 2 more; the first build after a toolchain install took 7.7 seconds in all. There are no dependencies to fetch. The audit takes about 2 seconds.

| Check | Result |
|---|---|
| The brief's `Wallet.lean`, `import Mathlib` removed, compiled as given | builds with no warning; all four `#eval` outputs match the brief |
| `lake build` (model, 9 linked propositions, 9 examples) | builds, no warnings |
| `lake check` (Lean's sandboxed kernel replay) | exit 2 on macOS: its `bwrap` sandbox needs Linux namespaces |
| `lake check --inadvisably-no-sandbox` (our own code only) | accepted; axioms used: `Classical.choice`, `propext`, `Quot.sound` |
| `formal-audit --approvals formal-approvals.json Wallet` | `pass`: 9 propositions, axioms ⊆ {`propext`, `Classical.choice`, `Quot.sound`}, every witness present |
| Differential test, seed 20261210 | 5,034 cases, 0 mismatches |
| Same test, `-tags walletbug` (part unit rounded up) | fails: 810 of 5,034 cases disagree; Go also produces negative balances the model cannot express |
| `Failing/*` | five of six build with exit code 0; the audit rejects all five; the buggy model fails to build with an `omega` counterexample |
| `specscore rehearse run` on the three scenarios | 3 pass |
| Same, `lake` removed from `PATH` | fails with `INCONCLUSIVE` (never passes) |

## What it showed

1. **Mathlib is not needed** for this class of specification. `omega`, `simp`, `split`, `decide` and `rfl` ship with core Lean; the build is seconds, not the tens of minutes a Mathlib build costs without its cache.
2. **A green build is not verification.** `sorry` is only a warning, a custom axiom produces no diagnostic at all, a vacuous theorem and a weakened statement compile cleanly. Every one exits 0. Evidence must come from a per-declaration audit, not from the exit code.
   Lean 4.35 and later ship part of that audit: `lake check` replays the build through the kernel and rejects `sorry`, custom axioms and `native_decide`, inside a Linux-only sandbox. It cannot reject the vacuous or the weakened theorem, because both use only standard axioms. Catching a changed statement needs a record of the approved one: `formal-approvals.json` here, or a `lake comparator` challenge ([research](../../spec/features/formal-specifications/research.md#lake-comparator-probe)).
3. **The model can be faithful or not, and proofs cannot tell.** The brief's example is proved, yet differs from the production rules it was based on in four ways (whole-unit spending with a part-unit remainder, partial cash-out, bonus forfeited on any cash-out, releasable reservations). Two of its theorems restate their definitions (`rfl`), and its "no negative balance" holds by type. Fidelity to intent is a human review, recorded separately from proof validity.
4. **Most of the integration needs no new tooling.** Lean source files, a `specscore:` directive in a doc comment, plain `bash` Rehearse steps and a JSON oracle did everything above. The gaps found are about meaning, not plumbing:
   - SpecsCore has no relation for "this proposition formalizes that REQ" (`specscore:formalizes` is used here ahead of the format).
   - The format has no evidence subject that says "about the model". The `formal-model-sound` AC exists only so that a proof check does not mark the behaviour ACs as verified.
5. **Tooling defects found in `specscore` 0.62.0** (to be filed against `specscore-cli`):
   - `code deps --check` silently ignores the unknown relation `specscore:formalizes`. The [source-references](../../spec/features/source-references/README.md) spec requires an error.
   - A SpecsCore project nested in a subdirectory gets Studio links and `code deps` resolution for the repository root, not for the subdirectory. That is why `spec lint --project .` here reports one `studio-toolbar` error, and why `lint --fix` would write a broken link.
   - A Rehearse scenario whose required binary is missing is reported `skipped` with exit 0. The scenarios here check for `lake` and `go` themselves to fail closed.

## Known limitations

- Proposition fingerprints are Lean's structural `Expr` hash: toolchain-specific and not cryptographic. A real provider would hash a canonical serialization, or use `lake comparator`, and re-approve on toolchain upgrades.
- `formal-audit` loads the audited modules' `.olean` files into its own process (`importModules`). `lake check` deliberately never does. Run the audit only on trusted, already-built code.
- `formal-audit` deliberately does not run imported modules' initializers, so statements print without user notation (`instHAdd.hAdd a b` for `a + b`).
- Building a Lean project runs its code (macros, `#eval`, `initialize`, the lakefile). Only build trusted projects outside a sandbox.
- The differential test covers the model's domain (non-negative numbers, far from `int64` limits) and nothing outside it.

## Open Questions

- Should the example move to its own repository once the CLI supports nested projects, so it can be cloned and run alone?

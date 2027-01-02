# Lean as Specification

> **Status: available since specscore-cli 0.66.0 (2026-12-11); a pilot on a real product is next.** The `specscore:formalizes` links, `specscore code deps`, the published Lean check and Rehearse formal evidence described here ship in specscore-cli 0.66.0, and all of it is optional. [Decisions 0016–0020](https://github.com/specscore/specscore/tree/main/spec/decisions) and the [Formal Specifications](https://github.com/specscore/specscore/blob/main/spec/features/formal-specifications/README.md) feature were approved on 2026-12-11, and the [MVP plan](https://github.com/specscore/specscore/blob/main/spec/plans/formal-specifications-mvp/README.md) is still under way. Everything measured below comes from the [Lean wallet example](https://github.com/specscore/specscore/tree/main/examples/lean-wallet), which you can run.

## In one paragraph

Most requirements are fine in Markdown. A few — money movements, exclusive allocation, lifecycle rules — are expensive to get wrong, and AI agents now write the code that must obey them. For those few, SpecsCore adds an optional extra: describe the rule as a small **model** in [Lean 4](https://lean-lang.org/), state the properties it must have, and let Lean check the proofs for *every* input, not just the examples someone thought of. The same model then runs as a **referee** that the real Go or TypeScript code is tested against. Only the people who change the model, and CI, need Lean. Everyone else can leave the formal checks out of their local runs; those checks are then reported as not run, never as passed.

The guiding idea is **progressive formalization**: a specification should be as informal as people need to understand it, and as formal as machines can practically check it. A product might have a thousand Markdown requirements and five formally checked invariants. That is the intended shape.

**Would you rather play first?** Three interactive pages show small game rules as Lean programs. Change a rule, and see which promise breaks:

- [Is rock, paper, scissors fair?](https://sneat.games/en/articles/rock-paper-scissors-in-lean/) — why four throws can never be fair, with one proof for every even number.
- [How greedy may you be?](https://sneat.games/en/articles/greed-game-in-lean/) — The Greed Game, and the settings that switch it off.
- [Change a Catan rule, see what breaks](https://hextlers.com/catan-rules-in-lean) — the rule of the seven and Longest Road, and how a proof stays tied to its requirement.

**Ready for a rule of your own?** [Using Lean as specification for your game rules](https://sneat.games/en/articles/lean-as-specification-for-game-rules/) goes through it in six steps, with a [small demo project](https://github.com/sneat-games/sneat.games/tree/main/examples/game-rules) to copy.

## Explained by example: a credit wallet

A wallet holds **paid credits** (real money, in cents) and **bonus credits** (promotional units that are never paid out). One paid unit is 100 cents.

### 1. The requirement — Markdown, as always

```markdown
#### REQ: paid-first

A reservation MUST take whole paid units before any bonus unit. Bonus units
MUST be taken only when fewer than one whole paid unit remains.
```

### 2. The model — what the wallet does

```lean
def reserve (c : Credits) (n : Nat) : Except Rejection (Credits × Hold) :=
  if n = 0 ∨ n > c.spendable then
    .error .insufficient
  else
    let paid := min n c.paidUnits
    .ok ({ paidCents := c.paidCents - paid * unitCents
           bonus := c.bonus - (n - paid) },
         { paid := paid, bonus := n - paid })
```

It is an ordinary program. Lean can run it:

```lean
-- 2.50 paid + 3 bonus; reserve 4: two whole paid units, then two bonus; 0.50 stays.
example : reserve ⟨250, 3⟩ 4 = .ok (⟨50, 1⟩, ⟨2, 2⟩) := rfl
```

### 3. The proposition — what must always be true

```lean
/-- Paid first: a reservation takes bonus units only once fewer than one whole
paid unit is left.

-- specscore:formalizes https://specscore.org/…/credit-wallet#req:paid-first
-/
theorem reserve_paid_first (c c' : Credits) (h : Hold) (n : Nat)
    (hr : reserve c n = .ok (c', h)) (hb : h.bonus > 0) :
    c'.paidCents < unitCents := by
  …  -- the proof: a few lines of tactics, checked by Lean
```

The `specscore:formalizes` line links the theorem back to the requirement. It sits in the theorem's own doc comment, so it moves with the theorem when it is renamed, and tools can read it from the compiled project. It starts with `--`, a comment marker, just like the `// specscore:implements` links SpecsCore already finds in Go code, so the same scanner finds it.

### 4. What the proof means — and what it doesn't

```mermaid
flowchart LR
    REQ["Requirement<br/>(Markdown)"]
    THM["Theorem<br/>(Lean)"]
    MODEL["Model<br/>(Lean)"]
    GO["Go code"]
    THM -->|"formalizes"| REQ
    GO -->|"implements"| REQ
    THM -->|"proved for every input"| MODEL
    GO -->|"tested against (5,039 cases)"| MODEL
```

Lean has now checked that **the model** takes paid units first, for every wallet and every request, with no exceptions. It has **not** checked the Go code that runs in production. Those are different claims, and SpecsCore keeps them apart.

### 5. The model as referee

The model compiles into a small program, `wallet-oracle`, that answers JSON requests. A Go test sends the same requests to Go and to the oracle and compares every answer:

| Run | Cases | Disagreements |
|---|---|---|
| Go implementation, seed 20261210 | 5,039 | **0** |
| Same Go code with one deliberate bug (a part unit rounded up) | 5,039 | **874** — the test fails, and Go produces negative balances the model cannot |

That is strong evidence that the Go code behaves like the model. It is **testing** on 5,039 inputs, not a proof, and SpecsCore records it as testing.

## A green build is not a proof

What happens when someone — or an AI agent under pressure to make a check pass — cheats? We tried eight ways on Lean 4.36.0. Two terms help here. An **axiom** is a statement Lean accepts without proof; a made-up one can "prove" anything. The **kernel** is the small core of Lean that re-checks every finished proof step by step; it is the part that has to be trusted.

| Cheat | `lake build` | Exit code | Lean's `lake check` (4.35+) | The example's audit |
|---|---|---|---|---|
| Placeholder proof (`sorry`) | a warning | **0** | rejected | rejected — `uses-sorry` |
| A made-up axiom that "proves" anything | **no message at all** | **0** | rejected | rejected — `disallowed-axiom` |
| `native_decide` (trusts the compiler) | no message | **0** | rejected | rejected — compiler axiom reported |
| Unsafe code posing as a proof (`unsafe def`) | a style warning | **0** | **accepted** | rejected — not a theorem |
| A theorem whose assumptions can never be true | clean | **0** | **accepted** | rejected — no non-vacuity witness |
| The same, with a "witness" that proves something else | clean | **0** | **accepted** | rejected — witness has the wrong statement |
| The same theorem name, quietly made easier | clean | **0** | **accepted** | rejected — statement differs from the approved one |
| A real bug in the model (bonus spent first) | error with a counterexample | 1 | — | — |

Seven of eight exit 0. A pipeline that trusts the exit code would record all seven as proved. A ninth trick aims at the referee instead of the proof: compiler overrides (`@[implemented_by]`, `@[csimp]`) can make the compiled model run different code from the definitions that were proved. The kernel never sees them; the example's audit rejects them. So the rule is: **an exit code is never evidence.**

Lean itself now closes part of the gap. Since version 4.35, `lake check` replays the compiled proofs through Lean's kernel and rejects anything that relies on a non-standard axiom. It builds inside a sandbox that runs only on Linux; on a Mac it refuses to run (exit 2). The four cheats marked *accepted* use no axiom beyond the standard ones, so they pass it. Catching them needs more: every linked declaration must be a real theorem; each theorem needs a **witness**, itself a theorem, proving that its assumptions can all hold at once; and a **record of what a person approved** — the statement, and the model definitions behind it, since a proof can also be made to pass by changing the model. The example's audit (about 340 lines of Lean) checks all of these, and Lean's `lake comparator` can check statements against an approved copy. The audit is a proof of concept, not a hardened checker: it loads the compiled project into its own process, so it is only for code you already trust.

## Proved, and still wrong

This proposal started from a first-draft wallet model, kept in the example as [`Illustrative.lean`](https://github.com/specscore/specscore/blob/main/examples/lean-wallet/Wallet/Illustrative.lean). It compiles, and every theorem in it is proved. It still differs from the paid + bonus wallet it was meant to describe:

- the intended wallet spends in whole units and never spends a part unit; the draft spends any amount;
- an intended cash-out can be partial, and *any* cash-out forfeits the bonus; the draft only knows a full refund;
- the intended wallet can give an unused reservation back; the draft cannot;
- three of the draft's theorems are proved by `rfl`, meaning they only restate their definitions; and "no balance is negative" holds because Lean's natural numbers cannot be negative — the model could take too much and the theorem would still hold.

No proof can catch this. Whether a model means what the requirement means is a **human review**, and SpecsCore keeps it separate from whether the proofs check.

## What each kind of evidence tells you

For each requirement, SpecsCore keeps separate answers, never one score:

| Question | Answered by |
|---|---|
| Is this what we want? | intent approval (a person) |
| Is it formalized? | `formalizes` links exist |
| Does the formal version mean the same thing? | fidelity review (a person) |
| Does the model have the property? | proof check under policy (Lean + audit) |
| Does the code behave like the model? | conformance testing (differential, property-based) |
| Is the evidence still current? | freshness — commit, statement, model, toolchain unchanged |
| What did we assume? | axioms, hypotheses, and the model's out-of-scope list |

A proof about the model never turns "Does the code behave…?" green.

## Where Lean fits, and where it doesn't

Lean is not the right tool for everything. A rough guide:

| You want to check… | Reach for |
|---|---|
| Most business rules | Markdown ACs and Rehearse scenarios; property-based tests |
| Data invariants, accounting, algorithms, state transitions — for **all** inputs | **Lean 4**: executable model + proofs in one language |
| Concurrency, races, "eventually" (liveness) properties | **TLA+** (model checking) — the likely second provider |
| Quick structural sanity checks with small counterexamples | Alloy |
| Proving properties of the implementation code itself | Dafny, or Lean via a translator (for Rust, Aeneas) — costly; out of scope here |
| Code matches a model on many inputs | differential or property-based testing against the executable model |

## How it plugs into SpecsCore

Most of it is ordinary SpecsCore. The example uses:

- **Lean's own files and tools** — a Lake project, the Lean editor extension, `lake build`, and `lake check` on a Linux CI runner. Core Lean only: **no Mathlib**, and the model and proofs build from scratch in about a second (under ten seconds with the two helper programs). The Lean toolchain itself takes 3 GB on disk, which is one reason it stays optional.
- **One new link type**, `specscore:formalizes`, next to `implements`, `verifies` and `references`.
- **Rehearse scenarios with plain `bash` steps** that build the model, run the audit and run the differential test. No Lean-specific runner. If Lean is not installed, the scenario fails as *inconclusive* — it never passes. Someone without Lean can exclude the formal scenarios explicitly, and they are reported as not run.
- **One new kind of evidence**, `model_proved`, for results about the **model**. A tool that does not know it rejects it, so it can never be mistaken for evidence about the **implementation**.

Nothing becomes a dependency for teams that do not opt in.

**One warning.** Checking a Lean file runs code: `#eval`, macros and tactics execute during the build. Treat building someone else's Lean project, or a pull request to yours, like running their program: on a Linux runner inside `lake check`'s sandbox, not on your own machine. `lake check`'s sandbox covers only its own build. Everything that uses the build — an audit that loads it, the compiled oracle and the conformance tests — needs its own credential-free container or virtual machine, on Linux too. The checker, approval record, oracle wrapper, test harness and scenario definitions must come from your base branch, not from the pull request.

## AI writes the proofs; people approve the propositions

Proofs are tedious, and AI agents can draft them. Benchmarks published in 2025 report that agents still rarely complete proofs about software (relayed in the research report, not re-run here), so the design does not depend on them; when they do succeed, Lean checks the result. Agents may write and repair proofs freely. What agents may **not** do is change *what* is being proved: every proposition's statement, and the model behind it, is approved by a person, and the audit fails if either changes or a proposition disappears. The agent is never the judge of its own proof (Lean is), and never the judge of whether it proved the right thing (a person is).

## What is decided — and what is not

**Decided (approved 2026-12-11):** progressive formalization as a principle; Lean 4 as the first optional provider; native `.lean` files linked by `specscore:formalizes`; the proof policy and evidence semantics above; a small MVP — the format changes, a published Lean check built on `lake check`, and one real product rule set as a pilot.

**Shipped in specscore-cli 0.66.0:** the format changes are part of the specification: the `formalizes` relation in [source references](https://github.com/specscore/specscore/blob/main/spec/features/source-references/README.md), the `model_proved` evidence class and its records in [Rehearse differential verification](https://github.com/specscore/specscore/blob/main/spec/features/rehearse-differential/README.md), and the optional `formal:` block in [repo config](https://github.com/specscore/specscore/blob/main/spec/features/repo-config/README.md). The CLI reads them. `specscore:formalizes` lines in `.lean` files link declarations to requirements and acceptance criteria; `specscore code deps` prints the reverse index, and `--check` validates the links and the `formal:` block. The published Lean check, `specscore-lean-check` (which runs `lake check` in its Linux sandbox, with a reusable GitHub workflow that runs the audit in a separate, network-less container), verifies that linked declarations are theorems with no `sorry` or extra axioms, that a person approved each statement and model by fingerprint, and that each proposition with hypotheses has a non-vacuity witness. Rehearse records the evidence: a `**Formal:** model` scenario derives `model_proved` from that check, bound to the configured project, and never counts as verifying code; a `**Formal:** conformance` scenario tests the code against the executable model; and evidence goes stale when the model, the proofs or the linked requirement text change.

**Shipped in specscore-cli 0.67.0:** a linked requirement's text now needs a new approval when it changes, as changing a statement or model already did. The committed approval record holds a digest of each linked REQ or AC per approved declaration (`specscore rehearse requirement-digests` writes it), so a rerun alone cannot clear it and a fresh checkout compares with it from its first run ([specscore-cli#266](https://github.com/specscore/specscore-cli/issues/266)).

**Next:** the pilot on one real product rule set (plan tasks 8–10).

**Not planned:** mandatory formal methods; a custom prover, editor or Markdown-to-Lean compiler; formally verified production Go or TypeScript; a "% verified" score; a generic multi-tool plug-in interface before a second tool is needed.

## Try it

```bash
git clone https://github.com/specscore/specscore && cd specscore/examples/lean-wallet
lake build Wallet wallet-oracle formal-audit           # model, proofs, oracle, audit
lake exe formal-audit --approvals formal-approvals.json Wallet
(cd go && WALLET_SEED=20261210 go test ./credits/)
```

You need [elan](https://github.com/leanprover/elan) (it fetches the pinned Lean version) and Go. Building runs code from the repository, so do this only with a copy you trust. Then open `Failing/` and try to sneak a proof past the audit.

## Further reading

- [Formal Specifications feature](https://github.com/specscore/specscore/blob/main/spec/features/formal-specifications/README.md) — requirements, evidence semantics, invalidation rules
- [Research report](https://github.com/specscore/specscore/blob/main/spec/features/formal-specifications/research.md) — Lean's capabilities and limits, industrial use, comparison with TLA+, Alloy, Dafny, F*, Rocq, SMT, contracts and property-based testing
- [Progressive Formalization idea](https://github.com/specscore/specscore/blob/main/spec/ideas/progressive-formalization.md)
- [Rehearse — in plain language](/rehearse)
- [Source references](/source-references-specification)

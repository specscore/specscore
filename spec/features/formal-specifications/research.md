# Research: Lean 4 as an Optional Formal-Specification Language

Research for the [Formal Specifications](README.md) feature and decisions [0016](../../decisions/0016-progressive-formalization.md) to [0020](../../decisions/0020-formal-specification-product-responsibilities-and-mvp.md). Date: 2026-12-10. It is a critical evaluation: it was asked to challenge the idea, not to sell it.

## How to read this report

Every factual claim carries a provenance tag. Decisions rest on **[L]**, **[P]** and **[G]** claims. Where a decision also cites **[S]** or **[R]** material, such as a judgement about a declined alternative, it says so, and the decision does not depend on that material alone.

| Tag | Meaning |
|---|---|
| **[L]** | Reproduced locally: Lean 4.36.0, Lake 5.0.0, elan 4.5.0, macOS arm64. Receipts in [Local receipts](#local-receipts). |
| **[P]** | A primary source was read: official documentation, release notes, the paper, the vendor page. |
| **[G]** | GitHub releases API, queried 2026-12-10. |
| **[S]** | Only a search-result snippet was seen; the primary page was not read. |
| **[R]** | Relayed from a delegated sub-report and not re-checked. Treat as a lead, not a fact. |

## Summary

**Recommended:**

- Lean 4 as an **optional** provider for data invariants, state transitions, integer accounting and algorithms.
- Core Lean only. In the wallet proof of concept, `simp`, `omega`, `split`, `decide` and `rfl` were enough [L].
- The **Cedar pattern**: one executable Lean model, proofs about that model, and differential testing of the production code against the model [P].
- Two separate verdicts, never merged:
  - **built**: the build passes with warnings treated as errors;
  - **proved**: Lean's sandboxed `lake check` passes, plus what it does not cover: every linked declaration is a theorem, its non-vacuity witness has the right statement, and its statement and model match what a person approved [L].

**Recommended against:**

- Making Lean required, or a default, in any SpecsCore project:
  - the toolchain is 3.0 GB [L];
  - releases come roughly monthly and break things [P];
  - there is no long-term-support line [P].
- Treating a successful build as a proof. Seven of eight cheating formalizations built with exit code 0, and Lean's own `lake check` accepted four of them [L].
- Running Lean on untrusted repositories outside a sandbox. Checking a file runs its code [L][P].
- Planning around AI-written proofs for software. Independent 2025 benchmarks report low success rates [R].
- Accepting AI-written theorem *statements* without human review. No checker can tell whether a statement is the intended one [P].
- Embedding executable Lean in Markdown. No maintained tool supports it, and it would create a second editable copy of each statement ([Lean inside Markdown](#lean-inside-markdown)).

## 1. Lean 4 for commercial software

### Versions and cadence

- Stable is **v4.36.0**, published 2026-11-16 [G]. The reference's `latest` URL already serves 4.37.0-rc2 [P] ([releases](https://lean-lang.org/doc/reference/latest/releases/)).
- 4.29 to 4.36 came out between March and November 2026, roughly one a month [P].
- Breaking changes are routine:
  - 4.35 removed `Lean.reduceBool`, `Lean.ofReduceBool` and `Lean.trustCompiler` (#14953) [P] ([v4.35.0](https://lean-lang.org/doc/reference/latest/releases/v4.35.0/)).
  - 4.36 replaced the docstring parser (#15064) [P] ([v4.36.0](https://lean-lang.org/doc/reference/latest/releases/v4.36.0/)).
- The Lean FRO plans in six-month cycles. The current one runs September 2026 to February 2027 and mentions no long-term-support release [P] ([roadmap Y4-1](https://lean-lang.org/fro/roadmap/y4-1)).

**Consequence:** a project must pin its toolchain and budget for upgrades. Upgrades can change statement fingerprints, so approved statements must be re-confirmed after each one.

### Toolchain and build

- **Pinning:**
  - `lean-toolchain` is a one-line file that names the toolchain. elan downloads it on first use [L].
  - `lake-manifest.json` pins dependency revisions and belongs in version control [P] ([Lake reference](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Lake/)).
- **Size:** the installed 4.36.0 toolchain is **3.0 GB** on macOS arm64. It bundles clang, lld, a SAT solver, several independent proof checkers and the `lean-beam` agent interface [L].
- **Lakefile formats:**
  - `lakefile.toml` is declarative [P].
  - `lakefile.lean` can run code, so it is a further way for a project to execute code during configuration [P].
- **`sorry` does not fail a build:**
  - `lake build` exits 0 when a proof uses `sorry` [L].
  - `lake build --wfail`, `lean -DwarningAsError=true` and `lean -E hasSorry` all turn it into a failure [L].
  - `lean -E warning` has no effect, because `-E` takes a message *kind*, not a severity [L].
- **Machine-readable output:** `lean --json` emits one JSON record per message, with `severity`, `kind` (for example `hasSorry`), `pos`, `endPos` and `fileName` [L].

### Axioms, placeholders and compiler trust

- **Standard axioms.** `#print axioms` lists what a theorem depends on. The standard axioms are `propext`, `Classical.choice` and `Quot.sound`. A `sorry` appears as `sorryAx` [P] ([Validating proofs](https://lean-lang.org/doc/reference/4.37.0-rc2/ValidatingProofs/)).
- **`native_decide`.** Since 4.29, each `native_decide` and `bv_decide` run adds its own auto-named axiom, for example `t2._native.native_decide.ax_1_1` [L][P].
  - The `ofReduceBool` mechanism the original brief describes no longer exists [P].
  - The reference warns that native evaluation "can be used to create invalid proofs" if compiled code disagrees with the kernel [P].
- **Custom axioms.** A custom `axiom` declaration compiles with no diagnostic at all [L].
- **The risk that remains:** Lean's reference says Lean can establish that a statement has been proven, "but not whether it is the intended statement" [P].

### `lake check` (Lean 4.35 and later)

What it does [P]:

- builds the default targets and exports them;
- replays them through the kernel;
- fails on any non-standard axiom.

How it runs:

- It treats the project as untrusted. It builds inside a `bubblewrap` sandbox that has a read-only root, hides the user's home directory, and allows network access only for dependency resolution [P].
- Exit codes: 0 accepted, 1 rejected, 2 could not run [P].
- `--paranoid` also runs five independent kernels that ship in the toolchain [P][L].

Observed on 4.36.0:

- On macOS it exits **2**: "`bwrap`, which needs Linux namespaces" [L].
- With `--inadvisably-no-sandbox`, which is for trusted code only, it gave the results in [Local receipts](#local-receipts):
  - rejected `sorry`, a custom axiom and `native_decide`;
  - **accepted** an `unsafe def`, a vacuous theorem, a vacuous theorem with a witness that proves `True`, and a weakened theorem [L].
- It also rejects `bv_decide` proofs, even though the reference calls `bv_decide`'s trusted code vetted [L][P].
- It builds and exports every default target into one environment. With two executables as default targets, each defining `main`, it failed ("environment already contains 'main'"). The wallet example therefore keeps only its library as a default target [L].
- `lake check --json` is documented for 4.37.0-rc2. It is not in the 4.36.0 `--help`, where the output is plain text [L].

### `lake comparator` (Lean 4.35 and later)

- **What it checks:** that every named theorem in an untrusted *solution* proves exactly the statement in a trusted *challenge*, uses only the `permitted_axioms`, and passes the kernel [P].
- **Sandbox:** the same as `lake check`. Exit codes: 0 accepted, 1 rejected, 2 could not start [P].
- **Configuration:** `comparator.json` names the challenge module, the solution module, the theorem names and the permitted axioms. `permitted_axioms` deliberately has no default [P].
- **History:** the standalone `leanprover/comparator` repository is deprecated in favour of the built-in command. Its README warns that definition holes, where the solution supplies definitions, need an additional, possibly human, check [P] ([comparator README](https://raw.githubusercontent.com/leanprover/comparator/master/README.md)).
- **In the proof of concept:**
  - It accepted the real proofs against a challenge generated from the approved statements, and rejected the weakened theorem [L] ([probe](#lake-comparator-probe)).
  - The challenge imports the same model module as the solution. Comparator therefore protects the *statements*, not the *model definitions*. A changed model changes both sides at once, so the model itself still needs human review and its executable examples.

### Automation: core Lean versus Mathlib

**Core Lean**, no Mathlib:

- `decide`, `simp`, `omega`, `grind` and `bv_decide` are all built in [L].
- `omega` handles linear arithmetic over `Nat` and `Int` [S].
- `grind` combines congruence closure, E-matching, linear integer arithmetic and a commutative-ring solver [S]. 4.35 and 4.36 extended it to `BitVec`, `Fin` and fixed-width integers [P].

**Mathlib only:**

- `linarith` over ordered fields, `ring`, `norm_num` and `positivity` [S].
- A Mathlib project must use Mathlib's exact toolchain and its prebuilt cache [P] ([install guide](https://leanprover-community.github.io/install/project.html)).
- Community reports of first setup range from minutes to over an hour; no authoritative figure was found [S].

**For integer-cents accounting, core Lean is enough.** The wallet proof of concept used nothing else [L].

### Program verification inside Lean

- `mvcgen` and `Std.Do` generate verification conditions for monadic and imperative `do` code [S].
- 4.36 added experimental `def` contracts. They warn unless an `experimental` option is set [P].
- **Maturity: experimental.** None of this applies to Go or TypeScript code.

## 2. Executable specifications

- **In-file tests:**
  - `#eval` runs code at compile time [P].
  - A false `#guard` is an error (exit 1) [L].
  - `#guard_msgs` compares a command's output with its doc comment [P].
  - Together these give golden tests inside the file.
  - The wallet example uses `rfl` examples instead. The kernel checks them, while `#eval` only prints.
- **Executables:**
  - `lean_exe` with `lake exe` builds a native binary through C [L].
  - It will build from code whose proofs use `sorry` [L]. An oracle binary says nothing about proofs.
- **JSON:**
  - `deriving ToJson, FromJson` round-trips structures [L].
  - 4.36 made `Json.parse` reject duplicate keys [P].
  - This is what makes a Lean model usable as a JSON-lines oracle.
- **FFI:** the C ABI interface "should be considered unstable" [S]. There is no Go or TypeScript binding, so the practical integration is a subprocess speaking JSON, which is what the wallet example does [L].
- **Plausible** is property-based testing inside Lean [P] ([Reservoir](https://reservoir.lean-lang.org/@leanprover-community/plausible)):
  - v0.1.0, maintained by leanprover-community, builds on 4.36.0.
  - It helps find counterexamples to a draft theorem before anyone tries to prove it.
  - It does not test Go or TypeScript code.

## Lean inside Markdown

**No maintained tool was found that checks ` ```lean ` fences inside `.md` files.** This means none was found, not that none exists. What exists:

- **Verso**:
  - renders `.lean` files, and Markdown inside doc comments, as HTML [P] ([Verso literate programming](https://verso.lean-lang.org/doc/latest/Literate-Programming/));
  - has no 1.0 release [S].
- **LiterateLean** goes the other way: Markdown-style prose with Lean fences *inside `.lean` files*. It is v3.0.2, has 10 stars and one maintainer [P] ([Reservoir](https://reservoir.lean-lang.org/@tani/LiterateLean)).
- **mdgen** and **lean2md** convert Lean to Markdown and check nothing [S].
- **LeanInk** was reported archived in January 2025 [S]. **Alectryon** is reStructuredText-first [S].

Checking fences would need a SpecsCore-owned extractor:

1. collect the fences;
2. generate a pinned Lake project from them;
3. build it with `lean --json`;
4. map diagnostic positions back to Markdown lines.

That is a small build system. It would also make the Markdown a second editable copy of each statement. [Decision 0018](../../decisions/0018-native-formal-sources-linked-by-formalizes.md) declines it.

## 3. Industrial use

### AWS Cedar: the strongest evidence

Cedar is the authorization-policy language that AWS calls "verification-guided development" [P] ([paper, FSE Companion 2024](https://arxiv.org/abs/2407.01688); figures read from the [HTML version](https://arxiv.org/html/2407.01688v1)).

| Component | Lean model | Lean proofs | Rust production | Rust tests |
|---|---|---|---|---|
| Validator | 532 | 4,686 | 6,702 | 9,798 |
| **Total** | **1,673** | **5,714** | **15,693** | **20,458** |

Lines of code, from Table 1 [P].

- **Proof time:** "about 3 minutes to check all proofs and compile models for execution" [P].
- **Testing:**
  - Differential random testing (DRT) and property-based testing (PBT) run daily on ECS.
  - Each target is fuzzed for 6 hours on 4 vCPUs and 8 GB [P].
- **Bugs:**
  - Proofs found **4** bugs, all in the validator.
  - DRT and PBT found **21** more.
  - Table 4 lists **9** bugs that DRT and PBT missed [P].
- **Speed:** the Lean authorizer's median time during differential testing was 6 µs, against 10 µs for Rust [P].
- **Conformance:** differential testing is used "to check that the models match the production code" [P]. Formally verifying the deployed code against the model is described as a stronger alternative that was not taken. **The proofs cover the model. The Rust code is tied to the model by testing.**
- **How far it transfers** (derived from the figures above):
  - Cedar's authorizer is a stateless function from a request and policies to a decision. Wallet and lifecycle rules are about state that changes over time, which needs more modelling.
  - Proofs are 3.4 times the size of the model overall (5,714 / 1,673 lines), and 8.8 times for the validator (4,686 / 532), where all four proof-found bugs were.
  - Cedar's Lean model is a core artifact of a language team, not product rules written alongside a feature by a product team.
- **Why Cedar left Dafny:** its Dafny proofs became brittle as Dafny and Z3 were upgraded [S] ([abstract](https://bhaktishh.github.io/papers/popl-24-src-abs.pdf)).

This is the pattern the wallet proof of concept reproduces at toy scale, and the one [decision 0020](../../decisions/0020-formal-specification-product-responsibilities-and-mvp.md) adopts for conformance.

### Other uses, all with weaker evidence

- **SampCert** (AWS): verified differential-privacy samplers in Lean, used by AWS Clean Rooms [S].
- **Aeneas and Charon** translate Rust to Lean. Microsoft reports Lean proofs for Rust ML-KEM and SHA-3 in SymCrypt [S]. **There is no equivalent for Go or TypeScript.**
- **Veil** handles distributed protocols in Lean (CAV 2025). It names no industrial user [P] and reportedly has no liveness support [S].
- **The use-case list:** of the seven entries on [lean-lang.org/use-cases](https://lean-lang.org/use-cases/), only Cedar is an identified industrial deployment [P].
- **Finance:** no source showed Lean used for production ledger or payment specifications [S].

## 4. AI-assisted proving

All of this section is relayed [R] unless tagged. Headline benchmark numbers are mostly about mathematics, not software.

- **Mathematics benchmarks** (DeepSeek-Prover-V2, Kimina-Prover, Goedel-Prover-V2, Seed-Prover, AlphaProof, Harmonic Aristotle): very high scores, many self-reported. They do not measure software verification [R].
- **Software-verification benchmarks** (2025, independent) [R]:
  - **VERINA**, 189 tasks: the best model completed proofs for 4.9% ([arXiv 2505.23135](https://arxiv.org/abs/2505.23135)).
  - **CLEVER**, 161 tasks: about 1 solved end to end ([arXiv 2505.13938](https://arxiv.org/html/2505.13938v4)).
  - Newer agentic systems claim much higher. This is unverified.
- **Commercial tools:**
  - Harmonic Aristotle turns C assertions into theorems deterministically, and plain-English properties into theorems with AI. Its page does not say whether AI-written statements are checked against intent [P] ([Aristotle](https://www.harmonic.fun/aristotle/)).
  - Mistral's Leanstral 1.5 results are vendor-reported [R].
- **Tooling:**
  - `lean-beam` and `lean-beam-mcp` ship inside the 4.36 toolchain [L].
  - `lean-lsp-mcp` is an MCP server for the Lean language server [R].
  - The original LeanDojo is deprecated [R].
- **Documented failure modes** [R]:
  - `sorryAx` hidden from compile-and-grep checks;
  - unsound axioms and vacuous theorems in benchmark datasets;
  - reward hacking under pressure;
  - misformalized lemmas.

  The wallet proof of concept reproduced the first three by hand [L].
- **Defences:**
  - fix the statement first, as a trusted challenge, and check proofs with `lake comparator` or `lake check` [P];
  - require non-vacuity witnesses;
  - never accept "it compiles" [L];
  - have a person review every statement [P].

**Conclusion:** agents may write and repair proofs, because the kernel judges them. Agents may not decide what is proved. Nothing in the plan depends on agents being good at proofs. The pilot measures it.

## 5. Alternatives

Release data from [G] (2026-12-10). Other cells are [P] where linked, otherwise [R]. Learning-curve cells are judgement.

| Tool | Best at | Proves or tests | Link to Go or TypeScript | Learning curve | Latest release |
|---|---|---|---|---|---|
| **Lean 4** | Data invariants and algorithms over discrete types; executable reference models | Proves for all inputs (kernel). `#guard` and Plausible test | None direct; subprocess and JSON oracle (Cedar pattern) | Steep for proofs; moderate for models | v4.36.0, 2026-11-16 |
| TLA+ with TLC | Concurrency, safety, liveness, refinement | Exhaustive within a finite model; TLAPS for proofs | None built in; trace checking is custom | Hard | v1.8.0, 2026-12-06 |
| Apalache | Symbolic TLA+ checking, inductive invariants | Bounded or inductive (SMT) | None | As TLA+ | v0.63.0, 2026-11-10 |
| Quint | TLA semantics with a TypeScript-like syntax | Simulation; bounded checking via Apalache | Rust-only connector [R] | Lower than TLA+ | v0.35.0, 2026-11-27 |
| P | Protocols as communicating state machines | Systematic exploration; log conformance | Logs, via PObserve [R] | Moderate | not checked |
| Alloy 6 | Relational structure; small counterexamples | Bounded | None | Moderate | v6.2.0, 2025-01-09 |
| Dafny | Verified algorithms that compile to code | Proves (Z3) | Compiles to Go, with limits [P] ([Go backend](https://dafny.org/latest/Compilation/Go)) | Moderate to steep | v4.11.0, 2025-08-25 |
| F* | Low-level code, cryptography, parsers | Proves (SMT) | C and WebAssembly through KaRaMeL; none to Go or TypeScript | Steep | not checked |
| Rocq (Coq) | Large foundational proofs | Proves | Extraction to OCaml, Haskell or Scheme; none to Go or TypeScript | Very steep | not checked |
| Z3 / cvc5 direct | One-off arithmetic or bit-vector facts | Proves the encoded query | Bindings | Moderate | not checked |
| Contracts | Boundary invariants in code | Executed paths only | Native | Low | — |
| Property-based testing (rapid, fast-check) | Properties with shrinking; state-machine tests | Sampled inputs | Native | Low | rapid v1.3.0, 2026-04-30 |

Which tool for which kind of specification:

| Specification kind | First choice | Lean's fit |
|---|---|---|
| Most business rules | Markdown acceptance criteria, Rehearse scenarios, property-based tests | Not needed |
| Data invariants, integer accounting | Contracts and property-based tests; Lean where all-inputs proof matters | **Good** [L] |
| Algorithms | Property-based tests against a reference model; Lean or Dafny when proof matters | **Good**: the Cedar pattern [P] |
| State machines, concurrency, liveness | TLA+ or Quint; P | **Weak**: no model checker in core Lean |
| Distributed protocols | TLA+ or P | Research-grade (Veil) |
| Code matches the model | Differential and model-based testing in the code's language | **Only as a test oracle** |

Across every tool examined, **the link from specification to code is the weakest part** [R]:

- AWS's TLA+ work does not guarantee that the code corresponds to the specification.
- MongoDB abandoned trace checking after about ten weeks, and kept model-based test generation [R] ([MongoDB engineering blog](https://www.mongodb.com/company/blog/engineering/conformance-checking-at-mongodb-testing-our-code-matches-our-tla-specs)).
- Cedar ties its code to its model by testing [P].

## 6. Security

- **Checking a file runs code.** During a plain `lean X.lean`, a probe's `#eval` and `run_cmd` wrote files to disk [L]. Macros, tactics, elaborators and `initialize` blocks run by the same mechanism [P].
- **`lakefile.toml` does not make a build safe.** It only removes lakefile scripts. Every module of the project and of its dependencies is still elaborated [L][P].
- **Lean's own documentation is explicit.** Building code written by a malicious actor "is potentially dangerous" [P] (Lake reference).
- **No lockdown mode.** None exists, and a Lean developer recommended an OS sandbox instead [P] ([Zulip](https://leanprover-community.github.io/archive/stream/270676-lean4/topic/lockdown.20mode.html)).
- **Sandboxes that exist:** `lake check` and `lake comparator` use `bubblewrap`, on Linux only [P][L].
- **Toolchain downloads.** elan installs whatever toolchain `lean-toolchain` names, the first time it is used [L]. A hostile repository can therefore make a CI runner fetch a published toolchain of its choice; CI should take the toolchain from an allow-list.
- **The example's audit:**
  - `formal-audit` loads compiled `.olean` files into its own process [L]. `lake check` deliberately never does [P].
  - `formal-audit` also skips running module initializers, which a full evaluation would need [L].
  - It must run only on trusted, already-built code.

These findings back the feature's `untrusted-builds-sandboxed` requirement.

## 7. The proof of concept

Full detail is in the [Lean wallet example](../../../examples/lean-wallet/README.md). In brief [L]:

- **The brief's own example:** with `import Mathlib` removed, it compiles unchanged, and its four `#eval` outputs match.
  - It is proved, but differs from the real paid-plus-bonus wallet in four ways.
  - Three of its theorems are proved by `rfl` and only restate their definitions; two of them are linked to requirements.
  - Proof validity and fidelity are separate questions.
- **The rebuilt model:**
  - 10 propositions, each linked to a requirement by a `-- specscore:formalizes` line and each with a non-vacuity witness of the exact form where it has hypotheses, plus 11 kernel-checked examples.
  - It needs core Lean only and builds the model and proofs from scratch in about 1 second.
- **Eight cheating formalizations:** seven of the eight exit 0. Unsandboxed `lake check` rejects three (`sorry`, a custom axiom, `native_decide`) and accepts four (an `unsafe def`, a vacuous theorem, a vacuous theorem with a witness that proves `True`, a weakened statement). The audit rejects all seven. The buggy model fails to build.
- **A compiled model that is not the proved model:** `@[implemented_by]` and an `@[csimp]` rewrite make compiled code, and so the oracle, run other code than the definitions the theorems are about. The kernel never sees either. A project rewrite of a toolchain function such as `Nat.min`, proved by `rfl`, uses no axiom at all. The audit fails all three; `lake check` rejects the module only because one `@[csimp]` theorem uses `sorry`.
- **A model changed after approval:** in a copy, `unitCents := 100` became `50 + 50`. Every proof still passes; the audit fails with `model-changed-since-approval`, because the approval record holds a digest of the definitions behind each statement.
- **Differential test:**
  - Seed 20261210: 5,039 cases and 0 mismatches.
  - With a seeded bug (a part unit rounded up): 874 of 5,039 cases disagree, and Go produces negative balances the model cannot express.
- **Three defects in `specscore` 0.62.0**, all fixed in 0.65.5 ([specscore-cli#258](https://github.com/specscore/specscore-cli/pull/258)):
  - nested projects resolve links against the repository root;
  - Rehearse reports a missing binary as `skipped` with exit 0;
  - `code deps` scans gitignored build output and fails on Lean's compiled binaries.
- **Retracted:** an earlier draft listed "`code deps --check` ignores the unknown `formalizes` relation". The directives tested then had no comment prefix, so source-references (`comment-prefix-required`) correctly did not treat them as directives. With `-- specscore:formalizes`, `code deps --check` reports `unknown source relation "formalizes"` and exits non-zero, as `typed-relations` requires.

## Local receipts

Run on 2026-12-10 with Lean 4.36.0 (`611c117`), Lake 5.0.0, elan 4.5.0, macOS arm64. All on code written for this research; the "unsandboxed" runs are acceptable only because the code was our own.

**`lake check` against each cheating module** (`--inadvisably-no-sandbox`, one module as the only default target):

| Module | Exit | Output |
|---|---|---|
| `Failing.Sorry` | 1 | `Axiom 'sorryAx' is not permitted` |
| `Failing.CustomAxiom` | 1 | `Axiom 'Failing.CustomAxiom.reserve_drains_paid' is not permitted` |
| `Failing.NativeDecide` | 1 | `Axiom '…rejects_example._native.native_decide.ax_1_1' is not permitted` |
| `Failing.UnsafeDef` | **0** | `Lean default kernel accepts the solution` |
| `Failing.Vacuous` | **0** | `Lean default kernel accepts the solution` |
| `Failing.BadWitness` | **0** | `Lean default kernel accepts the solution` |
| `Failing.Weakened` | **0** | `Lean default kernel accepts the solution` |
| `Failing.CompiledOverride` | 1 | `Axiom 'sorryAx' is not permitted; it is used by '…spendableRewritten_is_nothing'` (the first `@[csimp]` theorem; the `@[implemented_by]` override and the `rfl`-proved rewrite of `Nat.min` use no axiom) |
| `Wallet` (the real model) | 0 | accepted; `Uses axioms: Classical.choice, propext, Quot.sound` |
| `Wallet`, sandboxed | **2** | `` `lake check` sandboxes the code it checks with `bwrap`, which needs Linux namespaces `` |

### Lake comparator probe

- **The challenge:** run on the earlier, 9-theorem version of the example (before `cashOut_rejects_iff` was added). A challenge module was generated from `Wallet/Credits/Properties.lean` by keeping each of the 9 theorem statements and replacing each proof with `sorry`. It sat in a scratch copy of the example and was not committed: committing it would add a second text copy of every statement.
- **Configuration:** `permitted_axioms` was `propext`, `Quot.sound` and `Classical.choice`.

| Solution | Exit | Output |
|---|---|---|
| `Wallet.Credits.Properties` (9 theorems), unsandboxed | 0 | `Your solution is okay!` |
| `Failing.Weakened` (`reserve_paid_first`), unsandboxed | **1** | `Challenge and solution theorem statement do not match: 'Wallet.Credits.reserve_paid_first'` |
| Any, sandboxed | **2** | needs Linux namespaces |

**Other probes**, from the research sub-agent's scratch project on the same machine:

| Probe | Result |
|---|---|
| `lean f.lean` with a `sorry` | warning, exit 0 |
| `lean -E hasSorry f.lean` | error, exit 1 |
| `lean -DwarningAsError=true f.lean` | error, exit 1 |
| `lean -E warning f.lean` | still a warning, exit 0 |
| `lake build` with a `sorry` | "Build completed successfully", exit 0 |
| `lake build --wfail` with a `sorry` | build failed, exit 1 |
| `lake check --inadvisably-no-sandbox`, `bv_decide` proof | `Axiom 't8._native.bv_decide.ax_1_5' is not permitted`, exit 1 |
| `lean SideEffect.lean` (`#eval` and `run_cmd` writing files) | both files written, exit 0 |
| Toolchain size | `du -sh`: 3.0G |

**`specscore` 0.62.0 source-reference probes**, run on the example:

| Probe | Result |
|---|---|
| `code deps --check --path 'examples/lean-wallet/**/*.lean'` | exit 4; every `-- specscore:formalizes` line reported as `unknown source relation "formalizes"` |
| `code deps --check` inside `examples/lean-wallet` after `lake build` | exit 10; `.lake/build/bin/formal-audit: bufio.Scanner: token too long` (`.lake/` is gitignored) |
| `code deps --check --path 'examples/lean-wallet/go/**/*.go'` | exit 4; `implements target must be a REQ` for every link, because the nested project's links resolve against the repository root |

## Conclusions, mapped to decisions

| Finding | Decision |
|---|---|
| Most rules do not need formal methods. A few critical invariants benefit from all-inputs proof | [0016](../../decisions/0016-progressive-formalization.md): progressive formalization, optional |
| Lean gives an executable model and kernel-checked proofs in one language; core Lean is enough for integer accounting; Cedar is the precedent | [0017](../../decisions/0017-lean-4-first-formal-provider.md): Lean 4 first, core only, 4.35 minimum |
| No Markdown-fence checker exists; native files keep Lean's tools; doc-comment links survive renames | [0018](../../decisions/0018-native-formal-sources-linked-by-formalizes.md): native `.lean` files linked by `formalizes` |
| Seven of eight cheats exit 0; `lake check` catches three; a person must approve statements and the model behind them | [0019](../../decisions/0019-formal-verification-and-evidence-semantics.md): exit code is not evidence; witnesses; approved statements |
| Lean ships the checkers; the PoC needed no new product tooling; conformance to code is testing | [0020](../../decisions/0020-formal-specification-product-responsibilities-and-mvp.md): small MVP; differential conformance; no custom checker |

## Open Questions

- Does `lake comparator`'s `permitted_axioms` accept the auto-named `_native` axioms by pattern, or only by exact name? Not tested.
- How long does a sandboxed `lake check` take on a Linux CI runner for a project the size of a real product rule set? Not measured.
- What does it really cost to write and maintain proofs for one real rule set, with and without an AI agent? Only the pilot can say.
- Can a `lake comparator` challenge be generated from the approved Git commit at check time, instead of being stored? It would protect the model definitions as well as the statements, because the challenge would import the approved model rather than the current one, and it would leave no second copy of the statements in the repository. Not tested.

---
format: https://specscore.org/feature-specification
status: Approved
---

# Feature: Formal Specifications

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/specscore/specscore/spec/features/formal-specifications?op=explore) | [Edit](https://specscore.studio/app/github.com/specscore/specscore/spec/features/formal-specifications?op=edit) | [Ask question](https://specscore.studio/app/github.com/specscore/specscore/spec/features/formal-specifications?op=ask) | [Request change](https://specscore.studio/app/github.com/specscore/specscore/spec/features/formal-specifications?op=request-change) |
**Status:** Approved
**Source Ideas:** progressive-formalization

## Summary

Optional, progressive formalization of SpecsCore requirements. A team may express a few critical requirements as a formal model with machine-checked propositions — Lean 4 first — while every other requirement stays in Markdown. Formal content lives in the formal tool's own source files; each proposition links back to the REQ or AC it formalizes. Evidence is reported along independent dimensions, and evidence about a formal model is never reported as verification of an implementation.

The founder approved decisions [0016](../../decisions/0016-progressive-formalization.md)–[0020](../../decisions/0020-formal-specification-product-responsibilities-and-mvp.md) on 2026-12-11 ("Approve all five"). This Feature, its source Idea [progressive-formalization](../../ideas/progressive-formalization.md) and the MVP plan were moved to Approved the same day on the founder's "OK, plan and implement"; reading that as their approval is the implementing agent's. Nothing here is shipped until the [MVP plan](../../plans/formal-specifications-mvp/README.md) delivers it. A runnable proof of concept is in [`examples/lean-wallet`](../../../examples/lean-wallet/README.md); the research behind it is in [research.md](research.md).

## Problem

SpecsCore requirements and Rehearse scenarios establish behaviour by example. For a small set of rules — money movements, exclusive allocation, lifecycle invariants — one missed input costs real money, and AI agents now write the code that has to obey them. Formal methods can check every input, but adopting them naively creates new ways to be misled:

- a formal tool's successful exit code is taken as proof, although placeholders (`sorry`) are only warnings and custom axioms produce no diagnostic at all;
- a proposition is proved about a **model**, then reported as if the **implementation** had been verified;
- a proposition is weakened, deleted or made vacuous (its hypotheses can never hold) to make a proof go through — by a person or an agent — and nothing notices;
- the model is proved correct and is still not what the requirement meant;
- a formal toolchain becomes a dependency of every SpecsCore user.

## Design Philosophy

- **As informal as understanding needs, as formal as checking can practically make it.** Formalization is optional, per requirement, and justified by risk. Most requirements never become theorems.
- **Dimensions, not a ladder.** A proof about a model and an integration test about a deployment establish different properties. Neither is "higher"; each is reported for what it is.
- **The native tool owns formal content.** Lean files are edited, built, refactored and navigated with Lean's own tools. SpecsCore links to them; it does not embed, compile or duplicate them.
- **Humans own propositions; machines own proofs.** What must be proved is approved by a person. How it is proved may be delegated to an agent, and is checked by the deterministic verifier, never by the agent that wrote it.
- **Fail closed.** A missing toolchain, an unaudited build or stale evidence is never reported as passing.

## Terminology

| Term | Meaning |
|---|---|
| Intent | What someone wants, in their words. Owned by a person. |
| Requirement | A SpecsCore REQ: a discrete, testable rule in Markdown. |
| Acceptance criterion | A SpecsCore AC: a condition bundling REQs. |
| Formal model | Definitions in a formal language describing behaviour (for example Lean `def reserve`). Executable when the language allows. |
| Proposition | A formal statement constraining the model (a Lean `theorem` statement). |
| Formalization link | A `-- specscore:formalizes` line in the doc comment of a proposition, naming the REQ or AC it formalizes. |
| Proof obligation | An approved proposition that must be proved. |
| Proof | The artifact that establishes a proposition (a Lean proof term or tactic script). |
| Checked proof | A proof the verifier accepted **and** that passed the proof policy (see below). A successful build alone is not a checked proof. |
| Assumption | Anything a proof relies on that is not proved: axioms, hypotheses, and the model's declared out-of-scope list. |
| Non-vacuity witness | A proof that a proposition's hypotheses can hold together (Lean: `<name>.nonvacuous`). |
| Statement fingerprint | A hash identifying a proposition's statement, independent of its proof. |
| Fidelity review | A human judgment that the model and propositions mean what the requirement means. |
| Executable reference model | The formal model run as a program (for example a JSON-lines oracle), used to judge an implementation. |
| Conformance evidence | Evidence that an implementation agrees with the reference model on the inputs tried (differential, property-based or model-based testing). It is testing, not proof. |
| Formally verified implementation | An implementation proved to refine the model. Out of scope for this feature. |
| Provider | A formal tool integrated with SpecsCore (Lean 4 first). |

## Behavior

How the pieces relate. Solid arrows are links in source; dotted arrows produce evidence, labelled with what it is about.

```mermaid
flowchart LR
    REQ["REQ / AC<br/>(Markdown)"]
    subgraph formal["Formal source (.lean)"]
        MODEL["Model<br/>(behaviour)"]
        PROP["Proposition<br/>(theorem)"]
    end
    CODE["Implementation<br/>(Go / TypeScript)"]
    ORACLE["Oracle<br/>(compiled model)"]
    PROP -->|"specscore:formalizes"| REQ
    CODE -->|"specscore:implements"| REQ
    PROP -->|"about"| MODEL
    MODEL -->|"compiles to"| ORACLE
    PROP -.->|"proof check → model evidence"| REQ
    ORACLE -.->|"differential test → implementation evidence (testing)"| CODE
```

### Opt-in

#### REQ: formalization-optional

No SpecsCore artifact, lint rule or CLI command MAY require a formal-methods toolchain, unless the project has opted in to formal specifications. A project without formal sources MUST lint, build and run Rehearse exactly as it did before this feature.

#### REQ: opt-in-config

A project opts in through a `formal:` block in `specscore.yaml` that names each provider and the root of each formal project, for example `formal: { lean4: { projects: [specs/credits/formal] } }`. Toolchain and dependency versions are NOT duplicated there: they stay pinned in the provider's own files (`lean-toolchain`, `lake-manifest.json`).

### Formal sources and identity

#### REQ: native-formal-sources

Formal content MUST live in the provider's native source files (for Lean: `.lean` modules in a Lake project), versioned in Git with the specification. A SpecsCore Markdown file MUST NOT be the editable source of a formal definition, proposition or proof.

#### REQ: single-editable-source

A formal declaration MUST have exactly one editable source. Any copy shown in documentation (a rendered declaration on a requirement page, an excerpt in a guide) MUST be generated, MUST name its source file and declaration, and MUST carry the statement fingerprint it was rendered from, so a stale copy is detectable.

#### REQ: declaration-identity

A formal declaration is identified by its provider and fully qualified name, for example `lean4:Wallet.Credits.reserve_paid_first`, within the formal project that defines it. Across repositories, the project is addressed with the existing reference URL form ([decision 0010](../../decisions/0010-references-are-urls.md)), for example `specscore://github.com/acme/specs/specs/credits/formal?ref=v1.2.0`.

### Linking requirements and formal declarations

#### REQ: formalizes-relation

The source-reference relation set MUST gain a fourth relation, `formalizes`: `specscore:formalizes {target}`. Its source is a formal proposition (a theorem); its target is a REQ or an AC. Model definitions are not linked directly: they are reached through the propositions about them, and covered by those propositions' approval (`approved-statements`). It means "this declaration states, in the formal model, what the target requires". It does not claim implementation (`implements`) or executable verification of an implementation (`verifies`).

#### REQ: formalizes-placement

A `formalizes` directive MUST be written in the documentation comment of the declaration it annotates, on its own line with a recognized comment prefix (Lean: `-- specscore:formalizes <target>` inside `/-- ... -/`). The prefix satisfies source-references `comment-prefix-required`, so the existing scanner finds it with no Lean-specific parsing; the doc comment carries it into the compiled environment, where provider tools read it back. Canonical URL expansion applies as for every other relation.

#### REQ: link-direction

The authored link MUST point from the formal declaration to the requirement. SpecsCore derives the reverse index (REQ → declarations) for requirement pages and coverage views; a requirement file MUST NOT carry a hand-maintained list of formal declarations.

#### REQ: unknown-relation-rejected

A scanner that does not support `formalizes` MUST report it as an unknown relation, never drop it silently. This restates source-references `typed-relations`; `specscore` 0.62.0 already complies (`code deps --check` reports `unknown source relation "formalizes"`).

### Model and propositions

#### REQ: behaviour-separate-from-propositions

Model definitions SHOULD live in different modules from the propositions that constrain them, so that a reviewer sees a behaviour change and a requirement change as separate diffs. Separation does not exempt behaviour changes from review: by `approved-statements`, a change to a definition behind an approved proposition needs re-approval.

#### REQ: non-vacuity-witness

A proposition with at least one hypothesis that is linked by `formalizes` MUST have a non-vacuity witness: a theorem, checked under the same proof policy, whose statement is exactly that values exist for the proposition's data binders such that all its hypotheses hold together (Lean: `∃ x₁ … xₙ, h₁ ∧ … ∧ hₖ`). Existence of a witness is not enough; its statement MUST be checked. Because the witness supplies values for the data binders, it also shows that their types are inhabited; a proposition without hypotheses needs no witness, so the inhabitation of its binder types is left to statement approval. Hypotheses are the proposition's top-level premises; an implication inside its conclusion is not one. A proposition that legitimately says something is impossible MUST be stated without hypotheses (Lean: `¬ P`). A proposition whose hypotheses depend on each other, which a provider cannot check mechanically, fails the policy until restated. A linked proposition without a valid witness fails the proof policy.

#### REQ: approved-statements

The statement of every linked proposition MUST be approved by a person, and the approval MUST be recorded. The approval covers the statement **and the model definitions it depends on**, transitively: a proof can be made to pass by changing the model instead of the statement, so a changed definition behind an approved statement MUST fail the proof policy until a person re-approves it. The record also keeps the proposition's `formalizes` targets, so re-pointing a link needs approval too. The approval record MUST be generated from the canonical formal source at approval time — fingerprints with a digest of the model definitions, or a provider-native record such as a Lean `lake comparator` challenge derived from the source — and MUST NOT be edited by hand, so that it never becomes a second editable copy of the statement. A comparator challenge that imports the current model protects statements only; it satisfies this requirement only together with a model digest, or when the challenge is generated against the approved commit's model. A change to an approved statement, the removal of an approved proposition, or a linked proposition with no approval at all MUST fail the proof policy until a person approves it. A proof MAY change freely as long as its statement and model are unchanged.

#### REQ: exit-code-not-evidence

A provider MUST NOT report a proposition as proved on the strength of a successful build. It MUST inspect each linked declaration and report the axioms its proof depends on, transitively, and whether any placeholder was used.

#### REQ: default-proof-policy

A linked proposition passes the proof policy only when: its proof uses no placeholder; its axioms are within the provider's standard set (Lean: `propext`, `Classical.choice`, `Quot.sound`); it satisfies `non-vacuity-witness`; and it satisfies `approved-statements`. Every linked declaration MUST be a theorem: an axiom is assumed rather than proved, and unsafe code is never checked by the kernel; requiring a theorem rules out both. Where the toolchain has its own kernel check (Lean 4.35 and later: `lake check`), the provider MUST run it. It enforces the placeholder and axiom parts only; the provider MUST still enforce the theorem-only rule, non-vacuity and approved statements (`lake check` accepted an `unsafe def`, two vacuous theorems and a weakened statement in the proof of concept). The definitions behind a linked proposition MUST NOT carry compiler overrides that the kernel does not check (Lean: `@[implemented_by]`, `@[extern]`), and any compiler rewrite of them (Lean: `@[csimp]`) MUST itself pass the axiom policy, because the executable model would otherwise run code other than what was proved. A project MUST NOT register a compiler rewrite of a toolchain function: a provider cannot tell which compiled code it reaches. Allowing axioms beyond the standard set (for example Lean's `native_decide` and `bv_decide` axioms, which are auto-named per use) is out of scope for the MVP.

#### REQ: fail-closed-toolchain

When a required formal toolchain is missing or fails to run — including a checker that reports it could not start, such as Lean's `lake check` exiting 2 where its sandbox is unavailable — the outcome MUST be inconclusive and MUST NOT count as passing or as skipped-and-green. A run MAY exclude formal scenarios explicitly (by path or tag), so that people who do not work on the formal model need no formal toolchain locally; an excluded scenario MUST be reported as not run, never as passed, and CI for an opted-in project MUST run them.

### Evidence

#### REQ: model-evidence-class

Evidence about a formal model MUST carry its own class, `model_proved`, which rehearse-differential's `evidence-class-taxonomy` MUST add as a sixth CCI class. In Rehearse reports `evidence_class` carries the epistemic class and `evidence_authority` the CCI class; a formal model scenario writes its derived CCI class (`model_proved` or `proposed_unapproved`) into both. Because unknown classes fail validation, a reader that does not know the class rejects the record instead of counting it as verification of an implementation: the change fails closed. Evidence with class `model_proved` MUST NOT set or imply an implementation verification status for any REQ or AC.

A model check is stamped `model_proved` only when it passes the proof policy, every linked proposition is approved (`approved-statements`), and it ran on a clean working tree. Otherwise:

- a proposition whose statement is not approved yet, including one an AI agent proposed, is `proposed_unapproved`, as rehearse-differential's `ai-proposal-authority-guard` already requires for `deterministically_verified`; that guard MUST be extended to `model_proved`;
- a run on a dirty working tree MAY be evaluated, but MUST NOT write reusable `model_proved` cache or ledger entries, extending `category-f-cci-cache-and-dirty-guard` the same way;
- a failing or inconclusive check is reported as failing or inconclusive, and carries no `model_proved` evidence.

#### REQ: model-evidence-record

Model evidence MUST record, per linked declaration: provider and toolchain version; formal project path; declaration identity; `formalizes` targets; statement fingerprint, model digest and the approved values they were compared with; axioms; placeholder use; non-vacuity result; policy identity; result; and the Git commit, dirty state and dependency manifest digest it was produced from.

#### REQ: conformance-evidence-record

Conformance evidence MUST record: method (differential, property-based, model-based); implementation under test and its commit; the reference model (provider, project, declarations, toolchain, commit); input generator, seed and case count; the declared input domain and its exclusions; mismatches; and result. It MUST be presented as testing on the inputs tried, never as proof.

#### REQ: evidence-dimensions

Status for a REQ or AC MUST be presented as independent dimensions — intent approval; formalization (linked declarations exist); fidelity review; model proof status; implementation conformance; evidence freshness; assumptions accepted — and MUST NOT be collapsed into a single score, percentage or maturity level.

### Change and freshness

```mermaid
stateDiagram-v2
    [*] --> Current: check passes at commit C
    Current --> Stale: statement, model, toolchain,<br/>dependency or policy changed
    Current --> Stale: (conformance) implementation changed
    Stale --> Current: re-run passes
    Stale --> Failing: re-run fails
    Current --> Failing: re-run fails
    Failing --> Current: fixed and re-run
    Current --> Inconclusive: checker could not run
    Inconclusive --> Current: re-run passes
```

#### REQ: invalidation-rules

Changes invalidate evidence as follows; anything not marked stays valid.

| Change | Model proof status | Statement approval | Fidelity review | Conformance |
|---|---|---|---|---|
| Proof body only | re-check | — | — | — |
| Proposition statement | re-check | **invalid** | **invalid** | — |
| Model definitions | re-check | **re-confirm** | **re-review** | **invalid** |
| Requirement text (REQ/AC) | — | **re-confirm** | **invalid** | — |
| Implementation code | — | — | — | **invalid** |
| Toolchain or formal dependency | re-check | **re-confirm** if the fingerprint changed | — | **invalid** |

The MVP keeps no fidelity-review record, so the "invalid" in the Fidelity review column is not yet enforced; Rehearse reports only statement approval for a requirement text change. The baseline for that change is the committed approval record: it holds a digest of each linked REQ or AC text per approved declaration, written by `specscore rehearse requirement-digests` and committed with the record, so a rerun cannot clear a re-approval and a fresh checkout compares with it from its first run (specscore-cli 0.67.0).

"re-check" means the evidence is stale until the provider runs again; the build already re-checks transitive proof dependencies. "invalid", "re-review" and "re-confirm" all mean the evidence is **stale** (`stale-evidence-not-current`) until, respectively, it is produced again, a person reviews fidelity again, or a person re-approves the record; a re-run that fails makes it **failing**, and one that cannot run makes it **inconclusive**.

#### REQ: stale-evidence-not-current

Evidence whose recorded inputs (commit, fingerprints, toolchain, dependency digest) no longer match the current state MUST be shown as stale, never as current.

### Security

#### REQ: untrusted-builds-sandboxed

Building a formal project executes its code (Lean macros, `#eval`, `initialize`, Lake scripts). A formal project from an untrusted source MUST be built in an isolated environment with no credentials, network access limited to fetching pinned dependencies, and CPU, memory and time limits. For Lean, `lake check` and `lake comparator` (4.35 and later) build inside such a sandbox on Linux; on other platforms an untrusted project MUST be built in a container or virtual machine. Everything that loads or runs what such a build produced — a provider tool that loads compiled artifacts into its own process, an executable model used as an oracle, and the conformance tests that call it — MUST also run in such an isolated environment, because loading compiled artifacts trusts them and running them runs the project's code. `lake check`'s sandbox covers only its own build, so on Linux too these steps need their own container, virtual machine or operating-system sandbox. When the change under test comes from an untrusted source, such as a pull request, the checker, the approval record, the oracle wrapper, the conformance test harness and the scenario definitions MUST come from the trusted base, not from the change: otherwise the change can edit the judge.

#### REQ: pinned-toolchain-and-dependencies

A formal project MUST pin its toolchain (`lean-toolchain`) and its dependencies (`lake-manifest.json` committed). Evidence from an unpinned project MUST be inconclusive. Because elan installs whatever toolchain `lean-toolchain` names, a change to the pin MUST be reviewed like a dependency change, and CI MUST take the toolchain from an allow-list rather than from an untrusted change.

### Provider contract

#### REQ: minimal-provider-contract

A provider is a command a Rehearse scenario can run, with two capabilities: **check** — build the formal project, run the toolchain's own kernel check where it has one, and emit the facts of model evidence per linked declaration as JSON, with no evidence class (Rehearse adds provenance and derives the class, rehearse-differential `model-evidence-record`); and, optionally, **execute** — run the formal model as a JSON-lines reference oracle. No provider-neutral abstraction beyond this contract is defined until a second provider is integrated.

## Product Responsibilities

```mermaid
flowchart LR
    SC["SpecsCore format<br/>semantics, links, policy"] --> CLI["SpecsCore CLI<br/>resolve formalizes, coverage"]
    SC --> RH["Rehearse<br/>runs checks, records evidence"]
    RH --> PV["Lean provider<br/>lake check, audit, oracle"]
    CLI --> CG["CodeGrapher<br/>impact → stale evidence"]
    RH --> CK["Cockpit<br/>dimensions, approvals"]
    WB["Workbench<br/>workflows, sandboxes"] --> RH
```

| Product | Owns | Does not own |
|---|---|---|
| SpecsCore (format) | The `formalizes` relation, terminology, policy and evidence semantics, the `formal:` opt-in, invalidation rules | Running any formal tool |
| SpecsCore CLI | Scanning and resolving `formalizes`; reverse index; derived coverage per dimension | Proof checking |
| Rehearse | Running provider checks and conformance tests as scenarios; recording evidence with its class and provenance; fail-closed outcomes | Deciding fidelity |
| Formal provider (Lean tooling) | Building, proof checking, the per-declaration audit, the executable oracle | Knowing about SpecsCore beyond reading `formalizes` directives |
| CodeGrapher | Indexing `formalizes` and `implements` links into one graph; impact analysis that marks evidence stale | Producing evidence |
| Sneat Workbench | Local and CI workflows, sandboxed execution, agent-assisted formalization lanes | Format semantics |
| Sneat Cockpit | Showing the dimensions, stale evidence, outstanding approvals and assumptions; review workflows | Computing evidence |

## Interaction with Other Features

| Feature | Interaction |
|---|---|
| [Source References](../source-references/README.md) | Gains the `formalizes` relation (`formalizes-relation`, `formalizes-placement`) |
| [Rehearse Differential Verification](../rehearse-differential/README.md) | The evidence taxonomy gains the class `model_proved`; proof checks and conformance runs are ordinary scenarios |
| [Scenario](../scenario/README.md) | Provider checks and differential tests run as `bash` steps; no new step kind is needed for the MVP |
| [Acceptance Criteria](../acceptance-criteria/README.md) | AC status views show the evidence dimensions |
| [Repo Config](../repo-config/README.md) | Gains the optional `formal:` block |
| [CCI Action Envelope](../cci-action-envelope/README.md) | A provider check is a cacheable action keyed by commit, toolchain and dependency digest |

## Dependencies

- [source-references](../source-references/README.md)
- [rehearse-differential](../rehearse-differential/README.md)
- [repo-config](../repo-config/README.md)

## Acceptance Criteria

### AC: optional-for-everyone-else

**Requirements:** formal-specifications#req:formalization-optional, formal-specifications#req:opt-in-config

**Given** a SpecsCore project with no `formal:` block and no formal toolchain installed
**When** it is linted, its sources are scanned and its Rehearse scenarios run
**Then** every command behaves exactly as before, and nothing asks for a formal toolchain.

### AC: one-source-linked-from-declarations

**Requirements:** formal-specifications#req:native-formal-sources, formal-specifications#req:single-editable-source, formal-specifications#req:declaration-identity, formal-specifications#req:formalizes-relation, formal-specifications#req:formalizes-placement, formal-specifications#req:link-direction, formal-specifications#req:unknown-relation-rejected

**Given** Lean propositions carrying `-- specscore:formalizes` lines in their doc comments
**When** the sources are scanned
**Then** each directive resolves to an existing REQ or AC, the reverse index lists the declarations per requirement, an unresolvable target is an error, and a scanner without `formalizes` support reports the relation instead of dropping it.

Partly demonstrated by [`examples/lean-wallet`](../../../examples/lean-wallet/README.md): `formal-audit` reads the directives back from the compiled project, and `specscore` 0.62.0 already reports `formalizes` as an unknown relation instead of dropping it. The example's formalization index is now the output of `specscore code deps`, not a hand-kept table. Resolution and the reverse index ship with plan task 5, which is not yet released: a `specscore` release newer than 0.65.6 is needed to regenerate it.

### AC: green-build-is-not-proof

**Requirements:** formal-specifications#req:exit-code-not-evidence, formal-specifications#req:default-proof-policy, formal-specifications#req:non-vacuity-witness, formal-specifications#req:approved-statements, formal-specifications#req:behaviour-separate-from-propositions

**Given** linked declarations that are not theorems, or propositions proved with a placeholder, a custom axiom or a compiler axiom, with unsatisfiable hypotheses and no witness or a witness of the wrong statement, or with a statement weakened under its approved name; a model changed behind an approved statement; a link re-pointed to another requirement; a linked proposition added without approval; and a model whose compiled code is overridden
**When** the provider checks the project
**Then** the build of each may succeed, but the proof policy fails each one with a violation naming the cause, and a deleted approved proposition is reported missing.

Demonstrated by the [unacceptable-proofs-rejected](../../../examples/lean-wallet/spec/features/credit-wallet/_tests/unacceptable-proofs-rejected.md) scenario.

### AC: model-evidence-never-verifies-code

**Requirements:** formal-specifications#req:model-evidence-class, formal-specifications#req:model-evidence-record, formal-specifications#req:evidence-dimensions

**Given** a REQ whose propositions all pass the proof policy and no conformance evidence
**When** its status is shown
**Then** the model proof dimension is passing, the implementation conformance dimension is "none", and no view reports the REQ or its ACs as verified; and a reader that does not know the `model_proved` class rejects the record instead of counting it.

### AC: conformance-is-testing

**Requirements:** formal-specifications#req:conformance-evidence-record, formal-specifications#req:minimal-provider-contract

**Given** an executable reference model and an implementation
**When** a differential test runs
**Then** the evidence records method, seed, case count, input domain and mismatches, is labelled as testing, and the same test fails against a deliberately broken implementation.

Demonstrated by the [conformance](../../../examples/lean-wallet/spec/features/credit-wallet/_tests/conformance.md) scenario.

### AC: stale-evidence-shown-stale

**Requirements:** formal-specifications#req:invalidation-rules, formal-specifications#req:stale-evidence-not-current

**Given** current evidence for a REQ
**When** each change in the invalidation table is made in turn
**Then** exactly the dimensions marked in the table become stale or invalid, and the others stay current.

### AC: fail-closed-and-sandboxed

**Requirements:** formal-specifications#req:fail-closed-toolchain, formal-specifications#req:untrusted-builds-sandboxed, formal-specifications#req:pinned-toolchain-and-dependencies

**Given** a formal project whose toolchain is missing, whose dependencies are unpinned, or that comes from an untrusted source
**When** its provider check runs
**Then** a missing toolchain or unpinned project yields inconclusive, never pass; an untrusted project builds only inside the isolated environment.

## Open Questions

- Who may approve a proposition's statement: only the requirement owner, or anyone holding a formal-model reviewer role?
- Where should a formal model shared by several products live (for example a Paymentus wallet model), and how do product specifications pin it?
- Should `formalizes` also target a Decision or an Entity, or only REQ and AC?
- Should a later version replace the approval record? For the MVP the founder chose fingerprints with a model digest (2026-12-11, decision dialog: "Fingerprints (Recommended)"): one line per statement, but a structural `Expr` hash is toolchain-specific and not cryptographic. A `lake comparator` challenge compares statements exactly in the kernel and, generated from the approved commit, could also protect the model and leave no stored copy, but it runs only on Linux.
- Should a later version allow axioms beyond the standard set, and how? `lake comparator`'s `permitted_axioms` would need to accept the per-use names of `native_decide` and `bv_decide` axioms; that was not tested.
- Should the minimum supported Lean toolchain be 4.35, the first with `lake check` and `lake comparator`?

---
*This document follows the https://specscore.org/feature-specification*

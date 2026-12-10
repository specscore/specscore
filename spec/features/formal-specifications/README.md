---
format: https://specscore.md/feature-specification
status: Draft
---

# Feature: Formal Specifications

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/specscore/specscore/spec/features/formal-specifications?op=explore) | [Edit](https://specscore.studio/app/github.com/specscore/specscore/spec/features/formal-specifications?op=edit) | [Ask question](https://specscore.studio/app/github.com/specscore/specscore/spec/features/formal-specifications?op=ask) | [Request change](https://specscore.studio/app/github.com/specscore/specscore/spec/features/formal-specifications?op=request-change) |
**Status:** Draft
**Source Ideas:** —

## Summary

Optional, progressive formalization of SpecsCore requirements. A team may express a few critical requirements as a formal model with machine-checked propositions — Lean 4 first — while every other requirement stays in Markdown. Formal content lives in the formal tool's own source files; each proposition links back to the REQ or AC it formalizes. Evidence is reported along independent dimensions, and evidence about a formal model is never reported as verification of an implementation.

Status: **proposal**, shaped by the Draft Idea [progressive-formalization](../../ideas/progressive-formalization.md); it becomes this Feature's source idea once approved. The decisions behind it ([0016](../../decisions/0016-progressive-formalization.md)–[0020](../../decisions/0020-formal-specification-product-responsibilities-and-mvp.md)) are In Review. A runnable proof of concept is in [`examples/lean-wallet`](../../../examples/lean-wallet/README.md); the research behind it is in [research.md](research.md).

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
| Formalization link | A `specscore:formalizes` directive on a proposition or model declaration naming the REQ or AC it formalizes. |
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

How the pieces relate. Solid arrows are links in source; dotted arrows produce evidence, labelled with its subject.

```mermaid
flowchart LR
    REQ["REQ / AC<br/>(Markdown)"]
    subgraph formal["Formal source (.lean)"]
        MODEL["Model<br/>(behaviour)"]
        PROP["Proposition<br/>(theorem)"]
    end
    CODE["Implementation<br/>(Go / TypeScript)"]
    ORACLE["Oracle<br/>(compiled model)"]
    PROP -- "specscore:formalizes" --> REQ
    CODE -- "specscore:implements" --> REQ
    PROP -- "about" --> MODEL
    MODEL -- "compiles to" --> ORACLE
    PROP -. "proof check → model evidence" .-> REQ
    ORACLE -. "differential test → implementation evidence (testing)" .-> CODE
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

The source-reference relation set MUST gain a fourth relation, `formalizes`: `specscore:formalizes {target}`. Its source is a formal declaration (a proposition, or a model definition); its target is a REQ or an AC. It means "this declaration states, in the formal model, what the target requires". It does not claim implementation (`implements`) or executable verification of an implementation (`verifies`).

#### REQ: formalizes-placement

A `formalizes` directive MUST be written in the documentation comment of the declaration it annotates (Lean: inside `/-- ... -/`), so it survives into the compiled environment and provider tools can read it back. Scanners MUST also accept it in a line comment immediately preceding the declaration. Canonical URL expansion applies as for every other relation.

#### REQ: link-direction

The authored link MUST point from the formal declaration to the requirement. SpecsCore derives the reverse index (REQ → declarations) for requirement pages and coverage views; a requirement file MUST NOT carry a hand-maintained list of formal declarations.

#### REQ: unknown-relation-rejected

A scanner that does not support `formalizes` MUST report it as an unknown relation, never drop it silently (this restates source-references `typed-relations`, which `specscore` 0.62.0 violates).

### Model and propositions

#### REQ: behaviour-separate-from-propositions

Model definitions SHOULD live in different modules from the propositions that constrain them, so that a reviewer can approve propositions without reviewing every behaviour change, and a behaviour change cannot silently redefine what is required.

#### REQ: non-vacuity-witness

A proposition with at least one hypothesis that is linked by `formalizes` MUST have a non-vacuity witness proving that its hypotheses can hold together. A linked proposition without one fails the proof policy.

#### REQ: approved-statements

The statement of every linked proposition MUST be approved by a person, and the approval MUST be recorded. The approval record MUST be generated from the canonical formal source at approval time — a statement fingerprint, or a provider-native record such as a Lean `lake comparator` challenge derived from the source — and MUST NOT be edited by hand, so that it never becomes a second editable copy of the statement. A change to an approved statement, or the removal of an approved proposition, MUST fail the proof policy until a person re-approves it. A proof MAY change freely as long as its statement is unchanged.

### Proof policy

Who may change what. A person fixes *what* is proved; anyone, including an agent, may change *how*; only the checkers decide whether a proof stands.

```mermaid
sequenceDiagram
    participant P as Person (reviewer)
    participant A as Agent
    participant C as Checkers (lake check + audit)
    P->>C: approve proposition statements (approval record)
    A->>A: write or repair proofs
    A->>C: submit build
    C->>C: kernel replay, axioms, placeholders
    C->>C: non-vacuity witnesses, statements unchanged
    alt every check passes
        C-->>P: model evidence: proved under policy
    else statement changed or removed
        C-->>P: fail until a person re-approves
    end
```

#### REQ: exit-code-not-evidence

A provider MUST NOT report a proposition as proved on the strength of a successful build. It MUST inspect each linked declaration and report the axioms its proof depends on, transitively, and whether any placeholder was used.

#### REQ: default-proof-policy

Unless the project's configuration says otherwise, a linked proposition passes the proof policy only when: its proof uses no placeholder; its axioms are within the provider's standard set (Lean: `propext`, `Classical.choice`, `Quot.sound`); it satisfies `non-vacuity-witness`; and it satisfies `approved-statements`. A project MAY allow more axioms (for example Lean's `native_decide` compiler axiom) only by listing them in configuration; the evidence MUST name every allowed extra. Where the toolchain has its own kernel check (Lean 4.35 and later: `lake check`), the provider MUST run it; it enforces the placeholder and axiom parts only, so the provider MUST still enforce non-vacuity and approved statements.

#### REQ: fail-closed-toolchain

When a required formal toolchain is missing or fails to run — including a checker that reports it could not start, such as Lean's `lake check` exiting 2 where its sandbox is unavailable — the outcome MUST be inconclusive and MUST NOT count as passing or as skipped-and-green.

### Evidence

#### REQ: evidence-subject

Every evidence record MUST state its subject: `model` (about a formal model) or `implementation` (about running code). Evidence with subject `model` MUST NOT set or imply an implementation verification status for any REQ or AC.

#### REQ: model-evidence-record

Model evidence MUST record, per linked declaration: provider and toolchain version; formal project path; declaration identity; `formalizes` targets; statement fingerprint and the approved fingerprint it was compared with; axioms; placeholder use; non-vacuity result; policy identity and allowed extras; result; and the Git commit, dirty state and dependency manifest digest it was produced from.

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
| Model definitions | re-check | — | **re-review** | **invalid** |
| Requirement text (REQ/AC) | — | **re-confirm** | **invalid** | — |
| Implementation code | — | — | — | **invalid** |
| Toolchain or formal dependency | re-check | **re-confirm** if the fingerprint changed | — | **invalid** |

"re-check" means the evidence is stale until the provider runs again; the build already re-checks transitive proof dependencies.

#### REQ: stale-evidence-not-current

Evidence whose recorded inputs (commit, fingerprints, toolchain, dependency digest) no longer match the current state MUST be shown as stale, never as current.

### Security

#### REQ: untrusted-builds-sandboxed

Building a formal project executes its code (Lean macros, `#eval`, `initialize`, Lake scripts). A formal project from an untrusted source MUST be built in an isolated environment with no credentials, network access limited to fetching pinned dependencies, and CPU, memory and time limits. For Lean, `lake check` and `lake comparator` (4.35 and later) build inside such a sandbox on Linux; on other platforms an untrusted project MUST be built in a container or virtual machine. A provider tool that loads compiled artifacts into its own process MUST run only on builds already produced in isolation.

#### REQ: pinned-toolchain-and-dependencies

A formal project MUST pin its toolchain (`lean-toolchain`) and its dependencies (`lake-manifest.json` committed). Evidence from an unpinned project MUST be inconclusive.

### Provider contract

#### REQ: minimal-provider-contract

A provider is a command a Rehearse scenario can run, with two capabilities: **check** — build the formal project, run the toolchain's own kernel check where it has one, and emit model evidence per linked declaration as JSON (`model-evidence-record`); and, optionally, **execute** — run the formal model as a JSON-lines reference oracle. No provider-neutral abstraction beyond this contract is defined until a second provider is integrated.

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
| Rehearse | Running provider checks and conformance tests as scenarios; recording evidence with subject and provenance; fail-closed outcomes | Deciding fidelity |
| Formal provider (Lean tooling) | Building, proof checking, the per-declaration audit, the executable oracle | Knowing about SpecsCore beyond reading `formalizes` directives |
| CodeGrapher | Indexing `formalizes` and `implements` links into one graph; impact analysis that marks evidence stale | Producing evidence |
| Sneat Workbench | Local and CI workflows, sandboxed execution, agent-assisted formalization lanes | Format semantics |
| Sneat Cockpit | Showing the dimensions, stale evidence, outstanding approvals and assumptions; review workflows | Computing evidence |

## Interaction with Other Features

| Feature | Interaction |
|---|---|
| [Source References](../source-references/README.md) | Gains the `formalizes` relation (`formalizes-relation`, `formalizes-placement`) |
| [Rehearse Differential Verification](../rehearse-differential/README.md) | Evidence gains a subject (`model` / `implementation`); proof checks and conformance runs are ordinary scenarios |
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

**Given** Lean propositions carrying `specscore:formalizes` directives in their doc comments
**When** the sources are scanned
**Then** each directive resolves to an existing REQ or AC, the reverse index lists the declarations per requirement, an unresolvable target is an error, and a scanner without `formalizes` support reports the relation instead of dropping it.

Demonstrated by [`examples/lean-wallet`](../../../examples/lean-wallet/README.md) (directives read back by `formal-audit`); the CLI half is not implemented.

### AC: green-build-is-not-proof

**Requirements:** formal-specifications#req:exit-code-not-evidence, formal-specifications#req:default-proof-policy, formal-specifications#req:non-vacuity-witness, formal-specifications#req:approved-statements, formal-specifications#req:behaviour-separate-from-propositions

**Given** linked propositions proved with a placeholder, a custom axiom, a compiler axiom, unsatisfiable hypotheses, or a statement weakened under its approved name
**When** the provider checks the project
**Then** the build of each may succeed, but the proof policy fails each one with a violation naming the cause, and a deleted approved proposition is reported missing.

Demonstrated by the [unacceptable-proofs-rejected](../../../examples/lean-wallet/spec/features/credit-wallet/_tests/unacceptable-proofs-rejected.md) scenario.

### AC: model-evidence-never-verifies-code

**Requirements:** formal-specifications#req:evidence-subject, formal-specifications#req:model-evidence-record, formal-specifications#req:evidence-dimensions

**Given** a REQ whose propositions all pass the proof policy and no conformance evidence
**When** its status is shown
**Then** the model proof dimension is passing, the implementation conformance dimension is "none", and no view reports the REQ or its ACs as verified.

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

- Should the evidence subject be a new field on evidence records, or new `evidence_class` values? A field is simpler but older readers ignore it and could overclaim; new classes fail closed because unknown classes are rejected.
- Who may approve a proposition's statement: only the requirement owner, or anyone holding a formal-model reviewer role?
- Where should a formal model shared by several products live (for example a Paymentus wallet model), and how do product specifications pin it?
- Should `formalizes` also target a Decision or an Entity, or only REQ and AC?
- Which approval record should the Lean provider use: a fingerprint (one line per statement, but a structural `Expr` hash is toolchain-specific and not cryptographic), or a `lake comparator` challenge generated from the source (the kernel compares statements exactly, but the record is a text copy of every statement, and comparator runs only on Linux)?
- Should the minimum supported Lean toolchain be 4.35, the first with `lake check` and `lake comparator`?

---
*This document follows the https://specscore.md/feature-specification*

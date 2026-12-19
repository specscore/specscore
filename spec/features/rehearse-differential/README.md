---
format: https://specscore.org/feature-specification
status: Draft
---

# Feature: Rehearse Differential Verification

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/specscore/specscore/spec/features/rehearse-differential?op=explore) | [Edit](https://specscore.studio/app/github.com/specscore/specscore/spec/features/rehearse-differential?op=edit) | [Ask question](https://specscore.studio/app/github.com/specscore/specscore/spec/features/rehearse-differential?op=ask) | [Request change](https://specscore.studio/app/github.com/specscore/specscore/spec/features/rehearse-differential?op=request-change) |
**Status:** Draft
**Source Ideas:** —

## Summary

Defines fail-closed provenance gating (`StatusInconclusive`, `EvaluateStaleness`), the evidence class taxonomy (including `model_proved` for formal model checks) with AI-proposal authority guards, formal model and conformance evidence records, structured baseline-vs-proposed differential verification (`--compare baseline..proposed`), decoupled impact selection (`--affected <impact.json>`), and Category F local/worktree CCI caching for `specscore rehearse`.

Together these contracts ensure Rehearse never silently passes stale, dirty, dependency-starved, or AI-self-certified evidence, and binds semantic regression verdicts directly to SpecsCore AC IDs (`**Verifies:**` / `**Validates:**`).

## Problem

Running executable scenarios without strict provenance, differential comparison, and authority boundaries produces misleading assurance:

- missing runner dependencies (such as an unavailable `hurl` binary) or unknown/dirty git state can be misclassified or ingested blindly by Studio as valid proof;
- AI-discovered or AI-proposed expectations can be stamped as `deterministically_verified` without human review;
- comparing two implementations or spec revisions lacks structured AC-bound verdicts distinguishing expected changes from semantic regressions;
- coupling `rehearse` to `codegrapher` via subprocess execution creates brittle runtime dependencies, while running all scenarios ignores incremental impact scope.

## Design Philosophy

- **Fail closed on uncertainty.** Missing dependencies, dirty worktrees, or stale commit references yield `StatusInconclusive` or staleness rejection rather than optimistic passes.
- **No forged authority.** Only deterministic passing checks on clean committed state (or explicitly human-approved promotions) attain `deterministically_verified`.
- **File contracts over subprocess coupling.** Impact selection consumes a JSON document (`--affected <impact.json>`) without invoking `codegrapher`, and cache reuse follows the `cci/action-envelope/v0.1` envelope.

## Behavior

### Fail-closed inconclusive status and staleness evaluation

#### REQ: fail-closed-status-inconclusive

`specscore rehearse run` MUST emit `StatusInconclusive` (`inconclusive`) and return a non-zero gating result whenever required external dependencies are missing (for example, an absent `hurl` executable for an HTTP scenario block) or when git provenance is unknown or dirty (`git_dirty == true`) under gated execution. `StatusInconclusive` MUST NEVER be collapsed into `passed` or silently skipped.

#### REQ: wired-evaluate-staleness

`EvaluateStaleness` MUST be wired into both `specscore rehearse run` and the SpecsCore Studio report adapter. Both surfaces MUST evaluate report commit SHA, `git_dirty` state, and run timestamp against the target repository revision and MUST refuse blind ingestion of stale, dirty, or provenance-missing reports.

### Evidence class taxonomy and AI authority guard

Every verification report and scenario verdict carries a derived class from the closed CCI taxonomy below. In Rehearse reports `evidence_class` carries the epistemic class and `evidence_authority` the CCI class; a formal model scenario writes its derived CCI class (`model_proved` or `proposed_unapproved`) into both. The model evidence record has its own `evidence_class` field, which holds the same derived class. `evidence_authority` is always set for a formal model scenario that runs (an excluded or skipped one omits it). For any other scenario it is set only when the scenario passed or is an unapproved (`discovered` or `proposed`) one; a failing, inconclusive, skipped, not-run or no-steps scenario otherwise omits it.

The CCI classes:

| CCI class | Epistemic / Execution Basis | Gating Eligibility |
|---|---|---|
| `deterministically_verified` | Category A deterministic scenario execution passed against clean git provenance (or explicit human approval) | Eligible for deterministic release gates |
| `empirically_attested` | Reproducible non-deterministic / multi-run check satisfying `BLK-06` provenance and quorum | Eligible for empirical gates |
| `runtime_observed` | Observed telemetry or runtime probe (`observed` mode) captured against a live deployment | Informational / drift detection only |
| `discovered_candidate` | Statically inferred (`discovered`) expectation or assumption awaiting review | Never satisfies verification gates |
| `proposed_unapproved` | Candidate (`proposed`) expectation or AI-authored proposal lacking explicit human approval | Never satisfies verification gates |
| `model_proved` | A formal model check passed the proof policy, with every linked proposition approved, on a clean working tree ([formal-specifications](../formal-specifications/README.md)) | Model gates only; never satisfies an implementation verification gate |

#### REQ: evidence-class-taxonomy

Verification outputs MUST classify every assertion using one of the six canonical CCI class values: `deterministically_verified`, `empirically_attested`, `runtime_observed`, `discovered_candidate`, `proposed_unapproved`, or `model_proved`. In Rehearse reports `evidence_authority` carries the CCI class (always set for a formal model scenario that runs (an excluded or skipped one omits it), otherwise set only for a passing or unapproved scenario) and `evidence_class` the epistemic class. Any unknown class token MUST fail validation, so a reader that predates a class rejects records that carry it. Evidence with class `model_proved` is about a formal model, not the implementation: it MUST NOT set or imply an implementation verification status for any REQ or AC.

#### REQ: ai-proposal-authority-guard

`discovered` or `proposed` expectations (including AI-generated proposals and inferred OpenFlange assumptions) MUST NOT be stamped `deterministically_verified` without an explicit recorded human approval. Any report, adapter payload, or ledger entry attempting to assign `deterministically_verified` to an unapproved `discovered` or `proposed` expectation MUST be rejected. The same holds for `model_proved`: a formal proposition whose statement has no recorded human approval, including one an AI agent proposed, is `proposed_unapproved`, and any record assigning it `model_proved` MUST be rejected.

### Formal model and conformance evidence

A project that opts into [formal specifications](../formal-specifications/README.md) produces two kinds of evidence. Model evidence says what was established about the formal model; conformance evidence says how the implementation behaved against that model on the inputs tried.

#### REQ: model-evidence-record

A model evidence record MUST carry `evidence_class: model_proved` only when the provider's proof policy passed, every linked proposition is approved, and the run was on a clean working tree; a failing or inconclusive check MUST be recorded as failing or inconclusive with no `model_proved` class. The record MUST contain, per linked declaration, the fields listed in formal-specifications `model-evidence-record`: provider and toolchain version; formal project path; declaration identity; `formalizes` targets; statement fingerprint, model digest and the approved values they were compared with; axioms; placeholder use; non-vacuity result; policy identity; result; and the Git commit, dirty state and dependency manifest digest.

The formal provider's check reports the facts per declaration and MUST NOT supply an `evidence_class`. Rehearse, as the executing runner, adds the provenance (commit, dirty state, dependency manifest digest) and derives the class from a formal-model artifact kind, the provider's result, the recorded approval of every linked proposition and the clean-tree state, as [cci-action-envelope](../cci-action-envelope/README.md) `derived-evidence-class` requires. Provider output that supplies an `evidence_class` MUST be rejected. Rehearse binds the output to the configured formal project: it reads the `formal:` block of the SpecScore project enclosing the project the output names, and accepts an optional `**Formal-Project:** <path>` scenario label (repository-relative, and listed for the provider). Without a label it picks the one listed project whose Lean sources carry a `specscore:formalizes` line for every link the output claims, selecting files as `code deps` does (Git-ignored files never count). A model record carried forward by a later run that excludes the formal scenario is bound again the same way; if the scenario's `**Formal-Project:**` or the `formal:` block now binds a different project, or binding fails, the record is stale with reason `formal_project_not_bound`. A missing or malformed block, no project or several, a label that is not listed, or an output that names another directory makes the check inconclusive. A scenario without `**Formal:**` treats `**Evidence-Output:**` and `**Formal-Project:**` as prose.

An illustrative provider check output (one declaration) and the record Rehearse derives from it. Keys are snake_case, as in the rest of the evidence record. The record is `model_proved` only because the provider output carries a `kernel_check` that passed with exit code 0 and no reason; without one, Rehearse derives `proposed_unapproved`:

```json
{
  "provider": "lean4",
  "toolchain": "4.36.0",
  "project": "specs/credits/formal",
  "policy": { "id": "lean4-default", "allowed_axioms": ["propext", "Classical.choice", "Quot.sound"],
              "require_theorem": true, "require_nonvacuity_witness": true },
  "approvals": "formal-approvals.json",
  "kernel_check": { "command": "lake check", "source": "run", "exit_code": 0, "result": "pass", "reason": null },
  "declarations": [{
    "declaration": "Credits.reserve_le_balance",
    "kind": "theorem",
    "formalizes": ["https://specscore.org/github.com/acme/orders/spec/features/credits#req:no-overdraft"],
    "fingerprint": "9f2c…", "approved_fingerprint": "9f2c…",
    "model": "41ab…", "approved_model": "41ab…",
    "axioms": ["propext"], "placeholders": false, "nonvacuous": true,
    "violations": [], "result": "pass"
  }],
  "result": "pass"
}
```

```json
{
  "about": "formal_model",
  "evidence_class": "model_proved",
  "result": "pass",
  "commit": "<40-hex commit>",
  "git_dirty": false,
  "dependency_manifest_digest": "sha256:…",
  "inputs": {
    "provider": "lean4", "project": "specs/credits/formal",
    "source_digest": "sha256:…", "toolchain_pin": "leanprover/lean4:v4.36.0",
    "dependency_manifest_digest": "sha256:…",
    "fingerprints": { "Credits.reserve_le_balance": "9f2c…" },
    "model_digests": { "Credits.reserve_le_balance": "41ab…" },
    "requirement_digests": {
      "Credits.reserve_le_balance": {
        "https://specscore.org/github.com/acme/orders/spec/features/credits#req:no-overdraft": "sha256:…"
      }
    },
    "approvals": "specs/credits/formal/formal-approvals.json",
    "approved_requirement_digests": {
      "Credits.reserve_le_balance": {
        "https://specscore.org/github.com/acme/orders/spec/features/credits#req:no-overdraft": "sha256:…"
      }
    }
  },
  "declarations": [{
    "declaration": "Credits.reserve_le_balance",
    "formalizes": ["https://specscore.org/github.com/acme/orders/spec/features/credits#req:no-overdraft"],
    "approved": true, "evidence_class": "model_proved"
  }],
  "staleness": { "dimension": "model_proof", "status": "current", "statement_approval": "current" },
  "provider_output": { "…": "the provider output above, unchanged" }
}
```

#### REQ: conformance-evidence-record

Conformance evidence (a differential, property-based or model-based test of an implementation against a formal model) MUST keep the evidence class its scenario run earns under this taxonomy, never `model_proved`, and MUST record: method; implementation under test and its commit; the reference model (provider, project, declarations, toolchain, commit); input generator, seed and case count; the declared input domain and its exclusions; mismatches; and result. Reports MUST present it as testing on the inputs tried, never as proof.

#### REQ: evidence-invalidation

Rehearse MUST apply the invalidation table of formal-specifications `invalidation-rules` to model and conformance evidence: when an input a record depends on changes (proof, statement, model definitions, requirement text, implementation code, toolchain or formal dependency), the affected evidence MUST be shown as stale until it is produced again, re-reviewed or re-approved, and never as current. `EvaluateStaleness` judges a report's commit and dirty state only. For formal records, `EvaluateFormalStaleness` MUST compare each record's recorded inputs (digest of the formal project's sources including proofs, statement fingerprint, model digest, requirement digests (model records), implementation digest, toolchain pin, dependency manifest digest) against the current ones, column by column as the table marks them: a change the table does not mark for a dimension leaves that dimension current, so an implementation-only commit never makes a model proof stale. A model record holds, under `inputs.requirement_digests`, for each linked declaration, the SHA-256 digest of the section text of each REQ or AC it formalizes, taken from its Feature README (its heading line and the lines below it up to the next heading of the same or a higher level, outside fenced code and comments; trailing whitespace and trailing blank lines removed). Links resolve offline from the declaration's side, as `specscore code deps` resolves them: from each source file in the formal project the output names that carries a `specscore:formalizes` line for the link, in the SpecScore project nearest that file, never from the scenario file. The carrying files are selected as `code deps` selects them, so a Git-ignored file never counts. A link no file carries, or whose carrying files resolve to different sections, has an unknown digest (`""`), which reads as `reconfirm`. A doc comment's closing `-/` must be on its own line, never after the link. The baseline for those digests is the approval record, never a run's output or the current text, so a rerun cannot replace it. Each approved declaration in the record may hold `requirement_digests`, written by `specscore rehearse requirement-digests <approvals-file>`, which records the current text for a person to review and commit. Rehearse reads a record in the repository as committed at the run's commit (an excluded run reads it at `HEAD`), and snapshots a record outside the repository, such as the reusable workflow's trusted copy. A digest counts only when the approved declaration's fingerprint and model match the ones the check reported. A live run reports `staleness.statement_approval` as `reconfirm` when a recorded link's current text differs from the approved digest (`requirement_text`), when there is no baseline for it (`requirement_baseline_missing`: no digests, a missing link, another approved statement or model, or a record not committed), or when a declaration is not approved as it stands (`declaration_not_approved`, which outranks a missing baseline); its proof status and a conformance record are unaffected. A reworded REQ therefore shows `model_proved` and `reconfirm` in the same run, until a person records the new text and commits the record. The record keeps the record path (`inputs.approvals`), a snapshot of the approved digests (`inputs.approved_requirement_digests`) and the declarations not approved as they stand (`inputs.unapproved_declarations`, omitted when there are none). The MVP keeps no fidelity-review record, so Rehearse has nothing to mark invalid for that column.

#### REQ: formal-scenario-exclusion

`specscore rehearse run` MUST let a caller exclude formal scenarios explicitly, by path or by tag, so that a contributor without a formal toolchain can run everything else. Each excluded scenario MUST be reported as not run, never as passed, and the run summary MUST count it separately. CI for a project that opts into formal specifications MUST run them. Without an explicit exclusion, a scenario whose formal toolchain is missing or cannot start MUST be inconclusive (`fail-closed-status-inconclusive`).

### Structured baseline-vs-proposed differential engine

#### REQ: compare-baseline-proposed

Differential execution MUST use `--compare baseline..proposed` (a `--alternative` flag MUST NOT be introduced or accepted). Comparing `baseline` against `proposed` MUST evaluate matched scenarios and emit structured verdicts bound to SpecsCore AC IDs (`**Verifies:**` / `**Validates:**`):

- `zero_regression` — `proposed` preserves every passing `baseline` AC outcome and satisfies all declared invariants;
- `declared_expected_diff` — an observed behavioral difference matches an explicitly declared expectation delta approved in the `proposed` spec;
- `FAIL_SEMANTIC_REGRESSION` — `proposed` breaks a passing `baseline` AC, weakens a consumer expectation, drops a producer guarantee, or produces an undeclared behavioral divergence.

### Decoupled impact-scoped execution

#### REQ: affected-impact-json-contract

`specscore rehearse run` MUST accept `--affected <impact.json>` consuming the JSON output of `codegrapher intel impact --format json` to filter execution to affected SpecsCore REQs, ACs, and `_tests/` scenarios. `rehearse` MUST read `<impact.json>` purely as a decoupled file-based data contract and MUST have zero subprocess dependency on `codegrapher`. Malformed or unreadable `<impact.json>` files MUST fail closed.

### Category F local and worktree CCI caching

#### REQ: category-f-cci-cache-and-dirty-guard

`specscore rehearse run` MUST support Category F local/worktree caching conforming to [cci-action-envelope](../cci-action-envelope/README.md) via `--cache-dir` and `--cci-ledger` flags, falling back to `WB_CCI_DIR`, `CODEGRAPH_CCI_DIR`, and `~/.cache/specscore/cci`. Rehearse MUST enforce a strict `git_dirty == false` write guard: dirty working trees MAY evaluate scenarios locally with dirty/inconclusive provenance, and MUST NOT write reusable `deterministically_verified` or `model_proved` cache or ledger entries.

## Dependencies

- [scenario](../scenario/README.md)
- [cci-action-envelope](../cci-action-envelope/README.md)
- [openflange-references](../openflange-references/README.md)
- [acceptance-criteria](../acceptance-criteria/README.md)

## Interaction with Other Features

| Feature | Interaction |
|---|---|
| [CCI Action Envelope](../cci-action-envelope/README.md) | Supplies the 15-field `cci/action-envelope/v0.1` schema, store path precedence, `BLK-06` gate, and append-only JSONL ledger used by `--cache-dir` and `--cci-ledger` |
| [Scenario](../scenario/README.md) | Defines the `_tests/` Given/When/Then scenarios and `**Validates:**` / `**Verifies:**` bindings executed by `specscore rehearse run` |
| [OpenFlange References](../openflange-references/README.md) | Connects `openflange://` flow contracts and `proposed` vs `declared` compatibility checks to AC-bound differential verdicts |
| [Acceptance Criteria](../acceptance-criteria/README.md) | Supplies the canonical `{feature}#ac:{slug}` identifiers reported in differential verdicts |
| [Formal Specifications](../formal-specifications/README.md) | Defines when a formal model check earns `model_proved`, the evidence it records, and the invalidation table Rehearse applies |

## Acceptance Criteria

### AC: fail-closed-inconclusive-and-staleness

**Requirements:** rehearse-differential#req:fail-closed-status-inconclusive, rehearse-differential#req:wired-evaluate-staleness

**Given** a scenario requiring `hurl` when `hurl` is absent, or a report generated against a dirty or superseded commit
**When** `specscore rehearse run` executes or the Studio adapter evaluates the report via `EvaluateStaleness`
**Then** the run emits `StatusInconclusive` (never `passed`), and both CLI and Studio reject blind ingestion of the stale or dirty report.

### AC: evidence-taxonomy-and-ai-authority-guard

**Requirements:** rehearse-differential#req:evidence-class-taxonomy, rehearse-differential#req:ai-proposal-authority-guard

**Given** an AI-proposed or statically `discovered` expectation without explicit human approval
**When** Rehearse derives the evidence class or validates a verification payload claiming `deterministically_verified`
**Then** the expectation remains `proposed_unapproved` or `discovered_candidate`, and any unapproved claim of `deterministically_verified` fails validation.

### AC: model-evidence-never-verifies-code

**Requirements:** rehearse-differential#req:evidence-class-taxonomy, rehearse-differential#req:ai-proposal-authority-guard, rehearse-differential#req:model-evidence-record, rehearse-differential#req:conformance-evidence-record, rehearse-differential#req:category-f-cci-cache-and-dirty-guard

**Given** a passing, approved formal model check on a clean tree; the same check with one unapproved proposition; the same check on a dirty tree; provider output that supplies its own `evidence_class`; and a passing differential test against the model
**When** Rehearse records and validates their evidence
**Then** only the first is `model_proved`, and it sets no implementation verification status; the unapproved proposition is `proposed_unapproved`; the dirty run writes no reusable cache entry; the provider output that supplies a class is rejected; the differential test keeps its ordinary class with method, seed, case count, domain and mismatches recorded; and a reader that does not know `model_proved` rejects the record.

### AC: formal-evidence-stale-or-excluded

**Requirements:** rehearse-differential#req:evidence-invalidation, rehearse-differential#req:formal-scenario-exclusion, rehearse-differential#req:wired-evaluate-staleness

**Given** model and conformance evidence recorded at one commit, and a run where formal scenarios are excluded by tag
**When** the model definitions or the implementation change, and the run completes
**Then** the affected evidence is shown as stale, never current, and the excluded scenarios are reported as not run and counted separately, never as passed.

### AC: compare-baseline-proposed-verdicts

**Requirements:** rehearse-differential#req:compare-baseline-proposed

**Given** `baseline` and `proposed` revisions with scenarios bound to SpecsCore AC IDs (`**Verifies:**`)
**When** `specscore rehearse run --compare baseline..proposed` executes
**Then** it rejects `--alternative` if supplied and emits `zero_regression`, `declared_expected_diff`, or `FAIL_SEMANTIC_REGRESSION` keyed to each affected AC ID.

### AC: decoupled-affected-and-clean-cache-writes

**Requirements:** rehearse-differential#req:affected-impact-json-contract, rehearse-differential#req:category-f-cci-cache-and-dirty-guard

**Given** an `<impact.json>` file produced by `codegrapher intel impact --format json`, `--cache-dir`, and `--cci-ledger`
**When** `specscore rehearse run --affected <impact.json>` runs in a clean worktree vs a dirty worktree (`git_dirty == true`)
**Then** affected scenarios run without spawning `codegrapher` subprocesses, clean runs record `cci/action-envelope/v0.1` entries, and dirty runs never write reusable `deterministically_verified` cache entries.

## Open Questions

- Should `--compare baseline..proposed` support reading a pre-computed `baseline` CCI ledger snapshot so `baseline` scenarios need not be re-executed when unchanged?
- Should `EvaluateStaleness` surface a distinct warning code for `stale_commit` vs `dirty_worktree` in Studio's evidence panel?

---
*This document follows the https://specscore.org/feature-specification*

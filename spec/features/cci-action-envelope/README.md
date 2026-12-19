---
format: https://specscore.org/feature-specification
status: Draft
---

# Feature: CCI Action Envelope

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/specscore/specscore/spec/features/cci-action-envelope?op=explore) | [Edit](https://specscore.studio/app/github.com/specscore/specscore/spec/features/cci-action-envelope?op=edit) | [Ask question](https://specscore.studio/app/github.com/specscore/specscore/spec/features/cci-action-envelope?op=ask) | [Request change](https://specscore.studio/app/github.com/specscore/specscore/spec/features/cci-action-envelope?op=request-change) |
**Status:** Draft
**Source Ideas:** —

## Summary

Defines the canonical 15-field `cci/action-envelope/v0.1` contract for Content-Cashable / Common Content-Addressed Invocation (CCI) caching, provenance attestation, local/worktree store path resolution, and the `BLK-06` empirical verification gate.

It gives verification runners (`specscore rehearse`), code-intelligence indexers (`codegrapher`), and workspace orchestrators (`wb`) a single deterministic `ActionDigest` over pre-execution inputs (`1..10`), a derived non-forgeable `evidence_class` (`11`), policy metadata fields reserved without Phase D HMAC cryptography (`12..14`), and an append-only JSONL ledger anchored by `provenance_attestation` (`15`).

## Problem

Verification and code-analysis steps frequently re-run identical checks across worktrees, CI jobs, and agent turns because there is no shared canonical action key or provenance envelope. Without a strict envelope contract:

- non-deterministic floats, non-ASCII keys, or volatile worktree paths leak into cache keys and break cross-environment digest equality;
- callers or AI agents can self-certify unapproved or stochastic outputs as deterministically verified;
- cache store discovery coupled exclusively to `wb run` environment variables fails when `specscore` or `rehearse` runs directly;
- multi-principal empirical reuse gates (`BLK-06`) can be gamed if two local worktrees owned by the same user count as two distinct principals.

## Design Philosophy

- **Minimal canonical cache key.** Only the deterministic pre-execution inputs (`1..10`) enter `ActionDigest = sha256(JCS(ActionEnvelope))`; policy, tenant salt, and post-execution attestations stay outside the digest.
- **Derived authority, never caller-forged.** `evidence_class` is computed from `artifact_kind`, `determinism_class`, execution outcome, and recorded human approval.
- **Worktree-portable and append-only.** Local store resolution works standalone without `wb run`, and every ledger record is appended as immutable JSONL.

## Behavior

### Strict 15-field `cci/action-envelope/v0.1` layout

Every CCI record conforms to `cci/action-envelope/v0.1` with exactly fifteen named fields partitioned into four functional groups:

| # | Field | Group | Included in `ActionDigest` | Description |
|---|---|---|---|---|
| 1 | `envelope_version` | `ActionEnvelope` | Yes | Constant string `"cci/action-envelope/v0.1"` |
| 2 | `artifact_kind` | `ActionEnvelope` | Yes | Target artifact/action category (e.g., `rehearse-scenario`, `codegraph-index`, `openflange-check`) |
| 3 | `input_digests` | `ActionEnvelope` | Yes | Canonical map/list of content-addressed input digests (`sha256:...`) |
| 4 | `canonical_normalization` | `ActionEnvelope` | Yes | Normalization profile identifier and integer version applied to inputs |
| 5 | `dependency_closure` | `ActionEnvelope` | Yes | Ordered content digests of pinned external specs, schemas, and transitive dependencies |
| 6 | `tool_chain` | `ActionEnvelope` | Yes | Tool binary/plugin identifiers, versions, and subcommand/mode flags |
| 7 | `environment_fingerprint` | `ActionEnvelope` | Yes | Canonical OS/architecture/runtime digest with volatile paths stripped |
| 8 | `model_specifier` | `ActionEnvelope` | Yes | Model identifier/version object for stochastic runs; `null` for Category A deterministic runs |
| 9 | `prompt_or_rule_digest` | `ActionEnvelope` | Yes | SHA-256 digest of governing prompt, rule, or assertion definition |
| 10 | `determinism_class` | `ActionEnvelope` | Yes | Declared execution determinism category (e.g., `cat_a_deterministic`, `cat_f_reproducible`, `stochastic`) |
| 11 | `evidence_class` | Classification | No | Derived classification from `artifact_kind`, `determinism_class`, outcome, and approval |
| 12 | `visibility_scope` | `PolicyMetadata` | No | Access boundary (`local`, `worktree`, `repo`, `org`) reserved for cache sharing |
| 13 | `tenant_key_salt_id` | `PolicyMetadata` | No | Optional key/salt identifier for future shared cache isolation (no Phase D HMAC cryptography) |
| 14 | `ttl_and_license_policy` | `PolicyMetadata` | No | Retention TTL (integer seconds) and license/redistribution policy metadata |
| 15 | `provenance_attestation` | Attestation | No | Post-execution provenance object carrying `action_digest`, `output_digest`, `output_byte_len`, `principal_id`, `git_commit`, `git_dirty`, and `recorded_at` |

#### REQ: action-envelope-jcs-digest

The `ActionEnvelope` object MUST contain strictly fields `1..10` (`envelope_version`, `artifact_kind`, `input_digests`, `canonical_normalization`, `dependency_closure`, `tool_chain`, `environment_fingerprint`, `model_specifier`, `prompt_or_rule_digest`, `determinism_class`) with `model_specifier` explicitly `null` for Category A deterministic actions. It MUST serialize via RFC 8785 JSON Canonicalization Scheme (JCS) using integer-only JSON numbers and ASCII-only object keys; any non-integer number (floating-point or fractional exponent) or non-ASCII object key MUST fail schema validation. `ActionDigest` MUST equal lowercase hex `sha256(JCS(ActionEnvelope))`.

#### REQ: derived-evidence-class

Field `11` (`evidence_class`) MUST be derived exclusively by the executing runner or verifier from `artifact_kind`, `determinism_class`, execution outcome, and recorded human approval. Any caller-supplied `evidence_class` override or attempt to mark an unapproved or non-deterministic result as `deterministically_verified` MUST be rejected.

#### REQ: policy-metadata-without-hmac

Fields `12..14` (`PolicyMetadata`: `visibility_scope`, `tenant_key_salt_id`, `ttl_and_license_policy`) MUST be retained in the `cci/action-envelope/v0.1` schema and MUST be excluded from `ActionDigest` calculation. Local and worktree implementations MUST NOT perform Phase D HMAC cache-key cryptography; keyed HMAC isolation is deferred to Phase E shared cache servers.

#### REQ: provenance-attestation-result

Field `15` (`provenance_attestation`) MUST record `action_digest`, `output_digest` (`sha256:...`), `output_byte_len` (non-negative integer), `principal_id`, `git_commit`, `git_dirty` (boolean), and RFC 3339 `recorded_at` timestamp. Result digests and byte lengths MUST match the actual stored output payload before ledger emission.

### Local and worktree store resolution and PrincipalID

#### REQ: local-store-path-resolution

CCI store path resolution MUST NOT depend solely on `wb run` environment variables. Implementations MUST resolve the cache directory in deterministic precedence:

1. Explicit CLI flag (`--cache-dir` / `--cci-ledger`)
2. `WB_CCI_DIR` environment variable
3. `CODEGRAPH_CCI_DIR` environment variable
4. Well-known user cache fallback `$HOME/.cache/specscore/cci` (`~/.cache/specscore/cci`)

#### REQ: principal-id-identity

`PrincipalID` (`principal_id` inside `provenance_attestation`) MUST identify the acting human account or agent identity, NEVER a worktree path, checkout directory, or temporary directory. Two invocations from different worktrees belonging to the same user MUST yield the same `PrincipalID` so one user with multiple worktrees cannot satisfy multi-principal quorum requirements.

### Empirical gate (`BLK-06`) and append-only ledger

#### REQ: blk-06-five-predicate-gate

Empirical verification or cache reuse gating under `BLK-06` MUST pass all five predicates before accepting a cached or attested entry:

1. **Envelope digest integrity:** recomputed `sha256(JCS(fields 1..10))` equals `provenance_attestation.action_digest`.
2. **Output integrity:** stored output artifact SHA-256 digest and byte length match `output_digest` and `output_byte_len`.
3. **Derived evidence validity:** `evidence_class` matches the rules for `artifact_kind`, `determinism_class`, outcome, and approval, with `git_dirty == false` for reusable verified entries.
4. **Policy and TTL compliance:** `ttl_and_license_policy` has not expired and `visibility_scope` permits the consuming context.
5. **Distinct-principal quorum:** when empirical multi-party attestation is required, at least two distinct `PrincipalID` values (`>= 2` principals) independently attest matching `action_digest` and `output_digest` values.

#### REQ: append-only-jsonl-ledger

The CCI ledger MUST be an append-only JSON Lines (`.jsonl`) file where each newline-terminated line is a complete `cci/action-envelope/v0.1` record. Writers MUST append new records rather than mutating or truncating earlier lines, and readers MUST fail closed on malformed JSON lines or digest mismatches.

## Dependencies

- [feature](../feature/README.md)
- [repo-config](../repo-config/README.md)

## Interaction with Other Features

| Feature | Interaction |
|---|---|
| [Rehearse Differential](../rehearse-differential/README.md) | Consumes `cci/action-envelope/v0.1` for Category F local/worktree caching (`--cache-dir`, `--cci-ledger`), `evidence_class` derivation, and `git_dirty == false` write guards |
| [Scenario](../scenario/README.md) | Supplies verifiable `_tests/` scenario inputs whose `ActionDigest` keys deterministic Rehearse runs |
| [Repo Config](../repo-config/README.md) | Defines repository identity and pin context contributing to `dependency_closure` |

## Acceptance Criteria

### AC: canonical-15-field-envelope-and-jcs

**Requirements:** cci-action-envelope#req:action-envelope-jcs-digest, cci-action-envelope#req:policy-metadata-without-hmac, cci-action-envelope#req:provenance-attestation-result

**Given** a `cci/action-envelope/v0.1` payload with fields `1..10` (`model_specifier: null` for Category A) and policy fields `12..14`
**When** `ActionDigest` is computed via RFC 8785 JCS
**Then** changing `PolicyMetadata` fields `12..14` leaves `ActionDigest` identical, non-integer numbers or non-ASCII object keys are rejected, and `provenance_attestation` binds `action_digest`, `output_digest`, and `output_byte_len` without Phase D HMAC keys.

### AC: standalone-store-and-principal-quorum

**Requirements:** cci-action-envelope#req:local-store-path-resolution, cci-action-envelope#req:principal-id-identity

**Given** an environment where `WB_CCI_DIR` and `CODEGRAPH_CCI_DIR` are unset, and two separate worktrees used by the same human principal
**When** the runner resolves the CCI store and records `PrincipalID`
**Then** the store resolves to `~/.cache/specscore/cci` without `wb run`, and both worktrees emit the same `PrincipalID` so a single user cannot satisfy `>= 2` distinct principals.

### AC: derived-evidence-and-blk06-ledger

**Requirements:** cci-action-envelope#req:derived-evidence-class, cci-action-envelope#req:blk-06-five-predicate-gate, cci-action-envelope#req:append-only-jsonl-ledger

**Given** an append-only JSONL CCI ledger containing a caller-forged `evidence_class`, an expired TTL, or a single-principal attestation where `>= 2` principals are required
**When** the `BLK-06` 5-predicate gate evaluates the ledger entry
**Then** the gate fails closed, rejects caller-forged classifications, and preserves earlier ledger lines unmodified.

## Open Questions

- Should `tenant_key_salt_id` remain nullable in Phase D local stores or carry a constant `"local"` sentinel until Phase E shared servers launch?
- Should `environment_fingerprint` normalize macOS/Linux host differences via an explicit platform-neutral profile for cross-OS `ActionDigest` hits?

---
*This document follows the https://specscore.org/feature-specification*

---
format: https://specscore.org/feature-specification
status: Draft
---

# Feature: OpenFlange References

> [SpecsCore.**Studio**](https://specscore.studio): | [Explore](https://specscore.studio/app/github.com/specscore/specscore/spec/features/openflange-references?op=explore) | [Edit](https://specscore.studio/app/github.com/specscore/specscore/spec/features/openflange-references?op=edit) | [Ask question](https://specscore.studio/app/github.com/specscore/specscore/spec/features/openflange-references?op=ask) | [Request change](https://specscore.studio/app/github.com/specscore/specscore/spec/features/openflange-references?op=request-change) |
**Status:** Draft
**Source Ideas:** —

## Summary

OpenFlange references link SpecsCore artifacts and source code to OpenFlange pipes, pipelines, and descriptive information flows. *(Current CLI Implementation Status: Parser-only in `specscore-cli` `pkg/sourceref/openflange.go`; full `scan.go` CLI scan integration, offline pin checks, and cross-repository fragment resolution remain gated on RFC 0005 ratification per `BLK-05`.)*

A spec names the flows, ports, guarantees, and expectations it governs or relies on with `openflange://` URLs; code declares producer, consumer, transform, or contract-implementation relationships with `openflange:` directives. [OpenFlange](https://openflange.org/) defines pipe manifests (`OPENFLANGE.md`), executable pipelines, and descriptive flows (`*.flow.yaml`) in Git repositories. Pins live once per flow repository in `specscore.yaml`, every reference is resolved strictly by lint without implicit network access, and accepted links stay strictly separated from inferred or observed discoveries.

## Problem

Features, requirements, and scenarios frequently govern how information moves across services, databases, pipes, and human processes — for example, whether zero-amount banking transactions must reach a fraud auditor or whether an upstream filter drops them. Without typed, lintable references between SpecsCore and OpenFlange:

- REQs and ACs cite producers, consumers, ports, transforms, and contract assumptions only in fragile prose;
- changing an upstream guarantee or adding a transform gives no traceable path to affected Features, ACs, or Rehearse scenarios;
- statically discovered code flows and runtime telemetry can be confused with explicitly accepted specifications.

## Design Philosophy

- **OpenFlange owns flow and contract semantics.** A flow, port, guarantee, or expectation keeps its own OpenFlange identity and schema; SpecsCore never duplicates OpenFlange manifests or descriptive flow topology.
- **Same URL family as SpecsCore and MeaningGraph.** Same-repository and cross-repository forms, pinning, strictness, and typed code relations follow [source-references](../source-references/README.md), [meaning-references](../meaning-references/README.md), and [decision 0010](../../decisions/0010-references-are-urls.md).
- **Accepted and inferred stay strictly separated.** Committed `openflange://` references and `openflange:` directives are accepted declarations; discovered assumptions, candidate code matches, and observed runtime findings remain distinct with provenance and confidence.

## Behavior

### Reference forms

```text
openflange:///{id}                                   # flow/pipe in the current repository
openflange:///{id}#system:{system-id}                # named system within a local flow
openflange:///{id}#port:{system}.{inputs|outputs}.{port}  # unambiguous system-qualified port
openflange:///{id}#port:{port-id}                    # unique flow-scoped port id
openflange:///{id}#guarantee:{guarantee-id}          # producer guarantee within a local flow
openflange:///{id}#expectation:{expectation-id}      # consumer expectation within a local flow
openflange:///{id}#flow:{flow-id}                    # directed flow edge within a local flow
openflange://{host}/{org}/{repo}/{id}                # flow/pipe in another repository
openflange://{host}/{org}/{repo}/{id}?ref={commit}#port:{system}.outputs.{port}
```

`{id}` is an OpenFlange pipe, pipeline, or descriptive flow identifier. Same-repository references resolve against OpenFlange files in the current repository (`*.flow.yaml`, `OPENFLANGE.md`, `pipeline.yaml`).

#### REQ: openflange-url-forms

An OpenFlange reference in a SpecsCore artifact MUST use `openflange:///{id}` for a flow or pipe in the current repository or `openflange://{host}/{org}/{repo}/{id}` for one in another repository. `{host}`, `{org}`, `{repo}`, and `{id}` MUST be non-empty, URL-safe path segments (`id` MUST match `^[a-z0-9][a-z0-9-]{0,63}$`), compared as written. Any other `openflange:` URL form is a validation error.

#### REQ: openflange-fragment-kinds

An OpenFlange reference MAY carry an intra-flow fragment targeting a specific contract element using one of five prefixes: `#system:{id}`, `#port:{id}`, `#guarantee:{id}`, `#expectation:{id}`, or `#flow:{id}`, where `{id}` matches `^[A-Za-z0-9][A-Za-z0-9._-]*$` (with `#port:{system}.(inputs|outputs).{port}` as the unambiguous form whenever port names repeat across systems without unique port `id`s). Authoring prefixes are matched case-insensitively and canonicalized to lowercase (`system:`, `port:`, `guarantee:`, `expectation:`, `flow:`). Any other fragment or empty fragment identifier is a validation error.

#### REQ: reference-locations

OpenFlange references MAY appear as Markdown links or bare URLs anywhere in the body of a Feature, Idea, Plan, Decision, or Scenario, including inside REQ and AC sections.

#### REQ: flows-header-field

A Feature README MAY declare the primary OpenFlange flows or pipes it specifies or constrains in an optional `**Flows:**` header field as a comma-separated list of `openflange://` references (or `—` for explicit none). When present, `**Flows:**` follows `**Source Ideas:**`, `**Supersedes:**`, and `**Meanings:**` (when present) and precedes `**Grade:**`, which stays the last header line.

### Pinning

```yaml
openflange:
  pins:
    - repo: github.com/acme/banking-flows
      ref: 3b5f1ab0123456789abcdef0123456789abcdef0   # full 40-character commit id
```

#### REQ: one-pin-per-repository

Every cross-repository OpenFlange reference MUST resolve at the commit configured for its repository under `openflange.pins` in `specscore.yaml`. Each repository MUST appear at most once in `openflange.pins`. A cross-repository reference whose repository has no configured pin is an error.

#### REQ: inline-pin-agreement

A cross-repository OpenFlange reference MAY carry `?ref={commit}`. An inline pin that differs from the configured pin for that repository under `openflange.pins` is an error. Same-repository `openflange:///{id}` references MUST NOT carry `?ref=`.

### Validation

#### REQ: nonexistent-target-is-error

`specscore spec lint` MUST resolve every `openflange://` reference against the OpenFlange documents (`*.flow.yaml`, `OPENFLANGE.md`, `pipeline.yaml`) at its configured pin and report as an error any reference whose `{id}` or `#system:`, `#port:`, `#guarantee:`, `#expectation:`, or `#flow:` fragment does not exist, is ambiguous, or whose pinned commit or OpenFlange document cannot be read or parsed. When an OpenFlange document marks `maturity: deprecated`, a reference to it is a warning.

#### REQ: explicit-network

Lint MUST NOT fetch an external OpenFlange repository unless a local checkout or cache is configured or an explicit fetch option is supplied. A reference whose repository is unavailable locally is **unresolved**: an error by default, and a warning only when lint runs with an explicit offline option. It is never silently skipped.

#### REQ: frozen-artifacts

In an Approved, Superseded, Deprecated, or Rejected Decision, and in an archived Idea, whose bodies cannot be edited, an OpenFlange reference that no longer resolves is reported as a warning rather than an error.

### Associating requirements, contracts, and verification

#### REQ: contract-and-flow-association

REQs and ACs MAY reference OpenFlange producers, consumers, ports (`#port:`), directed flows (`#flow:`), transforms, producer guarantees (`#guarantee:`), consumer expectations (`#expectation:`), discovered assumptions, and compatibility findings via `openflange://` URLs. SpecsCore validates that cited targets exist and keeps business requirement ownership in SpecsCore rather than duplicating invariant prose inside OpenFlange.

#### REQ: scenario-flow-verification

A [Scenario](../scenario/README.md) under `spec/features/**/_tests/` MAY reference `openflange://` flow, port, guarantee, or expectation targets to link behavioral proof executed by Rehearse to OpenFlange compatibility assertions and change-propagation checks.

### Code directives

```go
// openflange:produces openflange:///banking-transaction-feed#port:transactions
func PublishTransaction(tx Transaction) error { ... }

// openflange:consumes openflange:///banking-transaction-feed#expectation:require-zero-values
func AuditTransaction(tx Transaction) error { ... }

// openflange:transforms openflange:///banking-transaction-feed#flow:ledger-to-auditor
func FilterZeroAmounts(tx Transaction) (Transaction, bool) { ... }

// openflange:implements openflange://github.com/acme/banking-flows/banking-transaction-feed#guarantee:zero-included
func PreserveZeroAmountEntries(tx Transaction) bool { ... }
```

#### REQ: code-relations

A source comment MAY link code to an OpenFlange target with `openflange:produces {target}`, `openflange:consumes {target}`, `openflange:transforms {target}`, or `openflange:implements {target}` in any comment prefix recognized by [source-references](../source-references/README.md). Unknown relation names, missing targets, and references outside recognized comments MUST be rejected by directive scanning and validation. Canonicalization preserves the relation and target form (`openflange:///{id}` or `openflange://{host}/{org}/{repo}/{id}`) while normalizing fragment prefixes (`#system:`, `#port:`, `#guarantee:`, `#expectation:`, `#flow:`) to lowercase.

#### REQ: relation-targets

Each `openflange:` relation constrains which fragment kinds its target MAY address:

| Relation | Allowed target fragments | Meaning |
|---|---|---|
| `produces` | none, `#system:`, `#flow:`, `#port:`, `#guarantee:` | The symbol emits data for the system/flow/port or upholds the producer guarantee |
| `consumes` | none, `#system:`, `#flow:`, `#port:`, `#expectation:` | The symbol reads data from the system/flow/port or depends on the consumer expectation |
| `transforms` | none, `#system:`, `#flow:`, `#port:` | The symbol transforms or routes items for the system, along the flow, or between ports |
| `implements` | none, `#system:`, `#flow:`, `#port:`, `#guarantee:`, `#expectation:` | The symbol implements the referenced OpenFlange pipe, system, flow, port, guarantee, or expectation contract |

A `produces` directive targeting `#expectation:`, a `consumes` directive targeting `#guarantee:`, or a `transforms` directive targeting `#guarantee:` or `#expectation:` is a validation error.

#### REQ: accepted-not-inferred

Only committed `openflange:` source directives and committed `openflange://` references in SpecsCore artifacts are accepted links. Links inferred from static analysis, CodeGrapher call graphs, OpenFlange `discovered` assumptions, or runtime `observed` telemetry MAY be surfaced as candidates with provenance and confidence, and MUST NOT be reported as accepted links or satisfy lint or verification completeness checks.

### Graph indexing and write-back

#### REQ: provider-indexes-spec-openflange-edges

A code-intelligence provider that indexes SpecsCore and OpenFlange artifacts MUST expose each committed `openflange://` reference as a spec → flow/contract edge carrying the artifact, section (REQ, AC, or Scenario id), target reference, and pin, and MUST expose each `openflange:` directive as a code → flow/contract edge without elevating inferred edges to accepted status.

#### REQ: edits-write-to-owning-repository

A tool that lets a user add, change, or remove a link in a flow or graph view MUST write the change to the file that owns the link — the Feature README, Scenario, OpenFlange flow/manifest, or source comment — through that repository's configured gates and publication policy.

## Dependencies

- [source-references](../source-references/README.md)
- [repo-config](../repo-config/README.md)
- [feature](../feature/README.md)
- [meaning-references](../meaning-references/README.md)
- [scenario](../scenario/README.md)

## Interaction with Other Features

| Feature | Interaction |
|---|---|
| [Source References](../source-references/README.md) | Shares comment-prefix detection, URL authority conventions, and accepted-vs-inferred separation; `openflange:` directives add flow-specific relations (`produces`, `consumes`, `transforms`, `implements`) |
| [Repo Config](../repo-config/README.md) | Adds the optional `openflange.pins` block for pinning cross-repository flow repositories |
| [Feature](../feature/README.md) | Adds the optional `**Flows:**` header field on Feature READMEs |
| [Meaning References](../meaning-references/README.md) | Complements `meaning://` concept references by linking specs and code to concrete data-flow topologies, ports, and operational guarantees |
| [Scenario](../scenario/README.md) | Scenarios cite `openflange://` flows, ports, guarantees, and expectations so Rehearse execution provides verification evidence for flow contracts |
| [Publication Policy Config](../publication-policy-config/README.md) | Governs staging, committing, and pushing edits written back to owning repositories |

## Acceptance Criteria

### AC: openflange-url-and-fragment-validation

**Requirements:** openflange-references#req:openflange-url-forms, openflange-references#req:openflange-fragment-kinds

Valid `openflange:///{id}` and `openflange://{host}/{org}/{repo}/{id}` URLs with optional `#system:`, `#port:`, `#guarantee:`, `#expectation:`, or `#flow:` fragments parse and canonicalize with lowercase fragment prefixes. Unsupported schemes, missing repository/id segments, empty fragment ids, and unknown fragment prefixes fail validation.

### AC: pins-and-header-location-checked

**Requirements:** openflange-references#req:reference-locations, openflange-references#req:flows-header-field, openflange-references#req:one-pin-per-repository, openflange-references#req:inline-pin-agreement

A Feature referencing an existing flow in `**Flows:**`, inside a REQ/AC body, and inside a `_tests/` Scenario lints clean when `openflange.pins` pins the external flow repository. Missing pins, duplicate repository pins, disagreeing inline `?ref=` values, and `?ref=` on same-repository `openflange:///{id}` references fail lint.

### AC: explicit-network-and-frozen-artifacts

**Requirements:** openflange-references#req:nonexistent-target-is-error, openflange-references#req:explicit-network, openflange-references#req:frozen-artifacts

Lint reports non-existent flow or fragment targets in active Features as errors, makes no implicit network fetch when a pinned repository checkout is unavailable (error by default, warning with an explicit offline flag), and reports broken OpenFlange references in Approved Decisions or archived Ideas as warnings.

### AC: flow-associations-and-rehearse-evidence

**Requirements:** openflange-references#req:contract-and-flow-association, openflange-references#req:scenario-flow-verification

REQs, ACs, and Scenarios can address specific producers, consumers, ports, flows, transforms, guarantees, expectations, and compatibility/change-propagation points by `openflange://` URL without duplicating OpenFlange flow YAML inside SpecsCore or business requirement rules inside OpenFlange.

### AC: typed-openflange-code-directives

**Requirements:** openflange-references#req:code-relations, openflange-references#req:relation-targets, openflange-references#req:accepted-not-inferred

`openflange:produces`, `openflange:consumes`, `openflange:transforms`, and `openflange:implements` directives are recognized in supported comment syntaxes and ignored in string literals. Unknown relations, disallowed relation-to-fragment pairs (such as `produces` targeting `#expectation:`), and malformed target URLs fail validation. Discovered assumptions and heuristic suggestions remain distinct from accepted directives.

### AC: provider-indexing-and-writeback

**Requirements:** openflange-references#req:provider-indexes-spec-openflange-edges, openflange-references#req:edits-write-to-owning-repository

An indexing provider exposes accepted spec → flow and code → flow edges separately from inferred candidates, and edits made through a visualization or graph view write back only to the owning repository files through its publication policy.

## Open Questions

- Should `specscore code deps` report `openflange:` directives alongside `specscore:` citations or under a dedicated `--flows` view/command?
- Should a future `Feature` amendment promote `**Flows:**` directly into the `feature.entity.md` typed schema?

---
*This document follows the https://specscore.org/feature-specification*

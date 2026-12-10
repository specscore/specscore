# The Ecosystem

SpecsCore is the specification layer in an open ecosystem for **Meaningful Engineering**: the philosophy that *the ability to change systems must never outgrow our ability to understand and verify them*. Each tool and specification works standalone and composes cleanly through explicit, Git-backed references.

## SpecsCore — The Score

Defines *what* systems must do. An open specification format with strict validation tooling.

- **Format:** Markdown and YAML — version-controlled, portable, no vendor lock-in
- **Tooling:** CLI linter (`specscore spec lint`), code traceability (`specscore code deps`), LSP integration
- **Standalone value:** Write testable features, requirements, acceptance criteria, and decisions linked to code, meanings, and flows

## Rehearse — The Rehearsal

The acceptance-evidence layer: runs a spec's acceptance criteria *for real* and records whether promises hold against executable truth.

- **Real execution, no glue code, no mocks** — scenarios are Markdown with executable steps (`bash`, `sql`, `hurl`, `graphql`) run against real systems
- **Reusable checks** — `**Use:** [label](url) with name=value` invokes parameterized verification units once without copy-pasting
- **Thin acceptance criteria** — ACs capture intent; `specscore rehearse acs` generates summary views and provenance-stamped verification evidence
- **Self-hosting** — Rehearse's own acceptance tests run in CI

*Shipped and working in `specscore-cli`, in active pre-v1 development.*

Learn more: [Rehearse — in plain language](/rehearse) · [Rehearse vs. Established Testing Frameworks](/rehearse-vs-testing-frameworks) · [rehearse.ink](https://rehearse.ink)

## MeaningGraph — Shared Concepts and Data Models

Unifies domain vocabulary and storage-neutral logical data models under one Git-backed registry (`meaninggraph.io`), consolidating **ModelSpec** as its DataModel resource type (`sneat-co/backstage` ADR 0026).

- **Semantic definitions** (`meaning://` URLs) define domain entities, properties, value sets, and relationships independently of any one codebase or schema
- **DataModels** (ModelSpec format, `modelspec://` URLs) describe storage-neutral record types, fields, keys, constraints, references, and enums
- **Optional linkage** — a graph may define only concepts, only DataModels, or both, keeping structure and meaning cleanly separated
- **Integration** — SpecsCore links to concepts via `meaning-references`, links to information flows via `openflange-references`, and validates DataModels via `modelspec-validation`; OpenVaultDB (`ovdb publisher check`) and CodeGrapher consume models directly

[meaninggraph.io](https://meaninggraph.io)

## OpenFlange — Information Flow and Semantic Contracts

Models both executable data-processing pipelines and descriptive cross-system information flows (`openflange.org`).

- **Executable pipes & pipelines** (`openflange.org/pipe/v0.1`, `pipeline/v0.1`) compose portable processing components over NDJSON, Arrow, text, and binary streams
- **Descriptive flows** (`openflange.org/flow/v0.1`) model existing services, databases, hardware, and human/business processes without rewriting them
- **Semantic & operational contracts** pair structural schemas and `meaning://` concept refs with producer guarantees and consumer expectations (cardinality, zero-value completeness, ordering, timing, freshness, units, precision, error semantics, and `specscore:` business invariants)
- **Epistemic modes** separate `declared`, `discovered`, `observed`, and `proposed` flows to surface assumption drift and pre-merge change propagation

[openflange.org](https://openflange.org/)

## CodeGrapher — The Map

Indexes source code into a queryable graph for fast exploration, change-impact analysis, and spec/flow linkage.

- Builds a symbol- and call-level graph across repositories
- Surfaces `specscore:`, `meaninggraph:`, and `openflange:` annotations alongside static call paths
- Distinguishes committed declarations from statically inferred candidate links

[codegrapher.dev](https://codegrapher.dev/)

## SpecsCore.Studio — The Studio

Authors specifications through guided AI workflows and visual graph exploration.

- Guided skills for `ideate`, `specify`, and spec-driven delivery
- Gates implementation on lint-clean, approved SpecsCore artifacts

[specstudio-skills](https://github.com/specscore/specstudio-skills)

## Synchestra — The Performance

Coordinates multi-agent execution across specifications with Git-backed state (`synchestra.io`).

- Orchestrates agent tasks derived from SpecsCore features and plans
- Tracks schema-validated state at every commit

[synchestra.io](https://synchestra.io)

## Meaningful Engineering and Sneat Semantics

- **[Meaningful Engineering](https://meaningfulengineering.org/):** The open engineering philosophy uniting SpecsCore, MeaningGraph, OpenFlange, CodeGrapher, and Rehearse so system understanding, contract verification, and change impact keep pace with AI-accelerated implementation.
- **[Sneat Semantics](https://sneat.co/semantics/):** The intelligence and assurance ecosystem that composes these open specifications and tools to trace semantic meaning, information-flow contracts, drift, and change propagation across repositories (complementing execution tooling in Sneat Dev such as Workbench and Cockpit).

## How They Fit Together

```text
Author intent in SpecsCore & SpecsCore.Studio
         ↓
Define concepts & DataModels in MeaningGraph (incl. ModelSpec)
         ↓
Model executable & descriptive contracts in OpenFlange
         ↓
Map code & dependencies with CodeGrapher
         ↓
Verify behavior & contract assumptions for real with Rehearse
         ↓
Coordinate delivery with Synchestra and Sneat Semantics assurance
```

## Each Tool Standalone, Better Together

Every component delivers standalone value. Use SpecsCore with Jira, Linear, or plain scripts; adopt MeaningGraph whenever logical models or shared domain concepts need a Git-backed registry; model data flows in OpenFlange without rewriting existing services; run Rehearse on any SpecsCore-formatted suite; or combine them for end-to-end Meaningful Engineering traceability.

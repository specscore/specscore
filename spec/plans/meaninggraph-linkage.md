---
format: https://specscore.org/plan-specification
status: Executing
---
# Plan: MeaningGraph Linkage, Domain Behavior and GraphSpec Removal

**Status:** Executing
**Source:** idea:meaninggraph-linkage
**Date:** 2026-10-27
**Owner:** alexander.trakhimenok@gmail.com
**Supersedes:** —

## Summary

Master plan for linking SpecsCore specs to MeaningGraph meanings ([meaninggraph-linkage](../ideas/meaninggraph-linkage.md)), for keeping GraphSpec's behavior half as [domain behavior](../features/domain-behavior/README.md) artifacts ([domain-behavior-artifacts](../ideas/domain-behavior-artifacts.md)), and for removing GraphSpec, which MeaningGraph supersedes ([decision 0015](../decisions/0015-meaninggraph-supersedes-graphspec.md)). The work spans seven repositories: `specscore/specscore` (format), `meaninggraph/core` and `meaninggraph/cli` (address grammar, a `meaning/draft-2` reader, value-set transitions, inverse labels, concept deprecation), `specscore/specscore-cli` (lint), `code-grapher/codegrapher` (indexing, annotations, write-back), SpecsCore Studio (write-back) and `sneat-co/backstage` (first consumer and GraphSpec migration).

## Approach

Three tracks that meet at the backstage migration.

- **Linkage.** Specify meaning references (Task 1) and the same-repository `meaning:///` form in MeaningGraph (Task 3), implement lint (Task 5), indexing with aligned code annotations (Task 7) and write-back (Task 8). Backstage is the MVP consumer (Task 9).
- **Behavior.** Specify Command, Event and Policy as co-located Feature artifacts (Task 2), propose value-set transitions and inverse labels to MeaningGraph (Task 4), and retarget the CLI's existing command, event and policy checks to the new placement and to meaning operands (Task 6). Transition checks verify value existence until Task 4 lands, then allowed pairs.
- **GraphSpec removal, consumer first.** Backstage's `spec/graph/` migrates per decision 0015 — concepts to root-level `*.meaning.yaml`, behavior to domain-behavior artifacts (Task 10). Only then does the CLI drop GraphSpec's vocabulary handling and `specscore graph` (Task 11), and finally this repository deletes the GraphSpec feature and archives its idea, plans and language decisions (Task 12).

## Tasks

### Task 1: Specify meaning references

**Depends-On:** —
**Status:** in_progress

Write the [meaning-references](../features/meaning-references/README.md) feature, which defines the `meaninggraph.pins` repo-config block and the `**Meanings:**` Feature header, and mark GraphSpec Deprecated (both done in the change that adds this plan). Pass the specify gate, then add the matching rows to the [repo-config](../features/repo-config/README.md) and [feature](../features/feature/README.md) specs so their own field tables list the new block and header.

### Task 2: Specify domain behavior

**Depends-On:** 1
**Status:** in_progress

Write the [domain-behavior](../features/domain-behavior/README.md) umbrella and its [command](../features/domain-behavior/command/README.md), [event](../features/domain-behavior/event/README.md) and [policy](../features/domain-behavior/policy/README.md) features (done in this change). Pass the specify gate, then register Command, Event and Policy as Document kinds in the [document types registry](../features/document-types-registry/README.md) with their `spec/features/**/*.{kind}.md` consumer paths, and add co-located behavior files to the [feature](../features/feature/README.md) spec's directory layout.

### Task 3: One meaning-file format and a draft-2 reader (in meaninggraph/core and meaninggraph/cli)

**Depends-On:** 1
**Status:** in_progress

The owner chose a clean cut on 2026-10-27: `meaning/draft-2` is the only format and `meaning/draft-1` is withdrawn (meaninggraph/core#15, decision 0004 there). That change adds `meaning:///{concept}` and, from Task 4's idea, `transitions`, `initial`, `inverse` and `deprecated`/`replaced-by` to `FORMAT.md`, the schema and the reference checker; rewrites every registered graph in draft 2 (one pull request per dataset repository, files moved to the repository root); updates `meaninggraph/registry` and the meaninggraph.io site; and ports `meaninggraph/cli` to draft 2 only. Done when those pull requests are merged, the CLI release that reads only draft 2 is tagged and the registry is repinned. CodeGrapher then moves to that CLI release.

### Task 4: Value-set transitions, inverse labels and concept deprecation (in meaninggraph/core)

**Depends-On:** 2
**Status:** in_progress

Specified together with Task 3 in meaninggraph/core#15 (idea `value-set-transitions-and-inverse-labels`, reviewed; decision 0004). Done when that pull request is merged; the readers ship with Task 3's CLI release.

### Task 5: Lint meaning references (in specscore-cli)

**Depends-On:** 1, 3
**Status:** queued

Parse `meaning://` references and the `**Meanings:**` header, read `meaninggraph.pins`, resolve concepts through the MeaningGraph parser at the pin from a local checkout or cache, and report the errors of meaning-references. No network access unless explicitly allowed. Bump the dogfood `SPECSCORE_VERSION` pin in the same change that first uses the rules here.

### Task 6: Lint domain behavior (in specscore-cli)

**Depends-On:** 2, 5
**Status:** queued

Retarget the command, event and policy parsing and checks of `pkg/graph` to co-located `*.command.md`, `*.event.md` and `*.policy.md` files: placement and identity, unknown keys, references and Feature dependency closure, transition shape and — once Task 4 is released — allowed pairs, event sources and participants, and the policy clause vocabulary with meaning operands. Derive event triggers from `possibleEvents` for `specscore` queries.

### Task 7: Index spec, behavior and meaning edges; align annotations (in codegrapher)

**Depends-On:** 1, 2, 3
**Status:** queued

Emit a `references_meaning` ref from `specdoc` (artifact, REQ/AC section, reference, pin) and resolve it to `meaning_concept` nodes when the graph is indexed, otherwise keep it unresolved. Index behavior artifacts as nodes owned by their Feature, with edges to the concepts they reference and command → event edges. Replace the literal `// meaninggraph: references ` match in `semantic/build.go` with the `meaninggraph:{relation}` grammar on the source-references comment scanner (any comment syntax, `implements`/`references`, unknown relation is an error), keeping the old spelling readable with a deprecation diagnostic. Add the triangulation queries named in the meaninggraph-linkage idea.

### Task 8: Write graph edits back to source repositories (in codegrapher and SpecsCore Studio)

**Depends-On:** 7
**Status:** queued

Turn add, change and remove of a link in the viewer into a minimal patch of the owning file and hand it to the owning repository's publication policy; show it pending until merged and re-indexed; store no link state.

### Task 9: First consumer (in sneat-co/backstage)

**Depends-On:** 7, 10
**Status:** queued

Pin `meaninggraph/core` in backstage `specscore.yaml`, add `**Meanings:**` and inline references to the Features that own the migrated concepts, and run lint and CodeGrapher over the result.

### Task 10: Migrate backstage GraphSpec content (in sneat-co/backstage)

**Depends-On:** 5, 6
**Status:** queued

Convert `spec/graph/` per the decision 0015 mapping: move each module's `models/*.hcl` to `models/<module>.modelspec.hcl` at the repository root; turn entities, lifecycles and relationships (many-to-many ones into association entities) into root-level `*.meaning.yaml` files, one per GraphSpec module that has concepts, whose `models` maps list those files — a models-only module such as `calendarius` is listed in the map of each meaning file that uses it, with one path per short name across all files; commands, events and policies into domain-behavior artifacts in the Features that own them, with module `dependsOn` re-expressed as those Features' `## Dependencies`; Tier-1 `rules:` into Feature REQs. Re-create the pilot's intentional error probes against the new shapes (unknown event, unknown state value, unknown policy operand), then delete `spec/graph/` and retarget links to it. Keep `spec/graph/pilot-notes.md` and `family-pilot-notes.md` as research.

### Task 11: Remove GraphSpec vocabulary handling and `specscore graph` (in specscore-cli)

**Depends-On:** 10
**Status:** queued

Delete the entity, relationship and module handling of `pkg/graph`, `internal/cli/graph.go`, the GraphSpec lint catalog entries and the `cli/graph` feature specs; keep the domain-behavior checks from Task 6 and `modelspec-validation`. Release with notes naming decision 0015 and the migration.

### Task 12: Remove GraphSpec from the format repository

**Depends-On:** 11
**Status:** queued

Delete `spec/features/graphspec/`, archive the `graphspec` idea and the `v1-readiness` plan, move decisions 0004, 0005, 0006, 0009, 0012 and 0013 to `spec/decisions/archived/` as Deprecated (0007 stays, as amended by decision 0015), and remove GraphSpec from `README.md`, `ROADMAP.md` and `docs/`.

## Open Questions

None at this time.

---
*This document follows the https://specscore.org/plan-specification*

---
format: https://specscore.org/scenarios-index-specification
---

# Scenarios: Decisions Index

Test scenarios for the [Decisions Index](../README.md) specification.

| Scenario | Validates |
|---|---|
| [wrong-list-section-heading-rejected](wrong-list-section-heading-rejected.md) | [decisions-index#ac:list-section-heading](../README.md#ac-list-section-heading), [decisions-index#req:list-section-heading](../README.md#req-list-section-heading) |
| [missing-index-columns-rejected](missing-index-columns-rejected.md) | [decisions-index#ac:index-table](../README.md#ac-index-table), [decisions-index#req:index-columns](../README.md#req-index-columns) |
| [archived-decision-in-active-index-rejected](archived-decision-in-active-index-rejected.md) | [decisions-index#ac:index-table](../README.md#ac-index-table), [decisions-index#req:status-excludes-archived](../README.md#req-status-excludes-archived) |
| [out-of-order-rows-rejected](out-of-order-rows-rejected.md) | [decisions-index#ac:index-table](../README.md#ac-index-table), [decisions-index#req:numeric-ordering](../README.md#req-numeric-ordering) |
| [archived-index-out-of-order-rejected](archived-index-out-of-order-rejected.md) | [decisions-index#ac:archived-index](../README.md#ac-archived-index), [decisions-index#req:archived-index-chronological](../README.md#req-archived-index-chronological) |
| [missing-adherence-footer-rejected](missing-adherence-footer-rejected.md) | [decisions-index#ac:adherence-footer](../README.md#ac-adherence-footer), [decisions-index#req:adherence-footer](../README.md#req-adherence-footer) |

## Open Questions

None at this time.

---
*This document follows the https://specscore.org/scenarios-index-specification*

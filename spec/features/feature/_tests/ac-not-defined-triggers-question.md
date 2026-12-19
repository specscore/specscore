---
format: https://specscore.org/scenario-specification
---

# Scenario: Undefined ACs trigger a mandatory Open Question

**Validates:** [feature#ac:empty-state-text](../README.md#ac-empty-state-text), [feature#req:ac-section](../README.md#req-ac-section)

## Steps

GIVEN a feature README where the Acceptance Criteria section reads "Not defined yet."
AND the Open Questions section does not include "Acceptance criteria not yet defined for this feature."
WHEN the spec linter validates the feature
THEN the linter reports an error: missing required Open Question for undefined ACs
AND the validation fails

---
*This document follows the https://specscore.org/scenario-specification*

---
format: https://specscore.org/scenario-specification
---

# Scenario: Undefined ACs without corresponding Open Question fails validation

**Validates:** [acceptance-criteria#ac:empty-section-handling](../README.md#ac-empty-section-handling), [acceptance-criteria#req:open-question-linkage](../README.md#req-outstanding-question-linkage)

## Steps

GIVEN a feature README where the Acceptance Criteria section reads "Not defined yet."
AND the Open Questions section does not include "Acceptance criteria not yet defined for this feature."
WHEN the spec linter validates the feature
THEN the linter reports an error: missing required Open Question for undefined ACs
AND the validation fails

---
*This document follows the https://specscore.org/scenario-specification*

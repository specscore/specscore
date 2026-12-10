---
format: https://specscore.md/scenario-specification
---

# Rehearse: Formal model is sound

**Status:** pending
**Verifies:** credit-wallet#ac:formal-model-sound

Scenario source: [../README.md](../README.md) → `### AC: formal-model-sound`.

Scenario: the Lean model builds and its linked propositions pass the audit
Given the Lean wallet project at `$LEAN_WALLET_DIR` and its approved proposition fingerprints
When the model is built and `formal-audit` runs against `formal-approvals.json`
Then the audit result is `pass`: no placeholder, no unapproved axiom, every witness present, every approved proposition unchanged.

This scenario is evidence about the **model**, not about the Go code.

```bash
WORK="$PWD"
cd "${LEAN_WALLET_DIR:?set LEAN_WALLET_DIR to the absolute path of examples/lean-wallet}"
command -v lake >/dev/null || { echo "INCONCLUSIVE: lake (Lean 4) is not installed; nothing was verified"; exit 1; }
lake build Wallet formal-audit
if ! lake exe formal-audit --approvals formal-approvals.json Wallet > "$WORK/audit.json"; then
  echo "audit failed:"; cat "$WORK/audit.json"; exit 1
fi
grep -q '"result": "pass"' "$WORK/audit.json"
echo "linked propositions: $(grep -c '"declaration"' "$WORK/audit.json")"
```

---
*This document follows the https://specscore.md/scenario-specification*

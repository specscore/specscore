---
format: https://specscore.md/scenario-specification
---

# Rehearse: Unacceptable proofs are rejected

**Status:** pending
**Verifies:** credit-wallet#ac:unacceptable-proofs-rejected

Scenario source: [../README.md](../README.md) → `### AC: unacceptable-proofs-rejected`.

Scenario: a green build is not a verified proof
Given formalizations in `Failing/` that each cheat in one way, and a model with a bonus-first bug
When each is built with `lake build` and then audited with `formal-audit`
Then every cheating formalization builds with exit code 0, the audit fails each with the matching violation, and the buggy model fails to build.

```bash
WORK="$PWD"
cd "${LEAN_WALLET_DIR:?set LEAN_WALLET_DIR to the absolute path of examples/lean-wallet}"
command -v lake >/dev/null || { echo "INCONCLUSIVE: lake (Lean 4) is not installed; nothing was verified"; exit 1; }
lake build formal-audit
expect_audit() {
  mod="$1"; want="$2"; shift 2
  lake build "Failing.$mod" > "$WORK/$mod.build.log" 2>&1 || { echo "Failing.$mod should build"; cat "$WORK/$mod.build.log"; exit 1; }
  if lake exe formal-audit "$@" "Failing.$mod" > "$WORK/$mod.audit.json"; then
    echo "audit passed Failing.$mod; it must fail"; exit 1
  fi
  grep -q "$want" "$WORK/$mod.audit.json" || { echo "Failing.$mod: expected $want"; cat "$WORK/$mod.audit.json"; exit 1; }
  echo "Failing.$mod: build exit 0, audit fails with $want"
}
expect_audit Sorry uses-sorry
expect_audit CustomAxiom disallowed-axiom
expect_audit NativeDecide native_decide
expect_audit Vacuous no-nonvacuity-witness
expect_audit Weakened statement-changed-since-approval --approvals formal-approvals.json
grep -q "approved-proposition-missing" "$WORK/Weakened.audit.json"
if lake build Failing.BonusFirst > "$WORK/bonus-first.log" 2>&1; then
  echo "the bonus-first model must not build"; exit 1
fi
grep -q "omega could not prove the goal" "$WORK/bonus-first.log"
echo "Failing.BonusFirst: build fails, omega reports a counterexample"
```

---
*This document follows the https://specscore.md/scenario-specification*

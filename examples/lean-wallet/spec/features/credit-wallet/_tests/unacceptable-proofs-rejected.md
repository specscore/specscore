---
format: https://specscore.md/scenario-specification
---

# Rehearse: Unacceptable proofs are rejected

**Status:** pending
**Verifies:** credit-wallet#ac:unacceptable-proofs-rejected

Scenario source: [../README.md](../README.md) → `### AC: unacceptable-proofs-rejected`.

Scenario: a green build is not a verified proof
Given formalizations in `Failing/` that each cheat in one way, a model with a bonus-first bug, and a copy of the project whose model was changed after approval
When each is built with `lake build` and then audited with `formal-audit`
Then every cheating formalization builds with exit code 0, the audit fails each with the matching violation, the changed model fails the approval check, and the buggy model fails to build.

```bash
set -euo pipefail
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
  grep -Eq "\"$want" "$WORK/$mod.audit.json" || { echo "Failing.$mod: expected violation $want"; cat "$WORK/$mod.audit.json"; exit 1; }
  echo "Failing.$mod: build exit 0, audit fails with $want"
}
expect_audit Sorry 'uses-sorry"'
expect_audit CustomAxiom 'disallowed-axiom:Failing\.CustomAxiom\.'
expect_audit NativeDecide 'disallowed-axiom:[^"]*native_decide'
expect_audit UnsafeDef 'declaration-is-not-a-theorem"'
expect_audit Vacuous 'no-nonvacuity-witness"'
expect_audit BadWitness 'nonvacuity-witness-wrong-statement"'
expect_audit CompiledOverride 'model-uses-implemented-by:Failing\.CompiledOverride\.spendableOverridden"'
grep -q '"model-csimp-Failing.CompiledOverride.spendableRewritten_is_nothing-uses-sorry"' "$WORK/CompiledOverride.audit.json"
expect_audit Weakened 'statement-changed-since-approval"' --approvals formal-approvals.json
grep -q '"approved-proposition-missing:' "$WORK/Weakened.audit.json"
# A model change behind approved statements needs re-approval, even when every proof still passes.
CHANGED="$(mktemp -d)"
cp -R lakefile.toml lean-toolchain lake-manifest.json formal-approvals.json Audit.lean Oracle.lean Wallet.lean Wallet "$CHANGED/"
sed -i.bak 's/^def unitCents : Nat := 100$/def unitCents : Nat := 50 + 50/' "$CHANGED/Wallet/Credits/Model.lean"
grep -q '^def unitCents : Nat := 50 + 50$' "$CHANGED/Wallet/Credits/Model.lean"
(cd "$CHANGED" && lake build Wallet formal-audit > "$WORK/changed.build.log" 2>&1)
if (cd "$CHANGED" && lake exe formal-audit --approvals formal-approvals.json Wallet > "$WORK/changed.audit.json"); then
  echo "audit passed a model changed after approval; it must fail"; exit 1
fi
grep -q '"model-changed-since-approval"' "$WORK/changed.audit.json"
if grep -q '"statement-changed-since-approval"' "$WORK/changed.audit.json"; then
  echo "the statements did not change; only the model did"; exit 1
fi
rm -rf "$CHANGED"
echo "changed model: proofs still build, audit fails with model-changed-since-approval"
if lake build Failing.BonusFirst > "$WORK/bonus-first.log" 2>&1; then
  echo "the bonus-first model must not build"; exit 1
fi
grep -q "omega could not prove the goal" "$WORK/bonus-first.log"
echo "Failing.BonusFirst: build fails, omega reports a counterexample"
```

---
*This document follows the https://specscore.md/scenario-specification*

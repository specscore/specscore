import Wallet.Credits.Model

/-! Not acceptable under the default policy: `native_decide` trusts the
compiler, and Lean records that trust as an extra axiom. The claim is true, but
`formal-audit` reports the compiler axiom. The MVP allows no axiom beyond the
standard three. -/

namespace Failing.NativeDecide
open Wallet.Credits

/-- Rejection of an oversized reservation on one concrete wallet.

-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/lean-wallet/spec/features/credit-wallet#req:reject-insufficient
-/
theorem rejects_example :
    (match reserve ⟨250, 3⟩ 6 with | .error _ => true | .ok _ => false) = true := by
  native_decide

end Failing.NativeDecide

import Wallet.Credits.Model

/-!
# Two-balance credit wallet: executable examples

Concrete input/output pairs, checked by the kernel when the file compiles
(`rfl` evaluates the model). They are behaviour examples a reader can check by
eye, and the same cases seed the differential test against the Go mirror.
-/

namespace Wallet.Credits

-- 10.00 paid + 30 bonus; reserve 4 units: all four from paid.
example : reserve ⟨1000, 30⟩ 4 = .ok (⟨600, 30⟩, ⟨4, 0⟩) := rfl
-- 2.50 paid + 3 bonus; reserve 4: two whole paid units, then two bonus; 0.50 stays.
example : reserve ⟨250, 3⟩ 4 = .ok (⟨50, 1⟩, ⟨2, 2⟩) := rfl
-- 0.99 paid + 0 bonus: nothing spendable.
example : reserve ⟨99, 0⟩ 1 = .error .insufficient := rfl
-- Zero units is not a reservation.
example : reserve ⟨1000, 30⟩ 0 = .error .insufficient := rfl
-- More than spendable (2 paid + 3 bonus = 5).
example : reserve ⟨250, 3⟩ 6 = .error .insufficient := rfl
-- Release gives back exactly what was held.
example : release ⟨50, 1⟩ ⟨2, 2⟩ = ⟨250, 3⟩ := rfl
-- Partial cash-out still forfeits all bonus.
example : cashOut ⟨250, 3⟩ 100 = .ok (⟨150, 0⟩, ⟨100, 3⟩) := rfl
-- 0 means the whole paid balance.
example : cashOut ⟨250, 3⟩ 0 = .ok (⟨0, 0⟩, ⟨250, 3⟩) := rfl
-- Cannot cash out more than is paid in.
example : cashOut ⟨250, 3⟩ 251 = .error .exceedsPaidBalance := rfl

end Wallet.Credits

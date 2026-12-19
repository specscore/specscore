def canReserve (booked capacity : Nat) : Bool :=
  decide (booked < capacity)

/-- A seat is bookable whenever capacity remains.
-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/seat-limit/spec/features/seat-limit#req:admit-with-room
-/
theorem admitsWithRoom (booked capacity : Nat) (room : booked < capacity) :
    canReserve booked capacity = true := by
  simp [canReserve, room]

/-- At or above capacity, refuse the booking.
-- specscore:formalizes https://specscore.org/github.com/specscore/specscore/examples/seat-limit/spec/features/seat-limit#req:reject-when-full
-/
theorem refusesFull (booked capacity : Nat) (full : capacity ≤ booked) :
    canReserve booked capacity = false := by
  have noRoom : ¬ booked < capacity := Nat.not_lt_of_ge full
  simp [canReserve, noRoom]

example : canReserve 3 3 = false := by decide

def main : IO Unit := do
  for (booked, capacity) in [(2, 3), (3, 3), (4, 3), (0, 0)] do
    IO.println (canReserve booked capacity)

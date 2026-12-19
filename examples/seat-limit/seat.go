package seats

// specscore:implements https://specscore.org/github.com/specscore/specscore/examples/seat-limit/spec/features/seat-limit#req:admit-with-room
// specscore:implements https://specscore.org/github.com/specscore/specscore/examples/seat-limit/spec/features/seat-limit#req:reject-when-full
func canReserve(booked, capacity uint) bool {
	return booked < capacity
}

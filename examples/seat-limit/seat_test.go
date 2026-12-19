package seats

import (
	"os/exec"
	"strconv"
	"strings"
	"testing"
)

// specscore:verifies https://specscore.org/github.com/specscore/specscore/examples/seat-limit/spec/features/seat-limit#ac:capacity-boundary
func TestCapacityBoundary(t *testing.T) {
	cases := []struct {
		booked, capacity uint
		want             bool
	}{{2, 3, true}, {3, 3, false}, {4, 3, false}, {0, 0, false}}

	out, err := exec.Command("lean", "--run", "SeatLimit.lean").CombinedOutput()
	if err != nil {
		t.Fatalf("Lean oracle: %v\n%s", err, out)
	}
	lines := strings.Fields(string(out))
	if len(lines) != len(cases) {
		t.Fatalf("expected %d oracle answers, got %q", len(cases), out)
	}
	for i, c := range cases {
		model, err := strconv.ParseBool(lines[i])
		if err != nil || model != c.want {
			t.Errorf("Lean with %d/%d booked: got %q, want %t", c.booked, c.capacity, lines[i], c.want)
		}
		if got := canReserve(c.booked, c.capacity); got != model {
			t.Errorf("Go with %d/%d booked: got %t, Lean expects %t", c.booked, c.capacity, got, model)
		}
	}
}

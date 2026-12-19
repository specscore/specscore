#!/usr/bin/env bash
# Runs each deliberate change in an independent disposable copy.
set -euo pipefail

src="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
export GOCACHE="$tmp/go-build-cache"

for tool in git python3 specscore lean go; do
  command -v "$tool" >/dev/null || { echo "Missing tool: $tool" >&2; exit 1; }
done

copy_case() {
  local repo_dir="$tmp/$1"
  local case_dir="$repo_dir/examples/seat-limit"
  mkdir -p "$case_dir"
  cp -R "$src/spec" "$src/specscore.yaml" "$src/SeatLimit.lean" \
    "$src/go.mod" "$src/seat.go" "$src/seat_test.go" "$case_dir/"
  git -C "$repo_dir" init -q
  # Keep the canonical repository identity; none of these commands use the network.
  git -C "$repo_dir" remote add origin https://github.com/specscore/specscore.git
  git -C "$repo_dir" add .
  cd "$case_dir"
}

edit() {
  python3 - "$@" <<'PY'
from pathlib import Path
import sys
p, old, new = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
data = p.read_text()
assert data.count(old) == 1, (p, old)
p.write_text(data.replace(old, new))
PY
}

lint() {
  specscore spec lint --no-telemetry && specscore code deps --check --no-telemetry
}

must_fail() {
  local expected="$1"
  shift
  if "$@" >"$tmp/failure.log" 2>&1; then
    echo "Expected failure, but passed: $*" >&2
    exit 1
  fi
  if ! grep -Fi -- "$expected" "$tmp/failure.log"; then
    cat "$tmp/failure.log" >&2
    echo "Failed for an unexpected reason: $*" >&2
    exit 1
  fi
}

printf '\n=== Baseline: links, proof, and Go/Lean conformance ===\n'
copy_case baseline
lint
lean SeatLimit.lean
go test -count=1 ./...

printf '\n=== Text spec: rename a requirement without updating references ===\n'
copy_case text
edit spec/features/seat-limit/README.md '#### REQ: reject-when-full' '#### REQ: refuse-at-capacity'
specscore spec lint --no-telemetry
must_fail 'reject-when-full' specscore code deps --check --no-telemetry

printf '\n=== AC: rename the criterion without updating the test link ===\n'
copy_case ac
edit spec/features/seat-limit/README.md '### AC: capacity-boundary' '### AC: booking-boundary'
specscore spec lint --no-telemetry
must_fail 'capacity-boundary' specscore code deps --check --no-telemetry

printf '\n=== Lean: introduce an off-by-one in the model ===\n'
copy_case lean
edit SeatLimit.lean 'decide (booked < capacity)' 'decide (booked ≤ capacity)'
lint
must_fail 'canReserve 3 3 = false' lean SeatLimit.lean

printf '\n=== Go: introduce the same off-by-one in the implementation ===\n'
copy_case go
edit seat.go 'return booked < capacity' 'return booked <= capacity'
lint
lean SeatLimit.lean
must_fail 'Go with 3/3 booked: got true, Lean expects false' go test -count=1 ./...

printf '\nBaseline passed. All four changes were caught as expected.\n'

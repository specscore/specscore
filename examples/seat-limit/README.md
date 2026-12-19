# Seat Limit: four layers, four deliberate failures

From the repository root, run `bash examples/seat-limit/run-demo.sh` with Specs Core CLI 0.68.1, Lean 4.36.0, Go 1.25.0, Git, and Python 3 on PATH. The script runs independent copies in a temporary directory. The fixture's Git remote is a local identity only: no push, fetch, or real booking.

- [Feature spec](spec/features/seat-limit/README.md): two Markdown requirements and one acceptance criterion (AC) bundling them.
- [Lean model](SeatLimit.lean): two theorems use `specscore:formalizes` to point to those requirements. The model also produces answers for concrete examples.
- [Go implementation](seat.go): `specscore:implements` points to the same requirements.
- [Go conformance test](seat_test.go): `specscore:verifies` points to the AC. The test checks Lean's answers against expected behavior and compares Go against those answers.

| Deliberate change | Check that should fail |
| --- | --- |
| Rename the Markdown requirement, leaving references unchanged | `specscore code deps --check` rejects the stale Lean and Go links; structural lint did not flag the AC metadata |
| Rename the AC, leaving the test link unchanged | `specscore code deps --check` rejects the stale test link |
| Change Lean's comparison from `<` to `≤` | Lint still passes; Lean rejects the proof and 3-of-3 example |
| Change Go's comparison from `<` to `<=` | Lint and Lean still pass; the Go test rejects the result at 3 of 3 |

A green link check is not a semantic check. Editing prose without changing its anchor may leave lint green. A reviewed text digest can flag stale approval; human review still decides whether the Lean statement means what the prose says. Go conformance here is evidence for four examples, not proof for every input or for concurrent booking.

Background: [Lean as Specification](https://specscore.org/lean-as-specification/).

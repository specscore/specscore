import Lean.Data.Json
import Wallet.Credits.Model

/-!
# wallet-oracle: the formal model as an executable reference

Reads one JSON request per line on stdin and writes one JSON result per line on
stdout, using the very definitions the proofs are about (`Wallet.Credits`).
An implementation in another language is checked against it by sending the
same requests to both and comparing results (differential testing).

Requests:
  {"op":"reserve","paidCents":250,"bonus":3,"n":4}
  {"op":"release","paidCents":50,"bonus":1,"holdPaid":2,"holdBonus":2}
  {"op":"cashOut","paidCents":250,"bonus":3,"amountCents":100}

Results:
  {"ok":true,"paidCents":50,"bonus":1,"holdPaid":2,"holdBonus":2}
  {"ok":false,"error":"insufficient"}

Numbers are arbitrary-precision on both sides of the Lean JSON codec. A
malformed request is answered with {"ok":false,"error":"bad-request: ..."} and
makes the process exit non-zero at the end, so a broken harness cannot pass.
-/

open Lean Wallet.Credits

def rejectionName : Rejection → String
  | .insufficient => "insufficient"
  | .exceedsPaidBalance => "exceeds-paid-balance"

def nat (j : Json) (k : String) : Except String Nat := j.getObjValAs? Nat k

def handle (j : Json) : Except String Json := do
  let op ← j.getObjValAs? String "op"
  let c : Credits := ⟨← nat j "paidCents", ← nat j "bonus"⟩
  match op with
  | "reserve" =>
    match reserve c (← nat j "n") with
    | .ok (c', h) => pure <| Json.mkObj [("ok", true), ("paidCents", c'.paidCents),
        ("bonus", c'.bonus), ("holdPaid", h.paid), ("holdBonus", h.bonus)]
    | .error e => pure <| Json.mkObj [("ok", false), ("error", rejectionName e)]
  | "release" =>
    let c' := release c ⟨← nat j "holdPaid", ← nat j "holdBonus"⟩
    pure <| Json.mkObj [("ok", true), ("paidCents", c'.paidCents), ("bonus", c'.bonus)]
  | "cashOut" =>
    match cashOut c (← nat j "amountCents") with
    | .ok (c', r) => pure <| Json.mkObj [("ok", true), ("paidCents", c'.paidCents),
        ("bonus", c'.bonus), ("paidOutCents", r.paidOutCents),
        ("forfeitedBonus", r.forfeitedBonus)]
    | .error e => pure <| Json.mkObj [("ok", false), ("error", rejectionName e)]
  | other => throw s!"unknown op {other}"

partial def loop (stdin : IO.FS.Stream) (stdout : IO.FS.Stream) (bad : Nat) : IO Nat := do
  let line ← stdin.getLine
  if line.isEmpty then return bad
  let line := line.trimAscii.toString
  if line.isEmpty then loop stdin stdout bad else
  let out := match Json.parse line >>= handle with
    | .ok j => (j, bad)
    | .error msg => (Json.mkObj [("ok", false), ("error", s!"bad-request: {msg}")], bad + 1)
  stdout.putStrLn out.1.compress
  loop stdin stdout out.2

def main : IO UInt32 := do
  let bad ← loop (← IO.getStdin) (← IO.getStdout) 0
  (← IO.getStdout).flush
  return if bad == 0 then 0 else 2

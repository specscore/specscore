import Lean

/-!
# formal-audit: per-declaration evidence for SpecsCore

A compiler exit code says the files elaborated. It does not say that the
propositions are proved without placeholders, that no custom axiom was added,
that hypotheses can hold, or that an approved proposition kept its meaning.
This tool loads compiled modules and reports, for every declaration whose doc
comment carries a `specscore:formalizes` directive:

* `statement`   — the proposition, pretty-printed;
* `fingerprint` — a hash of the proposition (stable for one toolchain);
* `axioms`      — every axiom the proof depends on, transitively;
* `nonvacuous`  — whether a `<name>.nonvacuous` witness exists;
* `violations`  — policy failures (see below).

Policy:
* axioms must be among `propext`, `Classical.choice`, `Quot.sound`
  (`sorryAx`, custom axioms and `native_decide`'s compiler axioms are refused);
* a proposition with a hypothesis needs a `.nonvacuous` witness;
* with `--approvals FILE`, every approved declaration must still exist and its
  fingerprint must match the approved one, so a weakened or deleted
  proposition fails instead of passing quietly.

Usage: formal-audit [--approvals FILE] [--write-approvals FILE] MODULE...
Exit 0 when every check passes, 1 on a violation, 2 on a usage error.
-/

open Lean Meta

def allowedAxioms : List Name := [``propext, ``Classical.choice, ``Quot.sound]

def directivePrefix : String := "specscore:formalizes "

/-- `specscore:formalizes <url>` targets found in a doc comment. -/
def formalizesTargets (doc : String) : List String :=
  doc.splitOn "\n" |>.filterMap fun line =>
    let l := line.trimAscii.toString
    if l.startsWith directivePrefix then
      some ((l.drop directivePrefix.length).trimAscii.toString.replace "-/" "" |>.trimAscii.toString)
    else none

/-- True when some explicit binder of the statement is itself a proposition. -/
def hasHypothesis (type : Expr) : MetaM Bool :=
  forallTelescope type fun xs _ => xs.anyM fun x => do isProp (← inferType x)

structure Finding where
  name : Name
  kind : String
  targets : List String
  statement : String
  fingerprint : String
  axioms : Array Name
  nonvacuous : Option Bool
  violations : Array String
  deriving Inhabited

def Finding.render (f : Finding) : Json :=
  Json.mkObj [
    ("declaration", toJson f.name.toString),
    ("kind", toJson f.kind),
    ("formalizes", toJson f.targets),
    ("statement", toJson f.statement),
    ("fingerprint", toJson f.fingerprint),
    ("axioms", toJson (f.axioms.map (·.toString))),
    ("nonvacuous", match f.nonvacuous with | some b => toJson b | none => Json.null),
    ("violations", toJson f.violations)]

def auditDecl (name : Name) (ci : ConstantInfo) (targets : List String) : MetaM Finding := do
  let env ← getEnv
  let axioms ← collectAxioms name
  let statement := toString (← ppExpr ci.type)
  let kind := match ci with
    | .thmInfo _ => "theorem" | .defnInfo _ => "def" | .axiomInfo _ => "axiom" | _ => "other"
  let mut violations := #[]
  for ax in axioms do
    unless allowedAxioms.contains ax do
      violations := violations.push (if ax == ``sorryAx then "uses-sorry" else s!"disallowed-axiom:{ax}")
  if kind == "axiom" then
    violations := violations.push "declaration-is-an-axiom"
  let needsWitness ← hasHypothesis ci.type
  let nonvacuous := if needsWitness then some (env.contains (name ++ `nonvacuous)) else none
  if nonvacuous == some false then
    violations := violations.push "no-nonvacuity-witness"
  return { name, kind, targets, statement, axioms, nonvacuous, violations,
           fingerprint := s!"{ci.type.hash}" }

def loadApprovals (path : System.FilePath) : IO (List (String × String)) := do
  let j ← IO.ofExcept (Json.parse (← IO.FS.readFile path))
  let obj ← IO.ofExcept (j.getObjVal? "approved")
  match obj with
  | .obj kvs => kvs.toList.mapM fun (k, v) => do
      return (k, ← IO.ofExcept (v.getObjValAs? String "fingerprint"))
  | _ => throw (IO.userError "approvals: \"approved\" must be an object")

def main (args : List String) : IO UInt32 := do
  let rec parse (as : List String) (appr wr : Option String) (mods : List String) :=
    match as with
    | "--approvals" :: f :: rest => parse rest (some f) wr mods
    | "--write-approvals" :: f :: rest => parse rest appr (some f) mods
    | m :: rest => parse rest appr wr (mods ++ [m])
    | [] => (appr, wr, mods)
  let (approvalsPath, writePath, mods) := parse args none none []
  if mods.isEmpty then
    IO.eprintln "usage: formal-audit [--approvals FILE] [--write-approvals FILE] MODULE..."
    return 2
  initSearchPath (← findSysroot)
  -- Deliberately NOT calling `enableInitializersExecution`: it would run code
  -- from the audited modules inside the auditor. Statements therefore print
  -- without user notation (e.g. `instHAdd.hAdd a b` for `a + b`).
  let modNames := mods.map String.toName
  let env ← importModules (modNames.toArray.map fun m => { module := m }) {}
  let ctx : Core.Context := { fileName := "<formal-audit>", fileMap := default }
  let findings ← Prod.fst <$> (Core.CoreM.toIO (MetaM.run' do
      let mut out : Array Finding := #[]
      for (name, ci) in (← getEnv).constants.toList do
        let some idx := (← getEnv).getModuleIdxFor? name | continue
        let modName := (← getEnv).header.moduleNames[idx.toNat]!
        unless modNames.any (fun m => m == modName || m.isPrefixOf modName) do continue
        let some doc ← findDocString? (← getEnv) name | continue
        let targets := formalizesTargets doc
        if targets.isEmpty then continue
        out := out.push (← auditDecl name ci targets)
      return out.qsort (fun a b => a.name.toString < b.name.toString)) ctx { env })
  let mut findings := findings
  let mut extra : Array String := #[]
  if let some p := approvalsPath then
    for (decl, fp) in ← loadApprovals p do
      match findings.findIdx? (·.name.toString == decl) with
      | none => extra := extra.push s!"approved-proposition-missing:{decl}"
      | some i =>
        if findings[i]!.fingerprint != fp then
          findings := findings.modify i fun f =>
            { f with violations := f.violations.push "statement-changed-since-approval" }
  if let some p := writePath then
    let approved := Json.mkObj (findings.toList.map fun f =>
      (f.name.toString, Json.mkObj [("fingerprint", toJson f.fingerprint),
                                    ("statement", toJson f.statement)]))
    IO.FS.writeFile p ((Json.mkObj [("toolchain", toJson Lean.versionString),
                                    ("approved", approved)]).pretty ++ "\n")
  let failed := extra.size + (findings.filter (·.violations.size > 0)).size
  let report := Json.mkObj [
    ("provider", toJson "lean4"),
    ("toolchain", toJson Lean.versionString),
    ("modules", toJson mods),
    ("policy", Json.mkObj [("allowedAxioms", toJson (allowedAxioms.map (·.toString))),
                           ("requireNonvacuityWitness", toJson true),
                           ("approvals", toJson approvalsPath)]),
    ("declarations", toJson (findings.map Finding.render)),
    ("violations", toJson extra),
    ("result", toJson (if failed == 0 then "pass" else "fail"))]
  IO.println report.pretty
  return if failed == 0 then 0 else 1

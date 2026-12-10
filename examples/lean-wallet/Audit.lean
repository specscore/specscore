import Lean

/-!
# formal-audit: per-declaration evidence for SpecsCore

A compiler exit code says the files elaborated. It does not say that the
propositions are proved without placeholders, that no custom axiom was added,
that hypotheses can hold, or that an approved proposition kept its meaning.
This tool loads compiled modules and reports, for every declaration whose doc
comment carries a `-- specscore:formalizes <url>` line:

* `statement`   — the proposition, pretty-printed;
* `fingerprint` — a hash of the proposition (stable for one toolchain);
* `model`       — a hash of every project definition the proposition depends
  on, transitively (`modelDeps` lists them);
* `axioms`      — every axiom the proof depends on, transitively;
* `nonvacuous`  — whether a valid `<name>.nonvacuous` witness exists;
* `violations`  — policy failures (see below).

Policy:
* a linked declaration must be a theorem (not an axiom, `def`, `opaque` or
  `unsafe def`, which could inhabit a proposition without a kernel-checked proof);
* axioms must be among `propext`, `Classical.choice`, `Quot.sound`
  (`sorryAx`, custom axioms and `native_decide`'s compiler axioms are refused);
* a proposition with a hypothesis needs a witness `<name>.nonvacuous`: a
  theorem, under the same axiom policy, whose statement is exactly
  "there are values of the data binders for which all hypotheses hold";
* no project definition behind a proposition may carry `@[implemented_by]` or
  `@[extern]`: the compiled oracle would then run different code from the one
  the proofs are about;
* every `@[csimp]` rewrite of such a definition must pass the axiom policy, and
  no project module may register a `@[csimp]` rewrite of a toolchain function
  (the audit cannot tell which compiled code such a rewrite reaches);
* with `--approvals FILE`, every linked declaration must be approved;
* with `--approvals FILE`, every approved declaration must still exist with the
  same statement, the same model digest and the same `formalizes` links, so a
  weakened, deleted or re-pointed proposition, or a changed model, fails until
  a person re-approves it.

Limits: hypotheses are the explicit `∀`/`→` binders at the top of a statement;
a hypothesis that depends on another hypothesis is reported as
`nonvacuity-not-checkable`. Hashes are Lean's structural `Expr` hash:
toolchain-specific and not cryptographic.

Usage: formal-audit [--approvals FILE] [--write-approvals FILE] MODULE...
Exit 0 when every check passes, 1 on a violation, 2 on a usage error.
-/

open Lean Meta

def allowedAxioms : List Name := [``propext, ``Classical.choice, ``Quot.sound]

/-- Modules of the Lean toolchain itself. They are pinned by `lean-toolchain`,
so their definitions are not part of a proposition's model digest. -/
def toolchainRoots : List Name := [`Init, `Std, `Lean, `Lake]

/-- A directive line inside a doc comment. It carries the `--` comment prefix
that source references require, so the SpecsCore CLI and this audit read the
same links. -/
def directivePrefix : String := "-- specscore:formalizes "

/-- `specscore:formalizes <url>` targets found in a doc comment. -/
def formalizesTargets (doc : String) : List String :=
  doc.splitOn "\n" |>.filterMap fun line =>
    let l := line.trimAscii.toString
    if l.startsWith directivePrefix then
      some ((l.drop directivePrefix.length).trimAscii.toString.replace "-/" "" |>.trimAscii.toString)
    else none

/-- What a non-vacuity witness must prove for a statement. -/
inductive WitnessGoal where
  | notNeeded
  | goal (e : Expr)
  | unsupported

/-- `∃ data binders, hyp₁ ∧ … ∧ hypₙ` for the statement's top-level binders. -/
def witnessGoal (type : Expr) : MetaM WitnessGoal :=
  forallTelescope type fun xs _ => do
    let mut data : Array Expr := #[]
    let mut hyps : Array Expr := #[]
    let mut hypVars : Array Expr := #[]
    for x in xs do
      let t ← inferType x
      if ← isProp t then
        hyps := hyps.push t
        hypVars := hypVars.push x
      else
        data := data.push x
    if hyps.isEmpty then return .notNeeded
    let dependsOnHyp (e : Expr) : Bool := hypVars.any fun v => e.containsFVar v.fvarId!
    if hyps.any dependsOnHyp then return .unsupported
    for d in data do
      if dependsOnHyp (← inferType d) then return .unsupported
    let conj := hyps.pop.foldr (fun h acc => mkApp2 (mkConst ``And) h acc) hyps.back!
    let mut e := conj
    for x in data.reverse do
      e ← mkAppM ``Exists #[← mkLambdaFVars #[x] e]
    return .goal e

/-- Violations of the axiom policy, named with `pre`. -/
def axiomViolations (pre : String) (axioms : Array Name) : Array String :=
  axioms.filterMap fun ax =>
    if allowedAxioms.contains ax then none
    else some (if ax == ``sorryAx then s!"{pre}uses-sorry" else s!"{pre}disallowed-axiom:{ax}")

/-- Checks `<name>.nonvacuous`. Returns `none` when no witness is needed. -/
def checkWitness (name : Name) (type : Expr) : MetaM (Option Bool × Array String) := do
  match ← witnessGoal type with
  | .notNeeded => return (none, #[])
  | .unsupported => return (some false, #["nonvacuity-not-checkable"])
  | .goal g =>
    let wName := name ++ `nonvacuous
    let some wci := (← getEnv).find? wName | return (some false, #["no-nonvacuity-witness"])
    let mut v := axiomViolations "nonvacuity-witness-" (← collectAxioms wName)
    unless wci matches .thmInfo _ do v := v.push "nonvacuity-witness-not-a-theorem"
    unless ← withReducible (isDefEq g wci.type) do v := v.push "nonvacuity-witness-wrong-statement"
    return (some v.isEmpty, v)

def isToolchainModule (env : Environment) (i : Nat) : Bool :=
  toolchainRoots.contains (env.header.moduleNames[i]!).getRoot

def inToolchain (env : Environment) (n : Name) : Bool :=
  match env.getModuleIdxFor? n with
  | some idx => isToolchainModule env idx.toNat
  | none => false

/-- `@[csimp]` rewrites registered by project modules, keyed by the constant
they replace in compiled code. Every entry is kept, global or scoped, so that
no rewrite hides another. Read from each imported module's entries:
`importModules` alone does not populate `CSimp.ext`'s combined state. -/
def csimpRewrites (env : Environment) : NameMap (Array Compiler.CSimp.Entry) := Id.run do
  let mut m : NameMap (Array Compiler.CSimp.Entry) := {}
  for i in [0:env.header.moduleNames.size] do
    if isToolchainModule env i then continue
    for se in Compiler.CSimp.ext.ext.getModuleEntries env i do
      let e := match se with | .global e => e | .scoped _ e => e
      m := m.insert e.fromDeclName ((m.getD e.fromDeclName #[]).push e)
  return m

/-- Project constants (outside the toolchain) behind a statement: followed
through types, definition and `opaque` bodies, inductive types and their
constructors, and `@[csimp]` rewrites (the replacement and the theorem that
justifies it), since compiled code runs the replacement. -/
def projectDeps (env : Environment) (rw : NameMap (Array Compiler.CSimp.Entry)) (start : Expr) :
    Array Name := Id.run do
  let mut seen : NameSet := {}
  let mut out : Array Name := #[]
  let mut todo : Array Name := start.getUsedConstants
  while todo.size > 0 do
    let n := todo.back!
    todo := todo.pop
    if seen.contains n || inToolchain env n then continue
    seen := seen.insert n
    let some ci := env.find? n | continue
    out := out.push n
    todo := todo ++ ci.type.getUsedConstants
    match ci with
    | .defnInfo dv => todo := todo ++ dv.value.getUsedConstants
    | .opaqueInfo ov => todo := todo ++ ov.value.getUsedConstants
    | .inductInfo iv => todo := todo ++ iv.ctors.toArray
    | .ctorInfo cv => todo := todo.push cv.induct
    | _ => pure ()
    for ent in rw.getD n #[] do
      todo := (todo.push ent.toDeclName).push ent.thmName
  return out.qsort (·.toString < ·.toString)

/-- A hash of the project definitions a statement depends on. -/
def modelDigest (env : Environment) (deps : Array Name) : String :=
  let h := deps.foldl (init := (7 : UInt64)) fun acc n =>
    match env.find? n with
    | some (.defnInfo dv) => mixHash acc (mixHash (hash n) (mixHash dv.type.hash dv.value.hash))
    | some (.opaqueInfo ov) => mixHash acc (mixHash (hash n) (mixHash ov.type.hash ov.value.hash))
    | some ci => mixHash acc (mixHash (hash n) ci.type.hash)
    | none => acc
  s!"{h}"

structure Finding where
  name : Name
  kind : String
  targets : List String
  statement : String
  fingerprint : String
  model : String
  modelDeps : Array Name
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
    ("model", toJson f.model),
    ("modelDeps", toJson (f.modelDeps.map (·.toString))),
    ("axioms", toJson (f.axioms.map (·.toString))),
    ("nonvacuous", match f.nonvacuous with | some b => toJson b | none => Json.null),
    ("violations", toJson f.violations)]

def auditDecl (rw : NameMap (Array Compiler.CSimp.Entry)) (name : Name) (ci : ConstantInfo)
    (targets₀ : List String) : MetaM Finding := do
  let env ← getEnv
  -- Links are compared as a set: reordering directive lines is not a change.
  let targets := (targets₀.toArray.qsort (· < ·)).toList
  let axioms ← collectAxioms name
  let statement := toString (← ppExpr ci.type)
  let kind := match ci with
    | .thmInfo _ => "theorem" | .defnInfo _ => "def" | .axiomInfo _ => "axiom"
    | .opaqueInfo _ => "opaque" | _ => "other"
  let mut violations := axiomViolations "" axioms
  match ci with
  | .thmInfo _ => pure ()
  | .axiomInfo _ => violations := violations.push "declaration-is-an-axiom"
  | _ => violations := violations.push "declaration-is-not-a-theorem"
  let (nonvacuous, wv) ← checkWitness name ci.type
  violations := violations ++ wv
  let deps := projectDeps env rw ci.type
  for d in deps do
    if (Compiler.implementedByAttr.getParam? env d).isSome || isExtern env d then
      violations := violations.push s!"model-uses-implemented-by:{d}"
    -- A `@[csimp]` theorem swaps code in the compiled model (the oracle); it
    -- must itself pass the axiom policy, or the oracle may differ from what
    -- was proved.
    for ent in rw.getD d #[] do
      violations := violations ++
        axiomViolations s!"model-csimp-{ent.thmName}-" (← collectAxioms ent.thmName)
  return { name, kind, targets, statement, axioms, nonvacuous, violations,
           fingerprint := s!"{ci.type.hash}", model := modelDigest env deps, modelDeps := deps }

structure Approved where
  fingerprint : String
  statement : String
  model : String
  formalizes : List String

def loadApprovals (path : System.FilePath) : IO (String × List (String × Approved)) := do
  let j ← IO.ofExcept (Json.parse (← IO.FS.readFile path))
  let toolchain ← IO.ofExcept (j.getObjValAs? String "toolchain")
  let obj ← IO.ofExcept (j.getObjVal? "approved")
  match obj with
  | .obj kvs => (toolchain, ·) <$> kvs.toList.mapM fun (k, v) => do
      return (k, { fingerprint := ← IO.ofExcept (v.getObjValAs? String "fingerprint")
                   statement := ← IO.ofExcept (v.getObjValAs? String "statement")
                   model := ← IO.ofExcept (v.getObjValAs? String "model")
                   formalizes := ← IO.ofExcept (v.getObjValAs? (List String) "formalizes") })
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
  -- without user notation (e.g. `instHAdd.hAdd a b` for `a + b`). Loading the
  -- `.olean` files is still trusting them: run this only on trusted builds.
  let modNames := mods.map String.toName
  let env ← importModules (modNames.toArray.map fun m => { module := m }) {}
  let ctx : Core.Context := { fileName := "<formal-audit>", fileMap := default }
  let rw := csimpRewrites env
  let findings ← Prod.fst <$> (Core.CoreM.toIO (MetaM.run' do
      let mut out : Array Finding := #[]
      for (name, ci) in (← getEnv).constants.toList do
        let some idx := (← getEnv).getModuleIdxFor? name | continue
        let modName := (← getEnv).header.moduleNames[idx.toNat]!
        unless modNames.any (fun m => m == modName || m.isPrefixOf modName) do continue
        let some doc ← findDocString? (← getEnv) name | continue
        let targets := formalizesTargets doc
        if targets.isEmpty then continue
        out := out.push (← auditDecl rw name ci targets)
      return out.qsort (fun a b => a.name.toString < b.name.toString)) ctx { env })
  let mut findings := findings
  let mut extra : Array String := #[]
  if findings.isEmpty then
    extra := extra.push "no-linked-declarations"
  -- A project rewrite of a toolchain function may reach any compiled code that
  -- calls it, including inlined toolchain code; it is refused outright.
  for (_, ents) in rw.toList do
    for e in ents do
      if inToolchain env e.fromDeclName then
        extra := extra.push s!"project-csimp-rewrites-toolchain:{e.thmName}"
  if let some p := approvalsPath then
    let (toolchain, approvals) ← loadApprovals p
    -- Fingerprints and digests are toolchain-specific hashes: a different
    -- toolchain needs a re-approval even if the hashes happen to agree.
    if toolchain != Lean.versionString then
      extra := extra.push s!"toolchain-changed-since-approval:{toolchain}->{Lean.versionString}"
    for (decl, a) in approvals do
      match findings.findIdx? (·.name.toString == decl) with
      | none => extra := extra.push s!"approved-proposition-missing:{decl}"
      | some i =>
        let f := findings[i]!
        let mut v := #[]
        if f.fingerprint != a.fingerprint || f.statement != a.statement then
          v := v.push "statement-changed-since-approval"
        if f.model != a.model then
          v := v.push "model-changed-since-approval"
        if f.targets != a.formalizes then
          v := v.push "links-changed-since-approval"
        findings := findings.modify i fun f => { f with violations := f.violations ++ v }
    for i in [0:findings.size] do
      let f := findings[i]!
      unless approvals.any (·.1 == f.name.toString) do
        findings := findings.modify i fun f => { f with violations := f.violations.push "not-approved" }
  if let some p := writePath then
    let approved := Json.mkObj (findings.toList.map fun f =>
      (f.name.toString, Json.mkObj [("fingerprint", toJson f.fingerprint),
                                    ("statement", toJson f.statement),
                                    ("model", toJson f.model),
                                    ("formalizes", toJson f.targets)]))
    IO.FS.writeFile p ((Json.mkObj [("toolchain", toJson Lean.versionString),
                                    ("approved", approved)]).pretty ++ "\n")
  let failed := extra.size + (findings.filter (·.violations.size > 0)).size
  let report := Json.mkObj [
    ("provider", toJson "lean4"),
    ("toolchain", toJson Lean.versionString),
    ("modules", toJson mods),
    ("policy", Json.mkObj [("allowedAxioms", toJson (allowedAxioms.map (·.toString))),
                           ("requireTheorem", toJson true),
                           ("requireNonvacuityWitness", toJson true),
                           ("approvals", toJson approvalsPath)]),
    ("declarations", toJson (findings.map Finding.render)),
    ("violations", toJson extra),
    ("result", toJson (if failed == 0 then "pass" else "fail"))]
  IO.println report.pretty
  return if failed == 0 then 0 else 1

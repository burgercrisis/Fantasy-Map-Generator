# 03_Stage_3 — Optional Explicit Linguistic Metadata

## Principle

Explicit metadata is an opt-in override layer, never a data-entry requirement.
Absent fields mean "derive from `b`" (Stage 1 profile), which is today's behaviour
upgraded by Stage 2. Metadata supports generation; it never substitutes for the
≥25 authentic names required by precision rule R3.

## Tasks

### 3A Optional `NameBase` fields
Additive-only optional fields in `src/data/name-bases.ts` (no required migration):
- `stressPattern?: "initial" | "penult" | "antepenult" | "final" | "heavy-first"`
- `maxOnset?: number`, `maxCoda?: number`
- `vowelHarmony?: "back" | "front" | "round" | "atr" | "rtr" | "none"` (extensible union)
- `syllableTemplates?: string[]` (whitelist override)
- `toneHandling?: "preserve" | "strip" | "derived"` (default `"derived"` / preserve attested)
- Sanitization/validation on load: unknown enum values dropped to derived default,
  numeric clamps consistent with Stage 2 template limits.

### 3B Auto-derived defaults
- Derive each field from the Stage 1 profile when absent (stress from syllable-weight
  distribution; template whitelist = observed templates; harmony detected from vowel
  inventories when unambiguous, else `"none"`).
- Derivation is deterministic and unit-tested on fixtures; derived values are *effective*
  values, never written back to data files automatically.

### 3C Editor controls
- Controls visible only where an explicit value is set (or via "add override");
  profile panel shows effective value + source badge (`explicit` vs `derived`).
- Clearing an override returns the base to derived behaviour (preview confirms).

### 3D Consumption + docs
- Wire fields into Stage 2 generation paths (template sampling constraints,
  stress-aware syllable weighting, harmony filtering in chain walks, tone handling).
- Update `docs/architecture/` name-generation notes and
  `.kilo/agent/precision_loop.md` ("Generation Features" section): when explicit
  metadata is warranted (CJK, click, polysynthetic, strongly harmonic/tonal-orthography
  bases), and the standing rule that metadata supplements — never replaces — R3's
  ≥25 verified names.

## Verification

- Backward-compat tests: bases without new fields generate identical seeded output
  to Stage 2 finals; old saved-map fixtures load unchanged.
- Per-field generation tests: each explicit field measurably constrains preview output
  in editor fixtures; invalid values fall back to derived defaults without errors.
- `npm run lint` + build/typecheck green; docs diff reviewed against implemented behaviour.

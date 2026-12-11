# 01_Stage_1 — Profiling, Validation, Preview (no namebase data changes)

## Scope confirmation

This stage requires **no changes to namebase data files** beyond the already-running
audit waves (precision rules R1–R4: ≥25 authentic bare place names per language).
All Stage 1 computation is read-only over existing `b` strings. Item 1E (min/max
suggestions) is editor-applied per base only — it is not a data migration.

## Tasks

### 1A Shared syllable tokenizer
- Extract the syllable-splitting logic from `calculateChain()`
  (`names-generator.ts:66-97`) into one exported helper used by both chain building
  and profiling. Preserve exact current segmentation behaviour (vowel heuristic,
  CJK single-char syllables, space/hyphen boundaries, ≤5-char syllable cap, ASCII rules flag).
- Gate: existing generation tests + a seeded snapshot test prove chain output unchanged.

### 1B Phonotactic profile (pure function of `b`)
- New profile module/function: input `b` string (+ `min`/`max` for context),
  output: CV-template counts, vowel inventory, onset/coda cluster frequencies,
  length quartiles, distinct-syllable ratio, top prefixes/suffixes (length ≥3, freq ≥2).
- Cache per base alongside chains; invalidate together (`clearChains()` path).

### 1C Editor profile panel + warnings
- In `namesbase-editor.ts`, selected-base panel: count vs 25, profile summary
  (top templates/clusters), warnings list (R1–R4 aligned: <25 names, duplicates,
  classifier words per R2, tokens outside home `min`/`max`, homogeneity heuristics).
- Warnings advisory only; no auto-fixes in Stage 1.

### 1D Generation preview
- "Sample names" action: N calls through existing `getBase()` for the selected base;
  display list; respects current `min`/`max`/`d` and use-case defaults.

### 1E Optional min/max suggestion
- Compute quartile suggestion with the culture mixer's clamp logic
  (`cultures-generator.ts:1591-1596`: min = clamp(p25, 3, 12), max = clamp(p75+2, min, 16)).
- Show current vs suggested with diff; **Apply** is an explicit per-base click writing
  only that entry's `min`/`max`. No bulk apply anywhere in UI or scripts.

## Verification

- Unit tests: tokenizer parity with legacy `calculateChain()` on fixtures
  (CJK, hyphenated, multi-word, click-unicode names); profile values on known inputs.
- `npm run lint` + build/typecheck green; existing generator tests unchanged.
- Manual editor check on 3 contrasting bases (e.g. a CJK base, a click-using base,
  a typical European base): profile renders, warnings sane, preview generates.
- `git diff -- src/data/namebases/` empty at stage completion (proves the no-data-change claim).

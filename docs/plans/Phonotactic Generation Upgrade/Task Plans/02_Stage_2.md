# 02_Stage_2 — Generator Upgrades (opt-in, legacy default)

## Principle

Legacy chain generation remains the default and must stay bit-identical for seeded
inputs while upgrades are off. Every upgrade lands behind a per-base opt-in flag with
editor A/B preview first; flipping any base's default is a separate, announced change.

## Tasks

### 2A Syllable-template-aware chain v2 + order-2 backoff
- Learn per-base CV-template distribution using the Stage 1 shared tokenizer.
- Generation: sample template → fill onset/nucleus/coda from transition tables;
  order-2 (last-two-syllables) context with backoff order-2 → order-1 (legacy) →
  template-only, with add-k smoothing tuned for small samples (≥25 names).
- Keep lazy per-base chain building; benchmark build time on the largest bases
  (target: no more than ~2× legacy build, generation remains interactive).

### 2B Opt-in flag + A/B preview
- Optional per-base flag consumed by `getBase()` (absent = legacy).
- Editor: side-by-side legacy vs v2 sample lists for the selected base; attested-syllable
  rate shown for both (share of generated syllables whose CV template occurs in `b`).
- Seeded regression tests pin legacy output; v2 output tested by validity metrics,
  not exact strings (except fully-seeded unit fixtures).

### 2C Affix mining
- Mine recurring prefixes/suffixes/compounds (freq threshold, min length 3) per base from `b`.
- Use mined affixes in `getState()`/map-name suffixation ahead of the hardcoded
  base-index table; hardcoded table remains fallback and for classic bases 0–18.
- Guard: mined affixes must not override R2 (tokens in `b` stay bare; affixes apply at generation).

### 2D Mixer refinement
- Class-weighted blending in `getMixedByIso()`: syllable candidates weighted by
  phoneme class compatibility across source languages (vowel/nasal/sibilant/click classes).
- Add optional lexifier-bias to mixer options (per-language `lexifierWeight`), defaulting
  to current even behaviour; culture/race mixers pass it only when their catalog data provides it.
- Generalise existing click-smoothing into the class system rather than parallel special cases.

### 2E Tone/diacritic preservation
- Thread accented-vowel identity through chain building and the `getBase()` cleanup passes
  (doubled-letter collapse, `ae`→`e`, triple-letter rule) so attested diacritics survive.
- Fixtures: bases whose `b` contains tone marks/diacritics generate matching marks at
  training-attested rates; ASCII bases unaffected.

## Verification

- Existing generator/mixer test suites green with flags off (legacy bit-identical).
- Evaluation sample (diverse bases incl. CJK, click, polysynthetic, tonal-orthography):
  v2 attested-syllable rate ≥ legacy, sample eyeball review recorded in stage report.
- Performance check: chain build + 240-name mixer generation within budget.
- `npm run lint` + build/typecheck green. No `src/data/namebases/**` diffs from Stage 2 code.

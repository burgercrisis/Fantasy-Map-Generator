# 03_Requirements 1 — Functional Requirements

## Stage 1 — Profiling, validation, preview (no data changes)

- **1A Tokenizer unity:** syllable segmentation used by profiling is the *same function*
  used by `calculateChain()`. Refactoring must not change existing chain output
  (seeded regression test proves it).
- **1B Profile:** for any base, compute from `b` only: CV-template distribution,
  vowel inventory, onset/coda cluster frequencies, length quartiles, distinct-syllable
  ratio, top recurring prefixes/suffixes. Pure function; no storage; cached per base
  like chains and invalidated with them.
- **1C Editor surface:** profile panel + warnings for the selected base, aligned with
  precision R1–R4: name count vs 25, duplicates, generic classifier words, tokens outside
  home `min`/`max`, homogeneity (low distinct-syllable ratio / dominant affix share).
  Warnings are advisory in-editor; enforcement for `COMPLETE` remains the precision
  validator in the agent workflow.
- **1D Preview:** "sample" action generating N names through the existing `getBase()`
  path for the selected base (respecting its `min`/`max`/`d`).
- **1E min/max suggestion (optional, explicit):** quartile-derived suggested `min`/`max`
  (same clamp logic as culture mixer) shown as a suggestion with before/after diff;
  applying is a deliberate per-base click. No bulk apply, no automatic rewrite.
- **Explicit non-change:** Stage 1 lands with **zero diff** to `src/data/namebases/**`
  (1E applies thereafter are individual user actions, like namebase edits today).
  The ≥25-name audit waves continue exactly as now.

## Stage 2 — Generator upgrades (opt-in, legacy default)

- **2A Template-aware chain v2:** per-base CV-template distribution learned from `b`;
  generation samples template → fills onset/nucleus/coda from transition tables.
  Order-2 context with backoff to order-1 (legacy) and smoothing for small samples.
- **2B Opt-in & preview:** per-base flag (default off); editor side-by-side legacy/v2
  samples; seeded tests pin legacy output bit-identical while flag is off.
- **2C Affix mining:** recurring prefixes/suffixes/compounds mined from `b` per base;
  used for state/map suffixation and compounding, with the current hardcoded
  base-index table retained as fallback for classic bases.
- **2D Mixer refinement:** phoneme-class-weighted syllable blending in
  `getMixedByIso()` (vowels/nasals/sibilants/clicks as classes) + optional lexifier-bias
  weight per source language; click smoothing generalised from its current special case.
- **2E Tone/diacritic preservation:** accented vowels are first-class nuclei through
  chain building and cleanup; generation can reproduce diacritics attested in `b`.
- **Acceptance metrics:** attested-syllable rate (generated syllables present in training
  templates) reported per evaluation base; chain-build time budget on largest bases;
  zero legacy regressions in existing generator tests.

## Stage 3 — Optional explicit linguistic metadata

- **3A Fields (all optional):** `stressPattern`, `maxOnset`, `maxCoda`,
  `vowelHarmony`, `syllableTemplates` override, `toneHandling`. Absent = derived (below).
- **3B Defaults:** derived from the Stage 1 profile (e.g. stress from syllable-weight
  distribution, template whitelist = observed templates). No migration: existing entries
  and saved maps are valid untouched.
- **3C Editor:** controls shown only for bases that set explicit values; profile panel
  displays *effective* values (explicit or derived) so the data is never hidden.
- **3D Docs:** architecture docs + precision file updated: when explicit metadata is
  warranted (CJK, click, polysynthetic, strongly harmonic languages), and the rule that
  metadata never substitutes for the ≥25 authentic names of R3.

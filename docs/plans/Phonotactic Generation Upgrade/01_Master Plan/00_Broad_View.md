# 00_Broad_View — Phonotactic Generation Upgrade

## Overview

Three stages, each independently shippable, ordered by invasiveness. Stage 1 is tooling
over existing data (no namebase file changes beyond the ongoing ≥25-name audit waves).
Stage 2 upgrades the generator behind preview/opt-in. Stage 3 adds optional explicit
linguistic metadata with auto-derived defaults.

## Stage 1 — Profiling, validation, preview (read-only)

- Shared syllable tokenizer extracted from `calculateChain()` so profiling and generation
  segment names identically (single source of truth; chain output unchanged).
- Per-base phonotactic profile computed from `b`: syllable-shape (CV-template) distribution,
  vowel inventory, onset/coda cluster frequencies, length distribution (quartiles),
  distinct-syllable ratio, dominant-suffix/prefix concentration.
- Namesbase editor: profile panel for the selected base + validator warnings aligned with
  precision rules R1–R4 (count <25, duplicates, classifier words, tokens outside
  `min`/`max`, homogeneity warnings).
- Generation preview: sample N names via existing `getBase()` for the selected base.
- Optional (1D): quartile-derived `min`/`max` *suggestion* shown in editor; apply is
  explicit per-base with diff preview. No bulk rewrite, ever.

## Stage 2 — Generator upgrades (opt-in, legacy default)

- Syllable-template-aware chain v2: learn CV templates per base, sample template, fill
  slots from transition tables; order-2 transitions with backoff/smoothing to legacy chain.
- Affix mining: derive recurring prefix/suffix inventories per base from `b`; use for
  compounding/suffixation instead of only the hardcoded base-index table (kept as fallback).
- Mixer refinement: phoneme-class-weighted blending (vowels/nasals/sibilants/clicks) and
  an explicit lexifier-bias parameter in `getMixedByIso()` options.
- Tone/diacritic preservation: accented vowels treated as distinct nuclei through
  generation cleanup instead of being mangled by ASCII-oriented passes.
- Rollout: editor A/B preview (legacy vs v2 samples side by side) and per-base opt-in
  flag; seeded regression tests pin legacy output; v2 validated by attested-syllable
  rate and human eyeball on a sample of bases (incl. CJK, click, polysynthetic cases).

## Stage 3 — Optional explicit linguistic metadata

- New optional `NameBase` fields (examples): `stressPattern` (`"penult" | "antepenult" |
  "final" | "initial"`), `maxOnset`/`maxCoda`, `vowelHarmony` class, `syllableTemplates`
  whitelist override, `toneHandling`.
- Defaults auto-derived from the Stage 1 profile; absent fields = Stage 2 behaviour
  (fully backward compatible; no migration required for existing entries or saves).
- Editor controls for the few bases that need overrides; validator/profile panel shows
  effective (derived or explicit) values.
- Docs + precision-file updates describing when explicit metadata is warranted.

## Dependencies between stages

- Stage 2 reuses Stage 1's shared tokenizer and profile metrics as its evaluation harness.
- Stage 3 defaults depend on Stage 1 profiles; Stage 3 fields are consumed by Stage 2
  generation paths.
- The ongoing ≥25-name audit waves (precision R1–R4) run independently throughout and
  require **no** changes from this plan; Stage 1 validator warnings simply surface the
  same checks in the editor.

## Risks

- Overfitting small samples (≥25 names) — mitigated by backoff/smoothing and by keeping
  legacy generation as default/fallback.
- Saved-map determinism: seeded mixers regenerating differently after Stage 2 — mitigated
  by opt-in flags and seeded regression tests; any default switch is a separate, announced change.
- Editor clutter/performance: profiles computed lazily per selected base, cached like chains.

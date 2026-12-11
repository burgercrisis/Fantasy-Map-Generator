# 00_context — Phonotactic Generation Upgrade (Source of Truth)

## Problem

Name generation learns all linguistic character from each namebase's `b` string via
per-base Markov chains (`Names.calculateChain()`, `src/generators/names-generator.ts:58-105`),
plus `min`/`max` length ranges (with per-use-case derivation in `getUseCaseRange()`, `:508-563`),
the `d` duplicate-letter rule, and hardcoded per-base-index morphology in `getState()` (`:275-369`).
There is no phoneme inventory, syllable-template, stress, tone, or morphological-paradigm modelling.
Consequences:

- Junk, wrong-language, or near-duplicate tokens in `b` directly teach wrong phonotactics.
- `min`/`max` on most bases are legacy hand-set values, not derived from the base's own names
  (contrast: the culture mixer derives them from generated-name quartiles,
  `cultures-generator.ts:1590-1597`).
- No tooling shows a base's phonotactic profile, so data quality (the ongoing
  audit waves to ≥25 authentic bare place names per language, precision rules R1–R4)
  cannot be assessed at a glance in the editor.

## Goal

Account for linguistic dynamics better, in three stages of increasing invasiveness:

1. **Stage 1 (Tier 1):** read-only phonotactic profiling + validator warnings + generation
   preview in the editor; optional, explicit, per-base `min`/`max` suggestions.
   **No namebase data changes** beyond the already-running audit waves (≥25 authentic
   bare place names per language). No schema changes.
2. **Stage 2 (Tier 2):** generator upgrades behind preview/opt-in — syllable-template-aware
   chains, higher-order transitions with backoff, data-driven affix mining, class-weighted
   mixing with lexifier bias, tone/diacritic preservation. Legacy behaviour remains the
   default until each upgrade is validated.
3. **Stage 3 (Tier 3):** optional explicit per-base linguistic metadata (stress pattern,
   syllable limits, vowel-harmony class) with auto-derived defaults; absent metadata =
   current behaviour.

## Non-goals

- No changes to precision rules R1–R4 (≥25 names, bare proper names, audit-then-add/replace).
  Stage 1 *supports* those rules; Stages 2–3 do not relax them.
- No bulk rewrites of namebase data files in any stage. `min`/`max` refits (Stage 1D) are
  per-base, editor-applied, dry-run-diffed suggestions only.
- No attempt at a full linguistic model (no phoneme inventories as source data, no tone
  systems as primary data). Statistics learned from `b` remain primary; explicit metadata
  in Stage 3 is opt-in garnish, not a new data-entry burden.
- No regeneration churn for saved maps: seeded/deterministic behaviour must be preserved
  or explicitly versioned (Stage 2 gate).

## Constraints

- Backward compatibility: old saved maps, shared seeds, and the existing
  `calculateChain()`/`getBase()` behaviour must keep working; new behaviour is additive/opt-in.
- Performance: chains are cached per base and built lazily (`updateChain()`); Stage 2
  upgrades must respect lazy building and not regress mixer generation over hundreds of bases.
- Small samples: ≥25 names is still small training data — any higher-order model needs
  smoothing/backoff and must degrade gracefully to the legacy chain.
- Editor UX: profiles/warnings must be glanceable; no linguistics-dashboard burden.

## Current state (verified in code, 2026-12-11)

- `calculateChain()` splits names into pseudo-syllables with a vowel heuristic
  (CJK chars = own syllable; space/hyphen = boundaries) and keys transitions by last letter.
- `getBase()` walks the chain with `min`/`max`/`d` cleanup rules (`:165-212`);
  `getBaseShort()` uses `min-1`/`max-2`.
- `getUseCaseRange()` derives per-feature ranges from home `min`/`max`
  (map/state/capital longer, village/hamlet shorter, etc.).
- `getState()` applies hardcoded per-base-index morphology (base 5/12/18 rules,
  suffix table, fantasy/race-mixer suffix exemption); `addSuffix()` handles map names.
- Mixers: `names-mixer.ts` blends via a combined cross-language chain with ISO weights
  (`getMixedByIso`, `getMixedBase`); culture mixer (`cultures-generator.ts:1530+`) and
  race mixer (`races.ts:7815+`) auto-create bases from weighted language picks.
- The namesbase editor already has an AI mixer prompt instructing phonology/prosody/
  morphology inference (`namesbase-editor.ts:1183-1190`) — Stage 1's preview complements it.
- Precision file: `.kilo/agent/precision_loop.md` R1–R4 + "Generation Features That
  Interpret `b`" section (length profiles, morphology touches, `d`/`m`).

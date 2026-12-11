# 02_Techstack — Phonotactic Generation Upgrade

No new dependencies expected. Everything builds on the existing stack:

- **Language/runtime:** TypeScript (strict), browser ESM modules under `src/`.
- **Name generation core:** `src/generators/names-generator.ts`
  (`calculateChain()`, `getBase()`, `getUseCaseRange()`, `getState()`, `addSuffix()`).
- **Mixers:** `src/generators/names-mixer.ts` (`getMixedBase`, `getMixedByIso`,
  `calculateMixedChain`, click smoothing), `src/generators/cultures-generator.ts`
  (culture mixer + quartile `min`/`max` derivation), `src/generators/races.ts`
  (race mixer, ISO weights by category/family).
- **Data:** `src/data/name-bases.ts` (`NameBase` interface; Stage 3 adds optional fields
  only), `src/data/namebases/*.ts` (unchanged by Stage 1; Stage 1E/3 edits are explicit
  per-base applies only).
- **Editor UI:** `src/controllers/namesbase-editor.ts` (profile panel, preview,
  existing AI mixer prompt at `:1173-1199` remains untouched).
- **Tests:** existing Vitest suites (`*.test.ts` beside generators); Stage 1 adds profile
  unit tests, Stage 2 adds seeded generation regression + validity-rate tests.
- **Lint/format:** Biome via `npm run lint` (repo config); build/typecheck gates per stage.
- **Docs:** update `docs/architecture/` name-generation notes + precision agent file
  (`.kilo/agent/precision_loop.md`) at each stage boundary.

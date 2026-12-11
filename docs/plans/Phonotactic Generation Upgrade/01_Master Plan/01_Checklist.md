# 01_Checklist — Phonotactic Generation Upgrade

```
 - [!] {Phonotactic Generation Upgrade}
 -  ├──[ ] {Stage 1 — Profiling, validation, preview (no namebase data changes)}
 -  │   ├──[ ] {1A Shared syllable tokenizer extracted from calculateChain()}
 -  │   ├──[ ] {1B Phonotactic profile computed from b}
 -  │   ├──[ ] {1C Editor profile panel + R1–R4 validator warnings}
 -  │   ├──[ ] {1D Generation preview per base}
 -  │   └──[ ] {1E Optional quartile min/max suggestion (explicit per-base apply only)}
 -  ├──[ ] {Stage 2 — Generator upgrades (opt-in, legacy default)}
 -  │   ├──[ ] {2A Syllable-template-aware chain v2 + order-2 backoff}
 -  │   ├──[ ] {2B Per-base opt-in flag + editor A/B preview}
 -  │   ├──[ ] {2C Affix mining (prefix/suffix/compounds from b)}
 -  │   ├──[ ] {2D Mixer class-weighted blending + lexifier bias}
 -  │   └──[ ] {2E Tone/diacritic preservation through cleanup}
 -  └──[ ] {Stage 3 — Optional explicit linguistic metadata}
 -      ├──[ ] {3A Optional NameBase fields with auto-derived defaults}
 -      ├──[ ] {3B Editor controls + profile shows effective values}
 -      └──[ ] {3C Docs + precision-file updates}
```

## Notes

- Markers per workspace convention: `[ ]` pending (Architect/Orchestrator),
  `[~]` in progress (Coder/Debug/Security), `[x]` complete (Orchestrator, after verification).
- Stage 1 acceptance: profile + warnings visible in editor for any base; zero diff to
  `src/data/namebases/**` from Stage 1 code itself (1E suggestions applied only manually,
  per base, with preview); existing name-generation tests unchanged and green.
- Stage 2 acceptance: legacy output bit-identical under seeded tests when flag is off;
  v2 samples pass attested-syllable-rate check on the evaluation sample; chain-build
  performance within agreed budget on the largest bases.
- Stage 3 acceptance: bases without new fields behave exactly as Stage 2; explicit fields
  demonstrably affect generation in editor preview; precision file updated to match.

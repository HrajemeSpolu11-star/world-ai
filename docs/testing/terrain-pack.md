# World terrain pack 1 — R28 runtime acceptance

1. Pull development and launch World. Select random map World - Zelene udoli, size 192, revealed map. Use fixed seed if available.
2. Verify map loads without JS or missing-texture errors. Look at base meadow, lighter/darker patches, worn grass and flower patches.
3. Inspect shore, lakebed, forest floor, hills and settlement paths. Check for hard seams, purple/black fallback textures, repetitive patterns and unnatural boundaries.
4. Check camera at normal and close zoom; compare frame rate and loading time against previous map on the same laptop. Record screenshot and interestinglog if a regression occurs.
5. The DDS assets are 512 square BC1 with 10 mips, 174904 bytes each. Regeneration is optional: `node scripts/Generate-Terrain.cjs` (Node.js only, no dependencies). No generator is needed for gameplay.

Pending runtime verification. — ChatGPT (OpenAI), 2026-12-31

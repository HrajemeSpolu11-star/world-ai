# World terrain pack 1 — R28 runtime acceptance

1. Pull development and launch World. Select random map World - Zelene udoli, size 192, revealed map. Use fixed seed if available.
2. Verify map loads without JS or missing-texture errors. Look at base meadow, lighter/darker patches, worn grass and flower patches.
3. Inspect shore, lakebed, forest floor, hills and settlement paths. Check for hard seams, purple/black fallback textures, repetitive patterns and unnatural boundaries.
4. Check camera at normal and close zoom; compare frame rate and loading time against previous map on the same laptop. Record screenshot and interestinglog if a regression occurs.
5. The DDS assets are 512 square BC1 with 10 mips, 174904 bytes each. Regeneration is optional: `node scripts/Generate-Terrain.cjs` (Node.js only, no dependencies). No generator is needed for gameplay.

Pending runtime verification. — ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Fantasy meadow pass / fantasy louky
Direction: fantasy World, retaining R28 engine and its existing objects. Eight existing original DDS assets (six grass variants plus forest floor and shore) updated to stronger, larger painted blades and more distinct colors; the deterministic generator was updated in sync. Green Valley paints six broad, irregular grass regions before the lake, bases and forests, so every variant is deliberately represented in the generated terrain layout. The outer settlement uses worn grass, and native terrain transitions and existing grass actor decoration are retained. The increased grass actor group budget is capped at 180 requested groups. Added `docs/media/world-grass-textures.png`, a decoded DDS color texture sheet (not an in-game screenshot); top row base/light/dense, bottom row worn/flowers/dry. The preview is generated from the same deterministic DDS encoder as the committed assets. Exact lighting, visible coverage after later painters, seams and performance require R28 local verification. No main merge, release, original installation edits or CI.

Fantasy směr: šest výraznějších travních ploch, větší malovaná stébla, hustší existující trsy a přirozenější okraj sídla. Náhled je vytvořený ze skutečných textur, ne z ilustračního návrhu. Vykreslení nové mapy na notebooku zatím neověřeno.

— ChatGPT (OpenAI), 2026-12-31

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


## 2026-12-31 — Grass scale correction after runtime feedback
The user's in-game screenshot at close zoom exposed giant leaf-like rosettes, high-contrast dark outlines and an overly bright green. The previous visual pass is rejected. Rebuilt six grass textures plus forest and shore with fine tapered overlapping strokes, no dark outlines, more restrained olive/green palettes and smaller flower details. R28 terrain XML world-space texture repeat size is reduced from 60 to 16 for grass, and from 48 to 24 for forest and shore. The maximum procedural blade length changes from 24 to 10 texels: nominal ground-space blade length from 60×24/512 = 2.8125 to 16×10/512 = 0.3125 world units (9× smaller). DDS dimensions, BC1 compression, mip counts and map generation/actor counts remain unchanged. The updated PNG sheet is decoded from the generated DDS assets, not an engine render. Header/byte counts checked; actual close-zoom and normal-zoom rendering, repeating patterns and performance require R28 local confirmation. No main merge, release or base installation changes.

Oprava podle skutečného snímku hry: odstraněny obří listy a tmavé obrysy, jemnější tráva a menší měřítko textury. Vizuální ověření po načtení nové mapy stále čeká.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Repeated stains and abrupt terrain borders
User's runtime screenshots show recurring orange soil islands in worn/dry textures and sharply delineated angular meadow regions. Removed exposed soil masks, isolated pebbles and conspicuous baked flowers from all six repeating meadow textures and from forest/shore; reduced low-frequency contrast and narrowed grass palette. Dirt remains a separate terrain for intentional placement. Replaced radial sectors with deterministic world-space smooth multi-scale value noise and an ordered six-tone palette. Widened the shoreline bands and use dense grass at outer woodland edges. Native R28 blend stacks operate on neighboring 3×3 tiles; no engine shader changes. Flowered grass is currently a subtle grass shade only, not a fully implemented 3D flower meadow. Existing grass actors retained. Offline field test: 3798400 neighboring edges over 20 size/seed cases, maximum adjacent palette difference 1, minimum used shades 6. DDS headers and byte lengths checked during generation. Previous PNG concept sheets retained as historical, not current texture previews. In-game transition quality and texture repetition still require visual confirmation. No main merge, release or CI.

Oprava podle snímků: z travních textur odstraněny opakované hnědé fleky a nápadné květy, odstíny sladěny; sektorové dělení nahrazeno spojitým šumovým polem. Rozšířeno napojení břehů a lesů. Nejde o nový shader a výsledek ve hře ještě není ověřen.

— ChatGPT (OpenAI), 2026-12-31

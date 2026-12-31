# Green Valley — manual qualification

- Select Random maps, World - Zelene udoli, medium map, temperate, two slots, nomad off. No custom bot. Use sandbox and no AI opponent if available.
- Check generation to completion, visible lake and shoreline, player starts on dry ground, movement around lake, trees, stone/metal, save/load, performance. Repeat a second seed and a larger size only after first succeeds.
- Record engine version, map size, seed, player slots, errors and screenshots. If generation fails, collect mainlog.html or relevant error text (redact personal data).
- Status: NOT RUN in engine. No automated CI or build requested.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — R28 map runtime fix
After restoring the missing installed public game data by reinstalling 0 A.D., the main menu and World map selection work. User's runtime screenshot confirms `generateMap` is called but fails at world_green_valley.js:21 with `x is read-only` from Vector2D.round/set. The center is now copied into a new Vector2D with rounded coordinates, rather than mutating the engine-owned center. Full generation remains to be verified on R28; no engine binaries changed, no release.

Po obnovení původních dat hry funguje hlavní nabídka a generátor vlastní mapy se volá. Opraven pokus měnit souřadnice středu mapy pouze pro čtení. Úplný průchod generátorem zatím neověřen.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World terrain pack 1 / vlastní terénní sada
User screenshot confirmed the repaired Green Valley map reached gameplay. Added 12 original deterministic procedural painted-style tileable color textures, 512×512 DDS BC1/DXT1 with full mip chains (174904 bytes each), native terrain XML definitions, and generator source `scripts/Generate-Terrain.cjs`. Green Valley now paints custom grass, light/dense/worn/flowered/dry grass, forest floor, dirt, path, shore, lakebed and rock, with engine terrain blending and explicit lake shore bands. Uses installed default normal and black specular textures and terrain_norm_spec material; no original files copied or overridden, no extra geometry required. The flower details are baked into the texture; existing stock vegetation remains. This is a first procedural artistic pass, not an exact reproduction of the concept art or a fully verified 23-texture pack. Verified DDS dimensions, byte counts and mip layout by construction; runtime rendering and blending require a local R28 playtest. No main merge, release or CI.

První skutečná sada terénu: 12 vlastních textur DDS a odpovídajících XML definic, napojení na Zelené údolí. Přechody zajišťuje engine, břeh má vlastní vrstvy. Původní vegetace zůstává, bez změny instalace. Vizuální a výkonový test ve hře zatím neproveden.

— ChatGPT (OpenAI), 2026-12-31

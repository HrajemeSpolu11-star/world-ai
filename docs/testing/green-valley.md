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

# Changelog
## 0.1.0 – development, nevydáno
Registrace modifikace, vývojový launcher; start potvrzen vlastníkem. Dokumentace doplněna 2026-12-31. Žádná nová verze ani release.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World: Zelené údolí / Green Valley
Nový původní generátor maps/random/world_green_valley.js a metadata JSON. R28 rmgen, rmgen-common a rmbiome, mírné pásmo, centrální jezero, lesy, kopce, osady, zdroje, dekorace. Používá existující assety, bez LFS a bez vlastních botů. Preview je dočasně původní mainland.png, nikoli snímek vlastní mapy. Při prvním testu zvolit střední velikost, 2 hráče, bez nomádů; soupeře nastavit bez AI, pokud to nabídka dovolí, případně sandbox. Generování v enginu a hratelnost dosud neověřeny. Referenční API ověřováno v dostupném veřejném kódu a příkladu pro R28; přesný Gitea tag nebyl dostupný k přímému čtení. Žádné vydání ani zvýšení verze.

New original map generator and JSON registration. Temperate terrain, central lake, forest, hills, settlements and resources using installed assets only. Stock preview is a placeholder. First runtime test pending; no custom bots, no LFS, no release.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — oprava startu / startup fix
Uživatel hlásí opakované otevření správce modifikací při novém spuštění. Spouštěč již neposílá -mod=mod ani další explicitní mod argumenty; engine načte uložené aktivní modifikace. Jednorázově použít Uložit a restartovat s public a world-ai v povoleném seznamu. Poté zavřít hru a spustit launcher znovu. Příčina je pravděpodobná, ne potvrzená v R28; praktický retest čeká. Neměníme mapu, verzi ani instalační data.

The launcher now uses saved mod configuration, without explicit mod arguments. Save and restart once with public and world-ai enabled, then close and retest. Exact R28 cause and fix require runtime verification. No release.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — R28 map runtime fix
After restoring the missing installed public game data by reinstalling 0 A.D., the main menu and World map selection work. User's runtime screenshot confirms `generateMap` is called but fails at world_green_valley.js:21 with `x is read-only` from Vector2D.round/set. The center is now copied into a new Vector2D with rounded coordinates, rather than mutating the engine-owned center. Full generation remains to be verified on R28; no engine binaries changed, no release.

Po obnovení původních dat hry funguje hlavní nabídka a generátor vlastní mapy se volá. Opraven pokus měnit souřadnice středu mapy pouze pro čtení. Úplný průchod generátorem zatím neověřen.

— ChatGPT (OpenAI), 2026-12-31

# World, maps and art

[Česky](../cs/world-content.md) · [Index](README.md)

Design process: small validation map before large maps; separate terrain, vegetation, objects, passability, spawn and rules. Record seed, size, biomes, version and asset provenance. Test overlaps, boundaries, water, passability and camera. Record model licenses, scale, materials, animation and polygon budgets. Override only specific assets in the mod; do not duplicate the library. Atlas remains the upstream editor; project use unverified.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World: Zelené údolí / Green Valley
Nový původní generátor maps/random/world_green_valley.js a metadata JSON. R28 rmgen, rmgen-common a rmbiome, mírné pásmo, centrální jezero, lesy, kopce, osady, zdroje, dekorace. Používá existující assety, bez LFS a bez vlastních botů. Preview je dočasně původní mainland.png, nikoli snímek vlastní mapy. Při prvním testu zvolit střední velikost, 2 hráče, bez nomádů; soupeře nastavit bez AI, pokud to nabídka dovolí, případně sandbox. Generování v enginu a hratelnost dosud neověřeny. Referenční API ověřováno v dostupném veřejném kódu a příkladu pro R28; přesný Gitea tag nebyl dostupný k přímému čtení. Žádné vydání ani zvýšení verze.

New original map generator and JSON registration. Temperate terrain, central lake, forest, hills, settlements and resources using installed assets only. Stock preview is a placeholder. First runtime test pending; no custom bots, no LFS, no release.

— ChatGPT (OpenAI), 2026-12-31

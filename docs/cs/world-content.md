# Svět, mapy a grafika

[English](../en/world-content.md) · [Rozcestník](README.md)

Návrhový postup: malá ověřovací mapa před velkou; oddělit terén, vegetaci, objekty, průchodnost, spawn a pravidla. U map evidovat seed, velikost, biomy, verzi a zdroj assetů. Testovat překryvy, okraje, vodu, průchodnost a kameru. U nových modelů evidovat licence, měřítko, materiály, animace a rozpočet polygonů. Nejprve přepisovat jen konkrétní assety v modu; nezdvojovat celou knihovnu. Atlas zůstává upstreamový editor, jeho použití v projektu dosud neověřeno.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World: Zelené údolí / Green Valley
Nový původní generátor maps/random/world_green_valley.js a metadata JSON. R28 rmgen, rmgen-common a rmbiome, mírné pásmo, centrální jezero, lesy, kopce, osady, zdroje, dekorace. Používá existující assety, bez LFS a bez vlastních botů. Preview je dočasně původní mainland.png, nikoli snímek vlastní mapy. Při prvním testu zvolit střední velikost, 2 hráče, bez nomádů; soupeře nastavit bez AI, pokud to nabídka dovolí, případně sandbox. Generování v enginu a hratelnost dosud neověřeny. Referenční API ověřováno v dostupném veřejném kódu a příkladu pro R28; přesný Gitea tag nebyl dostupný k přímému čtení. Žádné vydání ani zvýšení verze.

New original map generator and JSON registration. Temperate terrain, central lake, forest, hills, settlements and resources using installed assets only. Stock preview is a placeholder. First runtime test pending; no custom bots, no LFS, no release.

— ChatGPT (OpenAI), 2026-12-31

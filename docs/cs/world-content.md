# Svět, mapy a grafika

[English](../en/world-content.md) · [Rozcestník](README.md)

Návrhový postup: malá ověřovací mapa před velkou; oddělit terén, vegetaci, objekty, průchodnost, spawn a pravidla. U map evidovat seed, velikost, biomy, verzi a zdroj assetů. Testovat překryvy, okraje, vodu, průchodnost a kameru. U nových modelů evidovat licence, měřítko, materiály, animace a rozpočet polygonů. Nejprve přepisovat jen konkrétní assety v modu; nezdvojovat celou knihovnu. Atlas zůstává upstreamový editor, jeho použití v projektu dosud neověřeno.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World: Zelené údolí / Green Valley
Nový původní generátor maps/random/world_green_valley.js a metadata JSON. R28 rmgen, rmgen-common a rmbiome, mírné pásmo, centrální jezero, lesy, kopce, osady, zdroje, dekorace. Používá existující assety, bez LFS a bez vlastních botů. Preview je dočasně původní mainland.png, nikoli snímek vlastní mapy. Při prvním testu zvolit střední velikost, 2 hráče, bez nomádů; soupeře nastavit bez AI, pokud to nabídka dovolí, případně sandbox. Generování v enginu a hratelnost dosud neověřeny. Referenční API ověřováno v dostupném veřejném kódu a příkladu pro R28; přesný Gitea tag nebyl dostupný k přímému čtení. Žádné vydání ani zvýšení verze.

New original map generator and JSON registration. Temperate terrain, central lake, forest, hills, settlements and resources using installed assets only. Stock preview is a placeholder. First runtime test pending; no custom bots, no LFS, no release.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World terrain pack 1 / vlastní terénní sada
User screenshot confirmed the repaired Green Valley map reached gameplay. Added 12 original deterministic procedural painted-style tileable color textures, 512×512 DDS BC1/DXT1 with full mip chains (174904 bytes each), native terrain XML definitions, and generator source `scripts/Generate-Terrain.cjs`. Green Valley now paints custom grass, light/dense/worn/flowered/dry grass, forest floor, dirt, path, shore, lakebed and rock, with engine terrain blending and explicit lake shore bands. Uses installed default normal and black specular textures and terrain_norm_spec material; no original files copied or overridden, no extra geometry required. The flower details are baked into the texture; existing stock vegetation remains. This is a first procedural artistic pass, not an exact reproduction of the concept art or a fully verified 23-texture pack. Verified DDS dimensions, byte counts and mip layout by construction; runtime rendering and blending require a local R28 playtest. No main merge, release or CI.

První skutečná sada terénu: 12 vlastních textur DDS a odpovídajících XML definic, napojení na Zelené údolí. Přechody zajišťuje engine, břeh má vlastní vrstvy. Původní vegetace zůstává, bez změny instalace. Vizuální a výkonový test ve hře zatím neproveden.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Fantasy meadow pass / fantasy louky
Direction: fantasy World, retaining R28 engine and its existing objects. Eight existing original DDS assets (six grass variants plus forest floor and shore) updated to stronger, larger painted blades and more distinct colors; the deterministic generator was updated in sync. Green Valley paints six broad, irregular grass regions before the lake, bases and forests, so every variant is deliberately represented in the generated terrain layout. The outer settlement uses worn grass, and native terrain transitions and existing grass actor decoration are retained. The increased grass actor group budget is capped at 180 requested groups. Added `docs/media/world-grass-textures.png`, a decoded DDS color texture sheet (not an in-game screenshot); top row base/light/dense, bottom row worn/flowers/dry. The preview is generated from the same deterministic DDS encoder as the committed assets. Exact lighting, visible coverage after later painters, seams and performance require R28 local verification. No main merge, release, original installation edits or CI.

Fantasy směr: šest výraznějších travních ploch, větší malovaná stébla, hustší existující trsy a přirozenější okraj sídla. Náhled je vytvořený ze skutečných textur, ne z ilustračního návrhu. Vykreslení nové mapy na notebooku zatím neověřeno.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Grass scale correction after runtime feedback
The user's in-game screenshot at close zoom exposed giant leaf-like rosettes, high-contrast dark outlines and an overly bright green. The previous visual pass is rejected. Rebuilt six grass textures plus forest and shore with fine tapered overlapping strokes, no dark outlines, more restrained olive/green palettes and smaller flower details. R28 terrain XML world-space texture repeat size is reduced from 60 to 16 for grass, and from 48 to 24 for forest and shore. The maximum procedural blade length changes from 24 to 10 texels: nominal ground-space blade length from 60×24/512 = 2.8125 to 16×10/512 = 0.3125 world units (9× smaller). DDS dimensions, BC1 compression, mip counts and map generation/actor counts remain unchanged. The updated PNG sheet is decoded from the generated DDS assets, not an engine render. Header/byte counts checked; actual close-zoom and normal-zoom rendering, repeating patterns and performance require R28 local confirmation. No main merge, release or base installation changes.

Oprava podle skutečného snímku hry: odstraněny obří listy a tmavé obrysy, jemnější tráva a menší měřítko textury. Vizuální ověření po načtení nové mapy stále čeká.

— ChatGPT (OpenAI), 2026-12-31

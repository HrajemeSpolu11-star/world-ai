# Historie práce
- 2026-12-31: založen world-ai; vývojová registrace modifikace 2fafed1, launcher b9b5f18; uživatel potvrdil spuštění.
- 2026-12-31: upstream R28 stažen mělce, LFS fsck OK, GitHub remote a fetch ověřeny; žádný upload.
- 2026-12-31: dokumentace podle struktury laser, bez změny kódu, verze nebo main.

— ChatGPT (OpenAI), 2026-12-31


## Aktuální rozhodnutí / Current decision — 2026-12-31

Rozhodnutí vlastníka 2026-12-31: vývoj pouze jako modifikace nad nainstalovaným 0 A.D. 0.28.0. GitHub obsahuje jen vlastní změny, nové mapy, upravené soubory v nutném rozsahu, spouštěč a dokumentaci. Kompletní import zdrojů, LFS upload a kompilace enginu se ruší. Samostatná distribuce není v aktuálním rozsahu. Původní data načítá engine z existující instalace. První obsahový milník: vlastní mapa; další mechaniky a boti až na pokyn. Žádné původní knihovny ani buildy na GitHub.

Owner decision 2026-12-31: mod-only development on installed 0 A.D. 0.28.0. GitHub contains only custom changes, new maps, necessary overrides, launcher and documentation. Full upstream import, LFS upload and engine compilation are cancelled. Standalone distribution is out of current scope. Base data loads from the existing installation. First content milestone: custom map; further mechanics and bots require instruction. No base libraries or engine builds on GitHub.

Nahrazuje dřívější importní plán; viz ADR-003. / Supersedes prior import plan; see ADR-003.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World: Zelené údolí / Green Valley
Nový původní generátor maps/random/world_green_valley.js a metadata JSON. R28 rmgen, rmgen-common a rmbiome, mírné pásmo, centrální jezero, lesy, kopce, osady, zdroje, dekorace. Používá existující assety, bez LFS a bez vlastních botů. Preview je dočasně původní mainland.png, nikoli snímek vlastní mapy. Při prvním testu zvolit střední velikost, 2 hráče, bez nomádů; soupeře nastavit bez AI, pokud to nabídka dovolí, případně sandbox. Generování v enginu a hratelnost dosud neověřeny. Referenční API ověřováno v dostupném veřejném kódu a příkladu pro R28; přesný Gitea tag nebyl dostupný k přímému čtení. Žádné vydání ani zvýšení verze.

New original map generator and JSON registration. Temperate terrain, central lake, forest, hills, settlements and resources using installed assets only. Stock preview is a placeholder. First runtime test pending; no custom bots, no LFS, no release.

— ChatGPT (OpenAI), 2026-12-31

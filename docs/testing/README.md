# Testovací plán / Test plan
T01 clone/fetch/switch: PASS (výpis vlastníka). T02 mod selection + restart: PASS (vlastník). T03 launcher + menu: PASS (vlastník). T04 LFS fsck: PASS (lokální upstream, nikoli GitHub). T05 import + fresh clone: NOT RUN. T06 vlastní mapa, průchodnost, ukládání, výkon, rollback, záporné testy: NOT RUN. Evidovat commit, prostředí, očekávání, výsledek, log a datum; nikdy neoznačit neprovedené za PASS. Bez CI pro samotné docs.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World: Zelené údolí / Green Valley
Nový původní generátor maps/random/world_green_valley.js a metadata JSON. R28 rmgen, rmgen-common a rmbiome, mírné pásmo, centrální jezero, lesy, kopce, osady, zdroje, dekorace. Používá existující assety, bez LFS a bez vlastních botů. Preview je dočasně původní mainland.png, nikoli snímek vlastní mapy. Při prvním testu zvolit střední velikost, 2 hráče, bez nomádů; soupeře nastavit bez AI, pokud to nabídka dovolí, případně sandbox. Generování v enginu a hratelnost dosud neověřeny. Referenční API ověřováno v dostupném veřejném kódu a příkladu pro R28; přesný Gitea tag nebyl dostupný k přímému čtení. Žádné vydání ani zvýšení verze.

New original map generator and JSON registration. Temperate terrain, central lake, forest, hills, settlements and resources using installed assets only. Stock preview is a placeholder. First runtime test pending; no custom bots, no LFS, no release.

— ChatGPT (OpenAI), 2026-12-31


## 2027-01-01 — Moving light direction / Pohyb světla
The same 14-minute simulation-time cycle now computes a continuous full azimuth rotation and day elevation curve, low stylized night light and smooth dusk/dawn interpolation, with unchanged phase/alpha fallback. 3383 daylight assertions executed directly against the revised source in V8 (argument bounds, phases and direction wrap). The existing installed stock engine still shows only GUI tint, because it lacks Renderer_SetWorldLighting. The guarded optional native bridge is a separate reference patch in [world-engine 0c8210f](https://github.com/HrajemeSpolu11-star/world-engine/commit/0c8210f8f873fe4120958b6269f01942031ed7d7), not applied to local engine or compiled. Actual light movement, shadows, emission and FPS must be validated in a running patched R28 build. No CI, main or release.

— ChatGPT (OpenAI), 2027-01-01

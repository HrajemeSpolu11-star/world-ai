# WORLD — modulární atlas vlastní hry / Modular game atlas

Start here before changing the project. This atlas records the WORLD layer separately from the installed R28 engine. The exact upstream file inventory lives in [world-engine](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/README.md). Nothing from the original engine is copied into WORLD.

| Module / Modul | Documentation |
|---|---|
| Full WORLD file inventory (snapshot) | [world-files.tsv](world-files.tsv) |
| Code modules and symbols | [world-code.json](world-code.json), [runtime.md](runtime.md) |
| Tree actors and attachments | [world-actors.json](world-actors.json), [art.md](art.md) |
| Ground materials and textures | [world-terrain.json](world-terrain.json), [art.md](art.md) |
| Game simulation and inherited gameplay | [gameplay.md](gameplay.md), [core gameplay audit](../core-gameplay-audit.md) |
| Map, UI, launcher and tests | [runtime.md](runtime.md), [testing](../testing/README.md) |

Use the file inventories as pinned snapshots; atlas files created after a snapshot are not part of that snapshot. Current branch paths can differ. The complete upstream listing is 29,999 files, split into 127 TSV shards/109 module groups. All source/texture data stays in its existing checkout; locally generated UI overrides and the approved external ZIP are not tracked in the WORLD file inventory.

Coverage: WORLD script source retrieval and lexical symbol extraction; actual actor/terrain XML path resolution; not a line-by-line upstream code audit, visual proof or runtime test. Update the atlas whenever adding/removing a dependency, and record tests and unresolved assumptions. See [coverage](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/coverage.md).

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Composable object properties / Kombinovatelné vlastnosti objektů
First native gameplay composition layer: six reusable XML mixins, three concrete scattered-tree profiles, catalog and checked generator. Oak 240 wood/6 workers, pine 160 wood/10 workers, apple 450 food/8 workers and 2 fruit per native 6 s regrowth interval until exhaustion. Profiles inherit stock resource type and actor. Initial experimental balance, only newly generated Green Valley scattered trees; bases/forests unchanged. Compiler rejects incompatible/conflicting/unknown traits and unsafe resulting values. 11 authoring assertions passed; full R28 runtime and local regression script execution pending. No equipment inventory, crafting or dynamic enchantment yet. See [properties atlas](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/properties.md). Earlier inherited-only gameplay description is historical. / První funkční datové šablony vlastností, skutečné změny zásob a přístupu ke zdroji, bez úpravy původního enginu. Další kategorie předmětů a dynamické efekty zatím návrh.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Material provenance and recipes / Původ, hmotnost a recepty
Added independent deterministic material-batch domain helper and data registry (oak, pine, apple, iron; six source mappings, four recipes). Integer grams, material and origin, quality, hardness/strength/flexibility game scores, typed input forms/tags, output/waste and remainder mass conservation. 825 offline assertions passed. Values are provisional. No live inventory, extraction/deposit integration, carrying limits, crafting commands or equipment effects; native economy remains unchanged. Prevent double credit, authenticate ownership and reserve inputs atomically before live integration. See [materials atlas](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/materials.md). / Materiál si zachovává typ, původ, hmotnost a vlastnosti při výpočtu receptu; skutečná těžba a výroba zatím nenapojena.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Founder survival / Pomalý survival s jednou postavou
Owner direction: start with exactly one main character, no settlement, workers or rush combat; gather and construct first personal shelter, gradual development. Everything modular, extensible by properties with explicit defaults, versions, compatibility and tests. Green Valley now places one founder per configured player and four nearby natural sources; native base and nomad spawn removed. New founder and shelter templates, map-local initialization and one legacy stockpile adapter (zero starting resources, transfer carried resources, no parallel credit); optional `-Survival` developer autostart one human/endless. 50 offline fixture checks passed. Actual R28 game and XML loading, save/load, autostart, GUI and real gathering/building not verified. Typed material inventory, weight and crafting remain pending. See [survival atlas](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/survival.md). / Jeden zakladatel, bez vesnice, pomalý postup, první obydlí, oddělené moduly a rozšiřitelné vlastnosti. Dočasný most původní ekonomiky, nikoliv hotový inventář. Historické popisy startu s osadou jsou překonány. No engine build, release, main merge or CI.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Extensible material properties / Rozšiřitelné vlastnosti bez změny výpočtů
Added optional schema-1 property registry (typed integer range, default, unit and deterministic mass-weighted aggregation); legacy hardness/strength/flexibility fields continue to work. New material properties use a separate bag; missing values use registry defaults. Existing material batches remain compatible because composition references material IDs. Recipes can optionally specify min/max property requirements for the actual consumed mass; old recipes unchanged. Demonstration moisture property (provisional percentages); future properties may be registered without changing the helper when the same supported aggregation applies. New semantics such as flammability events, temperature simulation or elemental damage still require dedicated consumers. Catalog version pinning/migration for real saves remains necessary. 825 original assertions on extended catalog, 825 on legacy catalog, 20 extension assertions passed. Pure domain helper only; not live inventory or crafting. / Nové vlastnosti lze přidávat do datového registru s rozsahem, jednotkou, výchozí hodnotou a pravidlem skládání. Stávající materiály a recepty zůstávají kompatibilní. Nová herní mechanika vyžaduje samostatný modul, ne přepis jádra.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — WORLD-only presentation / Samostatné rozhraní WORLD
Owner requests a simple solo menu, no original match/multiplayer/campaign/community/editor branding in ordinary WORLD screens, retain native code. Added standalone tracked pregame page with Continue/New Game/Load Game/Settings/Exit, direct R28 GUI autostart (one human, no AI, endless, 192 tiles, zero resources, hidden map, cheats disabled), compatible single-player WORLD save filter and separate non-overwriting save page, settings entry (options/hotkeys/language), reduced native options list, simple WORLD loading page, map-scoped session presentation policy (population/gatherer counters, civ emblem, build label, diplomacy/trade/match buttons, multiplayer minimap controls, chat panel, match-speed button hidden; pause/save/settings/hotkeys/exit retained). Native engine, multiplayer code, stock installed assets and saves untouched. Existing art ZIP optional for standalone menu; local installer still generates earlier visual files but standalone page bypasses old menu. 16 offline predicate/launch attribute checks and JS syntax parse passed. Actual game GUI loading, save/load, layout and engine callbacks not tested; residual native tooltips/hotkey settings, selection panels and other dialogs require runtime review; not a claim of exhaustive removal. / Samostatná nabídka a omezené herní rozhraní, zachován původní kód a licence. Žádné mazání uložených her, main, CI, build ani vydání.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Luminous undergrowth and geology / Svítící keře, kameny a rudy
Actual in-game asset files, not concept art. Eight modular nature prop families (berry, bush, pebble, stone, quarry, ore, ore_large, mushroom), two deterministic 3D variants each, 16 new COLLADA meshes (4,298 triangles total, 116–405 per mesh), six original 256×256 DXT5 DDS files including full mip chains and emissive specular-alpha masks, and one AO-capable mineral glow material. 22 native actor definitions adapted, preserving all 80 listed original mesh variant entries; mineral base and spec textures replaced, original normal and AO references retained. Shrub native foliage remains intact, with original modeled leaves, stems, glowing fruits and crystal flowers attached at root. Atlas/stone/ore textures are original procedural assets, not extracted concept images. Original art source textures were LFS pointers via this connection, so no claim of UV-specific derivative shrub skins. New Green Valley maps distribute all five berry types and add six bounded decoration groups (shrubs, larger rocks, mushrooms); existing active stone/ore/berry/decor actors updated. Non-temperate upstream assets are outside this pass. Some additional adapted geological actors are available for later map use, not all placed in Green Valley. No gameplay template changes, new resource types or extra inventory credit. Emission requires supported material settings; it is self-light, not dynamic illumination of nearby terrain. Native night cycle, import, placement fit, actual performance and appearance not tested. Static verification: all 16 mesh paths, six DDS files, eight prop actors and 22 adapted actors present; 72 new actor references resolved against own and pinned R28 trees; all six DDS byte-for-byte regenerated and eight sampled DAE matched generator. Generator supports check-only by default and --write to regenerate. See nature-assets.json and nature-actors.json. No engine build, release, main merge or CI.

Skutečné prostorové modely a textury jsou zapojené do generátoru Zeleného údolí. Přidané houby a dekorativní keře zatím nejsou těžitelné, původní ložiska a bobule zachovávají herní mechaniku. Vzhled, velikost doplňků, barvy a četnost jsou první implementační nastavení; vyžadují vizuální kontrolu v R28. Nejde o kompletní přepracování nepoužívaných pouštních, tropických a dalších biomů.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — WORLD grass / Vlastní prostorová tráva
Ten original COLLADA grass meshes (fine low/tall, sparse/dense meadow, broadleaf, dry, blue/violet bloom, arcane, forest) use different card geometry and silhouettes, 24–32 triangles each, 264 total library triangles. Eleven actor XML definitions (ten individual plus weighted meadow actor), one shared transparent GPU wind/self-light material and two original 512×512 DXT5 DDS atlases (color+alpha and specular/emission, full 10 mip levels). Native R28 model shader USE_WIND uses sim_time and vertex height; no skeletal animations or custom simulation ticks. Blue/violet flowers and arcane tips have emissive masks; no dynamic illumination. Green Valley replaces native grassShort with world/grass_meadow.xml, preserving existing group budget 65–180 and 2–4 tufts per group, nominal max 720 tufts / 23,040 grass triangles, weighted average 26.56 triangles per tuft. No grass density increase or terrain texture changes. All ten variants eligible via weighted actor; actual instance mix depends on seed. All ten committed DAE and both DDS reproduced byte-for-byte; weighted actor and map placement verified, generation checks for nondegenerate triangles, UV ranges, alpha silhouettes and emissive pixels passed. Check with node scripts/Generate-WorldGrass.cjs (no writes unless --write); no Node required by game. See docs/atlas/grass-assets.json for profiles and paths. Material animation, actual visual fit and frame time not tested in running R28. Alpha blending cost is not captured by triangle count. No engine build, release, main merge or CI.

Deset samostatných modelů, sdílený atlas, levné vlnění přes původní shader, bez kostry. Kvetoucí modrá a fialová varianta a magická tráva mají samosvítící detaily. Počet trsů nezvýšen, původní plošné textury terénu zachovány. Skutečné vykreslení a FPS je nutné ověřit ve hře; číselné limity jsou z generátoru, nikoli měření výkonu.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Grass placement / Rozmístění trávy v mapě
Green Valley now directly places ten individual WORLD grass actors instead of relying only on weighted actor selection. Modular world_vegetation/grass.js allocates at least one requested group per species, weighted remainder, exactly the existing 65–180 total group budget, 2–4 tufts per group. Preferred habitats: ordinary meadow, dense/flower/dry terrain, forest edges and woodland. Bounded native createObjectGroups attempts and fallback to open meadow only for unplaced groups; successful total cannot exceed budget. Actual placements may fall short if constraints prevent placement; native RNG sequence for subsequent decoration changes. Up to 720 tufts / 23,040 triangles, unchanged nominal limit, not measured FPS. All ten species paths and allocation across budgets 65–180 plus mocked successful/partial/failed placement (598 assertions) verified. Real map generation and visuals remain untested. / Přímé rozmístění všech deseti druhů, samostatný modul, zachovaný limit, lesní podrost a kvetoucí louky. Při neúspěšném umístění náhradní pokus na louce, žádné překročení rozpočtu. Nová mapa nutná. Bez změny původního enginu, main, CI nebo vydání.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Sparse meadow and missing apple canopy / Hustší louky a oprava koruny
Screenshot showed very sparse grass and trunk-only apple. Confirmed R28 ObjectBase.cpp erases earlier props at the same attachment point when a later variant group defines props. Fixed apple by combining original crown and new crystal roots in each of four native mesh variants; no late root-only group. Grass nominal budget at 192 tiles increased from 84 to 600 groups (up to 2,400 tufts / 76,800 grass triangles), area-scaled, hard cap 1,350 groups (5,400 tufts / 172,800 triangles). Concentrate up to 32% of selected species groups in a 12-tile radius around the founder; tighter 1.4-tile group radius and 0.3-tile self spacing. Reduced exclusion radii, still avoid water, resources and player tile. No terrain texture or mesh change; no per-frame simulation work. 1278 offline allocation/mock placement/prop checks passed. Real map, transparency cost and FPS not measured; density is a provisional visual/performance tradeoff. New map required. / Příčina chybějící koruny potvrzena v kódu enginu; opravena kombinace doplňků. Výrazně hustší tráva zejména u startu. Skutečné vykreslení a výkon ještě ověřit. No engine build, CI, main or release.

— ChatGPT (OpenAI), 2026-12-31

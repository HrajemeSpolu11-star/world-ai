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


## 2026-12-31 — oprava startu / startup fix
Uživatel hlásí opakované otevření správce modifikací při novém spuštění. Spouštěč již neposílá -mod=mod ani další explicitní mod argumenty; engine načte uložené aktivní modifikace. Jednorázově použít Uložit a restartovat s public a world-ai v povoleném seznamu. Poté zavřít hru a spustit launcher znovu. Příčina je pravděpodobná, ne potvrzená v R28; praktický retest čeká. Neměníme mapu, verzi ani instalační data.

The launcher now uses saved mod configuration, without explicit mod arguments. Save and restart once with public and world-ai enabled, then close and retest. Exact R28 cause and fix require runtime verification. No release.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — R28 map runtime fix
After restoring the missing installed public game data by reinstalling 0 A.D., the main menu and World map selection work. User's runtime screenshot confirms `generateMap` is called but fails at world_green_valley.js:21 with `x is read-only` from Vector2D.round/set. The center is now copied into a new Vector2D with rounded coordinates, rather than mutating the engine-owned center. Full generation remains to be verified on R28; no engine binaries changed, no release.

Po obnovení původních dat hry funguje hlavní nabídka a generátor vlastní mapy se volá. Opraven pokus měnit souřadnice středu mapy pouze pro čtení. Úplný průchod generátorem zatím neověřen.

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


## 2026-12-31 — Repeated stains and abrupt terrain borders
User's runtime screenshots show recurring orange soil islands in worn/dry textures and sharply delineated angular meadow regions. Removed exposed soil masks, isolated pebbles and conspicuous baked flowers from all six repeating meadow textures and from forest/shore; reduced low-frequency contrast and narrowed grass palette. Dirt remains a separate terrain for intentional placement. Replaced radial sectors with deterministic world-space smooth multi-scale value noise and an ordered six-tone palette. Widened the shoreline bands and use dense grass at outer woodland edges. Native R28 blend stacks operate on neighboring 3×3 tiles; no engine shader changes. Flowered grass is currently a subtle grass shade only, not a fully implemented 3D flower meadow. Existing grass actors retained. Offline field test: 3798400 neighboring edges over 20 size/seed cases, maximum adjacent palette difference 1, minimum used shades 6. DDS headers and byte lengths checked during generation. Previous PNG concept sheets retained as historical, not current texture previews. In-game transition quality and texture repetition still require visual confirmation. No main merge, release or CI.

Oprava podle snímků: z travních textur odstraněny opakované hnědé fleky a nápadné květy, odstíny sladěny; sektorové dělení nahrazeno spojitým šumovým polem. Rozšířeno napojení břehů a lesů. Nejde o nový shader a výsledek ve hře ještě není ověřen.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World Fantasy Realms visual skin
Owner approved the illustrated fantasy menu concept. Prepared the exact approved 1672×941 background and logo derived from the approved mockup, plus independent ornamental PNG panels, button states, corners, icon frames and minimap ring (17 assets, separate `world-fantasy-theme.zip`, SHA-256 `ef25fb8cc60d9a69b59f25334138c609dcfc868b4591453b8eab52b8e3273939`). The binary archive is supplied separately because the generated image files are not accessible to the GitHub connector in the same execution environment. Repository includes the actual R28 visual patch installer, background module, automatic launcher integration, ignored local overrides and reversible removal. The installer reads only required stock GUI XML/JS from the installed public/mod layers (loose files or zip), checks exact version 0.28.0, validates required GUI IDs, hashes the approved pack, stages all outputs and refuses overwriting unmanaged files. No copied upstream source is committed. It updates main menu, submenus, shared buttons and dialogs, settings/game setup where shared styles apply, the major session HUD panels, minimap ring and portrait frames. Native captions, original actions, hotkeys, translation, feedback/attribution, existing resource and civ icons, minimap masks and simulation are preserved. No new gameplay, no fictional news claims, no main merge or release. Local R28 execution and pixel-perfect comparison with the concept remain unverified; icons and exact positions are retained for usability rather than an exact pixel replica. The supplied archive was checked for 17 valid PNGs and ZIP integrity.

Vlastník schválil fantasy styl menu. Připraven skutečný samostatný grafický balík a implementace vzhledu v repozitáři; launcher ho jednorázově načte z Downloads. Původní funkce a rozložení HUD zůstávají. Použití společných stylů mění vzhled podnabídek bez přepisování jejich logiky. Původní instalace nedotčena. Ověření ve hře zatím čeká.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — UI static integration checks
Verified 30 required sprite names across four upstream reference GUI files, four original JavaScript patch anchors, and the actual new background module against five simulated viewports (800×600 to 2560×1080); no aspect-ratio distortion or underfill in those tests. Added adaptive main menu button heights for larger viewports and submenu vertical bounds; retained all existing menu actions. Installer uses explicit .NET StreamReader constructor. Reference checks are against the accessible upstream mirror, not a local engine run. Installer validates the actual installed R28 files before applying. Windows PowerShell execution and rendering in the game still require local verification.

Statická kontrola 30 jmen spritů, čtyř kotev a pěti poměrů obrazovky. Doplněno přizpůsobení výšky tlačítek a umístění podnabídky. Lokální běh zatím neověřen.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — R28 texture converter compatibility fix
User's runtime screenshot confirms the theme's GUI object and sprite wiring is active, but Pyrogenesis rejects PNGs with non-power-of-two dimensions, leaving background, logo and several button/panel textures gray. Installer revision 3 now decodes and normalizes every one of the 17 whitelisted images to independently rounded-up power-of-two dimensions before applying local overrides; already compatible PNGs remain byte-identical. Alpha is retained using 32-bit ARGB and source-copy bicubic sampling. Output dimensions are revalidated before committing staged files. Original art package and its SHA-256 are unchanged; launcher automatically migrates revision 2 using the existing ZIP. No new download needed. GUI layout and original intended display aspect ratio remain unchanged. Actual supplied ZIP was independently opened, checksum matched, integrity verified and all 17 PNGs decoded and tested with Pillow resampling: 7 need conversion (background 1672×941→2048×1024, 4 button states 512×80→512×128, logo 296×174→512×256, panel 384×1024→512×1024); 10 already compliant. Windows System.Drawing execution and in-engine render have not yet been verified. No changes to the installed stock files, gameplay, main or mod version.

Oprava podle skutečné chyby enginu: instalátor revize 3 automaticky převede všech 17 grafických prostředků na rozměry mocnin dvou, zachová původní ZIP i jeho kontrolní součet. Převod rozměrů nezávisle ověřen na skutečném balíku; běh PowerShellu a výsledek ve hře zatím neověřen.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Main menu runtime confirmation / potvrzení hlavní nabídky
Owner supplied an in-game screenshot confirming the fantasy main menu now renders after installer revision 3 (commit `19aa608`): approved landscape, WORLD Fantasy Realms logo, gold/green frame, eight main menu entries, community links, original attribution and feedback panel are visible. This confirms the Windows installer and main-menu texture conversion for the observed run. Submenu actions, in-match HUD, other resolutions and performance are not independently confirmed by this screenshot. Owner requests no tree-related code changes at this point; no such changes were made. Documentation-only update, no main merge, release or CI.

Vlastník snímkem ze hry potvrdil funkční vykreslení nové hlavní nabídky po opravě rozměrů textur. Ověřeno pozadí, logo, rámy a viditelné položky nabídky včetně původních odkazů a atribuce. Funkce podnabídek, HUD v zápase a výkon zatím tímto snímkem neověřeny. Kód stromů ponechán beze změny podle pokynu vlastníka.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Crystal-root fantasy trees / fantasy stromy s krystaly
Owner explicitly authorized actual art implementation, superseding the earlier instruction not to change tree assets. Reuse the stock oak, pine and blooming apple meshes, template IDs, resource quantities, footprint, obstruction, and wind settings. Seven native actor XML files are overridden within the mod only. Six source skins were SHA-256 verified against the LFS mirror pointers, decoded, recolored and exported as BC3/DXT5 color and inverse-alpha self-light masks with mipmaps (12 files). Original UV positions are retained; BC3 alpha quantization can differ from original alpha at partially transparent edges. Three original static COLLADA root/crystal meshes (636 triangles each, four crystal shapes and six curved roots, including two wraps around the central crystal) and six original atlas/mask files are added. Their native root attachments follow the tree without simulation entities, particles or dynamic lights. Three palettes: turquoise oak, sapphire pine, amethyst apple. Existing model shader with USE_SELF_LIGHT uses specTex alpha 0 for self-light and 1 for normal lighting; at low material quality the fallback does not self-light. Bloom depends on graphics settings. Green Valley chooses native oak, pine and apple IDs; other species may remain. No gameplay templates or installed files modified. DDS header/size generation checks, source hashes and nondegenerate triangle checks passed during generation; actual R28 import, root orientation/fit across stock variants, forest performance, and quality of glow not yet runtime verified. User must create a new Green Valley map for the altered species selection. No main merge, release or CI. Source art derived from 0 A.D. / Wildfire Games contributors (CC BY-SA 3.0); actor XML retains upstream licensing, original meshes referenced from installed data; see THIRD_PARTY_NOTICES. Reproduction scripts require Node only for development, not for gameplay.

Na výslovný pokyn vlastníka byly vytvořeny skutečné herní assety tří existujících druhů stromů: nové prostorové kořeny a krystaly, upravené textury a samosvítící masky. Původní herní vlastnosti zůstávají. Barvy a velikost doplňků byly zvoleny jako první fantasy varianta; skutečné vykreslení a výkon ve hře zatím neověřeny.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Anchored fantasy HUD / Rozmístění fantasy HUD
Revision 4 moves the original minimap container to the left screen edge and the command container to the right, with the selection panels retained in the center. Native dimensions, vertical positions, input handlers, minimap hit masks, resource values, portraits and simulation remain unchanged. Decorative corner sprites are enlarged and the top ribbon gains a turquoise accent; existing verified ZIP is reused. Layout geometry requires the native 1024 logical-width bottom-panel topology, validated before committing local files. At width 1024 the original four-pixel overlaps are retained; wider screens separate the panels. The installed R28 XML is read locally; an unexpected topology aborts before overwriting the existing skin. Added a Windows PowerShell fixture test, not executed here. Six viewport widths checked by independent arithmetic (1024–2560); actual Windows installation, GUI scaling, interaction, rendering and performance remain unverified. No engine patches, main merge, release, CI or new art archive.

Revize 4 odděluje minimapu vlevo, příkazy vpravo a výběr uprostřed, zachovává původní rozměry ovládacích prvků a jejich funkce. Využívá stávající grafický ZIP, větší ornamenty a tyrkysový akcent horní lišty. Instalátor odmítne neznámou strukturu R28 před přepsáním lokálního vzhledu. Test výpočtu šesti šířek proveden; PowerShell test a skutečné zobrazení ve hře zatím neověřeny. Nejde o kompletní nový grafický balík ani o streaming světa.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Camera and spatial performance / Kamera a prostorový výkon
Verified R28 source at 0ad/0ad a2cae4d6: terrain patches 16×16 tiles, tile size 4, hierarchical pathfinder chunks 96×96 navcells, native GameView frustum submission. World launcher now uses process-only command config zoom.max=145 (stock 200), zoom.default=100 (stock 120), wheel speed=24 (stock 32); -OriginalCamera restores original config behavior. Native camera constraints apply; no far-plane, simulation, resource, pathfinding or visibility override. Meadow generation now precomputes the two noise lattices and axis interpolation weights; 2523136 tile comparisons (six map sizes, four seeds) matched the old implementation in JavaScript. No changed decoration/resource budgets or RNG sequence. This is native culling support and faster map generation, not dynamic world streaming, no measured FPS gain. Existing saved maps need no regeneration for camera changes; new maps use cached sampler. Local R28 runtime profiling pending. No engine build, release, CI, or main merge.

Omezení vzdálení kamery na 145 místo 200, výchozí 100, jemnější kolečko 24. Bez zásahu do uživatelské konfigurace či herní simulace. Výpočet terénních odstínů používá předpočítané mřížky šumu; 2523136 porovnání dlaždic beze změny výsledku. Skutečný streaming a vzdálené uspávání entit nejsou implementovány, FPS nebylo měřeno. Audit herního jádra viz docs/core-gameplay-audit.md.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — WORLD atlas / Modulární technický atlas

Při každé další práci nejprve číst [atlas WORLD](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/README.md) a relevantní modul [atlasu enginu](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/README.md). Inventura R28: 29 999 sledovaných souborů, 1 149 adresářů, 109 skupin, 127 katalogových TSV. Inventura vlastního modu: snapshot 116 sledovaných souborů před atlasem, 13 JS/CJS/PS1 souborů, 912 řádků a 38 nalezených deklarací funkcí/tříd; 12 actor/material XML, 89 unikátních explicitních odkazů (44 WORLD, 45 R28, žádný chybějící cíl), 13 terénních XML a 36 odkazů na textury. Atlas obsahuje rozhraní mezi moduly, grafickým obsahem a herní simulací. Při změnách doplňovat závislosti, revizi, pokrytí a skutečné testy; původní historii zachovat. Kompletní soupis cest není kompletní řádkový audit upstream ani runtime ověření. Lokální lexikální scanner je v world-engine; jeho úplný běh na notebooku zatím neproveden. Žádné původní zdroje, LFS data, buildy, vydání nebo main merge.

For every subsequent task, read the WORLD atlas and relevant engine atlas module first. R28 complete path inventory: 29,999 tracked files, 1,149 directories, 109 module groups, 127 TSV shards. WORLD snapshot before atlas: 116 files, 13 JS/CJS/PS1 files, 912 lines, 38 detected declarations; 12 actor/material XML files, 89 explicit unique links (44 WORLD, 45 verified R28 paths), 13 terrain XML and 36 texture references. Maintain revision-pinned metadata, dependency changes and actual tests; preserve history. Path inventory is not exhaustive semantic code audit or runtime validation. Local scanner full execution pending. No engine import, LFS, builds, release or main merge.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Composable object properties / Kombinovatelné vlastnosti objektů
First native gameplay composition layer: six reusable XML mixins, three concrete scattered-tree profiles, catalog and checked generator. Oak 240 wood/6 workers, pine 160 wood/10 workers, apple 450 food/8 workers and 2 fruit per native 6 s regrowth interval until exhaustion. Profiles inherit stock resource type and actor. Initial experimental balance, only newly generated Green Valley scattered trees; bases/forests unchanged. Compiler rejects incompatible/conflicting/unknown traits and unsafe resulting values. 11 authoring assertions passed; full R28 runtime and local regression script execution pending. No equipment inventory, crafting or dynamic enchantment yet. See [properties atlas](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/properties.md). Earlier inherited-only gameplay description is historical. / První funkční datové šablony vlastností, skutečné změny zásob a přístupu ke zdroji, bez úpravy původního enginu. Další kategorie předmětů a dynamické efekty zatím návrh.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Post-commit verification / Ověření po zápisu
Read the committed compiler and catalog back from GitHub and executed the compiler in an isolated JavaScript environment. All nine generated XML files matched byte-for-text; all three template IDs are present in the map generator. Ran 13 assertions against actual R28 ResourceSupply.js (a2cae4d6) methods using synthetic merged templates and stub engine/timer: initial/max gatherer values, admission limits, extraction and fruit replenishment. All passed. This does not validate native XML loading, real timers, GUI, pathfinding or multiplayer. / Všech devět uložených XML odpovídá generátoru; tři profily napojeny v mapě. Třináct kontrol skutečných metod R28 se simulovaným okolím prošlo. Nejde o praktický test hry ani nativní zpracování XML.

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


## 2026-12-31 — Presentation compatibility pass / Kontrola kompatibility rozhraní
Fixed a source-confirmed R28 GUI VFS restriction: art/ cannot be queried through Engine.FileExists in GUI scripts; now detect optional fantasy textures through generated sprite definitions in the permitted gui/pregame/sprites.xml. Save filter requires WORLD founder trigger (legacy RTS-style Green Valley saves are not shown; files untouched). Avoid updating controls after a successful page switch. Hide additional research/group/game speed UI; guard chat/game speed actions alongside original dialog guards. Filter the hotkey editor's displayed categories through an allowlist, preserving native bindings and conflict detection. Loading bar shows percentage only. Verified ModernList and ProgressBar API in R28. 31 predicate/attribute/hotkey fixture assertions and JS syntax checks passed outside the engine. Actual R28 UI and save execution remain unverified. / Opraven přístup k volitelným texturám, filtr starých her, zkratky a další strategické prvky. Původní kód a uložené soubory zachovány.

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


## 2026-12-31 — Evening visual pass / Podvečerní grafika WORLD
Owner screenshot confirmed restored apple canopy and grass still too small. Regenerated ten real grass meshes: height 2–2.2× and width 1.65×, actual bounds 1.003–2.086 engine units, 24–32 triangles unchanged, shared atlas unchanged. Map 192 budget raised to 1,000 groups / up to 4,000 tufts (global hard cap 1,350 groups), selected starter allocation 48%, closer clustering; actual placements depend on terrain constraints. Static late-evening module applies native R28 ambient, sun elevation/colors, water and fog; no dynamic day/night cycle. HDR effect selected explicitly: source PostprocManager.cpp skips the default effect, hdr.fs uses bloom threshold 0.07 (setPPBloom 0.65). User graphics settings/backend must support and enable post-processing for halos. Root crystal geometry enlarged 28% height/13% radius; all six root DDS regenerated with brighter RGB and zero specular alpha on crystals; all six derivative tree masks boosted in compressed DXT5 alpha endpoints only, preserving RGB/index bits and texture dimensions; original tree base skins unchanged. Six nature DDS regenerated with wider mineral veins and stronger emission, eight mineral meshes taller. Removed low-quality alternatives that disabled self-light in three custom mineral/tree materials; this can add shader cost on low settings. R28 GLSL model_common.fs uses mix(baseColor,litColor,specAlpha): self-light, not actual dynamic light cast onto terrain. New dusk test plus 1,278 grass placement checks, regeneration of ten mesh definitions, DDS header and compressed-alpha byte invariants checked offline. Actual engine render, glow on user backend and FPS not verified. Geometry/density and light values provisional visual tuning. No upstream import, build, CI, main or release.

Tráva je nyní výrazně vyšší a širší, večerní osvětlení je samostatný modul, krystaly a kamenné žíly mají zesílený samosvit. Pro viditelný světelný opar je zapojený původní HDR/bloom, pokud jej grafika umožňuje. Nejde o dynamický zdroj světla ani časový cyklus. Založit novou mapu. Skutečné vykreslení a výkon ještě ověřit.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Standalone crystals and fauna inventory / Samostatné krystaly a katalog zvěře
12 original DAE meshes and 12 actor definitions: six colors, individual six-sided shards (24 triangles, 3.9–4.6 engine units high) and five-shard clusters (120 triangles, 4.368–5.152 high). Shared two 256×256 DXT5 DDS files, nine mip levels, spec alpha zero throughout, existing self-light material. Separate bounded map module creates 30 single formations, 18 clusters requested at size 192, four additional formations per founder in 13-tile radius; maximum 90 global requests plus four per founder. Avoids water, player, resources, forest, hills and previously placed crystals, bounded retries. Actual counts depend on placement constraints. Decorative actors only, no collision, mining or parallel inventory credit. 133 offline generation/placement mock/texture header checks passed, test script added. Map and appearance not run in R28. Fauna: pinned tree lists 61 fauna templates, 3 fish templates and 96 fauna actors, verified selected native templates and animation definitions; see fauna.md and fauna-assets.json. Current deliberate map wildlife is deer, no new animals placed. Original engine unchanged, no main, CI, release or build. / Samostatně stojící větší svítící krystaly v šesti barvách, skupiny po pěti krystalech. Přidány do generátoru mapy i poblíž zakladatele. Zvěř pouze zmapována. Nová mapa nutná; skutečný vzhled a FPS zatím neověřeny.

— ChatGPT (OpenAI), 2026-12-31


## 2027-01-01 — Return to classic strategy; seven ages / Návrat ke klasické strategii a sedm věků
**Owner decision:** supersedes the earlier one-founder survival-only direction. WORLD is a classic RTS on R28, preserving the original gameplay architecture and our fantasy map/assets. Green Valley uses native placePlayerBases with civic centers, civilization starting units, chickens, berries, ten trees and nearby stone/metal mines. Removed survival trigger registration and zero-stockpile transfer from active map; founder/shelter/templates and helper sources remain archived, not active. New Game defaults to one human Athens vs one Roman Petra AI (difficulty 2, balanced), 192 tiles, 300 starting resources, conquest, cheats disabled, no multiplayer menu. This preset is a provisional choice, not a fully configurable new-game setup. Classic HUD population/gatherer counters, production/research, civilization/structure tree, trade, diplomacy, game speed, groups and summary restored; WORLD branding and fantasy HUD preserved. Old founder-mode saves are hidden, not deleted. Use new game. -Survival now rejects archived mode before applying local theme; ordinary two-command launch unchanged.

Six ordinary ages: Village, Town, City (original R28 data unchanged), Kingdom, Empire, Ascendant; seventh special Arcane Age. Civic center native Researcher chain extended with phase_kingdom/empire/ascendant/arcane, each with generic/Athenian/Persian variants (12 research definitions and four canonical alias definitions), retaining civilization-specific original town/city research. New ages require predecessor and 2 City structures, 18 Structures, 25 Structures, 1 Wonder respectively; costs, time and effects in simulation/data/world/ages.json. Native TechnologyManager validates requirements and applies modifiers; original production queue, payments, cancellation, ownership and save model reused. New shared phase ordering traversal fixes the observed native UnravelPhases ordering failure for extended chains, retaining original R28 function for unextended chains and cycle fallback. GUI age label derives highest researched canonical phase from native simulation state; does not introduce parallel progression state. New ages give real gathering/building, health/territory, training and combat/Wonder-income bonuses. They do not yet introduce new unique buildings, models, units, spells, full technology trees, or custom magic currency. The special age name and values are initial balance proposals, not measured balance.

Validation: 25 classic presentation fixture checks; 37 prerequisite/order/UI age checks using exact R28 DeriveTechnologyRequirements and extended sorter (all three suffixes, reversed input); 285 further mocked native Researcher.GetTechnologiesList and TechnologyManager.CheckTechnologyRequirements checks across all 15 civilizations using catalog-derived templates. Verified native Petra reads phase list from CC, checkPhase includes phases >=3 and workPhase4, HQ handles unknown building classes and Wonder. No actual R28 AI match, research payment/completion, GUI appearance, save roundtrip, frame time or balance test; actual native AI strategy at higher ages remains to be tested. No binary patch, upstream import, CI, main or release.

Česky: vracíme se ke klasickému RTS, nikoli survivalu s jedinou postavou. První tři věky zůstávají, přidané čtyři jsou skutečné návazné výzkumy s podmínkami, cenou a efekty. Magický věk je zvláštní nadstavba vyžadující div světa, zatím bez samostatného kouzlení. Grafika přírody a modulární materiálové jádro zachovány, inventářový prototyp není zapojen do ekonomiky. Starší rozhodnutí o survivalu jsou historická. Nová hra je nutná, původní uložené soubory nesmazány.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — Nature development stages / Etapový rozvoj přírody
Owner direction: preserve classic RTS and seven ages, extend natural systems incrementally. Actual changes, not concept images.
1. Ancient tree: unique protected Gaia landmark placed once before forest generation, near the central lake; reserves a six-tile site. Three original COLLADA meshes: trunk with sculpted facial relief (eyes/brow/nose/cheeks/lips), branching roots/limbs and crown; 4,544 + 1,782 + 1,776 = 8,102 triangles, 40.1 engine units high, ~34.6 wide. Two 512×512 DDS atlases, mipmaps, turquoise self-lighting veins. One actor with two root props, no harvesting or new powers. Procedural first asset, not a reconstruction or a guarantee of matching reference art; facial readability, canopy quality and orientation must be checked in game. Candidate search rejects unsafe sites and fails map generation if none found; small-map/many-player edge cases not yet runtime verified.
2. Growth: three species (oak, pine, apple) x four original younger meshes, mature stage uses existing actors. Five stage names in identity panel, resource amount and worker capacity native; seed/sapling/small/medium/adult. Oak/pine 0/8/35/90/200 native wood; apple 0/0/35/90/400 native food. Existing dense/light/fertile adult profiles remain. Stages 60/120/180/240 seconds plus initial deterministic offset, 5-second scheduler, max 24 due entities per tick. New trees placed in bounded groups, no ongoing automatic reproduction. Existing mature forest trees remain mature. Uses native ChangeEntityTemplate, keeps resource deficit and postpones while gatherers registered, skips removed trees. No inventory-based seed planting yet. Actual save/load, schema, runtime transitions and model import untested.
3. Crystals: six native ore-derived selectable cluster templates; no individual crystals spawned by current map, original singles retained in asset library. 450 metal.crystal per deposit, 6 gatherers, per-player phase_kingdom gate (fourth age), normal ore animation/cursor/dropoff, no additional resource credit. 18 global cluster requests at size192 plus two per starting settlement. Native simulation denies locked gather rate and checks gate during actual extraction; AI template rate uses existing requirements helper. Distinct resource subtype, not independent stockpile/mana yet. Balancing, actual mining and AI behavior untested.
4. Day/night: 14 simulation minutes, 5 day/2 dusk/5 night/2 dawn, interpolation and display from native elapsed simulation time, 1s update. Stock R28 has no live sun/ambient GUI API; fallback is visual tint under HUD, which does not change actual lighting, shadows, fog, visibility, or selective emission. Day map baseline set; six root texture files regenerated with three brighter veins. GUI supports future Renderer_SetWorldLighting bridge if available; no native binary patch or build performed. Do not call fallback a true dynamic light cycle. See world-engine lighting audit.
Verification: generated models/texture dimensions, Git tree path/size and indexed triangle contracts, native-style growth and unique-placement mock fixtures (133 checks), crystal plan/gate fixtures (64 checks), daylight timing samples (848 checks). 1,045 checks total, not a running R28 match. All changes on development, no main/release/CI. New map required. No original data import.

Česky: Prastrom je skutečný prostorový model se sochařským reliéfem tváře, nikoli obrázek. Vždy jeden netěžitelný orientační bod při úspěšném vygenerování mapy. Běžné stromy mají pět stádií a rozdílné výnosy, mladé stromy jsou nově rozmístěné na mapě; přirozené množení a sázení jsou další etapa. Krystalové shluky jsou těžitelné až od IV. věku a zatím dávají kov. Čtrnáctiminutový cyklus na současném enginu používá vizuální filtr; skutečný pohyb slunce/stínů vyžaduje schválenou úpravu enginu. Žíly kořenů jsou výraznější. Vzhled Prastromu, skutečný průběh růstu, těžba, cyklus a výkon dosud neověřeny ve spuštěné hře. Fáze a výnosy jsou první nastavení pro vyvážení, ne finální balance.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — Nature lifecycle / Životní cyklus přírody
WORLD classic RTS remains active. Green Valley registers a second serialized trigger, with a five-second tick and a 30-second bounded spread survey; original growth scheduler is reused. Three tree species spread seeds, and five native berry species can create a young, 20-food bush that matures after two minutes (same existing visual actor; no new bush mesh). Natural growth is capped at baseline +128 trees and +24 bushes; each spread survey attempts at most 12 parents, creates at most one successful child/cache, rejects occupied/non-neutral sites and uses native obstruction/land check. Initial adult forests remain unchanged by ageing; newly matured trees live 30–40 simulation minutes, postpone while gatherers are registered, then become an original 36-triangle nonharvestable stump for three minutes. Normal harvested trees retain native exhaustion semantics (no stump on harvest). Existing grass remains visual/GPU animated; no per-tuft simulation. Minerals remain finite. No animal reproduction in this pass.
Three distinct seed caches use native Treasure collection, store actual per-player/species integer seed counts in Trigger state, never award food or other resources, and expire after four minutes (max 18 active). Native builders can place three planting markers in own territory at five food and five base build seconds. Completed markers wait if the matching seed is unavailable, consume exactly one on successful conversion to Gaia seed, then enter normal growth. Native notifications show collection/planting balances, not a permanent HUD inventory. Markers do not have the Structure class; construction statistics/AI interactions need live verification. Native builder mixin adapted from pinned R28; all three options are available wherever the mixin is used, but seed logic is registered only on Green Valley. No other map is supported for planting yet. Values provisional. No independent custom network command, no native engine change, no CI or release. New match required. Added Node mock test for economy, transitions, spread, lifecycle and rejected placement; fixture is not actual game execution.

Česky: přirozené množení, skutečný sběr tří druhů semen do oddělené zásoby hráče a výsadba přes nativní stavební příkaz. Mladé keře dozrávají; nové dospělé stromy přirozeně odumírají a zanechávají prostorové pařezy, zatím nikoli po vytěžení. Zásoba se hlásí notifikacemi, bez samostatného trvalého HUD. Tráva zůstává dekorativní, zvířata a živé osvětlení jsou další samostatné práce. Skutečné načtení XML, UI sběru/stavby, mapa, save/load, výkon a vizuály dosud neověřeny v R28.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — Ecology hardening / Vyvážení a omezení ekosystému
Added requests for three collectible starter seeds per settlement (one per species, native bounded placement, actual count depends on available area); they are registered at init and expire after 12 simulation minutes. Runtime spread alternates tree/caches/berry and rotates species independently, with category-specific cursors rather than scanning unrelated forest entities. Global active cache cap 24; each natural spread survey is still limited to one success. Unused planting markers expire after ten minutes with no seed consumed and no food refund; markers do not block movement/pathfinding while waiting, 24 markers checked per tick round-robin, max eight conversion attempts, and conversion waits for nearby units/entities to clear. Failed spawn moves out of world before deferred deletion. Native R28 treasure action, unit TreasureCollector, notification entry point and health vanish schema checked against pinned source. Actual engine runtime and save/load still untested. 

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — Moving light direction / Pohyb světla
The same 14-minute simulation-time cycle now computes a continuous full azimuth rotation and day elevation curve, low stylized night light and smooth dusk/dawn interpolation, with unchanged phase/alpha fallback. 3383 daylight assertions executed directly against the revised source in V8 (argument bounds, phases and direction wrap). The existing installed stock engine still shows only GUI tint, because it lacks Renderer_SetWorldLighting. The guarded optional native bridge is a separate reference patch in [world-engine 0c8210f](https://github.com/HrajemeSpolu11-star/world-engine/commit/0c8210f8f873fe4120958b6269f01942031ed7d7), not applied to local engine or compiled. Actual light movement, shadows, emission and FPS must be validated in a running patched R28 build. No CI, main or release.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — Living grass and deer / Živá tráva a jeleni
Ten existing grass species now have twenty native nonharvestable stage templates, a common new 45%-scale young mesh/actor, and ten distinct existing adult models. Ten managed groups (one young and one adult per successful species group) replace ten decorative groups in the existing map budget; the other thousands of wind-animated decorative tufts remain render-only. Young managed grass matures after 45 seconds via the shared growth scheduler; adult managed grass returns to young after 6–9 minutes, and bounded spread creates at most one new young patch per minute, hard cap 40 managed entities. No movement/pathfinding collision. Native deer can reproduce at most once per 120 simulation seconds, only with two living healthy Gaia deer in range and suitable neutral spawn site; cap initial population +12, no birth from dead/injured deer, no resurrection from extinction. New deer retain native adult model/AI/food behavior (no fawn model). Shared 30-second survey, no additional timer or per-frame AI. WORLD living nature: 38 fixture checks passed. 6 mesh/reference/map checks passed directly in the V8 harness. Actual R28 entity/schema loading, visual appearance, save/load, population behavior and frame-time profiling still untested. Minerals remain finite; no independent mushroom or predator lifecycle. No main/CI/release.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — R28 loading hotfix / Oprava načítání mapy
Owner screenshot showed native RelaxNG errors for living grass: required Identity/Icon missing and Static width/depth below native minimum. Verified pinned R28 Identity.js and CCmpObstruction.cpp: Icon mandatory; static obstruction width and depth >= 1.5. Fixed all 20 grass stage templates and all three collectible seed caches (same invalid 0.8 size). Grass gets existing native tree icon; seed caches inherit treasure icon. All four movement/foundation flags remain false. WORLD R28 nature schema guard: 204 checks passed. Targeted fixture guard, not complete native schema validation. Existing actor mapping and gameplay preserved; no engine patch, main, release or CI. Restart and create fresh match; native validation and runtime acceptance pending.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — R28 trigger scope hotfix / Oprava inicializace přírody
Owner screenshot: WorldEcologyName is not defined in WorldLivingNatureInit. Verified exact R28 source/scriptinterface/ScriptInterface.cpp LoadScript: JS::CompileFunction wraps each script in an independent strict scope. The previous isolated fixtures supplied helper globals that are not available in real R28. Replaced cross-file helper/profile references with explicit Trigger.prototype methods (WorldEcologyName, WorldEcologyLive, WorldGrowthGetProfile). Adjusted existing fixture stubs and added an integration fixture which executes all three real map trigger scripts independently with only native mock bindings, then runs init, seed collection, planting and 15 simulated minutes of interval callbacks. WORLD R28 isolated trigger integration: 20 checks passed. Native game restart/verification pending. No asset removals, engine build, CI, main or release.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — Textured fantasy house comparison / Texturovaný testovací dům
Owner requested the previously rendered GLB next to the main building and original tower. Added deterministic optional comparison placement for player ID 1 after native starting settlements, before hills/forest, with two reserved clear sites and no RNG. Uses actual stock Athenian Pyrgion actor structures/hellenes/scout_tower.xml as a neutral visual-only reference, not a functioning defensive tower. The house is likewise visual-only; no economic or combat changes. Exact GLB converted externally to five Z-up COLLADA parts (1341 triangles total) and 15 original 512px material maps; crystal specular alpha adapted to native USE_SELF_LIGHT. Five actors assembled with root props. Optional local ZIP WORLD_house_preview.zip (SHA256 b92c9747c8f6880f5ee6fc432520418e80df0d5301c78773513c3629f4e3178a) installs automatically from Downloads via Start-World.ps1; fixed allowed entries and full archive hash, no external dependencies or stock file changes. Binary asset pack supplied separately because connector cannot directly access generated container bytes. If absent or no safe pair, map skips preview safely. WORLD house comparison: 20 fixture checks passed. Native R28 loading, material/render fidelity and camera placement not yet verified in-game. No main/CI/release.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — House preview V2: fix R28 clamped UVs / Oprava textur domu
Owner screenshot confirmed model placement but showed smeared/uniform surfaces. Compared original GLB against each V1 DAE: position and UV conversion deviations < 0.000001, so source shape was intact. Verified pinned R28 source/graphics/ObjectEntry.cpp uses CLAMP_TO_EDGE for model samplers, not REPEAT. Original repeated UVs (negative and >1; 193/193 roof triangles out of range) were incompatible. Corrected local V2 art pack clips triangles at each integer UV boundary, interpolates positions and normals, remaps to [4/512,508/512], and gives every 512px texture a wrapped four-pixel padding. All 1341 original nondegenerate faces retain geometric area within 1e-8 per face; 3795 resulting triangles (roof 1027, plaster 334, wood 840, stone 1076, crystal 518); five meshes and 15 maps; unchanged silhouette/scale. New versioned paths avoid stale caches, old files remain untouched but are no longer placed. V2 ZIP SHA256 cebef67e7fbd42f81d4bb4aac879fe1f93343683f523faa51253bb1f27bda369, 26 validated entries. Launcher installs corrected ZIP from Downloads; map skips preview if V2 absent. Native rendering not yet verified; no claim of pixel-perfect match due to camera, material settings and lighting. No main/CI/release.

— ChatGPT (OpenAI), 2027-01-01


## 2027-01-01 — House comparison placement recovery / Obnova zobrazení staveb
Owner reported both objects missing after V2. Confirmed previous all-or-nothing logic skipped both when V2 template absent or no suitable pair found. Actual V2 ZIP SHA256 and all 26 entries independently rechecked; no replacement download needed. Launcher searches exact hash in configured path, regular and relocated Windows Downloads, browser duplicate filenames and mod root, and logs resolved ZIP and marker or explicit warning. Map places native reference tower independently if V2 missing; deterministic enumeration of integer tiles 9–24 tiles from player one, prefers side-by-side pair and falls back to separately safe sites; never overlaps occupied start entities or water. Logs each successful placement and incomplete counts. WORLD house comparison: 30 fixture checks passed. Actual local cause and in-engine V2 rendering pending owner log/verification. No main, release, CI, or stock modifications.

— ChatGPT (OpenAI), 2027-01-01

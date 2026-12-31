# WORLD nature / Přírodní grafika

## Modular files
- `scripts/Generate-FantasyNature.cjs`: deterministic original mesh and texture builder, check-only by default.
- `scripts/Rewrite-FantasyNatureActor.cjs`: reusable actor transformation; retain native mesh list, append prop and replace mineral skins.
- `nature-assets.json`: generated mesh and texture catalog.
- `nature-actors.json`: adapted native actor catalog with source blob hashes and assigned prop family.
- `maps/random/world_green_valley.js`: actual biome placement; berry source types and bounded extra decoration.

## Acceptance on installed R28
Create a fresh Green Valley, inspect starter stone, berry shrubs, small/large ore and stone quarries, decorative shrubs and mushroom patches. Check native selection and harvesting, inspect model fit and textures at normal and close zoom; compare low/high material quality and dark lighting when available. Ensure no errors in mainlog and measure frame time before changing decoration budgets. Do not equate self-light with dynamic lighting. No images or concept boards are installed.


## 2026-12-31 — Luminous undergrowth and geology / Svítící keře, kameny a rudy
Actual in-game asset files, not concept art. Eight modular nature prop families (berry, bush, pebble, stone, quarry, ore, ore_large, mushroom), two deterministic 3D variants each, 16 new COLLADA meshes (4,298 triangles total, 116–405 per mesh), six original 256×256 DXT5 DDS files including full mip chains and emissive specular-alpha masks, and one AO-capable mineral glow material. 22 native actor definitions adapted, preserving all 80 listed original mesh variant entries; mineral base and spec textures replaced, original normal and AO references retained. Shrub native foliage remains intact, with original modeled leaves, stems, glowing fruits and crystal flowers attached at root. Atlas/stone/ore textures are original procedural assets, not extracted concept images. Original art source textures were LFS pointers via this connection, so no claim of UV-specific derivative shrub skins. New Green Valley maps distribute all five berry types and add six bounded decoration groups (shrubs, larger rocks, mushrooms); existing active stone/ore/berry/decor actors updated. Non-temperate upstream assets are outside this pass. Some additional adapted geological actors are available for later map use, not all placed in Green Valley. No gameplay template changes, new resource types or extra inventory credit. Emission requires supported material settings; it is self-light, not dynamic illumination of nearby terrain. Native night cycle, import, placement fit, actual performance and appearance not tested. Static verification: all 16 mesh paths, six DDS files, eight prop actors and 22 adapted actors present; 72 new actor references resolved against own and pinned R28 trees; all six DDS byte-for-byte regenerated and eight sampled DAE matched generator. Generator supports check-only by default and --write to regenerate. See nature-assets.json and nature-actors.json. No engine build, release, main merge or CI.

Skutečné prostorové modely a textury jsou zapojené do generátoru Zeleného údolí. Přidané houby a dekorativní keře zatím nejsou těžitelné, původní ložiska a bobule zachovávají herní mechaniku. Vzhled, velikost doplňků, barvy a četnost jsou první implementační nastavení; vyžadují vizuální kontrolu v R28. Nejde o kompletní přepracování nepoužívaných pouštních, tropických a dalších biomů.

— ChatGPT (OpenAI), 2026-12-31

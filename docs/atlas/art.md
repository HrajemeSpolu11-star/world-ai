# WORLD art / Vlastní grafické prostředky

## Trees / Stromy
Seven overridden stock actor XML files (oak, pine, apple_bloom and four crown actors) plus three new root actors. Oak: 6 base combinations, pine: 26 model variants, apple: 4 compositions × 2 trunk skins = 8 nominal combinations. Each species uses one new root-crystal attachment mesh. Native harvesting templates and resource amounts unchanged; crystals are visual only.
- Oak, pine, apple root meshes: art/meshes/world/*_roots.dae (636 triangles per mesh by generator).
- Six derivative skins × base/spec mask + three root atlases × base/spec = 18 DDS files in art/textures/skins/world.
- Materials: world_tree_glow.xml (tree) and world_crystal_glow.xml (root), native shader alternatives. Self-light depends on material quality and bloom settings.
- All 12 actor/material XML definitions indexed; 89 deduplicated explicit references: 44 own paths, 45 verified upstream paths, zero unresolved among these extracted links. This is path existence, not shader or mesh validation. See [world-actors.json](world-actors.json).

## Terrain / Terén
12 terrain type XML and terrains.xml registration; 12 BC1/DXT1 512×512 DDS ground textures, full mip chain per generation records. Grass dense, flowers, base, light, worn, dry; forest, dirt, path, shore, lakebed, rock. Native default normal and blackness textures, terrain_norm_spec material. Texture declarations and resolved candidates: [world-terrain.json](world-terrain.json). All 36 explicit texture references checked against file catalogs. Terrain generator and meadow field tests in scripts.

## UI
17 separately supplied PNG assets (background, logo, panel, menu panel, ribbon, 4 button states, 4 corners, 3 icon frames/states, minimap ring). Runtime installer normalizes texture sizes. The external ZIP is not in GitHub; local ignored files are not included in the catalog. See docs/testing/fantasy-ui.md for package checksum and acceptance. Screenshots in docs/media are historical unless marked current.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Luminous undergrowth and geology / Svítící keře, kameny a rudy
Actual in-game asset files, not concept art. Eight modular nature prop families (berry, bush, pebble, stone, quarry, ore, ore_large, mushroom), two deterministic 3D variants each, 16 new COLLADA meshes (4,298 triangles total, 116–405 per mesh), six original 256×256 DXT5 DDS files including full mip chains and emissive specular-alpha masks, and one AO-capable mineral glow material. 22 native actor definitions adapted, preserving all 80 listed original mesh variant entries; mineral base and spec textures replaced, original normal and AO references retained. Shrub native foliage remains intact, with original modeled leaves, stems, glowing fruits and crystal flowers attached at root. Atlas/stone/ore textures are original procedural assets, not extracted concept images. Original art source textures were LFS pointers via this connection, so no claim of UV-specific derivative shrub skins. New Green Valley maps distribute all five berry types and add six bounded decoration groups (shrubs, larger rocks, mushrooms); existing active stone/ore/berry/decor actors updated. Non-temperate upstream assets are outside this pass. Some additional adapted geological actors are available for later map use, not all placed in Green Valley. No gameplay template changes, new resource types or extra inventory credit. Emission requires supported material settings; it is self-light, not dynamic illumination of nearby terrain. Native night cycle, import, placement fit, actual performance and appearance not tested. Static verification: all 16 mesh paths, six DDS files, eight prop actors and 22 adapted actors present; 72 new actor references resolved against own and pinned R28 trees; all six DDS byte-for-byte regenerated and eight sampled DAE matched generator. Generator supports check-only by default and --write to regenerate. See nature-assets.json and nature-actors.json. No engine build, release, main merge or CI.

Skutečné prostorové modely a textury jsou zapojené do generátoru Zeleného údolí. Přidané houby a dekorativní keře zatím nejsou těžitelné, původní ložiska a bobule zachovávají herní mechaniku. Vzhled, velikost doplňků, barvy a četnost jsou první implementační nastavení; vyžadují vizuální kontrolu v R28. Nejde o kompletní přepracování nepoužívaných pouštních, tropických a dalších biomů.

— ChatGPT (OpenAI), 2026-12-31

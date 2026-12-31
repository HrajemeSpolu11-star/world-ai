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

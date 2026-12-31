# WORLD runtime / Běh hry a vlastní kód

## Layering
Installed 0 A.D. 0.28.0 (mod + public) → WORLD mod (world-ai; mod.json depends on 0ad=0.28.0) → optional locally generated GUI overrides → native executable. WORLD does not contain its own engine or bot implementation.

## Runtime
- Start-World.ps1 validates installation/manifest, optionally calls Install-FantasyTheme.ps1, then launches pyrogenesis.exe; camera process-only settings max=145, default=100, wheel=24. OriginalCamera opts out.
- Install-FantasyTheme.ps1 revision 4 reads actual installed R28 XML/JS, validates approved ZIP SHA-256, normalizes PNG to powers of two, stages files, refuses unmanaged changes, tracks hashes and supports removal. It uses Set-FantasyHudLayout.ps1 and ui/fantasy/BackgroundHandler.js.
- Installed GUI overrides include menu/sprites.xml, menupanel.xml, ProjectInformation.xml/js, BackgroundHandler.js, MainMenuItemHandler.js, shared sprites, session sprites, minimap and session.xml. These are generated, not committed. Exact ignored paths: .gitignore.
- Green Valley map uses rmgen, rmgen-common and rmbiome. Cached 2D meadow sampler → terrain palette → lake, player bases, hills/forests, balanced mines, food, stragglers, decoration and nomads. Resource entities inherit stock templates.

## Development only
- [scripts/FantasySkinTools.cjs](../../scripts/FantasySkinTools.cjs): PNG and DDS decoding, derivative tree skins and source SHA-256 verification; used by tree texture generator.
- [scripts/FantasyTextureTools.cjs](../../scripts/FantasyTextureTools.cjs): DDS encoding and original root/crystal atlas construction; used by tree texture generator.
- [scripts/Generate-FantasyRoots.cjs](../../scripts/Generate-FantasyRoots.cjs): Generates oak/pine/apple static root-crystal COLLADA geometry and validates triangle construction.
- [scripts/Generate-FantasyTreeTextures.cjs](../../scripts/Generate-FantasyTreeTextures.cjs): Orchestrates verified source skins, base and emissive masks, and root atlases.
- [scripts/Generate-Terrain.cjs](../../scripts/Generate-Terrain.cjs): Deterministic periodic ground texture generation and DDS compression.
- [scripts/Install-FantasyTheme.ps1](../../scripts/Install-FantasyTheme.ps1): Validates stock R28 and approved ZIP, extracts and normalizes textures, patches GUI XML/JS, stages changes, tracks ownership hashes and supports rollback.
- [scripts/Set-FantasyHudLayout.ps1](../../scripts/Set-FantasyHudLayout.ps1): Validates original panel topology then anchors existing minimap and command containers; no input-handler rewrite.
- [scripts/Start-World.ps1](../../scripts/Start-World.ps1): Validates local engine/mod identity, applies optional theme and starts installed executable with closer camera settings; no engine updates.
- [scripts/Test-FantasyHudLayout.ps1](../../scripts/Test-FantasyHudLayout.ps1): XML fixture and viewport geometry regression test.
- [scripts/Test-Meadow-Field.cjs](../../scripts/Test-Meadow-Field.cjs): Grass range, neighboring edge continuity and shade coverage regression.
- [scripts/Test-MeadowSampler.cjs](../../scripts/Test-MeadowSampler.cjs): Cached sampler equivalence test against prior algorithm.
- [ui/fantasy/BackgroundHandler.js](../../ui/fantasy/BackgroundHandler.js): Local menu background rendering/cover layout override used by installer.
- [maps/random/world_green_valley.js](../../maps/random/world_green_valley.js): Map generator: terrain, settlement, lake, forests, resources, decoration and nomad spawn; uses native random map APIs.

All tracked code files and lexical function/class line indexes: [world-code.json](world-code.json). No full call graph or local runtime execution claimed. Existing prior tests and risks: docs/testing and docs/memory.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Founder survival / Pomalý survival s jednou postavou
Owner direction: start with exactly one main character, no settlement, workers or rush combat; gather and construct first personal shelter, gradual development. Everything modular, extensible by properties with explicit defaults, versions, compatibility and tests. Green Valley now places one founder per configured player and four nearby natural sources; native base and nomad spawn removed. New founder and shelter templates, map-local initialization and one legacy stockpile adapter (zero starting resources, transfer carried resources, no parallel credit); optional `-Survival` developer autostart one human/endless. 50 offline fixture checks passed. Actual R28 game and XML loading, save/load, autostart, GUI and real gathering/building not verified. Typed material inventory, weight and crafting remain pending. See [survival atlas](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/survival.md). / Jeden zakladatel, bez vesnice, pomalý postup, první obydlí, oddělené moduly a rozšiřitelné vlastnosti. Dočasný most původní ekonomiky, nikoliv hotový inventář. Historické popisy startu s osadou jsou překonány. No engine build, release, main merge or CI.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — WORLD-only presentation / Samostatné rozhraní WORLD
Owner requests a simple solo menu, no original match/multiplayer/campaign/community/editor branding in ordinary WORLD screens, retain native code. Added standalone tracked pregame page with Continue/New Game/Load Game/Settings/Exit, direct R28 GUI autostart (one human, no AI, endless, 192 tiles, zero resources, hidden map, cheats disabled), compatible single-player WORLD save filter and separate non-overwriting save page, settings entry (options/hotkeys/language), reduced native options list, simple WORLD loading page, map-scoped session presentation policy (population/gatherer counters, civ emblem, build label, diplomacy/trade/match buttons, multiplayer minimap controls, chat panel, match-speed button hidden; pause/save/settings/hotkeys/exit retained). Native engine, multiplayer code, stock installed assets and saves untouched. Existing art ZIP optional for standalone menu; local installer still generates earlier visual files but standalone page bypasses old menu. 16 offline predicate/launch attribute checks and JS syntax parse passed. Actual game GUI loading, save/load, layout and engine callbacks not tested; residual native tooltips/hotkey settings, selection panels and other dialogs require runtime review; not a claim of exhaustive removal. / Samostatná nabídka a omezené herní rozhraní, zachován původní kód a licence. Žádné mazání uložených her, main, CI, build ani vydání.

— ChatGPT (OpenAI), 2026-12-31

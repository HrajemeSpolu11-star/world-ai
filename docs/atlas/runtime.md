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


## 2027-01-01 — Return to classic strategy; seven ages / Návrat ke klasické strategii a sedm věků
**Owner decision:** supersedes the earlier one-founder survival-only direction. WORLD is a classic RTS on R28, preserving the original gameplay architecture and our fantasy map/assets. Green Valley uses native placePlayerBases with civic centers, civilization starting units, chickens, berries, ten trees and nearby stone/metal mines. Removed survival trigger registration and zero-stockpile transfer from active map; founder/shelter/templates and helper sources remain archived, not active. New Game defaults to one human Athens vs one Roman Petra AI (difficulty 2, balanced), 192 tiles, 300 starting resources, conquest, cheats disabled, no multiplayer menu. This preset is a provisional choice, not a fully configurable new-game setup. Classic HUD population/gatherer counters, production/research, civilization/structure tree, trade, diplomacy, game speed, groups and summary restored; WORLD branding and fantasy HUD preserved. Old founder-mode saves are hidden, not deleted. Use new game. -Survival now rejects archived mode before applying local theme; ordinary two-command launch unchanged.

Six ordinary ages: Village, Town, City (original R28 data unchanged), Kingdom, Empire, Ascendant; seventh special Arcane Age. Civic center native Researcher chain extended with phase_kingdom/empire/ascendant/arcane, each with generic/Athenian/Persian variants (12 research definitions and four canonical alias definitions), retaining civilization-specific original town/city research. New ages require predecessor and 2 City structures, 18 Structures, 25 Structures, 1 Wonder respectively; costs, time and effects in simulation/data/world/ages.json. Native TechnologyManager validates requirements and applies modifiers; original production queue, payments, cancellation, ownership and save model reused. New shared phase ordering traversal fixes the observed native UnravelPhases ordering failure for extended chains, retaining original R28 function for unextended chains and cycle fallback. GUI age label derives highest researched canonical phase from native simulation state; does not introduce parallel progression state. New ages give real gathering/building, health/territory, training and combat/Wonder-income bonuses. They do not yet introduce new unique buildings, models, units, spells, full technology trees, or custom magic currency. The special age name and values are initial balance proposals, not measured balance.

Validation: 25 classic presentation fixture checks; 37 prerequisite/order/UI age checks using exact R28 DeriveTechnologyRequirements and extended sorter (all three suffixes, reversed input); 285 further mocked native Researcher.GetTechnologiesList and TechnologyManager.CheckTechnologyRequirements checks across all 15 civilizations using catalog-derived templates. Verified native Petra reads phase list from CC, checkPhase includes phases >=3 and workPhase4, HQ handles unknown building classes and Wonder. No actual R28 AI match, research payment/completion, GUI appearance, save roundtrip, frame time or balance test; actual native AI strategy at higher ages remains to be tested. No binary patch, upstream import, CI, main or release.

Česky: vracíme se ke klasickému RTS, nikoli survivalu s jedinou postavou. První tři věky zůstávají, přidané čtyři jsou skutečné návazné výzkumy s podmínkami, cenou a efekty. Magický věk je zvláštní nadstavba vyžadující div světa, zatím bez samostatného kouzlení. Grafika přírody a modulární materiálové jádro zachovány, inventářový prototyp není zapojen do ekonomiky. Starší rozhodnutí o survivalu jsou historická. Nová hra je nutná, původní uložené soubory nesmazány.

— ChatGPT (OpenAI), 2027-01-01

# WORLD progression / Věky civilizace

Source of balance: `simulation/data/world/ages.json` (catalog and tests); runtime reads individual native tech JSONs, so synchronize those when editing balance. New ages use three suffix variants because R28 has distinct city/town technologies for Athens and Persia, with generic fallback for other civilizations. Aliases are marked researched by native TechnologyManager.Finish; UI checks aliases. All phases researched at civic center, not via a second economy.

| Age | Prerequisite after previous age | Food | Wood | Stone | Metal | Research s |
|---|---|---:|---:|---:|---:|---:|
| Village | Auto-research | 0 | 0 | 0 | 0 | 0 |
| Town | 5 Village structures | 500 | 500 | 0 | 0 | 30 |
| City | 3 Town structures | 0 | 0 | 750 | 750 | 60 |
| Kingdom | 2 City structures | 1000 | 800 | 500 | 500 | 90 |
| Empire | 18 Structures | 1300 | 1100 | 1000 | 1000 | 120 |
| Ascendant | 25 Structures | 1800 | 1600 | 1400 | 1600 | 150 |
| Arcane (special) | 1 Wonder | 2400 | 2000 | 2500 | 3000 | 210 |

First three use native civilization-specific modifiers, not overwritten. New phases are sequential; each predecessor must be researched, funds available, completed structures present. All original phase-3 content remains available in City Age. Later development can add dedicated units, architecture and tech branches by native Identity/Requirements/Techs and technology requirement definitions. Do not remove phase_city alias from old requirements without migration. No separate magic resource yet.

Acceptance: fresh 1v1, verify initial civic center and workers, stockpile gathering, train units, progress to Town/City, then queue every new age sequentially, check insufficient resource and missing structure rejection, cancel/refund, verify bonuses, save/load after each phase, observe AI over a full match. Check special age cannot be researched before completed Wonder and sixth age. Verify label and structure tree order at multiple GUI scales.


## 2027-01-01 — Return to classic strategy; seven ages / Návrat ke klasické strategii a sedm věků
**Owner decision:** supersedes the earlier one-founder survival-only direction. WORLD is a classic RTS on R28, preserving the original gameplay architecture and our fantasy map/assets. Green Valley uses native placePlayerBases with civic centers, civilization starting units, chickens, berries, ten trees and nearby stone/metal mines. Removed survival trigger registration and zero-stockpile transfer from active map; founder/shelter/templates and helper sources remain archived, not active. New Game defaults to one human Athens vs one Roman Petra AI (difficulty 2, balanced), 192 tiles, 300 starting resources, conquest, cheats disabled, no multiplayer menu. This preset is a provisional choice, not a fully configurable new-game setup. Classic HUD population/gatherer counters, production/research, civilization/structure tree, trade, diplomacy, game speed, groups and summary restored; WORLD branding and fantasy HUD preserved. Old founder-mode saves are hidden, not deleted. Use new game. -Survival now rejects archived mode before applying local theme; ordinary two-command launch unchanged.

Six ordinary ages: Village, Town, City (original R28 data unchanged), Kingdom, Empire, Ascendant; seventh special Arcane Age. Civic center native Researcher chain extended with phase_kingdom/empire/ascendant/arcane, each with generic/Athenian/Persian variants (12 research definitions and four canonical alias definitions), retaining civilization-specific original town/city research. New ages require predecessor and 2 City structures, 18 Structures, 25 Structures, 1 Wonder respectively; costs, time and effects in simulation/data/world/ages.json. Native TechnologyManager validates requirements and applies modifiers; original production queue, payments, cancellation, ownership and save model reused. New shared phase ordering traversal fixes the observed native UnravelPhases ordering failure for extended chains, retaining original R28 function for unextended chains and cycle fallback. GUI age label derives highest researched canonical phase from native simulation state; does not introduce parallel progression state. New ages give real gathering/building, health/territory, training and combat/Wonder-income bonuses. They do not yet introduce new unique buildings, models, units, spells, full technology trees, or custom magic currency. The special age name and values are initial balance proposals, not measured balance.

Validation: 25 classic presentation fixture checks; 37 prerequisite/order/UI age checks using exact R28 DeriveTechnologyRequirements and extended sorter (all three suffixes, reversed input); 285 further mocked native Researcher.GetTechnologiesList and TechnologyManager.CheckTechnologyRequirements checks across all 15 civilizations using catalog-derived templates. Verified native Petra reads phase list from CC, checkPhase includes phases >=3 and workPhase4, HQ handles unknown building classes and Wonder. No actual R28 AI match, research payment/completion, GUI appearance, save roundtrip, frame time or balance test; actual native AI strategy at higher ages remains to be tested. No binary patch, upstream import, CI, main or release.

Česky: vracíme se ke klasickému RTS, nikoli survivalu s jedinou postavou. První tři věky zůstávají, přidané čtyři jsou skutečné návazné výzkumy s podmínkami, cenou a efekty. Magický věk je zvláštní nadstavba vyžadující div světa, zatím bez samostatného kouzlení. Grafika přírody a modulární materiálové jádro zachovány, inventářový prototyp není zapojen do ekonomiky. Starší rozhodnutí o survivalu jsou historická. Nová hra je nutná, původní uložené soubory nesmazány.

— ChatGPT (OpenAI), 2027-01-01

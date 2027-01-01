# world-ai

## Vývojový základ 0.1.0

První krok: registrace vlastní modifikace pro 0 A.D. / Pyrogenesis 0.28.0. Zatím se používá původní nainstalovaný engine a herní obsah, beze změn. Nejde dosud o samostatnou distribuci hry. Lokální AI ani vlastní boti nejsou součástí aktuální etapy.

### Windows – ověření

1. Umístit pracovní kopii do `Documents/My Games/0ad/mods/world-ai`.
2. Ukončit 0 A.D., aktualizovat pracovní kopii (`git pull --ff-only` na větvi `development`) a spustit hru.
3. V hlavní nabídce otevřít správu modifikací, vybrat World, povolit ji a uložit konfiguraci / restartovat podle nabídky. Zachovat závislost 0 A.D. 0.28.0.
4. Ověřit, že se modifikace zobrazí a hra se spustí. Tento test dosud nebyl proveden.

### Další etapy

Převzetí odpovídajícího zdrojového kódu enginu a evidence licencí, vlastní obsah a nástroje aktualizace. Změny na main pouze po schválení. Původní instalace zůstává nedotčená. Nepoužívat tuto vývojovou modifikaci v multiplayeru bez ověření kompatibility.

Záznam: ChatGPT, 2026-12-31.

## Vlastní vývojový spouštěč (2026-12-31)

Po `git pull --ff-only` na větvi development spusťte z kořene modifikace `powershell.exe -NoProfile -File .\scripts\Start-World.ps1`. Při odlišné instalaci použijte parametr `-EnginePath`. Skript neinstaluje ani nemění původní hru a neprovádí automatické aktualizace. Spuštění na cílovém Windows zatím není ověřeno. Případné omezení zásad PowerShellu neobcházejte globální změnou nastavení.

Zdroj parametrů: https://github.com/0ad/0ad/blob/master/binaries/system/readme.txt (historická větev, kompatibilitu s R28 ověříme spuštěním).

Záznam: ChatGPT.

## Dokumentace / Documentation (2026-12-31)
[Česky](docs/cs/README.md) · [English](docs/en/README.md) · [AGENTS](AGENTS.md) · [Stav](docs/memory/STATUS.md) · [Nápověda](docs/help/cs/getting-started.md) · [Engine](https://github.com/HrajemeSpolu11-star/world-engine)

Import enginu na GitHub čeká na rozpočtovou kontrolu; vlastní AI je mimo aktuální rozsah. Historické záznamy výše zachovány.


— ChatGPT (OpenAI), 2026-12-31


## Aktuální rozhodnutí / Current decision — 2026-12-31

Rozhodnutí vlastníka 2026-12-31: vývoj pouze jako modifikace nad nainstalovaným 0 A.D. 0.28.0. GitHub obsahuje jen vlastní změny, nové mapy, upravené soubory v nutném rozsahu, spouštěč a dokumentaci. Kompletní import zdrojů, LFS upload a kompilace enginu se ruší. Samostatná distribuce není v aktuálním rozsahu. Původní data načítá engine z existující instalace. První obsahový milník: vlastní mapa; další mechaniky a boti až na pokyn. Žádné původní knihovny ani buildy na GitHub.

Owner decision 2026-12-31: mod-only development on installed 0 A.D. 0.28.0. GitHub contains only custom changes, new maps, necessary overrides, launcher and documentation. Full upstream import, LFS upload and engine compilation are cancelled. Standalone distribution is out of current scope. Base data loads from the existing installation. First content milestone: custom map; further mechanics and bots require instruction. No base libraries or engine builds on GitHub.

Nahrazuje dřívější importní plán; viz ADR-003. / Supersedes prior import plan; see ADR-003.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — oprava startu / startup fix
Uživatel hlásí opakované otevření správce modifikací při novém spuštění. Spouštěč již neposílá -mod=mod ani další explicitní mod argumenty; engine načte uložené aktivní modifikace. Jednorázově použít Uložit a restartovat s public a world-ai v povoleném seznamu. Poté zavřít hru a spustit launcher znovu. Příčina je pravděpodobná, ne potvrzená v R28; praktický retest čeká. Neměníme mapu, verzi ani instalační data.

The launcher now uses saved mod configuration, without explicit mod arguments. Save and restart once with public and world-ai enabled, then close and retest. Exact R28 cause and fix require runtime verification. No release.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World Fantasy Realms visual skin
Owner approved the illustrated fantasy menu concept. Prepared the exact approved 1672×941 background and logo derived from the approved mockup, plus independent ornamental PNG panels, button states, corners, icon frames and minimap ring (17 assets, separate `world-fantasy-theme.zip`, SHA-256 `ef25fb8cc60d9a69b59f25334138c609dcfc868b4591453b8eab52b8e3273939`). The binary archive is supplied separately because the generated image files are not accessible to the GitHub connector in the same execution environment. Repository includes the actual R28 visual patch installer, background module, automatic launcher integration, ignored local overrides and reversible removal. The installer reads only required stock GUI XML/JS from the installed public/mod layers (loose files or zip), checks exact version 0.28.0, validates required GUI IDs, hashes the approved pack, stages all outputs and refuses overwriting unmanaged files. No copied upstream source is committed. It updates main menu, submenus, shared buttons and dialogs, settings/game setup where shared styles apply, the major session HUD panels, minimap ring and portrait frames. Native captions, original actions, hotkeys, translation, feedback/attribution, existing resource and civ icons, minimap masks and simulation are preserved. No new gameplay, no fictional news claims, no main merge or release. Local R28 execution and pixel-perfect comparison with the concept remain unverified; icons and exact positions are retained for usability rather than an exact pixel replica. The supplied archive was checked for 17 valid PNGs and ZIP integrity.

Vlastník schválil fantasy styl menu. Připraven skutečný samostatný grafický balík a implementace vzhledu v repozitáři; launcher ho jednorázově načte z Downloads. Původní funkce a rozložení HUD zůstávají. Použití společných stylů mění vzhled podnabídek bez přepisování jejich logiky. Původní instalace nedotčena. Ověření ve hře zatím čeká.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Main menu runtime confirmation / potvrzení hlavní nabídky
Owner supplied an in-game screenshot confirming the fantasy main menu now renders after installer revision 3 (commit `19aa608`): approved landscape, WORLD Fantasy Realms logo, gold/green frame, eight main menu entries, community links, original attribution and feedback panel are visible. This confirms the Windows installer and main-menu texture conversion for the observed run. Submenu actions, in-match HUD, other resolutions and performance are not independently confirmed by this screenshot. Owner requests no tree-related code changes at this point; no such changes were made. Documentation-only update, no main merge, release or CI.

Vlastník snímkem ze hry potvrdil funkční vykreslení nové hlavní nabídky po opravě rozměrů textur. Ověřeno pozadí, logo, rámy a viditelné položky nabídky včetně původních odkazů a atribuce. Funkce podnabídek, HUD v zápase a výkon zatím tímto snímkem neověřeny. Kód stromů ponechán beze změny podle pokynu vlastníka.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — WORLD atlas / Modulární technický atlas

Při každé další práci nejprve číst [atlas WORLD](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/README.md) a relevantní modul [atlasu enginu](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/README.md). Inventura R28: 29 999 sledovaných souborů, 1 149 adresářů, 109 skupin, 127 katalogových TSV. Inventura vlastního modu: snapshot 116 sledovaných souborů před atlasem, 13 JS/CJS/PS1 souborů, 912 řádků a 38 nalezených deklarací funkcí/tříd; 12 actor/material XML, 89 unikátních explicitních odkazů (44 WORLD, 45 R28, žádný chybějící cíl), 13 terénních XML a 36 odkazů na textury. Atlas obsahuje rozhraní mezi moduly, grafickým obsahem a herní simulací. Při změnách doplňovat závislosti, revizi, pokrytí a skutečné testy; původní historii zachovat. Kompletní soupis cest není kompletní řádkový audit upstream ani runtime ověření. Lokální lexikální scanner je v world-engine; jeho úplný běh na notebooku zatím neproveden. Žádné původní zdroje, LFS data, buildy, vydání nebo main merge.

For every subsequent task, read the WORLD atlas and relevant engine atlas module first. R28 complete path inventory: 29,999 tracked files, 1,149 directories, 109 module groups, 127 TSV shards. WORLD snapshot before atlas: 116 files, 13 JS/CJS/PS1 files, 912 lines, 38 detected declarations; 12 actor/material XML files, 89 explicit unique links (44 WORLD, 45 verified R28 paths), 13 terrain XML and 36 texture references. Maintain revision-pinned metadata, dependency changes and actual tests; preserve history. Path inventory is not exhaustive semantic code audit or runtime validation. Local scanner full execution pending. No engine import, LFS, builds, release or main merge.

— ChatGPT (OpenAI), 2026-12-31


## 2027-01-01 — Return to classic strategy; seven ages / Návrat ke klasické strategii a sedm věků
**Owner decision:** supersedes the earlier one-founder survival-only direction. WORLD is a classic RTS on R28, preserving the original gameplay architecture and our fantasy map/assets. Green Valley uses native placePlayerBases with civic centers, civilization starting units, chickens, berries, ten trees and nearby stone/metal mines. Removed survival trigger registration and zero-stockpile transfer from active map; founder/shelter/templates and helper sources remain archived, not active. New Game defaults to one human Athens vs one Roman Petra AI (difficulty 2, balanced), 192 tiles, 300 starting resources, conquest, cheats disabled, no multiplayer menu. This preset is a provisional choice, not a fully configurable new-game setup. Classic HUD population/gatherer counters, production/research, civilization/structure tree, trade, diplomacy, game speed, groups and summary restored; WORLD branding and fantasy HUD preserved. Old founder-mode saves are hidden, not deleted. Use new game. -Survival now rejects archived mode before applying local theme; ordinary two-command launch unchanged.

Six ordinary ages: Village, Town, City (original R28 data unchanged), Kingdom, Empire, Ascendant; seventh special Arcane Age. Civic center native Researcher chain extended with phase_kingdom/empire/ascendant/arcane, each with generic/Athenian/Persian variants (12 research definitions and four canonical alias definitions), retaining civilization-specific original town/city research. New ages require predecessor and 2 City structures, 18 Structures, 25 Structures, 1 Wonder respectively; costs, time and effects in simulation/data/world/ages.json. Native TechnologyManager validates requirements and applies modifiers; original production queue, payments, cancellation, ownership and save model reused. New shared phase ordering traversal fixes the observed native UnravelPhases ordering failure for extended chains, retaining original R28 function for unextended chains and cycle fallback. GUI age label derives highest researched canonical phase from native simulation state; does not introduce parallel progression state. New ages give real gathering/building, health/territory, training and combat/Wonder-income bonuses. They do not yet introduce new unique buildings, models, units, spells, full technology trees, or custom magic currency. The special age name and values are initial balance proposals, not measured balance.

Validation: 25 classic presentation fixture checks; 37 prerequisite/order/UI age checks using exact R28 DeriveTechnologyRequirements and extended sorter (all three suffixes, reversed input); 285 further mocked native Researcher.GetTechnologiesList and TechnologyManager.CheckTechnologyRequirements checks across all 15 civilizations using catalog-derived templates. Verified native Petra reads phase list from CC, checkPhase includes phases >=3 and workPhase4, HQ handles unknown building classes and Wonder. No actual R28 AI match, research payment/completion, GUI appearance, save roundtrip, frame time or balance test; actual native AI strategy at higher ages remains to be tested. No binary patch, upstream import, CI, main or release.

Česky: vracíme se ke klasickému RTS, nikoli survivalu s jedinou postavou. První tři věky zůstávají, přidané čtyři jsou skutečné návazné výzkumy s podmínkami, cenou a efekty. Magický věk je zvláštní nadstavba vyžadující div světa, zatím bez samostatného kouzlení. Grafika přírody a modulární materiálové jádro zachovány, inventářový prototyp není zapojen do ekonomiky. Starší rozhodnutí o survivalu jsou historická. Nová hra je nutná, původní uložené soubory nesmazány.

— ChatGPT (OpenAI), 2027-01-01

# Pravidla vývoje / Development rules
Čti docs/memory/STATUS.md a relevantní dokument. S vlastníkem česky, kód a commity anglicky. Dokumentace CZ/EN synchronně; historii zachovat, nové záznamy datovat a podepsat. Pracuj v development; main, vydání, změny rozpočtu jen na výslovný pokyn. Neprovádět nevratné změny, LFS uploady ani automatické buildy bez schválení. Žádné vlastní AI/boti v této etapě. U změny zapsat skutečné testy, rizika, další kroky a případné ADR. Převzaté GPL/CC součásti evidovat, neaplikovat clean-room zákaz z Paprsku.

Read STATUS and relevant docs. Communicate in Czech; code/commits in English. Maintain CZ/EN parity and append signed history. Use development; main, releases and spending require explicit approval. No destructive changes, LFS uploads or automatic builds without approval. No custom AI/bots in this phase. Record actual tests, risks, next steps and ADRs. Preserve upstream licenses.

— ChatGPT (OpenAI), 2026-12-31


## Aktuální rozhodnutí / Current decision — 2026-12-31

Rozhodnutí vlastníka 2026-12-31: vývoj pouze jako modifikace nad nainstalovaným 0 A.D. 0.28.0. GitHub obsahuje jen vlastní změny, nové mapy, upravené soubory v nutném rozsahu, spouštěč a dokumentaci. Kompletní import zdrojů, LFS upload a kompilace enginu se ruší. Samostatná distribuce není v aktuálním rozsahu. Původní data načítá engine z existující instalace. První obsahový milník: vlastní mapa; další mechaniky a boti až na pokyn. Žádné původní knihovny ani buildy na GitHub.

Owner decision 2026-12-31: mod-only development on installed 0 A.D. 0.28.0. GitHub contains only custom changes, new maps, necessary overrides, launcher and documentation. Full upstream import, LFS upload and engine compilation are cancelled. Standalone distribution is out of current scope. Base data loads from the existing installation. First content milestone: custom map; further mechanics and bots require instruction. No base libraries or engine builds on GitHub.

Nahrazuje dřívější importní plán; viz ADR-003. / Supersedes prior import plan; see ADR-003.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — WORLD atlas / Modulární technický atlas

Při každé další práci nejprve číst [atlas WORLD](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/README.md) a relevantní modul [atlasu enginu](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/README.md). Inventura R28: 29 999 sledovaných souborů, 1 149 adresářů, 109 skupin, 127 katalogových TSV. Inventura vlastního modu: snapshot 116 sledovaných souborů před atlasem, 13 JS/CJS/PS1 souborů, 912 řádků a 38 nalezených deklarací funkcí/tříd; 12 actor/material XML, 89 unikátních explicitních odkazů (44 WORLD, 45 R28, žádný chybějící cíl), 13 terénních XML a 36 odkazů na textury. Atlas obsahuje rozhraní mezi moduly, grafickým obsahem a herní simulací. Při změnách doplňovat závislosti, revizi, pokrytí a skutečné testy; původní historii zachovat. Kompletní soupis cest není kompletní řádkový audit upstream ani runtime ověření. Lokální lexikální scanner je v world-engine; jeho úplný běh na notebooku zatím neproveden. Žádné původní zdroje, LFS data, buildy, vydání nebo main merge.

For every subsequent task, read the WORLD atlas and relevant engine atlas module first. R28 complete path inventory: 29,999 tracked files, 1,149 directories, 109 module groups, 127 TSV shards. WORLD snapshot before atlas: 116 files, 13 JS/CJS/PS1 files, 912 lines, 38 detected declarations; 12 actor/material XML files, 89 explicit unique links (44 WORLD, 45 verified R28 paths), 13 terrain XML and 36 texture references. Maintain revision-pinned metadata, dependency changes and actual tests; preserve history. Path inventory is not exhaustive semantic code audit or runtime validation. Local scanner full execution pending. No engine import, LFS, builds, release or main merge.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Founder survival / Pomalý survival s jednou postavou
Owner direction: start with exactly one main character, no settlement, workers or rush combat; gather and construct first personal shelter, gradual development. Everything modular, extensible by properties with explicit defaults, versions, compatibility and tests. Green Valley now places one founder per configured player and four nearby natural sources; native base and nomad spawn removed. New founder and shelter templates, map-local initialization and one legacy stockpile adapter (zero starting resources, transfer carried resources, no parallel credit); optional `-Survival` developer autostart one human/endless. 50 offline fixture checks passed. Actual R28 game and XML loading, save/load, autostart, GUI and real gathering/building not verified. Typed material inventory, weight and crafting remain pending. See [survival atlas](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/survival.md). / Jeden zakladatel, bez vesnice, pomalý postup, první obydlí, oddělené moduly a rozšiřitelné vlastnosti. Dočasný most původní ekonomiky, nikoliv hotový inventář. Historické popisy startu s osadou jsou překonány. No engine build, release, main merge or CI.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — WORLD-only presentation / Samostatné rozhraní WORLD
Owner requests a simple solo menu, no original match/multiplayer/campaign/community/editor branding in ordinary WORLD screens, retain native code. Added standalone tracked pregame page with Continue/New Game/Load Game/Settings/Exit, direct R28 GUI autostart (one human, no AI, endless, 192 tiles, zero resources, hidden map, cheats disabled), compatible single-player WORLD save filter and separate non-overwriting save page, settings entry (options/hotkeys/language), reduced native options list, simple WORLD loading page, map-scoped session presentation policy (population/gatherer counters, civ emblem, build label, diplomacy/trade/match buttons, multiplayer minimap controls, chat panel, match-speed button hidden; pause/save/settings/hotkeys/exit retained). Native engine, multiplayer code, stock installed assets and saves untouched. Existing art ZIP optional for standalone menu; local installer still generates earlier visual files but standalone page bypasses old menu. 16 offline predicate/launch attribute checks and JS syntax parse passed. Actual game GUI loading, save/load, layout and engine callbacks not tested; residual native tooltips/hotkey settings, selection panels and other dialogs require runtime review; not a claim of exhaustive removal. / Samostatná nabídka a omezené herní rozhraní, zachován původní kód a licence. Žádné mazání uložených her, main, CI, build ani vydání.

— ChatGPT (OpenAI), 2026-12-31

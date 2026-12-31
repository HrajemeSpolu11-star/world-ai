# WORLD — vlastnosti a skládání / Composable properties

## Current implementation / Současná implementace
Native R28 template inheritance, not a second simulation. [TemplateLoader.cpp](https://github.com/0ad/0ad/blob/a2cae4d6/source/ps/TemplateLoader.cpp) loads rightmost parent first; [ParamNode.cpp](https://github.com/0ad/0ad/blob/a2cae4d6/source/simulation2/system/ParamNode.cpp) supports additive operations. Six reusable mixins and three concrete templates are generated from simulation/data/world/properties.json. The compiler validates compatible types, mutually exclusive slots, duplicate traits, whitelisted fields, integer bounds and template names; no dynamic eval. Its check mode does not write. Use `node scripts/Compile-WorldProperties.cjs --write` after catalog edits, then `node scripts/Test-WorldProperties.cjs`. Development catalog is not read by game at runtime: committed XML is.

| Profile | Material/yield | Access/renewal | Result |
|---|---|---|---|
| Dense crystal oak | +40 wood | -2 gatherers | 240 wood, 6 gatherers |
| Light crystal pine | -40 wood | +2 gatherers | 160 wood, 10 gatherers |
| Fertile crystal apple | +50 food | +1 per native 6000 ms regrowth interval | 450 food, 8 gatherers, +2 fruit/6 s |

Regrowth only while the resource exists: stock ResourceSupply destroys it at zero. Gatherer limit does not guarantee simultaneous physical access; navigation/footprint still apply. The property labels and numbers are a first experimental balance pass, not approved final balance. Native actors/visual variants, resource types and obstruction are inherited. New Green Valley maps use the profiles only for scattered trees; starting trees and forests unchanged. No actual item inventory, equipping or crafting yet. No new resource type.

## Expansion contract / Rozšiřitelnost
Separate identity (base item), material, quality, elemental affinity, enchantment, durability and effects. Use typed IDs and compatible slots; deterministic, explicit stacking rules; separate static template changes from runtime modifiers. Native ModifiersManager applies owner-wide technology before entity-local effects, and only component values that actually call ApplyValueModificationsToEntity are eligible. Do not treat arbitrary XML properties as dynamically modifiable (e.g. ResourceSupply/MaxGatherers is read directly from the template). Later equipment requires authoritative ownership/inventory, transfer/removal, save/load, duplication prevention, and GUI; item effects must be removed exactly once. Do not implement as cosmetic tags only. Preserve native queues, economy, deterministic replay and source attribution.

## Tests / Testy
11 compiler assertions executed in JavaScript during authoring; generated files checked after commit where possible. R28 XML loader and actual in-game gathering/regrowth not run locally here. Test with new Green Valley map; select each profile, inspect supply, issue gather orders and verify deposits, gatherer limits and apple regrowth after partial harvest; compare native base/forest entities and save/reload. No new engine code or CI.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Post-commit verification / Ověření po zápisu
Read the committed compiler and catalog back from GitHub and executed the compiler in an isolated JavaScript environment. All nine generated XML files matched byte-for-text; all three template IDs are present in the map generator. Ran 13 assertions against actual R28 ResourceSupply.js (a2cae4d6) methods using synthetic merged templates and stub engine/timer: initial/max gatherer values, admission limits, extraction and fruit replenishment. All passed. This does not validate native XML loading, real timers, GUI, pathfinding or multiplayer. / Všech devět uložených XML odpovídá generátoru; tři profily napojeny v mapě. Třináct kontrol skutečných metod R28 se simulovaným okolím prošlo. Nejde o praktický test hry ani nativní zpracování XML.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Material provenance and recipes / Původ, hmotnost a recepty
Added independent deterministic material-batch domain helper and data registry (oak, pine, apple, iron; six source mappings, four recipes). Integer grams, material and origin, quality, hardness/strength/flexibility game scores, typed input forms/tags, output/waste and remainder mass conservation. 825 offline assertions passed. Values are provisional. No live inventory, extraction/deposit integration, carrying limits, crafting commands or equipment effects; native economy remains unchanged. Prevent double credit, authenticate ownership and reserve inputs atomically before live integration. See [materials atlas](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/materials.md). / Materiál si zachovává typ, původ, hmotnost a vlastnosti při výpočtu receptu; skutečná těžba a výroba zatím nenapojena.

— ChatGPT (OpenAI), 2026-12-31

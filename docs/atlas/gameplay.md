# WORLD gameplay / Herní logika

The current WORLD layer contains no tracked simulation components/templates or own technology/resource definitions. It inherits native R28 behavior, including civilisations, phases, research, unit training, gathering, construction, combat, promotions, trade and population. No new profession XP, production chain or harvestable crystal resource is implemented by the custom artwork.

Game mechanics dependency map: natural source → ResourceSupply → ResourceGatherer/UnitAI → ResourceDropsite → Player balance → Builder/Foundation, Trainer/ProductionQueue, Researcher/TechnologyManager → new capabilities via ModifiersManager, population and entity templates. Movement and obstruction are prerequisites for physical gathering/building/spawn. Ownership and vision influence access. XP promotion can change entity template and actor without a new GUI system.

Use the detailed [core gameplay audit](../core-gameplay-audit.md) and [engine simulation atlas](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/simulation.md). Before adding a custom gameplay feature, identify the exact template, component, resource, technology, UI and save/replay impact. Do not equate cosmetic actor variants with unit or profession levels.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Composable object properties / Kombinovatelné vlastnosti objektů
First native gameplay composition layer: six reusable XML mixins, three concrete scattered-tree profiles, catalog and checked generator. Oak 240 wood/6 workers, pine 160 wood/10 workers, apple 450 food/8 workers and 2 fruit per native 6 s regrowth interval until exhaustion. Profiles inherit stock resource type and actor. Initial experimental balance, only newly generated Green Valley scattered trees; bases/forests unchanged. Compiler rejects incompatible/conflicting/unknown traits and unsafe resulting values. 11 authoring assertions passed; full R28 runtime and local regression script execution pending. No equipment inventory, crafting or dynamic enchantment yet. See [properties atlas](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/properties.md). Earlier inherited-only gameplay description is historical. / První funkční datové šablony vlastností, skutečné změny zásob a přístupu ke zdroji, bez úpravy původního enginu. Další kategorie předmětů a dynamické efekty zatím návrh.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Material provenance and recipes / Původ, hmotnost a recepty
Added independent deterministic material-batch domain helper and data registry (oak, pine, apple, iron; six source mappings, four recipes). Integer grams, material and origin, quality, hardness/strength/flexibility game scores, typed input forms/tags, output/waste and remainder mass conservation. 825 offline assertions passed. Values are provisional. No live inventory, extraction/deposit integration, carrying limits, crafting commands or equipment effects; native economy remains unchanged. Prevent double credit, authenticate ownership and reserve inputs atomically before live integration. See [materials atlas](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/materials.md). / Materiál si zachovává typ, původ, hmotnost a vlastnosti při výpočtu receptu; skutečná těžba a výroba zatím nenapojena.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Founder survival / Pomalý survival s jednou postavou
Owner direction: start with exactly one main character, no settlement, workers or rush combat; gather and construct first personal shelter, gradual development. Everything modular, extensible by properties with explicit defaults, versions, compatibility and tests. Green Valley now places one founder per configured player and four nearby natural sources; native base and nomad spawn removed. New founder and shelter templates, map-local initialization and one legacy stockpile adapter (zero starting resources, transfer carried resources, no parallel credit); optional `-Survival` developer autostart one human/endless. 50 offline fixture checks passed. Actual R28 game and XML loading, save/load, autostart, GUI and real gathering/building not verified. Typed material inventory, weight and crafting remain pending. See [survival atlas](https://github.com/HrajemeSpolu11-star/world-ai/blob/development/docs/atlas/survival.md). / Jeden zakladatel, bez vesnice, pomalý postup, první obydlí, oddělené moduly a rozšiřitelné vlastnosti. Dočasný most původní ekonomiky, nikoliv hotový inventář. Historické popisy startu s osadou jsou překonány. No engine build, release, main merge or CI.

— ChatGPT (OpenAI), 2026-12-31

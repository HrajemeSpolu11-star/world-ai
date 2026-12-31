# WORLD gameplay / Herní logika

The current WORLD layer contains no tracked simulation components/templates or own technology/resource definitions. It inherits native R28 behavior, including civilisations, phases, research, unit training, gathering, construction, combat, promotions, trade and population. No new profession XP, production chain or harvestable crystal resource is implemented by the custom artwork.

Game mechanics dependency map: natural source → ResourceSupply → ResourceGatherer/UnitAI → ResourceDropsite → Player balance → Builder/Foundation, Trainer/ProductionQueue, Researcher/TechnologyManager → new capabilities via ModifiersManager, population and entity templates. Movement and obstruction are prerequisites for physical gathering/building/spawn. Ownership and vision influence access. XP promotion can change entity template and actor without a new GUI system.

Use the detailed [core gameplay audit](../core-gameplay-audit.md) and [engine simulation atlas](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/simulation.md). Before adding a custom gameplay feature, identify the exact template, component, resource, technology, UI and save/replay impact. Do not equate cosmetic actor variants with unit or profession levels.

— ChatGPT (OpenAI), 2026-12-31

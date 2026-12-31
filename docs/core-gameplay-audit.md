# WORLD — audit jádra hry / Core gameplay audit (R28)

Source baseline: [0ad/0ad a2cae4d6](https://github.com/0ad/0ad/tree/a2cae4d6), matching the documented local checkout. This is a targeted source audit, not a full runtime or balance test. WORLD remains a mod; stock simulation data are inherited. No custom RPG skill tree or supply-chain system is present in the audited WORLD changes.

| Systém / System | Native R28 components | Behavior / chování |
|---|---|---|
| Výzkum / Research | TechnologyManager, Researcher, ProductionQueue, ModifiersManager | Requirements, entity counts, tech pairs, costs, queue time, completed modifiers; technology data in simulation/data/technologies. |
| Fáze / Phases | phase_town_generic.json, phase_city_generic.json | Village → Town: 500 food + 500 wood, five Village structures, 30 s; Town → City: 750 stone + 750 metal, three Town structures, 60 s. Generic templates, civ exceptions possible. |
| Jednotkové XP / Unit XP | Promotion | IncreaseXp, RequiredXp, promoted template; carries surplus through multiple promotions, optionally trickle XP. Not a general player level or selectable skill tree. |
| Zdroje / Gathering | UnitAI, ResourceGatherer, ResourceSupply, ResourceDropsite, Player | Collect from source, decrease supply, carry up to capacity, return and credit stockpile; gather statistics update at extraction, not deposit. |
| Stavby / Construction | Builder, Foundation | Workers perform periodic building work; foundation tracks progress and builders. |
| Výcvik / Training | Trainer, ProductionQueue, Player, EntityLimits | Resource deduction, training restrictions, population reservation, timed production, spawn/rally placement; cancellation/refunds and blocked spawn behavior must remain intact. |
| Obchod / Trade | Trader, Market, Player | Trade between markets; gain calculated per route, resources credited. |
| Pasivní příjem / Passive income | ResourceTrickle | Periodic income, distinct from physical collection. |

## Verified example / Ověřený příklad
Iron Axe Heads: 200 wood, 100 metal, 40 s, Village Phase, Worker gather speed for wood.tree ×1.25. It modifies ResourceGatherer/Rates/wood.tree via the technology system, not the global player balance directly. Generic phase data above are not universal civ-specific values.

## Next design constraints / Další vývoj
- Retain authoritative Player, resource supply and production queue state; never suspend gameplay by camera distance. Rendering culling is not simulation streaming.
- Build a WORLD research graph with JSON requirements and modifiers first. Inspect civ-specific producer template lists and GUI technology tree before exposing new research. Avoid duplicate IDs and cycles.
- Add profession levels only after a defined XP award policy, save/load, ownership transfer, promotion replacement and deterministic multiplayer tests; do not reward extraction and delivery twice.
- Production chains (ore → ingots → equipment) are new mechanics, not merely a reskin of unit training. Define inventory inputs/outputs, queue cancellation, resource conservation and bottlenecks before implementing.
- Tests: insufficient resources, full population, blocked spawn, cancellation, tech prerequisites, paired exclusion, depletion and dropsite eligibility; save/load and replay determinism. No such runtime tests were run in this audit.

## Source map / Mapa zdrojů
All component links refer to the audited revision. [TechnologyManager](https://github.com/0ad/0ad/blob/a2cae4d6/binaries/data/mods/public/simulation/components/TechnologyManager.js), [Promotion](https://github.com/0ad/0ad/blob/a2cae4d6/binaries/data/mods/public/simulation/components/Promotion.js), [ResourceGatherer](https://github.com/0ad/0ad/blob/a2cae4d6/binaries/data/mods/public/simulation/components/ResourceGatherer.js), [Trainer](https://github.com/0ad/0ad/blob/a2cae4d6/binaries/data/mods/public/simulation/components/Trainer.js), [ProductionQueue](https://github.com/0ad/0ad/blob/a2cae4d6/binaries/data/mods/public/simulation/components/ProductionQueue.js), [technology data](https://github.com/0ad/0ad/tree/a2cae4d6/binaries/data/mods/public/simulation/data/technologies).

— ChatGPT (OpenAI), 2026-12-31

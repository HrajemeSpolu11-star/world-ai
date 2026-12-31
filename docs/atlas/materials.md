# WORLD — materiálové šarže a recepty / Material batches and recipes

## Implemented offline domain layer
`simulation/data/world/materials.json` is the versioned registry of material IDs, source template mappings, form IDs, tags, mass conversion and recipes. `simulation/helpers/WorldMaterials.js` exposes deterministic harvest, batch canonicalisation, split, inspect, recipe lookup and craft calculations. It does not own player inventory or issue game commands. `node scripts/Test-WorldMaterials.cjs` exercises the helper.

Each batch records form plus mass in integer grams and a composition of material ID, source/origin ID, quality and grams. Properties are game scores (0–100), not empirical physical data. Oak and pine differ in mass per original resource unit, hardness, strength and flexibility. Source profiles can alter quality. Recipes specify compatible tags, form, exact input mass, output form and yield. Processing retains provenance and quality of each retained portion; exact consumed mass equals product plus waste, and excess inputs are returned. Largest-remainder splitting conserves each material portion; deterministic canonical ordering. Composite stats are illustrative mass-weighted game scores, not real mechanics of composites.

Example: 3 oak resource units → 3000 g log; saw consumes 2000 g → 1700 g planks + 300 g waste, 1000 g log returned. Carve 500 g plank → 400 g handle + 100 g waste. Combine handle with 1000 g iron ingot → 1400 g axe. Iron ingot is a fixture material, no ore-to-ingot production yet. Four recipes: saw_plank, carve_handle, forge_axe, press_juice. All numeric values provisional.

## Required game integration / Nutné propojení hry
R28 ResourceGatherer.PerformGather credits generic carrying and CommitResources forwards that to ResourceDropsite.ReceiveResources / Player.AddResources. Subtype/source identity is otherwise discarded. Do NOT credit a second inventory in parallel with legacy wood. Need authoritative ownership and typed batch ledger, source identity before extraction, transfer on deposit, mass limits, deterministic reservations and atomic recipe consumption, rollback/cancel, save/load, ownership transfer, AI and GUI. Pure helper accepts caller-supplied origin and batches; caller must authenticate source, quantity and ownership, and prevent reuse or duplication. It is not a transaction ledger. No live gathering, weight limit, crafting, equipment bonus or GUI integration yet. Existing resource gameplay unchanged. Avoid per-log entities; group identical material/provenance where possible, bound tracking and benchmark. Register helper is not activation.

## Verification
825 offline assertions executed on exact helper and catalog in JavaScript: mass conservation, source persistence, compatible recipes, rejection of invalid input, 200 deterministic splits and composition preservation. Not an R28 runtime test. No engine build or release.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Extensible material properties / Rozšiřitelné vlastnosti bez změny výpočtů
Added optional schema-1 property registry (typed integer range, default, unit and deterministic mass-weighted aggregation); legacy hardness/strength/flexibility fields continue to work. New material properties use a separate bag; missing values use registry defaults. Existing material batches remain compatible because composition references material IDs. Recipes can optionally specify min/max property requirements for the actual consumed mass; old recipes unchanged. Demonstration moisture property (provisional percentages); future properties may be registered without changing the helper when the same supported aggregation applies. New semantics such as flammability events, temperature simulation or elemental damage still require dedicated consumers. Catalog version pinning/migration for real saves remains necessary. 825 original assertions on extended catalog, 825 on legacy catalog, 20 extension assertions passed. Pure domain helper only; not live inventory or crafting. / Nové vlastnosti lze přidávat do datového registru s rozsahem, jednotkou, výchozí hodnotou a pravidlem skládání. Stávající materiály a recepty zůstávají kompatibilní. Nová herní mechanika vyžaduje samostatný modul, ne přepis jádra.

— ChatGPT (OpenAI), 2026-12-31

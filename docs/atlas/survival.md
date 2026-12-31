# WORLD — jeden zakladatel / One founder survival

Owner direction: no starting village, workers, armies, or 30-minute RTS rush. Start as one persistent character, discover nature, collect materials, make first tools and build a personal shelter. Long-term progression through survival, skill, crafting, residence and eventual community. No automatic settlement growth or warfare priority. All new mechanics must be modular, extensible, versioned and tested; adding a property should not require rewriting unrelated modules.

## Implemented first slice
- Green Valley generator uses `maps/random/world_start/placement.js`, one founder per configured player plus four nearby neutral natural resources (oak, pine, apple, small stone). No starting structures, native base units, nomad treasure or extra workers. Terrain and other generation remain separate. Existing saves unchanged.
- Founder: `units/world/founder`, inherits R28 civilian movement, gather/build animations and orders; 100 HP, population cost 0, one building option; existing art reused. No new hero portrait or skill tree.
- Shelter: `structures/world/first_shelter`, inherited Greek house visual, 30 wood + 10 stone, 90 base build seconds, 350 HP, one garrison slot. Neutral/own territory allowed, no territory decay/influence, training, research or production queue. Provisional costs and appearance.
- Map-specific trigger `maps/random/world_green_valley_triggers.js` validates founder count and zeros existing starting resource accounts once per new game. No changes to other maps. It transfers native carried resources to the existing stockpile every 250 ms via `simulation/helpers/WorldFounderEconomy.js`. This is a deliberately temporary bridge so the first shelter can be built without a dropsite; not a physical inventory or typed material ledger. Native gathering still depletes actual sources. No duplicate material credit. A rapid resource switch before settlement can still lose native carried resources, and normal native auto-retargeting may occur.
- Recommended normal game setup: Green Valley, 1 player, no AI, no victory condition (endless), starting resources 0 if selectable. Optional developer launcher `Start-World.ps1 -Survival` uses R28 autostart for one player, hidden map, endless, 192 tiles and random seed; stock visual autostart enables single-player cheats, not a final player release. Normal launcher still opens menu. The map generator also supports multiple configured founders for development, but not a balanced multiplayer mode; stock AI is not adapted. Default conquest settings can prematurely end a solo match, so use endless.

## Modular contracts
1. Map placement owns spawn geometry, not inventory or recipes.
2. Founder template owns available actions and baseline stats, not material definitions.
3. Properties registry and material helper own typed property definitions and deterministic computations, not player credit.
4. Economy adapter owns the current single stockpile transfer; replace this path atomically when typed inventory goes live. Do not accumulate a second credit ledger.
5. Construction templates own first shelter cost and restrictions, not crafting or character XP.
6. Future modules: inventory/weight; item provenance; recipe transactions; survival needs; skill progression; shelter comfort/storage; HUD/inspection. Each has explicit versioned data contracts and isolated tests. For new property IDs define units, default, allowed range, compatibility/stacking, migration, consumers and test unknown-property behavior. Prefer extension via data over modifying core loops. Deterministic authoritative state, save/reload and rollback tests before activation. Avoid per-item entity spam on large maps.

## Verification
50 offline assertions in pure placement/economy fixtures (1/2/4/8 players, four separated neutral sources, invalid placements, duplicate deposit prevention, invalid resource rejection). Native APIs checked against R28 source. No native game, actual XML inheritance, autostart or real save/reload test performed. Values provisional; actual gather→build path must be tested in R28. Material weights, source provenance, inventory, crafting, equipment, hunger/thirst and character progression are not yet live.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Extensible material properties / Rozšiřitelné vlastnosti bez změny výpočtů
Added optional schema-1 property registry (typed integer range, default, unit and deterministic mass-weighted aggregation); legacy hardness/strength/flexibility fields continue to work. New material properties use a separate bag; missing values use registry defaults. Existing material batches remain compatible because composition references material IDs. Recipes can optionally specify min/max property requirements for the actual consumed mass; old recipes unchanged. Demonstration moisture property (provisional percentages); future properties may be registered without changing the helper when the same supported aggregation applies. New semantics such as flammability events, temperature simulation or elemental damage still require dedicated consumers. Catalog version pinning/migration for real saves remains necessary. 825 original assertions on extended catalog, 825 on legacy catalog, 20 extension assertions passed. Pure domain helper only; not live inventory or crafting. / Nové vlastnosti lze přidávat do datového registru s rozsahem, jednotkou, výchozí hodnotou a pravidlem skládání. Stávající materiály a recepty zůstávají kompatibilní. Nová herní mechanika vyžaduje samostatný modul, ne přepis jádra.

— ChatGPT (OpenAI), 2026-12-31

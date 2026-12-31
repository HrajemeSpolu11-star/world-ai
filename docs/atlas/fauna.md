# Fauna / Zvěř

Pinned R28 a2cae4d6: 61 fauna simulation templates, 3 fish templates, 96 fauna actors (not unique species). Eight templates contain trainable in their name. Full path and SHA inventory: fauna-assets.json.

Green Valley currently calls createFood with biome mainHuntableAnimal (gaia/fauna_deer), max(3, players*2) requested groups, 3–5 deer each. No additional sheep, fish, predators or birds are deliberately spawned by WORLD's map. Deer has one mesh, three coat textures and male antler/female variants; native animation states include idle, walk, run, attack, death. Rabbit has two meshes and five coat textures, wolf two coat textures, horse ten named coat variants via includes. Bear and fox animation definitions are included by actor variants. Brown bear, boar, red fox and wolf have native attack capabilities. Deer/rabbit skittish hunting templates; boar passive-defensive, wolf/fox defensive; bear defensive hunting lineage. Sheep domestic. Native hunt template requires killing before gathering food.meat. Deer 25 HP, rabbit 5 HP and 50 food, boar 50 HP and 150 food, brown bear 50 HP and inherited 300 food, wolf 40 HP, fox 20 HP. These are native balancing values, not WORLD survival design. Dragon actor is present with mesh/texture but no animations declared in that actor; no fauna_dragon simulation template. Birds have actor definitions; don't infer full wildlife simulation from visual assets. 

Suggested next stage: deer/rabbit and non-aggressive fauna first; danger and hunting balance before predators; retain skeleton and animation; use typed material drops only when integrated. No changes to animals in this task.

Česky: katalog obsahuje 61 šablon zvěře, 3 ryb a 96 grafických definic. V Zeleném údolí se nyní cíleně generují pouze jeleni. Další zvířata zatím pouze zmapována, nepřidána. Drak je grafický objekt, nikoliv hotový létající tvor. 

— ChatGPT (OpenAI), 2026-12-31

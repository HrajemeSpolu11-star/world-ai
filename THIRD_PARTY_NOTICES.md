# Evidence původu / Third-party provenance
Upstream: 0 A.D. / Pyrogenesis, Wildfire Games and contributors, https://gitea.wildfiregames.com/0ad/0ad, tag v0.28.0, a2cae4d69f816e9e9d7eecb6bf88f762afc0c90d. Používáme lokální originální instalaci, nikoliv přivlastnění autorství. Obecně GPL pro kód a CC BY-SA pro mnoho assetů; konkrétní verze a výjimky ověřit v originálních licenčních souborech. Před redistribucí vytvořit inventář (cesta, zdroj, hash, autor, licence, změna, povinnost). Žádný kompletní asset audit zatím neproběhl.
Preserve upstream copyright and license texts. Verify per-file exceptions and exact license versions before distribution. No completed asset audit.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World terrain pack 1 / vlastní terénní sada
User screenshot confirmed the repaired Green Valley map reached gameplay. Added 12 original deterministic procedural painted-style tileable color textures, 512×512 DDS BC1/DXT1 with full mip chains (174904 bytes each), native terrain XML definitions, and generator source `scripts/Generate-Terrain.cjs`. Green Valley now paints custom grass, light/dense/worn/flowered/dry grass, forest floor, dirt, path, shore, lakebed and rock, with engine terrain blending and explicit lake shore bands. Uses installed default normal and black specular textures and terrain_norm_spec material; no original files copied or overridden, no extra geometry required. The flower details are baked into the texture; existing stock vegetation remains. This is a first procedural artistic pass, not an exact reproduction of the concept art or a fully verified 23-texture pack. Verified DDS dimensions, byte counts and mip layout by construction; runtime rendering and blending require a local R28 playtest. No main merge, release or CI.

První skutečná sada terénu: 12 vlastních textur DDS a odpovídajících XML definic, napojení na Zelené údolí. Přechody zajišťuje engine, břeh má vlastní vrstvy. Původní vegetace zůstává, bez změny instalace. Vizuální a výkonový test ve hře zatím neproveden.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — World Fantasy Realms visual skin
Owner approved the illustrated fantasy menu concept. Prepared the exact approved 1672×941 background and logo derived from the approved mockup, plus independent ornamental PNG panels, button states, corners, icon frames and minimap ring (17 assets, separate `world-fantasy-theme.zip`, SHA-256 `ef25fb8cc60d9a69b59f25334138c609dcfc868b4591453b8eab52b8e3273939`). The binary archive is supplied separately because the generated image files are not accessible to the GitHub connector in the same execution environment. Repository includes the actual R28 visual patch installer, background module, automatic launcher integration, ignored local overrides and reversible removal. The installer reads only required stock GUI XML/JS from the installed public/mod layers (loose files or zip), checks exact version 0.28.0, validates required GUI IDs, hashes the approved pack, stages all outputs and refuses overwriting unmanaged files. No copied upstream source is committed. It updates main menu, submenus, shared buttons and dialogs, settings/game setup where shared styles apply, the major session HUD panels, minimap ring and portrait frames. Native captions, original actions, hotkeys, translation, feedback/attribution, existing resource and civ icons, minimap masks and simulation are preserved. No new gameplay, no fictional news claims, no main merge or release. Local R28 execution and pixel-perfect comparison with the concept remain unverified; icons and exact positions are retained for usability rather than an exact pixel replica. The supplied archive was checked for 17 valid PNGs and ZIP integrity.

Vlastník schválil fantasy styl menu. Připraven skutečný samostatný grafický balík a implementace vzhledu v repozitáři; launcher ho jednorázově načte z Downloads. Původní funkce a rozložení HUD zůstávají. Použití společných stylů mění vzhled podnabídek bez přepisování jejich logiky. Původní instalace nedotčena. Ověření ve hře zatím čeká.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Crystal-root fantasy trees / fantasy stromy s krystaly
Owner explicitly authorized actual art implementation, superseding the earlier instruction not to change tree assets. Reuse the stock oak, pine and blooming apple meshes, template IDs, resource quantities, footprint, obstruction, and wind settings. Seven native actor XML files are overridden within the mod only. Six source skins were SHA-256 verified against the LFS mirror pointers, decoded, recolored and exported as BC3/DXT5 color and inverse-alpha self-light masks with mipmaps (12 files). Original UV positions are retained; BC3 alpha quantization can differ from original alpha at partially transparent edges. Three original static COLLADA root/crystal meshes (636 triangles each, four crystal shapes and six curved roots, including two wraps around the central crystal) and six original atlas/mask files are added. Their native root attachments follow the tree without simulation entities, particles or dynamic lights. Three palettes: turquoise oak, sapphire pine, amethyst apple. Existing model shader with USE_SELF_LIGHT uses specTex alpha 0 for self-light and 1 for normal lighting; at low material quality the fallback does not self-light. Bloom depends on graphics settings. Green Valley chooses native oak, pine and apple IDs; other species may remain. No gameplay templates or installed files modified. DDS header/size generation checks, source hashes and nondegenerate triangle checks passed during generation; actual R28 import, root orientation/fit across stock variants, forest performance, and quality of glow not yet runtime verified. User must create a new Green Valley map for the altered species selection. No main merge, release or CI. Source art derived from 0 A.D. / Wildfire Games contributors (CC BY-SA 3.0); actor XML retains upstream licensing, original meshes referenced from installed data; see THIRD_PARTY_NOTICES. Reproduction scripts require Node only for development, not for gameplay.

Na výslovný pokyn vlastníka byly vytvořeny skutečné herní assety tří existujících druhů stromů: nové prostorové kořeny a krystaly, upravené textury a samosvítící masky. Původní herní vlastnosti zůstávají. Barvy a velikost doplňků byly zvoleny jako první fantasy varianta; skutečné vykreslení a výkon ve hře zatím neověřeny.

— ChatGPT (OpenAI), 2026-12-31


2026-12-31: gui/page_session.xml and gui/options/options.json are adapted from 0 A.D. R28 (0ad/0ad a2cae4d6), Wildfire Games and contributors, under upstream GPL-2.0-or-later code terms. Native GUI functions and styles are reused from the installed game; attribution and original licenses retained. WORLD-specific GUI files are modifications/additions for the mod.

2026-12-31: gui/hotkeys/page_hotkeys.xml is adapted from 0 A.D. R28, Wildfire Games and contributors (GPL-2.0-or-later). Native hotkey editor retained; WORLD adds a presentation filter.


2026-12-31: The 22 actor overrides catalogued in docs/atlas/nature-actors.json derive from 0 A.D. R28, Wildfire Games and contributors (upstream art CC BY-SA 3.0; retain source attribution and original license). Native meshes and foliage textures remain referenced from installed data. New procedural DDS and COLLADA assets were generated by scripts/Generate-FantasyNature.cjs. See actor catalog for original blob IDs.


2027-01-01: globalscripts/Technologies.js and simulation/templates/template_structure_civic_civil_centre.xml are adapted from pinned 0 A.D. R28 a2cae4d6, Wildfire Games and contributors, under GPL-2.0-or-later code terms. Retain upstream attribution and license. Original phase ordering preserved as UnravelPhasesR28; WORLD extends it for the longer chain. Native game technology JSON remains unchanged; new definitions are WORLD additions.


2027-01-01: Native R28 files adapted for growth labels and crystal mining: simulation/templates/gaia/tree/oak.xml, pine.xml, simulation/templates/gaia/fruit/apple.xml, simulation/components/ResourceGatherer.js, simulation/data/resources/metal.json, gui/session/unit_actions.js, simulation/ai/common-api/entity.js. Original Wildfire Games and contributors, GPL-2.0-or-later code terms; retain license/attribution. New procedural meshes and atlases are original WORLD assets. No upstream mesh or binary copied.


2027-01-01 — Native `simulation/templates/mixins/builder.xml` adapted from 0 A.D. R28 a2cae4d6, adding three WORLD planting templates; original upstream licensing and notices apply. New ecology scripts, stump and templates are WORLD project additions.

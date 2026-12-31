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

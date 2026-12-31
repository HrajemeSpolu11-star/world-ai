# Fantasy UI — R28 acceptance

1. Close the game. Download the provided `world-fantasy-theme.zip` to Downloads. Pull development and run `scripts/Start-World.ps1` (or specify `-ThemeAssets` with an exact downloaded path). Installer prints its result and refuses on a missing required file or modified unmanaged destination.
2. Check menu background cover without stretching, World logo, normal/hover/pressed/disabled buttons, all original main and submenu functions. Open single player, settings, mod manager, editor and credits; verify existing original links and report terms remain intact. Test Czech and English.
3. Start Green Valley, check top ribbon, minimap circle and clicks, unit commands, selection, resource bars, chat, pause and dialogs. Test small and wide display sizes. Keep original icons and action mapping.
4. Check `interestinglog.html` for GUI errors, missing sprites or texture warnings. No claim of full engine runtime validation before this check.
5. Rollback: close game and run `powershell.exe -NoProfile -File .\scripts\Install-FantasyTheme.ps1 -Remove`; then move the downloaded ZIP out of Downloads before launching, otherwise the launcher reinstalls it. Removal only affects recorded, hash-matching generated files.

Asset pack: SHA-256 `ef25fb8cc60d9a69b59f25334138c609dcfc868b4591453b8eab52b8e3273939`, 17 PNG files. No external runtime packages. — ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — UI static integration checks
Verified 30 required sprite names across four upstream reference GUI files, four original JavaScript patch anchors, and the actual new background module against five simulated viewports (800×600 to 2560×1080); no aspect-ratio distortion or underfill in those tests. Added adaptive main menu button heights for larger viewports and submenu vertical bounds; retained all existing menu actions. Installer uses explicit .NET StreamReader constructor. Reference checks are against the accessible upstream mirror, not a local engine run. Installer validates the actual installed R28 files before applying. Windows PowerShell execution and rendering in the game still require local verification.

Statická kontrola 30 jmen spritů, čtyř kotev a pěti poměrů obrazovky. Doplněno přizpůsobení výšky tlačítek a umístění podnabídky. Lokální běh zatím neověřen.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — R28 texture converter compatibility fix
User's runtime screenshot confirms the theme's GUI object and sprite wiring is active, but Pyrogenesis rejects PNGs with non-power-of-two dimensions, leaving background, logo and several button/panel textures gray. Installer revision 3 now decodes and normalizes every one of the 17 whitelisted images to independently rounded-up power-of-two dimensions before applying local overrides; already compatible PNGs remain byte-identical. Alpha is retained using 32-bit ARGB and source-copy bicubic sampling. Output dimensions are revalidated before committing staged files. Original art package and its SHA-256 are unchanged; launcher automatically migrates revision 2 using the existing ZIP. No new download needed. GUI layout and original intended display aspect ratio remain unchanged. Actual supplied ZIP was independently opened, checksum matched, integrity verified and all 17 PNGs decoded and tested with Pillow resampling: 7 need conversion (background 1672×941→2048×1024, 4 button states 512×80→512×128, logo 296×174→512×256, panel 384×1024→512×1024); 10 already compliant. Windows System.Drawing execution and in-engine render have not yet been verified. No changes to the installed stock files, gameplay, main or mod version.

Oprava podle skutečné chyby enginu: instalátor revize 3 automaticky převede všech 17 grafických prostředků na rozměry mocnin dvou, zachová původní ZIP i jeho kontrolní součet. Převod rozměrů nezávisle ověřen na skutečném balíku; běh PowerShellu a výsledek ve hře zatím neověřen.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Main menu runtime confirmation / potvrzení hlavní nabídky
Owner supplied an in-game screenshot confirming the fantasy main menu now renders after installer revision 3 (commit `19aa608`): approved landscape, WORLD Fantasy Realms logo, gold/green frame, eight main menu entries, community links, original attribution and feedback panel are visible. This confirms the Windows installer and main-menu texture conversion for the observed run. Submenu actions, in-match HUD, other resolutions and performance are not independently confirmed by this screenshot. Owner requests no tree-related code changes at this point; no such changes were made. Documentation-only update, no main merge, release or CI.

Vlastník snímkem ze hry potvrdil funkční vykreslení nové hlavní nabídky po opravě rozměrů textur. Ověřeno pozadí, logo, rámy a viditelné položky nabídky včetně původních odkazů a atribuce. Funkce podnabídek, HUD v zápase a výkon zatím tímto snímkem neověřeny. Kód stromů ponechán beze změny podle pokynu vlastníka.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — Anchored fantasy HUD / Rozmístění fantasy HUD
Revision 4 moves the original minimap container to the left screen edge and the command container to the right, with the selection panels retained in the center. Native dimensions, vertical positions, input handlers, minimap hit masks, resource values, portraits and simulation remain unchanged. Decorative corner sprites are enlarged and the top ribbon gains a turquoise accent; existing verified ZIP is reused. Layout geometry requires the native 1024 logical-width bottom-panel topology, validated before committing local files. At width 1024 the original four-pixel overlaps are retained; wider screens separate the panels. The installed R28 XML is read locally; an unexpected topology aborts before overwriting the existing skin. Added a Windows PowerShell fixture test, not executed here. Six viewport widths checked by independent arithmetic (1024–2560); actual Windows installation, GUI scaling, interaction, rendering and performance remain unverified. No engine patches, main merge, release, CI or new art archive.

Revize 4 odděluje minimapu vlevo, příkazy vpravo a výběr uprostřed, zachovává původní rozměry ovládacích prvků a jejich funkce. Využívá stávající grafický ZIP, větší ornamenty a tyrkysový akcent horní lišty. Instalátor odmítne neznámou strukturu R28 před přepsáním lokálního vzhledu. Test výpočtu šesti šířek proveden; PowerShell test a skutečné zobrazení ve hře zatím neověřeny. Nejde o kompletní nový grafický balík ani o streaming světa.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — WORLD-only presentation / Samostatné rozhraní WORLD
Owner requests a simple solo menu, no original match/multiplayer/campaign/community/editor branding in ordinary WORLD screens, retain native code. Added standalone tracked pregame page with Continue/New Game/Load Game/Settings/Exit, direct R28 GUI autostart (one human, no AI, endless, 192 tiles, zero resources, hidden map, cheats disabled), compatible single-player WORLD save filter and separate non-overwriting save page, settings entry (options/hotkeys/language), reduced native options list, simple WORLD loading page, map-scoped session presentation policy (population/gatherer counters, civ emblem, build label, diplomacy/trade/match buttons, multiplayer minimap controls, chat panel, match-speed button hidden; pause/save/settings/hotkeys/exit retained). Native engine, multiplayer code, stock installed assets and saves untouched. Existing art ZIP optional for standalone menu; local installer still generates earlier visual files but standalone page bypasses old menu. 16 offline predicate/launch attribute checks and JS syntax parse passed. Actual game GUI loading, save/load, layout and engine callbacks not tested; residual native tooltips/hotkey settings, selection panels and other dialogs require runtime review; not a claim of exhaustive removal. / Samostatná nabídka a omezené herní rozhraní, zachován původní kód a licence. Žádné mazání uložených her, main, CI, build ani vydání.

— ChatGPT (OpenAI), 2026-12-31

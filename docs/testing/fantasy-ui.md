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

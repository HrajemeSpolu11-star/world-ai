# Diagnostics and troubleshooting

[Česky](../cs/diagnostics.md) · [Index](README.md)

Report commit, mod.json version, engine version, enabled mods, reproduction, expected and actual behavior. Check git status and git log -1. Dependency failure: verify R28, do not force activation. Missing executable: verify path, use -EnginePath. Do not bypass security policies for launcher errors. For crashes, compare clean upstream without the mod. Redact logs before sharing. Startup alone is not gameplay validation.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — oprava startu / startup fix
Uživatel hlásí opakované otevření správce modifikací při novém spuštění. Spouštěč již neposílá -mod=mod ani další explicitní mod argumenty; engine načte uložené aktivní modifikace. Jednorázově použít Uložit a restartovat s public a world-ai v povoleném seznamu. Poté zavřít hru a spustit launcher znovu. Příčina je pravděpodobná, ne potvrzená v R28; praktický retest čeká. Neměníme mapu, verzi ani instalační data.

The launcher now uses saved mod configuration, without explicit mod arguments. Save and restart once with public and world-ai enabled, then close and retest. Exact R28 cause and fix require runtime verification. No release.

— ChatGPT (OpenAI), 2026-12-31

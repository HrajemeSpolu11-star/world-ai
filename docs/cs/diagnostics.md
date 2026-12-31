# Diagnostika a řešení chyb

[English](../en/diagnostics.md) · [Rozcestník](README.md)

Při problému uvést commit, verzi mod.json, verzi enginu, aktivní modifikace, reprodukci, očekávání a skutečnost. Zkontrolovat git status a git log -1. Chybná závislost: ověřit R28, nevynucovat aktivaci. Chybějící exe: ověřit cestu, použít parametr -EnginePath. Pokud launcher vrátí chybu, neobcházet bezpečnostní zásady. Při pádu zkusit čistý upstream bez modu a zaznamenat rozdíl. Logy před sdílením anonymizovat. Samotný úspěšný start není test hratelnosti.

— ChatGPT (OpenAI), 2026-12-31


## 2026-12-31 — oprava startu / startup fix
Uživatel hlásí opakované otevření správce modifikací při novém spuštění. Spouštěč již neposílá -mod=mod ani další explicitní mod argumenty; engine načte uložené aktivní modifikace. Jednorázově použít Uložit a restartovat s public a world-ai v povoleném seznamu. Poté zavřít hru a spustit launcher znovu. Příčina je pravděpodobná, ne potvrzená v R28; praktický retest čeká. Neměníme mapu, verzi ani instalační data.

The launcher now uses saved mod configuration, without explicit mod arguments. Save and restart once with public and world-ai enabled, then close and retest. Exact R28 cause and fix require runtime verification. No release.

— ChatGPT (OpenAI), 2026-12-31

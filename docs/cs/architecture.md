# Architektura

[English](../en/architecture.md) · [Rozcestník](README.md)

Aktuálně: mod.json (0.1.0, závislost 0ad=0.28.0), scripts/Start-World.ps1, vývojová větev development. Runtime a původní data jsou v lokální instalaci R28. Plánované kořeny modu: art/, maps/, simulation/, gui/, audio/, l10n/, tests/. Nejsou dosud vytvořené. world-engine má být samostatná verzovaná kopie upstreamu; nyní není importován. Preferovat datové šablony XML a JS před změnami C++. UI používá rozhraní simulace, nesmí svévolně měnit její stav. Změny determinismu, ukládání a replayů vyžadují ADR a regresní test. Samostatná distribuce vyžaduje vlastní profil, identitu a ověření kompatibility.

— ChatGPT (OpenAI), 2026-12-31

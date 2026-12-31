# Architecture

[Česky](../cs/architecture.md) · [Index](README.md)

Current: mod.json (0.1.0, dependency 0ad=0.28.0), scripts/Start-World.ps1, development branch. Runtime and base data are in the local R28 installation. Planned mod roots: art/, maps/, simulation/, gui/, audio/, l10n/, tests/. Not yet created. world-engine will be a separate versioned upstream copy; import pending. Prefer XML templates and JS over C++ changes. UI uses simulation interfaces rather than arbitrary state mutation. Determinism, saves and replays require an ADR and regression tests. Standalone distribution requires a separate profile, identity and compatibility validation.

— ChatGPT (OpenAI), 2026-12-31

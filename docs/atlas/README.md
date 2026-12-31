# WORLD — modulární atlas vlastní hry / Modular game atlas

Start here before changing the project. This atlas records the WORLD layer separately from the installed R28 engine. The exact upstream file inventory lives in [world-engine](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/README.md). Nothing from the original engine is copied into WORLD.

| Module / Modul | Documentation |
|---|---|
| Full WORLD file inventory (snapshot) | [world-files.tsv](world-files.tsv) |
| Code modules and symbols | [world-code.json](world-code.json), [runtime.md](runtime.md) |
| Tree actors and attachments | [world-actors.json](world-actors.json), [art.md](art.md) |
| Ground materials and textures | [world-terrain.json](world-terrain.json), [art.md](art.md) |
| Game simulation and inherited gameplay | [gameplay.md](gameplay.md), [core gameplay audit](../core-gameplay-audit.md) |
| Map, UI, launcher and tests | [runtime.md](runtime.md), [testing](../testing/README.md) |

Use the file inventories as pinned snapshots; atlas files created after a snapshot are not part of that snapshot. Current branch paths can differ. The complete upstream listing is 29,999 files, split into 127 TSV shards/109 module groups. All source/texture data stays in its existing checkout; locally generated UI overrides and the approved external ZIP are not tracked in the WORLD file inventory.

Coverage: WORLD script source retrieval and lexical symbol extraction; actual actor/terrain XML path resolution; not a line-by-line upstream code audit, visual proof or runtime test. Update the atlas whenever adding/removing a dependency, and record tests and unresolved assumptions. See [coverage](https://github.com/HrajemeSpolu11-star/world-engine/blob/development/docs/atlas/coverage.md).

— ChatGPT (OpenAI), 2026-12-31

# ADR-003 — Pouze vlastní změny / Mod-only

Stav: přijato vlastníkem 2026-12-31. Nahrazuje importní část ADR-001/002 a všechny starší importní návrhy v architektuře, roadmapě, aktualizacích a auditech. Import je zrušen, nikoli dokončen. Neprovedený import již neblokuje vývoj modu.

Rozhodnutí vlastníka 2026-12-31: vývoj pouze jako modifikace nad nainstalovaným 0 A.D. 0.28.0. GitHub obsahuje jen vlastní změny, nové mapy, upravené soubory v nutném rozsahu, spouštěč a dokumentaci. Kompletní import zdrojů, LFS upload a kompilace enginu se ruší. Samostatná distribuce není v aktuálním rozsahu. Původní data načítá engine z existující instalace. První obsahový milník: vlastní mapa; další mechaniky a boti až na pokyn. Žádné původní knihovny ani buildy na GitHub.

Owner decision 2026-12-31: mod-only development on installed 0 A.D. 0.28.0. GitHub contains only custom changes, new maps, necessary overrides, launcher and documentation. Full upstream import, LFS upload and engine compilation are cancelled. Standalone distribution is out of current scope. Base data loads from the existing installation. First content milestone: custom map; further mechanics and bots require instruction. No base libraries or engine builds on GitHub.

Neupravovat instalační adresář. Samostatnou lokální kopii upstreamu neodstraňovat automaticky. Zachovat licence a atribuci. Test vlastní mapy zatím neproveden.

— ChatGPT (OpenAI), 2026-12-31

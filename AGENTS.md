# Pravidla vývoje / Development rules
Čti docs/memory/STATUS.md a relevantní dokument. S vlastníkem česky, kód a commity anglicky. Dokumentace CZ/EN synchronně; historii zachovat, nové záznamy datovat a podepsat. Pracuj v development; main, vydání, změny rozpočtu jen na výslovný pokyn. Neprovádět nevratné změny, LFS uploady ani automatické buildy bez schválení. Žádné vlastní AI/boti v této etapě. U změny zapsat skutečné testy, rizika, další kroky a případné ADR. Převzaté GPL/CC součásti evidovat, neaplikovat clean-room zákaz z Paprsku.

Read STATUS and relevant docs. Communicate in Czech; code/commits in English. Maintain CZ/EN parity and append signed history. Use development; main, releases and spending require explicit approval. No destructive changes, LFS uploads or automatic builds without approval. No custom AI/bots in this phase. Record actual tests, risks, next steps and ADRs. Preserve upstream licenses.

— ChatGPT (OpenAI), 2026-12-31


## Aktuální rozhodnutí / Current decision — 2026-12-31

Rozhodnutí vlastníka 2026-12-31: vývoj pouze jako modifikace nad nainstalovaným 0 A.D. 0.28.0. GitHub obsahuje jen vlastní změny, nové mapy, upravené soubory v nutném rozsahu, spouštěč a dokumentaci. Kompletní import zdrojů, LFS upload a kompilace enginu se ruší. Samostatná distribuce není v aktuálním rozsahu. Původní data načítá engine z existující instalace. První obsahový milník: vlastní mapa; další mechaniky a boti až na pokyn. Žádné původní knihovny ani buildy na GitHub.

Owner decision 2026-12-31: mod-only development on installed 0 A.D. 0.28.0. GitHub contains only custom changes, new maps, necessary overrides, launcher and documentation. Full upstream import, LFS upload and engine compilation are cancelled. Standalone distribution is out of current scope. Base data loads from the existing installation. First content milestone: custom map; further mechanics and bots require instruction. No base libraries or engine builds on GitHub.

Nahrazuje dřívější importní plán; viz ADR-003. / Supersedes prior import plan; see ADR-003.

— ChatGPT (OpenAI), 2026-12-31

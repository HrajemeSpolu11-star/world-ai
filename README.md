# world-ai

## Vývojový základ 0.1.0

První krok: registrace vlastní modifikace pro 0 A.D. / Pyrogenesis 0.28.0. Zatím se používá původní nainstalovaný engine a herní obsah, beze změn. Nejde dosud o samostatnou distribuci hry. Lokální AI ani vlastní boti nejsou součástí aktuální etapy.

### Windows – ověření

1. Umístit pracovní kopii do `Documents/My Games/0ad/mods/world-ai`.
2. Ukončit 0 A.D., aktualizovat pracovní kopii (`git pull --ff-only` na větvi `development`) a spustit hru.
3. V hlavní nabídce otevřít správu modifikací, vybrat World, povolit ji a uložit konfiguraci / restartovat podle nabídky. Zachovat závislost 0 A.D. 0.28.0.
4. Ověřit, že se modifikace zobrazí a hra se spustí. Tento test dosud nebyl proveden.

### Další etapy

Převzetí odpovídajícího zdrojového kódu enginu a evidence licencí, vlastní obsah a nástroje aktualizace. Změny na main pouze po schválení. Původní instalace zůstává nedotčená. Nepoužívat tuto vývojovou modifikaci v multiplayeru bez ověření kompatibility.

Záznam: ChatGPT, 2026-12-31.

## Vlastní vývojový spouštěč (2026-12-31)

Po `git pull --ff-only` na větvi development spusťte z kořene modifikace `powershell.exe -NoProfile -File .\scripts\Start-World.ps1`. Při odlišné instalaci použijte parametr `-EnginePath`. Skript neinstaluje ani nemění původní hru a neprovádí automatické aktualizace. Spuštění na cílovém Windows zatím není ověřeno. Případné omezení zásad PowerShellu neobcházejte globální změnou nastavení.

Zdroj parametrů: https://github.com/0ad/0ad/blob/master/binaries/system/readme.txt (historická větev, kompatibilitu s R28 ověříme spuštěním).

Záznam: ChatGPT.

## Dokumentace / Documentation (2026-12-31)
[Česky](docs/cs/README.md) · [English](docs/en/README.md) · [AGENTS](AGENTS.md) · [Stav](docs/memory/STATUS.md) · [Nápověda](docs/help/cs/getting-started.md) · [Engine](https://github.com/HrajemeSpolu11-star/world-engine)

Import enginu na GitHub čeká na rozpočtovou kontrolu; vlastní AI je mimo aktuální rozsah. Historické záznamy výše zachovány.


— ChatGPT (OpenAI), 2026-12-31

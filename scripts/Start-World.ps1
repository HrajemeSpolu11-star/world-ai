# World development launcher. Applies optional local visual skin; no engine updates or elevation.
[CmdletBinding()]
param([string]$EnginePath = (Join-Path $env:LOCALAPPDATA '0 A.D. Empires Ascendant\binaries\system\pyrogenesis.exe'), [string]$ThemeAssets = (Join-Path $env:USERPROFILE 'Downloads\world-fantasy-theme.zip'),
    [switch]$OriginalCamera, [switch]$Survival)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$manifest = Get-Content -LiteralPath (Join-Path $root 'mod.json') -Raw | ConvertFrom-Json
if ($manifest.name -ne 'world-ai') { throw 'Unexpected mod identity.' }
if (-not (Test-Path -LiteralPath $EnginePath -PathType Leaf)) { throw 'Pyrogenesis not found. Specify -EnginePath.' }
if (Get-Process pyrogenesis -ErrorAction SilentlyContinue) { throw 'Close 0 A.D. before starting World.' }
$engine = (Resolve-Path -LiteralPath $EnginePath).Path
$data = Join-Path (Split-Path -Parent (Split-Path -Parent $engine)) 'data\mods\public'
if (-not (Test-Path -LiteralPath $data -PathType Container)) { throw 'Base game data not found.' }
# The optional art pack is provided separately. Only local mod overrides are generated.
if (Test-Path -LiteralPath $ThemeAssets -PathType Leaf) {
    & (Join-Path $PSScriptRoot 'Install-FantasyTheme.ps1') -EnginePath $engine -AssetPack $ThemeAssets
} elseif (-not (Test-Path -LiteralPath (Join-Path $root '.world-fantasy-theme.json'))) {
    Write-Warning 'Fantasy art pack not found in Downloads. Starting with existing UI.'
}
Write-Host ("World {0} | {1}" -f $manifest.version, $engine)
# Use the saved enabled-mod configuration, exactly as the normal game shortcut does.
# Explicit -mod=mod can lead to the mod selector instead of the main menu.
$gameArgs = @()
if (-not $OriginalCamera) {
    # R28 command-namespace config: only this game process, no user.cfg writes.
    $gameArgs += @('-conf=view.zoom.max:145.0','-conf=view.zoom.default:100.0','-conf=view.zoom.speed.wheel:24.0')
}
if ($Survival) { throw "The survival prototype is archived. Start WORLD without -Survival for classic strategy." }
if ($false) {
    # R28 autostart is a development path (stock autostart enables SP cheats).
    # Requires world-ai already enabled, like the standard launcher.
    $gameArgs += @('-autostart=random/world_green_valley','-autostart-players=1',
        '-autostart-civ=1:athen','-autostart-victory=endless','-autostart-visibility=hidden',
        '-autostart-seed=-1','-autostart-size=192')
}
if ($gameArgs.Count) {
    Start-Process -FilePath $engine -WorkingDirectory (Split-Path -Parent $engine) -ArgumentList $gameArgs
} else {
    Start-Process -FilePath $engine -WorkingDirectory (Split-Path -Parent $engine)
}

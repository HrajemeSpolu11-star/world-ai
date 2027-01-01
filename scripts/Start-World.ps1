# World development launcher. Applies optional local visual skin; no engine updates or elevation.
[CmdletBinding()]
param([string]$EnginePath = (Join-Path $env:LOCALAPPDATA '0 A.D. Empires Ascendant\binaries\system\pyrogenesis.exe'), [string]$ThemeAssets = (Join-Path $env:USERPROFILE 'Downloads\world-fantasy-theme.zip'),
    [switch]$OriginalCamera, [switch]$Survival,
    [string]$HousePreviewAssets = (Join-Path $env:USERPROFILE 'Downloads\WORLD_house_preview_v2.zip'))
$ErrorActionPreference = 'Stop'
if ($Survival) { throw 'The survival prototype is archived. Start WORLD without -Survival for classic strategy.' }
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
# Find the exact V2 pack even if the browser appends (1), or Downloads was relocated.
$previewHash = 'CEBEF67E7FBD42F81D4BB4AAC879FE1F93343683F523FAA51253BB1F27BDA369'
$previewMarker = Join-Path $root 'simulation\templates\gaia\world_house_preview_v2.xml'
$previewPack = $null
if (Test-Path -LiteralPath $HousePreviewAssets -PathType Leaf) {
    if ((Get-FileHash -LiteralPath $HousePreviewAssets -Algorithm SHA256).Hash -eq $previewHash) {
        $previewPack = $HousePreviewAssets
    } else {
        Write-Warning "Preview ZIP has unexpected contents: $HousePreviewAssets"
    }
}
if (-not $previewPack) {
    $dirs = @((Split-Path -Parent $HousePreviewAssets), (Join-Path $env:USERPROFILE 'Downloads'), $root)
    try {
        $shell = Get-ItemProperty -LiteralPath 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders'
        $downloadFolder = $shell.'{374DE290-123F-4565-9164-39C4925E467B}'
        if ($downloadFolder) { $dirs += [Environment]::ExpandEnvironmentVariables($downloadFolder) }
    } catch { }
    foreach ($dir in ($dirs | Where-Object { $_ -and (Test-Path -LiteralPath $_ -PathType Container) } | Select-Object -Unique)) {
        foreach ($candidate in (Get-ChildItem -LiteralPath $dir -File -Filter 'WORLD_house_preview_v2*.zip' -ErrorAction SilentlyContinue)) {
            if ((Get-FileHash -LiteralPath $candidate.FullName -Algorithm SHA256).Hash -eq $previewHash) {
                $previewPack = $candidate.FullName
                break
            }
        }
        if ($previewPack) { break }
    }
}
if ($previewPack) {
    Write-Host "WORLD preview ZIP: $previewPack"
    & (Join-Path $PSScriptRoot 'Install-HousePreview.ps1') -AssetPack $previewPack
}
if (Test-Path -LiteralPath $previewMarker -PathType Leaf) {
    Write-Host "WORLD preview V2 template: $previewMarker"
} else {
    Write-Warning 'WORLD house V2 is NOT installed. Original tower remains available. Download V2 or specify -HousePreviewAssets with the full ZIP path.'
}
Write-Host ("World {0} | {1}" -f $manifest.version, $engine)
# Use the saved enabled-mod configuration, exactly as the normal game shortcut does.
# Explicit -mod=mod can lead to the mod selector instead of the main menu.
$gameArgs = @()
if (-not $OriginalCamera) {
    # R28 command-namespace config: only this game process, no user.cfg writes.
    $gameArgs += @('-conf=view.zoom.max:145.0','-conf=view.zoom.default:100.0','-conf=view.zoom.speed.wheel:24.0')
}
if ($gameArgs.Count) {
    Start-Process -FilePath $engine -WorkingDirectory (Split-Path -Parent $engine) -ArgumentList $gameArgs
} else {
    Start-Process -FilePath $engine -WorkingDirectory (Split-Path -Parent $engine)
}

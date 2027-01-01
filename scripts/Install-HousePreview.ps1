# Installs the exact optional WORLD house comparison asset pack, without admin access.
[CmdletBinding()]
param([string]$AssetPack = (Join-Path $env:USERPROFILE 'Downloads\WORLD_house_preview.zip'))
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$manifest = Get-Content -LiteralPath (Join-Path $root 'mod.json') -Raw | ConvertFrom-Json
if ($manifest.name -ne 'world-ai') { throw 'Unexpected mod identity.' }
if (Get-Process pyrogenesis -ErrorAction SilentlyContinue) { throw 'Close 0 A.D. before installing the preview.' }
if (-not (Test-Path -LiteralPath $AssetPack -PathType Leaf)) { throw 'WORLD_house_preview.zip not found.' }
$expected = 'B92C9747C8F6880F5EE6FC432520418E80DF0D5301C78773513C3629F4E3178A'
if ((Get-FileHash -LiteralPath $AssetPack -Algorithm SHA256).Hash -ne $expected) { throw 'Unexpected preview ZIP SHA-256; no files installed.' }
$parts = @('roof_emerald','plaster_lime','wood_dark_oak','stone_basalt','crystal_aether')
$allowed = @()
foreach ($part in $parts) {
    $allowed += "art/actors/world/house_preview/$part.xml"
    $allowed += "art/meshes/world/world_house_preview_${part}.dae"
    foreach ($suffix in @('base','norm','spec')) {
        $allowed += "art/textures/skins/world/house_preview/${part}_${suffix}.png"
    }
}
$marker = 'simulation/templates/gaia/world_house_preview.xml'
$allowed += $marker
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $AssetPack).Path)
$stage = Join-Path ([System.IO.Path]::GetTempPath()) ('world-house-' + [guid]::NewGuid().ToString('N'))
try {
    if ($archive.Entries.Count -ne $allowed.Count) { throw 'Unexpected ZIP entry count.' }
    foreach ($name in $allowed) {
        $entries = @($archive.Entries | Where-Object { $_.FullName -ceq $name })
        if ($entries.Count -ne 1) { throw "Missing or duplicate preview entry: $name" }
        $target = Join-Path $stage ($name.Replace('/','\'))
        New-Item -ItemType Directory -Path (Split-Path -Parent $target) -Force | Out-Null
        [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entries[0], $target, $false)
    }
    # Publish marker only after all assets are present; never modify native game data.
    foreach ($name in @($allowed | Where-Object { $_ -ne $marker }) + @($marker)) {
        $rel = $name.Replace('/','\')
        $target = Join-Path $root $rel
        New-Item -ItemType Directory -Path (Split-Path -Parent $target) -Force | Out-Null
        Copy-Item -LiteralPath (Join-Path $stage $rel) -Destination $target -Force
    }
    Write-Host 'WORLD house comparison installed (5 meshes, 15 textures).'
} finally {
    $archive.Dispose()
    if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage -Recurse -Force }
}

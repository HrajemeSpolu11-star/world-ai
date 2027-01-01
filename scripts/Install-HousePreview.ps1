# Installs the exact optional WORLD house comparison asset pack, without admin access.
[CmdletBinding()]
param([string]$AssetPack = (Join-Path $env:USERPROFILE 'Downloads\WORLD_house_preview_v2.zip'))
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$manifest = Get-Content -LiteralPath (Join-Path $root 'mod.json') -Raw | ConvertFrom-Json
if ($manifest.name -ne 'world-ai') { throw 'Unexpected mod identity.' }
if (Get-Process pyrogenesis -ErrorAction SilentlyContinue) { throw 'Close 0 A.D. before installing the preview.' }
if (-not (Test-Path -LiteralPath $AssetPack -PathType Leaf)) { throw 'WORLD_house_preview_v2.zip not found.' }
$expected = 'CEBEF67E7FBD42F81D4BB4AAC879FE1F93343683F523FAA51253BB1F27BDA369'
if ((Get-FileHash -LiteralPath $AssetPack -Algorithm SHA256).Hash -ne $expected) { throw 'Unexpected preview ZIP SHA-256; no files installed.' }
$parts = @('roof_emerald','plaster_lime','wood_dark_oak','stone_basalt','crystal_aether')
$allowed = @()
foreach ($part in $parts) {
    $allowed += "art/actors/world/house_preview_v2/$part.xml"
    $allowed += "art/meshes/world/world_house_preview_v2_${part}.dae"
    foreach ($suffix in @('base','norm','spec')) {
        $allowed += "art/textures/skins/world/house_preview_v2/${part}_${suffix}.png"
    }
}
$marker = 'simulation/templates/gaia/world_house_preview_v2.xml'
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
    Write-Host 'WORLD house comparison V2 installed (R28-safe UVs; 5 meshes, 15 textures).'
} finally {
    $archive.Dispose()
    if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage -Recurse -Force }
}

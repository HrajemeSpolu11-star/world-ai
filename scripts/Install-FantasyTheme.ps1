# World Fantasy UI. Build a local, reversible skin from the exact installed R28 files.
[CmdletBinding()]
param(
    [string]$EnginePath = (Join-Path $env:LOCALAPPDATA '0 A.D. Empires Ascendant\binaries\system\pyrogenesis.exe'),
    [string]$AssetPack = (Join-Path $env:USERPROFILE 'Downloads\world-fantasy-theme.zip'),
    [switch]$Remove
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$statePath = Join-Path $root '.world-fantasy-theme.json'
$packHash = 'ef25fb8cc60d9a69b59f25334138c609dcfc868b4591453b8eab52b8e3273939'
$revision = 4
$utf8 = New-Object System.Text.UTF8Encoding($false)
$manifest = Get-Content -LiteralPath (Join-Path $root 'mod.json') -Raw | ConvertFrom-Json
if ($manifest.name -ne 'world-ai') { throw 'Unexpected mod identity.' }
if (Get-Process pyrogenesis -ErrorAction SilentlyContinue) { throw 'Close 0 A.D. before applying the theme.' }
$prior = $null
if (Test-Path -LiteralPath $statePath) { $prior = Get-Content -LiteralPath $statePath -Raw | ConvertFrom-Json }
$owned = @{}
if ($prior) {
    foreach ($item in $prior.files) {
        if ($item.path -notmatch '^(gui/(pregame|common|session)/[A-Za-z0-9_./-]+\.(xml|js)|art/textures/ui/world/[a-z_]+\.png)$' -or $item.path.Contains('..')) { throw 'Invalid theme state path.' }
        $owned[$item.path] = $item.sha256
    }
}
foreach ($key in $owned.Keys) {
    $target = Join-Path $root $key
    if ((Test-Path -LiteralPath $target -PathType Leaf) -and (Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash -ne $owned[$key]) {
        throw "Local theme file was manually modified; refusing to overwrite or delete: $key"
    }
}
if ($Remove) {
    foreach ($key in $owned.Keys) {
        $target = Join-Path $root $key
        if (Test-Path -LiteralPath $target -PathType Leaf) { Remove-Item -LiteralPath $target }
    }
    if (Test-Path -LiteralPath $statePath) { Remove-Item -LiteralPath $statePath }
    Write-Host 'World fantasy theme removed; original game UI restored.'
    return
}
if ($prior -and $prior.revision -eq $revision -and $prior.packHash -eq $packHash -and
    @($owned.Keys | Where-Object { -not (Test-Path -LiteralPath (Join-Path $root $_) -PathType Leaf) }).Count -eq 0) {
    Write-Host 'World fantasy theme already installed.'
    return
}
if (-not (Test-Path -LiteralPath $AssetPack -PathType Leaf)) { throw 'Download world-fantasy-theme.zip into Downloads or specify -AssetPack.' }
if ((Get-FileHash -LiteralPath $AssetPack -Algorithm SHA256).Hash -ne $packHash) { throw 'Theme archive SHA-256 mismatch; download the exact supplied package.' }
$engine = (Resolve-Path -LiteralPath $EnginePath).Path
$mods = Join-Path (Split-Path -Parent (Split-Path -Parent $engine)) 'data\mods'
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.Drawing
function Read-Stock([string]$relative) {
    foreach ($layer in @('public','mod')) {
        $dir = Join-Path $mods $layer
        $loose = Join-Path $dir $relative
        if (Test-Path -LiteralPath $loose -PathType Leaf) {
            return [IO.File]::ReadAllText($loose, [Text.Encoding]::UTF8)
        }
        if (-not (Test-Path -LiteralPath $dir -PathType Container)) { continue }
        foreach ($archive in @(Get-ChildItem -LiteralPath $dir -Filter '*.zip' -File)) {
            $zip = [IO.Compression.ZipFile]::OpenRead($archive.FullName)
            try {
                $entry = $zip.GetEntry($relative)
                if (-not $entry) { $entry = $zip.GetEntry("$layer/$relative") }
                if (-not $entry) { continue }
                $reader = [IO.StreamReader]::new($entry.Open(), [Text.Encoding]::UTF8)
                try { return $reader.ReadToEnd() } finally { $reader.Dispose() }
            } finally { $zip.Dispose() }
        }
    }
    throw "Required installed R28 file not found: $relative"
}
$stockManifest = Read-Stock 'mod.json' | ConvertFrom-Json
if ($stockManifest.name -ne '0ad' -or $stockManifest.version -ne '0.28.0') { throw 'This skin targets installed 0 A.D. 0.28.0 only.' }
$stage = Join-Path ([IO.Path]::GetTempPath()) ('world-fantasy-' + [Guid]::NewGuid().ToString('N'))
$backup = Join-Path $stage '_backup'
$null = New-Item -ItemType Directory -Path $stage
$pending = New-Object 'System.Collections.Generic.List[string]'
function Stage-Text([string]$relative,[string]$content) {
    $dest = Join-Path $stage $relative
    $null = [IO.Directory]::CreateDirectory((Split-Path -Parent $dest))
    [IO.File]::WriteAllText($dest,$content,$utf8)
    $pending.Add($relative)
}
function Read-Xml([string]$relative) {
    $doc = New-Object System.Xml.XmlDocument
    $doc.PreserveWhitespace = $true
    $doc.XmlResolver = $null
    $doc.LoadXml((Read-Stock $relative))
    return ,$doc
}
function Stage-Xml([string]$relative,[System.Xml.XmlDocument]$doc) {
    Stage-Text $relative $doc.OuterXml
}
function Set-Sprite([System.Xml.XmlDocument]$doc,[string]$name,[string]$fragment,[switch]$Add,[switch]$Optional) {
    $node = $doc.SelectSingleNode("/sprites/sprite[@name='$name']")
    if (-not $node) {
        if ($Add) {
            $node = $doc.CreateElement('sprite')
            $node.SetAttribute('name',$name)
            [void]$doc.DocumentElement.AppendChild($node)
        } elseif ($Optional) { return } else { throw "Required sprite not found: $name" }
    }
    $node.InnerXml = $fragment
}
function Image-Fragment([string]$asset,[string]$size='0 0 100% 100%') {
    return ('<image texture="world/{0}.png" size="{1}"/>' -f $asset,$size)
}
function Color-Fragment([string]$color,[string]$size='0 0 100% 100%') {
    return ('<image backcolor="{0}" size="{1}"/>' -f $color,$size)
}
function Frame-Fragment([int]$corner=16,[switch]$Transparent,[switch]$Ribbon) {
    $parts = @()
    if (-not $Transparent) {
        $asset = 'panel'; if ($Ribbon) { $asset = 'ribbon' }
        $parts += (Image-Fragment $asset)
    }
    $parts += (Color-Fragment '99 70 30 255' '0 0 100% 2')
    $parts += (Color-Fragment '193 148 63 255' '0 1 100% 2')
    $parts += (Color-Fragment '193 148 63 255' '0 100%-2 100% 100%-1')
    $parts += (Color-Fragment '193 148 63 255' '0 0 2 100%')
    $parts += (Color-Fragment '193 148 63 255' '100%-2 0 100% 100%')
    if ($corner -gt 0) {
        $parts += (Image-Fragment 'corner_tl' "0 0 $corner $corner")
        $parts += (Image-Fragment 'corner_tr' "100%-$corner 0 100% $corner")
        $parts += (Image-Fragment 'corner_bl' "0 100%-$corner $corner 100%")
        $parts += (Image-Fragment 'corner_br' "100%-$corner 100%-$corner 100% 100%")
    }
    return ($parts -join '')
}
function Require-Node([System.Xml.XmlDocument]$doc,[string]$xpath) {
    $node = $doc.SelectSingleNode($xpath)
    if (-not $node) { throw "Required GUI object not found: $xpath" }
    return ,$node
}
function Replace-Once([string]$source,[string]$pattern,[string]$replacement) {
    if ([regex]::Matches($source,$pattern).Count -ne 1) { throw "R28 visual patch anchor mismatch: $pattern" }
    return [regex]::Replace($source,$pattern,$replacement)
}
# R28's texture converter requires each dimension to be a power of two.
# Resample the full canvas, not crop/pad; the GUI sprite rectangle restores the
# intended aspect ratio (including the original background's 1672:941 ratio).
function Get-TextureDimension([int]$value) {
    if ($value -lt 1 -or $value -gt 4096) { throw "Invalid source texture dimension: $value" }
    $result = 1
    while ($result -lt $value) { $result *= 2 }
    return $result
}
function Convert-ThemeImage([System.IO.Compression.ZipArchiveEntry]$entry, [string]$dest) {
    $stream = $entry.Open()
    try {
        # The ZIP entry stream need not support seeking; GDI+ needs a stable stream.
        $memory = [IO.MemoryStream]::new()
        try {
            $stream.CopyTo($memory)
            $memory.Position = 0
            $image = [System.Drawing.Image]::FromStream($memory,$false,$true)
            try {
                $w = Get-TextureDimension $image.Width
                $h = Get-TextureDimension $image.Height
                if ($w -eq $image.Width -and $h -eq $image.Height) {
                    [IO.File]::WriteAllBytes($dest,$memory.ToArray())
                } else {
                    $bitmap = [System.Drawing.Bitmap]::new($w,$h,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
                    try {
                        $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
                        try {
                            $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
                            $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                            $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
                            $attributes = [System.Drawing.Imaging.ImageAttributes]::new()
                            try {
                                $attributes.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)
                                $rect = [System.Drawing.Rectangle]::new(0,0,$w,$h)
                                $graphics.DrawImage($image,$rect,0,0,$image.Width,$image.Height,[System.Drawing.GraphicsUnit]::Pixel,$attributes)
                            } finally { $attributes.Dispose() }
                        } finally { $graphics.Dispose() }
                        $bitmap.Save($dest,[System.Drawing.Imaging.ImageFormat]::Png)
                    } finally { $bitmap.Dispose() }
                    Write-Host ("Texture {0}: {1}x{2} -> {3}x{4}" -f $entry.Name,$image.Width,$image.Height,$w,$h)
                }
            } finally { $image.Dispose() }
        } finally { $memory.Dispose() }
    } finally { $stream.Dispose() }
    # Reopen the output, validate both actual encoded dimensions before staging.
    $check = [System.Drawing.Image]::FromFile($dest)
    try {
        if ($check.Width -ne (Get-TextureDimension $check.Width) -or
            $check.Height -ne (Get-TextureDimension $check.Height)) {
            throw "Non-power-of-two output: $dest"
        }
    } finally { $check.Dispose() }
}
$applied = New-Object 'System.Collections.Generic.List[string]'
try {
    # Extract only 17 exact, whitelisted image entries, never paths provided by the archive.
    $assets = @('background','logo','menu_panel','panel','ribbon','button','button_hover','button_pressed','button_disabled','corner_tl','corner_tr','corner_bl','corner_br','icon_frame','icon_hover','icon_disabled','minimap_ring')
    $zip = [IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $AssetPack).Path)
    try {
        foreach ($asset in $assets) {
            $entry = $zip.GetEntry("$asset.png")
            if (-not $entry -or $entry.Length -lt 67 -or $entry.Length -gt 8000000) { throw "Invalid asset: $asset" }
            $rel = "art/textures/ui/world/$asset.png"
            $dest = Join-Path $stage $rel
            $null = [IO.Directory]::CreateDirectory((Split-Path -Parent $dest))
            Convert-ThemeImage $entry $dest
            $pending.Add($rel)
        }
    } finally { $zip.Dispose() }

    # Pregame: use original menu IDs, translated labels, actions, community links and feedback.
    $rel = 'gui/pregame/sprites.xml'; $doc = Read-Xml $rel
    Set-Sprite $doc 'MainMenuPanel' (Image-Fragment 'menu_panel')
    Set-Sprite $doc 'MainMenuPanelRightBorder' (Color-Fragment '193 148 63 255')
    Set-Sprite $doc 'SubmenuPanel' (Frame-Fragment 22)
    Set-Sprite $doc 'pgUserReportBox' (Frame-Fragment 18)
    Set-Sprite $doc 'WorldFantasyBackground' (Image-Fragment 'background') -Add
    Set-Sprite $doc 'WorldFantasyLogo' (Image-Fragment 'logo') -Add
    Stage-Xml $rel $doc

    $rel = 'gui/pregame/menupanel.xml'; $doc = Read-Xml $rel
    (Require-Node $doc "//object[@name='mainMenu']").SetAttribute('size','12 -2 312 100%+2')
    (Require-Node $doc "//object[@name='mainMenuButtons']").SetAttribute('size','18 146 100%-18 100%-370')
    (Require-Node $doc "//object[@name='submenu']").SetAttribute('size','12 0 312 0%')
    (Require-Node $doc "//object[@name='submenuButtons']").SetAttribute('size','8 4 100%-8 100%-4')
    Stage-Xml $rel $doc

    $rel = 'gui/pregame/ProjectInformation.xml'; $doc = Read-Xml $rel
    (Require-Node $doc "//object[@name='productLogo']").SetAttribute('size','50%-116 3 50%+116 139')
    Stage-Xml $rel $doc
    $rel = 'gui/pregame/ProjectInformation.js'; $source = Read-Stock $rel
    Stage-Text $rel (Replace-Once $source '("sprite"\s*:\s*")0ADLogo(")' '${1}WorldFantasyLogo${2}')

    $rel = 'gui/pregame/BackgroundHandler.js'; $source = Read-Stock $rel
    if ($source -notmatch 'export class BackgroundHandler') { throw 'Unexpected R28 background interface.' }
    $backgroundSource = [IO.File]::ReadAllText((Join-Path $root 'ui/fantasy/BackgroundHandler.js'),$utf8)
    Stage-Text $rel $backgroundSource

    $rel = 'gui/pregame/MainMenuItemHandler.js'; $source = Read-Stock $rel
    $source = Replace-Once $source '(?m)^([ \t]*openSubmenu\(i\)\s*\{)' ('${1}' + [Environment]::NewLine + '        this.mainMenuButtons.children[i].sprite = "StoneButtonFancyGlow";')
    $source = Replace-Once $source '(?m)^([ \t]*closeSubmenu\(\)\s*\{)' ('${1}' + [Environment]::NewLine + '        for (const button of this.mainMenuButtons.children) button.sprite = "StoneButton";')
    $layout = @'
        // Visual sizing only; original menu actions and hotkeys remain intact.
        const panel = this.mainMenu.getComputedSize();
        const available = panel.bottom - panel.top - 146 - 368 - 12;
        this.Margin = 5;
        this.ButtonHeight = Math.max(28, Math.min(40,
            Math.floor(available / Math.max(1, this.menuItems.length)) - this.Margin));
        this.setupMenuButtons(this.mainMenuButtons.children, this.menuItems);
'@
    $source = Replace-Once $source 'this\.setupMenuButtons\(this\.mainMenuButtons\.children, this\.menuItems\);' $layout.TrimStart()
    $source = Replace-Once $source 'const top = this\.mainMenuButtons\.children\[i\]\.getComputedSize\(\)\.top;' @'
const top = Math.max(0, Math.min(
            this.mainMenuButtons.children[i].getComputedSize().top,
            this.mainMenu.getComputedSize().bottom - (this.ButtonHeight + this.Margin) * this.menuItems[i].submenu.length - 6));
'@
    Stage-Text $rel $source

    # Shared control sprites: existing buttons, dialogs, game setup and settings remain functional.
    $rel = 'gui/common/sprites.xml'; $doc = Read-Xml $rel
    foreach ($name in @('StoneButton','BrownButton')) { Set-Sprite $doc $name (Image-Fragment 'button') }
    foreach ($name in @('StoneButtonOver','StoneButtonFancyOver','BrownButtonOver')) { Set-Sprite $doc $name (Image-Fragment 'button_hover') }
    foreach ($name in @('StoneButtonGlow','StoneButtonFancyGlow','BrownButtonPressed')) { Set-Sprite $doc $name (Image-Fragment 'button_pressed') }
    foreach ($name in @('StoneButtonDisabled','BrownButtonDisabled')) { Set-Sprite $doc $name (Image-Fragment 'button_disabled') }
    foreach ($name in @('TranslucentPanelThinBorder','StonePanelThinBorder','BackgroundWhiteBorderBlack')) { Set-Sprite $doc $name (Frame-Fragment 14) -Optional }
    Set-Sprite $doc 'BackgroundTranslucent' (Color-Fragment '13 29 25 230') -Optional
    Stage-Xml $rel $doc

    $rel = 'gui/common/modern/sprites.xml'; $doc = Read-Xml $rel
    Set-Sprite $doc 'ModernDialog' ((Frame-Fragment 24) + (Image-Fragment 'button' '50%-134 -18 50%+134 15'))
    Set-Sprite $doc 'ModernButtonRed' (Image-Fragment 'button')
    Set-Sprite $doc 'ModernButtonRedOver' (Image-Fragment 'button_hover')
    Set-Sprite $doc 'ModernButtonRedDisabled' (Image-Fragment 'button_disabled')
    foreach ($name in @('ModernDarkBoxGold','ModernDarkBoxWhite','ModernDarkBoxGoldDisabled','ModernDarkBoxDisabled')) {
        $node = $doc.SelectSingleNode("/sprites/sprite[@name='$name']")
        if ($node) {
            foreach ($img in @($node.SelectNodes('image[@backcolor]'))) { $img.SetAttribute('backcolor','13 28 24 200') }
        }
    }
    foreach ($name in @('ModernTabHorizontalForeground','ModernTabVerticalForeground','ModernTabHorizontalBackground','ModernTabVerticalBackground')) {
        $node = $doc.SelectSingleNode("/sprites/sprite[@name='$name']")
        if ($node -and $node.SelectSingleNode('image')) {
            $fill = '15 33 28 200'; if ($name.EndsWith('Foreground')) { $fill = '72 85 43 235' }
            $node.SelectSingleNode('image').SetAttribute('backcolor',$fill)
        }
    }
    Set-Sprite $doc 'GrayBackground' (Color-Fragment '16 31 27 250') -Optional
    Stage-Xml $rel $doc

    # Session HUD: retain native control geometry inside independent anchored panels.
    # Preserve semantic stat colors, civ icons, minimap masks, and input handlers.
    $rel = 'gui/session/sprites.xml'; $doc = Read-Xml $rel
    foreach ($name in @('genericPanel','mapPanel','supplementalDetailsPanel','selectionDetailsPanel','unitCommandsPanel')) {
        Set-Sprite $doc $name (Frame-Fragment 24)
    }
    Set-Sprite $doc 'topPanel' ((Frame-Fragment 0 -Ribbon) + (Color-Fragment '55 175 163 230' '0 100%-4 100% 100%-3'))
    Set-Sprite $doc 'queuePanelShader' ((Color-Fragment '10 24 20 85' '4 4 100%-4 100%-4') + (Frame-Fragment 8 -Transparent))
    Set-Sprite $doc 'glassSquareMap' (Frame-Fragment 0 -Transparent)
    Set-Sprite $doc 'iconBorder' (Image-Fragment 'icon_frame')
    Set-Sprite $doc 'snIconPortrait' ((Image-Fragment 'panel') + (Image-Fragment 'icon_frame'))
    Set-Sprite $doc 'snIconPortraitOver' ((Image-Fragment 'panel') + (Image-Fragment 'icon_hover'))
    Set-Sprite $doc 'snIconPortraitDisabled' ((Color-Fragment '24 30 27 255') + (Image-Fragment 'icon_disabled'))
    foreach ($name in @('BackgroundSessionTooltip','BackgroundInformationTooltip')) { Set-Sprite $doc $name (Frame-Fragment 8) -Optional }
    Set-Sprite $doc 'sessionOverlayBackground' (Color-Fragment '9 23 19 210') -Optional
    Stage-Xml $rel $doc

    $rel = 'gui/session/minimap/MiniMap.xml'; $doc = Read-Xml $rel
    (Require-Node $doc "//object[@sprite='stretched:session/minimap_circle_modern.png']").SetAttribute('sprite','stretched:world/minimap_ring.png')
    Stage-Xml $rel $doc

    # Move the existing HUD containers without changing their internal controls.
    . (Join-Path $PSScriptRoot 'Set-FantasyHudLayout.ps1')
    $rel = 'gui/session/session.xml'; $doc = Read-Xml $rel
    Set-WorldHudLayout $doc
    Stage-Xml $rel $doc

    # Validate all destinations before touching the live mod. No original install writes.
    foreach ($key in $pending) {
        $dest = Join-Path $root $key
        if ((Test-Path -LiteralPath $dest) -and -not $owned.ContainsKey($key)) { throw "Unmanaged mod file exists; refusing to overwrite: $key" }
    }
    foreach ($key in $pending) {
        $dest = Join-Path $root $key
        $null = [IO.Directory]::CreateDirectory((Split-Path -Parent $dest))
        if (Test-Path -LiteralPath $dest -PathType Leaf) {
            $copy = Join-Path $backup $key
            $null = [IO.Directory]::CreateDirectory((Split-Path -Parent $copy))
            Copy-Item -LiteralPath $dest -Destination $copy
        }
        $applied.Add($key)
        Copy-Item -LiteralPath (Join-Path $stage $key) -Destination $dest -Force
    }
    $state = [ordered]@{
        revision = $revision
        packHash = $packHash
        files = @($pending | ForEach-Object {
            @{ path = $_; sha256 = (Get-FileHash -LiteralPath (Join-Path $root $_) -Algorithm SHA256).Hash }
        })
    }
    [IO.File]::WriteAllText($statePath,($state | ConvertTo-Json -Depth 5),$utf8)
    Write-Host ("World fantasy theme installed: {0} files; original R28 actions retained." -f $pending.Count)
} catch {
    foreach ($key in $applied) {
        $dest = Join-Path $root $key
        $copy = Join-Path $backup $key
        if (Test-Path -LiteralPath $copy -PathType Leaf) { Copy-Item -LiteralPath $copy -Destination $dest -Force }
        elseif (Test-Path -LiteralPath $dest -PathType Leaf) { Remove-Item -LiteralPath $dest }
    }
    throw
} finally {
    if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage -Recurse -Force }
}

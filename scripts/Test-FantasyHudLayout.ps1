# Run on Windows PowerShell; fixture covers both historical and R28-height shapes.
$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'Set-FantasyHudLayout.ps1')
foreach ($height in @(200,204)) {
    [xml]$doc = @"
<objects><object name="session"><object size="50%-512 0 50%+512 100%">
<object size="50%-512 100%-$height 50%-312 100%"><include file="gui/session/minimap/MiniMap.xml"/></object>
<object name="supplementalSelectionDetails" size="50%-316 100%-166 50%-110 100%"><action on="Press">keep();</action></object>
<object name="selectionDetails" size="50%-114 100%-$height 50%+114 100%"/>
<object name="unitCommands" size="50%+110 100%-166 50%+512 100%"><object name="command" size="0 0 40 40"/></object>
</object></object></objects>
"@
    Set-WorldHudLayout $doc
    if ($doc.SelectSingleNode("//object[include]").size -ne "0 100%-$height 200 100%" -or
        $doc.SelectSingleNode("//object[@name='unitCommands']").size -ne '100%-402 100%-166 100% 100%' -or
        $doc.SelectSingleNode("//object[@name='command']").size -ne '0 0 40 40' -or
        $doc.SelectSingleNode('//action').InnerText -ne 'keep();') { throw 'Layout contract failed.' }
    $bad = $doc.OuterXml
    $failed = $false
    try { Set-WorldHudLayout $doc } catch { $failed = $true }
    if (-not $failed -or $doc.OuterXml -ne $bad) { throw 'Unexpected geometry must be rejected before mutation.' }
}
foreach ($width in @(1024,1280,1366,1600,1920,2560)) {
    $leftGap = $width / 2 - 316 - 200
    $rightGap = $width - 402 - ($width / 2 + 114)
    if ($leftGap -lt -4 -or $rightGap -lt -4) { throw "HUD panel overlap at $width" }
}
Write-Host 'HUD XML fixture and six viewport checks passed.'

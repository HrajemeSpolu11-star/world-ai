# Pure XML layout transform; no game commands, callbacks or stock file writes.
function Set-WorldHudLayout([System.Xml.XmlDocument]$Doc) {
    $map = @($Doc.SelectNodes("//object[include[@file='gui/session/minimap/MiniMap.xml']]"))
    $extra = @($Doc.SelectNodes("//object[@name='supplementalSelectionDetails']"))
    $selection = @($Doc.SelectNodes("//object[@name='selectionDetails']"))
    $commands = @($Doc.SelectNodes("//object[@name='unitCommands']"))
    if ($map.Count -ne 1 -or $extra.Count -ne 1 -or $selection.Count -ne 1 -or $commands.Count -ne 1) {
        throw 'Unexpected R28 HUD object topology.'
    }
    $hostNode = $map[0].ParentNode
    if ($hostNode -ne $extra[0].ParentNode -or $hostNode -ne $selection[0].ParentNode -or $hostNode -ne $commands[0].ParentNode) {
        throw 'Unexpected R28 HUD parent topology.'
    }
    # Preserve native panel dimensions, vertical positions and intentional
    # four-pixel overlaps at the supported minimum logical width (1024).
    # Larger viewports gain separation, not scaled or stretched controls.
    $hostSize = $hostNode.GetAttribute('size')
    $mapSize = $map[0].GetAttribute('size')
    $commandSize = $commands[0].GetAttribute('size')
    if ($hostSize -ne '50%-512 0 50%+512 100%' -or
        $mapSize -notmatch '^50%-512 (100%-\d+) 50%-312 100%$' -or
        $commandSize -notmatch '^50%\+110 (100%-\d+) 50%\+512 100%$') {
        throw 'Unexpected R28 HUD geometry; refusing to move unknown layout.'
    }
    $mapTop = ($mapSize -split ' ')[1]
    $commandTop = ($commandSize -split ' ')[1]
    if ($extra[0].GetAttribute('size') -notmatch '^50%-316 100%-\d+ 50%-110 100%$' -or
        $selection[0].GetAttribute('size') -notmatch '^50%-114 100%-\d+ 50%\+114 100%$') {
        throw 'Unexpected R28 selection geometry.'
    }
    # Supported viewports are >=1024 logical units. All descendants retain
    # their original sizes; smaller logical viewports need separate validation.
    $hostNode.SetAttribute('size','0 0 100% 100%')
    $map[0].SetAttribute('size',"0 $mapTop 200 100%")
    $commands[0].SetAttribute('size',"100%-402 $commandTop 100% 100%")
}

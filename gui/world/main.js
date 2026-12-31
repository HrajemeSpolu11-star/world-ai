function init()
{
    initMusic();
    global.music.setState(global.music.states.MENU);
    // Installed fantasy art is optional; the independent menu works without the ZIP.
    if (typeof Engine.FileExists === "function" && Engine.FileExists("art/textures/ui/world/background.png"))
        Engine.GetGUIObjectByName("worldBackground").sprite = "stretched:world/background.png";
    if (typeof Engine.FileExists === "function" && Engine.FileExists("art/textures/ui/world/logo.png"))
    {
        const logo = Engine.GetGUIObjectByName("worldLogo");
        logo.sprite = "stretched:world/logo.png";
        logo.hidden = false;
        Engine.GetGUIObjectByName("worldTitle").hidden = true;
    }
    const button = name => Engine.GetGUIObjectByName(name);
    let busy = false;
    const update = () => { button("worldContinue").enabled = !!worldCurrentSaves().length; };
    const load = id => {
        if (!worldCurrentSaves().some(game => game.id === id))
            return;
        const m = Engine.StartSavedGame(id);
        if (!m)
        {
            messageBox(400,200,translate("Could not load saved game."),translate("Error"));
            return;
        }
        Engine.SwitchGuiPage("page_loading.xml",{
            attribs:m.initAttributes,
            playerAssignments:{local:{player:m.playerID,name:m.initAttributes.settings.PlayerData[m.playerID]?.Name ?? singleplayerName()}},
            savedGUIData:m.gui
        });
    };
    button("worldNew").onPress = () => {
        if (busy) return;
        busy = true;
        Engine.SwitchGuiPage("page_autostart.xml",{
            attribs:worldNewAttributes(),
            playerAssignments:{local:{player:1,name:singleplayerName()}},
            storeReplay:true
        });
    };
    button("worldContinue").onPress = () => {
        if (busy) return;
        const latest = worldCurrentSaves()[0];
        if (latest) load(latest.id);
    };
    button("worldLoad").onPress = async () => {
        if (busy) return;
        busy = true;
        try {
            const id = await Engine.OpenChildPage("page_world_saves.xml");
            if (id) load(id);
        } finally { busy = false; update(); }
    };
    button("worldSettings").onPress = async () => {
        if (busy) return;
        busy = true;
        try {
            const selected = await Engine.OpenChildPage("page_world_settings.xml");
            if (selected === "options") fireConfigChangeHandlers(await Engine.OpenChildPage("page_options.xml"));
            else if (selected === "hotkeys") await Engine.OpenChildPage("hotkeys/page_hotkeys.xml");
            else if (selected === "language") await Engine.OpenChildPage("page_locale.xml");
        } finally { busy = false; update(); }
    };
    return new Promise(close => {
        button("worldExit").onPress = async () => {
            if (busy) return;
            busy = true;
            try {
                if (await messageBox(400,200,translate("Quit WORLD?"),translate("Confirmation"),[translate("No"),translate("Yes")]) === 1)
                    close();
            } finally { busy = false; }
        };
        update();
    });
}

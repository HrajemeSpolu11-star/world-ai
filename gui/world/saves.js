function init(data)
{
    const saving = !!data?.savedGameData;
    const games = worldCurrentSaves();
    const get = name => Engine.GetGUIObjectByName(name);
    const list = get("worldSavesList");
    const confirm = get("worldSaveConfirm");
    const description = get("worldSaveDescription");
    get("worldSavesTitle").caption = translate(saving ? "Save Game" : "Load Game");
    confirm.caption = translate(saving ? "Save" : "Load");
    description.hidden = !saving;
    description.caption = "";
    list.list = games.map(g => Engine.FormatMillisecondsIntoDateStringLocal(g.metadata.time*1000,translate("yyyy-MM-dd HH:mm:ss"))+"  "+escapeText(g.metadata.description||"WORLD"));
    list.list_data = games.map(g=>g.id);
    list.selected = -1;
    get("worldSavesEmpty").hidden = !!games.length || saving;
    confirm.enabled = saving;
    return new Promise(close => {
        get("worldSaveCancel").onPress = () => close();
        list.onSelectionChange = () => { confirm.enabled = saving || list.selected >= 0; };
        confirm.onPress = () => {
            if (saving)
            {
                // Always create a new save. No accidental overwrite of an older world.
                const state = Engine.GuiInterfaceCall("GetSimulationState");
                const gui = {...data.savedGameData,timeElapsed:state.timeElapsed,states:state.players.map(p=>p.state)};
                Engine.SaveGamePrefix("world",description.caption || "WORLD",gui);
                close();
            }
            else if (list.selected >= 0)
                close(list.list_data[list.selected]);
        };
        list.onMouseLeftDoubleClickItem = () => { if (!saving && confirm.enabled) confirm.onPress(); };
    });
}

// Loaded after native session scripts. Presentation-only policy, no simulation changes.
function worldSoloSession(){return g_InitAttributes?.map==="maps/random/world_green_valley"&&!g_IsNetworked&&!g_IsReplay;}
const worldOriginalInit = init;
const worldOriginalMenuHandlers = Menu.prototype.getHandlerNames;
const worldOriginalSave = MenuButtons.prototype.Save.prototype.onPress;
const worldOriginalExit = MenuButtons.prototype.Exit.prototype.onPress;
Menu.prototype.getHandlerNames = function(){
    return worldSoloSession()?["Pause","Save","Summary","Options","Hotkeys","Exit"]:worldOriginalMenuHandlers.call(this);
};
MenuButtons.prototype.Save.prototype.onPress = async function(){
    if(!worldSoloSession())return worldOriginalSave.call(this);
    closeOpenDialogs();
    this.pauseControl.implicitPause();
    try { await Engine.OpenChildPage("page_world_saves.xml",{savedGameData:getSavedGameData()}); }
    finally { resumeGame(); }
};
MenuButtons.prototype.Exit.prototype.onPress = async function(){
    if(!worldSoloSession())return worldOriginalExit.call(this);
    closeOpenDialogs();
    this.pauseControl.implicitPause();
    if(await messageBox(450,200,translate("Return to the WORLD main menu? Save your progress first."),translate("Confirmation"),[translate("No"),translate("Yes")])===1)
        endGame(false);
    else resumeGame();
};
for(const [klass,method] of [[MatchSettingsDialog,"toggle"],[Chat,"openPage"]]){
    const original=klass.prototype[method];
    klass.prototype[method]=function(...args){if(!worldSoloSession())return original.apply(this,args);};
}
function worldApplySessionPresentation(){
    if(!worldSoloSession())return;
    worldUpdateAgeLabel();
    worldUpdateDaylight();
    for(const name of ["buildLabel","viewPlayer","observerText","optionFollowPlayer","matchSettingsButton","flareButton","chatPanel"]){
        const obj=Engine.GetGUIObjectByName(name);
        if(obj)obj.hidden=true;
    }
}
init=function(...args){
    const result=worldOriginalInit.apply(this,args);
    if(worldSoloSession()){
        registerSimulationUpdateHandler(worldApplySessionPresentation);
        g_PlayerViewControl.registerViewedPlayerChangeHandler(worldApplySessionPresentation);
        worldApplySessionPresentation();
    }
    return result;
};

// WORLD presentation contracts. Shared by pregame, saves and session.
function worldIsSave(game, info){
    const m=game?.metadata,a=m?.initAttributes,p=a?.settings?.PlayerData;
    return !!(typeof game?.id==="string"&&game.id&&a?.map==="maps/random/world_green_valley"&&a.mapType==="random"&&
        !a.campaignData&&Array.isArray(p)&&p.length===2&&!p[1]?.AI&&
        Array.isArray(a.settings.VictoryConditions)&&a.settings.VictoryConditions.length===0&&
        Array.isArray(a.settings.TriggerScripts)&&a.settings.TriggerScripts.includes("random/world_green_valley_triggers.js")&&
        m.playerID===1&&m.engine_serialization_version&&m.engine_serialization_version===info.engine_serialization_version&&
        Array.isArray(m.mods)&&hasSameMods(m.mods,info.mods));
}
function worldSaveList(games, info){
    return games.filter(g=>worldIsSave(g,info)).sort((a,b)=>(Number(b.metadata.time)||0)-(Number(a.metadata.time)||0)||(a.id<b.id?-1:a.id>b.id?1:0));
}
function worldNewAttributes(){
    return {mapType:"random",map:"maps/random/world_green_valley",settings:{
        PlayerData:[{Civ:"athen",AI:false}],Size:192,Seed:"random",AISeed:"random",StartingResources:0,
        VictoryConditions:[],CheatsEnabled:false,ExploreMap:false,RevealMap:false,AllyView:false,Nomad:false,
        TriggerScripts:["random/world_green_valley_triggers.js"]}};
}
function worldCurrentSaves(){ return worldSaveList(Engine.GetSavedGames(),Engine.GetEngineInfo()); }

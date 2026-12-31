function init(){return new Promise(close=>{for(const id of ["options","hotkeys","language","back"])Engine.GetGUIObjectByName("worldSetting_"+id).onPress=()=>close(id==="back"?undefined:id);});}

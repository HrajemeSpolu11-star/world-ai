// Filter presentation only: keep native mapping and conflict detection intact.
function worldVisibleHotkey(key){
    return ["civinfo","structree","session.gui.diplomacy.toggle","session.gui.trade.toggle"].includes(key) || /^(session\.queueunit\.|selection\.group\.|session\.formation\.)/.test(key) || /^(camera\.(reset|follow|togglebirdseyeview|zoom\.|rotate\.|pan|left|right|up|down|scroll\.speed\.)|text\.|tab\.|item\.)/.test(key) ||
        ["cancel","confirm","pause","screenshot","bigscreenshot","togglefullscreen","copy","paste","cut","mousegrabtoggle","exit","session.gui.toggle","session.gui.menu.toggle","session.showstatusbars","fps.toggle","realtime.toggle","timeelapsedcounter.toggle","silhouettes","session.move","session.attack","session.garrison","session.unload","session.stop","session.backtowork","session.repair","session.queue","session.rotate.cw","session.rotate.ccw","session.snaptoedges","selection.cancel","selection.add","selection.remove","selection.idleunit"].includes(key);
}
const worldNativeHotkeyData=HotkeysPage.prototype.setupHotkeyData;
HotkeysPage.prototype.setupHotkeyData=function(){
    worldNativeHotkeyData.call(this);
    for(const category of Object.keys(this.categories)){
        this.categories[category].hotkeys=this.categories[category].hotkeys.filter(worldVisibleHotkey);
        if(!this.categories[category].hotkeys.length)delete this.categories[category];
    }
};

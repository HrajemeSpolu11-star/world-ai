"use strict";
const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
const code=fs.readFileSync(path.join(root,"gui/world/common.js"),"utf8");
const api=vm.runInNewContext(code+"\n({worldIsSave,worldSaveList,worldNewAttributes})",{hasSameMods:(a,b)=>JSON.stringify(a)===JSON.stringify(b)});
const info={engine_serialization_version:28,mods:[{name:"world-ai"}]};
const save=(id,time)=>({id,metadata:{time,playerID:1,engine_serialization_version:28,mods:info.mods,initAttributes:{map:"maps/random/world_green_valley",mapType:"random",settings:{PlayerData:[{},{}],VictoryConditions:[],TriggerScripts:["random/world_green_valley_triggers.js"]}}}});
assert(api.worldIsSave(save("a",1),info));assert.equal(api.worldSaveList([save("a",1),save("b",2)],info)[0].id,"b");
for(const mutate of [x=>x.metadata.initAttributes.map="maps/random/mainland",x=>x.metadata.initAttributes.settings.PlayerData.push({}),x=>x.metadata.initAttributes.settings.PlayerData[1].AI="petra",x=>x.metadata.initAttributes.settings.VictoryConditions=["conquest"],x=>x.metadata.engine_serialization_version=27,x=>x.metadata.mods=[],x=>x.metadata.playerID=2,x=>x.metadata.initAttributes.campaignData={},x=>x.metadata.initAttributes.settings.TriggerScripts=[]]){const x=save("x",3);mutate(x);assert(!api.worldIsSave(x,info));}
const n=api.worldNewAttributes();assert.equal(n.settings.PlayerData.length,1);assert.equal(n.settings.PlayerData[0].AI,false);assert.equal(n.settings.VictoryConditions.length,0);assert.equal(n.settings.StartingResources,0);assert.equal(n.settings.CheatsEnabled,false);assert.equal(n.settings.TriggerScripts.length,1);
const hotkey=vm.runInNewContext(fs.readFileSync(path.join(root,"gui/world/hotkey-policy.js"),"utf8")+"\nworldVisibleHotkey",{HotkeysPage:function(){}});
for(const key of ["camera.follow","camera.zoom.in","pause","session.move","session.rotate.cw","session.gui.menu.toggle"])assert(hotkey(key));
for(const key of ["lobby","chat","civinfo","structree","session.gui.diplomacy.toggle","session.queueunit.1","gamesetup.mapbrowser.open","selection.group.save.1"])assert(!hotkey(key));
console.log("WORLD presentation: 31 checks passed.");

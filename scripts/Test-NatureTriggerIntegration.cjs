"use strict";
// Reproduce R28 ScriptInterface::LoadScript: each script is a separate strict function,
// sharing only the engine-provided bindings and the Trigger prototype, never local variables.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.join(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
const config=JSON.parse(read("simulation/data/world/ecology.json")),living=JSON.parse(read("simulation/data/world/living-nature.json"));
const map=JSON.parse(read("maps/random/world_green_valley.json"));
let checks=0;const eq=(a,b)=>{assert.deepEqual(a,b);++checks;},ok=(a,m)=>{assert.ok(a,m);++checks;};
function Trigger(){}
const trigger=new Trigger(),registrations=[],entities=new Map(),notices=[];
let now=0,next=100;
const add=(name,owner=0,hp=25)=>{const id=next++;entities.set(id,{name,owner,hp,x:100+id*20,z:100,live:true});return id;};
trigger.RegisterTrigger=(event,method,data)=>registrations.push({event,method,data});
const system={Trigger:trigger,Timer:{GetTime:()=>now},TemplateManager:{GetCurrentTemplateName:id=>entities.get(id)?.name},RangeManager:{GetEntitiesByPlayer:p=>[...entities].filter(([,e])=>e.owner===p&&e.live).map(([id])=>id),ExecuteQueryAroundPos:(pos,min,max,owners,component)=>component==="Health"?[...entities].filter(([,e])=>e.name===living.deer.template&&e.hp>0).map(([id])=>id):[]},TerritoryManager:{GetOwner:()=>0},PlayerManager:{GetNumPlayers:()=>3},GuiInterface:{PushNotification:n=>notices.push(n)}};
const Engine={ReadJSONFile:p=>JSON.parse(read(p)),AddEntity:name=>add(name,-1),DestroyEntity:id=>entities.delete(id),QueryInterface:(id,i)=>{
 if(id===0)return system[i];
 const e=entities.get(id);if(!e)return null;
 return {Position:{IsInWorld:()=>e.live,GetPosition2D:()=>({x:e.x,y:e.z}),JumpTo:(x,z)=>Object.assign(e,{x,z}),MoveOutOfWorld:()=>e.live=false},Ownership:{GetOwner:()=>e.owner,SetOwner:p=>e.owner=p},Obstruction:{CheckFoundation:()=>"success"},Health:{GetHitpoints:()=>e.hp}}[i]||null;
}};
const globals={Engine,Trigger,SYSTEM_ENTITY:0,INVALID_ENTITY:0,ChangeEntityTemplate:(id,name)=>{const e=entities.get(id);if(!e)return 0;const n=add(name,e.owner,e.hp);Object.assign(entities.get(n),{x:e.x,z:e.z});entities.delete(id);return n;}};
for(const name of ["Trigger","Timer","TemplateManager","RangeManager","TerritoryManager","PlayerManager","GuiInterface","Position","Ownership","Obstruction","Health","ResourceSupply"])globals["IID_"+name]=name;
for(const script of map.settings.TriggerScripts)
 new Function(...Object.keys(globals),'"use strict";\n'+read("maps/"+script))(...Object.values(globals));
eq(registrations.length,6);
const oak=config.trees.oak,pine=config.trees.pine,apple=config.trees.apple;
const seed=add(oak.seed),cache=add(pine.cache),grass=add("gaia/plant/world_grass_arcane_young");
add("gaia/plant/world_grass_forest_adult");add(oak.adult);add(pine.adult);add(apple.adult);add(Object.keys(config.berries)[0]);add(living.deer.template);add(living.deer.template);
function fire(event,data){for(const r of registrations.filter(r=>r.event===event&&r.data.enabled))trigger[r.method](data);}
fire("OnInitGame");
eq(trigger.worldGrowthQueue.length,2);
eq(trigger.worldEcology.caches[cache].species,"pine");
eq(trigger.worldLivingNature.deerBaseline,2);
eq(Object.keys(trigger.worldLivingNature.grass).length,1);
eq(trigger.WorldEcologyName(seed),oak.seed);
ok(trigger.WorldEcologyLive(seed,oak.seed,0));
eq(trigger.WorldGrowthGetProfile(oak.seed).ms,60000);
fire("OnTreasureCollected",{player:1,treasure:cache});
Engine.DestroyEntity(cache);
eq(trigger.worldEcology.stock[1].pine,1);
const planting=add(pine.planting,1);
fire("OnStructureBuilt",{building:planting});
now=5000;fire("OnInterval");
eq(trigger.worldEcology.stock[1].pine,0);
ok(!entities.has(planting));
ok(trigger.worldGrowthQueue.some(x=>x.name===pine.seed));
for(now=10000;now<=900000;now+=5000)fire("OnInterval");
ok(!entities.has(seed),"initial oak advanced");
ok(!entities.has(grass),"initial grass advanced");
ok(Object.keys(trigger.worldLivingNature.grass).length>0,"grass matured and recycled");
ok([...entities.values()].some(e=>e.name===oak.adult),"adult oak exists");
ok([...entities.values()].filter(e=>e.name===living.deer.template).length>2,"deer reproduced");
ok(trigger.worldEcology.spreadSerial>0,"ecology spread ran");
ok(trigger.worldGrowthQueue.every(x=>typeof trigger.WorldGrowthGetProfile(x.name)==="object"),"all queued templates have profiles");
const prior=trigger.worldEcology;fire("OnInitGame");eq(trigger.worldEcology,prior);
console.log("WORLD R28 isolated trigger integration: "+checks+" checks passed.");

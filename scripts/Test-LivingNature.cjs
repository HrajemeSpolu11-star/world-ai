"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const root=path.join(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8"),config=JSON.parse(read("simulation/data/world/living-nature.json")),growth=JSON.parse(read("simulation/data/world/tree-growth.json"));
let checks=0;const eq=(a,b)=>{assert.deepEqual(a,b);++checks;},ok=a=>{assert.ok(a);++checks;};
function Trigger(){};const trigger=new Trigger(),entities=new Map();let next=1;const add=(name,hp=25)=>{const id=next++;entities.set(id,{name,hp});return id;};
const name=id=>entities.get(id)?.name,live=(id,n,owner)=>owner===0&&name(id)===n;
trigger.WorldEcologyName=name;trigger.WorldEcologyLive=live;trigger.WorldGrowthGetProfile=n=>growth.profiles[n];
const Engine={ReadJSONFile:()=>config,QueryInterface:(id,i)=>id===0?{ExecuteQueryAroundPos:()=>[...entities.keys()]}:i==="Health"?{GetHitpoints:()=>entities.get(id)?.hp}:i==="Position"?{GetPosition2D:()=>({x:10,y:10})}:null};
const context={Engine,Trigger,SYSTEM_ENTITY:0,INVALID_ENTITY:0,IID_RangeManager:"RangeManager",IID_Health:"Health",IID_Position:"Position",WorldEcologyName:name,WorldEcologyLive:live,g_WorldGrowthProfiles:growth.profiles,ChangeEntityTemplate:(id,n)=>{if(!entities.has(id))return 0;entities.delete(id);return add(n);}};
vm.createContext(context);vm.runInContext(read("maps/random/world_living_nature_triggers.js"),context);
trigger.worldGrowthQueue=[];trigger.WorldEcologyQueueGrowth=(id,n,t)=>trigger.worldGrowthQueue.push({id,name:n,due:t+growth.profiles[n].ms});trigger.WorldEcologySpawn=(parent,n)=>add(n);
for(const s of config.grass.species){const base="gaia/plant/world_grass_"+s;add(base+"_adult");eq(growth.profiles[base+"_young"].next,base+"_adult");ok(read("simulation/templates/"+base+"_young.xml").includes("grass_living_young.xml"));ok(read("simulation/templates/"+base+"_adult.xml").includes("grass_"+s+".xml"));}
const d1=add(config.deer.template),d2=add(config.deer.template);trigger.WorldLivingNatureInit([...entities.keys()],0);eq(trigger.worldLivingNature.deerBaseline,2);eq(Object.keys(trigger.worldLivingNature.grass).length,10);
function survey(t){const ids=[...entities.keys()];trigger.WorldLivingNatureSurvey(ids,ids.map(name),t);}
survey(60000);eq(trigger.worldGrowthQueue.length,1);survey(120000);eq([...entities.values()].filter(e=>e.name===config.deer.template).length,3);entities.get(d1).hp=0;entities.get(d2).hp=0;survey(240000);eq([...entities.values()].filter(e=>e.name===config.deer.template).length,3);
const id=+Object.keys(trigger.worldLivingNature.grass)[0],due=trigger.worldLivingNature.grass[id].due;trigger.WorldLivingGrassAge(due);eq(entities.has(id),false);ok(trigger.worldGrowthQueue.some(e=>e.name.endsWith("_young")));
for(let i=0;i<config.grass.max;i++)add("gaia/plant/world_grass_fine_low_young");const before=entities.size;trigger.WorldLivingGrassSpread([...entities.keys()],[...entities.values()].map(e=>e.name),999999);eq(entities.size,before);
console.log("WORLD living nature: "+checks+" fixture checks passed.");

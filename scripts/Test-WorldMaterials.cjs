"use strict";
const WorldMaterials=require("../simulation/helpers/WorldMaterials.js");
const catalog=require("../simulation/data/world/materials.json");
function runTests(api){
 let n=0;const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("Expected "+JSON.stringify(b)+" got "+JSON.stringify(a));n++};const rejects=fn=>{let ok=false;try{fn()}catch(e){ok=true}eq(ok,true)};
 const oak=api.harvest("gaia/tree/world_oak_dense",3,"tree:17"),pine=api.harvest("gaia/tree/world_pine_light",5,"tree:18");
 eq(oak.grams,3000);eq(pine.grams,3000);eq(api.inspect(oak).strength,85);eq(api.inspect(pine).strength,55);eq(api.inspect(oak).quality,75);
 const saw=api.craft("saw_plank",[oak]);eq(saw.output.grams,1700);eq(saw.waste.grams,300);eq(saw.remainders[0].grams,1000);eq(saw.output.composition[0].origin,"tree:17");eq(oak.grams,3000);
 const handle=api.craft("carve_handle",[saw.output]);eq(handle.output.grams,400);eq(handle.waste.grams,100);
 const iron=api.batch("ingot",[{material:"iron",origin:"fixture:iron",grams:1000,quality:80}]);
 const axe=api.craft("forge_axe",[handle.output,iron]);eq(axe.output.grams,1400);eq(axe.output.composition.length,2);eq(axe.waste,null);eq(api.inspect(axe.output).quality,79);
 rejects(()=>api.craft("forge_axe",[handle.output,pine]));rejects(()=>api.craft("saw_plank",[api.harvest("gaia/tree/pine",1,"small")]));rejects(()=>api.harvest("unknown",1,"x"));rejects(()=>api.harvest("gaia/tree/oak",-1,"x"));
 eq(api.recipesFor(oak),[{recipe:"saw_plank",slot:0,requiredGrams:2000,enough:true}]);
 const mix=api.batch("log",[...oak.composition,...pine.composition]);eq(mix.grams,6000);eq(api.inspect(mix).strength,70);
 for(let i=1;i<=200;i++){const split=api.split(mix,i);eq(split.taken.grams+split.remainder.grams,6000);eq(split.taken.grams,i);for(const original of mix.composition){const sum=[...split.taken.composition,...split.remainder.composition].filter(p=>p.origin===original.origin).reduce((a,p)=>a+p.grams,0);eq(sum,original.grams)}}
 const fruit=api.harvest("gaia/fruit/world_apple_fertile",4,"tree:20");const juice=api.craft("press_juice",[fruit]);eq(juice.output.grams,700);eq(juice.waste.grams,300);
 return n;
}
console.log("Material assertions:",runTests(WorldMaterials(catalog)));

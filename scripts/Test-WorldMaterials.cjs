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

function runExtensionTests(WorldMaterials,catalog,legacy){
    let n=0;
    const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("Expected "+JSON.stringify(b)+" got "+JSON.stringify(a));n++};
    const reject=fn=>{let failed=false;try{fn()}catch(e){failed=true}eq(failed,true)};
    const copy=()=>JSON.parse(JSON.stringify(catalog));
    const api=WorldMaterials(catalog);
    const oak=api.harvest("gaia/tree/oak",2,"oak:1"),pine=api.harvest("gaia/tree/pine",4,"pine:1");
    eq(api.inspect(oak).moisture,15);eq(api.inspect(pine).moisture,25);
    eq(api.inspect(api.batch("ingot",[{material:"iron",origin:"iron:1",quality:80,grams:1000}])).moisture,0);
    const newer=copy();
    newer.propertyDefinitions.arcane_conductivity={min:0,max:100,default:7,unit:"score",aggregation:"massWeighted"};
    newer.materials.oak.properties.arcane_conductivity=60;
    const extended=WorldMaterials(newer);
    eq(extended.inspect(oak).arcane_conductivity,60);eq(extended.inspect(pine).arcane_conductivity,7);
    eq(extended.inspect(oak).strength,85);eq(extended.inspect(extended.craft("saw_plank",[oak]).output).arcane_conductivity,60);
    eq(WorldMaterials(legacy).inspect(oak).strength,85);
    const constrained=copy();constrained.recipes.saw_plank.inputs[0].requirements={strength:{min:70},moisture:{max:20}};
    const constrainedAPI=WorldMaterials(constrained);
    eq(constrainedAPI.craft("saw_plank",[oak]).output.grams,1700);reject(()=>constrainedAPI.craft("saw_plank",[pine]));
    eq(constrainedAPI.recipesFor(pine),[]);eq(constrainedAPI.recipesFor(oak)[0].enough,true);
    for(const mutate of [
        c=>c.materials.oak.properties.moisture=101,
        c=>c.materials.oak.properties.nonexistent=3,
        c=>c.propertyDefinitions.quality={min:0,max:100,default:0,unit:"score",aggregation:"massWeighted"},
        c=>c.propertyDefinitions.moisture.default=200,
        c=>c.propertyDefinitions.moisture.aggregation="random",
        c=>c.recipes.saw_plank.inputs[0].requirements={missing:{min:1}},
        c=>c.recipes.saw_plank.inputs[0].requirements={strength:{min:90,max:10}},
        c=>c.materials.oak.properties.hardness=75]){
        const bad=copy();mutate(bad);reject(()=>WorldMaterials(bad));
    }
    return n;
}
const legacyCatalog=JSON.parse(JSON.stringify(catalog));
delete legacyCatalog.propertyDefinitions;
for(const m of Object.values(legacyCatalog.materials))delete m.properties;
console.log("Material extension assertions:",runExtensionTests(WorldMaterials,catalog,legacyCatalog));
console.log("Legacy material assertions:",runTests(WorldMaterials(legacyCatalog)));

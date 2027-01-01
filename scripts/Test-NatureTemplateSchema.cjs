"use strict";
// Targeted regression guard for pinned R28 Identity.js and CCmpObstruction.cpp.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.join(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
const config=JSON.parse(read("simulation/data/world/living-nature.json"));
const ecology=JSON.parse(read("simulation/data/world/ecology.json"));
let checks=0;
function check(value,message){assert.ok(value,message);++checks;}
function obstruction(xml,name){
 const shapes=[...xml.matchAll(/<Static\b([^>]*)\/?\s*>/g)];
 check(shapes.length===1,name+": static obstruction required");
 for(const shape of shapes)for(const axis of ["width","depth"]){
  const n=shape[1].match(new RegExp(axis+'="([^"]+)"'));
  check(n&&Number.isFinite(Number(n[1]))&&Number(n[1])>=1.5,name+": "+axis+" below native minimum");
 }
 for(const flag of ["BlockMovement","BlockPathfinding","BlockFoundation","BlockConstruction"])
  check(xml.includes("<"+flag+">false</"+flag+">"),name+": "+flag+" must remain false");
}
for(const species of config.grass.species)for(const stage of ["young","adult"]){
 const name="gaia/plant/world_grass_"+species+"_"+stage,xml=read("simulation/templates/"+name+".xml");
 check(/<Identity>[\s\S]*?<Icon>[^<]+<\/Icon>[\s\S]*?<\/Identity>/.test(xml),name+": required Identity/Icon missing");
 check(xml.includes("grass_"+(stage==="young"?"living_young":species)+".xml"),name+": actor reference");
 obstruction(xml,name);
}
for(const profile of Object.values(ecology.trees)){
 const name=profile.cache,xml=read("simulation/templates/"+name+".xml");
 check(xml.includes('parent="template_gaia_treasure"'),name+": inherited native treasure icon");
 obstruction(xml,name);
}
console.log("WORLD R28 nature schema guard: "+checks+" checks passed.");

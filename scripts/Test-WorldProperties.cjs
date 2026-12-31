"use strict";
const assert=require("node:assert/strict"), fs=require("node:fs"), path=require("node:path");
const {compileProfiles}=require("./Compile-WorldProperties.cjs");
const c=require("../simulation/data/world/properties.json");
const r=compileProfiles(c);
assert.equal(r.results.world_oak_dense.capacity,240);assert.equal(r.results.world_oak_dense.workers,6);
assert.equal(r.results.world_pine_light.capacity,160);assert.equal(r.results.world_pine_light.workers,10);
assert.equal(r.results.world_apple_fertile.capacity,450);assert.equal(r.results.world_apple_fertile.regrowth,2);
for(const change of [x=>x.profiles.world_oak_dense.traits.push("light_wood"),x=>x.profiles.world_oak_dense.traits.push("fertile"),x=>x.profiles.world_pine_light.traits.push("open_access"),x=>x.profiles.world_oak_dense.traits.push("unknown"),x=>x.traits.light_wood.add=-200,x=>x.bases.oak.template="../other",x=>x.traits.dense_wood.field="Attack/Damage"]){const copy=JSON.parse(JSON.stringify(c));change(copy);assert.throws(()=>compileProfiles(copy));}
assert.ok(r.files["simulation/templates/gaia/tree/world_oak_dense.xml"].includes('parent="world/traits/tight_access|world/traits/dense_wood|gaia/tree/oak"'));
for(const [rel,content] of Object.entries(r.files))assert.equal(fs.readFileSync(path.join(__dirname,"..",rel),"utf8"),content);
console.log("WORLD property compiler fixtures and generated XML passed.");

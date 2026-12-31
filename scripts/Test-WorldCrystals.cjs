"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
const a=JSON.parse(read("docs/atlas/crystal-assets.json")),lib=read("maps/random/world_vegetation/crystals.js");
const plan=vm.runInNewContext(lib+"\nworldCrystalPlan"),ids=a.colors.map(p=>p.id);
for(let size=64;size<=512;size+=16){const p=plan(size,ids);assert.equal(p.length,12);assert(p.every(v=>v.groups>=1));assert(p.reduce((n,v)=>n+v.groups,0)<=90);}
assert.equal(plan(192,ids).reduce((n,v)=>n+v.groups,0),48);
for(const [id,s] of Object.entries(a.stats)){const mesh=read("art/meshes/world/"+id+".dae"),actor=read("art/actors/world/"+id+".xml");assert(mesh.includes('<triangles count="'+s.triangles+'"'));assert(actor.includes("world/"+id+".dae"));assert(actor.includes("world_crystal_glow.xml"));assert(s.height>=3.9&&s.triangles===(s.shards===1?24:120));}
for(const form of ["base","spec"]){const b=fs.readFileSync(path.join(root,"art/textures/skins/world/crystal_standalone_"+form+".dds"));assert.equal(b.readUInt32LE(0),0x20534444);assert.equal(b.readUInt32LE(84),0x35545844);assert.equal(b.readUInt32LE(28),9);assert.equal(b.length,87536);if(form==="spec")for(let i=128;i<b.length;i+=16){assert.equal(b[i],0);assert.equal(b[i+1],0);}}
assert(read("maps/random/world_green_valley.js").includes("placeWorldCrystals("));console.log("WORLD crystal asset and placement contract passed.");

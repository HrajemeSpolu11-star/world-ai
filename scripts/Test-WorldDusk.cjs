"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const {encodeDDS,boostEmissionDDS}=require("./FantasyTextureTools.cjs");
const root=path.resolve(__dirname,".."),src=fs.readFileSync(path.join(root,"maps/random/world_vegetation/dusk.js"),"utf8");
const calls={},names=[...src.matchAll(/\b(set[A-Z]\w*)\(/g)].map(m=>m[1]);
new Function(...names,src+"\napplyWorldDusk();")(...names.map(n=>(...args)=>calls[n]=args));
assert.equal(Object.keys(calls).length,14);assert.deepEqual(calls.setPPEffect,["hdr"]);assert.deepEqual(calls.setPPBloom,[.65]);assert.deepEqual(calls.setSunElevation,[.28]);
const p=new Uint8Array(64);for(let i=0;i<16;i++)p[i*4+3]=i*17;const a=encodeDDS(p,4,4),b=boostEmissionDDS(a);
for(let i=0;i<a.length;i++)if(a[i]!==b[i])assert(i>=128&&(i-128)%16<=1&&b[i]<=a[i]);
const grass=JSON.parse(fs.readFileSync(path.join(root,"docs/atlas/grass-assets.json"),"utf8"));assert.equal(Object.keys(grass.stats).length,10);for(const [id,s] of Object.entries(grass.stats)){assert(s.height>=1&&s.triangles<=32);assert(fs.existsSync(path.join(root,"art/meshes/world/grass_"+id+".dae")));}
console.log("WORLD dusk and emission checks passed.");

"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const daylight=vm.runInNewContext(fs.readFileSync(require("node:path").resolve(__dirname,"../gui/world/daylight.js"),"utf8")+"\nworldDaylight");
for(const [ms,phase,alpha] of [[0,"Den",0],[300000,"Soumrak",0],[360000,"Soumrak",58],[420000,"Noc",115],[720000,"Rozbřesk",115],[780000,"Rozbřesk",58],[840000,"Den",0]]){const d=daylight(ms);assert.equal(d.phase,phase);assert.equal(d.alpha,alpha);}
for(let t=0;t<=840000;t+=1000){const d=daylight(t);assert(d.alpha>=0&&d.alpha<=115&&d.light.length===8&&d.light.every(Number.isFinite));}
console.log("WORLD daylight cycle contract passed.");

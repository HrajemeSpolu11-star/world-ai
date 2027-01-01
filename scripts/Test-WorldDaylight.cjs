"use strict";
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const daylight=vm.runInNewContext(fs.readFileSync(require("node:path").resolve(__dirname,"../gui/world/daylight.js"),"utf8")+"\nworldDaylight");
for(const [ms,phase,alpha] of [[0,"Den",0],[300000,"Soumrak",0],[360000,"Soumrak",58],[420000,"Noc",115],[720000,"Rozbřesk",115],[780000,"Rozbřesk",58],[840000,"Den",0]]){const d=daylight(ms);assert.equal(d.phase,phase);assert.equal(d.alpha,alpha);}
for(let t=0;t<=840000;t+=1000){const d=daylight(t);assert(d.alpha>=0&&d.alpha<=115&&d.light.length===8&&d.light.every(Number.isFinite));}
// The new native bridge rejects invalid colors and angles. Check the full cycle.
for(let t=0;t<=840000;t+=1000){
 const d=daylight(t);
 assert(d.light.slice(0,6).every(x=>x>=0&&x<=4));
 assert(d.light[6]>=0&&d.light[6]<=1.5);
 assert(d.light[7]>=-Math.PI&&d.light[7]<=Math.PI);
}
assert(daylight(150000).light[6]>daylight(0).light[6]);
assert(daylight(500000).light[6]<daylight(150000).light[6]);
assert(daylight(100000).light[7]>daylight(0).light[7]);
assert(Math.abs(Math.cos(daylight(839999).light[7])-Math.cos(daylight(0).light[7]))<1e-8);
assert(Math.abs(Math.sin(daylight(839999).light[7])-Math.sin(daylight(0).light[7]))<1e-5);
console.log("WORLD daylight cycle and bridge argument contract passed.");

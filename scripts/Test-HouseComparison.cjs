"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const source=fs.readFileSync(path.join(__dirname,"..","maps/random/world_vegetation/house_comparison.js"),"utf8");
let checks=0;function check(v,m){assert.ok(v,m);++checks;}
class V {constructor(x,y){this.x=x;this.y=y;}distanceTo(q){return Math.hypot(q.x-this.x,q.y-this.y);}}
function fixture({asset=true,nomad=false,blocked=false,players=[2,1]}={}){
 const positions=players.map((p,i)=>new V(75+i*45,75)),placed=[],reserved=[];
 const map={entities:positions.map(p=>({GetPosition2D:()=>p})),getCenter:()=>new V(96,96),validTilePassable:p=>p.x>10&&p.x<180&&p.y>10&&p.y<180,placeEntityPassable:(n,o,p,a)=>placed.push({n,o,p,a}),log:()=>{}};
 const bindings={Engine:{TemplateExists:()=>asset},g_MapSettings:{Nomad:nomad},g_Map:map,Vector2D:V,avoidClasses:()=>({allows:()=>!blocked}),createArea:(p,c)=>reserved.push(p),DiskPlacer:function(r,p){this.r=r;this.p=p;},TileClassPainter:function(){}};
 const place=new Function(...Object.keys(bindings),source+"\nreturn placeWorldHouseComparison;")(...Object.values(bindings));
 const result=place({playerIDs:players,playerPosition:positions},{},{},{});
 return {result,placed,reserved,positions,players};
}
let f=fixture();check(f.result);check(f.placed.length===2);check(f.reserved.length===2);check(f.placed[0].n==="gaia/world_house_preview_v2");check(f.placed[1].n==="actor|structures/hellenes/scout_tower.xml");check(f.placed.every(x=>x.o===0));check(f.placed[0].p.distanceTo(f.positions[1])<11);check(f.placed[0].p.distanceTo(f.placed[1].p)>=4);
for(const args of [{asset:false},{nomad:true},{blocked:true},{players:[2,3]}]){f=fixture(args);check(!f.result);check(f.placed.length===0);check(f.reserved.length===0);}
console.log("WORLD house comparison: "+checks+" fixture checks passed.");

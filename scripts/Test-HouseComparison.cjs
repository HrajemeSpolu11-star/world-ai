"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const source=fs.readFileSync(path.join(__dirname,"..","maps/random/world_vegetation/house_comparison.js"),"utf8");
let checks=0;function check(v,m){assert.ok(v,m||("check "+(checks+1)));++checks;}
class V {constructor(x,y){this.x=x;this.y=y;}distanceTo(q){return Math.hypot(q.x-this.x,q.y-this.y);}}
function fixture({asset=true,nomad=false,blocked=false,players=[2,1],only=null,failHouse=false}={}){
 const positions=players.map((p,i)=>new V(75+i*45,75)),placed=[],reserved=[],logs=[];
 const map={entities:positions.map(p=>({GetPosition2D:()=>p})),getCenter:()=>new V(96,96),validTilePassable:p=>p.x>10&&p.x<180&&p.y>10&&p.y<180,placeEntityPassable:(n,o,p,a)=>{if(failHouse&&n.startsWith("gaia/"))return undefined;const e={n,o,p,a};placed.push(e);return e;},log:s=>logs.push(s)};
 const bindings={Engine:{TemplateExists:()=>asset},g_MapSettings:{Nomad:nomad},g_Map:map,Vector2D:V,avoidClasses:()=>({allows:p=>!blocked&&(!only||only.some(q=>q.x===p.x&&q.y===p.y))}),createArea:(p,c)=>reserved.push(p),DiskPlacer:function(r,p){this.r=r;this.p=p;},TileClassPainter:function(){}};
 const place=new Function(...Object.keys(bindings),source+"\nreturn placeWorldHouseComparison;")(...Object.values(bindings));
 const result=place({playerIDs:players,playerPosition:positions},{},{},{});
 return {result,placed,reserved,positions,players,logs};
}
let f=fixture();check(f.result);check(f.placed.length===2);check(f.reserved.length===2);check(f.placed[0].n==="gaia/world_house_preview_v2");check(f.placed[1].n==="actor|structures/hellenes/scout_tower.xml");check(f.placed.every(x=>x.o===0));check(f.placed[0].p.distanceTo(f.positions[1])<11);check(f.placed[0].p.distanceTo(f.placed[1].p)>=4.5);
f=fixture({asset:false});check(f.result);check(f.placed.length===1);check(f.placed[0].n.startsWith("actor|"));check(f.logs.some(s=>s.includes("V2 template missing")));
f=fixture({only:[new V(111,75),new V(138,75)]});check(f.result);check(f.placed.length===2);check(f.placed[0].p.distanceTo(f.placed[1].p)>7);
f=fixture({only:[new V(111,75)]});check(f.result);check(f.placed.length===1);check(f.placed[0].n.startsWith("gaia/"));
f=fixture({failHouse:true});check(f.result);check(f.placed.length===1);check(f.placed[0].n.startsWith("actor|"));
for(const args of [{nomad:true},{blocked:true},{players:[2,3]}]){f=fixture(args);check(!f.result);check(f.placed.length===0);check(f.reserved.length===0);}
console.log("WORLD house comparison: "+checks+" fixture checks passed.");

"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");let checks=0;function check(v){assert(v);checks++;}
function growthFixture(source,catalog,check){
 const state=new Map(),registered=[],calls=[];let now=0,nextID=100;
 const mk=(name,max=0,amount=max,gatherers=0)=>({name,max,amount,gatherers});
 state.set(1,mk("gaia/tree/world_oak_small",35,22));state.set(2,mk("gaia/tree/world_pine_small",35,35,1));state.set(3,mk("gaia/tree/world_apple_seed"));state.set(4,mk("gaia/tree/world_ancient"));state.set(5,mk("gaia/tree/world_oak_seed"));
 function Trigger(){}
 Trigger.prototype.RegisterTrigger=function(e,n,c){registered.push([e,n,c]);};
 const tr=new Trigger();
 const engine={ReadJSONFile:()=>catalog,QueryInterface:(id,i)=>{
  if(id===0){if(i==="tm")return {GetCurrentTemplateName:id=>state.get(id)?.name};if(i==="rm")return {GetEntitiesByPlayer:()=>[5,4,3,2,1]};if(i==="timer")return {GetTime:()=>now};if(i==="trigger")return tr;}
  const e=state.get(id);if(!e)return null;if(i==="pos")return {IsInWorld:()=>true};if(i==="res"&&e.max)return {GetNumGatherers:()=>e.gatherers,GetMaxAmount:()=>e.max,GetCurrentAmount:()=>e.amount,SetAmount:a=>e.amount=a};return null;
 }};
 const change=(id,name)=>{const prev=state.get(id);const stage=name.split("_").at(-1);const amount={sapling:name.includes("apple")?0:8,small:35,medium:90}[stage]??200;const n=nextID++;state.delete(id);state.set(n,mk(name,amount));calls.push({id,n,name,prev});return n;};
 new Function("Trigger","Engine","SYSTEM_ENTITY","IID_TemplateManager","IID_RangeManager","IID_Timer","IID_Trigger","IID_Position","IID_ResourceSupply","INVALID_ENTITY","ChangeEntityTemplate",source)(Trigger,engine,0,"tm","rm","timer","trigger","pos","res",-1,change);
 check(registered.length===2);tr.WorldGrowthInit();check(tr.worldGrowthQueue.length===4);check(!tr.worldGrowthQueue.some(x=>x.id===4));tr.WorldGrowthInit();check(tr.worldGrowthQueue.length===4);
 state.delete(5);now=200000;tr.WorldGrowthTick();check(calls.length===2);check(calls.some(x=>x.id===3&&x.name.endsWith("_sapling")));const oak=calls.find(x=>x.id===1);check(state.get(oak.n).amount===77);check(tr.worldGrowthQueue.some(x=>x.id===2&&x.due===215000));check(!tr.worldGrowthQueue.some(x=>x.id===5));
 state.get(2).gatherers=0;now=215000;tr.WorldGrowthTick();check(calls.some(x=>x.id===2&&x.name.endsWith("_medium")));check(state.has(4));
}
function placementFixture(source,check){
 let placed=0,areas=0;const g_Map={validTilePassable:()=>true,placeEntityPassable:(id,owner)=>{check(id==="gaia/tree/world_ancient"&&owner===0);placed++;return {id:1};},log:()=>{}};
 const p=new Function("g_Map","avoidClasses","Vector2D","createArea","DiskPlacer","TileClassPainter",source+"\nreturn placeWorldAncientTree;")(g_Map,()=>({allows:()=>true}),function(x,y){this.x=x;this.y=y;},()=>areas++,function(){},function(){});
 p({x:96,y:96},23,1,2,3);check(placed===1&&areas===1);
}
const catalog=JSON.parse(read("simulation/data/world/tree-growth.json"));growthFixture(read("maps/random/world_growth_triggers.js"),catalog,check);placementFixture(read("maps/random/world_vegetation/ancient_tree.js"),check);
for(const p of ["ancient-tree","tree-growth"]){const a=JSON.parse(read("docs/atlas/"+p+".json"));for(const [name,s] of Object.entries(a.stats)){const mesh=read("art/meshes/world/"+name+".dae");check(mesh.includes('<triangles count="'+s.triangles+'"'));check(fs.existsSync(path.join(root,"art/actors/world/"+name+".xml")));}}
console.log("WORLD nature fixtures:",checks);

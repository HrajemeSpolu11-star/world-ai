"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),lib=fs.readFileSync(path.join(root,"maps/random/world_vegetation/grass.js"),"utf8");
const {profiles,allocate,budget}=vm.runInNewContext(lib+"\n({profiles:g_WorldGrassProfiles,allocate:allocateWorldGrass,budget:worldGrassBudget})");
let checks=0;function check(v){assert(v);checks++;}
for(let n=100;n<=1350;n+=5){const plan=allocate(profiles,n);check(plan.length===10);check(plan.every(p=>p.groups>=1));check(plan.reduce((a,p)=>a+p.groups,0)===n);check(JSON.stringify(plan)===JSON.stringify(allocate(profiles,n)));check(plan.every(p=>fs.existsSync(path.join(root,"art/actors/world/grass_"+p.id+".xml"))));}
function testPlacement(lib,profiles,allocate,check){
 for(const mode of ["success","partial","none"]){
  const calls=[];
  const mock={
   avoidClasses:(...a)=>({a}),AndConstraint:function(a){this.a=a;},
   NearTileClassConstraint:function(c,r){this.c=c;this.r=r;},
   StayTextureConstraint:function(t){this.t=t;},
   SimpleObject:function(template,min,max){this.template=template;this.min=min;this.max=max;},
   SimpleGroup:function(objects){this.objects=objects;},
   createObjectGroups:(group,owner,constraint,n,retry)=>{calls.push({id:group.objects[0].template,n,owner,retry});return Array(mode==="success"?n:mode==="partial"?Math.floor(n/2):0).fill([1,2]);},
   DiskPlacer:function(){},createArea:()=>({getPoints:()=>[1]}),
   createObjectGroupsByAreas:(group,owner,constraint,n,retry)=>{calls.push({id:group.objects[0].template,n,owner,retry});return Array(mode==="success"?n:mode==="partial"?Math.floor(n/2):0).fill([1,2]);},
   g_Map:{log:()=>{}}
  };
  const fn=new Function(...Object.keys(mock),lib+"\nreturn placeWorldGrass;")(...Object.values(mock));
  const result=fn({player:1,resources:2,water:3,forest:4,hills:5,rock:6,metal:7,food:8},600,[{}]);
  check(result.length===10);check(new Set(calls.map(x=>x.id)).size===10);
  check(result.reduce((n,p)=>n+p.requested,0)===600);
  check(result.every(p=>p.placed<=p.requested&&p.preferred<=p.placed));
  check(calls.every(c=>c.owner===0&&c.retry===3&&c.n>0));
  check(mode==="success"?calls.length>10&&result.every(p=>p.placed===p.requested)&&result.some(p=>p.starter>0):calls.length>10);
 }
}
check(budget(192)===1000);check(budget(128)===444);check(budget(512)===1350);
const apple=fs.readFileSync(path.join(root,"art/actors/flora/trees/apple_bloom.xml"),"utf8");
const crowns=[...apple.matchAll(/<props>([\s\S]*?)<\/props>/g)];check(crowns.length===4);check(crowns.every(m=>m[1].includes("apple_top_bloom_")&&m[1].includes("world/apple_roots.xml")));
testPlacement(lib,profiles,allocate,check);console.log("WORLD grass placement checks:",checks);

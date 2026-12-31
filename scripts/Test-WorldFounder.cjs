"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.resolve(__dirname,"..");
const code=fs.readFileSync(path.join(root,"maps/random/world_start/placement.js"),"utf8");
const plan=vm.runInNewContext(code+"\nWorldPlanFounders");
const settle=require("../simulation/helpers/WorldFounderEconomy.js");
function runTests(plan,settle){
    let n=0;
    const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error("Expected "+JSON.stringify(b)+" got "+JSON.stringify(a));n++};
    const reject=fn=>{let failed=false;try{fn()}catch(e){failed=true}eq(failed,true)};
    const templates=["oak","pine","apple","stone"];
    for(const count of [1,2,4,8]){
        const players=Array.from({length:count},(_,i)=>i+1);
        const positions=players.map((_,i)=>({x:Math.round(96+60*Math.cos(2*Math.PI*i/count)),y:Math.round(96+60*Math.sin(2*Math.PI*i/count))}));
        const data={playerIDs:players,playerPosition:positions};
        const valid=p=>p.x>8&&p.x<184&&p.y>8&&p.y<184;
        const result=plan(data,valid,templates);
        eq(result.length,count);eq(result.map(x=>x.owner),players);
        eq(result.every(x=>x.sources.length===4),true);
        eq(result.every(x=>x.sources.map(s=>s.template).join(",")===templates.join(",")),true);
        const all=result.flatMap(x=>[x.position,...x.sources.map(s=>s.position)]);
        eq(new Set(all.map(p=>p.x+","+p.y)).size,all.length);
        eq(all.every((p,i)=>all.slice(0,i).every(q=>(p.x-q.x)**2+(p.y-q.y)**2>=16)),true);
        eq(plan(data,valid,templates),result);
    }
    reject(()=>plan({playerIDs:[1,1],playerPosition:[{x:20,y:20},{x:40,y:40}]},()=>true,templates));
    reject(()=>plan({playerIDs:[1,2],playerPosition:[{x:20,y:20},{x:20,y:20}]},()=>true,templates));
    reject(()=>plan({playerIDs:[1],playerPosition:[{x:20,y:20}]},p=>p.x===20&&p.y===20,templates));
    const stock={wood:0,food:0,stone:0,metal:0};
    let carried=[{type:"wood",amount:3},{type:"stone",amount:2}],credits=0,drops=0;
    const gatherer={GetCarryingStatus:()=>carried,DropResources(){carried=[];drops++}};
    const player={GetResourceCounts:()=>stock,AddResources(data){for(const k of Object.keys(data))stock[k]+=data[k];credits++}};
    eq(settle(gatherer,player),true);eq(stock,{wood:3,food:0,stone:2,metal:0});
    eq(settle(gatherer,player),false);eq(credits,1);eq(drops,1);
    carried=[{type:"food",amount:1.5}];eq(settle(gatherer,player),true);eq(stock.food,1.5);
    for(const bad of [[{type:"unknown",amount:1}],[{type:"wood",amount:-1}],[{type:"wood",amount:NaN}],[{type:"wood",amount:1},{type:"wood",amount:2}]]){
        carried=bad;reject(()=>settle(gatherer,player));eq(credits,2);eq(drops,2);
    }
    return n;
}
console.log("WORLD founder assertions:",runTests(plan,settle));

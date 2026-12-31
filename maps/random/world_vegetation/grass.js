// WORLD grass placement: bounded, deterministic group allocation; no per-frame work.
const g_WorldGrassProfiles = [
  {
    "id": "fine_low",
    "weight": 18,
    "habitat": "meadow"
  },
  {
    "id": "fine_tall",
    "weight": 12,
    "habitat": "meadow"
  },
  {
    "id": "meadow_sparse",
    "weight": 13,
    "habitat": "meadow"
  },
  {
    "id": "meadow_dense",
    "weight": 16,
    "habitat": "dense"
  },
  {
    "id": "broadleaf",
    "weight": 10,
    "habitat": "forest_edge"
  },
  {
    "id": "dry",
    "weight": 8,
    "habitat": "dry"
  },
  {
    "id": "blue_bloom",
    "weight": 7,
    "habitat": "flowers"
  },
  {
    "id": "violet_bloom",
    "weight": 6,
    "habitat": "flowers"
  },
  {
    "id": "arcane",
    "weight": 4,
    "habitat": "forest_edge"
  },
  {
    "id": "forest",
    "weight": 6,
    "habitat": "woodland"
  }
];
function allocateWorldGrass(profiles,budget){
 if(!Number.isSafeInteger(budget)||budget<profiles.length||!profiles.length||profiles.some(p=>!Number.isSafeInteger(p.weight)||p.weight<=0)||new Set(profiles.map(p=>p.id)).size!==profiles.length)
  throw new Error("Invalid WORLD grass budget");
 const sum=profiles.reduce((n,p)=>n+p.weight,0),remaining=budget-profiles.length;
 const plan=profiles.map((p,i)=>({...p,groups:1+Math.floor(remaining*p.weight/sum),remainder:remaining*p.weight%sum,order:i}));
 const extra=budget-plan.reduce((n,p)=>n+p.groups,0);
 const ranked=plan.slice().sort((a,b)=>b.remainder-a.remainder||a.order-b.order);
 for(let i=0;i<extra;i++)ranked[i].groups++;
 return plan.map(({remainder,order,...p})=>p);
}

function placeWorldGrass(classes,budget){
 const {player,resources,water,forest,hills,rock,metal,food}=classes;
 const clear=avoidClasses(player,3,water,5,hills,2,resources,3,rock,2,metal,2,food,1);
 const meadow=new AndConstraint([clear,avoidClasses(forest,1)]);
 const edge=new AndConstraint([meadow,new NearTileClassConstraint(forest,9)]);
 const habitats={
  meadow,
  dense:new AndConstraint([meadow,new StayTextureConstraint("world_grass_dense")]),
  dry:new AndConstraint([meadow,new StayTextureConstraint("world_grass_dry")]),
  flowers:new AndConstraint([meadow,new StayTextureConstraint("world_grass_flowers")]),
  forest_edge:edge,
  woodland:new AndConstraint([clear,new NearTileClassConstraint(forest,5)])
 };
 const report=[];
 for(const p of allocateWorldGrass(g_WorldGrassProfiles,budget)){
  const group=new SimpleGroup([new SimpleObject("actor|world/grass_"+p.id+".xml",2,4,0,3)],true);
  const preferred=createObjectGroups(group,0,habitats[p.habitat],p.groups,3);
  const shortfall=p.groups-preferred.length;
  const fallback=shortfall>0?createObjectGroups(group,0,meadow,shortfall,3):[];
  report.push({id:p.id,requested:p.groups,placed:preferred.length+fallback.length,preferred:preferred.length});
 }
 g_Map.log("WORLD grass: "+JSON.stringify(report));
 return report;
}

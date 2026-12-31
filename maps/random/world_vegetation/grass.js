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

function worldGrassBudget(size){
 if(!Number.isFinite(size)||size<64)throw new Error("Invalid WORLD map size");
 return Math.max(100,Math.min(1350,Math.round(1000*(size/192)**2)));
}

function placeWorldGrass(classes,budget,starterPositions=[]){
 const {player,resources,water,forest,hills,rock,metal,food}=classes;
 const clear=avoidClasses(player,0,water,3,hills,1,resources,1,rock,1,metal,1,food,1);
 const meadow=new AndConstraint([clear,avoidClasses(forest,0)]);
 const edge=new AndConstraint([meadow,new NearTileClassConstraint(forest,9)]);
 const habitats={
  meadow,
  dense:new AndConstraint([meadow,new StayTextureConstraint("world_grass_dense")]),
  dry:new AndConstraint([meadow,new StayTextureConstraint("world_grass_dry")]),
  flowers:new AndConstraint([meadow,new StayTextureConstraint("world_grass_flowers")]),
  forest_edge:edge,
  woodland:new AndConstraint([clear,new NearTileClassConstraint(forest,5)])
 };
 const starterAreas=starterPositions.map(pos=>createArea(new DiskPlacer(12,pos),undefined,meadow)).filter(area=>area&&area.getPoints().length);
 const report=[];
 for(const p of allocateWorldGrass(g_WorldGrassProfiles,budget)){
  const group=new SimpleGroup([new SimpleObject("actor|world/grass_"+p.id+".xml",2,4,0,1.1,0,2*Math.PI,.35)],true);
  const localBudget=starterAreas.length&&["meadow","dense","flowers","forest_edge"].includes(p.habitat)?Math.floor(p.groups*.48):0;
  const local=localBudget?createObjectGroupsByAreas(group,0,meadow,localBudget,3,starterAreas):[];
  const preferred=createObjectGroups(group,0,habitats[p.habitat],p.groups-local.length,3);
  const shortfall=p.groups-local.length-preferred.length;
  const fallback=shortfall>0?createObjectGroups(group,0,meadow,shortfall,3):[];
  report.push({id:p.id,requested:p.groups,placed:local.length+preferred.length+fallback.length,preferred:preferred.length,starter:local.length});
 }
 g_Map.log("WORLD grass: "+JSON.stringify(report));
 return report;
}

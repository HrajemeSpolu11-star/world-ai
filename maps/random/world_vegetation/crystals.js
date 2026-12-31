// Decorative crystal formations; no new resource credit or simulation ticks.
const g_WorldCrystalColors=["turquoise","sapphire","amethyst","amber","emerald","ruby"];
function worldCrystalPlan(size,ids){
 if(!Number.isFinite(size)||size<64||ids.length!==6||new Set(ids).size!==6)throw Error("Invalid crystal placement");
 const singles=Math.min(10,Math.max(2,Math.round(5*size/192)));
 const clusters=Math.min(5,Math.max(1,Math.round(3*size/192)));
 return ids.flatMap(id=>[{id,form:"single",groups:singles},{id,form:"cluster",groups:clusters}]);
}
function placeWorldCrystals(classes,size,founders){
 const {player,resources,water,forest,hills,rock,metal,food}=classes,crystals=g_Map.createTileClass();
 const clear=new AndConstraint([new PassableMapAreaConstraint(),avoidClasses(player,3,resources,2,water,4,forest,1,hills,1,rock,2,metal,2,food,1,crystals,2)]);
 const report=[];
 const group=(id,form)=>new SimpleGroup([new SimpleObject("actor|world/crystal_"+id+"_"+form+".xml",1,1,0,0)],true,crystals);
 for(const pos of founders){
  const area=createArea(new DiskPlacer(13,pos),undefined,clear);
  if(!area||!area.getPoints().length)continue;
  const offset=randIntInclusive(0,g_WorldCrystalColors.length-1);
  for(let i=0;i<4;i++){
   const id=g_WorldCrystalColors[(offset+i)%g_WorldCrystalColors.length],form=i<2?"single":"cluster";
   const placed=createObjectGroupsByAreas(group(id,form),0,clear,1,8,[area]).length;
   report.push({id,form,requested:1,placed,starter:true});
  }
 }
 for(const p of worldCrystalPlan(size,g_WorldCrystalColors)){
  const placed=createObjectGroups(group(p.id,p.form),0,clear,p.groups,4).length;
  report.push({...p,requested:p.groups,placed,starter:false});
 }
 g_Map.log("WORLD standalone crystals: "+JSON.stringify(report));
 return report;
}

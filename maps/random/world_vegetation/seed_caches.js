// Each settlement receives a bounded request for one collectible seed per species.
function placeWorldStarterSeeds(classes, starts)
{
 const {player,resources,water,forest,hills,rock,metal,food}=classes, seeds=g_Map.createTileClass();
 const clear=new AndConstraint([new PassableMapAreaConstraint(),avoidClasses(player,3,resources,3,water,4,forest,1,hills,1,rock,3,metal,3,food,2,seeds,2)]);
 const report=[];
 for(const start of starts)
 {
  const area=createArea(new DiskPlacer(15,start),undefined,clear);
  if(!area||!area.getPoints().length)
   continue;
  for(const species of ["oak","pine","apple"])
  {
   const group=new SimpleGroup([new SimpleObject("gaia/treasure/world_"+species+"_seed",1,1,0,0)],true,seeds);
   const placed=createObjectGroupsByAreas(group,0,clear,1,8,[area]).length;
   report.push({species,placed});
  }
 }
 g_Map.log("WORLD starter seeds: "+JSON.stringify(report));
 return report;
}

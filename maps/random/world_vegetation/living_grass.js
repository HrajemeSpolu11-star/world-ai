// Ten managed groups replace ten decorative groups; total map group budget unchanged.
function placeWorldLivingGrass(classes)
{
 const {player,resources,water,forest,hills,rock,metal,food}=classes, living=g_Map.createTileClass();
 const clear=new AndConstraint([new PassableMapAreaConstraint(),avoidClasses(player,3,resources,2,water,4,hills,1,rock,2,metal,2,food,2,living,2)]);
 const meadow=new AndConstraint([clear,avoidClasses(forest,0)]);
 const report=[];
 for(const p of g_WorldGrassProfiles)
 {
  const name="gaia/plant/world_grass_"+p.id;
  const group=new SimpleGroup([new SimpleObject(name+"_young",1,1,0,1.1),new SimpleObject(name+"_adult",1,1,0,1.1)],true,living);
  const habitat=p.habitat==="forest_edge"||p.habitat==="woodland"?new AndConstraint([clear,new NearTileClassConstraint(forest,8)]):meadow;
  const placed=createObjectGroups(group,0,habitat,1,8).length||createObjectGroups(group,0,clear,1,4).length;
  report.push({id:p.id,placed});
 }
 g_Map.log("WORLD living grass: "+JSON.stringify(report));
 return report;
}

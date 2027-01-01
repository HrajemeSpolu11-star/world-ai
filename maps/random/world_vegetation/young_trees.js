function placeWorldYoungTrees(classes,size){
 const {player,resources,water,forest,hills,rock,metal,food}=classes,young=g_Map.createTileClass();
 const clear=avoidClasses(player,8,resources,4,water,6,forest,1,hills,2,rock,3,metal,3,food,2,young,1);
 for(const sp of ["oak","pine","apple"])for(const st of ["seed","sapling","small","medium"]){
  const group=new SimpleGroup([new SimpleObject("gaia/tree/world_"+sp+"_"+st,1,2,0,2)],true,young);
  createObjectGroups(group,0,clear,Math.min(5,Math.max(1,Math.round(2*size/192))),5);
 }
}

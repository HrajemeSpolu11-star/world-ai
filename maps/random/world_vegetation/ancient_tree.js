function placeWorldAncientTree(center,lakeRadius,player,resources,water){
 const clear=avoidClasses(player,15,resources,9,water,8);
 for(let ring=0;ring<5;ring++)for(let i=0;i<48;i++){const a=(i+.5)*Math.PI*2/48,r=lakeRadius+13+ring*3,p=new Vector2D(Math.round(center.x+Math.cos(a)*r),Math.round(center.y+Math.sin(a)*r));if(!g_Map.validTilePassable(p,6)||!clear.allows(p))continue;const ent=g_Map.placeEntityPassable("gaia/tree/world_ancient",0,p,Math.PI*.25);if(!ent)continue;createArea(new DiskPlacer(6,p),new TileClassPainter(resources));g_Map.log("WORLD ancient tree: one unique landmark at "+p.x+","+p.y);return ent;}
 throw Error("WORLD ancient tree: no safe site");
}

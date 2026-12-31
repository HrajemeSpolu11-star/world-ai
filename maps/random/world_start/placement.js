function WorldPlanFounders(placement, valid, sourceTemplates) {
    if (!Array.isArray(placement.playerIDs) || !Array.isArray(placement.playerPosition) ||
        placement.playerIDs.length < 1 || placement.playerIDs.length !== placement.playerPosition.length ||
        new Set(placement.playerIDs).size !== placement.playerIDs.length ||
        !Array.isArray(sourceTemplates) || sourceTemplates.length !== 4)
        throw new Error("Invalid WORLD founder placement");
    const founders = placement.playerIDs.map((owner,i) => {
        const p=placement.playerPosition[i];
        if (!Number.isInteger(owner) || owner < 1 || !Number.isInteger(p.x) || !Number.isInteger(p.y) || !valid(p))
            throw new Error("Invalid WORLD founder tile");
        return {owner,position:{x:p.x,y:p.y},sources:[]};
    });
    const occupied=[];
    const free=p=>occupied.every(q=>(q.x-p.x)**2+(q.y-p.y)**2>=16);
    for(const f of founders){
        if(!free(f.position))throw new Error("WORLD founder positions overlap");
        occupied.push(f.position);
    }
    const offsets=[[5,0],[0,5],[-5,0],[0,-5],[4,4],[-4,4],[-4,-4],[4,-4],[7,0],[0,7],[-7,0],[0,-7]];
    for(const f of founders)
        for(const template of sourceTemplates){
            const pos=offsets.map(([x,y])=>({x:f.position.x+x,y:f.position.y+y})).find(p=>valid(p)&&free(p));
            if(!pos)throw new Error("Unable to place WORLD natural starter source "+template);
            occupied.push(pos);f.sources.push({template,position:pos});
        }
    return founders;
}

// WORLD-specific map adapter. No global modifications to rmgen.
function placeWorldFounders(placement, playerClass, resourceClass, waterClass, stoneTemplate)
{
    const valid = p => {
        const v = new Vector2D(p.x,p.y);
        return g_Map.validTilePassable(v, 1) && !waterClass.countInRadius(v, 2, true);
    };
    const plan = WorldPlanFounders(placement, valid, ["gaia/tree/world_oak_dense", "gaia/tree/world_pine_light", "gaia/fruit/world_apple_fertile", stoneTemplate]);
    for (const founder of plan)
    {
        const pos = new Vector2D(founder.position.x, founder.position.y);
        if (!g_Map.placeEntityPassable("units/world/founder", founder.owner, pos, BUILDING_ORIENTATION))
            throw new Error("WORLD founder placement failed");
        playerClass.add(pos);
        for (const source of founder.sources)
        {
            const p = new Vector2D(source.position.x, source.position.y);
            if (!g_Map.placeEntityPassable(source.template, 0, p, BUILDING_ORIENTATION))
                throw new Error("WORLD starter source placement failed");
            resourceClass.add(p);
        }
    }
}

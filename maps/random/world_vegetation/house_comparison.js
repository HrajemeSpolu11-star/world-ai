// Development-only visual comparison. Missing optional art must never hide the stock tower.
function placeWorldHouseComparison(placement, player, resources, water)
{
    const house = "gaia/world_house_preview_v2";
    const tower = "actor|structures/hellenes/scout_tower.xml";
    if (g_MapSettings.Nomad)
        return false;
    const idx = placement.playerIDs.indexOf(1);
    if (idx < 0)
        return false;
    const start = placement.playerPosition[idx];
    const hasHouse = Engine.TemplateExists(house);
    const clear = avoidClasses(player, 1, resources, 3, water, 4);
    const occupied = g_Map.entities.map(e => e.GetPosition2D());
    const center = g_Map.getCenter();
    const toward = Math.atan2(center.y - start.y, center.x - start.x);
    // Enumerate every integer tile in the 9–24 tile annulus; no random calls.
    const offsets = [];
    for (let x = -24; x <= 24; ++x)
        for (let y = -24; y <= 24; ++y)
        {
            const d = x*x + y*y;
            if (d >= 81 && d <= 576)
                offsets.push({x,y,d,angle:Math.abs(Math.atan2(Math.sin(Math.atan2(y,x)-toward),Math.cos(Math.atan2(y,x)-toward)))});
        }
    offsets.sort((a,b) => a.d-b.d || a.angle-b.angle || a.x-b.x || a.y-b.y);
    const candidates = offsets.map(o => new Vector2D(Math.round(start.x+o.x),Math.round(start.y+o.y)))
        .filter(p => g_Map.validTilePassable(p, 4) && clear.allows(p) && occupied.every(q => q.distanceTo(p) >= 4));
    function place(name, point)
    {
        if (!point)
            return false;
        const facing = Math.atan2(start.x - point.x, start.y - point.y);
        const entity = g_Map.placeEntityPassable(name, 0, point, facing);
        if (!entity)
            return false;
        createArea(new DiskPlacer(3, point), new TileClassPainter(resources));
        g_Map.log("WORLD house comparison: placed " + name + " at " + point.x + "," + point.y);
        return true;
    }
    if (!hasHouse)
    {
        g_Map.log("WORLD house comparison: V2 template missing; placing original tower independently");
        return place(tower, candidates[0]);
    }
    let a, b;
    for (const p of candidates)
    {
        const q = candidates.find(q => q.distanceTo(p) >= 4.5 && q.distanceTo(p) <= 7);
        if (q)
        {
            a = p;
            b = q;
            break;
        }
    }
    if (!a)
    {
        a = candidates[0];
        if (a)
            b = candidates.find(q => q.distanceTo(a) >= 4.5);
    }
    const housePlaced = place(house, a);
    const towerPlaced = place(tower, housePlaced ? b : (b || a));
    if (!housePlaced || !towerPlaced)
        g_Map.log("WORLD house comparison: incomplete, house=" + housePlaced + " tower=" + towerPlaced + " candidates=" + candidates.length);
    return housePlaced || towerPlaced;
}

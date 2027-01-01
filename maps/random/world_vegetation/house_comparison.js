// Development-only visual comparison. Assets are optional and installed locally.
// Native R28 RMGen coordinates are tiles; reserve both display sites before woodland.
function placeWorldHouseComparison(placement, player, resources, water)
{
    const house = "gaia/world_house_preview_v2";
    const tower = "actor|structures/hellenes/scout_tower.xml";
    if (g_MapSettings.Nomad || !Engine.TemplateExists(house))
    {
        g_Map.log("WORLD house comparison: optional art pack absent or nomad start; skipped");
        return false;
    }
    const idx = placement.playerIDs.indexOf(1);
    if (idx < 0)
        return false;
    const start = placement.playerPosition[idx];
    const clear = avoidClasses(player, 1, resources, 4, water, 4);
    // Inspect native starting entities as well as tile classes. No RNG consumed.
    const occupied = g_Map.entities.map(e => e.GetPosition2D());
    const free = p => g_Map.validTilePassable(p, 4) && clear.allows(p) &&
        occupied.every(q => q.distanceTo(p) >= 4);
    const center = g_Map.getCenter();
    const toward = Math.atan2(center.y - start.y, center.x - start.x);
    for (const radius of [9, 10, 11, 12, 14, 16])
        for (let k = 0; k < 24; ++k)
        {
            const angle = toward + (k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2)) * Math.PI / 12;
            const p = new Vector2D(Math.round(start.x + radius * Math.cos(angle)), Math.round(start.y + radius * Math.sin(angle)));
            if (!free(p))
                continue;
            for (const side of [1, -1])
            {
                const q = new Vector2D(Math.round(p.x - side * 5 * Math.sin(angle)), Math.round(p.y + side * 5 * Math.cos(angle)));
                if (!free(q) || p.distanceTo(q) < 4)
                    continue;
                // Both points validated; passable placement only rejects the border.
                const facing = Math.atan2(start.x - p.x, start.y - p.y);
                g_Map.placeEntityPassable(house, 0, p, facing);
                g_Map.placeEntityPassable(tower, 0, q, facing);
                for (const point of [p, q])
                    createArea(new DiskPlacer(3, point), new TileClassPainter(resources));
                g_Map.log("WORLD house comparison: player 1 house at " + p.x + "," + p.y + "; original tower at " + q.x + "," + q.y);
                return true;
            }
        }
    g_Map.log("WORLD house comparison: no clear nearby pair; skipped safely");
    return false;
}

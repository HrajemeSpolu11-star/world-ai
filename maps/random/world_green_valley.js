// World: original map composition using the installed R28 random-map libraries.
Engine.LoadLibrary("rmgen");
Engine.LoadLibrary("rmgen-common");
Engine.LoadLibrary("rmbiome");

export function* generateMap(mapSettings)
{
    setBiome("generic/temperate");
    // Keep R28 biome entities/environment but use our own cohesive terrain family.
    const terrain = {
        ...g_Terrains,
        mainTerrain: "world_grass",
        forestFloor1: "world_forest",
        forestFloor2: "world_forest",
        cliff: "world_rock",
        hill: "world_grass_dry",
        dirt: "world_dirt",
        roadWild: "world_grass_worn",
        road: "world_path",
        shoreBlend: "world_grass_worn",
        shore: "world_shore",
        water: "world_lakebed"
    };
    const gaia = g_Gaia;
    const decor = g_Decoratives;
    globalThis.g_Map = new RandomMap(3, terrain.mainTerrain);
    const player = g_Map.createTileClass();
    const resources = g_Map.createTileClass();
    const water = g_Map.createTileClass();
    const forest = g_Map.createTileClass();
    const hills = g_Map.createTileClass();
    const food = g_Map.createTileClass();
    const rock = g_Map.createTileClass();
    const metal = g_Map.createTileClass();
    // R28 exposes the map center as a read-only vector. Copy before rounding.
    const center = g_Map.getCenter();
    const lakeCenter = new Vector2D(Math.round(center.x), Math.round(center.y));
    const lakeRadius = fractionToTiles(0.12);

    // Six broad, irregular meadows. Paint before settlements, lake and forest
    // so the normal R28 placement and terrain blending remain authoritative.
    const meadowVariants = ["world_grass", "world_grass_light",
        "world_grass_dense", "world_grass_worn", "world_grass_flowers",
        "world_grass_dry"];
    const size = g_Map.getSize();
    const phase = randFloat(0, 2 * Math.PI);
    const tile = new Vector2D(0, 0);
    g_Map.log("World: painting six fantasy meadow regions");
    for (let x = 0; x < size; ++x)
        for (let y = 0; y < size; ++y)
        {
            tile.x = x;
            tile.y = y;
            const dx = (x - center.x) / size;
            const dy = (y - center.y) / size;
            const angle = Math.atan2(dy, dx) + phase +
                0.19 * Math.sin(dx * 31 + dy * 11) +
                0.13 * Math.sin(dy * 39 - dx * 17);
            const turn = ((angle / (2 * Math.PI)) % 1 + 1) % 1;
            const variant = Math.min(5, Math.floor(turn * 6));
            g_Map.setTexture(tile, meadowVariants[variant]);
        }
    g_Map.log("World: creating central lake");
    // The wider shore ring is painted first; the inner lake is lowered separately.
    createArea(new DiskPlacer(lakeRadius + 5, lakeCenter),
        new LayeredPainter([terrain.shoreBlend, terrain.shore], [2]));
    createArea(new DiskPlacer(lakeRadius, lakeCenter),
        [new LayeredPainter([terrain.shore, terrain.water], [3]),
         new SmoothElevationPainter(ELEVATION_SET, -4, 5),
         new TileClassPainter(water)]);
    yield 15;

    g_Map.log("World: starting settlements");
    placePlayerBases({
        "PlayerPlacement": playerPlacementCircle(fractionToTiles(0.34)),
        "PlayerTileClass": player,
        "BaseResourceClass": resources,
        "Walls": false,
        "CityPatch": { "outerTerrain": terrain.roadWild, "innerTerrain": terrain.road },
        "Trees": { "template": gaia.tree1, "count": 5 },
        "Berries": { "template": gaia.fruitBush },
        "Mines": { "types": [{ "template": gaia.stoneLarge }, { "template": gaia.metalLarge }] }
    });
    yield 35;

    g_Map.log("World: rolling terrain and woodland");
    createBumps(avoidClasses(player, 20, water, 10, resources, 4));
    createHills([terrain.cliff, terrain.cliff, terrain.hill],
        avoidClasses(player, 24, water, 12, hills, 18, resources, 6),
        hills, Math.round(scaleByMapSize(2, 8)));
    const [forestCount, scatteredCount] = getTreeCounts(...rBiomeTreeCount(0.65));
    const woodland = [terrain.mainTerrain, terrain.forestFloor1, terrain.forestFloor2,
        [terrain.forestFloor1 + TERRAIN_SEPARATOR + gaia.tree1, terrain.forestFloor1],
        [terrain.forestFloor2 + TERRAIN_SEPARATOR + gaia.tree2, terrain.forestFloor2]];
    createDefaultForests(woodland,
        avoidClasses(player, 20, water, 8, hills, 2, forest, 12, resources, 5),
        forest, forestCount);
    yield 60;

    createBalancedStoneMines(gaia.stoneSmall, gaia.stoneLarge, rock,
        avoidClasses(player, 20, forest, 2, hills, 3, water, 8, resources, 5));
    createBalancedMetalMines(gaia.metalSmall, gaia.metalLarge, metal,
        avoidClasses(player, 20, forest, 2, hills, 3, water, 8, rock, 9, resources, 5));
    createFood([[new SimpleObject(gaia.mainHuntableAnimal, 3, 5, 0, 4)],
        [new SimpleObject(gaia.fruitBush, 3, 5, 0, 3)]],
        [Math.max(3, getNumPlayers() * 2), Math.max(3, getNumPlayers() * 2)],
        avoidClasses(player, 15, forest, 1, water, 8, hills, 2, rock, 4, metal, 4, food, 12, resources, 5), food);
    yield 80;

    createStragglerTrees([gaia.tree1, gaia.tree2, gaia.tree3, gaia.tree4],
        avoidClasses(player, 12, forest, 5, hills, 3, water, 8, rock, 4, metal, 4, food, 3, resources, 4),
        forest, scatteredCount);
    // Reuse installed R28 vegetation actors: real tufts complement the
    // painted grass without creating simulation units or new dependencies.
    createDecoration([[new SimpleObject(decor.grassShort, 2, 4, 0, 3)],
        [new SimpleObject(decor.rockMedium, 1, 2, 0, 2)]],
        [Math.round(scaleByMapSize(65, 180)), Math.round(scaleByMapSize(8, 40))],
        avoidClasses(player, 8, forest, 1, water, 7, hills, 2, resources, 4));
    placePlayersNomad(player, avoidClasses(water, 10, forest, 2, hills, 3, rock, 4, metal, 4, food, 3));
    yield 95;
    return g_Map;
}

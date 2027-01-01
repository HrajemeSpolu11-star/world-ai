// World: original map composition using the installed R28 random-map libraries.
Engine.LoadLibrary("rmgen");
Engine.LoadLibrary("rmgen-common");
Engine.LoadLibrary("rmbiome");
Engine.LoadLibrary("world_vegetation");

// World-space meadow color field. No angular sectors, per-tile random
// checkerboards or baked dirt islands. Adjacent shades use close palettes.
function createWorldMeadowSampler(size, seed)
{
    const hash = (ix, iy, salt) => {
        let n = Math.imul(ix + salt, 374761393) ^ Math.imul(iy - salt, 668265263) ^ seed;
        n = Math.imul(n ^ (n >>> 13), 1274126177);
        return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
    };
    const smooth = t => t * t * (3 - 2 * t);
    const mix = (a, b, t) => a + (b - a) * t;
    const prepare = (period, salt) => {
        const cells = new Int32Array(size);
        const weights = new Float64Array(size);
        for (let i = 0; i < size; ++i)
        {
            const p = i / period;
            cells[i] = Math.floor(p);
            weights[i] = smooth(p - cells[i]);
        }
        const stride = cells[size - 1] + 2;
        const lattice = new Float64Array(stride * stride);
        for (let x = 0; x < stride; ++x)
            for (let y = 0; y < stride; ++y)
                lattice[x * stride + y] = hash(x, y, salt);
        return (x, y) => {
            const a = cells[x] * stride + cells[y];
            const u = weights[x], v = weights[y];
            return mix(mix(lattice[a], lattice[a + stride], u),
                mix(lattice[a + 1], lattice[a + stride + 1], u), v);
        };
    };
    const period = Math.max(24, size / 5);
    const broad = prepare(period, 19);
    const fine = prepare(period * 0.53, 47);
    return (x, y) => Math.max(0, Math.min(5,
        Math.floor((0.72 * broad(x, y) + 0.28 * fine(x, y)) * 6)));
}

export function* generateMap(mapSettings)
{
    setBiome("generic/temperate");
    applyWorldDaylight();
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
    // Keep native resource entities; choose all three fantasy visual species.
    const gaia = { ...g_Gaia, tree1: "gaia/tree/oak",
        tree2: "gaia/tree/pine", tree3: "gaia/fruit/apple" };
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

    // The ordered palette is deliberately subtle. Native R28 alpha blending
    // handles tile edges, while several neighboring shades soften broad changes.
    const meadowVariants = ["world_grass_dense", "world_grass_flowers",
        "world_grass", "world_grass_light", "world_grass_worn", "world_grass_dry"];
    const size = g_Map.getSize();
    const meadowSeed = randIntInclusive(1, 2147483646);
    const sampleMeadow = createWorldMeadowSampler(size, meadowSeed);
    const tile = new Vector2D(0, 0);
    g_Map.log("World: painting continuous meadow color field");
    for (let x = 0; x < size; ++x)
        for (let y = 0; y < size; ++y)
        {
            tile.x = x;
            tile.y = y;
            g_Map.setTexture(tile, meadowVariants[sampleMeadow(x, y)]);
        }
    g_Map.log("World: creating central lake");
    // The wider shore ring is painted first; the inner lake is lowered separately.
    createArea(new DiskPlacer(lakeRadius + 7, lakeCenter),
        new LayeredPainter(["world_grass_light", terrain.shoreBlend, terrain.shore], [2, 3]));
    createArea(new DiskPlacer(lakeRadius, lakeCenter),
        [new LayeredPainter([terrain.shore, terrain.water], [4]),
         new SmoothElevationPainter(ELEVATION_SET, -4, 5),
         new TileClassPainter(water)]);
    yield 15;

    g_Map.log("World: classic starting settlements");
    const settlementPlacement = playerPlacementCircle(fractionToTiles(0.34));
    placePlayerBases({
        "PlayerPlacement": settlementPlacement,
        "PlayerTileClass": player,
        "BaseResourceClass": resources,
        "Walls": false,
        "CityPatch": { "outerTerrain": terrain.roadWild, "innerTerrain": terrain.road },
        "StartingAnimal": { "template": gaia.startingAnimal },
        "Trees": { "template": gaia.tree1, "count": 10 },
        "Berries": { "template": gaia.fruitBush },
        "Mines": { "types": [{ "template": gaia.stoneLarge }, { "template": gaia.metalLarge }] }
    });
    placeWorldHouseComparison(settlementPlacement, player, resources, water);
    yield 35;

    placeWorldAncientTree(lakeCenter, lakeRadius, player, resources, water);
    g_Map.log("World: rolling terrain and woodland");
    createBumps(avoidClasses(player, 20, water, 10, resources, 4));
    createHills([terrain.cliff, terrain.cliff, terrain.hill],
        avoidClasses(player, 24, water, 12, hills, 18, resources, 6),
        hills, Math.round(scaleByMapSize(2, 8)));
    const [forestCount, scatteredCount] = getTreeCounts(...rBiomeTreeCount(0.65));
    const woodland = ["world_grass_dense", terrain.forestFloor1, terrain.forestFloor2,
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
    // Each native berry template keeps its resource behavior and has its own fantasy actor.
    const berryTypes = ["gaia/fruit/berry_01", "gaia/fruit/berry_02", "gaia/fruit/berry_03",
        "gaia/fruit/berry_04", "gaia/fruit/berry_05"];
    createFood([[new SimpleObject(gaia.mainHuntableAnimal, 3, 5, 0, 4)],
        ...berryTypes.map(template => [new SimpleObject(template, 2, 3, 0, 3)])],
        [Math.max(3, getNumPlayers() * 2), ...berryTypes.map(() => Math.max(1, getNumPlayers()))],
        avoidClasses(player, 15, forest, 1, water, 8, hills, 2, rock, 4, metal, 4, food, 12, resources, 5), food);
    yield 80;

    // Only scattered trees receive the first property profiles. Starting resources use the native economy; forests remain stock.
    createStragglerTrees(["gaia/tree/world_oak_dense", "gaia/tree/world_pine_light",
        "gaia/fruit/world_apple_fertile", gaia.tree4],
        avoidClasses(player, 12, forest, 5, hills, 3, water, 8, rock, 4, metal, 4, food, 3, resources, 4),
        forest, scatteredCount);
    placeWorldYoungTrees({player,resources,water,forest,hills,rock,metal,food}, size);
    placeWorldStarterSeeds({player,resources,water,forest,hills,rock,metal,food}, settlementPlacement.playerPosition);
    // Each grass species receives its own budget and habitat; no extra group capacity.
    placeWorldGrass({player,resources,water,forest,hills,rock,metal,food},
        worldGrassBudget(size)-10, settlementPlacement.playerPosition);
    placeWorldLivingGrass({player,resources,water,forest,hills,rock,metal,food});
    createDecoration([[new SimpleObject(decor.rockMedium, 1, 2, 0, 2)]],
        [Math.round(scaleByMapSize(8, 40))],
        avoidClasses(player, 8, forest, 1, water, 7, hills, 2, resources, 4));
    // Sparse fantasy undergrowth, mushroom patches and larger stones.
    // These are visual actors, not additional simulation resource entities.
    createDecoration([[new SimpleObject(decor.bushMedium, 1, 2, 0, 2)],
        [new SimpleObject(decor.bushSmall, 1, 2, 0, 2)],
        [new SimpleObject("actor|world/nature_mushroom.xml", 1, 1, 0, 1)],
        [new SimpleObject(decor.rockLarge, 1, 1, 0, 1)],
        [new SimpleObject("actor|props/flora/bush_tempe_la_lush.xml", 1, 1, 0, 1)],
        [new SimpleObject("actor|props/flora/bush_tempe_me.xml", 1, 1, 0, 1)]],
        [12, 12, 14, 8, 8, 8].map(n => Math.round(scaleByMapSize(n, n * 3))),
        avoidClasses(player, 8, forest, 1, water, 7, hills, 2, resources, 4, rock, 3, metal, 3, food, 2));
    // Independent luminous crystals, separate from tree and rock attachments.
    placeWorldCrystals({player,resources,water,forest,hills,rock,metal,food}, size, settlementPlacement.playerPosition);
    // WORLD classic mode uses civic centers and native starting units.
    yield 95;
    return g_Map;
}

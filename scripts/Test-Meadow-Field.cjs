// Dependency-free offline regression test for the exact map's meadow field.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const code = fs.readFileSync(path.join(__dirname, "../maps/random/world_green_valley.js"), "utf8");
const start = code.indexOf("function createWorldMeadowSampler(");
const end = code.indexOf("export function* generateMap", start);
assert(start >= 0 && end > start);
const createSampler = new Function(code.slice(start, end) + ";return createWorldMeadowSampler;")();
let edges = 0;
for (const size of [128, 192, 256, 512])
    for (const seed of [1, 17, 20261231, 983421, 12345])
    {
        const level = createSampler(size, seed);
        const grid = new Uint8Array(size * size);
        const used = new Set();
        for (let x = 0; x < size; ++x)
            for (let y = 0; y < size; ++y)
            {
                const n = level(x, y);
                assert(Number.isInteger(n) && n >= 0 && n < 6);
                grid[x * size + y] = n;
                used.add(n);
                if (x) { assert(Math.abs(n - grid[(x - 1) * size + y]) <= 1); ++edges; }
                if (y) { assert(Math.abs(n - grid[x * size + y - 1]) <= 1); ++edges; }
            }
        assert(used.size >= 3);
    }
console.log("Meadow field: " + edges + " neighboring edges passed.");

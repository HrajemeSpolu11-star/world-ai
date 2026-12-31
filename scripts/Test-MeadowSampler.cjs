// Independent deterministic comparison against the previous uncached implementation.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const source = fs.readFileSync(path.join(__dirname, "../maps/random/world_green_valley.js"), "utf8");
const first = source.indexOf("function createWorldMeadowSampler(");
const last = source.indexOf("export function* generateMap");
assert(first >= 0 && last > first);
const sampler = vm.runInNewContext(source.slice(first, last) + "\ncreateWorldMeadowSampler");
function reference(x,y,size,seed){
 const hash=(ix,iy,salt)=>{let n=Math.imul(ix+salt,374761393)^Math.imul(iy-salt,668265263)^seed;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;};
 const smooth=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
 const field=(period,salt)=>{const px=x/period,py=y/period,ix=Math.floor(px),iy=Math.floor(py),u=smooth(px-ix),v=smooth(py-iy);return mix(mix(hash(ix,iy,salt),hash(ix+1,iy,salt),u),mix(hash(ix,iy+1,salt),hash(ix+1,iy+1,salt),u),v);};
 const period=Math.max(24,size/5);return Math.max(0,Math.min(5,Math.floor((0.72*field(period,19)+0.28*field(period*.53,47))*6)));
}
let count = 0;
for (const size of [128,192,256,320,384,512])
    for (const seed of [1,42,987654321,2147483646]) {
        const sample = sampler(size, seed);
        for (let x = 0; x < size; ++x)
            for (let y = 0; y < size; ++y) {
                assert.equal(sample(x,y), reference(x,y,size,seed));
                ++count;
            }
    }
console.log("Equivalent meadow tiles:", count);

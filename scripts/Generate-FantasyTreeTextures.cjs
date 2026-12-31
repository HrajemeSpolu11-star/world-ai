// Rebuild the six derivative skins and the three original root atlases from verified inputs.
const fs = require("node:fs"), path = require("node:path");
const {encodeDDS, atlas, boostEmissionDDS} = require("./FantasyTextureTools.cjs");
const {decodePng, decodeDDS, fantasySkin, sha256} = require("./FantasySkinTools.cjs");
const hashes = {
 "oak_tree_a.png":"9eec586f13dbef7eb3e26cc1e14ee7bcf02b3a11b07756c5a63096c8c703f453",
 "oak_tree_b.png":"a306d5a997ac945b465fa72baa3585135dcb0c76eeb9bb7454a89b87b318d11d",
 "pine.dds":"6f6700d20b6d7e69ddab2231b1d078f78128485a6b56a150431a91627c6cbc9a",
 "trunk_deciduous_a.dds":"8f6026c70b60c1a4d3a7c03f7c2ecad0e797ec9a9ce6afdb58bb4268dbf5e22a",
 "trunk_deciduous_b.dds":"f48df57e39bd6a2a0884bd0b9e7848bd59a07d57e747f20ff078b3516904aea5",
 "tree_apple_bloom.dds":"af8aa8362bfc44b7495069b4b3aef0b52b3325d07f3911c4ffc340fb33aba969"
};
if (!process.argv[2]) throw Error("Provide the original gaia skins directory.");
const output=path.join(__dirname,"../art/textures/skins/world");
fs.mkdirSync(output,{recursive:true});
function save(stem,a,w,h){for(const k of ["base","spec"]){const data=encodeDDS(a[k],w,h);fs.writeFileSync(path.join(output,stem+"_"+k+".dds"),k==="spec"&&!stem.endsWith("_roots")?boostEmissionDDS(data):data);}}
for(const [name,hash] of Object.entries(hashes)){const bytes=new Uint8Array(fs.readFileSync(path.join(process.argv[2],name)));if(sha256(bytes)!==hash)throw Error("Source hash mismatch: "+name);const stem=name.replace(/\.[^.]+$/,""),a=fantasySkin(stem,name.endsWith(".png")?decodePng(bytes):decodeDDS(bytes));save(stem,a,a.w,a.h);}
for(const style of ["oak","pine","apple"]){const a=atlas(style);save(style+"_roots",a,a.S,a.S);}

"use strict";
function rewrite(kind,p,source){
 let s=source;const mineral=!["bush","berry"].includes(kind),tex=kind.startsWith("ore")?"ore":"stone";
 if(mineral){
  let baseCount=0,specCount=0;
  s=s.replace(/<texture\b[^>]*\/>/g,m=>{if(m.includes('name="baseTex"')){baseCount++;return `<texture file="world/nature_${tex}_base.dds" name="baseTex"/>`;}if(m.includes('name="specTex"')){specCount++;return `<texture file="world/nature_${tex}_spec.dds" name="specTex"/>`;}return m;});
  if(!baseCount||!specCount)throw Error("Missing texture "+p);
  s=s.replace(/<material>[^<]+<\/material>/,`<material>${s.includes('name="aoTex"')?"world_mineral_ao_glow.xml":"world_crystal_glow.xml"}</material>`);
 }
 const a=s.match(/<material>[^<]+<\/material>/g);if(a?.length!==1)throw Error("Material anchor "+p);
 s=s.replace(a[0],`<group>\n    <variant name="world_nature_${kind}">\n      <props><prop actor="world/nature_${kind}.xml" attachpoint="root"/></props>\n    </variant>\n  </group>\n  ${a[0]}`);
 const meshes=t=>[...t.matchAll(/<mesh>([^<]+)<\/mesh>/g)].map(m=>m[1]);
 if(JSON.stringify(meshes(source))!==JSON.stringify(meshes(s)))throw Error("Native mesh removed "+p);
 return {s,count:meshes(s).length};
}
module.exports={rewrite};

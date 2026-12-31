"use strict";
const fs=require("node:fs"),path=require("node:path"),{encodeDDS}=require("./FantasyTextureTools.cjs");
const colors=[
  {
    "id": "turquoise",
    "rgb": [
      67,
      255,
      242
    ],
    "height": 4.6
  },
  {
    "id": "sapphire",
    "rgb": [
      105,
      172,
      255
    ],
    "height": 4.2
  },
  {
    "id": "amethyst",
    "rgb": [
      216,
      115,
      255
    ],
    "height": 4.5
  },
  {
    "id": "amber",
    "rgb": [
      255,
      200,
      75
    ],
    "height": 3.9
  },
  {
    "id": "emerald",
    "rgb": [
      91,
      255,
      145
    ],
    "height": 4.1
  },
  {
    "id": "ruby",
    "rgb": [
      255,
      90,
      132
    ],
    "height": 4
  }
];
function buildCrystalAssets(colors,encodeDDS){
 const S=256,C=64,H=128,base=new Uint8Array(S*S*4),spec=new Uint8Array(base.length),files={},binary={},stats={};
 const clamp=v=>Math.min(255,Math.max(0,Math.round(v)));
 for(let i=0;i<colors.length;i++){
  const {rgb}=colors[i],ox=i%4*C,oy=Math.floor(i/4)*H;
  for(let y=0;y<H;y++)for(let x=0;x<C;x++){
   const u=x/(C-1),v=1-y/(H-1),edge=Math.exp(-((u-.12)**2)/.006)+.6*Math.exp(-((u-.86)**2)/.009),gleam=Math.exp(-((v-.74-.14*u)**2)/.005);
   const inner=.69+.31*v+.1*Math.sin(u*Math.PI)+.055*Math.cos(v*24+u*5);
   const k=((oy+y)*S+ox+x)*4;
   for(let c=0;c<3;c++)base[k+c]=clamp(rgb[c]*inner+edge*62+gleam*45);
   base[k+3]=255;spec[k+3]=0;
  }
 }
 function mesh(i,form){
  const pos=[],norm=[],uv=[],ix=[],p=colors[i],tau=2*Math.PI;
  const U=(i%4*C+5)/S,V=1-(Math.floor(i/4)*H+H-5)/S,W=(C-10)/S,T=(H-10)/S;
  const map=(u,v)=>[U+u*W,V+v*T];
  function tri(a,b,c,ta,tb,tc){
   const u=b.map((x,j)=>x-a[j]),v=c.map((x,j)=>x-a[j]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);
   if(l<1e-8)throw Error("Degenerate crystal");
   for(const [j,z] of [a,b,c].entries()){ix.push(pos.length/3);pos.push(...z);norm.push(...n.map(x=>x/l));uv.push(...[ta,tb,tc][j]);}
  }
  function shard(x,y,h,r,a,lean){
   const A=[],B=[],P=[x+lean*Math.cos(a),y+lean*Math.sin(a),h],center=[x,y,-.15];
   for(let j=0;j<6;j++){const q=a+j*tau/6;A.push([x+r*Math.cos(q),y+r*Math.sin(q),-.15]);B.push([x+.69*lean*Math.cos(a)+r*.83*Math.cos(q),y+.69*lean*Math.sin(a)+r*.83*Math.sin(q),h*.70]);}
   for(let j=0;j<6;j++){const k=(j+1)%6,L=.05+(j%3)*.10,R=.95-(j%2)*.08;
    tri(A[j],A[k],B[k],map(L,0),map(R,0),map(R,.70));
    tri(A[j],B[k],B[j],map(L,0),map(R,.70),map(L,.70));
    tri(B[j],B[k],P,map(L,.70),map(R,.70),map(.5,1));
    tri(center,A[k],A[j],map(.5,.04),map(R,0),map(L,0));
   }
  }
  const a=i*.71+.31;
  if(form==="single")shard(0,0,p.height,.52+.05*(i%3),a,.12+.07*(i%2));
  else{
   shard(0,0,p.height*1.12,.68,a,.30);
   for(let j=0;j<4;j++){const t=a+j*tau/4+.19*Math.sin(i+j),d=.93+.19*((i+j)%3);shard(d*Math.cos(t),d*Math.sin(t),p.height*(.44+.12*((i+j)%4)),.31+.055*((i+j)%3),t,.45+.09*(j%2));}
  }
  const f=a=>a.map(v=>Number(v.toFixed(5))).join(" ");
  function src(id,a,stride,labels){return `<source id="${id}"><float_array id="${id}-array" count="${a.length}">${f(a)}</float_array><technique_common><accessor source="#${id}-array" count="${a.length/stride}" stride="${stride}">${labels.map(x=>`<param name="${x}" type="float"/>`).join("")}</accessor></technique_common></source>`;}
  const dae=`<?xml version="1.0" encoding="utf-8"?>\n<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1"><asset><unit name="meter" meter="1"/><up_axis>Z_UP</up_axis></asset><library_geometries><geometry id="crystal-mesh" name="crystal"><mesh>${src("pos",pos,3,["X","Y","Z"])}${src("norm",norm,3,["X","Y","Z"])}${src("uv",uv,2,["S","T"])}<vertices id="verts"><input semantic="POSITION" source="#pos"/></vertices><triangles count="${ix.length/3}"><input semantic="VERTEX" source="#verts" offset="0"/><input semantic="NORMAL" source="#norm" offset="1"/><input semantic="TEXCOORD" source="#uv" offset="2" set="0"/><p>${ix.map(i=>`${i} ${i} ${i}`).join(" ")}</p></triangles></mesh></geometry></library_geometries><library_visual_scenes><visual_scene id="Scene"><node id="Crystal" name="Crystal" type="NODE"><matrix sid="transform">1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1</matrix><instance_geometry url="#crystal-mesh"/></node></visual_scene></library_visual_scenes><scene><instance_visual_scene url="#Scene"/></scene></COLLADA>\n`;
  const triangles=ix.length/3,height=Math.max(...pos.filter((_,k)=>k%3===2));
  if(!pos.every(Number.isFinite)||!uv.every(v=>v>=0&&v<=1)||triangles!==(form==="single"?24:120)||height<3.8)throw Error("Crystal mesh invariant");
  return {dae,triangles,height:Number(height.toFixed(3)),shards:form==="single"?1:5};
 }
 if(colors.length!==6||new Set(colors.map(p=>p.id)).size!==6)throw Error("Palette contract");
 for(let i=0;i<colors.length;i++)for(const form of ["single","cluster"]){
  const stem=`crystal_${colors[i].id}_${form}`,m=mesh(i,form);
  files[`art/meshes/world/${stem}.dae`]=m.dae;
  files[`art/actors/world/${stem}.xml`]=`<?xml version="1.0" encoding="utf-8"?>\n<actor version="1"><group><variant name="${stem}" frequency="1"><mesh>world/${stem}.dae</mesh><textures><texture file="world/crystal_standalone_base.dds" name="baseTex"/><texture file="default_norm.png" name="normTex"/><texture file="world/crystal_standalone_spec.dds" name="specTex"/></textures></variant></group><material>world_crystal_glow.xml</material></actor>\n`;
  stats[stem]={triangles:m.triangles,height:m.height,shards:m.shards,color:colors[i].id};
 }
 binary["art/textures/skins/world/crystal_standalone_base.dds"]=encodeDDS(base,S,S);
 binary["art/textures/skins/world/crystal_standalone_spec.dds"]=encodeDDS(spec,S,S);
 return {files,binary,stats};
}
const root=path.resolve(__dirname,".."),result=buildCrystalAssets(colors,encodeDDS);
for(const [p,data] of Object.entries({...result.files,...result.binary})){const target=path.join(root,p);if(process.argv.includes("--write")){fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);}else if(!fs.readFileSync(target).equals(Buffer.from(data)))throw Error("Mismatch "+p);}
console.log(JSON.stringify(result.stats,null,2));

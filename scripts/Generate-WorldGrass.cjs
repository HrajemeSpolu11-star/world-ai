"use strict";
const fs=require("node:fs"),path=require("node:path"),{encodeDDS}=require("./FantasyTextureTools.cjs");
const profiles=[
  {
    "id": "fine_low",
    "height": 1.144,
    "width": 1.073,
    "cards": 3,
    "blades": 9,
    "color": [
      82,
      133,
      55
    ],
    "spread": 0.78,
    "bend": 0.168,
    "weight": 18
  },
  {
    "id": "fine_tall",
    "height": 2.08,
    "width": 0.858,
    "cards": 3,
    "blades": 7,
    "color": [
      73,
      122,
      49
    ],
    "spread": 0.57,
    "bend": 0.28,
    "weight": 12
  },
  {
    "id": "meadow_sparse",
    "height": 1.606,
    "width": 1.402,
    "cards": 3,
    "blades": 5,
    "color": [
      99,
      145,
      60
    ],
    "spread": 0.93,
    "bend": 0.378,
    "weight": 13
  },
  {
    "id": "meadow_dense",
    "height": 1.738,
    "width": 1.7,
    "cards": 4,
    "blades": 12,
    "color": [
      61,
      113,
      43
    ],
    "spread": 0.9,
    "bend": 0.196,
    "weight": 16
  },
  {
    "id": "broadleaf",
    "height": 1.496,
    "width": 1.468,
    "cards": 4,
    "blades": 6,
    "color": [
      59,
      122,
      71
    ],
    "spread": 0.85,
    "bend": 0.42,
    "wide": true,
    "weight": 10
  },
  {
    "id": "dry",
    "height": 1.914,
    "width": 1.254,
    "cards": 3,
    "blades": 8,
    "color": [
      159,
      145,
      77
    ],
    "spread": 0.9,
    "bend": 0.392,
    "weight": 8
  },
  {
    "id": "blue_bloom",
    "height": 1.848,
    "width": 1.353,
    "cards": 3,
    "blades": 8,
    "color": [
      71,
      128,
      64
    ],
    "spread": 0.8,
    "bend": 0.224,
    "flower": [
      79,
      183,
      250
    ],
    "weight": 7
  },
  {
    "id": "violet_bloom",
    "height": 1.65,
    "width": 1.287,
    "cards": 3,
    "blades": 7,
    "color": [
      76,
      119,
      63
    ],
    "spread": 0.83,
    "bend": 0.308,
    "flower": [
      195,
      119,
      242
    ],
    "weight": 6
  },
  {
    "id": "arcane",
    "height": 2.024,
    "width": 1.073,
    "cards": 3,
    "blades": 7,
    "color": [
      47,
      115,
      91
    ],
    "spread": 0.7,
    "bend": 0.238,
    "magic": true,
    "weight": 4
  },
  {
    "id": "forest",
    "height": 1.012,
    "width": 1.683,
    "cards": 4,
    "blades": 7,
    "color": [
      48,
      101,
      63
    ],
    "spread": 0.94,
    "bend": 0.448,
    "wide": true,
    "weight": 6
  }
];
function buildGrass(profiles,encodeDDS){
 const S=512,C=128,pad=8,base=new Uint8Array(S*S*4),spec=new Uint8Array(base.length),files={},binary={},stats={};
 const clamp=x=>Math.max(0,Math.min(255,Math.round(x))),tau=Math.PI*2;
 function random(seed){let n=seed>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
 function cell(i,p){
  const rand=random(72191+i*817),ox=(i%4)*C,oy=Math.floor(i/4)*C;
  for(let y=0;y<C;y++)for(let x=0;x<C;x++){let k=((oy+y)*S+ox+x)*4;base.set([...p.color,0],k);spec[k+3]=255;}
  function pixel(x,y,col,alpha,emit){
   if(x<pad||x>=C-pad||y<pad||y>=C-pad)return;
   const k=((oy+y)*S+ox+x)*4;
   if(alpha*255<base[k+3])return;
   for(let q=0;q<3;q++)base[k+q]=clamp(col[q]);
   base[k+3]=clamp(alpha*255);spec[k+3]=clamp(255*(1-emit));
  }
  function disk(x,y,r,col,emit){
   for(let yy=Math.floor(y-r-1);yy<=Math.ceil(y+r+1);yy++)for(let xx=Math.floor(x-r-1);xx<=Math.ceil(x+r+1);xx++){
    const a=Math.max(0,Math.min(1,r+.65-Math.hypot(xx-x,yy-y)));if(a)pixel(xx,yy,col,a,emit);
   }
  }
  for(let b=0;b<p.blades;b++){
   const j=b/(p.blades-1),x0=64+(j-.5)*34+(rand()-.5)*9,y0=116-rand()*3;
   const length=49+rand()*53,lean=(j-.5)*87*p.spread+(rand()-.5)*17;
   const w=(p.wide?5.2:1.9)+rand()*(p.wide?3.8:1.8);
   const shade=.78+rand()*.36;
   const flower=p.flower&&b%3===0,magic=p.magic&&b%2===0;
   let last=[x0,y0];
   for(let n=0;n<=Math.ceil(length*1.6);n++){
    const t=n/Math.ceil(length*1.6),x=x0+lean*t*t,y=y0-length*t;
    const r=Math.max(.33,w*(1-t)*(.7+.5*Math.sin(Math.PI*t)));
    const light=shade*(.64+.50*t),col=p.color.map(c=>c*light);
    disk(x,y,r,col,0);
    if(magic&&t>.68)disk(x,y,.65,[73,229,205],.75);
    if(p.wide&&t>.15&&t<.84)disk(x,y,.42,col.map(c=>c*1.24),0);
    last=[x,y];
   }
   if(flower){
    for(let n=0;n<5;n++){const a=tau*n/5;disk(last[0]+2.7*Math.cos(a),last[1]+2.7*Math.sin(a),1.9,p.flower,.55);}
    disk(last[0],last[1],1.45,[239,225,129],.5);
   }
  }
 }
 function mesh(p,i){
  const rand=random(14921+i*3149),pos=[],norm=[],uv=[],ix=[];
  const U=(i%4*C+pad)/S,V=1-(Math.floor(i/4)*C+C-pad)/S,span=(C-2*pad)/S;
  function tri(a,b,c,ta,tb,tc){
   const u=b.map((x,j)=>x-a[j]),v=c.map((x,j)=>x-a[j]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);
   if(l<1e-8)throw Error("Degenerate "+p.id);
   for(const [j,z] of [a,b,c].entries()){ix.push(pos.length/3);pos.push(...z);norm.push(...n.map(x=>x/l));uv.push(...[ta,tb,tc][j]);}
  }
  function face(a,b,c,d,ta,tb,tc,td){tri(a,b,c,ta,tb,tc);tri(a,c,d,ta,tc,td);tri(a,c,b,ta,tc,tb);tri(a,d,c,ta,td,tc);}
  for(let k=0;k<p.cards;k++){
   const a=k*Math.PI/p.cards+(rand()-.5)*.24+i*.16,dx=Math.cos(a),dy=Math.sin(a),nx=-dy,ny=dx;
   const h=p.height*(.82+rand()*.31),w=p.width*(.84+rand()*.3),offset=(rand()-.5)*p.width*.20,off2=(rand()-.5)*p.width*.20;
   const bend=p.bend*(.72+rand()*.6);
   function point(t,side){const r=w*.5*(1-.18*t),push=bend*t*t;return [dx*(offset+side*r)+nx*(off2+push),dy*(offset+side*r)+ny*(off2+push),h*t];}
   for(let seg=0;seg<2;seg++){const t=seg/2,s=(seg+1)/2;face(point(t,-1),point(t,1),point(s,1),point(s,-1),[U,V+span*t],[U+span,V+span*t],[U+span,V+span*s],[U,V+span*s]);}
  }
  const f=a=>a.map(v=>Number(v.toFixed(5))).join(" ");
  function src(id,a,stride,labels){return `<source id="${id}"><float_array id="${id}-array" count="${a.length}">${f(a)}</float_array><technique_common><accessor source="#${id}-array" count="${a.length/stride}" stride="${stride}">${labels.map(x=>`<param name="${x}" type="float"/>`).join("")}</accessor></technique_common></source>`;}
  const dae=`<?xml version="1.0" encoding="utf-8"?>\n<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1"><asset><unit name="meter" meter="1"/><up_axis>Z_UP</up_axis></asset><library_geometries><geometry id="grass-mesh" name="${p.id}"><mesh>${src("pos",pos,3,["X","Y","Z"])}${src("norm",norm,3,["X","Y","Z"])}${src("uv",uv,2,["S","T"])}<vertices id="verts"><input semantic="POSITION" source="#pos"/></vertices><triangles count="${ix.length/3}"><input semantic="VERTEX" source="#verts" offset="0"/><input semantic="NORMAL" source="#norm" offset="1"/><input semantic="TEXCOORD" source="#uv" offset="2" set="0"/><p>${ix.map(i=>`${i} ${i} ${i}`).join(" ")}</p></triangles></mesh></geometry></library_geometries><library_visual_scenes><visual_scene id="Scene"><node id="Grass" name="Grass" type="NODE"><matrix sid="transform">1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1</matrix><instance_geometry url="#grass-mesh"/></node></visual_scene></library_visual_scenes><scene><instance_visual_scene url="#Scene"/></scene></COLLADA>\n`;
  if(!pos.every(Number.isFinite)||!uv.every(x=>x>=0&&x<=1)||ix.length/3!==p.cards*8||ix.length/3>32)throw Error("Invalid geometry "+p.id);
  return {dae,triangles:ix.length/3,height:Math.max(...pos.filter((_,k)=>k%3===2))};
 }
 if(profiles.length!==10||new Set(profiles.map(p=>p.id)).size!==10||profiles.reduce((n,p)=>n+p.weight,0)!==100)throw Error("Profile contract");
 const variants=[];
 for(const [i,p] of profiles.entries()){
  cell(i,p);const m=mesh(p,i),stem="grass_"+p.id;
  files[`art/meshes/world/${stem}.dae`]=m.dae;
  const variant=w=>`<variant name="${stem}" frequency="${w}"><mesh>world/${stem}.dae</mesh></variant>`;
  const actor=v=>`<?xml version="1.0" encoding="utf-8"?>\n<actor version="1"><anchor>pitch-roll</anchor><group>${v}</group><group><variant><textures><texture file="world/grass_atlas_base.dds" name="baseTex"/><texture file="default_norm.png" name="normTex"/><texture file="world/grass_atlas_spec.dds" name="specTex"/></textures></variant></group><material>world_grass_wind.xml</material></actor>\n`;
  files[`art/actors/world/${stem}.xml`]=actor(variant(1));variants.push(variant(p.weight));
  stats[p.id]={triangles:m.triangles,height:Number(m.height.toFixed(3)),cards:p.cards,weight:p.weight,cell:i};
  if(i===profiles.length-1)files["art/actors/world/grass_meadow.xml"]=actor(variants.join("\n"));
  let visible=0,clear=0,emissive=0;
  for(let y=0;y<C;y++)for(let x=0;x<C;x++){const k=((Math.floor(i/4)*C+y)*S+(i%4*C+x))*4;if(base[k+3]>127)visible++;if(!base[k+3])clear++;if(base[k+3]>127&&spec[k+3]<200)emissive++;}
  if(visible<300||clear<3000||((p.flower||p.magic)?emissive<5:emissive!==0))throw Error("Texture cell "+p.id+" "+visible+"/"+clear+"/"+emissive);
  stats[p.id].visiblePixels=visible;stats[p.id].emissivePixels=emissive;
 }
 files["art/materials/world_grass_wind.xml"]=`<?xml version="1.0" encoding="utf-8"?>\n<material>\n  <alpha_blending/>\n  <alternative material="basic_trans.xml" quality="1"/>\n  <define name="USE_TRANSPARENT" value="1"/>\n  <define name="USE_WIND" value="1"/>\n  <define name="USE_SELF_LIGHT" value="1"/>\n  <renderquery name="sim_time"/>\n  <required_texture name="baseTex"/>\n  <required_texture name="normTex" define="USE_NORMAL_MAP"/>\n  <required_texture name="specTex" define="USE_SPECULAR_MAP"/>\n  <shader effect="model_transparent"/>\n  <uniform name="windData" value="4.0 3.0"/>\n  <uniform name="effectSettings" value="0.0 50.0 0.0075 1.0"/>\n</material>\n`;
 binary["art/textures/skins/world/grass_atlas_base.dds"]=encodeDDS(base,S,S);
 binary["art/textures/skins/world/grass_atlas_spec.dds"]=encodeDDS(spec,S,S);
 return {files,binary,stats};
}
const root=path.resolve(__dirname,".."),result=buildGrass(profiles,encodeDDS);
for(const [p,data] of Object.entries({...result.files,...result.binary})){const target=path.join(root,p);if(process.argv.includes("--write")){fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);}else if(!fs.readFileSync(target).equals(Buffer.from(data)))throw Error("Mismatch "+p);}
console.log(JSON.stringify(result.stats,null,2));

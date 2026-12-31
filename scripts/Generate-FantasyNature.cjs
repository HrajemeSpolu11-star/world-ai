"use strict";
const fs=require("node:fs"),path=require("node:path"),{encodeDDS}=require("./FantasyTextureTools.cjs");
function texture(style){
 const S=256,base=new Uint8Array(S*S*4),spec=new Uint8Array(base.length),clamp=v=>Math.max(0,Math.min(255,Math.round(v))),tau=2*Math.PI;
 const colors=[[102,75,43],[45,112,63],[97,139,47],[91,103,112],[55,229,224],[181,106,250],[250,179,54],[78,154,255]];
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){
  const i=(y*S+x)*4;let rgb,e=0;
  if(style==="atlas"){
   const u=(x%64)/63,v=(y%128)/127,k=(x>>6)+4*(y>>7),n=7*Math.sin(x*1.83+y*.72)+5*Math.cos(y*2.7-x*.53);
   let light=.8+.23*Math.sin(u*3.14)+.13*Math.cos(v*6.28);
   if(k===0)light+=.13*Math.sin(u*45+4*Math.sin(v*12));
   if(k===1||k===2){const vein=Math.exp(-((u-.5-.04*Math.sin(v*13))**2)/.0012);light+=.35*vein+.08*Math.cos(v*50+u*30);e=k===1?.7*vein:0;}
   if(k>=4){light=.75+.27*Math.sin(u*3.14)+.18*Math.cos(v*5.2)+.18*Math.exp(-((u-.14)**2)/.009);e=.88;}
   rgb=colors[k].map(c=>c*light+n);
  }else{
   const u=x/S,v=y/S,ore=style==="ore",c=ore?[78,77,80]:[105,111,113],t=ore?[241,170,60]:[53,220,218];
   const a=tau*(u*3+v*2)+.55*Math.sin(tau*v*4)+.32*Math.sin(tau*u*7),b=tau*(u*2-v*4)+.38*Math.cos(tau*u*5);
   const d=Math.min(Math.abs(Math.sin(a)),Math.abs(Math.sin(b))),gate=Math.max(0,Math.sin(tau*(u+v*2))+.28);
   const vein=Math.exp(-d*d/.0016)*Math.min(1,gate*1.6),moss=ore?0:Math.max(0,Math.sin(tau*(u*2+v))*.55+Math.cos(tau*(v*3-u))*.35-.44)*1.5;
   const n=10*Math.sin(tau*(u*19+v*13))+7*Math.cos(tau*(u*31-v*23))+14*Math.sin(a)*Math.cos(b);
   rgb=c.map((z,k)=>((z+n)*(1-moss)+[75,110,43][k]*moss)*(1-vein)+t[k]*vein);e=vein*.96;
  }
  for(let k=0;k<3;k++)base[i+k]=clamp(rgb[k]);base[i+3]=255;spec[i+3]=clamp(255*(1-e));
 }
 return {S,base,spec};
}
function natureMesh(kind,variant){
 const pos=[],norm=[],uv=[],ix=[],tau=2*Math.PI,phase=variant*1.17+.29;
 const [radius,height,count]={berry:[.82,1.05,4],bush:[.95,1.28,5],pebble:[.46,.65,3],stone:[3.0,1.55,5],quarry:[8.0,2.4,6],ore:[3.0,2.05,5],ore_large:[5.6,2.8,6],mushroom:[.72,.8,4]}[kind];
 function tri(a,b,c,slot){
  const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);
  if(l<1e-8)throw Error("Degenerate triangle");
  const x=(slot%4)/4,y=1-(Math.floor(slot/4)+1)/2,coords=[[x+.035,y+.06],[x+.215,y+.06],[x+.13,y+.44]];
  [a,b,c].forEach((p,i)=>{ix.push(pos.length/3);pos.push(...p);norm.push(...n.map(t=>t/l));uv.push(...coords[i]);});
 }
 function tube(a,b,r,s,slot){
  const axis=b.map((v,i)=>v-a[i]),l=Math.hypot(...axis),d=axis.map(v=>v/l),ref=Math.abs(d[2])>.9?[1,0,0]:[0,0,1];
  let e=[d[1]*ref[2]-d[2]*ref[1],d[2]*ref[0]-d[0]*ref[2],d[0]*ref[1]-d[1]*ref[0]];const q=Math.hypot(...e);e=e.map(v=>v/q);
  const f=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]];
  const ring=(p,r)=>Array.from({length:5},(_,i)=>p.map((v,j)=>v+r*(e[j]*Math.cos(tau*i/5)+f[j]*Math.sin(tau*i/5))));
  const A=ring(a,r),B=ring(b,s);for(let i=0;i<5;i++){const j=(i+1)%5;tri(A[i],A[j],B[j],slot);tri(A[i],B[j],B[i],slot);tri(b,B[i],B[j],slot);}
 }
 function crystal(x,y,z,h,r,angle,slot){
  const a=[],b=[];for(let i=0;i<5;i++){const t=angle+tau*i/5;a.push([x+r*Math.cos(t),y+r*Math.sin(t),z]);b.push([x+.16*h*Math.cos(angle)+r*.79*Math.cos(t),y+.16*h*Math.sin(angle)+r*.79*Math.sin(t),z+.68*h]);}
  const tip=[x+.25*h*Math.cos(angle),y+.25*h*Math.sin(angle),z+h];
  for(let i=0;i<5;i++){const j=(i+1)%5;tri(a[i],a[j],b[j],slot);tri(a[i],b[j],b[i],slot);tri(b[i],b[j],tip,slot);}
 }
 function orb(x,y,z,r,slot){
  const a=[x,y,z+r],b=[x,y,z-r],ring=Array.from({length:6},(_,i)=>[x+r*Math.cos(tau*i/6),y+r*Math.sin(tau*i/6),z]);
  for(let i=0;i<6;i++){const j=(i+1)%6;tri(a,ring[i],ring[j],slot);tri(b,ring[j],ring[i],slot);}
 }
 function leaf(p,ang,l,w){
  const a=p,b=[p[0]+l*Math.cos(ang),p[1]+l*Math.sin(ang),p[2]+l*.45],c=[p[0]+l*.48*Math.cos(ang)-w*Math.sin(ang),p[1]+l*.48*Math.sin(ang)+w*Math.cos(ang),p[2]+l*.24],d=[p[0]+l*.48*Math.cos(ang)+w*Math.sin(ang),p[1]+l*.48*Math.sin(ang)-w*Math.cos(ang),p[2]+l*.24],m=[p[0]+l*.48*Math.cos(ang),p[1]+l*.48*Math.sin(ang),p[2]+l*.34];
  for(const [x,y,z] of [[a,c,m],[c,b,m],[b,d,m],[d,a,m]]){tri(x,y,z,1);tri(x,z,y,1);}
 }
 function mushroom(x,y,h,slot){
  tube([x,y,-.035],[x+.05*h,y,h*.78],h*.085,h*.07,0);
  const p=[x+.05*h,y,h],ring=Array.from({length:7},(_,i)=>[x+.05*h+h*.41*Math.cos(tau*i/7),y+h*.41*Math.sin(tau*i/7),h*.70]),bottom=[x+.05*h,y,h*.76];
  for(let i=0;i<7;i++){const j=(i+1)%7;tri(p,ring[i],ring[j],slot);tri(bottom,ring[j],ring[i],slot);}
 }
 for(let j=0;j<count;j++){
  const a=phase+j*tau/count+.11*Math.sin(j*3),r=radius*(.72+.16*Math.sin(j*2.3+phase)),x=r*Math.cos(a),y=r*Math.sin(a);
  const palette=kind.startsWith("ore")?6:kind==="berry"?4+variant:variant?7:4;
  if(kind==="berry"||kind==="bush"){
   const h=height*(.73+.25*Math.sin(j+phase)),p=[x*.85,y*.85,h*.65],top=[x,y,h];
   tube([x*.3,y*.3,-.05],p,.055,.038,0);tube(p,top,.038,.012,0);
   leaf(p,a+.85,.38,.15);leaf(p,a-.8,.39,.14);leaf(top,a,.31,.12);
   if(kind==="berry")for(let k=0;k<3;k++)orb(x+.11*Math.cos(a+k*2.1),y+.11*Math.sin(a+k*2.1),h-.10*(k%2),.10+.014*k,palette);
   else{crystal(x,y,h-.05,.34,.085,a,palette);orb(x,y,h-.07,.072,6);}
  }else if(kind==="mushroom")mushroom(x,y,height*(.45+.48*(j+1)/count),palette);
  else{
   const h=height*(.5+.45*(.5+.5*Math.sin(j*1.9+phase))),w=h*.20;
   crystal(x,y,-.13,h,w,a,palette);crystal(x*.88,y*.88,-.08,h*.50,w*.65,a+.8,kind.startsWith("ore")?4:palette);
   if(j%2===0){leaf([x*1.06,y*1.06,.04],a,.34,.12);mushroom(x*1.06,y*1.06,.25,4);}
  }
 }
 const fmt=a=>a.map(v=>Number(v.toFixed(5))).join(" ");
 function src(id,a,stride,labels){return `<source id="${id}"><float_array id="${id}-array" count="${a.length}">${fmt(a)}</float_array><technique_common><accessor source="#${id}-array" count="${a.length/stride}" stride="${stride}">${labels.map(x=>`<param name="${x}" type="float"/>`).join("")}</accessor></technique_common></source>`;}
 const dae=`<?xml version="1.0" encoding="utf-8"?>\n<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1"><asset><unit name="meter" meter="1"/><up_axis>Z_UP</up_axis></asset><library_geometries><geometry id="nature-mesh" name="nature"><mesh>${src("pos",pos,3,["X","Y","Z"])}${src("norm",norm,3,["X","Y","Z"])}${src("uv",uv,2,["S","T"])}<vertices id="verts"><input semantic="POSITION" source="#pos"/></vertices><triangles count="${ix.length/3}"><input semantic="VERTEX" source="#verts" offset="0"/><input semantic="NORMAL" source="#norm" offset="1"/><input semantic="TEXCOORD" source="#uv" offset="2" set="0"/><p>${ix.map(i=>`${i} ${i} ${i}`).join(" ")}</p></triangles></mesh></geometry></library_geometries><library_visual_scenes><visual_scene id="Scene"><node id="Nature" name="Nature" type="NODE"><matrix sid="transform">1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1</matrix><instance_geometry url="#nature-mesh"/></node></visual_scene></library_visual_scenes><scene><instance_visual_scene url="#Scene"/></scene></COLLADA>\n`;
 if(!pos.every(Number.isFinite)||!uv.every(v=>v>=0&&v<=1)||ix.length/3>500)throw Error("Invalid geometry");
 return {dae,triangles:ix.length/3};
}
function buildNature(encodeDDS){
 const files={},binary={},stats={};
 for(const name of ["atlas","stone","ore"]){const a=texture(name);for(const channel of ["base","spec"])binary[`art/textures/skins/world/nature_${name}_${channel}.dds`]=encodeDDS(a[channel],a.S,a.S);}
 for(const kind of ["berry","bush","pebble","stone","quarry","ore","ore_large","mushroom"]){
  const variants=[];
  for(let i=0;i<2;i++){const name=`nature_${kind}_${i+1}`,m=natureMesh(kind,i);files[`art/meshes/world/${name}.dae`]=m.dae;stats[name]={triangles:m.triangles};variants.push(`<variant name="${name}" frequency="1"><mesh>world/${name}.dae</mesh><textures><texture file="world/nature_atlas_base.dds" name="baseTex"/><texture file="default_norm.png" name="normTex"/><texture file="world/nature_atlas_spec.dds" name="specTex"/></textures></variant>`);}
  files[`art/actors/world/nature_${kind}.xml`]=`<?xml version="1.0" encoding="utf-8"?>\n<actor version="1"><group>${variants.join("\n")}</group><material>world_crystal_glow.xml</material></actor>\n`;
 }
 files["art/materials/world_mineral_ao_glow.xml"]=`<?xml version="1.0" encoding="utf-8"?>\n<material><alternative material="world_crystal_glow.xml" quality="3"/><define name="USE_SELF_LIGHT" value="1"/><required_texture name="baseTex"/><required_texture name="normTex" define="USE_NORMAL_MAP"/><required_texture name="specTex" define="USE_SPECULAR_MAP"/><required_texture name="aoTex" define="USE_AO"/><shader effect="model"/><uniform name="effectSettings" value="1.0 50.0 0.0"/></material>\n`;
 return {files,binary,stats};
}
const root=path.resolve(__dirname,".."),result=buildNature(encodeDDS);
for(const [p,data] of Object.entries({...result.files,...result.binary})){const target=path.join(root,p);if(process.argv.includes("--write")){fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);}else if(!fs.readFileSync(target).equals(Buffer.from(data)))throw Error("Mismatch "+p);}
console.log(JSON.stringify(result.stats,null,2));

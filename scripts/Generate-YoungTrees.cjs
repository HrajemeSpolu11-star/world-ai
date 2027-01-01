"use strict";
const fs=require("node:fs"),path=require("node:path");
const catalog=require("../simulation/data/world/tree-growth.json");
function generateYoungTrees(species,stages){
 const files={},stats={},tau=Math.PI*2;
 for(const sp of species)for(const [si,stage] of stages.slice(0,-1).entries()){
  const name=`tree_${sp.id}_${stage.id}`,pos=[],norm=[],uv=[],ix=[],h=stage.height;
  const bark=(u,v)=>[.53+.44*u,.54+.43*v],leaf=(u,v)=>[.53+.44*u,.03+.44*v];
  function tri(a,b,c,ta,tb,tc){const u=b.map((x,j)=>x-a[j]),v=c.map((x,j)=>x-a[j]),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...N);if(l<1e-8)throw Error("degenerate "+name);for(const [j,z] of [a,b,c].entries()){ix.push(pos.length/3);pos.push(...z);norm.push(...N.map(q=>q/l));uv.push(...[ta,tb,tc][j]);}}
  function quad(a,b,c,d,ta,tb,tc,td){tri(a,b,c,ta,tb,tc);tri(a,c,d,ta,tc,td);}
  function tube(a,b,r,s,N=6){const d=b.map((x,j)=>x-a[j]),l=Math.hypot(...d),v=d.map(x=>x/l),ref=Math.abs(v[2])>.85?[1,0,0]:[0,0,1];let u=[v[1]*ref[2]-v[2]*ref[1],v[2]*ref[0]-v[0]*ref[2],v[0]*ref[1]-v[1]*ref[0]],q=Math.hypot(...u);u=u.map(x=>x/q);const w=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]];const ring=(p,r)=>Array.from({length:N},(_,i)=>p.map((x,k)=>x+r*(u[k]*Math.cos(tau*i/N)+w[k]*Math.sin(tau*i/N))));const A=ring(a,r),B=ring(b,s);for(let i=0;i<N;i++){const j=(i+1)%N;quad(A[i],A[j],B[j],B[i],bark(i/N,0),bark((i+1)/N,0),bark((i+1)/N,1),bark(i/N,1));}}
  function crown(x,y,z,rx,ry,rz,N=7){const A=Array.from({length:N},(_,i)=>[x+rx*Math.cos(i*tau/N),y+ry*Math.sin(i*tau/N),z+rz*.04*Math.sin(i*3)]);for(let i=0;i<N;i++){const j=(i+1)%N;tri([x,y,z+rz],A[i],A[j],leaf(.5,1),leaf(0,0),leaf(1,0));tri([x,y,z-rz*.55],A[j],A[i],leaf(.5,0),leaf(1,1),leaf(0,1));}}
  if(si===0){crown(0,0,.16,.29,.19,.19,8);tube([-.02,0,.24],[.14,.02,.4],.035,.012,5);}
  else{
   const trunk=h*(sp.id==="pine"?.90:.80);tube([0,0,-.04],[h*.035,0,trunk*.52],h*.048,h*.027);tube([h*.035,0,trunk*.52],[0,h*.02,trunk],h*.027,h*.009);
   if(sp.id==="pine"){for(let j=0;j<si+2;j++){const f=j/(si+1),z=h*(.36+.49*f),r=h*(.24-.15*f);crown(0,0,z,r,r,h*(.18-.08*f),8);}}
   else{const num=si===1?3:si===2?5:7;for(let i=0;i<num;i++){const a=i*tau/num+.3,z=h*(.58+.18*Math.sin(i*2.7)),r=h*(.17+.035*Math.cos(i*3)),x=r*Math.cos(a),y=r*Math.sin(a);tube([0,0,h*.43],[x,y,z],h*.015,h*.004,5);crown(x,y,z,r*.95,r*.8,h*.16,7);}crown(0,0,h*.82,h*.15,h*.13,h*.16,7);}
  }
  const f=a=>a.map(v=>Number(v.toFixed(5))).join(" ");const src=(id,a,s,l)=>`<source id="${id}"><float_array id="${id}-array" count="${a.length}">${f(a)}</float_array><technique_common><accessor source="#${id}-array" count="${a.length/s}" stride="${s}">${l.map(x=>`<param name="${x}" type="float"/>`).join("")}</accessor></technique_common></source>`;
  files[`art/meshes/world/${name}.dae`]=`<?xml version="1.0" encoding="utf-8"?>\n<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1"><asset><unit name="meter" meter="1"/><up_axis>Z_UP</up_axis></asset><library_geometries><geometry id="mesh" name="${name}"><mesh>${src("pos",pos,3,["X","Y","Z"])}${src("norm",norm,3,["X","Y","Z"])}${src("uv",uv,2,["S","T"])}<vertices id="verts"><input semantic="POSITION" source="#pos"/></vertices><triangles count="${ix.length/3}"><input semantic="VERTEX" source="#verts" offset="0"/><input semantic="NORMAL" source="#norm" offset="1"/><input semantic="TEXCOORD" source="#uv" offset="2" set="0"/><p>${ix.map(i=>`${i} ${i} ${i}`).join(" ")}</p></triangles></mesh></geometry></library_geometries><library_visual_scenes><visual_scene id="Scene"><node id="Tree" type="NODE"><matrix sid="transform">1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1</matrix><instance_geometry url="#mesh"/></node></visual_scene></library_visual_scenes><scene><instance_visual_scene url="#Scene"/></scene></COLLADA>\n`;
  // Young stages use a non-emissive material; only mature trees have magical bark.
  files[`art/actors/world/${name}.xml`]=`<?xml version="1.0" encoding="utf-8"?>\n<actor version="1"><group><variant name="${name}" frequency="1"><mesh>world/${name}.dae</mesh><textures><texture file="world/ancient_tree_base.dds" name="baseTex"/><texture file="default_norm.png" name="normTex"/><texture file="world/ancient_tree_spec.dds" name="specTex"/></textures></variant></group><material>no_trans_norm_spec.xml</material></actor>\n`;
  const amount=sp.fruit&&si===1?0:stage.amount;const resource=amount?`<ResourceSupply><Max>${amount}</Max><MaxGatherers>${[1,2,3,5][si]}</MaxGatherers>${sp.fruit?'<Change disable=""/>':""}</ResourceSupply>`:'<ResourceSupply disable=""/>';
  files[`simulation/templates/gaia/tree/world_${sp.id}_${stage.id}.xml`]=`<?xml version="1.0" encoding="utf-8"?>\n<Entity parent="${sp.parent}"><Identity><SpecificName>${sp.name}</SpecificName><GenericName>${stage.cs}</GenericName><Tooltip>${stage.cs} — ${amount?amount+(sp.fruit?" ovoce":" dřeva"):"zatím netěžitelné"}</Tooltip></Identity><Footprint><Circle radius="${Math.max(.35,h*.18).toFixed(2)}"/><Height>${h}</Height></Footprint>${resource}<VisualActor><Actor>world/${name}.xml</Actor></VisualActor></Entity>\n`;
  stats[name]={triangles:ix.length/3,height:h,amount};if(!pos.every(Number.isFinite)||!uv.every(x=>x>=0&&x<=1)||ix.length/3>350)throw Error("mesh "+name);
 }
 return {files,stats};
}
const root=path.resolve(__dirname,".."),result=generateYoungTrees(catalog.species,catalog.stages);
for(const [p,data] of Object.entries(result.files)){const target=path.join(root,p);if(process.argv.includes("--write")){fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);}else if(fs.readFileSync(target,"utf8")!==data)throw Error("Mismatch "+p);}
console.log(JSON.stringify(result.stats,null,2));

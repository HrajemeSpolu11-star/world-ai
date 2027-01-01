"use strict";
const fs=require("node:fs"),path=require("node:path"),{encodeDDS}=require("./FantasyTextureTools.cjs");
function ancient(encodeDDS){
 const files={},binary={},stats={},S=512,tau=2*Math.PI,base=new Uint8Array(S*S*4),spec=new Uint8Array(base.length),clamp=x=>Math.round(Math.max(0,Math.min(255,x)));
 const g=(a,z,x,y,w,h)=>Math.exp(-(((a-x)/w)**2+((z-y)/h)**2));
 const face=(a,z)=>.65*g(a,z,0,17,.59,4.7)+1.2*g(a,z,0,16.7,.11,1.05)+.55*g(a,z,0,18,.10,1.6)+.34*g(a,z,0,13.85,.22,.85)+.42*(g(a,z,-.30,16.1,.19,1.25)+g(a,z,.30,16.1,.19,1.25))+.40*(g(a,z,-.25,18.75,.23,.47)+g(a,z,.25,18.75,.23,.47))-.31*(g(a,z,-.23,17.9,.15,.55)+g(a,z,.23,17.9,.15,.55))-.19*g(a,z,0,14.95,.23,.17)+.18*g(a,z,0,15.28,.19,.26);
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){
  const i=(y*S+x)*4;let rgb,e=0;
  if(x<256){
   const a=((x/255)-.5)*tau,z=(1-y/511)*31,f=g(a,z,0,17,.59,4.8);
   const b=17*Math.sin(a*41+2*Math.sin(z*.39))+10*Math.sin(a*83-z*.72)+8*Math.cos(a*17+z*.91);
   rgb=[83+b+f*35,65+b+f*31+Math.max(0,Math.sin(a*13+z*.15)*Math.cos(z*.45)-.25)*45,43+b+f*25];
   const dark=g(a,z,-.23,17.85,.145,.16)+g(a,z,.23,17.85,.145,.16)+g(a,z,0,14.95,.22,.13)+g(a,z,-.07,16.05,.04,.16)+g(a,z,.07,16.05,.04,.16);
   rgb=rgb.map(c=>c*(1-.65*Math.min(1,dark)));
   const d=Math.min(...[-1.3,-.74,.78,1.55,2.4,-2.5].map(k=>Math.abs(a-k-.15*Math.sin(z*.55+k)-.08*Math.sin(z*1.6))));
   e=Math.exp(-((d/.035)**2))*(1-.9*f);
  }else if(y<256){
   const u=(x-256)/255,v=y/255,b=17*Math.sin(u*115+4*Math.sin(v*12))+8*Math.cos(u*57-v*45);
   rgb=[91+b,72+b+23*Math.max(0,Math.sin(u*39+v*20)-.5),46+b];e=Math.exp(-((Math.abs(u-.53-.11*Math.sin(v*14)-.035*Math.sin(v*42))/.018)**2));
  }else{
   const u=(x-256)/255,v=(y-256)/255,a=Math.sin(u*71+v*53),b=Math.cos(u*47-v*89),c=Math.sin(u*177+v*141);
   rgb=[39+19*a+11*b+6*c,91+28*a+12*b+8*c,43+12*a+9*b+4*c];e=.12*Math.exp(-(Math.sin(u*63+v*13)**2)/.023)*Math.max(0,Math.sin(v*23+u*12));
  }
  for(let k=0;k<3;k++)base[i+k]=clamp(rgb[k]*(1-e)+[77,255,231][k]*e);base[i+3]=255;spec[i+3]=clamp(255*(1-e));
 }
 function mesh(name,build){
  const pos=[],norm=[],uv=[],ix=[];
  function tri(a,b,c,ta,tb,tc){
   const u=b.map((x,j)=>x-a[j]),v=c.map((x,j)=>x-a[j]),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...N);if(l<1e-8)throw Error("degenerate "+name);
   for(const [j,z] of [a,b,c].entries()){ix.push(pos.length/3);pos.push(...z);norm.push(...N.map(q=>q/l));uv.push(...[ta,tb,tc][j]);}
  }
  function quad(a,b,c,d,ta,tb,tc,td){tri(a,b,c,ta,tb,tc);tri(a,c,d,ta,tc,td);}
  build(tri,quad);
  const f=a=>a.map(v=>Number(v.toFixed(5))).join(" ");
  function src(id,a,stride,labels){return `<source id="${id}"><float_array id="${id}-array" count="${a.length}">${f(a)}</float_array><technique_common><accessor source="#${id}-array" count="${a.length/stride}" stride="${stride}">${labels.map(x=>`<param name="${x}" type="float"/>`).join("")}</accessor></technique_common></source>`;}
  files[`art/meshes/world/${name}.dae`]=`<?xml version="1.0" encoding="utf-8"?>\n<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1"><asset><unit name="meter" meter="1"/><up_axis>Z_UP</up_axis></asset><library_geometries><geometry id="mesh" name="${name}"><mesh>${src("pos",pos,3,["X","Y","Z"])}${src("norm",norm,3,["X","Y","Z"])}${src("uv",uv,2,["S","T"])}<vertices id="verts"><input semantic="POSITION" source="#pos"/></vertices><triangles count="${ix.length/3}"><input semantic="VERTEX" source="#verts" offset="0"/><input semantic="NORMAL" source="#norm" offset="1"/><input semantic="TEXCOORD" source="#uv" offset="2" set="0"/><p>${ix.map(i=>`${i} ${i} ${i}`).join(" ")}</p></triangles></mesh></geometry></library_geometries><library_visual_scenes><visual_scene id="Scene"><node id="Tree" name="Tree" type="NODE"><matrix sid="transform">1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1</matrix><instance_geometry url="#mesh"/></node></visual_scene></library_visual_scenes><scene><instance_visual_scene url="#Scene"/></scene></COLLADA>\n`;
  if(!pos.every(Number.isFinite)||!uv.every(x=>x>=0&&x<=1))throw Error("mesh "+name);
  stats[name]={triangles:ix.length/3,bounds:[0,1,2].map(k=>{const a=pos.filter((_,i)=>i%3===k);return [Math.min(...a),Math.max(...a)].map(x=>Number(x.toFixed(3)));})};
 }
 mesh("ancient_tree_trunk",(tri,quad)=>{
  const A=Array.from({length:41},(_,i)=>-Math.PI+i*tau/40);for(let i=-12;i<=12;i++)A.push(i*.045);A.sort((a,b)=>a-b);
  const angles=A.filter((a,i)=>!i||a-A[i-1]>.0001),Z=[-.3,0,1,2,3.5,5,7,9,10,11,12,21,22,23,25,27,29,31];for(let z=13;z<=20;z+=.4)Z.push(z);Z.sort((a,b)=>a-b);
  const point=(a,z)=>{const t=Math.max(0,z)/31,R=4.2*(1-t*.72)+2.4*Math.exp(-Math.max(0,z)/2.1)+(.22*Math.cos(a*9+z*.18)+.14*Math.sin(a*17-z*.13))*(1-.75*g(a,z,0,17,.6,5))+face(a,z);return [R*Math.sin(a)+.22*Math.sin(z*.16),-R*Math.cos(a)+.35*Math.sin(z*.12),z];};
  const t=(a,z)=>[.004+.488*(a+Math.PI)/tau,.004+.992*Math.max(0,z)/31];
  for(let i=0;i<angles.length-1;i++)for(let j=0;j<Z.length-1;j++){const a=angles[i],b=angles[i+1],z=Z[j],w=Z[j+1];quad(point(a,z),point(b,z),point(b,w),point(a,w),t(a,z),t(b,z),t(b,w),t(a,w));}
  for(let i=0;i<angles.length-1;i++)tri(point(angles[i],31),point(angles[i+1],31),[.22*Math.sin(31*.16),.35*Math.sin(31*.12),31],t(angles[i],31),t(angles[i+1],31),[.25,.99]);
 });
 const tips=[];
 mesh("ancient_tree_limbs",(tri,quad)=>{
  function tube(points,radii,N){
   const rings=points.map((p,j)=>{const a=points[Math.max(0,j-1)],b=points[Math.min(points.length-1,j+1)],d=b.map((x,k)=>x-a[k]),l=Math.hypot(...d),v=d.map(x=>x/l),ref=Math.abs(v[2])>.85?[1,0,0]:[0,0,1];let u=[v[1]*ref[2]-v[2]*ref[1],v[2]*ref[0]-v[0]*ref[2],v[0]*ref[1]-v[1]*ref[0]],q=Math.hypot(...u);u=u.map(x=>x/q);const w=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]];return Array.from({length:N},(_,i)=>p.map((x,k)=>x+radii[j]*(u[k]*Math.cos(tau*i/N)+w[k]*Math.sin(tau*i/N))));});
   const t=(i,j)=>[.51+.48*i/N,.51+.48*j/(points.length-1)];
   for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){const k=(i+1)%N;quad(rings[j][i],rings[j][k],rings[j+1][k],rings[j+1][i],t(i,j),t(i+1,j),t(i+1,j+1),t(i,j+1));}
  }
  for(let i=0;i<11;i++){const a=i*tau/11+.13*Math.sin(i),L=10+3*Math.sin(i*2.7),v=(d,z,s=0)=>[d*Math.cos(a+s),d*Math.sin(a+s),z];tube([v(2.6,4),v(4.5,2.5,.04),v(L*.65,.8,.12),v(L,-.25,.24)],[1.35,1.15,.66,.08],7);tube([v(5.5,1.5,.08),v(L*.82,.4,-.17),v(L*1.12,-.2,-.26)],[.48,.28,.05],6);}
  for(let i=0;i<11;i++){const a=i*tau/11+.16*Math.sin(i*3),z=18.8+(i%4)*2.1,L=13+3.8*Math.sin(i*2.2),h=29+(i%3)*2.5,v=(d,z,k=0)=>[d*Math.cos(a+k),d*Math.sin(a+k),z],end=v(L,h,.15);tube([v(1.4,z),v(5,z+3),v(L*.68,h-2,.07),end],[1.25,.94,.56,.14],8);tips.push(end);for(const side of [-1,1]){const e=v(L*.91,h+2.6,side*.36+.13);tube([v(L*.53,h-2,.04),v(L*.74,h+.5,side*.22),e],[.49,.28,.07],6);tips.push(e);}}
  tips.push([0,0,35],[4,2,34],[-4,-2,34],[1,-5,33]);
 });
 mesh("ancient_tree_crown",(tri,quad)=>{
  const N=8,M=4;
  tips.forEach((c,i)=>{const r=3.1+.65*Math.sin(i*2.4),rx=r,ry=r*.83,rz=2.3,seed=i*.71,z=c[2]+1.2,rings=[];
   for(let j=1;j<M;j++){const theta=Math.PI*j/M;rings.push(Array.from({length:N},(_,k)=>{const a=tau*k/N+seed,q=1+.13*Math.sin(k*2.5+j*3.1+seed);return [c[0]+rx*Math.sin(theta)*Math.cos(a)*q,c[1]+ry*Math.sin(theta)*Math.sin(a)*q,z+rz*Math.cos(theta)*q];}));}
   const t=(k,j)=>[.515+.465*k/N,.015+.465*j/M];
   for(let k=0;k<N;k++){const l=(k+1)%N;tri([c[0],c[1],z+rz],rings[0][k],rings[0][l],t(k+.5,0),t(k,1),t(k+1,1));for(let j=0;j<rings.length-1;j++)quad(rings[j][k],rings[j+1][k],rings[j+1][l],rings[j][l],t(k,j+1),t(k,j+2),t(k+1,j+2),t(k+1,j+1));tri(rings.at(-1)[k],[c[0],c[1],z-rz],rings.at(-1)[l],t(k,M-1),t(k+.5,M),t(k+1,M-1));}
  });
 });
 const textures='<textures><texture file="world/ancient_tree_base.dds" name="baseTex"/><texture file="default_norm.png" name="normTex"/><texture file="world/ancient_tree_spec.dds" name="specTex"/></textures>';
 for(const name of Object.keys(stats)){const props=name==="ancient_tree_trunk"?'<props><prop actor="world/ancient_tree_limbs.xml" attachpoint="root"/><prop actor="world/ancient_tree_crown.xml" attachpoint="root"/></props>':"";files[`art/actors/world/${name}.xml`]=`<?xml version="1.0" encoding="utf-8"?>\n<actor version="1"><group><variant name="${name}" frequency="1"><mesh>world/${name}.dae</mesh>${textures}${props}</variant></group><material>world_crystal_glow.xml</material></actor>\n`;}
 binary["art/textures/skins/world/ancient_tree_base.dds"]=encodeDDS(base,S,S);binary["art/textures/skins/world/ancient_tree_spec.dds"]=encodeDDS(spec,S,S);return {files,binary,stats};
}
const root=path.resolve(__dirname,".."),result=ancient(encodeDDS);
for(const [p,data] of Object.entries({...result.files,...result.binary})){const target=path.join(root,p);if(process.argv.includes("--write")){fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,data);}else if(!fs.readFileSync(target).equals(Buffer.from(data)))throw Error("Mismatch "+p);}
console.log(JSON.stringify(result.stats,null,2));

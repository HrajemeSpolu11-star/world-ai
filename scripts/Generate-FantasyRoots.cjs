function rootMesh(style) {
  const scale={oak:1,pine:.9,apple:.83}[style], phase={oak:.2,pine:1.1,apple:2.1}[style];
  const pos=[],norm=[],uv=[],indices=[];
  function tri(a,b,c,tex) {
    const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);
    let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    const length=Math.hypot(...n);
    if(length<1e-8)throw Error("degenerate");
    n=n.map(x=>x/length);
    for(let i=0;i<3;i++){indices.push(pos.length/3);pos.push(...[a,b,c][i].map(x=>x*scale));norm.push(...n);uv.push(...tex[i]);}
  }
  function tube(points,radii) {
    const rings=[];
    for(let i=0;i<points.length;i++){
      const p=points[i],a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
      const angle=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2;
      const ring=[];
      for(let j=0;j<6;j++){const q=j*Math.PI/3,r=radii[i];ring.push([p[0]+Math.cos(angle)*r*Math.cos(q),p[1]+Math.sin(angle)*r*Math.cos(q),p[2]+r*Math.sin(q)]);}
      rings.push(ring);
    }
    for(let i=0;i<rings.length-1;i++)for(let j=0;j<6;j++){
      const k=(j+1)%6,a=rings[i][j],b=rings[i+1][j],c=rings[i+1][k],d=rings[i][k];
      const u=.04+.4*j/6,v=.04+.4*(j+1)/6,t=.06+.88*i/(rings.length-1),s=.06+.88*(i+1)/(rings.length-1);
      tri(a,c,b,[[u,t],[v,s],[u,s]]);tri(a,d,c,[[u,t],[v,t],[v,s]]);
    }
  }
  function crystal(cx,cy,h,r,a){
    h*=1.28;r*=1.13;
    const bottom=[],top=[];
    for(let j=0;j<5;j++){const q=a+j*2*Math.PI/5;bottom.push([cx+r*Math.cos(q),cy+r*Math.sin(q),-.12]);top.push([cx+.15*Math.cos(a)+r*.86*Math.cos(q),cy+.15*Math.sin(a)+r*.86*Math.sin(q),h*.70]);}
    const tip=[cx+.22*Math.cos(a),cy+.22*Math.sin(a),h];
    for(let j=0;j<5;j++){const k=(j+1)%5,u=.55+j*.085,v=u+.06;tri(bottom[j],bottom[k],top[k],[[u,.06],[v,.06],[v,.70]]);tri(bottom[j],top[k],top[j],[[u,.06],[v,.70],[u,.70]]);tri(top[j],top[k],tip,[[u,.70],[v,.70],[(u+v)/2,.96]]);}
  }
  const cx=1.02*Math.cos(phase),cy=1.02*Math.sin(phase);
  crystal(cx,cy,2.4,.43,phase);
  for(let j=0;j<3;j++){const a=phase+1.55+j*1.7;crystal(1.33*Math.cos(a),1.33*Math.sin(a),.8+j*.24,.2+j*.025,a);}
  for(let j=0;j<4;j++){const a=phase+j*Math.PI/2+.36,p=[];for(let k=0;k<8;k++){const t=k/7,r=.14+2.03*t,q=a+.42*Math.sin(t*Math.PI)*(j%2?1:-1);p.push([r*Math.cos(q),r*Math.sin(q),.72*(1-t)+.25*Math.sin(t*Math.PI)-.12*t]);}tube(p,[.31,.30,.27,.23,.18,.13,.075,.025]);}
  for(let j=0;j<2;j++){const p=[[.1*Math.cos(phase),.1*Math.sin(phase),.92]];for(let k=0;k<9;k++){const t=k/8,q=phase+Math.PI+(j?1:-1)*t*2.35,r=.55+.10*Math.sin(t*Math.PI);p.push([cx+r*Math.cos(q),cy+r*Math.sin(q),.22+1.03*Math.sin(t*Math.PI*.85)]);}p.push([2*Math.cos(phase+(j?-.4:.4)),2*Math.sin(phase+(j?-.4:.4)),-.08]);tube(p,p.map((_,k)=>.235*(1-k/(p.length-1))+.035));}
  const f=a=>a.map(v=>Number(v.toFixed(5))).join(" ");
  function src(id,a,stride,params){return `<source id="${id}"><float_array id="${id}-array" count="${a.length}">${f(a)}</float_array><technique_common><accessor source="#${id}-array" count="${a.length/stride}" stride="${stride}">${params.map(p=>`<param name="${p}" type="float"/>`).join("")}</accessor></technique_common></source>`;}
  const dae=`<?xml version="1.0" encoding="utf-8"?>
<COLLADA xmlns="http://www.collada.org/2005/11/COLLADASchema" version="1.4.1"><asset><unit name="meter" meter="1"/><up_axis>Z_UP</up_axis></asset><library_geometries><geometry id="roots-mesh" name="roots"><mesh>${src("pos",pos,3,["X","Y","Z"])}${src("norm",norm,3,["X","Y","Z"])}${src("uv",uv,2,["S","T"])}<vertices id="verts"><input semantic="POSITION" source="#pos"/></vertices><triangles count="${indices.length/3}"><input semantic="VERTEX" source="#verts" offset="0"/><input semantic="NORMAL" source="#norm" offset="1"/><input semantic="TEXCOORD" source="#uv" offset="2" set="0"/><p>${indices.map(i=>`${i} ${i} ${i}`).join(" ")}</p></triangles></mesh></geometry></library_geometries><library_visual_scenes><visual_scene id="Scene"><node id="RootCrystals" name="RootCrystals" type="NODE"><matrix sid="transform">1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1</matrix><instance_geometry url="#roots-mesh"/></node></visual_scene></library_visual_scenes><scene><instance_visual_scene url="#Scene"/></scene></COLLADA>
`;
  return {dae,triangles:indices.length/3};
}
const fs=require('node:fs'),path=require('node:path');for(const style of ['oak','pine','apple']){const p=path.join(__dirname,'../art/meshes/world',style+'_roots.dae');fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,rootMesh(style).dae)}

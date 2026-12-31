// Original procedural, periodic World terrain textures. Node.js, no dependencies.
function buildWorldTexture(name,seed,N=512) {
  let state=seed>>>0;
  const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
  const wrap=(v,m)=>(v%m+m)%m, clamp=v=>Math.max(0,Math.min(255,Math.round(v)));
  const lerp=(a,b,t)=>a+(b-a)*t, smooth=t=>t*t*(3-2*t);
  const noiseGrid=k=>{const a=Array.from({length:k*k},()=>rand());return (x,y)=>{x=x*k/N;y=y*k/N;let X=Math.floor(x),Y=Math.floor(y),u=smooth(x-X),v=smooth(y-Y);let g=(i,j)=>a[wrap(j,k)*k+wrap(i,k)];return lerp(lerp(g(X,Y),g(X+1,Y),u),lerp(g(X,Y+1),g(X+1,Y+1),u),v)}};
  const low=noiseGrid(5), mid=noiseGrid(13), hi=noiseGrid(37), fine=noiseGrid(113);
  const profiles={
    grass:[70,95,36,1,.04], grass_light:[88,115,43,.9,.03], grass_dense:[51,77,32,1.3,.01], grass_worn:[78,96,44,.65,.31], grass_flowers:[71,96,38,1,.04], grass_dry:[109,109,48,.7,.25], forest:[61,76,39,.32,.54], dirt:[133,106,65,0,1], path:[157,129,83,0,1], shore:[111,118,63,.28,.66], lakebed:[94,91,67,0,1], rock:[112,111,93,0,1]
  };
  const [r,g,b,density,bare]=profiles[name];const pixels=new Uint8Array(N*N*3);
  const grass=[r,g,b],earth=name==="lakebed"?[94,91,67]:name==="rock"?[112,111,93]:name==="path"?[157,129,83]:name==="dirt"?[133,106,65]:name==="forest"?[89,68,43]:name==="shore"?[120,109,75]:[139,113,66];
  function grassMask(x,y){if(bare===1)return 0;let v=low(x,y)*.62+mid(x,y)*.28+hi(x,y)*.1;return smooth(Math.max(0,Math.min(1,(v-bare*.82)/.20)))}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let q=(low(x,y)-.5)*22+(mid(x,y)-.5)*21+(hi(x,y)-.5)*16+(fine(x,y)-.5)*12+(rand()-.5)*7;let m=grassMask(x,y),i=(y*N+x)*3;for(let c=0;c<3;c++)pixels[i+c]=clamp(lerp(earth[c],grass[c],m)+q*(c===2?.75:1))}
  function dot(x,y,col,a){const i=(wrap(y,N)*N+wrap(x,N))*3;for(let c=0;c<3;c++)pixels[i+c]=clamp(lerp(pixels[i+c],col[c],a))}
  function stroke(x,y,dx,dy,w,col,a){const steps=Math.max(2,Math.ceil(Math.hypot(dx,dy)*1.3));for(let s=0;s<=steps;s++){let t=s/steps,xx=x+dx*t+.18*dy*t*t,yy=y+dy*t;let rad=w*(1-.72*t);for(let j=Math.floor(yy-rad-1);j<=Math.ceil(yy+rad+1);j++)for(let i=Math.floor(xx-rad-1);i<=Math.ceil(xx+rad+1);i++){let d=Math.hypot(i-xx,j-yy);if(d<rad+1)dot(i,j,col,a*Math.max(0,Math.min(1,rad+1-d)))}}}
  // Broad, layered grass rosettes rather than fine noise. Periodic coordinates
  // keep every brush stroke seamless across the texture edges.
  for(let i=0;i<Math.floor(N*N/185*density);i++){
    let x=rand()*N,y=rand()*N;
    if(rand()>grassMask(x,y)*(.55+.45*mid(x,y)))continue;
    let angle=rand()*Math.PI*2,len=9+rand()*15,shade=rand();
    let base=[r*(.73+shade*.63)+16,g*(.79+shade*.54)+12,b*(.74+shade*.48)+5];
    const blades=4+Math.floor(rand()*3);
    for(let j=0;j<blades;j++){
      const a=angle+(j-(blades-1)/2)*.52+(rand()-.5)*.24;
      const l=len*(.55+rand()*.45), dx=Math.cos(a)*l,dy=Math.sin(a)*l;
      const w=1.5+rand()*1.7;
      stroke(x,y,dx,dy,w+1,[base[0]*.48,base[1]*.56,base[2]*.64],.66);
      stroke(x,y,dx*.96,dy*.96,w,base,.86);
      stroke(x+0.7,y-0.8,dx*.83,dy*.83,w*.42,[base[0]*1.17,base[1]*1.12,base[2]*1.03],.59);
    }
  }
  const pebbleCount=name==="rock"?4200:name==="path"?1900:name==="dirt"||name==="lakebed"?1100:350;
  for(let i=0;i<pebbleCount;i++){let x=Math.floor(rand()*N),y=Math.floor(rand()*N);if(rand()<grassMask(x,y)*.95)continue;let z=1+rand()*3,shade=rand(),c=earth.map(v=>v+(shade-.4)*50);for(let j=-Math.ceil(z);j<=z;j++)for(let k=-Math.ceil(z);k<=z;k++){let d=Math.hypot(k/z,j/(z*.65));if(d<1)dot(x+k,y+j,c.map(v=>v-j*3),.52*(1-d*.5))}}
  if(name==="grass_flowers"){for(let i=0;i<24;i++){let x=rand()*N,y=rand()*N;let c=i%3===0?[223,210,111]:i%3===1?[222,224,193]:[169,134,193];for(let j=0;j<4;j++){let xx=Math.round(x+(rand()-.5)*12),yy=Math.round(y+(rand()-.5)*12);for(let k=-3;k<=3;k++)for(let l=-3;l<=3;l++){if(k*k+l*l<=10)dot(xx+k,yy+l,c,.93)}dot(xx,yy,[218,170,54],.95)}}}
  function rgb565(r,g,b){return (Math.round(r*31/255)<<11)|(Math.round(g*63/255)<<5)|Math.round(b*31/255)}
  function dec(v){return [((v>>11)&31)*255/31,((v>>5)&63)*255/63,(v&31)*255/31]}
  const sizes=[];for(let s=N;;s=Math.max(1,s>>1)){sizes.push(s);if(s===1)break}
  const total=128+sizes.reduce((n,s)=>n+Math.max(1,Math.ceil(s/4))**2*8,0);
  const out=new Uint8Array(total),dv=new DataView(out.buffer);const u=(o,v)=>dv.setUint32(o,v,true);
  u(0,0x20534444);u(4,124);u(8,0x000A1007);u(12,N);u(16,N);u(20,N*N/2);u(28,sizes.length);u(76,32);u(80,4);u(84,0x31545844);u(108,0x401008);
  let offset=128,src=pixels;
  for(const s of sizes){for(let by=0;by<s;by+=4)for(let bx=0;bx<s;bx+=4){let cols=[],lo=null,hi=null,lv=Infinity,hv=-Infinity;for(let y=0;y<4;y++)for(let x=0;x<4;x++){let i=(Math.min(s-1,by+y)*s+Math.min(s-1,bx+x))*3,c=[src[i],src[i+1],src[i+2]],l=c[0]*.3+c[1]*.59+c[2]*.11;cols.push(c);if(l<lv){lv=l;lo=c}if(l>hv){hv=l;hi=c}}
  let a=rgb565(...hi),b=rgb565(...lo);if(a<b)[a,b]=[b,a];if(a===b){if(a===65535)b--;else a++}
  let c0=dec(a),c1=dec(b),pal=[c0,c1,c0.map((v,i)=>(2*v+c1[i])/3),c0.map((v,i)=>(v+2*c1[i])/3)],bits=0;for(let k=0;k<16;k++){let best=0,dist=Infinity;for(let j=0;j<4;j++){let d=cols[k].reduce((sum,v,i)=>sum+(v-pal[j][i])**2,0);if(d<dist){dist=d;best=j}}bits|=best<<(2*k)}dv.setUint16(offset,a,true);dv.setUint16(offset+2,b,true);dv.setUint32(offset+4,bits>>>0,true);offset+=8}
  if(s>1){let n=s>>1,next=new Uint8Array(n*n*3);for(let y=0;y<n;y++)for(let x=0;x<n;x++)for(let c=0;c<3;c++)next[(y*n+x)*3+c]=Math.round((src[((2*y)*s+2*x)*3+c]+src[((2*y)*s+2*x+1)*3+c]+src[((2*y+1)*s+2*x)*3+c]+src[((2*y+1)*s+2*x+1)*3+c])/4);src=next}}
  if(offset!==out.length)throw Error("DDS length mismatch");return out;
}
const fs = require('node:fs');
const path = require('node:path');
const names = ["grass","grass_light","grass_dense","grass_worn","grass_flowers","grass_dry","forest","dirt","path","shore","lakebed","rock"];
const output = path.join(__dirname, '..', 'art', 'textures', 'terrain', 'types', 'world');
fs.mkdirSync(output, {recursive:true});
for (let i=0;i<names.length;i++) fs.writeFileSync(path.join(output, names[i]+'.dds'),buildWorldTexture(names[i],20261231+i*7919));

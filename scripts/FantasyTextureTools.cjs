function encodeDDS(pix,W,H,kind="DXT5"){
 const levels=[];for(let w=W,h=H;;w=Math.max(1,w>>1),h=Math.max(1,h>>1)){levels.push([w,h]);if(w===1&&h===1)break;}
 const out=new Uint8Array(128+levels.reduce((n,[w,h])=>n+Math.ceil(w/4)*Math.ceil(h/4)*16,0)),d=new DataView(out.buffer),u=(o,v)=>d.setUint32(o,v,true);
 u(0,0x20534444);u(4,124);u(8,0xA1007);u(12,H);u(16,W);u(20,Math.ceil(W/4)*Math.ceil(H/4)*16);u(28,levels.length);u(76,32);u(80,4);u(84,kind==="DXT3"?0x33545844:0x35545844);u(108,0x401008);
 const c565=c=>(Math.round(c[0]*31/255)<<11)|(Math.round(c[1]*63/255)<<5)|Math.round(c[2]*31/255);
 const dec=v=>[((v>>11)&31)*255/31,((v>>5)&63)*255/63,(v&31)*255/31];
 let o=128,src=pix;
 for(const [w,h] of levels){
  for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){
   let cols=[];for(let j=0;j<4;j++)for(let i=0;i<4;i++){let p=(Math.min(h-1,y+j)*w+Math.min(w-1,x+i))*4;cols.push([...src.subarray(p,p+4)]);}
   const al=cols.map(c=>c[3]);
   if(kind==="DXT3"){for(let j=0;j<8;j++)out[o+j]=Math.round(al[j*2]/17)|(Math.round(al[j*2+1]/17)<<4);}
   else {let a=Math.max(...al),b=Math.min(...al);out[o]=a;out[o+1]=b;if(a!==b){let ap=[a,b];for(let j=1;j<=6;j++)ap.push(((7-j)*a+j*b)/7);let bits=0n;for(let i=0;i<16;i++){let k=0;for(let j=1;j<8;j++)if(Math.abs(al[i]-ap[j])<Math.abs(al[i]-ap[k]))k=j;bits|=BigInt(k)<<BigInt(3*i);}for(let j=0;j<6;j++)out[o+2+j]=Number((bits>>BigInt(j*8))&255n);}}
   const lum=c=>c[0]*.3+c[1]*.59+c[2]*.11;let sorted=cols.slice().sort((a,b)=>lum(a)-lum(b));let c0=c565(sorted[15]),c1=c565(sorted[0]);if(c0<c1)[c0,c1]=[c1,c0];if(c0===c1){if(c0<65535)c0++;else c1--;}
   d.setUint16(o+8,c0,true);d.setUint16(o+10,c1,true);const v=dec(c0),z=dec(c1);const pal=[v,z,v.map((n,i)=>(2*n+z[i])/3),v.map((n,i)=>(n+2*z[i])/3)];let bits=0;
   for(let i=0;i<16;i++){let k=0,best=Infinity;for(let j=0;j<4;j++){let dist=0;for(let q=0;q<3;q++)dist+=(pal[j][q]-cols[i][q])**2;if(dist<best){best=dist;k=j;}}bits|=k<<(2*i);}d.setUint32(o+12,bits>>>0,true);o+=16;
  }
  if(w>1||h>1){let nw=Math.max(1,w>>1),nh=Math.max(1,h>>1),next=new Uint8Array(nw*nh*4);for(let y=0;y<nh;y++)for(let x=0;x<nw;x++)for(let k=0;k<4;k++){let sum=0;for(let j=0;j<2;j++)for(let i=0;i<2;i++)sum+=src[(Math.min(h-1,2*y+j)*w+Math.min(w-1,2*x+i))*4+k];next[(y*nw+x)*4+k]=Math.round(sum/4);}src=next;}
 }
 if(o!==out.length)throw Error("DDS length");return out;
}
function atlas(style){
 const tint={oak:[99,255,248],pine:[123,205,255],apple:[245,156,255]}[style];
 const wood={oak:[105,76,45],pine:[80,67,48],apple:[142,106,82]}[style];
 const S=128,base=new Uint8Array(S*S*4),spec=new Uint8Array(base.length),clamp=x=>Math.round(Math.max(0,Math.min(255,x)));
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){
  let i=(y*S+x)*4,u=x/S,v=1-y/S,rgb,emit;
  if(u<.5){let q=12*Math.sin(x*1.28+2*Math.sin(y*.13))+7*Math.sin(x*3.1+y*.12)+9*Math.sin(x*.31-y*.046),moss=Math.max(0,Math.sin(x*.37+y*.09)-.62)*35;rgb=wood.map((a,k)=>a+q+(k===1?moss:0));const distance=Math.min(Math.abs(x-12-3*Math.sin(y*.13)),Math.abs(x-28-3.5*Math.sin(y*.09+1.6)),Math.abs(x-43-2.5*Math.sin(y*.15+3.1)));emit=Math.min(1,Math.exp(-Math.pow(distance/3.3,2))*1.18);rgb=rgb.map((a,k)=>a*(1-emit)+Math.min(255,tint[k]+26)*emit);}
  else{let face=Math.max(0,Math.min(4,Math.floor((u-.55)/.085))),local=(u-.55)/.085-face,light=[.75,1.05,.86,1.15,.94][face],edge=Math.exp(-Math.pow((local-.04)/.14,2)),gleam=Math.exp(-Math.pow((v-.52-.12*Math.sin(x*.18))/.08,2));rgb=tint.map(a=>a*light*(.92+.20*v)+edge*85+gleam*55);emit=1;}
  for(let k=0;k<3;k++)base[i+k]=clamp(rgb[k]);base[i+3]=255;spec[i+3]=clamp(255*(1-emit));
 }return {base,spec,S};
}
function boostEmissionDDS(bytes){
 const out=bytes.slice(),d=new DataView(out.buffer,out.byteOffset,out.byteLength);
 if(d.getUint32(0,true)!==0x20534444||d.getUint32(84,true)!==0x35545844||(out.length-128)%16)throw Error("Expected DXT5");
 const lift=a=>Math.round(255*Math.pow(a/255,2.4));
 for(let i=128;i<out.length;i+=16){
  const a=out[i],b=out[i+1];let x=lift(a),y=lift(b);
  if(a>b&&x<=y){if(x<255)x=y+1;else y=x-1;}
  out[i]=x;out[i+1]=y;
 }
 return out;
}
module.exports={encodeDDS,atlas,boostEmissionDDS};

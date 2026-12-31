function decodePng(png){
 const dv=new DataView(png.buffer,png.byteOffset,png.byteLength),w=dv.getUint32(16),h=dv.getUint32(20);
 if(png[24]!==8||png[25]!==6||png[28]!==0)throw Error("unexpected PNG format");
 let chunks=[],length=0;for(let p=8;p<png.length;){let n=dv.getUint32(p),t=String.fromCharCode(...png.slice(p+4,p+8));if(t==="IDAT"){chunks.push(png.slice(p+8,p+8+n));length+=n;}p+=n+12;}
 const a=new Uint8Array(length);let off=0;for(const c of chunks){a.set(c,off);off+=c.length;}
 let p=16,out=[];
 function bits(n){let v=0;for(let i=0;i<n;i++,p++)v|=((a[p>>3]>>(p&7))&1)<<i;return v;}
 function huff(lens){let count=Array(16).fill(0),next=Array(16).fill(0),m=new Map();for(let x of lens)if(x)count[x]++;let c=0;for(let i=1;i<=15;i++){c=(c+count[i-1])<<1;next[i]=c;}for(let i=0;i<lens.length;i++){let l=lens[i];if(l)m.set((1<<l)|next[l]++,i);}return m;}
 function sym(t){let c=1;for(let i=1;i<=15;i++){c=(c<<1)|bits(1);if(t.has(c))return t.get(c);}throw Error("bad huffman");}
 const lb=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],le=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],db=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],de=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
 let last;do{last=bits(1);let type=bits(2),lt,dt;if(type===0){p=(p+7)&~7;let len=bits(16);bits(16);for(let i=0;i<len;i++)out.push(bits(8));continue;}if(type===1){lt=huff(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8));dt=huff(Array(32).fill(5));}else if(type===2){let nl=bits(5)+257,nd=bits(5)+1,nc=bits(4)+4,order=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],cl=Array(19).fill(0);for(let i=0;i<nc;i++)cl[order[i]]=bits(3);let ct=huff(cl),lens=[];while(lens.length<nl+nd){let s=sym(ct);if(s<16)lens.push(s);else{let n=s===16?bits(2)+3:s===17?bits(3)+3:bits(7)+11,v=s===16?lens[lens.length-1]:0;while(n--)lens.push(v);}}lt=huff(lens.slice(0,nl));dt=huff(lens.slice(nl));}else throw Error("block type");while(true){let s=sym(lt);if(s<256)out.push(s);else if(s===256)break;else{let i=s-257,len=lb[i]+bits(le[i]),d=sym(dt),dist=db[d]+bits(de[d]);while(len--)out.push(out[out.length-dist]);}}}while(!last);
 if(out.length!==h*(w*4+1))throw Error("PNG size");
 const pix=new Uint8Array(w*h*4);function paeth(a,b,c){let p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;}
 for(let y=0;y<h;y++){let off=y*(w*4+1),f=out[off];for(let x=0;x<w*4;x++){let i=y*w*4+x,a=x>=4?pix[i-4]:0,b=y?pix[i-w*4]:0,c=y&&x>=4?pix[i-w*4-4]:0;pix[i]=(out[off+x+1]+(f===0?0:f===1?a:f===2?b:f===3?Math.floor((a+b)/2):paeth(a,b,c)))&255;}}
 return {w,h,pix};
}
function decodeDDS(bytes){
 const d=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),h=d.getUint32(12,true),w=d.getUint32(16,true),format=String.fromCharCode(...bytes.slice(84,88));
 if(!["DXT1","DXT3","DXT5"].includes(format))throw Error("unsupported DDS "+format);
 const pix=new Uint8Array(w*h*4),block=format==="DXT1"?8:16,dec=v=>[((v>>11)&31)*255/31,((v>>5)&63)*255/63,(v&31)*255/31];
 let o=128;
 for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){
  const co=o+(block-8),c0=d.getUint16(co,true),c1=d.getUint16(co+2,true),a=dec(c0),b=dec(c1),four=format!=="DXT1"||c0>c1;
  const pal=four?[a,b,a.map((v,i)=>(2*v+b[i])/3),a.map((v,i)=>(v+2*b[i])/3)]:[a,b,a.map((v,i)=>(v+b[i])/2),[0,0,0]],ci=d.getUint32(co+4,true);
  let aa=0n,ap=[];if(format==="DXT5"){let u=bytes[o],v=bytes[o+1];ap=[u,v];if(u>v){for(let j=1;j<=6;j++)ap.push(((7-j)*u+j*v)/7);}else{for(let j=1;j<=4;j++)ap.push(((5-j)*u+j*v)/5);ap.push(0,255);}for(let j=0;j<6;j++)aa|=BigInt(bytes[o+2+j])<<BigInt(8*j);}
  for(let k=0;k<16;k++){const xx=x+k%4,yy=y+(k>>2);if(xx>=w||yy>=h)continue;let i=(yy*w+xx)*4,c=(ci>>>(2*k))&3;pix.set(pal[c].map(Math.round),i);pix[i+3]=format==="DXT5"?Math.round(ap[Number((aa>>BigInt(k*3))&7n)]):format==="DXT3"?((bytes[o+(k>>1)]>>((k&1)*4))&15)*17:(!four&&c===3?0:255);}
  o+=block;
 }
 return {w,h,pix,format};
}
function fantasySkin(name,source){
 const {w,h,pix}=source,base=pix.slice(),spec=new Uint8Array(pix.length);
 const oak=name.startsWith("oak"),pine=name==="pine",bloom=name==="tree_apple_bloom";
 const tint=oak?[62,226,223]:pine?[94,178,255]:[219,128,255],clamp=x=>Math.round(Math.max(0,Math.min(255,x)));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(y*w+x)*4,r=pix[i],g=pix[i+1],b=pix[i+2],a=pix[i+3],lum=.25*r+.6*g+.15*b;
  const leaf=(oak?x<w*.75:pine||bloom)&&g>r*1.065&&g>b*1.08;
  const flower=bloom&&r>110&&b>r*.66&&Math.abs(r-g)<75;
  let strength=0,rgb=[r,g,b];
  if(leaf){rgb=oak?[r*.83,g*.97,b*.85+g*.18]:pine?[r*.73,g*.91,b*.85+g*.28]:[r*.95,g*.9,b*.95+g*.13];const q=Math.sin(x*.65+y*.28)*Math.cos(y*.51-x*.17);if(lum>65&&q>.86)strength=.38+.25*q;}
  else if(flower){rgb=[r*.98,g*.78+10,b*1.04+12];strength=.28+Math.max(0,Math.sin(x*.36+y*.23))*.30;}
  else if(a>80){rgb=bloom?[r,g,b]:[r*.94,g*.94,b*.96];const fullBark=(!oak&&!pine&&!bloom)||(oak&&x>=w*.75);
    if(fullBark){const u=x/w,v=y/h;for(let j=0;j<(oak?3:5);j++){const cx=(oak?.775:.10)+j*(oak?.082:.17)+.008*Math.sin(v*17+j*1.7)+.004*Math.sin(v*39+j);const d=(u-cx)*w;const gate=.32+.68*Math.max(0,Math.sin(v*9+j*1.8));strength=Math.max(strength,Math.exp(-Math.pow(d/1.05,2))*gate*.94);}}
    else if(!bloom&&lum>42&&Math.sin(x*.52+y*.32)>.987)strength=.38;
  }
  if(a<48)strength=0;
  for(let k=0;k<3;k++)base[i+k]=clamp(rgb[k]*(1-strength)+tint[k]*strength);base[i+3]=a;
  spec[i+3]=clamp(255*(1-strength));
 }
 return {w,h,base,spec};
}
function sha256(bytes){let a=Array.from(bytes),len=a.length;a.push(128);while(a.length%64!==56)a.push(0);a.push(0,0,0,0,(len*8)>>>24,((len*8)>>>16)&255,((len*8)>>>8)&255,(len*8)&255);let H=[],K=[];for(let n=2;K.length<64;n++){let prime=true;for(let i=2;i*i<=n;i++)if(n%i===0){prime=false;break;}if(prime){if(H.length<8)H.push((Math.sqrt(n)%1*4294967296)>>>0);K.push((Math.cbrt(n)%1*4294967296)>>>0);}}const rr=(x,n)=>(x>>>n)|(x<<(32-n));for(let p=0;p<a.length;p+=64){let W=[];for(let i=0;i<16;i++)W.push((a[p+i*4]<<24)|(a[p+i*4+1]<<16)|(a[p+i*4+2]<<8)|a[p+i*4+3]);for(let i=16;i<64;i++){let x=W[i-15],y=W[i-2];W[i]=(W[i-16]+(rr(x,7)^rr(x,18)^(x>>>3))+W[i-7]+(rr(y,17)^rr(y,19)^(y>>>10)))|0;}let [a0,b,c,d,e,f,g,h]=H;for(let i=0;i<64;i++){let t1=(h+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K[i]+W[i])|0,t2=((rr(a0,2)^rr(a0,13)^rr(a0,22))+((a0&b)^(a0&c)^(b&c)))|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a0;a0=(t1+t2)|0;}H=H.map((x,i)=>(x+[a0,b,c,d,e,f,g,h][i])|0);}return H.map(x=>(x>>>0).toString(16).padStart(8,"0")).join("");}
module.exports={decodePng,decodeDDS,fantasySkin,sha256};

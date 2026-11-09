function triangleNormal(a,b,c){
 const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2]; const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
 let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx; const len=Math.hypot(nx,ny,nz)||1; return [nx/len,ny/len,nz/len];
}
function heightmapToBinaryStl(data,widthPx,heightPx,widthMm,depthMm,reliefMm){
 const maxDim=160; const scale=Math.max(widthPx,heightPx)/maxDim; const w=Math.max(20,Math.min(160,Math.round(widthPx/scale))); const h=Math.max(20,Math.min(160,Math.round(heightPx/scale)));
 const sx=widthMm/(w-1),sy=depthMm/(h-1),top=Math.max(.5,Number(reliefMm)),base=1.6,heights=new Float32Array(w*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ox=Math.floor(x*(widthPx-1)/(w-1)),oy=Math.floor(y*(heightPx-1)/(h-1));const gray=data[(oy*widthPx+ox)*4];heights[y*w+x]=base+((255-gray)/255)*top;}
 const tris=[]; const add=(a,b,c)=>tris.push([a,b,c]); const z=(x,y)=>heights[y*w+x];
 for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){const p00=[x*sx,y*sy,z(x,y)],p10=[(x+1)*sx,y*sy,z(x+1,y)],p01=[x*sx,(y+1)*sy,z(x,y+1)],p11=[(x+1)*sx,(y+1)*sy,z(x+1,y+1)];add(p00,p10,p11);add(p00,p11,p01);}
 const b00=[0,0,0],b10=[widthMm,0,0],b01=[0,depthMm,0],b11=[widthMm,depthMm,0]; add(b00,b11,b10);add(b00,b01,b11);
 for(let x=0;x<w-1;x++){let p0=[x*sx,0,z(x,0)],p1=[(x+1)*sx,0,z(x+1,0)],q0=[x*sx,0,0],q1=[(x+1)*sx,0,0];add(p0,q1,p1);add(p0,q0,q1);let a0=[x*sx,depthMm,z(x,h-1)],a1=[(x+1)*sx,depthMm,z(x+1,h-1)],c0=[x*sx,depthMm,0],c1=[(x+1)*sx,depthMm,0];add(a0,a1,c1);add(a0,c1,c0);}
 for(let y=0;y<h-1;y++){let p0=[0,y*sy,z(0,y)],p1=[0,(y+1)*sy,z(0,y+1)],q0=[0,y*sy,0],q1=[0,(y+1)*sy,0];add(p0,p1,q1);add(p0,q1,q0);let a0=[widthMm,y*sy,z(w-1,y)],a1=[widthMm,(y+1)*sy,z(w-1,y+1)],c0=[widthMm,y*sy,0],c1=[widthMm,(y+1)*sy,0];add(a0,c1,a1);add(a0,c0,c1);}
 const buffer=Buffer.alloc(84+tris.length*50); buffer.write("Zvertex3D temporary STL",0,"ascii"); buffer.writeUInt32LE(tris.length,80); let offset=84;
 for(const [a,b,c] of tris){const n=triangleNormal(a,b,c); buffer.writeFloatLE(n[0],offset);buffer.writeFloatLE(n[1],offset+4);buffer.writeFloatLE(n[2],offset+8);offset+=12;for(const p of [a,b,c]){buffer.writeFloatLE(p[0],offset);buffer.writeFloatLE(p[1],offset+4);buffer.writeFloatLE(p[2],offset+8);offset+=12;}buffer.writeUInt16LE(0,offset);offset+=2;}
 return {buffer,vertices:tris.length*3,w,h};
}
module.exports={heightmapToBinaryStl};

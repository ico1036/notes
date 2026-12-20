/* A set of pleated stream surfaces, sampled in material space. */
(function(root){
'use strict'
const {sin,cos,PI,min,max,abs,sqrt,exp,pow,floor}=Math,T=PI*2
const U=288,V=34,W=V+1,L=(U+1)*W,K=4,D=9
function rand32(n){return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
const clamp=x=>x<0?0:x>1?1:x,step=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
class Manifold{
constructor(n){
  this.n=n
  const rnd=rand32(326),bell=()=>rnd()+rnd()+rnd()-1.5
  this.grid=new Float32Array(L*K*4)
  const p=this.cloud=new Float32Array(n*D)
  for(let i=0;i<p.length;i+=D){
    const layer=rnd(),k=layer<.32?0:layer<.61?1:layer<.79?2:3
    const a=rnd()*U,u=rnd(),rim=rnd(),sparse=rnd()
    let b=u
    if(rim<.23)b=(rnd()<.5?0:1)+(rnd()<.5?-1:1)*.09*pow(rnd(),3)
    else if(rim<.67)b=Math.round(b*61)/61+.002*bell()
    else if(rim<.75)b=pow(b,.65)
    b=min(.99999,max(.00001,b))*V
    const glint=rnd()<.021,fuzz=sparse<.11?.1+.73*rnd()**3:sparse<.25?.012+.085*rnd()**3:.001+.006*rnd()**3
    p[i]=(k*L+floor(a)*W+floor(b))*4
    p[i+1]=a%1;p[i+2]=b%1
    p[i+3]=bell()*fuzz;p[i+4]=bell()*fuzz
    p[i+5]=(.18+pow(rnd(),3)*2.7)*(glint?7:1)*(rim<.23?1.25:1)
    p[i+6]=rnd();p[i+7]=bell();p[i+8]=glint?1:0
  }
  this.lut=new Uint8Array(16384)
  for(let i=0;i<16384;i++)this.lut[i]=255*(1-exp(-i/290))
}
size(w,h){
  this.w=w;this.h=h
  if(this.gpu){this.gpu.size(w,h);return}
  this.buf=new Float32Array(w*h*2);this.data=new Uint8ClampedArray(w*h*4)
  this.pixels=new Uint32Array(this.data.buffer)
  this.haze=new Float32Array((Math.ceil(w/6)+2)*(Math.ceil(h/6)+2)*2)
}
frame(input={}){
 const {w,h,buf,grid,cloud,pixels,lut,haze}=this
 const {t=0,seconds=0,swell=.07,drift=.1,air=.04,pulse=0,pan=0,tilt=0,spin=0,zoom=1,full=0,events=[],detail=1}=input
 const s=seconds,sub=step(12,50,s)-step(74,88,s),chase=step(83,105,s)-step(110,121,s)
 const gate=step(110,121,s)-step(150,154,s),fold=step(151,154,s)-step(170,176,s)
 const wings=step(168,176,s)-step(189,194,s),still=step(188,194,s)-step(194,200,s)
 const burst=step(194,200,s)-step(209,215,s),tide=step(208,215,s)-step(225,228,s)
 const knot=step(230,243,s)-step(257,266,s),bloom=step(257,266,s)-step(280,292,s)
 const dust=step(279.36,289,s)-step(292,297,s),close=step(289,293,s)-step(293,300,s)
 const vertical=w<h*.91
 const cx=w*(vertical?.5:.747-.247*full),cy=h*(vertical?.281+.219*full:.492)
 const size=(vertical?min(w*(.405+.035*full),h*(.177+.13*full)):min(h*.337,w*.212)*(1+full*.065))*zoom
 const xs=cos(pan),xz=sin(pan),ys=cos(tilt),yz=sin(tilt)
 const spinAngle=-.51+spin+.085*sin(.32*t)+.2*fold+1.82*tide,ca=cos(spinAngle),sa=sin(spinAngle)
 const squeeze=1+.046*swell+.07*pulse-.31*chase-.45*still-.12*knot+.08*burst
 // An open stream carries loose particles to both edges. The remaining layers close into a loop.
 for(let k=0;k<K;k++){
   const f=k*2.094
   for(let i=0;i<=U;i++){
     const a=i/U*T,l=i/U*2-1,A=a+.035*sin(4*a+t)
     const twist=2*a+.67*sin(3*a-.24*t)+.18*t+f*.44
     const c=cos(A),d=sin(A),mol=sin(3*a-.66*t+f),deep=cos(2*a+.44*t+f)
     const twist2=sin(7*a+f+.51*t),amp=.96+.12*mol+.051*twist2
     const pleat=sin(3*a+f*.47+.32*t),alpha=.38+.62*(.5+.5*sin(2*a-.4*t+f))**2
     const sheen=.53+.47*cos(a*2-t*.27+f)
     const petals=cos(9*a+f+.15*t)
     for(let j=0;j<=V;j++){
       const v=j/V*2-1,edge=v*v,vary=v*2.9+twist
       const wisp=sin(v*4.36+4*a+.41*t+f)
       const lace=sin(10*v+7*a+f-.57*t)+.44*sin(17*v-11*a+.38*t)
       const flare=sin(v*2+twist)
       let r=.789+.098*pleat+.082*deep+.064*mol+.03*twist2
       r+=v*(.245+.099*cos(twist))+.109*wisp+.043*lace+(.16+.064*sub)*flare+.049*drift*twist2+.065*pulse
       let theta=A+.14*v+.15*mol+.071*flare+.04*lace+.11*sin(twist)
       let z=.33*sin(a*2+f+.24*t)+.15*deep+.22*flare+.22*v*cos(twist)+.18*wisp
       let x,y
       const shape=gate+fold+wings+burst+tide+knot+bloom
       if(shape>0){
         const R=gate*(.78+.083*twist2+.2*v+.09*flare+.049*lace+.1*pulse)
           +fold*(.59+.26*sin(5*a+f+t*.65)+.14*v+.18*wisp+.028*lace)
           +wings*(.52+.51*abs(c)+.21*v+.11*flare)
           +burst*(.31+.68*(1+v)*.5+.24*twist2+.2*petals+.135*wisp+.12*pulse)
           +tide*(.58+.27*v+.2*flare+.16*mol+.058*lace)
           +knot*(.62+.27*deep+.28*v+.097*flare+.12*drift*twist2)
           +bloom*(.085+(.5+.5*v)*(.99+.2*petals+.11*wisp+.065*lace+.13*pulse))
         r=r*(1-shape)+R
         theta=theta*(1-shape)+shape*A+gate*(v*.43+.26*deep+1.2*sin(t*.43))+fold*(.5*flare+v*.19)+wings*.22*wisp
             +burst*(.15*v+.1*flare+.72*sin(t*.24))+tide*(f*.71+v+.39*wisp+(k-1)*.84*sin(t*.4))
             +knot*(.52*deep+v*.22)+bloom*(v*.71+f*.32+.091*flare+.66*sin(.21*t))
       }
       x=r*cos(theta)*(1.085-.16*knot+.25*wings);y=r*sin(theta)*(.917-.44*wings+.16*knot)
       x+=z*(.19+.14*sub)+.07*flare;y+=.14*z+.041*lace+.17*chase*mol
       if(k===3){
         x=l*(vertical?2.7:4.7)-.79
         const dir=vertical?.063:.36
         y=.71+.285*sin(1.62*x+t*.16)+.096*sin(3.3*x+v+t*.28)+v*(.21+.105*sin(1.7*x+t*.2))+.064*lace+.027*wisp
         y-=dir*.37*x+.39*gate+.53*burst+.27*tide
         z=.14*flare+.4*v+.36*sin(x*1.73)
         let u=x*ca-y*sa,q=x*sa+y*ca
         const a1=vertical?.63:.35
         x=u*cos(a1)-q*sin(a1);y=q*cos(a1)+u*sin(a1)
       }
       const depth=z*xs-x*xz
       const X=x*xs+z*xz,Y=y*ys-depth*yz,Z=y*yz+depth*ys
       const b=1/(1-.17*Z)
       let px=cx+(k===3?X:X*ca-Y*sa)*size*b*squeeze
       let py=cy+(k===3?Y:Y*ca+X*sa)*size*b*squeeze
       for(const e of events){
         const dx=(px-e.x)/size,dy=(py-e.y)/size,dist=sqrt(dx*dx+dy*dy)
         const g=(dist-e.r)*6.7
         if(abs(g)>3)continue
         const bump=e.amp*exp(-g*g)*size*.103/(dist+.11)
         px+=dx*bump;py+=dy*bump
       }
       let warmth=clamp(.42+.58*sin(a-.38+.15*t+f*.23)+.27*v+.18*wisp+.14*deep-.28*gate+.36*bloom+.15*air)
       let glow=(.5+.67*alpha+.25*wisp)*(.46+.54*sheen)*(.59+.61*edge)*max(.18,.95+.65*Z)*(.82+.16*lace)
       if(k===3){warmth=.71+.24*wisp;glow=(.162+.259*(1+flare))*(.68+.32*mol)*(.34+.64*edge)*(.89+.3*drift)}
       const id=4*(k*L+i*W+j)
       grid[id]=px;grid[id+1]=py;grid[id+2]=glow;grid[id+3]=warmth
     }
   }
 }
 const count=floor(this.n*detail),stride=W*4
 const dose=pow(size/283,1.48)*(318000/count)**.79*(.58+.36*drift+.56*pulse+.08*swell)*(1-.59*chase-.69*still-.29*knot)*(1-.23*close)
 const scatter=.93+air*.82+pulse*.66+1.4*burst
 if(this.gpu){this.gpu.draw(w,h,cx,cy,size,t,air,dust,dose,scatter,count);return}
 buf.fill(0)
 this.paint(w,h,buf,grid,cloud,pixels,lut,haze,cx,cy,size,t,air,dust,dose,scatter,count,stride)
 return this.data
}
paint(w,h,buf,grid,cloud,pixels,lut,haze,cx,cy,size,t,air,dust,dose,scatter,count,stride){
 for(let m=0;m<D*count;m+=D){
   const id=cloud[m]|0,u=cloud[m+1],v=cloud[m+2],b=id+stride
   const v0=(1-u)*(1-v),v1=(1-u)*v,v2=u*(1-v),v3=u*v
   const dx=cloud[m+3],dy=cloud[m+4],glint=cloud[m+8],rand=cloud[m+6]
   let x=grid[id]*v0+grid[id+4]*v1+grid[b]*v2+grid[b+4]*v3
   let y=grid[id+1]*v0+grid[id+5]*v1+grid[b+1]*v2+grid[b+5]*v3
   const loose=1+dust*(rand-.3)*1.7
   x=cx+(x-cx)*loose+size*(dx*(scatter+dust*6)+dust*cloud[m+7]*.79)
   y=cy+(y-cy)*loose+size*(dy*(scatter+dust*5)+dust*(rand-.5))
   if(x<1||x>w-2||y<1||y>h-2)continue
   const i=x|0,j=y|0,X=x-i,Y=y-j,ix=2*(i+j*w),up=ix+2*w
   const power=(grid[id+2]*v0+grid[id+6]*v1+grid[b+2]*v2+grid[b+6]*v3)*dose*cloud[m+5]
   const heat=clamp(grid[id+3]+.16*cloud[m+7])
   const energy=glint?power*(1.17+sin(376*rand+t*(2+rand*3))+.9*air):power
   const a=energy*(1-heat),c=energy*heat
   const p=(1-X)*(1-Y),q=X*(1-Y),r=(1-X)*Y,e=X*Y
   buf[ix]+=a*p;buf[ix+1]+=c*p;buf[ix+2]+=a*q;buf[ix+3]+=c*q
   buf[up]+=a*r;buf[up+1]+=c*r;buf[up+2]+=a*e;buf[up+3]+=c*e
 }
 // Fine continuous streamlines join grains along the same folds.
 for(let k=0;k<K;k++)for(let v=0;v<=V;v++){
   let id=(k*L+v)*4
   const bright=(v===0||v===V?1.25:.1+.29*(.5+.5*sin(v*36+k))**5)*(1-.98*dust)
   for(let i=0;i<U;i++,id+=stride){
     let x=grid[id],y=grid[id+1]
     const dx=grid[id+stride]-x,dy=grid[id+stride+1]-y
     const len=1+(max(abs(dx),abs(dy))|0)
     if(len>Math.max(w,h)*.15)continue
     const m=dose*grid[id+2]*bright
     const c=m*grid[id+3],a=m-c
     const sx=dx/len,sy=dy/len
     for(let j=0;j<len;j++,x+=sx,y+=sy){
       if(x<1||x>w-2||y<1||y>h-2)continue
       const X=x-(x|0),Y=y-(y|0),ix=2*((x|0)+(y|0)*w),up=ix+2*w
       const b=(1-X)*(1-Y),d=X*(1-Y),r=(1-X)*Y,e=X*Y
       buf[ix]+=a*b;buf[ix+1]+=c*b;buf[ix+2]+=a*d;buf[ix+3]+=c*d
       buf[up]+=a*r;buf[up+1]+=c*r;buf[up+2]+=a*e;buf[up+3]+=c*e
     }
   }
 }
 this.finish(w,h,buf,pixels,lut,haze)
}
finish(w,h,buf,pixels,lut,haze){
 const sw=(Math.ceil(w/6)+2)*2
 haze.fill(0)
 for(let j=0,i=0;j<h;j++){
   const row=floor(j/6)*sw
   for(let x=0;x<w;x++,i+=2){const a=row+floor(x/6)*2;haze[a]+=buf[i];haze[a+1]+=buf[i+1]}
 }
 for(let l=0;l<4;l++){
   for(let i=2;i<haze.length-2;i++)haze[i]=haze[i]*.48+.26*(haze[i-2]+haze[i+2])
   for(let i=sw;i<haze.length-sw;i++)haze[i]=haze[i]*.48+.26*(haze[i-sw]+haze[i+sw])
 }
 for(let j=0,i=0;j<h;j++){
   const base=floor(j/6)*sw,fy=(j%6+.5)/6
   for(let x=0;x<w;x++,i++){
      const a=base+floor(x/6)*2,fx=(x%6+.5)/6,m0=(1-fx)*(1-fy),m1=fx*(1-fy),m2=(1-fx)*fy,m3=fx*fy
      const u=buf[2*i]+.014*(haze[a]*m0+haze[a+2]*m1+haze[a+sw]*m2+haze[a+sw+2]*m3)
      const v=buf[2*i+1]+.014*(haze[a+1]*m0+haze[a+3]*m1+haze[a+sw+1]*m2+haze[a+sw+3]*m3)
      const r=lut[min(16383,(u*186+v*520)|0)],g=lut[min(16383,(u*274+v*188)|0)],b=lut[min(16383,(u*392+v*86)|0)]
      pixels[i]=0xff000000|(min(255,8+b)<<16)|(min(255,6+g)<<8)|min(255,5+r)
   }
 }
 return this.data
}
}
root.Manifold=Manifold
})(typeof module==='undefined'?window:module.exports)

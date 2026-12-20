/* A floating-point light buffer lets filaments overlap without hard clipping.
   Positions share the exact same grid as the software renderer. */
function createOptics(canvas,scene){
 const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,failIfMajorPerformanceCaveat:true})
 if(!gl||!gl.getExtension('EXT_color_buffer_float'))return null
 const V=gl.VERTEX_SHADER,F=gl.FRAGMENT_SHADER
 function shader(type,body){
   const result=gl.createShader(type)
   gl.shaderSource(result,'#version 300 es\nprecision highp float;\nprecision highp int;\n'+body)
   gl.compileShader(result)
   if(!gl.getShaderParameter(result,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(result))
   return result
 }
 function link(vertex,frag){
   const p=gl.createProgram()
   gl.attachShader(p,shader(V,vertex));gl.attachShader(p,shader(F,frag))
   gl.linkProgram(p)
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
   return p
 }
 const user=link(`
   layout(location=0) in vec4 seed;
   layout(location=1) in vec4 grain;
   layout(location=2) in float star;
   uniform highp sampler2D mesh;
   uniform vec2 screen,center;
   uniform float scale,scatter,exposure,dust,time,air;
   uniform int line;
   out vec2 energy;
   out vec2 pos;
   void main(){
     vec2 xy;
     float heat,light;
     if(line==1){
       int layer=gl_VertexID/(35*288*2);
       int local=gl_VertexID%(35*288*2);
       int j=local/576;
       int i=(local%576)/2+local%2;
       vec4 g=texelFetch(mesh,ivec2(j,i+289*layer),0);
       xy=g.xy;
       heat=g.w;
       light=g.z*exposure*(j==0||j==34?1.25:.1+.29*pow(.5+.5*sin(float(j*36+layer)),5.))*(1.-.98*dust);
       gl_PointSize=1.;
     }else{
       int id=int(seed.x)*1/4;
       ivec2 p=ivec2(id%35,id/35);
       vec4 A=texelFetch(mesh,p,0),B=texelFetch(mesh,p+ivec2(1,0),0);
       vec4 C=texelFetch(mesh,p+ivec2(0,1),0),D=texelFetch(mesh,p+ivec2(1,1),0);
       vec4 g=mix(mix(A,B,seed.z),mix(C,D,seed.z),seed.y);
       xy=center+(g.xy-center)*(1.+dust*(grain.z-.3)*1.7)+
          scale*(vec2(seed.w,grain.x)*(scatter+dust*vec2(6.,5.))+dust*vec2(grain.w*.79,grain.z-.5));
       heat=clamp(A.w+.16*grain.w,0.,1.);
       light=g.z*grain.y*exposure;
       if(star>.5)light*=1.17+sin(376.*grain.z+time*(2.+grain.z*3.))+.9*air;
       gl_PointSize=2.;
     }
     pos=vec2(xy.x,screen.y-xy.y);
     gl_Position=vec4(2.*pos/screen-1.,0.,1.);
     energy=light*vec2(1.-heat,heat);
   }`,`
   in vec2 energy;
   in vec2 pos;
   uniform int line;
   out vec4 frag;
   void main(){
     vec2 area=max(vec2(0.),1.-abs(gl_FragCoord.xy-pos));
     frag=vec4(energy*(line==1?1.:area.x*area.y),0.,1.);
   }`)
 const finish=link(`
    out vec2 uv;
    void main(){
      uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
      gl_Position=vec4(uv*2.-1.,0.,1.);
    }`,`
    in vec2 uv;
    uniform highp sampler2D lightmap;
    out vec4 frag;
    void main(){
      vec2 light=textureLod(lightmap,uv,0.).xy+.32*textureLod(lightmap,uv,3.).xy+.20*textureLod(lightmap,uv,4.).xy;
      vec3 color=vec3(5.,6.,8.)/255.+1.-exp(-(vec3(186.,274.,392.)*light.x+vec3(520.,188.,86.)*light.y)/290.);
      frag=vec4(color,1.);
    }`)
 const vars={}
 for(const id of ['screen','center','scale','scatter','exposure','dust','time','air','line'])vars[id]=gl.getUniformLocation(user,id)
 const vao=gl.createVertexArray(),buffer=gl.createBuffer()
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
 gl.bufferData(gl.ARRAY_BUFFER,scene.cloud,gl.STATIC_DRAW)
 for(let i=0;i<3;i++){
   gl.enableVertexAttribArray(i)
   gl.vertexAttribPointer(i,i===2?1:4,gl.FLOAT,false,36,16*i)
 }
 gl.bindVertexArray(null)
 const tex=()=>{const obj=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,obj)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   return obj}
 const mesh=tex()
 gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,35,289*4)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST)
 const fb=gl.createFramebuffer()
 let texture
 return {
  size(w,h){
    if(texture)gl.deleteTexture(texture)
    texture=tex()
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
    gl.texStorage2D(gl.TEXTURE_2D,5,gl.RGBA16F,w,h)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,4)
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0)
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Frame format unavailable')
    gl.viewport(0,0,w,h)
  },
  draw(w,h,cx,cy,scale,t,air,dust,dose,scatter,count){
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)
    gl.bindTexture(gl.TEXTURE_2D,mesh)
    gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,35,289*4,gl.RGBA,gl.FLOAT,scene.grid)
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE)
    gl.useProgram(user)
    gl.uniform2f(vars.screen,w,h);gl.uniform2f(vars.center,cx,cy)
    gl.uniform1f(vars.scale,scale);gl.uniform1f(vars.scatter,scatter)
    gl.uniform1f(vars.exposure,dose);gl.uniform1f(vars.dust,dust)
    gl.uniform1f(vars.time,t);gl.uniform1f(vars.air,air)
    gl.bindVertexArray(vao)
    gl.uniform1i(vars.line,0);gl.drawArrays(gl.POINTS,0,count)
    gl.bindVertexArray(null)
    gl.uniform1i(vars.line,1);gl.drawArrays(gl.LINES,0,4*35*288*2)
    gl.disable(gl.BLEND)
    gl.bindFramebuffer(gl.FRAMEBUFFER,null)
    gl.bindTexture(gl.TEXTURE_2D,texture)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.useProgram(finish);gl.drawArrays(gl.TRIANGLES,0,3)
  }
 }
}

(()=>{
'use strict'
const $=id=>document.getElementById(id),root=document.body,art=$('art'),stage=$('cover')
let field=$('field'),ctx
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(pointer:coarse)').matches
const limit=(v,a,b)=>Math.max(a,Math.min(b,v)),scene=new Manifold(small?174000:337000)
function software(){
 const target=field.cloneNode(false)
 field.replaceWith(target);field=target
 scene.gpu=null
 ctx=field.getContext('2d',{alpha:false,willReadFrequently:true})
}
try{scene.gpu=createOptics(field,scene)}catch(e){scene.gpu=null}
if(!scene.gpu)software()
else field.addEventListener('webglcontextlost',()=>{software();resize()},{once:true})
let pixels,elapsed=0,anim=!reduce.matches,visible=true,dirty=true,last=0
let dx=0,dy=0,pan=0,tilt=0,zoom=1,zGoal=1,sx=0,sy=0,cinema=false,full=0,drag,showUntil=0
let activeMilliseconds=0,countedFrames=0
let level=1,slow=0,quality=1,scrollOffset=0,phase=0
const pulses=[],touch=new Map()
const playPath='M8 5L19 12 8 19Z', pausePath='M9 6v12M15 6v12'
function button(id,active,action){
 const item=$(id),path=item.querySelector('path')
 item.ariaLabel=(active?'Pause ':'Resume ')+action
 item.title=item.ariaLabel
 path.setAttribute('d',active?pausePath:playPath)
 path.setAttribute('fill',active?'none':'currentColor')
 path.setAttribute('stroke-width',active?'2.8':'1')
}
function setMotionIcon(){
 button('pause',anim,'motion')
}
function setMotion(run){
 anim=run;dirty=true;setMotionIcon()
 $('fps-label').textContent=run?'— FPS':'STATIC'
 activeMilliseconds=0;countedFrames=0;last=0
}
$('pause').onclick=()=>setMotion(!anim)
reduce.addEventListener('change',e=>setMotion(!e.matches))
setMotion(anim)
function resize(){
 const w=art.clientWidth,h=art.clientHeight
 const d=Math.min(devicePixelRatio||1.1,2,Math.sqrt((scene.gpu?(small?1250000:2450000):(small?790000:1470000))*quality/(w*h)))
 field.width=Math.round(w*d);field.height=Math.round(h*d)
 try{scene.size(field.width,field.height)}catch(e){software();scene.size(field.width,field.height)}
 if(!scene.gpu)pixels=new ImageData(scene.data,field.width,field.height)
 dirty=true
}
function menu(open){
  root.classList.toggle('menu-on',open)
  $('burger').setAttribute('aria-expanded',String(open))
}
$('burger').onclick=()=>menu(!root.classList.contains('menu-on'))
$('links').onclick=()=>menu(false)
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.site-header'))menu(false)})
function flash(){
 if(!cinema)return
 root.classList.add('show-ui')
 clearTimeout(showUntil);showUntil=setTimeout(()=>root.classList.remove('show-ui'),2400)
}
function expand(on){
 cinema=on;dirty=true;menu(false)
 root.classList.toggle('immersive',on)
 $('expand').setAttribute('aria-pressed',String(on))
 $('expand').title=$('expand').ariaLabel=on?'Exit immersive view':'Immersive view'
 $('expand').querySelector('path').setAttribute('d',on?'M3 8h5V3m8 0v5h5m0 8h-5v5M8 21v-5H3':'M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5')
 $('paper').inert=on;document.querySelector('footer').inert=on
 if(on){
   window.scrollTo({top:0,behavior:'instant'})
   document.documentElement.requestFullscreen?.().catch(()=>{})
   flash()
 }else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 if(!anim)full=on?1:0
 requestAnimationFrame(resize)
}
$('expand').onclick=()=>expand(!cinema)
document.addEventListener('fullscreenchange',()=>{if(cinema&&!document.fullscreenElement)expand(false)})
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'){menu(false);if(cinema)expand(false)}
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target.closest('input,button,a'))return
 if(e.key.toLowerCase()==='f'&&visible)expand(!cinema)
 if(e.code==='Space'&&cinema){e.preventDefault();setMotion(!anim)}
})
const dist=()=>{const [a,b]=[...touch.values()];return Math.max(6,Math.hypot(a.x-b.x,a.y-b.y))}
let pinch
art.addEventListener('pointerdown',e=>{
 if(e.button!==0)return
 touch.set(e.pointerId,{x:e.clientX,y:e.clientY})
 art.setPointerCapture(e.pointerId)
 if(touch.size===1)drag={id:e.pointerId,x:e.clientX,y:e.clientY,px:dx,py:dy,moved:false}
 if(touch.size===2){pinch={d:dist(),z:zGoal};drag=null}
 flash()
})
art.addEventListener('pointermove',e=>{
 flash()
 if(touch.has(e.pointerId))touch.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(touch.size>1){zGoal=limit(pinch.z*dist()/pinch.d,.55,1.55);dirty=true;return}
 if(drag&&drag.id===e.pointerId){
   const x=e.clientX-drag.x,y=e.clientY-drag.y,d=Math.min(art.clientWidth,art.clientHeight)
   if(Math.hypot(x,y)>5)drag.moved=true
   dx=drag.px+x*3.1/d;dy=drag.py-y*3.1/d
   dirty=true
 }else if(e.pointerType==='mouse'&&anim){
   sx=(e.clientX/innerWidth-.5)*.32;sy=(e.clientY/innerHeight-.5)*.31
 }
})
function lift(e){
 if(!touch.delete(e.pointerId))return
 if(drag&&!drag.moved&&e.type==='pointerup'){
   const a=art.getBoundingClientRect()
   pulses.push({x:(e.clientX-a.left)/a.width,y:(e.clientY-a.top)/a.height,at:performance.now()})
   if(pulses.length>3)pulses.shift()
   if(!anim)dx+=.22
 }
 drag=null;dirty=true
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])art.addEventListener(event,lift)
art.addEventListener('pointerleave',()=>{sx=0;sy=0})
art.addEventListener('dblclick',()=>{dx=dy=sx=sy=0;zGoal=1;dirty=true})
const anchors=[...document.querySelectorAll('#links a[href^="#"]')].map(a=>[a,document.querySelector(a.hash)])
function scroll(){
 const h=stage.clientHeight
 visible=scrollY<h+60;scrollOffset=limit(scrollY/h,0,1)
 root.classList.toggle('scrolled',scrollY>50)
 const current=anchors.filter(([,el])=>el.getBoundingClientRect().top<innerHeight*.4).sort((a,b)=>b[1].offsetTop-a[1].offsetTop)[0]
 anchors.forEach(([a])=>{if(a===current?.[0])a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
window.addEventListener('scroll',scroll,{passive:true})
window.addEventListener('resize',()=>{scroll();resize()})
function frame(now){
 requestAnimationFrame(frame)
 if(!visible||document.hidden||(!anim&&!dirty))return
 if(!dirty&&now-last<1000/(small?36:60)-2)return
 const delta=last?now-last:0
 const begin=performance.now(),dt=limit(delta/1000,0,.22)
 last=now
 if(delta>0&&delta<350&&anim){activeMilliseconds+=delta;countedFrames++}
 if(activeMilliseconds>=950){
    $('fps-label').textContent=Math.round(countedFrames*1000/activeMilliseconds)+' FPS'
    activeMilliseconds=0;countedFrames=0
 }
 const blend=anim?1-Math.exp(-dt*9):1
 pan+=(dx+sx-pan)*blend;tilt+=(dy+sy-tilt)*blend
 full+=((cinema?1:0)-full)*blend;zoom+=(zGoal-zoom)*blend
 // The long morph and the shorter ripples move independently.
 if(anim){
   elapsed+=dt*(.44+.065*Math.sin(phase*.081)+.19*full)
   phase=(phase+dt*(2.7+.8*full))%300
 }
 const swell=.26+.18*Math.sin(elapsed*.74)+.065*Math.sin(elapsed*1.89)
 const drift=.29+.16*Math.sin(elapsed*.31)+.08*Math.sin(elapsed*1.1)
 const air=.15+.115*Math.sin(elapsed*.86)
 const pulse=.13*(.5+.5*Math.cos(elapsed*2.16))**3
 const events=[]
 for(let i=pulses.length-1;i>=0;i--){
    const q=pulses[i],u=Math.max(0,(now-q.at)/1520)
    if(u>1){pulses.splice(i,1);continue}
    if(anim)events.push({x:q.x*scene.w,y:q.y*scene.h,r:u*4.7,amp:1.08*(1-u)})
 }
 scene.frame({t:elapsed,seconds:phase,swell,drift,air,pulse,pan,tilt,spin:scrollOffset*.82,zoom:zoom*(1+scrollOffset*.24),full,events,detail:level})
 if(!scene.gpu)ctx.putImageData(pixels,0,0)
 if(!field.className)field.className='painted'
 dirty=false
 const ms=performance.now()-begin
 if(ms>90||(delta>82&&delta<350))slow+=3;else if(ms>37||(delta>59&&delta<350))slow++;else slow=Math.max(0,slow-.2)
 if(slow>15&&quality>(scene.gpu?.55:.335)){
   quality*=.79;level=Math.max(.34,level*.79);slow=0;resize()
 }
}
scroll();resize();requestAnimationFrame(frame)
})()

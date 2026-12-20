(()=>{
'use strict'
const tr=LabLang.get
const $=id=>document.getElementById(id),root=document.body,art=$('art')
let field=$('field'),ctx
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(pointer:coarse), (max-width: 830px)').matches
const limit=(v,a,b)=>Math.max(a,Math.min(b,v))
let scene
function startScene(){
 if(scene)return
 scene=new Manifold(small?150000:337000)
function software(){
 const target=field.cloneNode(false)
 field.replaceWith(target);field=target
 scene.gpu=null
 ctx=field.getContext('2d',{alpha:false,willReadFrequently:true})
}
try{scene.gpu=createOptics(field,scene)}catch(e){scene.gpu=null}
if(!scene.gpu)software()
else field.addEventListener('webglcontextlost',()=>{software();resize()},{once:true})
}
let pixels,elapsed=0,anim=!reduce.matches,visible=false,dirty=true,last=0
let dx=0,dy=0,pan=0,tilt=0,zoom=1,zGoal=1,sx=0,sy=0,cinema=false,full=0,drag,showUntil=0
let level=1,slow=0,quality=1,phase=0
const pulses=[],touch=new Map()
const playPath='M8 5L19 12 8 19Z', pausePath='M9 6v12M15 6v12'
function button(id,active,action){
 const item=$(id),path=item.querySelector('path')
 item.ariaLabel=tr(id==='pause'?(active?'motionOff':'motionOn'):(active?'pause':'resume'))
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
 last=0
}
$('pause').onclick=()=>setMotion(!anim)
reduce.addEventListener('change',e=>setMotion(!e.matches))
setMotion(anim)
function resize(){
 const w=art.clientWidth,h=art.clientHeight
 if(!w||!h||!scene)return
 const d=Math.min(devicePixelRatio||1.1,2,Math.sqrt((scene.gpu?(small?1250000:2450000):(small?790000:1470000))*quality/(w*h)))
 const nextW=Math.round(w*d),nextH=Math.round(h*d)
 if(scene.w===nextW&&scene.h===nextH&&(scene.gpu||pixels))return
 field.width=nextW;field.height=nextH
 try{scene.size(field.width,field.height)}catch(e){software();scene.size(field.width,field.height)}
 if(!scene.gpu)pixels=new ImageData(scene.data,field.width,field.height)
 dirty=true
}
// Stream through the browser's media player. The light score is optional and cannot block playback.
const music=$('music'),sound=$('sound'),position=$('position'),scrub=position.parentElement
const errorNote=$('player-error')
let energy,started=false,buffering=false,scrubbing=false
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
function showPosition(t){
 $('at').textContent=clock(t)
 position.style.setProperty('--played',limit(t/3,0,100)+'%')
 position.setAttribute('aria-valuetext',clock(t)+' / 5:00')
 if(!scrubbing)position.value=t
}
function playbackState(){
 const on=!music.paused&&!music.ended
 button('sound',on,'Holdout III')
 if(!on&&!started)sound.title=sound.ariaLabel=tr('play')
 if(music.ended)sound.title=sound.ariaLabel=tr('replay')
 $('score').classList.toggle('listening',on&&!buffering)
 $('track-title').textContent=buffering&&on?tr('loading'):'Holdout III'
 scrub.hidden=!started||music.ended||!!music.error
 if(!scrubbing)showPosition(music.currentTime)
}
function playbackError(){
 buffering=false
 errorNote.hidden=false
 music.pause()
 playbackState()
}
function loadEnergy(){
 fetch('holdout-iii.bin').then(r=>r.ok?r.arrayBuffer():null).then(b=>{
  if(b?.byteLength===60000)energy=new Uint8Array(b)
 }).catch(()=>{}) // Playback and the section choreography do not depend on the band data.
}
function startTrack(at){
 errorNote.hidden=true
 if(!music.hasAttribute('src')||music.error)music.src=music.dataset.src
 if(at!=null)music.currentTime=at
 else if(music.ended)music.currentTime=0
 // iOS requires play() in the tap, before any asynchronous work.
 const attempt=music.play()
 attempt?.catch(e=>{if(e.name!=='AbortError')playbackError()})
 if(!energy)loadEnergy()
}
sound.addEventListener('click',()=>{
 flash()
 if(!music.paused&&!music.ended){music.pause();return}
 startTrack()
})
document.addEventListener('click',event=>{
 const cue=event.target.closest('button[data-cue]')
 if(cue)startTrack(Number(cue.dataset.cue))
})
music.addEventListener('error',playbackError)
music.addEventListener('playing',()=>{started=true;buffering=false;errorNote.hidden=true;playbackState()})
music.addEventListener('waiting',()=>{buffering=true;playbackState()})
for(const key of ['play','pause','ended','seeked'])music.addEventListener(key,playbackState)
music.addEventListener('timeupdate',()=>{if(!scrubbing)showPosition(music.currentTime)})
position.oninput=()=>{scrubbing=true;showPosition(+position.value)}
position.onchange=()=>{scrubbing=false;music.currentTime=+position.value;showPosition(music.currentTime)}
position.onpointercancel=position.onblur=()=>{scrubbing=false;showPosition(music.currentTime)}
window.addEventListener('pageshow',playbackState)

// The same four-note motif returns as a ring, a folded surface and a radial bloom.
// Map 136 BPM bar positions to the continuous shape timeline used by the silent cover.
const cues=[[0,0],[16,20],[40,76],[44,96],[47.96,111],[48.18,121],[56,140],
 [64,151],[65,154],[80,171],[84,176],[104,185],[120,190],[124,192],
 [127,194],[128,194],[128.23,200],[136,209],[140,215],[144,228],[150,250],
 [151.9,257],[152.4,266],[160,281],[166,290],[170,300]]
function chapter(time){
 const bar=time*136/240
 let i=1
 while(i<cues.length-1&&bar>cues[i][0])i++
 const [a,x]=cues[i-1],[b,y]=cues[i]
 return x+(y-x)*limit((bar-a)/(b-a),0,1)
}
function energyAt(time,band){
 const f=limit(time*50,0,14999),i=Math.floor(f),a=energy[i*4+band],b=energy[Math.min(14999,i+1)*4+band]
 return (a+(b-a)*(f-i))/255
}

function flash(){
 if(!cinema)return
 root.classList.add('show-ui')
 clearTimeout(showUntil);showUntil=setTimeout(()=>root.classList.remove('show-ui'),2400)
}
function expand(on){
 cinema=on;dirty=true;
 root.classList.toggle('immersive',on)
 $('expand').setAttribute('aria-pressed',String(on))
 $('expand').title=$('expand').ariaLabel=tr(on?'exit':'full')
 $('expand').querySelector('path').setAttribute('d',on?'M3 8h5V3m8 0v5h5m0 8h-5v5M8 21v-5H3':'M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5')
 $('content').inert=on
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
 if(e.key==='Escape'){if(cinema)expand(false)}
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target.closest('input,button,a,select'))return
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
// Pages are usable without this transition. With it the player stays mounted while the URL changes.
const legacy={geo:'geo.html',founder:'about.html',publications:'about.html#publications',
 evidence:'quant.html#evidence',dispatches:'notes.html',research:'about.html#research',tracks:'./',cover:'./'}
const cache=new Map(),homePath=new URL('./',location.href).pathname
function cachePage(doc,path){
 const main=doc.querySelector('main[data-view]')
 if(!main)throw new Error('Incomplete document')
 const meta=[...doc.head.querySelectorAll('[name="description"],[property^="og:"],link[rel="canonical"],script[type="application/ld+json"]')]
 const page={main,meta,title:doc.title,lang:doc.documentElement.lang}
 cache.set(path,page)
 if(main.dataset.view==='home'){cache.set(homePath,page);cache.set(homePath+'index.html',page)}
 return page
}
const first=cachePage(document,location.pathname)
let request=0,controller,stopChart
function reveal(hash){
 const target=$(hash.slice(1))
 if(target?.matches('details')){
  target.open=true
  target.scrollIntoView({block:'start'})
 }else window.scrollTo(0,0)
}
function activate(page,hash,focus){
 const main=page.main
 LabLang.apply()
 visible=main.dataset.view!=='inside'
 root.classList.toggle('exhibition',main.dataset.view==='exhibition')
 root.classList.toggle('home',visible)
 root.classList.toggle('inside',!visible)
 for(const a of document.querySelectorAll('.nav-links a')){
  if(a.pathname===location.pathname)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 if(focus)main.focus({preventScroll:true})
 reveal(hash)
 stopChart?.()
 stopChart=window.runBlueprint?.(main.querySelector('.blueprint-canvas'))
 if(visible){
  startScene()
  dirty=true;last=0
  resize()
 }
}
async function visit(href,push=true){
 const url=new URL(LabLang.point(href),location.href)
 const id=++request
 controller?.abort()
 controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),6000)
 try{
  let page=cache.get(url.pathname)
  if(!page){
   const response=await fetch(url.pathname,{signal:controller.signal})
   if(!response.ok)throw new Error('Page unavailable')
   const doc=new DOMParser().parseFromString(await response.text(),'text/html')
   if(id!==request)return
   page=cachePage(doc,url.pathname)
  }
  if(id!==request)return
  if(cinema)expand(false)
  if(push&&location.href!==url.href)history.pushState(null,'',url)
  if($('content')!==page.main){
   $('content').replaceWith(page.main)
   document.title=page.title
   document.documentElement.lang=page.lang
   document.head.querySelectorAll('[name="description"],[property^="og:"],link[rel="canonical"],script[type="application/ld+json"]').forEach(el=>el.remove())
   for(const el of page.meta)document.head.append(el.cloneNode(true))
  }
  activate(page,url.hash,true)
 }catch(e){
  if(id===request)location.assign(url.href)
 }finally{clearTimeout(timer)}
}
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button!==0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
 const link=e.target.closest('a[href]')
 if(!link||link.target||link.origin!==location.origin)return
 if(link.matches('[data-page]')){
  e.preventDefault()
  visit(link.href)
 }else if(!music.paused&&link.pathname.startsWith(homePath+'posts/')){
  // A full-length article has its own reading layout. Keep the listening tab alive.
  e.preventDefault()
  window.open(link.href,'_blank','noopener')
 }
})
function resolveAddress(){
 const key=location.hash.slice(1)
 if((location.pathname===homePath||location.pathname===homePath+'index.html')&&Object.hasOwn(legacy,key)){
  history.replaceState(null,'',LabLang.point(legacy[key]))
 }
 return location.href
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.addEventListener('popstate',()=>{
 const target=LabLang.point(resolveAddress())
 history.replaceState(history.state,'',target)
 visit(target,false)
})
window.addEventListener('hashchange',()=>{
 if(root.classList.contains('home')&&Object.hasOwn(legacy,location.hash.slice(1)))visit(resolveAddress(),false)
})
window.addEventListener('resize',()=>{if(visible)resize()})
document.addEventListener('pointermove',e=>{
 const link=e.target.closest('.pillar')
 if(!link||reduce.matches||e.pointerType!=='mouse')return
 const r=link.getBoundingClientRect()
 link.style.setProperty('--glint',((e.clientX-r.left)/r.width)*100+'%')
},{passive:true})

function frame(now){
 requestAnimationFrame(frame)
 if(!visible||!scene||document.hidden||(!anim&&!dirty))return
 if(!dirty&&now-last<1000/(small?30:60)-2)return
 const delta=last?now-last:0
 const begin=performance.now(),dt=limit(delta/1000,0,.22)
 last=now
 const blend=anim?1-Math.exp(-dt*9):1
 pan+=(dx+sx-pan)*blend;tilt+=(dy+sy-tilt)*blend
 full+=((cinema?1:0)-full)*blend;zoom+=(zGoal-zoom)*blend
 const scored=anim&&started&&!music.paused&&!music.ended
 const t=music.currentTime
 if(anim)phase=scored?chapter(t):(phase+dt*(2.7+.8*full))%300
 let swell=.26+.18*Math.sin(elapsed*.74)+.065*Math.sin(elapsed*1.89)
 let drift=.29+.16*Math.sin(elapsed*.31)+.08*Math.sin(elapsed*1.1)
 let air=.15+.115*Math.sin(elapsed*.86)
 let pulse=.13*(.5+.5*Math.cos(elapsed*2.16))**3
 if(scored&&energy){
   swell=.08+.92*energyAt(t,0)
   drift=.13+.84*energyAt(t,1)
   air=.07+.86*energyAt(t,2)
   pulse=.92*energyAt(t,3)
 }
 if(anim)elapsed+=dt*(.44+.065*Math.sin(phase*.081)+.19*full+(scored ? .46*swell+.31*air : 0))
 const events=[]
 for(let i=pulses.length-1;i>=0;i--){
    const q=pulses[i],u=Math.max(0,(now-q.at)/1520)
    if(u>1){pulses.splice(i,1);continue}
    if(anim)events.push({x:q.x*scene.w,y:q.y*scene.h,r:u*4.7,amp:1.08*(1-u)})
 }
 scene.frame({t:elapsed,seconds:phase,swell,drift,air,pulse,pan,tilt,spin:0,zoom,full,events,detail:level})
 if(!scene.gpu)ctx.putImageData(pixels,0,0)
 if(!field.className)field.className='painted'
 dirty=false
 const ms=performance.now()-begin
 if(ms>90||(delta>82&&delta<350))slow+=3;else if(ms>37||(delta>59&&delta<350))slow++;else slow=Math.max(0,slow-.2)
 if(slow>15&&quality>(scene.gpu?.55:.335)){
   quality*=.79;level=Math.max(.34,level*.79);slow=0;resize()
 }
}
document.addEventListener('lab-language',()=>{
 setMotionIcon()
 playbackState()
 $('expand').title=$('expand').ariaLabel=tr(cinema?'exit':'full')
 stopChart?.()
 stopChart=window.runBlueprint?.(document.querySelector('.blueprint-canvas'))
})
$('expand').title=$('expand').ariaLabel=tr('full')
const entry=location.href
if(resolveAddress()!==entry)visit(location.href,false)
else activate(first,location.hash,false)
requestAnimationFrame(frame)
})()

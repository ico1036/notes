(()=>{
 const line=document.querySelector('.progress')
 function set(){
   const fraction=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
   line.style.transform='scaleX('+Math.max(0,Math.min(1,fraction))+')'
 }
 set()
 addEventListener('scroll',set,{passive:true})
 addEventListener('resize',set)
})()

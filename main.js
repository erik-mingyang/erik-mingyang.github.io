const $=s=>document.querySelector(s), menu=$('#menu'),nav=$('nav'),theme=$('#theme'),root=document.documentElement
function toggle(open){
  menu.setAttribute('aria-expanded',open)
  nav.classList.toggle('open',open)
  menu.textContent=open?'×':'☰'
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
function icon(){
 const light=root.dataset.theme==='light'
 theme.setAttribute('aria-label','Switch to '+(light?'dark':'light')+' mode')
 theme.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">'+(light?'<path d="M21 13A9 9 0 0111 3 9 9 0 1021 13Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>')+'</svg>'
}
icon()
theme.onclick=()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';icon();try{localStorage.theme=root.dataset.theme}catch{}}
function highlight(){
 const a=[...nav.children],active=innerHeight+scrollY>=root.scrollHeight-3?a.at(-1):a.filter(x=>$(x.hash).getBoundingClientRect().top<=145).pop()
 for(const x of a)x===active?x.setAttribute('aria-current','location'):x.removeAttribute('aria-current')
}
highlight();addEventListener('scroll',highlight,{passive:true})
// A sampled wave surface and four conceptual research illustrations.
let seed=295
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const {sin,cos,PI}=Math
function dot(c,x,y,r,a){c.globalAlpha=a;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
function line(c,x,y,u,v,a){c.globalAlpha=a;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
const wave=$('#wave').getContext('2d')
wave.fillStyle='#57b6ff'
for(let j=0;j<49;j++)for(let i=0;i<251;i++){
 const t=j/48,x=i*8
 dot(wave,x,370+210*sin(x/390+t*1.5)+90*sin(x/145+t*.9)+185*t,1.55,.35+.5*t)
}
document.querySelectorAll('article canvas').forEach((el,k)=>{
 const c=el.getContext('2d'),color=['#69ceff','#64e2cf','#a9abff','#7abaff'][k]
 const bg=c.createRadialGradient(600,210,0,600,210,650)
 bg.addColorStop(0,['#12365a','#0b373e','#27264b','#122f50'][k]);bg.addColorStop(1,'#08121f')
 c.fillStyle=bg;c.fillRect(0,0,1200,440);c.fillStyle=c.strokeStyle=color
 for(let n=0;n<1700;n++)dot(c,rand()*1200,rand()*440,rand()*1.8,rand()*.55)
 c.translate(600,220);c.rotate(-.24)
 if(k===0){
  for(let i=-700;i<700;i+=3){
   const y=125*sin(i/96),z=cos(i/96)
   if(i%15===-10||i%15===5)line(c,i,y,i,-y,.34)
   for(let s of [-1,1])for(let h=0;h<28;h++){
    c.fillStyle=h%5?color:'#efffff'
    dot(c,i+rand()*14,s*y+sin(h*.5+i/35)*16+rand()*10,rand()*3.6,.47+.36*s*z)
   }
  }
 }else if(k===1){
  const nodes=[]
  for(let n=0;n<370;n++){
   let a=rand()*PI*2,r=rand()**.55,x=cos(a)*r*675,y=sin(a)*r*205+60*sin(x/155)
   for(const [u,v] of nodes){let d=Math.hypot(u-x,v-y);if(d<107)line(c,x,y,u,v,(1-d/107)*.66)}
   nodes.push([x,y]);let size=rand()**4*7+1
   dot(c,x,y,size*2,.12);dot(c,x,y,size,.9)
  }
 }else if(k===2){
  for(let j=-34;j<=34;j++)for(let i=-65;i<=65;i++){
   const y=(x,z)=>z*6-130*sin(x/11+z/16)*cos(z/15)
   line(c,i*11,y(i,j),i*11+11,y(i+1,j),.63)
   line(c,i*11,y(i,j),i*11,y(i,j+1),.32)
  }
 }else{
  for(let m=0;m<15;m++){
   c.rotate(.115);c.beginPath();c.ellipse(0,0,160+m*17,150-m*6,0,0,PI*2);c.globalAlpha=.41;c.stroke()
   for(let n=0;n<350;n++){let a=rand()*PI*2;dot(c,(160+m*17)*cos(a)+rand()*10,(150-m*6)*sin(a)+rand()*10,rand()*2.5,rand())}
  }
 }
})

const collections = document.querySelectorAll('.switch button')
for (const button of collections) {
  button.addEventListener('click', () => {
    for (const option of collections) {
      option.setAttribute('aria-pressed', String(option === button))
      document.getElementById(option.getAttribute('aria-controls')).hidden = option !== button
    }
    highlight()
  })
}

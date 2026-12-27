const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const menu=$('#menu'), nav=$('nav'), dialog=$('dialog'), query=$('#query')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close':'Menu'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);if(dialog.open){e.preventDefault();dialog.close()}}})
const entries=all('nav a,main section a').map(a=>[a.textContent.replace(/↗/g,'').trim(),a.getAttribute('href')])
function search(){
 const list=$('#results')
 list.replaceChildren()
 for(let [label,url] of entries){
 if(!label.toLowerCase().includes(query.value.toLowerCase().trim()))continue
 const a=document.createElement('a')
 a.href=url;a.textContent=label;a.onclick=()=>dialog.close();list.append(a)
 }
 if(!list.children.length)list.textContent='No matches. Try “Radar” or “Leadership”.'
}
$('.search').onclick=()=>{toggle(false);query.value='';search();dialog.showModal()}
query.oninput=search
if($('#motion')){
 const b=$('#motion'),img=$('figure img')
 b.onclick=()=>{let play=img.style.animationPlayState==='paused';img.style.animationPlayState=play?'running':'paused';b.textContent=play?'Ⅱ':'▶';b.setAttribute('aria-label',play?'Pause animation':'Play animation')}
}
function draw(n){
 const ctx=$('canvas').getContext('2d'),tau=2*Math.PI
 ctx.reset();ctx.translate(650,655);ctx.rotate(-.48+n*.3)
 let grad=ctx.createLinearGradient(-490,230,500,-180)
 ;['#300652','#7820ce','#b183f9','#4160ec','#079684','#43d5ae'].forEach((c,i)=>grad.addColorStop(i/5,c))
 ctx.strokeStyle=ctx.fillStyle=grad
 for(let j=0;j<225;j++){
 let v=j/225*tau
 ctx.beginPath()
 for(let k=0;k<=440;k++){
 let u=k/440*tau,r=346+157*Math.cos(v+2*u)+48*Math.cos((3+n)*u+v)
 let x=r*Math.cos(u), y=r*Math.sin(u)*.86+163*Math.sin(v+2*u)
 ctx.lineTo(x,y)
 if(k%13===0&&j%5===0){ctx.globalAlpha=.84;ctx.fillRect(x,y,3,3)}
 }
 ctx.lineWidth=1.42;ctx.globalAlpha=.39+.24*Math.cos(3*v);ctx.stroke()
 }
 ctx.globalAlpha=.42;ctx.lineWidth=1.3
 for(let i=0;i<3;i++){
 ctx.beginPath();ctx.ellipse(0,0,590+i*13,193+i*48,i*.21,0,tau);ctx.stroke()
 }
 ctx.globalAlpha=1
 for(let [x,y,r] of [[-590,0,10],[590,0,8],[0,193,13],[-193,385,6]]){
 ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
 }
}
if($('canvas'))draw(0)
all('[data-slide]').forEach((b,i,buttons)=>b.onclick=()=>{
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
 if($('canvas'))draw(i)
 else all('.slide').forEach((img,j)=>{img.hidden=i!==j;if(i===j)$('#caption').textContent=img.alt})
})

const $ = selector => document.querySelector(selector)
const all = selector => Array.from(document.querySelectorAll(selector))
const theme = document.body.className
const page = document.body.dataset.page
const params = new URLSearchParams(location.search)
const prefix = document.documentElement.lang === 'en' ? '' : '../'
const home = prefix + theme + '.html'
const programmes = {
  leadership: {
    name: 'Anticipatory Leadership', category: 'Learning programmes', path: 'experiences',
    lead: 'Try out decisions about emerging science in a workshop, a simulation or an online course.',
    what: 'Participants use scientific forecasts to test different responses to a shared problem. In diplomacy games they negotiate with others who bring different priorities to the table.',
    who: 'Scientists, diplomats and business leaders can practise making decisions together before a technology reaches widespread use.'
  },
  portal: {
    name: 'Public Portal', category: 'Public engagement', path: 'portal',
    lead: 'A travelling exhibition invites visitors to consider how scientific advances could change everyday life.',
    what: 'The exhibition draws on the Science Breakthrough Radar. Visitors explore possible futures through themes such as health, climate, quantum computing and democratic participation.',
    who: 'Visitors can explore the questions without a scientific background. Host institutions can bring the experience to their own communities.'
  },
  compass: {
    name: 'Compass', category: 'Decision platform', path: 'compass',
    lead: 'Explore how the uses of a technology might change and what that could mean for the people affected.',
    what: 'Compass connects three tasks. Users explore applications, assess a particular use and monitor developments. The first domain covers interfaces between the brain and computers.',
    who: 'Regulators, researchers, funders and developers can use guides tailored to the decisions they face.'
  }
}
const stories = {
  'compass-regulators': {
    category:'Technology policy', date:'2026-10-16', title:'How Compass helps regulators keep pace with science',
    lead:'At the 2026 Anticipation Summit, GESDA launched Compass to help decision-makers examine emerging technologies.',
    body:'The first release focuses on brain–computer interfaces. It gives regulators a way to consider how a new use might affect people, which ethical questions it raises and where existing rules may fall short.',
    slug:'gesdas-new-compass-platform-will-help-regulators-keep-up-with-the-fast-pace-of-science'
  },
  'live-to-150': {
    category:'Public dialogue', date:'2026-10-23', title:'What if we lived to 150?',
    lead:'On 15 October, members of the public joined the Anticipation Summit in Geneva for an evening devoted to longer lives.',
    body:'At Les Nocturnes de GESDA, participants explored what a much longer lifespan could mean for society. The discussion linked the science of ageing to questions about fairness, investment and preparation for a population with many more centenarians.',
    slug:'at-les-nocturnes-de-gesda-citizens-explore-the-implications-of-a-world-where-we-live-to-150-2'
  },
  summit: {
    category:'2026 Summit', date:'2026-11-02', title:'When science moves faster than governance',
    lead:'Scientists and diplomats met at Palexpo in Geneva on 14 and 15 October to examine the gap between discovery and public policy.',
    body:'The discussion drew on examples from quantum computing, artificial intelligence and organ rejuvenation. Delegates considered how early signals from research could help institutions prepare before rules become urgent.',
    slug:'gesda-summit-2026-provides-breathing-space-as-science-outpaces-governance'
  }
}
const selectKey = (items,key) => Object.hasOwn(items,params.get(key)) ? params.get(key) : Object.keys(items)[0]
const article = selectKey(stories,'article')
const initiative = selectKey(programmes,'initiative')
const context = new URLSearchParams()
if (!['index','scientific','future','foundation'].includes(page)) context.set('theme',theme)
if (page==='article') context.set('article',article)
if (page==='initiative') context.set('initiative',initiative)
for(const a of all('a')){
  if(a.hasAttribute('hreflang')) a.search = context.toString()
  else if(a.hasAttribute('data-home')) a.href=home
  else if(a.search==='?theme=foundation') a.search='?theme='+theme
  else if(a.hash && a.getAttribute('href').startsWith(prefix+'foundation.html#')) a.href=home+a.hash
}
$('.logo').src=prefix+'assets/gesda-logo-'+(theme==='future'?'light':'dark')+'-web.webp'
const number={scientific:'01',foundation:'02',future:'03'}[theme]
$('footer small').textContent='Independent concept '+number+' / 03 · Unofficial preview'
function link(label,url){
  const a=document.createElement('a')
  a.textContent=label
  a.href=url
  if(url.startsWith('https://')){a.target='_blank';a.rel='noopener'}
  return a
}
if($('#programme, #story')){
  const isStory=!!$('#story')
  const item=isStory?stories[article]:programmes[initiative]
  const title=isStory?item.title:item.name
  document.title=title+' · GESDA concept'
  $('h1').textContent=title
  $('#category').textContent=item.category
  $('#lead').textContent=item.lead
  const block=$('script[type="application/ld+json"]')
  const schema=JSON.parse(block.textContent)
  const detail=schema['@graph'][2]
  schema['@graph'][3].itemListElement[1].name=title
  if(isStory){
    detail.headline=title
    detail.datePublished=item.date
    $('#meta').textContent=new Date(item.date).toLocaleDateString('en-GB',{dateStyle:'long',timeZone:'UTC'})+' · 1 min read'
    $('#copy').textContent=item.body
    $('#source').href='https://www.gesda.global/'+item.slug+'/'
  }else{
    detail.about=title
    $('#source').href='https://gesda.global/'+item.path+'/'
    $('#what').textContent=item.what
    $('#who').textContent=item.who
    $('#calendar').textContent=initiative==='leadership'?'Leadership programme dates':'From the wider GESDA calendar. These dates do not confirm participation by '+item.name+'.'
    const dates=['14–18 June 2027 · Geneva Science Diplomacy Week','21–22 June 2027 · Geneva AI Summit']
    if(initiative==='leadership')dates.splice(0,2,'16–18 March 2027 · Anticipatory Leadership Week, New Delhi',dates[0])
    for(const date of dates){
      const li=document.createElement('li')
      li.textContent=date
      $('#dates').append(li)
    }
  }
  block.textContent=JSON.stringify(schema)
  const related=isStory?Object.keys(stories).filter(k=>k!==article):[initiative==='portal'?'live-to-150':'compass-regulators','summit']
  for(const key of related)$('#related').append(link(stories[key].title,isStory?home+'#'+key:'article.html?theme='+theme+'&article='+key))
}

const menu=$('#menu'), nav=$('#nav'), dialog=$('dialog'), query=$('#query')
function toggle(open){
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',open)
  menu.textContent=open?'Close':'Menu'
  if(open)nav.querySelector('a').focus()
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
matchMedia('(max-width: 1260px)').onchange=()=>toggle(false)
document.addEventListener('keydown',e=>{
  const opened=nav.classList.contains('open')
  if(!dialog.open&&!opened)return
  if(e.key==='Escape'){
    e.preventDefault()
    if(dialog.open)dialog.close()
    else{toggle(false);menu.focus()}
  }
  if(e.key!=='Tab')return
  const nodes=dialog.open?all('dialog button,dialog input,dialog a'):[...all('#nav a'),menu]
  const first=nodes[0],last=nodes.at(-1)
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
})
const entries=new Map()
for(const a of all('#nav a, main a, footer .groups a')){
  const label=(a.querySelector('h3,b')||a).textContent.replace(/[↗→↓]/g,'').trim()
  const url=a.getAttribute('href')
  const dest=a.hostname && a.origin!==location.origin?a.hostname:
    a.hash?(a.hash.slice(1)+' section'):a.pathname.split('/').pop().replace('.html','')
  entries.set(label+' · '+dest,url)
}
function search(){
 const list=$('#results'),q=query.value.trim()
 list.replaceChildren()
 for(const [label,url] of entries){
  if(label.toLowerCase().includes(q.toLowerCase())){
   const a=link(label,url)
   a.onclick=()=>dialog.close()
   list.append(a)
  }
 }
 if(!list.children.length)list.textContent='Nothing on this page matches "'+q+'". Try Contact, Radar, or search gesda.global ↗.'
 $('#external').textContent='Search gesda.global for "'+q+'" ↗'
 $('#external').href='https://www.gesda.global/?s='+encodeURIComponent(q)
}
$('.search').onclick=()=>{toggle(false);query.value='';search();dialog.showModal()}
dialog.onclose=()=>$('.search').focus()
query.oninput=search
$('#newsletter').onsubmit=e=>{
 e.preventDefault()
 $('#subscribe').value=''
 $('#newsletter p').textContent='Preview only — nothing was sent.'
}
if($('#enquiry'))$('#enquiry').onsubmit=e=>{
 e.preventDefault()
 let first
 for(const field of all('#enquiry [required]')){
  const error=!field.value.trim()?'This field is required.':field.validity.typeMismatch?'Enter a valid email address.':''
  $('#'+field.id+'-error').textContent=error
  field.setAttribute('aria-invalid',String(!!error))
  if(error&&!first)first=field
 }
 if(first)first.focus()
 else location.href='thank-you.html?theme='+theme
}

const tabs=all('[role="tab"]')
function activate(tab){
 for(const t of tabs){
  t.tabIndex=t===tab?0:-1
  t.setAttribute('aria-selected',String(t===tab))
  document.getElementById(t.getAttribute('aria-controls')).toggleAttribute('data-focus',t===tab)
 }
 tab.focus({preventScroll:true})
 $('[data-focus]').scrollIntoView({block:'nearest'})
}
tabs.forEach((tab,i)=>{
 tab.onclick=()=>activate(tab)
 tab.onkeydown=e=>{
  const index={ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2}[e.key]
  if(index!==undefined){e.preventDefault();activate(tabs[index])}
 }
})
if($('#motion')){
 const b=$('#motion'),img=$('figure img')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function setPlaying(play){
  img.classList.toggle('playing',play)
  img.style.animationPlayState=play?'running':'paused'
  b.textContent=play?'Ⅱ':'▶'
  b.setAttribute('aria-label',play?'Pause animation':'Play animation')
 }
 reduced.onchange=()=>setPlaying(!reduced.matches)
 reduced.onchange()
 b.onclick=()=>setPlaying(!img.classList.contains('playing'))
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
 all('.slide').forEach((img,j)=>{img.hidden=i!==j;if(i===j)$('#caption').textContent=img.alt})
})

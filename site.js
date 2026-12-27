const $ = selector => document.querySelector(selector)
const all = selector => Array.from(document.querySelectorAll(selector))
if (document.body.dataset.screen) {
  startWorkspace()
} else {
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

}

// Foundation CMS concept. State belongs to this tab and is discarded on reload.
function startWorkspace(){
  const root=document.querySelector('[data-screen]')
  const embedded=root.hasAttribute('data-wp-plugin')
  const $=selector=>root.querySelector(selector)
  const all=selector=>Array.from(root.querySelectorAll(selector))
  const assets=root.dataset.assets||'../assets/'
  const drawer=$('#wp-toggle')
  function closeDrawer(){
    if(!drawer)return
    drawer.setAttribute('aria-expanded','false')
    root.classList.remove('rail-open')
  }
  if(drawer){
    drawer.onclick=()=>{
      const open=root.classList.toggle('rail-open')
      drawer.setAttribute('aria-expanded',String(open))
      if(open)$('#admin-rail a').focus()
    }
    for(const item of all('.wp-item')){
      item.setAttribute('aria-label',item.textContent.trim())
    }
    $('#collapse-rail').onclick=()=>{
      const collapsed=root.classList.toggle('rail-collapsed')
      $('#collapse-rail').setAttribute('aria-label',collapsed?'Expand menu':'Collapse menu')
    }
    document.addEventListener('keydown',event=>{
      if(!root.classList.contains('rail-open'))return
      if(event.key==='Escape'){closeDrawer();drawer.focus()}
      if(event.key==='Tab'){
        const items=all('#admin-rail a,#admin-rail button').filter(el=>el.offsetWidth)
        if(event.shiftKey&&document.activeElement===items[0]){event.preventDefault();items.at(-1).focus()}
        else if(!event.shiftKey&&document.activeElement===items.at(-1)){event.preventDefault();items[0].focus()}
      }
    })
    matchMedia('(max-width:782px)').onchange=closeDrawer
  }
  const main=$('#workspace')
  const routes={dashboard:'Content dashboard',edit:'Page editor',builder:'Page builder',publish:'Review and publish'}
  const pictures=[
    ['gesda-workshop-group-1600.webp','Workshop group'],
    ['portal.jpg','Public Portal exhibition'],
    ['gesda-roundtable-overhead-1600.webp','Roundtable discussion'],
    ['gesda-un-flags-1600.webp','Flags in Geneva'],
    ['gesda-audience-listening-1600.webp','Event audience']
  ]
  const teams=['Programmes','Science','Communications']
  const types=['Hero','Text','Cards','Media','Map','CTA','Download']
  const pages=[
    ['Anticipatory Leadership',0,'Draft',0,'12 min ago','Explore how emerging science could shape public decisions. Try a **diplomacy game** or join a workshop with people from other disciplines.'],
    ['Public Portal',1,'In review',1,'1 hour ago','Explore how emerging technology could change daily life through the travelling Public Portal exhibition.'],
    ['Anticipation Summit',2,'Published',2,'Yesterday','Scientists and diplomats meet in Geneva to discuss the implications of scientific progress.'],
    ['Science Diplomacy Week',0,'Published',3,'2 days ago','Explore the links between science and diplomacy in Geneva.'],
    ['Science Breakthrough Radar',1,'Draft',4,'3 days ago','Explore potential scientific breakthroughs over 5, 10 and 25 years.']
  ].map(([title,team,status,image,edited,body])=>({title,team,status,image,edited,body,blocks:['Hero','Text','Media','CTA'],changes:new Set()}))
  let current=pages[0], screen=root.dataset.screen, filter='all', preview=true, phone=false
  const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const name=p=>esc(p.title.trim()||'Untitled page')
  const picture=i=>i<0?'':`<img src="${assets}${pictures[i][0]}" alt="${pictures[i][1]}">`
  const status=p=>`<span class="state" data-state="${p.status}">${p.status}</span>`
  const action=(key,label)=>`<button class="cta" data-action="${key}">${key==='new'?'<span aria-hidden="true">＋</span>':''}${label}${key==='new'?'':'<span aria-hidden="true">→</span>'}</button>`
  const teamOptions=i=>teams.map((team,n)=>`<option value="${n}" ${String(n)===String(i)?'selected':''}>${team}</option>`).join('')
  const announce=message=>{$('#notice').textContent=message}
  function changed(field){
    current.status='Draft'
    current.changes.add(field)
    current.edited='Just now'
    $('#stage').innerHTML=status(current)
  }
  function go(route){
    if(!Object.hasOwn(routes,route))return
    if(embedded) history.pushState({route},'','#'+route)
    else if(location.protocol!=='file:') history.pushState({route},'',route+'.html')
    else location.hash=route
    screen=route
    render(true)
  }
  window.addEventListener('popstate',()=>{
    const route=embedded||location.protocol==='file:'?location.hash.slice(1)||root.dataset.screen:location.pathname.split('/').pop().split('.')[0]
    if(Object.hasOwn(routes,route)){screen=route;render(true)}
  })
  let stateFilter='',term=''
  function rows(){
    return pages.map((p,i)=>(filter==='all'||p.team===Number(filter))&&(!stateFilter||p.status===stateFilter)&&p.title.toLowerCase().includes(term.toLowerCase())?
      `<tr><td><button class="page-link" data-page-index="${i}">${picture(p.image)}${name(p)}</button></td><td data-label="Status">${status(p)}</td><td data-label="Owner">${teams[p.team]}</td><td data-label="Last edited">${p.edited}</td><td class="open-page"><button data-page-index="${i}" aria-label="Edit ${name(p)}">→</button></td></tr>`:'').join('')
  }
  function dashboard(){
    const views=['','Published','Draft','In review','Approved'].map(value=>{
      const count=pages.filter(p=>!value||p.status===value).length
      return count||value===stateFilter?`<button data-view="${value}" aria-pressed="${stateFilter===value}">${value||'All pages'} <span>${count}</span></button>`:''
    }).filter(Boolean).join('')
    return `<div class="library"><div class="library-head"><div class="views">${views}</div>
      <div class="team-filter"><label for="filter">Team</label><select id="filter"><option value="all">All teams</option>${teamOptions(filter)}</select>
      <div class="find-page"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" id="search-pages" aria-label="Search pages" placeholder="Search pages" value="${esc(term)}"></div></div></div>
      <table><thead><tr><th>Page</th><th>Status</th><th>Owner</th><th>Last edited</th><th aria-label="Actions"></th></tr></thead><tbody>${rows()||emptyRow()}</tbody></table></div>`
  }
  function emptyRow(){return '<tr><td colspan="5">No pages match these filters.</td></tr>'}
  // Render only the four formats supported by the toolbar. Never interpolate raw input.
  function bodyCopy(){
    return current.body.split('\n').map(line=>{
      const item=line.startsWith('- ')
      const value=esc(item?line.slice(2):line)
        .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
        .replace(/_([^_]+)_/g,'<em>$1</em>')
        .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,'<a href="$2" rel="noopener noreferrer" target="_blank">$1</a>')
      return item?'<ul><li>'+value+'</li></ul>':'<p>'+value+'</p>'
    }).join('')
  }
  function editor(){
    return `<div class="desk" id="edit-desk">
      <div class="panel">
      <label for="title">Page title</label><input id="title" maxlength="140" value="${esc(current.title)}">
      <label for="team">Owner team</label><select id="team">${teamOptions(current.team)}</select>
      <label for="body">Body</label>
      <div class="tools">${['Bold','Italic','Link','List'].map(t=>`<button data-format="${t}">${t}</button>`).join('')}</div>
      <textarea id="body" rows="6">${esc(current.body)}</textarea>
      <label for="picture">Media library</label><select id="picture">${pictures.map(([,label],i)=>`<option value="${i}" ${i===current.image?'selected':''}>${label}</option>`).join('')}</select>
      <div id="slot">${picture(current.image)}</div>
      </div>
      <div class="panel" id="live"><small>Content preview</small><article></article></div>
      </div>`
  }
  function updateEditor(){
    $('#live').hidden=!preview
    $('#edit-desk').classList.toggle('single',!preview)
    $('#live article').innerHTML='<h3>'+name(current)+'</h3>'+picture(current.image)+bodyCopy()
    $('#preview').setAttribute('aria-pressed',String(preview))
  }
  function format(kind){
    const el=$('#body'),start=el.selectionStart,end=el.selectionEnd
    const value=el.value.slice(start,end)||'Text'
    const url='https://www.gesda.global/'
    const mark={Bold:'**'+value+'**',Italic:'_'+value+'_',Link:'['+value+']('+url+')',List:value.split('\n').map(s=>'- '+s).join('\n')}[kind]
    el.setRangeText(mark,start,end,'end')
    el.focus()
    if(kind==='Link')el.setSelectionRange(start+value.length+3,start+mark.length-1)
    el.dispatchEvent(new Event('input',{bubbles:true}))
  }
  function block(type){
    switch(type){
      case 'Hero':return '<div class="sample-hero"><small>'+teams[current.team]+'</small><h3>'+name(current)+'</h3></div>'
      case 'Text':return bodyCopy()
      case 'Media':return picture(current.image)
      case 'Cards':return '<div class="mini-cards">'+pages.filter(p=>p!==current).slice(0,2).map(p=>'<div>'+picture(p.image)+name(p)+'</div>').join('')+'</div>'
      case 'Map':return '<div class="map-sample"><svg viewBox="0 0 320 90" aria-hidden="true"><path d="M0 20L320 60M38 0L150 90M180 0L110 90M220 0L290 90M0 80L320 10" stroke="currentColor" fill="none"/><circle cx="144" cy="44" r="9" fill="currentColor"/></svg>Geneva · Map placeholder</div>'
      case 'CTA':return '<span class="cta">Start an enquiry →</span>'
      case 'Download':return '<strong>↓ Programme brief · PDF preview</strong>'
    }
  }
  function builder(){
    return `<div class="desk"><div class="panel"><h3>Page blocks</h3>
      <p>Only approved blocks are available. Drag to reorder or use the arrows.</p>
      <div class="tools">${types.map(t=>`<button data-add="${t}">+ ${t}</button>`).join('')}</div>
      <ol id="blocks"></ol></div>
      <div class="panel"><div class="tools"><small>Preview</small><button id="desktop">Desktop</button><button id="mobile">Mobile</button></div>
      <article id="canvas"></article></div></div>`
  }
  function updateBlocks(){
    $('#blocks').innerHTML=current.blocks.map((t,i)=>`<li draggable="true" data-index="${i}">
      <span>⠿ &nbsp;${t}</span>
      <button data-move="-1" aria-label="Move ${t} up" ${i===0?'disabled':''}>↑</button>
      <button data-move="1" aria-label="Move ${t} down" ${i===current.blocks.length-1?'disabled':''}>↓</button>
      <button data-remove aria-label="Remove ${t}">×</button></li>`).join('')
    $('#canvas').innerHTML=current.blocks.map(t=>'<div data-block="'+t+'">'+block(t)+'</div>').join('')||'<p>Add a block to start your page.</p>'
    $('#canvas').classList.toggle('phone',phone)
    $('#desktop').setAttribute('aria-pressed',String(!phone))
    $('#mobile').setAttribute('aria-pressed',String(phone))
  }
  function arrange(from,to){
    if(from===to||from<0||to<0||to>=current.blocks.length)return
    const [type]=current.blocks.splice(from,1)
    current.blocks.splice(to,0,type)
    changed('Block order')
    updateBlocks()
    const row=all('#blocks li')[to]
    const control=row.querySelector('[data-move="'+Math.sign(to-from)+'"]:enabled')||row.querySelector('button:enabled')
    control.focus({preventScroll:true})
    announce(type+' moved to position '+(to+1)+'.')
  }
  let drag=null
  // On touch devices reserve the handle for reordering; the rest of the row scrolls.
  let pointer=null
  main.onpointerdown=e=>{
    const handle=e.target.closest('#blocks li > span')
    if(!handle||!e.isPrimary||e.pointerType==='mouse')return
    pointer=e.pointerId
    drag=Number(handle.parentElement.dataset.index)
    handle.setPointerCapture(pointer)
  }
  const rowAt=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('#blocks li')
  main.onpointermove=e=>{
    if(pointer!==e.pointerId)return
    const row=rowAt(e)
    all('#blocks li').forEach(el=>el.classList.toggle('over',row===el))
  }
  main.onpointerup=main.onpointercancel=e=>{
    if(pointer!==e.pointerId)return
    const row=rowAt(e)
    if(row&&e.type==='pointerup')arrange(drag,Number(row.dataset.index))
    pointer=null
    main.ondragend()
  }
  main.ondragstart=e=>{
    if(pointer!==null){e.preventDefault();return}
    const row=e.target.closest('#blocks li')
    if(!row)return
    drag=Number(row.dataset.index)
    e.dataTransfer.setData('text/plain',String(drag))
    e.dataTransfer.effectAllowed='move'
  }
  main.ondragover=e=>{
    const row=e.target.closest('#blocks li')
    if(drag===null||!row)return
    e.preventDefault()
    all('.over').forEach(el=>el.classList.remove('over'))
    row.classList.add('over')
  }
  main.ondrop=e=>{
    e.preventDefault()
    const row=e.target.closest('#blocks li')
    if(row&&drag!==null)arrange(drag,Number(row.dataset.index))
    main.ondragend()
  }
  main.ondragend=()=>{drag=null;all('.over').forEach(el=>el.classList.remove('over'))}
  function review(){
    const stage=current.status
    const actions=stage==='Draft'?action('submit','Submit for review'):stage==='In review'?
      action('approve','Approve as reviewer')+'<button data-action="revise">Return for edits</button>':stage==='Approved'?action('publish','Publish in demo'):'<p>Published in this demo only. The live website is unchanged.</p>'
    return `<div class="desk review-desk"><div class="panel"><small>Change summary</small><div class="summary-picture">${picture(current.image)}</div><h3>${name(current)}</h3>
      <p>${current.changes.size?[...current.changes].join(' · '):'Sample revision · Editorial copy and layout'}</p>
      <p>${current.blocks.length} blocks · ${current.blocks.join(' → ')}</p>
      <details><summary>View page preview</summary><article>${current.blocks.map(block).join('')}</article></details></div>
      <div class="panel review-route"><small>Approval route</small>
      <div class="review-step" data-step="0"><h3>Edit</h3><p>${teams[current.team]} editors can change this draft and request review.</p></div>
      <div class="review-step" data-step="1"><h3>Review</h3><p>Abu · Abuja demo reviewer. Approves the draft or returns it for changes.</p></div>
      <div class="review-step" data-step="2"><h3>Publish</h3><p>Only the publisher can release an approved revision. Any further edit resets approval.</p></div>
      <div class="tools">${actions}</div></div></div>`
  }
  function render(focus=false){
    const title=routes[screen]
    if(!embedded)document.title=title+' · GESDA ‹ WordPress preview'
    closeDrawer()
    all('nav [data-go]').forEach(a=>a.dataset.go===screen?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
    const tools={dashboard:action('new','New page'),edit:'<button id="preview">Preview</button>'+action('builder','Page builder'),builder:action('publishView','Review page'),publish:''}
    main.innerHTML=`<div class="workspace-title"><div><h1>${title}</h1></div>
      <div class="tools">${tools[screen]}</div></div>
      <p class="demo-message">Preview only. Changes reset on reload and never go live.</p>
      ${screen==='dashboard'?'':'<div class="current"><span id="stage">'+status(current)+'</span><strong id="current-title">'+name(current)+'</strong></div>'}
      <div role="status" id="notice"></div>${({dashboard,edit:editor,builder,publish:review})[screen]()}`
    if(screen==='publish'){
      const active=['Draft','In review','Approved','Published'].indexOf(current.status)
      all('.review-step').forEach((el,i)=>{
        el.classList.toggle('done',i<active)
        if(i===active)el.setAttribute('aria-current','step')
      })
    }
    if(screen==='edit')updateEditor()
    if(screen==='builder')updateBlocks()
    if(focus){main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})}
  }
  main.oninput=e=>{
    const el=e.target
    if(el.id==='filter'||el.id==='search-pages'){
      if(el.id==='filter')filter=el.value
      else term=el.value
      $('tbody').innerHTML=rows()||emptyRow()
      return
    }
    if(!['title','body','team','picture'].includes(el.id))return
    if(el.id==='picture'){current.image=Number(el.value);$('#slot').innerHTML=picture(current.image)}
    else current[el.id]=el.id==='team'?Number(el.value):el.value
    changed({title:'Page title',body:'Body text',picture:'Media',team:'Owner team'}[el.id])
    $('#current-title').innerHTML=name(current)
    updateEditor()
  }
  root.addEventListener('click',e=>{
    const el=e.target.closest('[data-go],button')
    if(!el||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    const d=el.dataset
    if(d.go){e.preventDefault();go(d.go);return}
    if(d.view!==undefined){
      stateFilter=d.view
      all('[data-view]').forEach(a=>a.setAttribute('aria-pressed',String(a===el)))
      $('tbody').innerHTML=rows()||emptyRow()
      return
    }
    if(d.pageIndex!==undefined){current=pages[Number(d.pageIndex)];go('edit');return}
    if(d.format){format(d.format);return}
    if(el.id==='preview'){preview=!preview;updateEditor();return}
    if(el.id==='mobile'||el.id==='desktop'){phone=el.id==='mobile';updateBlocks();return}
    if(d.add){current.blocks.push(d.add);changed('Page blocks');updateBlocks();announce(d.add+' added.');return}
    const row=el.closest('#blocks li')
    if(row){
      const i=Number(row.dataset.index)
      if(d.move)arrange(i,i+Number(d.move))
      else{current.blocks.splice(i,1);changed('Page blocks');updateBlocks();announce('Block removed.');(all('[data-remove]')[i]||all('[data-remove]').at(-1)||$('[data-add]')).focus()}
      return
    }
    switch(d.action){
      case 'new':
        current={title:'',body:'',team:filter==='all'?0:Number(filter),status:'Draft',edited:'Just now',image:0,blocks:['Hero','Text','Media'],changes:new Set(['New page'])}
        pages.unshift(current);stateFilter='';term='';preview=true;go('edit');$('#title').focus();return
      case 'builder':go('builder');return
      case 'publishView':go('publish');return
      case 'submit':
        if(!current.title.trim()||!current.body.trim()||!current.blocks.length){announce('Add a title, body text and at least one block before review.');return}
        current.status='In review';break
      case 'revise':current.status='Draft';break
      case 'approve':current.status='Approved';break
      case 'publish':current.status='Published';current.changes.clear();break
      default:return
    }
    current.edited='Just now'
    render(true);announce('Demo status: '+current.status+'.')
  })
  if(embedded||location.protocol==='file:'){
    const initial=location.hash.slice(1)
    if(Object.hasOwn(routes,initial))screen=initial
  }
  render()
}

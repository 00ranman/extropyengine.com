import {atlas,home,children,fieldIds,tour,controls,display,normalize,defaults,result,concert,time} from './atlas.mjs?v=d394903eaa85'
import {empty,parseFile,removeTree,makeId,validId,publicPage,bookPage,blank,colors,key} from './book.mjs?v=d394903eaa85'
import {root,source,diagram,revision,layout,draft,calculate,recordVisit,nextWeek,readingId,live} from './engine.mjs?v=d394903eaa85'
import {createField,compact} from './field.mjs?v=d394903eaa85'

const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const icons={
 book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20M5 11L8 8M16 10H19M16 13H19',
 hand:'M6 11V6a1.7 1.7 0 0 1 3.4 0v5-7a1.7 1.7 0 0 1 3.4 0v7-6a1.7 1.7 0 0 1 3.4 0v6-3a1.7 1.7 0 0 1 3.4 0v6c0 11-10 10-13 5l-4-6q-1-3 2-2l2 2',
 pen:'M4 16L17 3Q18 2 19 3L21 5Q22 6 21 7L8 20L3 21ZM15 5L19 9M4 16L8 20',
 erase:'M4 16Q2 14 4 12L14 2L22 10L11 21H9ZM8 8L16 16M11 21H22',
 note:'M13 21H5Q3 21 3 19V5Q3 3 5 3H19Q21 3 21 5V13L13 21V13H21M6 8H12M9 5V11',
 undo:'M4 5V11H10M4 11Q7 6 13 6A7 7 0 0 1 13 20H9',
 redo:'M20 5V11H14M20 11Q17 6 11 6A7 7 0 0 0 11 20H15',
 search:'M10 3A7 7 0 1 1 9.99 3M15 15L21 21',
 pages:'M7 3H21V17H7ZM3 7V21H17M11 8H17M11 12H15',
 help:'M12 2A10 10 0 1 1 11.99 2M9 9Q9 6 12 6Q15 6 15 9Q15 11 12 12V13M12 17H12.01',
 x:'M6 6L18 18M18 6L6 18',plus:'M5 12H19M12 5V19',minus:'M5 12H19',
 frame:'M4 9V4H9M15 4H20V9M4 15V20H9M15 20H20V15',
 mouse:'M5 9A7 7 0 0 1 19 9V15A7 7 0 0 1 5 15ZM12 6V10',
 next:'M5 12H19M13 6L19 12L13 18',up:'M19 12H5M11 6L5 12L11 18',chev:'M9 6L15 12L9 18',
 play:'M6 4L20 12L6 20Z',graph:'M9 3H15V9H9ZM3 15H9V21H3ZM15 15H21V21H15ZM12 9V12M6 15V12H18V15',
 map:'M2 6L9 3L15 6L22 3V18L15 21L9 18L2 21ZM9 3V18M15 6V21'
}
const svg=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]}"/></svg>`
for(const el of all('[data-icon]'))el.insertAdjacentHTML('afterbegin',svg(el.dataset.icon))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const action=(a,t,cls='')=>`<button data-act="${a}" class="${cls}">${t}</button>`
const jump=(k,t,cls='')=>`<button data-go="${k}" class="${cls}">${t||esc(get(k).title)}</button>`
const aside=$('aside'),modal=$('dialog'),notice=$('#notice'),rail=$('#rail')
let timer,saveTimer,data=empty(),safe=true,saved=true,stale=false
function tell(message){
 notice.textContent=message;notice.hidden=false;clearTimeout(timer)
 timer=setTimeout(()=>notice.hidden=true,3700)
}
try{const raw=localStorage.getItem(key);if(raw)data=parseFile(raw)}
catch{safe=false;saved=false;tell('Local storage unavailable. Export a backup before leaving.')}
function save(){
 clearTimeout(saveTimer);saveTimer=0
 try{
  if(!safe||stale)throw Error()
  localStorage.setItem(key,JSON.stringify(data));saved=true
 }catch{saved=false;tell('Changes in memory only. Export a backup in My pages.')}
 $('#library').classList.toggle('danger',!saved)
}
addEventListener('storage',e=>{if(e.key===key){stale=true;saved=false;tell('Another tab saved. Export any edits here before reloading.')}})
const persist=()=>{clearTimeout(saveTimer);saveTimer=setTimeout(save,250)}
addEventListener('pagehide',()=>{if(saveTimer)save()})
const get=k=>k===blank?bookPage:publicPage(k)?atlas[k]:validId(k)?data.pages[k]:null
const fromUrl=()=>{const h=location.hash.slice(1);return h==='mine'?(get(history.state?.page)?history.state.page:blank):publicPage(h)?h:root}
let id=fromUrl(),tool='hand',color=colors[0],thickness=3,pending,locationForNote,moveId,guideTour=false,selectedVisit=-1
const s=draft(),log=[]
const model=()=>calculate(log,s)
const page=()=>get(id)
const narrow=matchMedia('(max-width:620px) and (orientation:portrait)')
const board=()=>page().board?layout(page().board,narrow.matches):null
const titled=k=>esc(get(k).title||'Untitled page')
const myPages=()=>Object.values(data.pages)
const myKids=k=>myPages().filter(n=>n.parent===k)
const pins=()=>[...(board()?.pins||children(id).filter(p=>Number.isFinite(p.x))),...myKids(id).map(p=>({...p,private:true}))]
const strokes=(k,create=false)=>data.ink[k]||(create?(data.ink[k]=[]):[])
const undo=[],redo=[]
function syncHistory(){
 $('[data-act=undo]').disabled=!undo.length;$('[data-act=redo]').disabled=!redo.length
}
function commitInk(old){
 undo.push({old,next:strokes(id).slice()})
 if(undo.length>60)undo.shift()
 redo.length=0;syncHistory();save()
}
function rewind(a,b,key){
 if(!a.length)return
 const op=a.pop();b.push(op);data.ink[id]=op[key].slice();field.paint();syncHistory();save()
}
const field=createField({get,page,pins,layout:board,model,go,add:place,tell,mode:()=>tool,color:()=>color,thickness:()=>thickness,strokes,commitInk,restoreInk:arr=>data.ink[id]=arr})
const cams=new Map()
function go(to,options={}){
 if(!get(to)||field.busy())return
 modal.close()
 if(to===id){field.fit();if(aside.hidden&&aside.innerHTML)togglePanel();return}
 const p=page(),n=get(to)
 const target=pins().find(a=>a.id===to)
 cams.set(id,field.focus())
 const done=()=>{
  id=to
  if(!options.pop)history.pushState({page:id},'',publicPage(id)?'#'+id:'#mine')
  const parent=n.id===p.parent
  if(!tour.includes(id))guideTour=false
  else if(p.id==='concert')guideTour=true
  render(parent?cams.get(id):null)
  if(options.move)mode('move')
 }
 if(!options.move&&!p.board&&!n.board&&(target||p.parent===to&&Number.isFinite(p.x)))field.dive(target||p,to,done,!target)
 else done()
}
addEventListener('popstate',()=>{const k=fromUrl();if(field.busy())setTimeout(()=>go(fromUrl(),{pop:true}),610);else go(k,{pop:true})})
function crumbs(){
 const p=page(),parent=p.parent,back=parent||root
 $('#crumbs').innerHTML=(id!==root?jump(back,svg('up')+'<b>'+titled(back)+'</b>','up')+svg('chev'):'')+
  `<span>${titled(id)}</span>`
 if(back!==root&&id!==root)$('#crumbs').insertAdjacentHTML('afterbegin',jump(root,svg('graph')+'<b>Engine</b>','mid'))
}
function mode(t){
 tool=t
 for(const el of all('#rail button[aria-pressed],#rail button:nth-child(-n+4)'))el.setAttribute('aria-pressed',el.dataset.act===tool)
 $('#stage').dataset.mode=t
 $('canvas').style.cursor=t==='hand'?'grab':'crosshair'
 const pal=$('#palette');pal.hidden=t!=='pen'
 if(!pal.hidden)pal.innerHTML=colors.map((c,i)=>`<button data-color="${c}" aria-label="${['Green','Red','Blue','Ochre','Purple'][i]} ink" aria-pressed="${color===c}"><i style="--swatch:${c}"></i></button>`).join('')+action('width',thickness+' px')
 $('#guide').hidden=!['add','move'].includes(t)
 $('#guide').textContent=t==='move'?'Tap the new location for your page.':'Tap anywhere to put a new page inside the drawing.'
}
function pinHTML(){
 const m=model(),b=board()
 $('#pins').innerHTML=pins().map((p,i)=>{
  const {id:k,x,y}=p,a=get(k),isTour=k==='concert',isNote=p.private
  const attrs=`data-go="${k}" data-x="${x}" data-y="${y}" aria-label="${titled(k)}"`
  if(p.graph){
   const style=k==='dag'||k==='record'?'dag':k==='blocked'?'fail':k==='mint'||k==='rooms'||k==='till'?'gold':''
   return `<button ${attrs} class="pin node ${style} ${id===k?'active':''}"><small>${a.label}</small><b>${a.title}</b><span>${live(k,m,s,log)}</span>${svg('chev')}</button>`
  }
  return `<button ${attrs} class="pin ${isNote?'note':isTour?'tour':''}"><i>${svg(isTour?'play':isNote?'book':'plus')}${!isTour&&!isNote?'<em>'+(i+1)+'</em>':''}</i><span>${isTour?'Concert tour':titled(k)}</span></button>`
 }).join('')
 const list=$('#index')
 list.innerHTML=b||id===blank||validId(id)?'':children(id).map((p,i)=>p.id==='concert'?jump('concert',svg('play')+' Follow one concert through all six','primary'):jump(p.id,'<i>'+(i+1)+'</i>'+p.title)).join('')
}
function render(camera){
 const p=page(),b=board(),personal=validId(id)
 undo.length=redo.length=0;syncHistory();mode('hand');crumbs()
 document.title=(personal?'My page':p.title)+' | Infinite Notebook · Extropy Engine'
 $('#outer').classList.toggle('overview',id===root)
 $('#outer').dataset.scene=b?'engine':p.lab||id==='concert'?'lab':id===home?'world':p.art?'field':'paper'
 $('#outer').classList.toggle('portrait',!!b?.narrow)
 $('#heading').innerHTML=b?
   `<div class="maphead"><div><small>${b.id==='dag'?'Inside the ledger':'Interactive model'}</small><h1>${b.id==='dag'?'The causal DAG':'Extropy Engine'}</h1></div>
   <div class="row">${b.id==='dag'?jump(root,'Full map','outline'):jump('dag',svg('graph')+' DAG','outline')}${jump('reading','Check the gate '+svg('next'),'primary')}</div></div>
   ${id===root?`<div class="welcome"><p>Extropy Engine helps people agree on a test, record the work and check whether it holds up.</p><p>Start at ${jump('identity','Your node','first-step')} and follow the arrows.</p></div>`:''}`:
   p.question&&!p.lab?`<p>${p.question}</p><a href="${p.href}">${p.link} ↗</a>`:id===blank?'<p>Draw here. Put a new page anywhere with the + page tool.</p>':id===home?'<p>Six ways to look at one concert</p>':''
 $('#hint').innerHTML=svg('mouse')+(b?'Open a block · Scroll to zoom':'Drag to pan · Pinch or scroll to zoom')
 $('#change').innerHTML=b?jump(home,svg('map')+' Six fields'):jump(root,svg('graph')+' Engine map')
 pinHTML()
 aside.innerHTML=p.engine?enginePanel(p):p.lab||id==='concert'?lesson(p):personal?editor(p):''
 aside.hidden=!aside.innerHTML;aside.scrollTop=0
 $('#reopen').hidden=true
 if(p.engine)updateEngine()
 if(p.lab||id==='concert')updateLesson()
 if(b&&p.engine&&compact.matches){
  const dot=b.pins.find(a=>a.id===id)
  if(dot)camera={x:dot.x,y:dot.y,z:b.narrow?2.9:1.55}
 }
 field.show(camera)
}
function togglePanel(){
 aside.hidden=!aside.hidden
 $('#reopen').hidden=!aside.hidden
 $('#reopen').textContent='Open '+page().title
 if(board())field.fit()
}
const panelHead=t=>`<div class="row"><small>${t}</small><button data-act="hide" title="Expand the canvas" aria-label="Expand the canvas">${svg('x')}</button></div>`
function range(k,label,min,max,step=1,group='param'){
 return `<label><span class="row">${label}<output id="out-${k}"></output></span><input type="range" data-${group}="${k}" min="${min}" max="${max}" step="${step}" aria-label="${label}"></label>`
}
const box=(k,t)=>`<label class="check"><input type="checkbox" data-gate="${k}" ${s[k]?'checked':''}>${t}</label>`
const item=k=>jump(k,`<span><small>${get(k).label||get(k).question||'Inside'}</small>${titled(k)}</span>${svg('next')}`)
const steps=list=>'<div class="steps">'+list.map(item).join('')+'</div>'
const connected={
 systems:['Feedback','A new inspection uses an earlier result as context. It adds evidence even when the reading stays the same.','repeat'],
 music:['Lladnaros','In the catalog audit, “Syntax Sabotage” treats politeness as a filter. What gets through a filter, and what has it left out of a claim?','signal'],
 protocols:['Shared rules','A message can arrive even if the job failed. Test the difference between acknowledgment and evidence.','verify'],
 economics:['Access','A till uses local context. Try the same XP with different CT and compare the sale.','till'],
 government:['A decision','A local vote can change when a crew inspects a gate. A vote cannot make a gate pass.','rooms'],
 law:['Evidence and review','A rule, a reading and a later challenge have different jobs. Keep a path to all three.','review']
}
function enginePanel(p){
 const main=['reading','verify','ledger','blocked','mint','repeat','dag','record','before','review'].includes(id)
 const meter=['rooms','till','standing'].includes(id)
 const c=connected[p.field]
 const details=`<p class="explain">${p.detail}</p>
 ${id==='dag'?'<p class="sub">Arrows from one visit to another show time order. The other branches show the parts of a record and access to it.</p>':''}`
 return panelHead('Engine · '+p.label)+`<h2>${p.title}</h2>
 ${!main?details:''}
 ${main||meter?`<div class="callout" id="output" aria-live="polite"></div>`:''}
 ${main?`<div class="row visit-actions">${action('append','Record visit →','primary')+action('resetCase','Reset example')}</div>
 <button data-act="nextWeek" class="block outline" hidden></button>
 <section id="visitInputs" class="controls">
 <div id="sampleReading">${range('clicks','Successful latches',0,10,1,'sim')}</div>
 <label id="newReading" hidden>Successful latches this visit
 <select id="latches"><option value="">Choose a result…</option>${Array.from({length:11},(_,i)=>`<option value="${10-i}">${10-i} of 10</option>`).join('')}</select></label>
 ${box('complete','All ten outcomes recorded')+box('signed','Priya checked this log')+box('copy','Reuse an old reading')}
 </section>
 <p id="lastVisit" class="sub" hidden></p>
 ${details}
 <div id="history"></div>`:''}
 ${meter?`<section>${range('web','CT on this web',0,100,5,'sim')+range('days','Idle days',0,730,10,'sim')}
 ${box('joined','Participating here')+(id==='rooms'?'':box('trained','Till has ten days of signed cash'))}</section>
 <p class="explain">${id==='rooms'?'IT = clip(H_gov · S_gov · κ · CT_W · β_gov, 0, 1). This example uses 1 for each governance input except CT_W and κ.':'The example till has equal cash in and out, so H_cap is 0.5 after training and zero before. S and β are 1. κ switches participation. L = clip(H_cap · S · κ · CT_W · β, 0, 1). EP = XP · L + 0.15 · L, capped at the example list amount of 1.'}</p>`:''}
 ${id==='mint'?`<details open><summary>Show the calculation</summary><p class="sub" id="math"></p><p class="sub">The structural floor XP ≥ ΔS/c_L² is never a second score. The site example uses the product. At the linked revision, xp-mint takes the larger of the product and a floor calculation, simplifies effort and substitutes 1 for zero elapsed seconds. The service and this illustration can differ.</p></details>`:''}
 ${main||meter?'<p class="fine">Simulated days and signatures. This browser cannot verify a real visit. The inspection uses the same model as <a href="/demo/run-a-claim/#inspection">Run a Claim</a>. No record, sale or vote leaves this browser.</p>':''}
 <h3>Follow the connection</h3>${steps(p.related)}
 ${id==='signal'?`<h3>Music and filters</h3><p class="sub">The Lladnaros catalog audit reads “Syntax Sabotage” as a study of politeness as a filter. What gets lost when someone rewrites the original report to make it sound better?</p><p class="sub"><a href="/papers/closing-the-loop">Read Closing the Loop ↗</a> · <a href="/music">Music ↗</a></p>${jump('music','Explore music '+svg('next'),'block outline')}`:''}
 <details open><summary>Read the source</summary><p class="sub"><a href="${p.ref}">Extropy Engine ↗</a> · <a href="${diagram}">Architecture ↗</a></p>
 <div class="links">${p.paths.map(k=>{const [name,href]=source(k);return `<a href="${href}">${name} ↗</a>`}).join('')}</div><p class="fine">GitHub · ${revision.slice(0,7)} · design and prototype</p></details>
 <h3>${c[0]}</h3><p class="sub">${c[1]}</p>
 ${id==='verify'?`<details class="meter-question"><summary>Who checks the meter?</summary>
 <p class="sub">The light went green ten times. Did the gate latch ten times? Or did you just test the light?</p>
 <p class="sub"><a href="/notebook/blind-spot/" target="_blank" rel="noopener">Try Blind Spot ↗</a> <span class="fine">Opens in a new tab.</span></p></details>`:''}
 ${jump(p.field,'Explore '+titled(p.field)+' '+svg('next'),'outline block')}
 ${action('snapshot',svg('note')+' Add a linked note','outline block')}`
}
function updateEngine(){
 const m=model(),{day,recorded,r,reason,xp,xpNow,L,ep,it,ct}=m
 const phase=recorded?'Recorded':'Preview'
 for(const el of all('[data-sim]')){
  const k=el.dataset.sim;if(s[k]===null)continue;el.value=s[k];$('#out-'+k).textContent=k==='web'?s.web/100:k==='clicks'?s.clicks+'/10':s.days
 }
 for(const n of all('.node'))n.querySelector('span').textContent=live(n.dataset.go,m,s,log)
 const meter=id==='rooms'||id==='till'||id==='standing'
 if($('#output'))$('#output').innerHTML=meter?
  `<strong>${id==='rooms'?'IT '+it.toFixed(3):id==='standing'?'Separate records':'L '+L.toFixed(3)}</strong><p>${recorded?'Recorded XP after idle time':'XP preview'} ${xpNow.toFixed(4)} for this inspection · CT ${ct.toFixed(3)} here · CAT unchanged</p><div>${id==='rooms'?'IT burns in this tally. Changing global XP cannot buy more votes.':'EP '+ep.toFixed(4)+' born and burned in the sale. Held EP 0.'}</div>`:
  `<strong>${reason?'Open · 0 XP':phase+' · '+xp.toFixed(4)+' XP'}</strong><p>Day ${day} · ${reason||r.clicks+'/10 · '+(r.held?'All latched.':'Gate missed. Inspection complete.')}</p><div>${recorded?'Visit on file.':day===1?'Sample visit.':'New simulated week.'} ${reason?'No new mark.':'Ten outcomes known. F = '+r.frequency+'.'}</div>`
 if($('#math'))$('#math').textContent=reason?'No eligible return for this trial.':'R = 1. F = '+r.frequency+'. The example maps ten newly known outcomes to ΔS = 10/100. One effort component is active, 1/6 hour × 0.8 informational weight. At 600 seconds the log is 0.3. '+phase+' = '+xp.toFixed(4)+' XP.'
 if($('#history')){
  const last=log.at(-1),receipt=$('#lastVisit')
  const advance=$('[data-act=nextWeek]')
  advance.hidden=!recorded
  advance.textContent='Start next simulated week · Day '+(day+7)
  $('#visitInputs').hidden=recorded
  $('#sampleReading').hidden=day!==1
  $('#newReading').hidden=day===1
  $('#latches').value=s.clicks??''
  for(const el of all('[data-gate]'))el.checked=s[el.dataset.gate]
  $('[data-gate=complete]').disabled=s.clicks===null||s.copy
  $('[data-gate=signed]').disabled=!s.complete||s.copy
  receipt.hidden=!last||recorded
  receipt.textContent=last?`Previous visit · Day ${last.day} · ${last.clicks}/10 · ${last.xp.toFixed(4)} XP`:''
  const focus=log[selectedVisit]
  $('[data-act=append]').disabled=recorded||!!reason
  $('#history').innerHTML=`<div class="row"><small>Visit history · sample</small>${id==='dag'?jump(root,'Exit to map '+svg('chev')):jump('dag','DAG '+svg('chev'))}</div><ol class="records"><li><b>R01</b> Repair · 10/10</li>${log.map((e,i)=>`<li><button data-visit="${i}" aria-pressed="${i===selectedVisit}">${readingId(i)} · Day ${e.day} · ${e.clicks}/10</button><br><span>Parent ${i?readingId(i-1):'R01'} · ${e.xp.toFixed(4)} XP recorded</span></li>`).join('')}${recorded?'':`<li class="draft"><b>${readingId(log.length)}</b> Day ${day} · proposed</li>`}</ol>
  ${focus?`<p class="sub">Reading ${readingId(selectedVisit)} · ${focus.inspector} observed ${focus.clicks}/10 on day ${focus.day}. ${focus.checker} checked the log. F = ${focus.frequency}. ${focus.held?'The gate met its target.':'The gate missed its target. The inspection is still complete.'}</p>`:''}`
 }
 field.paint()
}

function lesson(p){
 const intro=id==='concert',step=tour.indexOf(id),parent=intro?home:p.parent
 const ref=connected[parent]
 return panelHead(intro?'Shared experiment':titled(parent)+(guideTour?' · '+(step+1)+' / '+tour.length:''))+
 `<h2>${p.title}</h2>${intro?`<p>One band. One square. Six decisions.</p><p class="explain">An imaginary town gives the band a closing time. Change the set and follow the same clock through the crew bill, a vote and two pieces of evidence. The cue and the gate queue are separate exercises at this show.</p>`:`<p class="question">${p.question}</p><p class="explain">${p.body}</p>`}
 <div id="output" class="callout" aria-live="polite"></div>
 <section>${(intro?['songs','bpm']:p.keys).map(k=>range(k,...controls[k].slice(0,4))).join('')}</section>
 ${intro?`${action('begin','Start with the band '+svg('next'),'primary block')}${steps(tour)}`:
 `${guideTour?step===tour.length-1?jump('concert','Review the show '+svg('next'),'primary block'):jump(tour[step+1],'Next · '+titled(tour[step+1])+' '+svg('next'),'primary block'):''}
 <p class="challenge">${p.challenge}</p><h3>Inside the Engine</h3><p class="sub">${ref[1]}</p>
 ${jump(ref[2],titled(ref[2])+' '+svg('graph'),'block outline')}
 ${parent==='music'?'<a href="/papers/closing-the-loop">Lladnaros · Closing the Loop ↗</a>':''}
 <hr><h3>Try another field</h3><p class="explain">${p.why}</p>
 ${jump(p.bridge,titled(p.bridge)+' '+svg('next'),'block outline')}
 ${jump('concert','All six concert experiments','block')}`}
 ${action('snapshot',svg('note')+' Save result as a note','block outline')+action('resetLab','Reset all experiment inputs')}`
}
function chart(v){
 const plot=(fn,color)=>`<polyline points="${Array.from({length:301},(_,i)=>i+','+fn(i)).join(' ')}" fill="none" stroke="${color}" stroke-width="1.8"/>`
 const graph=s=>`<svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`
 if(id==='pitch')return graph(plot(i=>15+12*Math.sin(i*v.freq/600),'white')+plot(i=>45+12*Math.sin(i*v.freq*2**(v.semi/12)/600),'#ffda85'))
 if(id==='feedback')return graph(plot(i=>55-48*(v.gain/100)**(v.rounds*i/300)/Math.max(1,(v.gain/100)**v.rounds),'#ffda85'))
 if(id==='rhythm'){
  const n=+result(id,v)[0].split(' ')[1]
  return graph([v.one,v.two].map((k,j)=>Array.from({length:n/k+1},(_,i)=>`<rect x="${i*k*294/n}" y="${5+j*28}" width="${Math.min(6,230*k/n)}" height="20" rx="1" fill="${j?'white':'#ffda85'}"/>`).join('')).join(''))
 }
 return ''
}
function updateLesson(){
 const v=data.values,c=concert(v),title=id==='concert'?['Stop at '+time(c.end),'Crew $'+c.bill+' · Total $'+c.cost+' · Receipts $'+c.receipts]:result(id,v)
 for(const el of all('[data-param]')){
  const k=el.dataset.param;el.value=v[k];$('#out-'+k).textContent=display(k,v[k])
  el.setAttribute('aria-valuetext',display(k,v[k]))
 }
 $('#output').innerHTML=`<strong>${title[0]}</strong><p>${title[1]}</p>${chart(v)}${['concert','tempo','rule','cost','budget','vote','assembly','evidence','appeal'].includes(id)?`<div>Finish ${time(c.end)} · Deadline ${time(c.limit)}<br>Cost $${c.cost} · First clock · ${c.first}</div>`:''}`
}
function editor(p){
 return panelHead('Personal · local to this browser')+`<label>Page title<input id="name" maxlength="90" value="${esc(p.title)}"></label>
 <label>Notes<textarea id="body" maxlength="30000" rows="6" placeholder="What would you check next?">${esc(p.body)}</textarea></label>
 <p class="sub">Draw on the sheet or place a new page inside it. Your notes save here automatically. Export a backup in My pages.</p>
 <div class="row wrap">${action('inside',svg('note')+' Add inside','primary')+action('move','Move pin','outline')}</div>
 ${myKids(id).length?'<h3>Inside this page</h3>'+steps(myKids(id).map(p=>p.id)):''}
 <h3>Connections</h3>${p.links.map(k=>`<div class="row">${jump(k,titled(k)+' ↗')}<button data-remove="${k}" aria-label="Remove connection">${svg('x')}</button></div>`).join('')}
 ${action('connect','Link another page','outline block')}<hr>${action('delete','Delete page','danger')}`
}
function dialog(title,body){
 $('dialog section').innerHTML='<h2 id="dialogTitle">'+title+'</h2>'+body
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function place(x,y,body=''){
 if(tool==='move'&&get(moveId)){
  Object.assign(get(moveId),{x,y});mode('hand');pinHTML();field.paint();save();tell('Page moved.');return
 }
 locationForNote={x,y,parent:id,body}
 mode('hand')
 dialog('Put a page here',`<form id="newpage"><label>Page title<input id="newtitle" maxlength="90" placeholder="Name this detail" required></label><label>Notes<textarea id="newbody" placeholder="Add an observation or a question…" maxlength="30000">${esc(body)}</textarea></label><p class="sub">Saved in this browser. The page opens with its own drawing space.</p><button class="primary block">Create and enter ${svg('next')}</button></form>`)
 $('#newtitle').focus()
}
function find(kind){
 const pick=kind==='connect'
 dialog(pick?'Connect a page':'Find a page',`<input type="search" id="query" placeholder="Search ideas, pages or code…" aria-label="Search terms"><div class="results"></div>`)
 const search=()=>{
  const q=$('#query').value.trim().toLowerCase()
  const choices=[...myPages().reverse(),bookPage,...Object.values(atlas)].filter(p=>!pick||p.id!==id&&!page().links.includes(p.id))
  const hits=choices.filter(p=>[p.title,p.body,p.question,p.summary,p.intro,p.label,p.detail,p.paths?.join(' ')].join(' ').toLowerCase().includes(q)).sort((a,b)=>Number(b.title.toLowerCase().includes(q))-Number(a.title.toLowerCase().includes(q)))
  $('.results').innerHTML=hits.map(p=>`<button ${pick?'data-connect':'data-go'}="${p.id}"><span><small>${p.parent?titled(p.parent):'Notebook'}</small>${titled(p.id)}</span>${svg('next')}</button>`).join('')||'<p>No matching pages.</p>'
 }
 $('#query').oninput=search;search();$('#query').focus()
}
function library(){
 dialog('My pages',`<p id="health">${saved?'Your work saves in this browser. Export a backup to keep it or move it.':'Storage unavailable or changed. Export a backup before leaving.'}</p>
 <div class="row wrap">${jump(blank,svg('pen')+' Blank notebook','primary')+action('here',svg('note')+' New page here','outline')}</div>
 <div class="results">${myPages().reverse().map(p=>jump(p.id,`<span><small>Inside ${titled(p.parent)}</small>${titled(p.id)}</span>${svg('next')}`)).join('')||'<p>No personal pages yet. Draw on any sheet or put a page inside one.</p>'}</div>
 <hr><h3>Backups</h3><p>Files include your pages, drawings, connections and six-field settings. Example inspection runs reset on reload.</p>
 <div class="row wrap">${action('export','Export JSON','outline')+action('import','Import backup','outline')}</div>`)
}
function help(){
 dialog('How to explore',`<p>Start at Your node and follow the arrows. Choose Retest to change the gate reading. Open the DAG to see parent links and inspect a record. Blue lines show the history path. Rust marks the refusal path.</p>
 <div class="row wrap">${jump(root,'Engine map','primary')+jump('dag','Causal DAG','outline')+jump(home,'Six fields','outline')}</div>
 <p>Pinch, scroll or use + and −. Drag with the hand to move. Tap a block to open it. Close the side panel to draw across the whole sheet. Use 0 to center and F to fit all drawings.</p>
 <p>Choose the pen to draw. Select the page tool and tap a detail to place another page inside it. Each page has its own space. Use My pages to find your work or move a backup between devices.</p>
 <p>Keyboard shortcuts include H for hand, P for pen, E for eraser, N for a page and / for search. Escape goes up a level.</p>
 <p>Experiment inputs and notes stay in this browser. Anyone using this browser profile can see them. The map is an interactive model of the documented design. It neither connects to a running node nor sends transactions.</p>
 <footer><nav><a href="/">Extropy Engine</a><a href="/how-it-runs">How it runs</a><a href="/math">Math</a><a href="/music">Music</a><a href="/dollar">The dollar</a><a href="${diagram}">GitHub architecture</a></nav><nav aria-label="Profiles"><a href="https://www.youtube.com/@Lladnaros">YouTube</a><a href="https://x.com/lladnaros">X / Twitter</a><a href="https://www.threads.net/@decentframework">Threads</a><a href="https://www.instagram.com/decentframework">Instagram</a><a href="https://www.facebook.com/Lladnaros">Facebook</a><a href="https://www.tiktok.com/@lladnaros">TikTok</a><a href="https://www.reddit.com/user/Few-Bluebird9443/">Reddit</a><a href="https://github.com/00ranman">GitHub</a><a href="https://rgossett1.academia.edu">Academia</a></nav></footer>`)
}
function backup(){
 const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='Extropy-Notebook-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
$('#import').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return
 try{
  if(f.size>30e6)throw Error()
  pending=parseFile(await f.text())
  dialog('Restore this backup?',`<p>This replaces the current notebook with ${Object.keys(pending.pages).length} personal pages and their drawings. Save your current work first if you want both.</p><div class="row wrap">${action('export','Export current','outline')+action('restore','Restore backup','primary')}</div>`)
 }catch{dialog('Could not load the backup','<p>Choose a valid notebook JSON file smaller than 30 MB. Your current work is unchanged.</p>')}
}
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id!=='newpage')return
 const k=makeId()
 data.pages[k]={...locationForNote,id:k,title:$('#newtitle').value.trim()||'Untitled page',body:$('#newbody').value,links:[]}
 save();go(k)
})
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.param
 if(k){data.values[k]=+el.value;normalize(data.values,k);updateLesson();persist()}
 if(el.id==='latches'||el.dataset.sim==='clicks'){
  s.clicks=el.value===''?null:+el.value
  s.signed=false
  if(el.id==='latches')s.complete=false
  updateEngine()
 }else if(el.dataset.sim){s[el.dataset.sim]=+el.value;updateEngine()}
 if(el.dataset.gate){
  const key=el.dataset.gate
  s[key]=el.checked
  if(key!=='signed')s.signed=false
  updateEngine()
 }
 if(el.id==='name'||el.id==='body'){
  page()[el.id==='name'?'title':'body']=el.value;crumbs();persist()
 }
})
function act(a){
 switch(a){
 case 'hand':case 'eraser':case 'pen':case 'add':mode(tool===a?'hand':a);break
 case 'width':thickness={1:3,3:6,6:1}[thickness];mode('pen');break
 case 'undo':rewind(undo,redo,'old');break
 case 'redo':rewind(redo,undo,'next');break
 case 'fit':field.fit();break
 case 'frame':field.fit(true);break
 case 'plus':field.zoom(1.5);break
 case 'minus':field.zoom(1/1.5);break
 case 'hide':case 'panel':togglePanel();break
 case 'library':library();break
 case 'import':$('#import').click();break
 case 'export':backup();break
 case 'restore':data=pending;pending=null;modal.close();save();if(id===blank)render();else go(blank);break
 case 'help':help();break
 case 'close':modal.close();break
 case 'search':case 'connect':find(a);break
 case 'inside':mode('add');break
 case 'move':moveId=id;go(page().parent,{move:true});break
 case 'here':case 'snapshot':{
  modal.close()
  const {x,y,z}=field.focus()
  place(x+(Math.random()-.5)*.25/z,y+.22/z,a==='snapshot'?page().title+'\n'+($('#output')?.innerText||page().summary)+'\n'+(page().lab?page().keys.map(k=>controls[k][0]+' '+display(k,data.values[k])).join('\n'):''):'')
  break
 }
 case 'delete':dialog('Delete this page?',`<p>“${titled(id)}” and all pages inside it will be removed from this browser.</p><div class="row">${action('close','Cancel','outline')+action('removeTree','Delete these pages','danger')}</div>`);break
 case 'removeTree':{
  const to=page().parent;removeTree(data,id);save();modal.close();id=to;history.replaceState({page:to},'',publicPage(to)?'#'+to:'#mine');render();break
 }
 case 'begin':guideTour=true;go(tour[0]);break
 case 'resetLab':data.values=defaults();save();updateLesson();break
 case 'append':{
  if(!recordVisit(log,s))break
  selectedVisit=log.length-1;updateEngine();$('.records').scrollTop=$('.records').scrollHeight
  break
 }
 case 'nextWeek':{
  if(!nextWeek(log,s))break
  updateEngine()
  aside.scrollTop=0
  $('#latches').focus({preventScroll:true})
  break
 }
 case 'resetCase':log.length=0;selectedVisit=-1;Object.assign(s,draft());render();break
 }
}
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t||field.busy())return
 const d=t.dataset
 if(d.go)go(d.go)
 if(d.visit!==undefined){selectedVisit=Number(d.visit);updateEngine();$('[data-visit="'+selectedVisit+'"]').scrollIntoView({block:'nearest'})}
 if(d.connect||d.remove){
  if(d.connect)page().links.push(d.connect)
  else page().links=page().links.filter(k=>k!==d.remove)
  save();modal.close();aside.innerHTML=editor(page())
 }
 if(d.color){color=d.color;mode('pen')}
 if(d.act)act(d.act)
})
document.addEventListener('keydown',e=>{
 if(modal.open||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||field.busy()||e.altKey)return
 const ctrl=e.metaKey||e.ctrlKey,k=e.key.toLowerCase()
 if(k==='escape'){if(tool!=='hand')mode('hand');else if(page().parent)go(page().parent);return}
 if(!ctrl&&k.startsWith('arrow')){
  e.preventDefault();field.move(k==='arrowleft'?60:k==='arrowright'?-60:0,k==='arrowup'?60:k==='arrowdown'?-60:0);return
 }
 const a=ctrl?({k:'search',z:e.shiftKey?'redo':'undo',y:'redo'})[k]:({h:'hand',e:'eraser',p:'pen',n:'add','/':'search','?':'help','+':'plus','=':'plus','-':'minus','0':'fit',f:'frame'})[k]
 if(a){e.preventDefault();act(a)}
})
narrow.addEventListener('change',()=>{if(board())render()})
render()

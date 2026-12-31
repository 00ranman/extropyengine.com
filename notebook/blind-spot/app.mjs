import {C,H,pulse,waveform,run,probeChunk,tol} from './model.mjs?v=d394903eaa85'
import {view,dataPlot} from './optics.mjs?v=d394903eaa85'
import {timing} from './timing.mjs?v=d394903eaa85'
const $=id=>document.getElementById(id),q=sel=>Array.from(document.querySelectorAll(sel))
const set=(id,s)=>$(id).textContent=s,show=(id,b)=>$(id).hidden=!b
const renderer=view({wave:$('wave'),rig:$('rig'),la:$('lineA'),lb:$('lineB')})
let share=.25,listen=false,insidePeaks=[0,0]
let step=0,inside=false,tricky=false,values=pulse(),shape='pulse',t=.5,u=.5,merged=false
let data,settings,first=false,stack=false,notice='',lock=null,verdict='',busy=false,serial=0,aud=null,records=[],trialNumber=0
const stages=[
 ['Make them disagree.','In <b class="a">A</b>, the glass distorts the light. In <b class="b">B</b>, the detector does. Draw any signal and try to tell them apart.'],
 ['Move the filter.','Both paths now have the same dimmer. Try it before the glass, then move it between the glass and the detector.'],
 ['Test the test.','I changed <b class="b">B’s</b> filters. They cut brighter light more sharply. Try to catch them by stacking, swapping or combining them.'],
 ['Which one is it?','One hidden machine is running. It uses the same filters as the last test. Move them until only <b class="a">A</b> or <b class="b">B</b> fits the mystery reading.'],
 ['Two answers? Try infinity.','The filters are gone. Move the distortion from the detector into the glass in <b class="b">B</b>. Watch the light inside change while the final readings stay put.']
]
const fmt=x=>x!==0&&x<.00001?x.toExponential(2):x.toFixed(5)
const pct=x=>+(100*x).toFixed(4)+'%'
const gapLabel=x=>x===0?'0.00000':fmt(x)
const speech=(title,why,win=false)=>{set('result',title);set('why',why);$('finding').classList.toggle('win',win)}
function selectHiddenModel(){
 const v=new Uint8Array(1);crypto.getRandomValues(v);return (v[0]&1)?'A':'B'
}
function sampleSettings(){
 if(step===4)return {t:1,u:1,inside:false,tricky:false,drawPlates:false,two:false,share}
 let a=step===0?1:t,b=step<2?1:u
 if(step===2&&merged){a=t*u;b=1}
 return {t:a,u:b,inside,tricky,drawPlates:step>0,two:step>=2&&!(step===2&&merged)}
}
function record(event,extra={}){
 records.push({sequence:records.length+1,after:records.length||null,at:new Date().toISOString(),stage:stages[step][0],event,
 ...settings,shape,signal:[...values],predictions:{A:data.a,B:data.b,maxAbsoluteGap:data.gap},...extra})
}
function rendering(){
 settings=sampleSettings();data=run(values,settings);renderer(data,{...settings,values})
 set('outA',fmt(data.a));set('outB',fmt(data.b));set('gap',gapLabel(data.gap));set('same',data.gap>tol?'Separated':'Identical')
 $('same').classList.toggle('split',data.gap>tol)
 set('tVal',pct(t));set('uVal',pct(u));$('t').value=Math.round(t*100);$('u').value=Math.round(u*100)
 set('combine',merged?'Stack again':'Use one at '+pct(t*u))
 $('swap').disabled=merged
 q('[data-shape]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.shape===shape))
 q('[data-slot]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.slot===(inside?'inside':'before')))
 if(step===3)set('sealed',fmt(lock==='A'?data.a:data.b))
 if(step===4)interior()
 if(aud)tone()
 feedback()
}
function feedback(){
 show('go',true);show('other',true);show('save',false);show('running',busy)
 if(busy){show('go',false);show('other',false);speech('Looking for a counterexample…',step===0?'Comparing readings across a million different source levels.':'Comparing the readings, reversing the stack and combining both filters.');return}
 const nullSignal=data.peak<=tol,extreme=settings.t*settings.u<tol||Math.abs(settings.t*settings.u-1)<tol
 const same=data.gap<tol
 if(step===0){
  if(!first){
    speech('Two paths. One reading.',nullSignal?'Both inputs are dark. Draw a pulse or choose a preset.':'Try a million other inputs. Even one difference would separate the two explanations.')
    set('go','Fire 1,000,000 probes');set('other','Try a filter')
  }else{
    speech('1,000,000 matches. Zero differences.','You can change the input forever. The same transformation happens somewhere along each path. What if you change the path itself?',true)
    set('go','Add a filter');set('other','Run again')
  }
 }
 if(step===1){
  if(!same)speech('There it is.','Dim the light before it reaches the distorted detector and it responds differently. One new position did what a million inputs couldn’t.',true)
  else if(nullSignal||extreme)speech('No contrast.','Choose a nonzero signal and a filter setting between 0% and 100%.')
  else speech('Still identical.','Here, both dimmers act first. Try putting them after the glass.')
  set('go',same?'Find the difference':'Challenge the filter');set('other','Back to signal')
 }
 if(step===2){
   let context=merged?'A single filter at '+pct(t*u)+' gives the same result as your stack.':notice==='swap'?'Reversing the pair changes neither output.':'The dials multiply to '+pct(t*u)+'. Both paths agree again.'
   if(!stack)speech('The difference vanished.',context+' Even a faulty filter can agree with every other faulty filter.')
   else speech('All three checks passed.','A million tests. B still has the wrong transmission curve. Every order and combination checked out, down to rounding.',true)
   set('go',stack?'Take the blind test':'Test 1,000,000 combinations');set('other',stack?'Run again':'Take the blind test')
 }
 if(step===4){
   const message=share===1?'You made the two machines physically identical in this model. Move the slider back to separate their interiors.':'Every split gives the same output. More repetitions can tell you how stable the reading is. To locate the cause, you needed a different place to look.'
   speech('One result. Infinitely many machines.',message,true)
   show('save',true);set('go','New blind test');set('other','Start over')
 }
 if(step===3){
   show('choices',!verdict)
   if(verdict){
    const ok=verdict===lock
    speech(ok?'You caught it. It’s '+lock+'.':'The reading fits '+lock+'.',ok?'Moving the same hardware changed what the reading could tell you. That conclusion holds for these two models. You can challenge it again.':'You chose '+verdict+'. The mystery peak matches '+lock+' while the other prediction differs. Try again with a fresh machine.',ok)
    set('go','Open the machines');set('other','New blind test');show('save',true)
   }else{
    if(same&&notice==='refused')speech('Call refused. Both models fit.','A guess can be right by accident. Find a measurement on which A and B disagree.')
    else if(same)speech('Both explanations still fit.',nullSignal||extreme?'Try a pulse and set both dials between 0% and 100%.':'One machine has already been selected. It stays fixed while you change the test.')
    else speech('Now you can tell.','Which peak matches the mystery reading? Make your call while the predictions are apart.',true)
    show('go',false);set('other','Back to stack')
   }
 }
}
function goto(n,scroll=true){
 if(n===step&&n!==3&&scroll)return
 if(step===4&&listen)mute()
 cancelRun();step=n;inside=step>=2;tricky=step>=2;t=.5;u=.5;merged=false;notice='';verdict=''
 if(step===4){
   share=.25;$('share').value=250;show('reveal',true);$('path').classList.add('unlocked')
   q('[data-step]')[3].textContent='Blind';inside=false;tricky=false
 }
 if(n===3){lock=selectHiddenModel();trialNumber++}else lock=null
 if(n===1&&Math.max(...values)<=tol){values=pulse();shape='pulse'}
 $('title').textContent=stages[step][0];$('lead').innerHTML=stages[step][1]
 document.body.classList.toggle('compact',step!==0)
 q('[data-step]').forEach((b,i)=>{b.classList.toggle('past',i<step);if(i===step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
 show('bonus',step===4);show('adjust',step>0&&step<4);show('plate',step===1||step===3)
 show('dial2',step>=2);show('stackbtns',step===2);show('blind',step===3)
 set('dialTitle',step>=2?'First dial':'Transmission')
 frozen(false);rendering()
 record('enter',step===3?{blindRound:trialNumber,chosenBeforeObservations:true}:{})
 if(scroll){$('title').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})}
}
function frozen(b){
 q('#adjust button,#adjust input,#presets button').forEach(e=>e.disabled=b);$('wave').style.cursor=b?'default':'crosshair'
}
function reset(){
 show('reveal',false);$('path').classList.remove('unlocked');q('[data-step]')[3].textContent='Blind test'
 first=false;stack=false;values=pulse();shape='pulse';records=[];trialNumber=0;goto(0,false);window.scrollTo(0,0)
}
function cancelRun(){busy=false;serial++}
function fire(){
 if(busy)return
 const id=++serial,isStack=step===2
 busy=true;frozen(true);feedback()
 let n=0,errors={max:0,swaps:0,merged:0}
 set('num','0');$('meter').value=0
 const then=performance.now()
 const fn=()=>{
  if(id!==serial)return
  const end=Math.min(Math.max(n+12500,Math.round((performance.now()-then)*910)),1000000),r=probeChunk(n,end,isStack)
  for(const k of Object.keys(errors))errors[k]=Math.max(errors[k],r[k])
  n=end;set('num',n.toLocaleString('en-US'));$('meter').value=n
  if(n<1000000){setTimeout(fn,18);return}
  busy=false;frozen(false)
  const pass=Object.values(errors).every(x=>x<=tol)
  if(isStack)stack=pass;else first=pass
  rendering();record('probe sweep',{pass,grid:isStack?'1000 source levels x 1000 dial pairs':'1000000 source levels',n,absoluteTolerance:tol,worstErrors:errors})
  if(!pass)speech('A discrepancy survived.',JSON.stringify(errors))
 }
 setTimeout(fn,16)
}
function changeModel(){
 if(busy||verdict)return
 notice=''
 rendering()
}
function pick(n){
 if(verdict)return
 const mystery=lock==='A'?data.a:data.b
 if(data.gap<=tol||fmt(data.a)===fmt(data.b)){
   notice='refused';record('ambiguous',{blindRound:trialNumber,guess:n,mystery,decision:'unresolved'})
   feedback()
   if(data.gap>tol)speech('Too close to call.','The peaks round to the same value. Try a brighter signal and midrange dials.')
   return
 }
 verdict=n;record('call',{blindRound:trialNumber,guess:n,mystery,hiddenModel:lock,decision:n===lock?'match':'miss',
 predictedTraces:{A:data.waveA,B:data.waveB}});frozen(true);feedback()
}
function save(){
 const bundle={experiment:'Blind Spot',simulation:true,version:1,selectedRound:trialNumber,scope:'Two noiseless models. This local file is an editable simulation record, with no independent attestation.',
 formulas:{H:'x/(1+3*x)',F:'t*x/(1+3*(1-t)*x)',A:'H in glass. Linear filters.',B:'H in detector. Linear filters in Filter, F in Stack and Blind. Inside divides coefficient 3 with fraction share in glass and the remainder in the detector, with filters removed.',inside:'filters placed after the glass, before the detector',filterDials:'t, u in [0,1]. A missing filter is represented by 1.',gapTolerance:tol},events:records}
 const url=URL.createObjectURL(new Blob([JSON.stringify(bundle,null,2)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='blind-spot-round-'+trialNumber+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000)
}
$('go').onclick=()=>{
 if(step===0){if(!first)fire();else goto(1)}
 else if(step===1){if(data.gap<=tol){if(Math.max(...values)<=tol){values=pulse();shape='pulse'}if(t===0||t===1)t=.5;inside=true;rendering();record('separate with linear filters')}else goto(2)}
 else if(step===2){if(!stack)fire();else goto(3)}
 else if(step===3&&verdict)goto(4)
 else goto(3)
}
$('other').onclick=()=>{
 if(step===0)return first?fire():goto(1)
 if(step===1)return goto(0)
 if(step===2)return stack?fire():goto(3)
 if(step===4)reset();else if(verdict)goto(3);else goto(2)
}
$('save').onclick=save;$('reset').onclick=reset
q('[data-step]').forEach((b,i)=>b.onclick=()=>goto(i))
q('[data-slot]').forEach(b=>b.onclick=()=>{inside=b.dataset.slot==='inside';changeModel();record('move filters')})
q('[data-shape]').forEach(b=>b.onclick=()=>{shape=b.dataset.shape;values=waveform(shape);changeModel();record('preset')})
for(const name of ['t','u']){
 $(name).oninput=()=>{t=+$('t').value/100;u=+$('u').value/100;changeModel()}
 $(name).onchange=()=>record('change dial')
}
$('swap').onclick=()=>{[t,u]=[u,t];notice='swap';rendering();record('swap')}
$('combine').onclick=()=>{merged=!merged;notice='';rendering();record(merged?'combine':'restore stack')}
$('guessA').onclick=()=>pick('A');$('guessB').onclick=()=>pick('B')
const wave=$('wave')
let last=null,drag=null
function draw(e){
 if(busy||verdict||drag!==e.pointerId)return
 const r=wave.getBoundingClientRect(),i=Math.max(0,Math.min(values.length-1,Math.round((e.clientX-r.left)/r.width*(values.length-1)))),v=Math.max(0,Math.min(1,1-(e.clientY-r.top-9)/(r.height-18)))
 if(last&&i!==last.i){
  for(let j=Math.min(last.i,i);j<=Math.max(last.i,i);j++){
    values[j]=last.v+(v-last.v)*(j-last.i)/(i-last.i)
  }
 }
 values[i]=v;last={i,v};shape='drawn';changeModel()
}
wave.onpointerdown=e=>{if(busy||verdict||!e.isPrimary)return;drag=e.pointerId;wave.setPointerCapture(drag);draw(e)}
wave.onpointermove=e=>{if(drag!==null)draw(e)}
wave.onlostpointercapture=e=>{if(drag===e.pointerId){drag=null;last=null;record('draw')}}
function interior(){
 const a=values.map(x=>H(x)),b=values.map(x=>H(x,share*C))
 insidePeaks=[Math.max(...a),Math.max(...b)]
 set('ia','A  '+fmt(insidePeaks[0]));set('ib','B  '+fmt(insidePeaks[1]))
 set('inGlass','Glass '+pct(share));set('inDetector','Detector '+pct(1-share))
 const el=$('tap'),{width:w,height:h}=el.getBoundingClientRect()
 if(!w||!h)return
 const ratio=Math.min(2.25,window.devicePixelRatio||1)
 el.width=w*ratio;el.height=h*ratio
 const c=el.getContext('2d');c.scale(ratio,ratio)
 c.strokeStyle='#243042';c.lineWidth=1
 for(let i=1;i<12;i++){c.beginPath();c.moveTo(i*w/12,0);c.lineTo(i*w/12,h);c.stroke()}
 for(let i=1;i<=3;i++){c.beginPath();c.moveTo(0,i*h/4);c.lineTo(w,i*h/4);c.stroke()}
 for(const [curve,color,dash] of [[b,'#ffb077',[]],[a,'#6befe4',[5,3]]]){
   c.strokeStyle=color;c.lineWidth=2;c.setLineDash(dash);c.beginPath()
   curve.forEach((v,j)=>c.lineTo(j*w/(curve.length-1),h-6-v*(h-12)));c.stroke()
 }
}
$('share').oninput=()=>{share=+$('share').value/1000;rendering()}
$('share').onchange=()=>record('move distortion',{insidePeaks:[...insidePeaks]})
window.addEventListener('resize',()=>{if(step===4)interior()})
function listenUI(){set('ear',listen?'Listen at output':'Listen inside');$('ear').setAttribute('aria-pressed',listen)}
function mute(){
 listen=false;listenUI()
 if(aud){const a=aud;a.gain.gain.setTargetAtTime(0,a.c.currentTime,.015);aud=null;setTimeout(()=>a.c.close(),100)}
 $('sound').setAttribute('aria-pressed','false');$('sound').setAttribute('aria-label','Hear the readings');$('sound').querySelector('span').textContent='Sound off'
}
function tone(){
 const {c,voices}=aud,levels=step===4&&listen?insidePeaks:[data.a,data.b],unison=Math.abs(levels[0]-levels[1])<tol
 for(let i=0;i<2;i++){const v=voices[i],freq=210+550*levels[i]
  v.osc.frequency.setTargetAtTime(freq,c.currentTime,.022)
  v.vol.gain.setTargetAtTime(data.peak<tol?0:unison?(i?0:.45):.30,c.currentTime,.023)
 }
}
$('ear').onclick=async()=>{listen=!listen;listenUI();if(!aud)await startSound();else tone()}
$('sound').onclick=()=>aud?mute():startSound()
async function startSound(){
 try{
 const c=new (window.AudioContext||window.webkitAudioContext)(),gain=c.createGain()
 gain.gain.value=.09;gain.connect(c.destination)
 const voices=[0,1].map(()=>{const osc=c.createOscillator(),vol=c.createGain();vol.gain.value=0;osc.connect(vol);vol.connect(gain);osc.start();return {osc,vol}})
 aud={c,gain,voices};await c.resume()
 if(aud){tone();$('sound').setAttribute('aria-pressed','true');$('sound').setAttribute('aria-label','Mute the readings');$('sound').querySelector('span').textContent='Sound on'}
 }catch(e){mute();speech('Sound unavailable.','The numerical comparison still works in this browser.')}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)mute()})
const dialog=$('book')
function plot(){
 const i=+$('dataTime').value,[dt,n,k,S]=timing[i]
 set('delta',(dt>0?'+':'')+(dt/1000)+' ns');set('S',S.toFixed(3));set('trial',n);set('win',k)
 $('dataTime').setAttribute('aria-valuetext',$('delta').textContent)
 dataPlot($('dataPlot'),timing,i)
}
function tab(id){
 if(!dialog.open){mute();dialog.showModal()}
 q('[data-tab]').forEach(b=>{const on=b.dataset.tab===id;b.setAttribute('aria-pressed',on);show(b.dataset.tab,on)})
 dialog.scrollTop=0;if(id==='data')requestAnimationFrame(plot)
}
q('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab))
$('real').onclick=()=>tab('data');$('notes').onclick=()=>tab('story');$('close').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
$('dataTime').oninput=plot;$('dateReset').onclick=()=>{$('dataTime').value=100;plot()}
window.addEventListener('resize',()=>{if(dialog.open&&!$('data').hidden)plot()})
goto(0,false)

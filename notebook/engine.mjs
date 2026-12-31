import {inspectGate,leak} from '../fieldwork/model.mjs?v=d394903eaa85'
import {atlas,home} from './atlas.mjs?v=d394903eaa85'

export const root='engine'
export const code='https://github.com/00ranman/extropy-engine'
export const revision='20eb046841403d3cac17231cd599e0af4b4facfd'
export const repo=code+'/tree/'+revision
export const diagram=code+'/blob/'+revision+'/DIAGRAM.md'
export const sources={
  router:['signalflow','src/lib.ts'],parents:['dag-substrate','src/index.ts#L102-L154'],
  order:['dag-substrate','src/index.ts#L202-L245'],close:['loop-ledger','src/index.ts#L79-L106'],
  criteria:['xp-mint','src/index.ts#L141-L198'],stamp:['xp-mint','src/index.ts#L62-L78'],
  product:['xp-formula','src/index.ts#L126-L166'],sale:['xp-formula','src/index.ts#L175-L197'],
  decay:['xp-formula','src/index.ts#L199-L207'],vote:['xp-formula','src/index.ts#L210-L219'],
}
export function source(k){
 const s=sources[k]
 if(s)return [s[0]+' · '+s[1].split('/').at(-1),code+'/blob/'+revision+'/packages/'+s.join('/')]
 return [k,repo+'/packages/'+k]
}
atlas.engine={id:root,title:'Engine map',board:root}
atlas[home].parent=root
atlas[home].title='Six fields'
function part(id,title,label,summary,detail,paths,ref,connections,field,board=root){
 if(Object.hasOwn(atlas,id))throw Error('Duplicate notebook page '+id)
 atlas[id]={id,title,label,summary,detail,paths:paths.split(' '),ref,related:connections.split(' '),field,board,parent:board,engine:true}
}
part('identity','Your node','Identity','did:key · local log',
 'A person starts on their device. The Personal Signed Local Log (PSLL) holds their working history. A pocket is a group of people. A node is a computer that can exchange records. A person’s history branches across many jobs.',
 'identity psll-sync','/web3/node','faces mesh privacy','protocols')
part('faces','Four ways in','Work','LocalFlow · HomeFlow',
 'LocalFlow handles a ride or an errand. HomeFlow handles a household task or a neighborhood board. The quest market breaks work into short jobs. The merchant till handles a sale. All four use the same protocol. Our gate inspection starts in HomeFlow.',
 'localflow homeflow quest-market merchant-till neighborhood-app','/house/','signal identity till','systems')
part('signal','SignalFlow','Router','Propose a measure',
 'The router combines a claim, local context and comparable public records. It proposes a measure and an estimate of ΔS. For this inspection the question is how often the latch works today. Start with ten unknown swing outcomes. The inspector cannot set their own XP.',
 'router signalflow decomposition-kit','/how-it-runs','ledger privacy reading','protocols')
part('ledger','Loop ledger','Open a record','Test agreed in advance',
 'The record says what would count before the work begins. A repair needs ten straight latches without lifting. An inspection needs ten recorded outcomes. The ledger checks positive ΔS and passed consensus before emitting loop.closed. Each later inspection gets a new record.',
 'close contracts','/web3/loop','reading dag verify','systems')
part('reading','Retest','Evidence','Count the swings',
 'Mara fixed the hinge. Deshawn tests it. Priya checks the log. The first swing is a test. The next nine are retests. A later visit is new work even after a perfect run. A complete 9/10 answers the inspection question and shows the gate missed its repair target.',
 'homeflow validation-neighborhoods','/demo/run-a-claim/#inspection','verify dag repeat','systems')
part('verify','Verification','Decision','Evidence + agreement',
 'Check the declared question, the observed return and the two sides of the record. A signature attests to what someone saw. Agreement alone leaves the measure missing. A complete new inspection can resolve uncertainty even when the gate still works.',
 'close criteria validation-neighborhoods','/math','mint blocked dag','law')
part('blocked','No mint','Refused','Missing or reused data',
 'Blank reading, reused evidence or missing agreement gives this attempt zero XP. Keep the earlier records. A new reading can answer a new question. A later failure by itself does not disprove an earlier observation.',
 'close criteria','/demo/run-a-claim/','reading verify review','law')
part('dag','Causal DAG','History','Parent → child records',
 'A directed acyclic graph connects each record to the earlier records it relies on. Follow the arrows forward to consequences or follow parent IDs back to evidence. A physical feedback loop repeats. A causal record never needs an arrow back in time.',
 'parents order dag-substrate','/web3/truth','before record privacy review mesh','systems')
part('mesh','Peer mesh','Replication','Signed records · replay',
 'A node sends a signed hello and its capabilities. A peer can replay the causal history and check parent links. This is how two machines compare records. An exchanged message alone cannot establish that the gate latched. The repository describes a sandbox handshake.',
 'node-handshake mesh epistemology-engine','/web3/node','identity dag verify','protocols')
part('mint','XP mint','Verified change','R × F × ΔS × (w · E) × log(1/Tₛ)',
 'R is rarity of the action class. F is Frequency of Decay, which discounts repeated work. ΔS is a bits-equivalent proxy for the verified reduction. The dot product spans eight domains. Tₛ is the slam window. The log term is 0.001 × min(seconds, 300), capped at 0.3. An instant close yields zero.',
 'product criteria stamp','/math','standing repeat verify','economics')
part('standing','Standing','Separate marks','XP · CT · CAT',
 'XP is global, non-transferable and has no cash-out. CT belongs to a particular local web. CAT records a skill in a lane and can inform β. A person has a stack of marks. Keep the inspection, the repair and the skill record distinguishable. XP and idle CT retain 0.99 per ten idle days.',
 'decay token-economy reputation','/key','till rooms mint','economics')
part('till','Merchant till','Sale','L → EP → 0 held',
 'A compatible till uses local CT, this person’s record here, the till’s signed cash window and the relevant skill. L is calculated for this ticket. EP is born and burned in the same sale. Cash covers the remainder. No treasury reimburses anyone.',
 'sale merchant-till','/math#house','standing faces rooms','economics')
part('rooms','Governance','DFAO','This proposal · IT',
 'A Decentralized Fractal Autonomous Organization (DFAO) sets the rules for its own decisions. NANO, MICRO, MESO, MACRO and PLANETARY describe increasing scope. A crew might change its inspection schedule. Only the planetary scope reaches the whole mesh. Think of IT as EP for voting. EP lasts one sale. IT is computed for one proposal and burns in that tally. Voting spends neither XP nor EP.',
 'vote governance dfao-registry','/key#it','standing reading review','government')
part('before','Prior record','Parent','Gate repaired',
 'The chain starts with R01, a repair record reporting ten straight latches on the day of the job. Every new visit then cites the prior visit. That is a dated observation. The claim that the gate still latches today is a new question. Follow the child records to see which checks used the repair as their starting point.',
 'parents loop-ledger','/math','record repeat','systems','dag')
part('record','Inspection','New vertex','A different job',
 'The new inspection cites the earlier job. The example keeps an ID, parent links, a day and the reading. Real vertices can have several parents. A Lamport clock orders dependencies. The example IDs on this diagram are readable labels, never signed records.',
 'order close','/docs/ARCHITECTURE.md','before repeat privacy','protocols','dag')
part('privacy','Class strip','Layer A','Comparable cases',
 'The design publishes the class, mapper, proxy, coarse buckets, evidence hashes, state and opaque parents. It keeps names, exact locations, exact times and photos off the shared strip. SignalFlow can compare like cases without opening a diary.',
 'dag-substrate psll-sync','/proof-layers','proof sealed signal','law','dag')
part('proof','Identity proof','Layer B','Answer one question',
 'The proposed proof envelope answers a narrow question, such as whether the signer belongs to the room. The architecture separates that answer from the public row. This view explains the design. It does not run a proof circuit or assert that every circuit ships.',
 'identity contracts','/proof-layers','privacy sealed review','protocols','dag')
part('sealed','Sealed evidence','Layer C','Access leaves a record',
 'The proposed third layer keeps the underlying bytes sealed. Opening committed evidence requires a recorded LOOK. A reviewer can compare the relevant evidence to the claim without reading the person’s entire local log. No actual private material is present here.',
 'psll-sync validation-neighborhoods','/docs/SPEC_v3.5.md','review proof','law','dag')
part('review','Later review','LOOK','Cite the earlier claim',
 'A reviewer might discover that two submissions used the same reading. The design records the reason and the affected claim. A justified correction can add a late mint or burn without erasing history. A gate that wore out later is a different case.',
 'dag-substrate xp-mint','/web3/truth','repeat blocked verify','law','dag')
part('repeat','Next visit','Child','Test it again',
 'Even if the last ten swings passed, the next ten are unknown. A new, independently checked reading can reduce that uncertainty. Keep both results. A copied log adds nothing. Repeated inspections by the same person in this class face a discount.',
 'product validation-neighborhoods','/demo/run-a-claim/#inspection','reading record mint','systems','dag')

atlas.dag.board='dag'
export const draft=()=>({day:1,clicks:10,complete:true,signed:true,copy:false,days:0,web:80,trained:true,joined:true})
export const sample={worker:'Mara',inspector:'Deshawn',checker:'Priya'}
export function calculate(log,s){
 const day=s.day,last=log.at(-1),recorded=last?.day===day
 // A receipt stays on its own day. Only an explicit new week opens a draft.
 const r=recorded?last:inspectGate(log,{...sample,day,clicks:s.clicks,recorded:s.complete?10:9})
 let reason=''
 if(!recorded){
  if(s.copy)reason='An old reading adds no new evidence.'
  else if(s.clicks===null)reason='Choose a fresh result for ten swings.'
  else if(r.error)reason=r.error
  else if(!s.signed)reason='Waiting for an independent signature on the reading.'
 }
 const xp=reason?0:r.xp
 const ct=leak(s.web/100,s.days),xpNow=leak(xp,s.days)
 const L=(s.trained?.5:0)*ct*Number(s.joined)
 return {day,recorded,reason,xp,ct,L,xpNow,ep:Math.min(1,(xpNow+.15)*L),it:ct*Number(s.joined),r}
}
export function recordVisit(log,s){
 const m=calculate(log,s)
 if(m.recorded||m.reason)return false
 log.push(m.r)
 return true
}
export function nextWeek(log,s){
 if(log.at(-1)?.day!==s.day)return false
 Object.assign(s,{day:s.day+7,clicks:null,complete:false,signed:false,copy:false})
 return true
}
export const readingId=i=>'I'+String(i+1).padStart(2,'0')
export const boards={
 engine:{
  wide:{identity:[137,73],faces:[445,73],signal:[755,73],ledger:[1063,73],mesh:[137,340],dag:[445,340],verify:[755,340],reading:[1063,340],rooms:[137,579],standing:[445,579],mint:[755,579],blocked:[1063,579],till:[445,737]},
  phone:{identity:[153,69],faces:[467,69],ledger:[153,230],signal:[467,230],reading:[153,398],verify:[467,398],dag:[153,582],mint:[467,764],mesh:[153,764],blocked:[467,582],standing:[467,938],rooms:[153,938],till:[467,1105]},
  edges:[['identity','faces'],['faces','signal'],['signal','ledger'],['ledger','reading'],['reading','verify'],['verify','dag','records'],['dag','mesh','replay'],['verify','mint','closed'],['verify','blocked','refused'],['mint','standing'],['standing','rooms','CT'],['standing','till']],
 },
 dag:{
  wide:{before:[153,116],record:[595,116],repeat:[1045,116],privacy:[153,415],proof:[595,415],sealed:[1045,415],review:[1045,696]},
  phone:{before:[153,86],record:[467,86],repeat:[467,313],review:[467,534],privacy:[153,313],proof:[153,534],sealed:[153,755]},
  edges:[['before','record','parent'],['record','repeat','next visit'],['record','privacy','public'],['record','proof','yes / no'],['record','sealed','sealed'],['record','review','later'],['review','sealed','LOOK']]
 }
}

export function layout(id,narrow){
 const b=boards[id]
 // Compact vertical gaps while keeping pins at the same normalized coordinates as saved ink.
 const phoneScale=narrow&&id==='engine'?.86:1
 const points=!narrow?b.wide:phoneScale===1?b.phone:Object.fromEntries(Object.entries(b.phone).map(([key,[x,y]])=>[key,[x,y*phoneScale]]))
 const w=narrow?620:1200,h=narrow?id==='engine'?1180*phoneScale:850:800
 const ids=Object.keys(points)
 const pins=ids.map(k=>({id:k,x:points[k][0]/w,y:points[k][1]/h,graph:true}))
 return {points,w,h,pins,narrow,edges:b.edges,id}
}
export function live(id,m,s,log){
 const index=log.length-Number(m.recorded)
 const read=m.recorded?m.r.clicks+'/10':s.complete?s.clicks+'/10':'Log incomplete'
 switch(id){
 case 'ledger':return 'Day '+m.day+' · '+readingId(index)
 case 'reading':return s.copy?'Reused log':read
 case 'verify':return m.recorded?'Recorded':m.reason?'Stays open':'Ready to record'
 case 'mint':return m.reason?'0 XP · refused':(m.recorded?'Recorded ':'Preview ')+m.xp.toFixed(4)+' XP'
 case 'blocked':return m.reason?'0 XP · refused':'0 XP if refused'
 case 'dag':return log.length+' linked visit'+(log.length===1?'':'s')
 case 'before':return index?readingId(index-1)+' · '+log[index-1].clicks+'/10 then':'R01 · 10/10 then'
 case 'record':return readingId(index)+' · '+(s.copy?'copied':read)
 case 'repeat':return 'Day '+(m.day+7)+' · unknown'
 case 'standing':return 'XP · CT · CAT'
 case 'rooms':return 'IT '+m.it.toFixed(2)+' · one tally'
 case 'till':return 'EP '+m.ep.toFixed(4)+' → 0 held'
 default:return atlas[id].summary
 }
}
// Routing is explicit so a crossing never looks like another vertex.
function route(layout,a,b){
 const {points:pts,id,narrow}=layout
 let [x,y]=pts[a],[u,v]=pts[b]
 const dx=(u>x?1:-1)*126,dy=(v>y?1:-1)*56
 if(narrow&&a==='verify'&&b==='mint')return [[x+126,y],[610,y],[610,v],[u+126,v]]
 if(narrow&&a==='record'&&b==='review')return [[x+126,y],[610,y],[610,v],[u+126,v]]
 if(narrow&&a==='record'&&b==='proof')return [[x,y+56],[x,203],[310,203],[310,v],[u+126,v]]
 if(narrow&&a==='record'&&b==='sealed')return [[x,y+56],[x,203],[9,203],[9,v],[u-126,v]]
 if(!narrow&&a==='record'&&b==='review')return [[x,y+56],[x,265.5],[815,265.5],[815,v],[u-126,v]]
 if(y===v)return [[x+dx,y],[u-dx,v]]
 if(x===u)return [[x,y+dy],[u,v-dy]]
 if(!narrow&&b==='blocked')return [[x+54,y+56],[x+54,470],[u,470],[u,v-56]]
 return [[x,y+dy],[x,(y+v)/2],[u,(y+v)/2],[u,v-dy]]
}
export function wires(ctx,l,active,model){
 const {narrow}=l,labels=[]
 ctx.save()
 ctx.textAlign='center';ctx.textBaseline='middle'
 for(const [a,b,label] of l.edges){
  const pts=route(l,a,b),[u,v]=pts.at(-1),[x,y]=pts.at(-2)
  const color=b==='blocked'?'#af502e':b==='dag'||a==='dag'||a==='record'?'#20628a':'#167865'
  const dim=b==='blocked'?!model.reason:b==='mint'?!!model.reason:false
  ctx.globalAlpha=(dim?.53:1)*(active!==l.id&&a!==active&&b!==active?.46:1)
  ctx.strokeStyle=ctx.fillStyle=color;ctx.lineWidth=3.4;ctx.lineJoin='round'
  ctx.setLineDash(dim?[6,6]:[])
  ctx.beginPath();for(const p of pts)ctx.lineTo(...p);ctx.stroke()
  ctx.setLineDash([])
  ctx.save();ctx.translate(u,v);ctx.rotate(Math.atan2(v-y,u-x));ctx.beginPath()
  ctx.moveTo(2,0);ctx.lineTo(-11,-7);ctx.lineTo(-11,7);ctx.closePath();ctx.fill();ctx.restore()
  if(!narrow&&label){
   const [x1,y1]=pts[0],[x2,y2]=pts.at(-1)
   const layer=a==='record'&&['privacy','proof','sealed'].includes(b)
   const tx=layer?x2:pts.length===2?(x1+x2)/2:b==='review'?815:(pts[1][0]+pts[2][0])/2
   const ty=layer?311:pts.length===2?(y1+y2)/2:b==='review'?547:pts[1][1]
   ctx.font='600 16px system-ui';const size=ctx.measureText(label).width+10
   if(x1!==x2&&pts.length===2&&Math.abs(x1-x2)<size+10)continue
   labels.push({tx,ty,size,label,color})
  }
 }
 // Keep wire text clear of later branches and readable even on the inactive path.
 ctx.globalAlpha=1
 for(const {tx,ty,size,label,color} of labels){
  ctx.fillStyle='#fbf8ed';ctx.fillRect(tx-size/2,ty-12,size,24)
  ctx.fillStyle=color;ctx.fillText(label,tx,ty)
 }
 ctx.restore()
}

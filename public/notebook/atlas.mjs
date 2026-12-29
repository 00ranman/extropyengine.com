// All public lessons are original, illustrative models. No balances or votes are submitted.
export const home='world'
export const atlas={world:{id:home,title:'World map',art:['atlas',1,0],intro:'Six ways to look at one world. Enter a drawing, then zoom into the details.'}}
export const fields=[
 ['systems','Systems theory',.175,.358,'What changes when the output comes back as an input?','Turn the wheel, track a queue or delay a response.','/how-it-runs','How the Engine works'],
 ['music','Music',.51,.266,'What makes a rhythm repeat, drift or fall back together?','Try the strings, the metronome or the drummer.','/music','Lladnaros music'],
 ['protocols','Protocols',.823,.36,'How do two people know they mean the same thing?','Send a cue, retry it and check what actually happened.','/demo/run-a-claim/#inspection','Run an inspection'],
 ['economics','Economics',.162,.795,'Who pays for the next minute of music?','Change a tradeoff, the ticket price or the cost of time.','/math','Extropy Engine math'],
 ['government','Government',.5,.807,'Who gets to decide, and who does the work?','Convene a group, hold a vote and track delivery.','/pockets','Start a pocket'],
 ['law','Legal systems',.845,.794,'Can we prove which rule applied and whether it was broken?','Try a fictional closing rule, examine a clock and hear an appeal.','/demo/sealed-reading/','Read a record']
]
fields.forEach(([id,title,x,y,question,intro,href,link],i)=>{
 atlas[id]={id,title,x,y,parent:home,art:[i<3?'workings':'civic',2,i%3],question,intro,href,link,index:i}
})
atlas.concert={id:'concert',title:'Concert in the square',parent:home,art:['workings',2,3],x:.502,y:.486}
export const fieldIds=fields.map(a=>a[0])
export const controls={
 gain:['Return gain',20,140,5,85,'%'],rounds:['Trips around the loop',1,12,1,6,''],
 arrive:['Arrivals per minute',1,20,1,11,''],serve:['Admissions per minute',1,20,1,8,''],lag:['Minutes before help',0,15,1,6,' min'],
 freq:['Starting frequency',110,550,1,220,' Hz'],semi:['Semitones up',0,24,1,12,''],
 bpm:['Tempo',70,180,1,120,' BPM'],songs:['Songs in the set',4,22,1,14,''],one:['Beats in the first pattern',2,9,1,3,''],two:['Beats in the second',2,9,1,4,''],
 ack:['Read the change',0,12,1,9,' / 12'],done:['Reported back',0,12,1,7,' / 12'],
 loss:['Chance of losing a cue',0,100,5,30,'%'],tries:['Attempts',1,6,1,2,''],
 copies:['Copies delivered',1,10,1,3,''],filter:['Ignore repeat IDs',0,1,1,1,''],
 shifts:['Volunteer shifts',1,30,1,12,''],booths:['Shifts at the stalls',0,30,1,5,''],
 price:['Price per ticket',0,25,1,7,'$'],crowd:['Tickets sold',0,250,5,90,''],rate:['Crew cost per minute',1,10,1,5,'$'],
 present:['Members present',1,30,1,21,''],quorum:['Minimum attendance',1,30,1,16,''],yes:['Votes in favor',0,30,1,12,''],threshold:['Vote rule',0,1,1,0,''],
 teams:['Crews available',1,8,1,2,''],jobs:['Inspections due',1,32,1,9,''],
 limit:['Minutes allowed',40,100,5,60,' min'],late:['Unexpected delay',0,30,1,5,' min'],
 error:['Clock uncertainty',0,10,1,3,' min'],offset:['Recorded stop vs. plan',-8,12,1,0,' min'],
 second:['Independent clock',0,1,1,1,''],fresh:['New clock vs. plan',-8,12,1,1,' min']
}
export const defaults=()=>Object.fromEntries(Object.entries(controls).map(([k,v])=>[k,v[4]]))
export const display=(k,n)=>({filter:['Off','On'],threshold:['Over half','Two thirds'],second:['Missing','Available']}[k]?.[n]??(controls[k][5]==='$'?'$'+n:n+controls[k][5]))
const points=[
 [[.18,.58],[.51,.44],[.82,.69]],[[.19,.53],[.512,.49],[.82,.52]],[[.146,.63],[.477,.64],[.84,.61]],
 [[.185,.56],[.506,.55],[.79,.48]],[[.17,.6],[.535,.57],[.835,.5]],[[.16,.59],[.49,.55],[.813,.4]]
]
export const topics=[]
function add(id,title,question,body,keys,bridge,why,challenge){
 if(Object.hasOwn(atlas,id))throw Error('Duplicate notebook page '+id)
 const n=topics.length,i=Math.floor(n/3),parent=fieldIds[i], [x,y]=points[i][n%3]
 atlas[id]={id,parent,title,question,body,keys:keys.split(' '),bridge,why,challenge,x,y,art:[n<9?'detail-a':'detail-b',3,n%9],lab:true}
 topics.push(id)
}
add('feedback','Feedback','Will the echo fade or grow?','A microphone hears the speaker it feeds. Each trip multiplies the signal by the return gain. Start at one unit and follow its size. This model ignores saturation.','gain rounds','pitch','The room reinforces some frequencies more than others.','Set the gain to 100%. Change the number of trips. Which value makes the answer stop changing?')
add('stocks','Stocks & flows','Where did the line come from?','The line is a stock. Arrivals add to it and admissions drain it. Start with an empty gate. The model assumes steady rates for 15 minutes.','arrive serve','trade','Moving one volunteer changes the rate at the gate.','Balance the rates. If people were already waiting, would equal rates empty the line?')
add('delay','Delay','How much work piles up before help arrives?','A second, identical gate opens after the delay. A queue cannot go below zero. Watch the difference between fixing a bottleneck and clearing its backlog.','lag arrive serve','delivery','A vote to add a crew changes nothing until the crew arrives.','Find the latest possible opening time that leaves no line after 15 minutes.')
add('pitch','Pitch','What does an octave double?','In twelve-tone equal temperament, each step multiplies frequency by the twelfth root of two. Twelve steps double it. Compare the two waves over the same span of time.','freq semi','feedback','A pitch can come back through a microphone and grow.','Move up seven steps. How close is that frequency ratio to three halves?')
add('tempo','Tempo','Can the band fit the set into the permit?','Each fictional song has 96 bars of four beats. Allow one minute between songs. Changing tempo shifts the total performance time and the crew bill.','bpm songs','cost','A minute of stage time is also a minute of labor.','Keep every song. Can tempo alone get the band inside the time limit?')
add('rhythm','Polyrhythm','When do the patterns meet again?','Both players start on the same pulse. One accents every few pulses, the other follows a different spacing. Find the first shared accent after the start.','one two','retry','Repeating signals can line up again even when their periods differ.','Try 4 and 6. Why do the accents line up before pulse 24?')
add('acknowledgment','Acknowledgment','Did the stage crew get the change?','A cue goes to twelve people. Reading a cue and reporting back are different events. Even a reply leaves the actual sound check to be measured.','ack done','evidence','A receipt proves only the event that was recorded.','Get everyone to reply. What evidence would show that the speakers actually went quiet?')
add('retry','Retries','Does sending a cue twice guarantee delivery?','Each attempt has the same independent chance of failure. Multiply the loss probabilities to find the chance of losing every copy. A shared outage breaks this assumption.','loss tries','duplicates','More attempts can also cause the same command to run twice.','Set loss to 100%. What would a genuinely independent route change?')
add('duplicates','Repeat messages','How many times should the curtain rise?','All copies carry the same event ID. Remembering which IDs ran lets the receiver skip duplicate commands. A fresh inspection needs a fresh event and reading.','copies filter','appeal','An appeal needs a new observation or argument. Repeating the original claim supplies neither.','Turn off duplicate detection. Compare the number of messages to the number of real requests.')
add('trade','Tradeoffs','Where does the next volunteer go?','Each shift goes to the stalls or the gate. A stall shift can fill twelve orders. A gate shift can check thirty tickets. These are hypothetical capacities.','shifts booths','stocks','The rate of admission shapes the line outside.','Can the same shift serve customers and keep the queue moving at full capacity?')
add('budget','Break-even','How many tickets cover this show?','Use a fixed setup cost of $240 plus the crew bill. A ticket sells at the price you choose. Attendance is an input, so the example makes no prediction about demand.','price crowd rate','vote','A balanced budget still leaves a decision about who gets to attend.','Set tickets to zero dollars. How much outside funding would keep admission free?')
add('cost','Time costs','What does one more song cost?','Pay the crew for each started minute. Add the delay and the gaps between songs before rounding. The same set length is used throughout this notebook.','songs bpm rate','rule','The town’s time limit and the crew bill run on the same clock.','Take out one song. How much of the saving came from the missing gap?')
add('assembly','Quorum','Who has to be in the room?','A fictional council has thirty members. A quorum is the minimum presence for a decision. Attendance alone says nothing about support.','present quorum','acknowledgment','Getting notice to all thirty members is a different test from counting who showed up.','Raise the quorum past attendance. What happens to a unanimous vote?')
add('vote','Voting rules','Can the same votes produce two outcomes?','All members present cast one vote each. Compare a strict majority with at least two thirds. This council is deciding on a ten-minute extension to one concert.','yes present threshold','rule','A successful vote changes the deadline in this example.','Switch rules without changing the votes. Check the closing time before and after.')
add('delivery','Implementation','When is an approved job actually done?','Each available crew can inspect three sites in a shift. The council can approve more work than fits in a shift. Capacity gives a lower bound, never proof of completion.','teams jobs','delay','A slow response can let a small problem accumulate.','Find the first crew count that can finish in one shift. Then ask what would prove it did.')
add('rule','The closing rule','Did the music go past the deadline?','In this invented town the show starts at 8 PM. It may finish exactly at the limit. A valid council vote grants ten more minutes. This example uses fictional rules.','limit late songs','evidence','A forecast and a time-stamped observation answer different questions.','Make the projected end exactly equal the deadline. Does the rule cover equality?')
add('evidence','Evidence','Can this clock settle a dispute?','The first clock reads a stop time near the forecast. Its error gives a range of possible actual times. A range crossing the closing limit leaves the result unresolved.','offset error','appeal','An independent measurement can narrow the range or reveal a conflict.','Make the reading look late but leave room for an on-time finish. What can the clock establish?')
add('appeal','Review & appeal','What happens when two clocks disagree?','The second clock has an error of one minute. If both readings refer to the same stop and their bounds hold, the true time lies in the overlap. A gap calls for investigation. Keep both records.','second fresh error','feedback','Review puts the result back into the process. A conflict can lead to recalibration.','Move the second reading outside the first interval. Would averaging the clocks resolve the conflict?')
export const tour=['tempo','acknowledgment','delay','budget','vote','evidence']
export const children=id=>Object.values(atlas).filter(n=>n.parent===id)
export const fmt=(n,places=2)=>String(+n.toFixed(places))
export function normalize(s,changed=''){
 for(const [k,c] of Object.entries(controls)){
  if(!Number.isFinite(s[k]))s[k]=c[4]
  s[k]=Math.max(c[1],Math.min(c[2],Math.round(s[k]/c[3])*c[3]))
 }
 for(const [k,v] of [['yes','present'],['booths','shifts'],['done','ack']]){
   if(s[k]>s[v]){if(changed===k)s[v]=s[k];else s[k]=s[v]}
 }
 return s
}
export function concert(s){
 const duration=s.songs*384/s.bpm+s.songs-1, end=Math.ceil(duration+s.late-1e-9)
 const bill=end*s.rate, cost=240+bill, receipts=s.crowd*s.price
 const votes=s.threshold?Math.ceil(2*s.present/3):Math.floor(s.present/2)+1
 const met=s.present>=s.quorum, passed=met&&s.yes>=votes
 const limit=s.limit+(passed?10:0), low=end+s.offset-s.error,high=end+s.offset+s.error
 const lo=s.second?Math.max(low,end+s.fresh-1):low,hi=s.second?Math.min(high,end+s.fresh+1):high
 const ruling=(a,b)=>a>b?'Clocks conflict':b<=limit?'Within the rule':a>limit?'Past the limit':'Unresolved'
 return {duration,end,bill,cost,receipts,votes,met,passed,limit,low,high,lo,hi,first:ruling(low,high),review:ruling(lo,hi)}
}
export const time=n=>(8+Math.floor(n/60))+':'+String(n%60).padStart(2,'0')+' PM'
const gcd=(a,b)=>b?gcd(b,a%b):a
export function result(id,s){
 const c=concert(s),q=(i,lag)=>Math.max(0,(s.arrive-s.serve)*i-Math.max(0,i-lag)*s.serve)
 const d=c.receipts-c.cost,meet=s.one*s.two/gcd(s.one,s.two)
 const range=(a,b)=>time(a)+' to '+time(b)
 switch(id){
 case 'feedback':return [((s.gain/100)**s.rounds<.0001?'<0.0001':fmt((s.gain/100)**s.rounds,4))+' ×','Signal after '+s.rounds+(s.rounds===1?' trip. Each':' trips. Each')+' trip keeps '+s.gain+'% of the last.']
 case 'stocks':case 'delay':return [q(15,id==='delay'?s.lag:15)+' waiting','At minute 15. '+s.arrive*15+' arrived. '+(id==='delay'?'The second gate opened after '+s.lag+' min.':'One gate is open.')]
 case 'pitch':return [fmt(s.freq*2**(s.semi/12))+' Hz','Frequency ratio '+fmt(2**(s.semi/12),4)+' to 1.']
 case 'tempo':return [fmt(c.duration)+' min','Set and gaps. Add '+s.late+' min delay. Projected stop rounded up to '+time(c.end)+'.']
 case 'rhythm':return ['Pulse '+meet,'The first pattern loops '+meet/s.one+' times. The second loops '+meet/s.two+' times.']
 case 'acknowledgment':return [s.done+' of 12 replied',(12-s.ack)+' unread. '+(s.ack-s.done)+' read without a reply.']
 case 'retry':return [fmt(100*(1-(s.loss/100)**s.tries),4)+'%','Chance at least one cue gets through, assuming independent attempts.']
 case 'duplicates':return [(s.filter?1:s.copies)+' executed',(s.filter?s.copies-1:0)+' copies ignored. One original event.']
 case 'trade':return [(s.shifts-s.booths)*30+' ticket capacity','Capacity per shift, alongside '+s.booths*12+' possible orders.']
 case 'budget':return [(d<0?'−':'')+'$'+Math.abs(d)+(d<0?' short':' net'),'Cost $'+c.cost+' against $'+c.receipts+' in receipts. '+(s.price?'Break-even at '+Math.ceil(c.cost/s.price)+' tickets.':'No ticket revenue.')]
 case 'cost':return ['$'+c.bill+' labor',c.end+' minutes billed at $'+s.rate+' each. Total with setup $'+c.cost+'.']
 case 'assembly':return [c.met?'Quorum met':'No quorum',s.present+' of 30 present. '+Math.max(0,s.quorum-s.present)+' more needed for quorum.']
 case 'vote':return [!c.met?'No quorum':c.passed?'Motion passes':'Motion fails',s.yes+' in favor. '+c.votes+' needed, with a quorum of '+s.quorum+'. Deadline '+time(c.limit)+'.']
 case 'delivery':return [Math.ceil(s.jobs/(3*s.teams))+(s.jobs<=3*s.teams?' shift needed':' shifts needed'),s.teams*3+' inspections possible per shift.']
 case 'rule':return [(c.end>c.limit?c.end-c.limit+' min late':'Within the limit'), 'Projected stop '+time(c.end)+'. Deadline '+time(c.limit)+'.']
 case 'evidence':return [c.first,range(c.low,c.high)+'. Deadline '+time(c.limit)+'.']
 case 'appeal':return [c.review,c.lo>c.hi?'No overlap. Check both clocks.':range(c.lo,c.hi)+'. Deadline '+time(c.limit)+'.']
 }
}

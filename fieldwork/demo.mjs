import {people,jobs,verify,claim,leak,inspectGate} from "./model.mjs?v=1df6db3db772";
const el=id=>document.getElementById(id),on=(id,fn)=>el(id).addEventListener("click",fn);
const fmt=n=>+n.toFixed(6);
if(el("claim")){
  const form=el("claim"),field=n=>form.elements.namedItem(n);
  let last=0;
  function age(){const days=+el("age").value;el("age-val").value=days;
    el("keep").textContent=`Remaining after ${days} days: ${fmt(leak(last,days))} XP (${(100*leak(1,days)).toFixed(2)}% of the mint).`}
  function reset(){el("verdict").replaceChildren();el("aging").hidden=true;last=0}
  function run(){
    reset();
    const c=Object.fromEntries(new FormData(form)),r=claim(c);
    if(r.error){el("verdict").innerHTML=`<div class="receipt bad"><strong>Refused. ${r.error}</strong><p>No XP minted.</p></div>`;return}
    const actual=+c.minutes*60;
    el("verdict").innerHTML=`<div class="receipt"><strong>Sealed. Mint: ${fmt(r.xp)} XP</strong>
      <p>Measured change ${fmt(r.delta)}. Witness tick accepted as a signature only.</p>
      <p>R × F × ΔS × (w · E) × log(1/Tₛ)<br>${r.R} × ${r.F} × ${fmt(r.ds)} × ${fmt(r.dot)} × ${fmt(r.term)} = ${fmt(r.xp)} XP</p>
      <p>Effort weight ${r.weight}. Slam window: ${actual} seconds, clipped to ${Math.min(actual,300)}. Tₛ = ${Math.exp(-r.term).toFixed(8)}. Log term = ${fmt(r.term)}.</p>
      ${c.sale?`<p>EP at the till: ${fmt(r.ep)} born and burned in the same step. EP = (XP + 0.15) × 0.8 for this example. EP held: 0. Never given, collected or paid. No treasury reimburses the till.</p>`:"<p>No sale. EP held: 0.</p>"}</div>`;
    last=r.xp;el("age").value=0;el("aging").hidden=!last;age();
  }
  el("age").addEventListener("input",age);
  form.addEventListener("submit",e=>{e.preventDefault();run()});
  form.addEventListener("input",reset);
  field("sale").addEventListener("change",run);
  on("clear",()=>{reset();form.reset();for(const x of form.querySelectorAll("input:not([type=checkbox])"))x.value=""});
  for(const [id,changes] of Object.entries({honest:{},empty:{unit:""},flat:{after:"40"},self:{witness:"Mara"},instant:{minutes:"0"}})){
    on(id,()=>{form.reset();for(const [n,v] of Object.entries(changes))field(n).value=v;run();el("verdict").scrollIntoView({block:"center"})});
  }
}

// Both demos use the same inspection model, with their own clock and history.
function inspections(getVisit,save){
  let log=[],day=1;
  const week=el("nextWeek");
  const draw=()=>{
    if(week){
      const recorded=log.at(-1)?.day===day;
      el("nine").disabled=el("ten").disabled=recorded;
      week.disabled=!recorded;
      week.textContent=recorded?`Start next simulated week · Day ${day+7}`:"Start next simulated week";
    }
    el("copyReading").disabled=!log.length;
    el("visits").innerHTML=log.slice().reverse().map(v=>`<li><b>Day ${v.day} · ${v.clicks}/10</b> · ${v.inspector} tested, ${v.checker} verified the log · F ${v.frequency} · ${fmt(v.xp)} inspection XP</li>`).join("");
  };
  const prompt=()=>{el("inspectionResult").textContent=week?`Day ${day} · Choose a fresh ten-swing log.`:"Choose the result of a simulated visit."};
  const reset=()=>{log=[];day=1;draw();prompt()};
  const visit=(clicks,copy=false)=>{
    const last=log.at(-1),args=getVisit(day);
    const result=inspectGate(log,{...args,clicks,day:copy?last.day:args.day});
    if(result.error){el("inspectionResult").textContent=result.error;return}
    log.push(result);
    const outcome=result.held?(last?.held?"Still passes":"Passes this visit"):(last?.held?"Reopen the repair":"Needs repair");
    el("inspectionResult").innerHTML=`<strong>${outcome} · ${clicks}/10</strong>
      <p>Inspection verified · ${result.inspector} earned ${fmt(result.xp)} example XP. ${result.held?"The next visit asks whether it still holds.":"The miss belongs in the evidence. Finding it completed the check."} Earlier readings stay on file.</p>`;
    draw();save(result);
  };
  on("nine",()=>visit(9));
  on("ten",()=>visit(10));
  on("copyReading",()=>visit(log.at(-1).clicks,true));
  if(week){
    on("resetVisits",reset);
    on("nextWeek",()=>{
      if(log.at(-1)?.day!==day)return;
      day+=7;draw();prompt();
    });
  }
  reset();
  return reset;
}
if(el("claim")){
  inspections(day=>({day,worker:people[0],inspector:people[1],checker:people[2]}),()=>{});
}
if(el("board")){
  let day=1,board=[],record=[],inspectionsByDay=[];
  const log=txt=>record.unshift("Day "+day+". "+txt);
  const act=(id,type,i,label)=>`<button type="button" data-id="${id}" data-action="${type}" data-person="${i}">${label}</button>`;
  const fill=(id,names)=>{
    const select=el(id),previous=select.value;
    select.replaceChildren(...names.map(n=>new Option(n,n)));
    if(names.includes(previous))select.value=previous;
  };
  function roles(){
    const names=people.filter(n=>n!==board[0].worker);
    fill("inspector",names);
    fill("checker",names.filter(n=>n!==el("inspector").value));
  }
  el("inspector").addEventListener("change",roles);
  const resetInspections=inspections(()=>({
    day,worker:board[0].worker,inspector:el("inspector").value,checker:el("checker").value
  }),r=>{
    const gate=board[0];
    inspectionsByDay.push(r);
    log(r.inspector+" inspected the gate. "+r.clicks+"/10. "+r.checker+" checked the new log. Inspection earned "+fmt(r.xp)+" XP.");
    if(!gate.sealed&&gate.done){
      if(verify(gate,r.inspector,day,r.held))log("Gate repair verified for "+gate.worker+".");
      else log("Repair still open. The inspection stands.");
    }
    gate.checkedAt=day;
    gate.needsService=!r.held;
    gate.adjusted=false;
    if(gate.sealed&&!r.held)log("Gate reopened for attention. Prior repair and inspection remain on file.");
    paint();
  });
  function paint(){
    const gate=board[0],done=board.filter(j=>j.done&&!j.sealed).length, sealed=board.filter(j=>j.sealed).length;
    el("dayCount").textContent=`Day ${day} of 90 · ${sealed} sealed ${sealed===1?"job":"jobs"} on file · ${done} done but unverified · ${inspectionsByDay.length} separate inspection ${inspectionsByDay.length===1?"mark":"marks"}`;
    ["day","week","end"].forEach(id=>el(id).disabled=day===90);
    el("inspection").hidden=!gate.done&&!gate.sealed&&!gate.failed;
    if(!el("inspection").hidden){
      roles();
      const checked=gate.checkedAt===day;
      const note=checked?(day<90?"Today’s test is on file. Advance the day for a fresh visit.":"Today’s test is on file. The 90 days are up."):
        "One ten-swing log per day in this simulation. Use a new visit even after a pass.";
      el("visitNote").textContent=`Day ${day} · ${gate.worker} owns the repair. ${gate.needsService?"Gate needs attention. ":""}${note} Only a completed repair is eligible for repair credit.`;
      el("nine").disabled=el("ten").disabled=checked;
      el("visitDay").disabled=day===90;
    }
    const open=board.map((j,id)=>{
      if(j.sealed||j.posted>day)return "";
      const names=people.map((n,i)=>n===j.worker?"":act(id,j.done?"pass":"assign",i,n)).join("");
      return `<article class="job"><h3>${j.name}</h3><p>Measure · ${j.test}.<br>${j.xp} XP · ${j.ct} CT · posted day ${j.posted}</p>
      ${j.failed?`<p>Failed checks: ${j.failed}. Repair still open.</p>`:""}
      ${!j.worker?"Assign to":j.done?j.worker+" marked it done. Who checked the measure and saw it pass?":"Assigned to "+j.worker}
      <div class="controls">${!j.worker?names:!j.done?act(id,"done",0,j.worker+" marks it done"):names+act(id,"fail",0,"Measure failed")}</div>
      ${!id&&j.done?'<a href="#inspection">Or run a full gate inspection and verify its log ↓</a>':""}</article>`;
    }).join("");
    const maintenance=gate.sealed&&gate.needsService&&gate.checkedAt<90
      ?gate.adjusted?"<p>Latch adjusted. Test it on the next visit. The original repair stays on file.</p>"
        :act(0,"adjust",0,"Adjust the latch before the next check")
      :"";
    el("board").innerHTML=(gate.needsService?'<p class="receipt bad">Gate needs attention. Keep the failed check with the earlier readings.</p>'+maintenance:"")+
      (open||(!gate.needsService?"<p>No open jobs today.</p>":""));
    el("stacks").innerHTML=people.map(n=>{
      const repairs=board.filter(j=>j.sealed&&j.worker===n).map(j=>`<p><b>${j.name}</b><br>${j.test}<br>Day ${j.sealed} · checked by ${j.checker}<br>${fmt(leak(j.xp,day-j.sealed))} XP · ${fmt(leak(j.ct,day-j.sealed))} CT</p>`);
      const checks=inspectionsByDay.filter(r=>r.inspector===n).map(r=>`<p><b>Gate inspection · ${r.clicks}/10</b><br>Day ${r.day} · log verified by ${r.checker}<br>${fmt(leak(r.xp,day-r.day))} XP remaining</p>`);
      return `<div><h3>${n}</h3>${repairs.concat(checks).join("")||"No sealed claims yet."}</div>`;
    }).join("");
    el("log").innerHTML=record.map(s=>"<li>"+s+"</li>").join("");
  }
  function start(){
    day=1;board=jobs.map(([name,test,xp,ct],i)=>({name,test,xp,ct,posted:1+i*9}));
    record=[];inspectionsByDay=[];resetInspections();
    el("inspector").replaceChildren();el("checker").replaceChildren();
    log("Pocket opens.");paint();
  }
  on("board",e=>{
    const b=e.target.closest("button");if(!b)return;
    const {id,action,person}=b.dataset,j=board[id],n=people[person];
    if(j===board[0]&&action==="adjust"&&j.sealed&&j.needsService&&!j.adjusted&&j.checkedAt<90){
      j.adjusted=true;
      log(j.worker+" adjusted the latch. Test again. No duplicate credit for the earlier repair.");
      paint();return;
    }
    if(!j||j.sealed||j.posted>day)return;
    if(action==="assign"&&!j.worker){j.worker=n;log(n+" takes "+j.name+".")}
    if(action==="done"&&j.worker){j.done=true;log(j.worker+" marked it done. Nothing minted.")}
    if(action==="pass"&&verify(j,n,day,true)){
      j.checkedAt=day;j.needsService=false;
      log(j.name+" sealed. Verified by "+n+" for "+j.worker+".");
    }
    if(action==="fail"&&j.done){
      j.done=false;j.failed=(j.failed||0)+1;j.checkedAt=day;
      log(j.name+" failed its measure. No repair mint.");
    }
    paint();
  });
  for(const [id,n] of [["day",1],["visitDay",1],["week",7],["end",90]])on(id,()=>{
    day=Math.min(90,day+n);paint();
    if(!el("inspection").hidden)el("inspectionResult").textContent="Choose this visit’s result. Earlier checks stay on file.";
  });
  on("reset",start);start();
}

import {people,jobs,verify,claim,leak} from "./model.mjs";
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
if(el("board")){
  let day=1,board=[],record=[];
  const log=txt=>record.unshift("Day "+day+". "+txt);
  const act=(id,type,i,label)=>`<button type="button" data-id="${id}" data-action="${type}" data-person="${i}">${label}</button>`;
  function paint(){
    const done=board.filter(j=>j.done&&!j.sealed).length, sealed=board.filter(j=>j.sealed).length;
    el("dayCount").textContent=`Day ${day} of 90 · ${sealed} sealed · ${done} done but unverified`;
    ["day","week","end"].forEach(id=>el(id).disabled=day===90);
    const open=board.map((j,id)=>{
      if(j.sealed||j.posted>day)return "";
      const names=people.map((n,i)=>n===j.worker?"":act(id,j.done?"pass":"assign",i,n)).join("");
      return `<article class="job"><h3>${j.name}</h3><p>Measure · ${j.test}.<br>${j.xp} XP · ${j.ct} CT · posted day ${j.posted}</p>
      ${j.failed?`<p>Failed checks: ${j.failed}. Retest required.</p>`:""}
      ${!j.worker?"Assign to":j.done?j.worker+" marked it done. Who checked the measure and saw it pass?":"Assigned to "+j.worker}
      <div class="controls">${!j.worker?names:!j.done?act(id,"done",0,j.worker+" marks it done"):names+act(id,"fail",0,"Measure failed")}</div></article>`;
    }).join("");
    el("board").innerHTML=open||"<p>No open jobs today.</p>";
    el("stacks").innerHTML=people.map(n=>`<div><h3>${n}</h3>${board.filter(j=>j.sealed&&j.worker===n).map(j=>`<p><b>${j.name}</b><br>${j.test}<br>Day ${j.sealed} · checked by ${j.checker}<br>${fmt(leak(j.xp,day-j.sealed))} XP · ${fmt(leak(j.ct,day-j.sealed))} CT</p>`).join("")||"No sealed claims yet."}</div>`).join("");
    el("log").innerHTML=record.map(s=>"<li>"+s+"</li>").join("");
  }
  function start(){day=1;board=jobs.map(([name,test,xp,ct],i)=>({name,test,xp,ct,posted:1+i*9}));record=[];log("Pocket opens.");paint()}
  on("board",e=>{
    const b=e.target.closest("button");if(!b)return;
    const {id,action,person}=b.dataset,j=board[id],n=people[person];
    if(!j||j.sealed||j.posted>day)return;
    if(action==="assign"&&!j.worker){j.worker=n;log(n+" takes "+j.name+".")}
    if(action==="done"&&j.worker){j.done=true;log(j.worker+" marked it done. Nothing minted.")}
    if(action==="pass"&&verify(j,n,day,true))log(j.name+" sealed. Verified by "+n+" for "+j.worker+".");
    if(action==="fail"&&j.done){j.done=false;j.failed=(j.failed||0)+1;log(j.name+" failed its measure. No mint.")}
    paint();
  });
  for(const [id,n] of [["day",1],["week",7],["end",90]])on(id,()=>{day=Math.min(90,day+n);paint()});
  on("reset",start);start();
}

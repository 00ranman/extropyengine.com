import {parts,dollars,builds,estimate,pathToGateway,planLink,stackHistory,leak,water} from "./model.mjs?v=1df6db3db772";
const el=id=>document.getElementById(id),event=(id,fn,type="click")=>el(id)?.addEventListener(type,fn);
const msg=(id,title,body)=>{el(id).innerHTML=`<strong>${title}</strong><p>${body}</p>`};
const set=(id,i)=>el(id).querySelectorAll("button").forEach((b,n)=>b.setAttribute("aria-pressed",String(n===i)));
function group(id,select,initial=0){
  function choose(i){set(id,i);select(i)}
  event(id,e=>{const b=e.target.closest("button");if(b)choose(+b.dataset.i)});
  choose(initial);return choose;
}
const range=(id,fn)=>{const update=()=>{el(id+"-val").value=el(id).value;fn(+el(id).value)};event(id,update,"input");update();return update};
const checks=id=>[...el(id).querySelectorAll("input")].map(e=>e.checked);
if(el("comic")){
  const pages=Array.from(document.querySelectorAll(".sheet"));
  let current=0,start=null;
  function show(scroll){
    const page=pages.find(p=>"#"+p.id===location.hash)||pages[0];
    current=pages.indexOf(page);
    pages.forEach(p=>p.hidden=p!==page);
    el("pageCount").textContent=page.getAttribute("aria-label")+" · "+(current+1)+" / "+pages.length;
    document.querySelectorAll(".numbers a").forEach((a,i)=>i===current?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
    el("prev").disabled=!current;el("next").disabled=current===pages.length-1;
    if(scroll)el("comic").scrollIntoView({block:"start"});
  }
  function move(n){if(pages[current+n])location.hash=pages[current+n].id}
  event("prev",()=>move(-1));event("next",()=>move(1));
  addEventListener("hashchange",()=>show(true));show(!!location.hash);
  addEventListener("keydown",e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest("input,select,textarea"))return;
    if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();move(e.key==="ArrowRight"?1:-1)}});
  event("comic",e=>{start=e.touches.length===1?e.touches[0]:null},"touchstart");
  event("comic",e=>{if(!start||e.target.closest("input,select,table"))return;const p=e.changedTouches[0],x=p.clientX-start.clientX,y=p.clientY-start.clientY;
    if(Math.abs(x)>65&&Math.abs(x)>Math.abs(y)*2)move(x<0?1:-1);start=null},"touchend");
  group("washer",i=>{
    el("traceEnd").setAttribute("d",i===1?"M300 86V114H530":"M300 86H350V19H415V114H530");
    msg("washResult",["Cycle verified","Open · power loss","Alert · wet puck","Open · no reading"][i],
      ["The full curve and a dry reading meet the test for this load. Check the next load too. A previous pass can’t speak for the next cycle.","The plug went quiet before the final spin. Zero watts alone proves too little.","Log the water alert and check the washer before closing the job.","Silence from a disconnected sensor cannot count as dry."][i]);
  });
}
if(el("proof")){
  const update=()=>{const flags=checks("proof"),ok=flags.every(Boolean);
    msg("proofResult",ok?"Sealed · package removed during a door opening":"Open · evidence missing",ok?"Three readings meet the example rule. Where the box went afterward remains unknown.":"Missing "+["doorbell","porch","door contact"].filter((_,i)=>!flags[i]).join(", ")+". The remaining readings stay on file.")};
  event("proof",update,"change");update();
}
if(el("csv")){
  let active=0,cart;
  function update(){
    const allowance=el("allowance"),flags=checks("systems"),selected=flags.flatMap((v,i)=>v?[i]:[]);
    cart=allowance.validity.valid?estimate(selected,Math.round(allowance.valueAsNumber*100)):null;
    const name=active<0?"Your build":builds[active][0];
    const valid=!!cart?.lines.length&&selected.some(i=>i>0);
    el("buildNote").textContent=active<0?"The parts below follow your selections.":builds[active][3];
    el("csv").disabled=el("print").disabled=!valid;
    el("list").hidden=!valid;
    if(!valid)return msg("buildPrice","Incomplete estimate",!cart?"Enter a valid cabling allowance.":"Choose at least one system to measure something.");
    const {lines,subtotal,allowance:wire,total}=cart;
    el("list").querySelectorAll("tbody tr").forEach((r,i)=>r.hidden=!lines.includes(parts[i]));
    el("list").querySelector("caption").textContent=name+" · "+lines.length+" hardware lines · before tax";
    el("list").querySelectorAll("tfoot td").forEach((v,i)=>v.textContent=dollars([subtotal,wire,total][i]));
    const caveats=[];
    if(!flags[0])caveats.push("Reuse a compatible local computer.");
    if(!flags[1])caveats.push("No video evidence.");
    if(!flags[2])caveats.push("No door, plug or wet-puck readings.");
    if(!flags[3])caveats.push("No circuit totals.");
    if(!flags[4])caveats.push("No measured gallons.");
    msg("buildPrice",name+" · "+dollars(total)+" before tax",caveats.join(" ")||"All five systems included.");
  }
  group("builds",i=>{
    active=i;
    const [,selected,wire]=builds[i];
    el("systems").querySelectorAll("input").forEach((v,j)=>v.checked=selected.includes(j));
    el("allowance").value=wire/100;
    update();
  });
  event("customize",()=>{active=-1;set("builds",-1);update()},"input");

  event("csv",()=>{
    const csv=[["Part","Qty","Line USD","Note","Supplier"],...cart.lines.map(([n,q,c,m,u])=>[n,q,(c/100).toFixed(2),m,u]),["Hardware","",cart.subtotal/100],["Cabling","",cart.allowance/100],["Total before tax","",cart.total/100]].map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="House-plan-2026-12-25.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
  });
  event("print",()=>{document.body.classList.add("printParts");window.print()});window.addEventListener("afterprint",()=>document.body.classList.remove("printParts"));
}
if(el("growth")){
  let n=4;
  function draw(){
    const xy=[[45,120],[152,54],[260,54],[370,55],[475,125],[351,170],[181,170]];
    const links=Array.from({length:n-1},(_,i)=>[i,i+1]),broken=el("cut").checked;
    if(n>2&&el("ring").checked)links.push([n-1,0]);
    const path=pathToGateway(broken?links.slice(1):links,n-1);
    el("net").innerHTML=links.map(([a,b])=>{
      const [x,y]=xy[a],[u,v]=xy[b],down=broken&&a===0,on=path.some((p,i)=>i>0&&[p,path[i-1]].includes(a)&&[p,path[i-1]].includes(b));
      return `<path d="M${x} ${y} L${u} ${v}" stroke="${down?'#ff876b':on?'#ffd052':'#84afcf'}" stroke-width="4" ${down?'stroke-dasharray="6 6"':""}/>`;
    }).join("")+xy.slice(0,n).map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M-24 -4L0 -24L24 -4V21H-24Z" stroke="#09172b" stroke-width="3" fill="${i===0?'#ffd052':'#fff6dd'}"/><text y="12" text-anchor="middle" font-weight="900" font-size="21" fill="#07182e">${i+1}</text></g>`).join("");
    el("cut").disabled=n<2;el("ring").disabled=n<3;
    msg("path",n===1?"One local node":path.length?"Path · "+path.map(i=>i+1).join(" → "):"Disconnected",n===1?"Add a neighbor to test the first crossing.":path.length?`${path.length-1} ${path.length===2?"link":"links"} to the gateway. Each hop is a separate dependency.`:"The last home has no path to house 1. Add a return path with at least three houses or restore the cut.");
  }
  group("growth",i=>{n=[1,2,4,6,7][i];draw()},2);for(const id of ["cut","ring"])event(id,draw,"change");
  function quote(){
    const q=planLink(+el("distance").value,el("sight").value==="yes",el("dig").value==="yes",el("mode").value);
    const prices=["radio","fiber","ends"].map(k=>el(k).valueAsNumber);
    if(prices.some(x=>!Number.isFinite(x)||x<0))return msg("linkQuote","Check costs","Use a nonnegative number in each cost field.");
    const [radio,fiber,ends]=prices;
    msg("linkQuote",q.choice,`${q.note} For ${q.route} ft of fiber, about ${dollars(Math.round((q.route*fiber+ends)*100))}. Two radios with mounts, about ${dollars(Math.round((2*radio+ends)*100))}. These prices don’t establish that either route will work.`);
  }
  const adjust=range("distance",quote);
  event("presets",e=>{let b=e.target.closest("button");if(b){el("distance").value=[60,120,600,2500][+b.dataset.i];set("presets",+b.dataset.i);adjust()}});
  event("distance",()=>set("presets",-1),"input");set("presets",-1);
  for(let id of ["mode","dig","sight","radio","fiber","ends"])event(id,quote,"input");
}
if(el("kit")){
  group("sizes",i=>msg("kit",["One room · one local recorder","Several zones · one site","Many sites · redundant recorders"][i],
    ["Start with the shutoff, the back door and the cold case. Test one overnight alarm and its response time.",
    "Separate kitchen, stockroom and counter. Compare a branch meter with the main line to narrow the search.",
    "Keep each building able to alert on its own. Share event summaries and test a failed link at shift change."][i]));
  const examples=[["1.8 gal/min","Water is moving. Which fixture and why are still open."],["Wet contact","Water reached that spot. A spill can trigger it too."],["420 W","The circuit draws power. Check the appliance plug before naming a machine."],["Presence detected","Someone may be in the area. This reading cannot name them."],["8 °C","One location crossed a temperature limit. A second probe checks sensor drift."],["Open for 90 s","The door opened. There is no count of people or goods."],["Box at the loading bay","A visible handoff can support a delivery. The contents still need checking."]];
  group("sensors",i=>msg("reading",...examples[i]));
}
if(el("night")){
  const states=[["6 PM · shop closed","Baseline recorded at 0.0 gal/min.",0],["2:00 AM · flow starts","The meter reads 1.8 gal/min. No scheduled draw.",0],["2:05 AM · threshold crossed","Above 0.2 gal/min for five continuous minutes. The rule fires.",5],["2:05 AM · claim drafted","Unexpected closed-hours flow. The draft cites the baseline and meter timestamps.",5],["Compare","From 2 AM to the 7 AM opening is 300 minutes. At a steady 1.8 gal/min that projects to 540 gallons.",5],["2:12 AM · shutoff call","In this scenario the owner closes the valve at the call. The reading returns to zero.",12],["Sealed · 518.4 gallons of projected flow avoided","Actual flow was 1.8 × 12 = 21.6 gallons. Projected flow by opening was 1.8 × 300 = 540 gallons. The difference is 518.4 gallons if the rate would have held. No price per gallon was recorded.",15]];
  let at=0,timer;
  function pause(){clearInterval(timer);timer=null;if(el("autoNight"))el("autoNight").textContent="Run the night"}
  function draw(){
    const [title,note,t]=states[at];
    el("waterLine").setAttribute("d",at===0?"M45 113H56":`M45 113V24H${45+33*Math.min(12,t)}${at>=5?'V113H'+(45+33*t):""}`);
    msg("nightStep",`${at+1} / 7 · ${title}`,note);el("nightBack").disabled=at===0;
    el("nightNext").textContent=at===6?"Run the night again":"Next step";if(at===6)pause();
  }
  event("nightBack",()=>{pause();at=Math.max(0,at-1);draw()});
  event("nightNext",()=>{pause();at=(at+1)%7;draw()});
  event("autoNight",()=>{if(timer)return pause();if(at===6)at=0;draw();el("autoNight").textContent="Pause";timer=setInterval(()=>{at++;draw()},1350)});
  range("delay",m=>{const v=water(1.8,m);el("volumes").textContent=`${v.actual.toFixed(1)} gal through the line. ${v.avoided.toFixed(1)} gal avoided against the ${v.projected} gal projection.`});draw();
}
if(el("scaleMap")){
  group("scale",i=>{
    const count=[1,4,8,12][i],c=Math.min(4,count);
    el("scaleMap").innerHTML=Array.from({length:count},(_,j)=>{
      const x=(j%c+.5)*520/c,y=(Math.floor(j/c)+.5)*180/Math.ceil(count/c);
      return `<g transform="translate(${x} ${y})">${j%c?'<path d="M-130 0H0" stroke="#76b9e7" stroke-width="3"/>':""}${j>=c?`<path d="M0 -${180/Math.ceil(count/c)}V0" stroke="#76b9e7" stroke-width="3"/>`:""}<circle r="19" fill="#ffcb45" stroke="#081426" stroke-width="3"/><text text-anchor="middle" y="6" font-size="16" fill="#081426">${j+1}</text></g>`;
    }).join("");
    msg("scaleNote",["House · one local hub","Block · four linked homes","Business · multiple zones","Town · connected pockets"][i],["Raw records stay in the home. Only an agreed claim needs to leave.","Neighbors can share a directory and test whether it survives a lost connection.","Each zone keeps local evidence. The shop sees which test failed.","Each dot now represents a pocket. A town can compare outcomes without collecting every camera feed."][i])});
  range("connections",n=>el("localNote").textContent=`${n} local links up. ${12-n} proposed links still missing. Link count alone cannot prove every home is reachable. Test paths in the mesh guide.`);
  let tier=0;
  function draw(){
    const days=+el("days").value,stop=+el("stop").value;
    const {marks,history}=stackHistory(days,stop,[1,2,4,8][tier]*.1);
    const high=Math.max(...history,.1),last=history.at(-1);
    const trace=history.map((v,i)=>`${i?'L':'M'}${(14+510*i/days).toFixed(1)} ${(142-120*v/high).toFixed(1)}`).join("");
    el("curve").innerHTML=`<path d="M14 10V142H524" fill="none" stroke="white"/><path class="trace" d="${trace}"/>${stop<=days?`<path d="M${14+stop*510/days} 8v136" stroke="#ff856c" stroke-width="3" stroke-dasharray="4 4"/>`:""}`;
    msg("stackStats",`${last.toFixed(3)} XP remaining · ${marks.length} daily marks`,`${[1,2,4,8][tier]} illustrative sealed ${tier===0?"job":"jobs"} a day at 0.1 XP each until the stop. The plot covers days 0 through ${days}. Peak ${high===.1&&!marks.length?'0':high.toFixed(3)} XP.`);
    el("marks").textContent=marks.map(m=>`Day ${m.day} · ${m.xp.toFixed(1)} XP → ${leak(m.xp,days-m.day).toFixed(4)} XP remaining`).join("\n")||"No marks earned.";
  }
  const refreshDays=range("days",draw),refreshStop=range("stop",draw),choose=group("tier",i=>{tier=i;draw()});
  event("stopWork",()=>{el("stop").value=0;refreshStop()});event("steady",()=>{el("stop").value=el("days").value;refreshStop()});
  event("resetCurve",()=>{el("days").value=180;el("stop").value=90;choose(0);refreshDays();refreshStop()});
}
if(el("layers")){
  let current=0,timer;
  const titles=["House","Mesh","Shop","Stack","Engine"];
  function stop(){clearInterval(timer);timer=null;el("all").textContent="Run the chain"}
  const draw=i=>{
    current=i;
    const [before,after,witness]=checks("chainTests"),blocked=!before?0:!after?2:!witness?3:5;
    const why=["No baseline. The first reading is missing.","","The second reading is missing. A signed repair ticket cannot replace it.","This example requires a second check. It has not happened yet."];
    const story=["The house-scale pattern begins at a local meter. The shop records 1.8 gal/min against a 0.0 closed-hours baseline.","Only the request for help crosses the link. A neighbor takes the job. No camera history travels with it.","After the repair, flow returns to 0.0 gal/min and stays there for five minutes.","A second neighbor checks the reading. The before and after records remain distinct and traceable.","The sealed claim records that the line held for five minutes. That repair can earn XP and local CT. Check again after the next shift. A fresh inspection can earn its own XP for resolving uncertainty, even if the reading stays at zero. No sale occurred, so there is no EP."];
    el("chainDiagram").innerHTML=titles.map((t,j)=>`<div class="${j===i?'now':''}">${j===blocked?'×':j<blocked&&j<=i?'✓':'·'} ${t}</div>`).join("");
    msg("layer",(i+1)+" / 5 · "+(i>=blocked?"Open at "+titles[blocked]:titles[i]),i>=blocked?why[blocked]:story[i]);
    el("prior").disabled=!i;el("advance").disabled=i===4;if(i===4)stop();
  };
  const choose=group("layers",draw);event("layers",stop);event("chainTests",()=>{stop();draw(current)},"change");
  event("prior",()=>{stop();choose(Math.max(0,current-1))});event("advance",()=>{stop();choose(Math.min(4,current+1))});
  event("all",()=>{if(timer)return stop();choose(0);el("all").textContent="Pause";timer=setInterval(()=>choose(current+1),1700)});
}

import {parts,hardware,cabling,dollars,options,builds,estimate} from "../../public/fieldwork/model.mjs";
export const chapters=[
  ["house/blueprint","House Autopilot","The Blueprint Comic","house","Explore the Blueprint Comic. Price a camera-free house or start with a single water meter."],
  ["house/mesh","Pocket to Pocket","The Neighborhood Mesh","mesh","Connect seven rooftops. Cut a link and watch the path change. Price a crossing between two properties."],
  ["house/business","The Business Sensor Layer","One shop. One night.","shop","Compare three kinds of businesses. Replay a leak and see exactly what a sensor could prove."],
  ["house/stack","The Fractal Stack","From one home to a town","town","Zoom out four times. Switch off a contributor and follow each mark as it ages."],
  ["house/together","How It All Ties Together","Follow one repair","house","Follow one incident across five layers. Remove one reading to see where the claim stops."]
];
export const btn=(id,text,cls="")=>`<button type="button" id="${id}" class="${cls}">${text}</button>`;
export const pick=(id,label,opts)=>`<label>${label}<select id="${id}">${opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join("")}</select></label>`;
export const choices=(id,opts)=>`<div class="choices" id="${id}">${opts.map((t,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===0}">${t}</button>`).join("")}</div>`;
export const slider=(id,label,min,max,value,step=1)=>`<label class="range" for="${id}">${label} <output id="${id}-val" for="${id}">${value}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
export const pic=(name,alt)=>`<img src="/fieldwork/${name}.webp" width="762" height="506" alt="${alt}">`;
const price=dollars(hardware+cabling);
const plan=`<p class="status"><b>Build plan</b> Maxwell, Texas · Nothing has been purchased or installed. All readings below are examples.</p>`;
export const cards=(except=-1)=>`<div class="cards">${chapters.map(([path,name,sub,art,intro],i)=>except===i?"":`<a href="/${path}/"><span class="num">0${i+1}</span><span><b>${name}</b><small>${intro}</small></span><span aria-hidden="true">↗</span></a>`).join("")}</div>`;
export const toc=i=>`<nav class="chapters" aria-label="Field guides"><a href="/house/" ${i<0?'aria-current="page"':""}>Plan</a>${chapters.map(([path],j)=>`<a href="/${path}/" ${i===j?'aria-current="page"':""}>0${j+1} ${["Comic","Mesh","Business","Stack","Together"][j]}</a>`).join("")}</nav>`;
const loop=`<section class="panel" id="loops"><p class="eyebrow">Try the rule</p><h2>What happened to the package?</h2><p>Remove one reading. A signature by itself can’t make the box move.</p>
<div class="readings" id="proof">${["Doorbell · 2:02 PM|Person sets a box on the step.","Porch · 2:04 PM|Box detected, then gone at 2:06.","Front door · 2:05 PM|Opens, then closes at 2:07."].map(t=>`<label class="check"><input type="checkbox" checked><span><strong>${t.split("|")[0]}</strong>${t.split("|")[1]}</span></label>`).join("")}</div>
<div class="receipt" id="proofResult" role="status"></div><p class="note">Even perfect agreement here cannot identify who took the box inside. The rule can establish delivery and removal during a door opening. Anything stronger needs another reading.</p></section>`;
const alternatives=()=>`<div id="compare"><p class="eyebrow">Your house, your call</p><h2>One blueprint. Several ways to build it.</h2>
<p>The comic follows the Maxwell plan. Pick another starting point or choose what you want to measure. Prices below use the same parts and quantities. Keep any compatible equipment you already own.</p>
<div class="choices builds" id="builds">${builds.map(([name,selected,allowance],i)=>`<button type="button" data-i="${i}" aria-pressed="${i===0}">${name}<strong>${dollars(estimate(selected,allowance).total)}</strong></button>`).join("")}</div>
<p id="buildNote">${builds[0][3]}</p>
<details id="customize"><summary>Choose individual systems</summary><div id="systems">${options.map(([name,,note])=>`<label class="check"><input type="checkbox" checked><span><strong>${name}</strong>${note}</span></label>`).join("")}</div>
<label>Cabling, connectors and mounts ($)<input id="allowance" type="number" min="0" max="999999" step="0.01" value="${cabling/100}"></label></details>
<div id="buildPrice" class="receipt" role="status">Maxwell plan · ${price} before tax</div>
<p class="note">The lower estimates assume existing power, networking and any wiring needed. Add a cabling allowance if yours differs. All options keep cameras out of bedrooms and bathrooms. A missing reading stays unknown.</p></div>`;
const bill=()=>`<section class="panel" id="parts"><div class="eyebrow">Parts list · December 25, 2026</div>${alternatives()}<h3>Selected parts</h3><p>Prices are budget estimates from the <a href="/house/#parts">house plan</a>. Each amount covers the quantity shown. Open a part name to check the seller.</p>
<table id="list"><caption>${parts.length} hardware lines · before sales tax</caption><thead><tr><th>Part</th><th>Qty</th><th>Line total</th></tr></thead>
<tbody>${parts.map(([name,qty,cost,note,url])=>`<tr><td><a href="${url}" rel="noopener noreferrer" target="_blank">${name}</a><small>${note}</small></td><td>${qty}</td><td>${dollars(cost)}</td></tr>`).join("")}</tbody>
<tfoot><tr><th colspan="2">Hardware subtotal</th><td>${dollars(hardware)}</td></tr><tr><th colspan="2">Cat6, keystones and mounts</th><td>${dollars(cabling)}</td></tr><tr><th colspan="2">All in, before sales tax</th><td>${price}</td></tr></tfoot></table>
<p class="note">The estimate includes hardware and cabling. It excludes labor, permits, shipping and tax. Home Assistant, Frigate and ESPHome carry no software license fee. Installation and offline operation still need testing.</p>
<div class="controls">${btn("csv","Download parts CSV","primary")}${btn("print","Print parts list")}</div></section>`;
const rooms=`<section class="panel"><p class="eyebrow">The quiet rooms</p><h2>Six rooms. Zero cameras.</h2><p>4 bedrooms and 2 bathrooms. Sensor-only, with no lenses in any of them. Camera positions are limited to outside, the porch, garage and common areas.</p>
<div class="rooms">${["Bedroom 1","Bedroom 2","Bedroom 3","Bedroom 4","Bathroom 1","Bathroom 2"].map((name,i)=>`<div><b>${name}</b><small>Presence · climate${i>3?" · leak puck":""}</small></div>`).join("")}</div>
<p class="note">Presence can still reveal a routine. Keep histories local, limit retention and agree on access before installation.</p></section>`;
const meter=`<section class="panel"><p class="eyebrow">Water · ${dollars(parts[11][2]+parts[12][2])} combined</p><h2>What a gallon would leave behind</h2>
<div class="flow"><b>House line</b><span>→</span><b>DAE AS200U-75P</b><span>→</span><b>ESP32</b><span>→</span><b>Home Assistant</b></div>
<p>The proposed inline meter would send pulses to an ESP32 running ESPHome. The board would count them locally. The tradeoff is a plumbing cut-in on the house side of the utility meter.</p>
<p>Use the meter’s specified pulse ratio and check it against a known volume. A flow reading alone won’t tell you which sink is leaking. Pair it with a wet puck. A missing sensor report means unknown, even if the graph looks quiet.</p></section>`;
export function house(){return `${toc(-1)}${plan}
<header class="hero"><div><p class="eyebrow">Extropy Engine · Field guides</p><h1>The house that measures itself</h1><p>Did the washer finish? Did the leak stop? I’d like a better answer than “pretty sure.” Here’s one way to build it, down to the last ${dollars(parts[12][2])}.</p><div class="controls"><a class="primary" href="/house/blueprint/">Read the comic →</a><a href="#parts">Compare four builds</a></div></div>
<figure>${pic("house","Illustrated Texas ranch house with a camera over the porch")}<figcaption>01 / Proposed house · Maxwell, TX</figcaption></figure></header>
<section><p class="eyebrow">Five interactive guides</p><h2>Start at any scale.</h2>${cards()}</section>
${bill()}${rooms}${meter}${loop}
<section class="panel"><h2>How the build would work</h2><ol class="steps"><li><b>Set up the local computer.</b> Run Home Assistant for sensor events, Frigate for cameras and a separate event log for links back to the evidence.</li>
<li><b>Map the rooms.</b> Label each sensor by location. Check camera fields of view against the privacy boundaries before recording.</li>
<li><b>Check the instruments.</b> Compare circuit totals with the plug readings. Test water volume, leaks, door contacts and power loss separately. Budget for qualified help with panel and plumbing work.</li>
<li><b>Write the acceptance tests.</b> A washer cycle needs a full draw curve and a working, dry leak sensor. A circuit spike alone can’t name the appliance. A wet puck plus unexpected flow warrants an alert.</li>
<li><b>Disconnect the internet.</b> Test every claimed local action again. Keep the readings that disagree. The first failed check tells us what to fix.</li></ol></section>`}
const cover=`<div class="cover"><div><p class="mast">Extropy Engine</p><h1>The house that <em>measures</em> itself</h1><div class="tag">Issue 01 · The Blueprint Comic</div><p>This build has five cameras. You can skip every one of them.</p><a class="primary" href="#page-8">Compare four builds →</a><p class="note">Maxwell plan · ${price} before tax.</p></div><figure>${pic("house","Comic illustration of the proposed porch, front door and garage at dusk")}<figcaption>Maxwell, Texas · Concept drawing</figcaption></figure></div>`;
const pages=[
 ["Cover",cover],
 ["The problem",`<div class="split"><figure>${pic("shop","Water drips from a pipe toward a leak sensor in an empty building")}<figcaption>Illustrated scenario · 2 AM</figcaption></figure><div><p class="bubble">“Pretty sure I shut it off.”</p><h2>The floor would like a second opinion.</h2><p>A wet puck tells you water reached the floor. The meter tells you water is moving. Either reading could have an innocent explanation. Together they give you a reason to check the sink.</p><p>Write down the test before somebody starts telling the story. No measure, no close.</p></div></div>`],
 ["The brain",`<h2>One box. Three witnesses.</h2><p>A ${dollars(parts[0][2])} Air12 would collect readings locally. Home Assistant would listen to contacts and Frigate would classify camera events. The proposed event log would point back to each reading, so anyone reviewing a decision could trace it.</p>${loop}`],
 ["The eyes",`<div class="split"><div><h2>Keep the cameras out here.</h2><p>Four PoE cameras would cover the yard, driveway, porch and garage. A video doorbell would add a second view at the step. A cable to each position would carry power and data.</p><p class="bubble">Five feeds. Eight PoE ports. Check the power budget too.</p><p>Before accepting a single clip, check that no lens can see through an open bedroom or bathroom door.</p></div>${pic("house","Exterior of the proposed house and porch")}</div>`],
 ["The nerves",`<h2>Count the little things.</h2><p>One USB coordinator would collect Zigbee reports. The parts list includes these endpoints, including spares.</p><div class="flow">${["6 contacts","4 plugs","5 leak pucks","6 presence","6 climate"].map(x=>`<b>${x}</b>`).join(" + ")}</div><p class="bubble">That’s 27 devices. A spare in a drawer can’t witness anything.</p><p>The pulse meter and ESP32 have a separate job. They would provide a local check on the water line.</p>${meter}`],
 ["The quiet rooms",rooms],
 ["Convergence",`<h2>The washer stops. Did it finish?</h2><p>Pick an ending for this simulated cycle. A fall to zero watts could mean the load finished or somebody pulled the plug.</p><div class="diagram"><svg viewBox="0 0 540 134" role="img" aria-label="Illustrative washer power curve"><path d="M10 115H530M10 10V115" stroke="currentColor" fill="none"/><path d="M10 114H50V65H84V86H110L130 45L150 86L175 45L200 86L225 45L250 86L275 45L300 86" class="trace"/><path id="traceEnd" class="trace" d="M300 86H350V19H415V114H530"/></svg><small>Power draw over time · illustrative</small></div>${choices("washer",["Full cycle + dry","Power lost","Wet puck","Sensor offline"])}<div id="washResult" class="receipt" role="status"></div>`],
 ["Build options",bill()],
 ["Back page",`<h2>First, prove the meter.</h2><p>The test would start with a known draw. Compare the pulse count with the marked volume, unplug the internet, then repeat. If a reading goes missing, keep the result open.</p><p class="bubble">I’ll call the house smart the day it knows when to say “I don’t know.”</p><p>The build is still on paper. Next up, find out whether two houses could share a link when the outside connection goes dark.</p><div class="controls"><a class="primary" href="/house/mesh/">Plan a link →</a><a href="#page-8">Recheck the bill</a><a href="#page-1">Cover</a></div>`]
];
function book(){return `<div class="comic" id="comic"><nav class="pager" aria-label="Comic pages">${btn("prev","← Prev")}<span id="pageCount" role="status">Cover · 1 / 9</span>${btn("next","Next →","primary")}</nav>
${pages.map(([name,content],i)=>`<article id="page-${i+1}" class="sheet" aria-label="${name}">${i?`<p class="eyebrow">Issue 01 · Sheet 0${i+1} / ${name}</p>`:""}${content}</article>`).join("")}
<nav class="numbers" aria-label="Go to page">${pages.map(([t],i)=>`<a href="#page-${i+1}" aria-label="Page ${i+1}, ${t}">${i+1}</a>`).join("")}</nav><small>Swipe, use the arrows or choose a page. Compare builds on page 8.</small></div>`}
function mesh(){return `<section class="panel"><div class="eyebrow">Experiment 01 / Routing</div><h2>Can the last house reach the first?</h2>
${choices("growth",["1 home","2 homes","4 homes","6 homes","7 homes"])}
<div class="diagram"><svg id="net" viewBox="0 0 520 214" role="img" aria-label="Network paths from the newest house back to house one"></svg><small>Gold shows the route to house 1. The broken link is red.</small></div>
<div class="controls"><label class="check"><input type="checkbox" id="cut"> Cut link 1–2</label><label class="check"><input type="checkbox" id="ring"> Add a return path</label></div><div class="receipt" id="path" role="status"></div>
<p>Routing around a failure requires a second physical path. Keeping a local service reachable also depends on where the service runs. An outside connection is still needed for outside traffic.</p></section>
<section class="panel"><div class="eyebrow">Experiment 02 / Cost</div><h2>What’s between the roofs?</h2>
${slider("distance","Distance in feet",40,3000,175,5)}
${choices("presets",["60 ft","120 ft","600 ft","2,500 ft"])}
<div class="fields">${pick("sight","Line of sight",[["yes","Clear"],["no","Obstructed"]])}${pick("dig","Trench permitted?",[["yes","Yes"],["no","No or unknown"]])}${pick("mode","Compare routes",[["auto","Suggest a route"],["radio","Wireless only"],["fiber","Fiber only"]])}</div>
<div class="fields"><label>Radio price each ($)<input id="radio" type="number" min="0" value="110"></label><label>Fiber per foot ($)<input id="fiber" type="number" min="0" step="0.01" value="0.65"></label><label>Mounts or terminals, pair ($)<input id="ends" type="number" min="0" value="60"></label></div>
<div id="linkQuote" role="status" class="receipt"></div>
<p class="note">Editable assumptions only. Allow 15% extra route length plus 14 feet for leads. Excludes permits, trenching, power, labor and tax. Confirm legal access and utility locations before any digging.</p></section>
<section class="panel"><h2>What neighbors agree on first</h2><p>Who owns each end? Who can disconnect it? Which traffic stays local? Start with a shared public page, keep personal readings on the owner’s machine and test a failed link before promising uptime.</p></section>`}
function shop(){return `<section class="panel"><h2>One kit, three sizes.</h2>${choices("sizes",["Corner shop","Mid-size","Warehouse"])}<div id="kit" class="receipt" role="status"></div>
<p class="note">Sizing sketches only. A larger site adds locations to check, not permission to record people.</p></section>
<section class="panel"><h2>What does a reading prove?</h2>${choices("sensors",["Flow","Wet puck","Power","Presence","Climate","Door","Camera"])}<div class="receipt" id="reading" role="status"></div></section>
${night(true)}<section class="panel"><h2>What stays in the shop</h2><p>Keep raw video and occupancy readings local. Test the local alarm with the uplink disconnected. Share the event time, test and result only where needed. No automatic shutoff is included in the house budget.</p></section>`}
export function night(play=false){return `<section class="panel" id="night"><div class="eyebrow">Simulation / Shop water line</div><h2>What happened at 2 AM?</h2><p>Closed at 6 PM. Opens at 7 AM. Baseline 0.0 gal/min. Rule set before closing: above 0.2 gal/min for five continuous minutes.</p>
<div class="diagram"><svg viewBox="0 0 560 153" role="img" aria-label="Flow in gallons per minute from 2 AM to 2:15 AM"><path d="M45 113H540M45 15V113" fill="none" stroke="#ddd"/><path d="M45 103H540" stroke="#f7956e" stroke-dasharray="5 4"/><path d="" id="waterLine" class="trace"/><g fill="currentColor" font-size="14"><text x="6" y="28">1.8</text><text x="6" y="106">0.2</text><text x="40" y="137">2:00</text><text x="193" y="137">2:05</text><text x="418" y="137">2:12</text><text x="507" y="137">2:15</text></g></svg></div>
<div id="nightStep" class="receipt" role="status"></div><div class="controls">${btn("nightBack","Back")}${btn("nightNext","Next step","primary")}${play?btn("autoNight","Run the night"):""}</div>
<details><summary>Try a later shutoff</summary>${slider("delay","Minutes since 2 AM",5,300,12)}<p id="volumes" role="status"></p><small>Assumes constant 1.8 gal/min until closure. The meter has no price per gallon.</small></details></section>`}
function stack(){return `<section class="panel"><h2>Zoom out. What changes?</h2>${choices("scale",["House","Block","Business","Town"])}
<div class="diagram"><svg id="scaleMap" viewBox="0 0 520 182" role="img" aria-label="Illustrative groups of linked nodes at the selected scale"></svg></div>
<div class="receipt" id="scaleNote" role="status"></div>
${slider("connections","Working local links out of 12 in a sample block",0,12,8)}<p id="localNote"></p></section>
<section class="panel"><p class="eyebrow">Standing over time</p><h2>Stop the work. Keep the clock.</h2><p>Choose the capacity of a sample node. Only measured, sealed jobs add marks. An idle rack earns zero. These are example receipts, independent of hardware price.</p>
${choices("tier",["Closet box","Block box","Business rack","Anchor stack"])}
${slider("days","Days observed",1,730,180)}${slider("stop","Last day contributing",0,730,90)}
<div class="diagram"><svg id="curve" viewBox="0 0 540 160" role="img" aria-label="XP remaining over the observation period"></svg><small>Gold · XP remaining. Red · last day contributing.</small></div>
<div class="controls">${btn("stopWork","Stop from day 1")}${btn("steady","Contribute throughout")}${btn("resetCurve","Reset")}</div>
<div class="receipt" id="stackStats" role="status"></div><details><summary>Inspect the separate marks</summary><div id="marks" class="marks"></div></details>
<p>XP is global, non-transferable and has no cash-out. CT applies locally. Each mark keeps 0.99<sup>days / 10</sup> of its original XP after that much idle time. Standing remains a stack of records.</p></section>`}
function chain(){return `<section class="panel"><p class="eyebrow">Worked example</p><h2>Where does the record break?</h2><p>A shop asks a neighbor to stop a leak. The deal is simple. The line must read zero for five minutes after the fix, with an independent check.</p>
<div class="readings" id="chainTests">${["Before reading","After reading","Independent check"].map(t=>`<label class="check"><input type="checkbox" checked>${t}</label>`).join("")}</div>
${choices("layers",["01 House","02 Mesh","03 Shop","04 Stack","05 Engine"])}
<div class="diagram" id="chainDiagram"></div><div class="receipt" role="status" id="layer"></div><div class="controls">${btn("prior","Back")}${btn("advance","Next layer","primary")}${btn("all","Run the chain")}</div></section>
<section class="panel"><h2>Five objects. One record.</h2><dl>${[["XP","Global standing from sealed work. Non-transferable. No cash-out."],["CT","Community standing, local to the participating web."],["EP","Born and burned at the till in one sale. Never held, given, collected or paid. No treasury reimbursement."],["CAT","A skill record linking a capability to its issuer."],["IT","Influence computed for a single proposal, burned in the tally."]].map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl><p>The DAG is the ledger that connects the evidence. Each mark stays separate. <a href="/math">Check the math</a> or <a href="/demo/run-a-claim/">run a claim</a>.</p></section>`}
export function guide(i) {
  const [,title,sub,art,intro]=chapters[i];
  const images=["","Dishes face each other above neighboring homes","Water leaking under a shop counter","A Texas town at dusk"];
  const illustration=i===4?`<figure class="montage">${["house","mesh","shop","town"].map(p=>pic(p,"")).join("")}<figcaption>One reading across four scales</figcaption></figure>`:`<figure>${pic(art,images[i])}<figcaption>0${i+1} / ${sub}</figcaption></figure>`;
  return `${toc(i)}${plan}${i?`<header class="hero"><div><p class="eyebrow">Field guide 0${i+1} / 05</p><h1>${title}</h1><p>${intro}</p><a href="#experiment" class="primary">Try it ↓</a></div>${illustration}</header>`:""}<div id="experiment">${[book,mesh,shop,stack,chain][i]()}</div><section><p class="eyebrow">Continue exploring</p><h2>Four more ways in.</h2>${cards(i)}</section>`;
}

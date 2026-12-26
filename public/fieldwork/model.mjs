// Shared by the five guides, the three demos, the static generator and unit tests.
export const parts = [
  ["GEEKOM Air12 Mini PC", "1", 44900, "Intel N100, 16 GB DDR5, 512 GB NVMe", "https://www.bestbuy.com/product/geekom-air12-mini-pc-with-intel-processor-n100-16gb-ddr5-ram-512gb-nvme-ssd-4k-triple-display-windows-11-pro-pre-installed-black-silver/J3GW6688QS/sku/11027893"],
  ["Reolink RLC-810A 4K PoE", "4-pack", 38499, "Yard, driveway, porch and garage", "https://reolink.com/product/rlc-810a/"],
  ["Reolink Video Doorbell PoE", "1", 10199, "Front step", "https://reolink.com/product/reolink-video-doorbell-poe/"],
  ["TP-Link TL-SG1210P switch", "1", 8499, "Eight PoE+ ports", "https://www.abt.com/TP-Link-10-Port-Gigabit-Desktop-Switch-TLSG1210P/p/170987.html"],
  ["SONOFF ZBDongle-E", "1", 2490, "Zigbee coordinator", "https://sonoff.tech/en-us/products/sonoff-zigbee-3-0-usb-dongle-plus-zbdongle-e"],
  ["SONOFF SenseGuard DW Gen2", "6", 6770, "Four doors and two spares", "https://sonoff.tech/en-us/products/sonoff-senseguard-dw-gen2-zigbee-door-window-sensor-snzb-04pr2"],
  ["Aqara Presence Sensor FP1E", "6", 29994, "One per bedroom and bathroom", "https://us.aqara.com/products/presence-sensor-fp1e"],
  ["SONOFF AirGuard TH Lite", "6", 5570, "Temperature and humidity in those six rooms", "https://sonoff.tech/en-us/products/sonoff-airguard-th-lite-zigbee-temperature-humidity-sensor-snzb-02b"],
  ["SONOFF iPlug Gen2", "4-pack", 4490, "Washer, mower charger and two spares", "https://sonoff.tech/en-us/products/sonoff-iplug-gen2-s61s-type-b-zigbee-power-meter-smart-plug-s61szbtpb"],
  ["Aqara Water Leak Sensor", "5", 9495, "Three sinks, water heater and washer", "https://us.aqara.com/products/water-leak-sensor"],
  ["Emporia Vue 3", "1", 19999, "Sixteen circuit sensors", "https://shop.emporiaenergy.com/products/emporia-vue-3"],
  ["DAE AS200U-75P pulse meter", "1", 7600, "¾ inch, on the house side of the utility meter", "https://www.walmart.com/ip/827476107"],
  ["ESP32 development board", "1", 999, "ESPHome pulse counter for Home Assistant", "https://www.amazon.com/esp32-microcontroller/s?k=esp32+microcontroller"]
];
export const hardware = parts.reduce((sum,p)=>sum+p[2],0);
export const cabling = 6000;
export const dollars = cents => (cents/100).toLocaleString("en-US",{style:"currency",currency:"USD"});
export const domains = ["Cognitive","Code","Social","Economic","Thermodynamic","Informational","Governance","Temporal"];
export const leak = (xp,days) => xp * 0.99 ** (days/10);
export const slam = seconds => 0.001 * Math.min(Math.max(0, seconds),300);
export const floorTime = Math.log(.5) / Math.log(.99) * 10;
export function water(rate, minutes) {
  return {actual:rate*minutes,projected:rate*300,avoided:rate*(300-minutes)};
}
export const defaults = {who:"Mara",witness:"Deshawn",work:"Cleared the blocked drain on Elm",domain:"Temporal",rarity:"1",repeat:"1",before:"40",after:"5",unit:"minutes for the corner to drain after rain",direction:"down",effort:"1.5",minutes:"90"};
const clean = val => String(val??"").normalize("NFKC").trim().replace(/\s+/g," ").toLowerCase();
const num = val => clean(val) ? Number(val) : NaN;
export function claim(c) {
  if(!clean(c.who)||!clean(c.work))return {error:"Name the worker and the work first."};
  const before=num(c.before), after=num(c.after), hours=num(c.effort), minutes=num(c.minutes);
  if(!clean(c.unit)||![before,after].every(Number.isFinite))return {error:"No measure, no close. Name the measure and supply both readings."};
  const delta=(before-after)*(c.direction==="down"?1:-1);
  if(delta<=0)return {error:"The measure did not improve. No close, no mint."};
  if(!clean(c.witness)||clean(c.who)===clean(c.witness))return {error:"A different person must sign this example. A witness tick is a signature only."};
  if(!(hours>0)||!(minutes>=0)||![minutes,hours].every(Number.isFinite))return {error:"Enter positive effort and a nonnegative elapsed time."};
  const R=num(c.rarity),F=num(c.repeat),ds=delta/100, term=slam(minutes*60);
  // This example uses one nonzero effort component in the selected domain.
  const weights=[.8,1,.7,.9,1,.8,.9,.6];
  const effort=domains.map(d=>d===c.domain?hours:0);
  const dot=weights.reduce((sum,w,i)=>sum+w*effort[i],0);
  const xp=R*F*ds*dot*term;
  if(!Number.isFinite(xp)||dot<=0||R<=0||F<=0)return {error:"Check the inputs. No mint."};
  return {delta,ds,R,F,dot,term,xp,weight:weights[domains.indexOf(c.domain)],ep:c.sale?(xp+.15)*.8:0,held:0};
}
export const people=["Mara","Deshawn","Priya","Tom","Aiko","Ruben"];
export const jobs=[
 ["Fix the gate at the alley mouth","Latches in 10 consecutive swings without lifting",.42,3],
 ["Unblock the street drain","Drain time falls below 10 minutes in the bucket test",.31,2],
 ["Restore the link to the shop","All 20 test packets arrive",.28,2],
 ["Stop the tap dripping","No drops in a five-minute check",.36,3],
 ["Restock the food shelf","All 12 requested items counted",.24,2],
 ["Repair the book box","All six test sheets stay dry after a spray test",.39,3],
 ["Find the duplicate pickups","No repeat trips in the next ten orders",.48,4],
 ["Restore the block directory","Five households can read it with the uplink off",.33,3],
 ["Repair the garden line","All eight emitters supply water on the next test",.27,2],
 ["Return the tool kit","Every one of the 18 tools accounted for",.19,1]
];
export function verify(job,neighbor,day,passed) {
  if(!job.done||job.sealed||!people.includes(neighbor)||job.worker===neighbor)return false;
  if(!passed){job.done=false;job.failed=(job.failed||0)+1;return false}
  job.sealed=day;job.checker=neighbor;return true;
}
export function planLink(feet,clear,dig,preferred="auto") {
  const route=Math.ceil(feet*1.15)+14;
  const trench=dig&&preferred!=="radio", radio=clear&&preferred!=="fiber";
  if(!trench&&!radio)return {route,choice:"Route blocked",note:"Find another route or an intermediate rooftop. Leave both existing connections in place."};
  const useFiber=trench&&(!radio||feet<=200||preferred==="fiber");
  return {route,choice:useFiber?"Buried fiber":feet>500?"Longer wireless bridge":"Short wireless bridge",note:useFiber?"Price the full path, both terminations and two optical interfaces. Confirm permissions first.":"Check both rooflines, obstacles, power and mounting. Test throughput in both directions before committing."};
}
export function pathToGateway(edges,from) {
  const todo=[[from]],seen=new Set([from]);
  while(todo.length){
    const path=todo.shift(),last=path.at(-1);
    if(last===0)return path;
    for(const [a,b] of edges){const next=a===last?b:b===last?a:null;
      if(next!==null&&!seen.has(next)){seen.add(next);todo.push([...path,next]);}
    }
  }
  return [];
}
export function stackHistory(days,stop,perDay) {
  const marks=[],history=[0];
  for(let day=1;day<=days;day++){
    if(day<=stop)marks.push({day,xp:perDay});
    history.push(marks.reduce((sum,m)=>sum+leak(m.xp,day-m.day),0));
  }
  return {marks,history};
}

// All prices in cents. Optional sets are disjoint so no item can be counted twice.
export const options = [
  ["Computer", [0], "Include a mini PC. Leave this off if a compatible computer is already available."],
  ["Cameras", [1,2,3], "Five video feeds and a PoE switch. Without them, a contact can show the door opened but can’t identify a package."],
  ["Zigbee sensors", [4,5,6,7,8,9], "Contacts, presence, climate, plugs and wet pucks. These can report events without video."],
  ["Circuit readings", [10], "Compare whole circuits with individual plug readings. Skip the panel work if plug readings answer your question."],
  ["Water flow", [11,12], "Measure flow at the house line. Without this, wet pucks can flag water at a spot but can’t count gallons."]
];
export const builds = [
  ["Maxwell plan", [0,1,2,3,4], cabling, "The illustrated build. Include the whole parts list and the cabling allowance."],
  ["Camera-free", [0,2,3,4], 0, "Keep the mini PC, room sensors, circuit readings and flow meter. Drop video and the PoE switch. No visual delivery check."],
  ["No cut-ins", [2], 0, "Reuse a compatible computer. Try contacts, leak pucks and plug readings without opening walls, plumbing or an electrical panel."],
  ["Water only", [4], 0, "Use an existing Home Assistant host. Count flow locally. The meter still needs a plumbing cut-in. This alone can’t locate a leak."]
];
export function estimate(selected,allowance){
  if(!Number.isSafeInteger(allowance)||allowance<0)return null;
  const indices=new Set(options.flatMap(([,lines],i)=>selected.includes(i)?lines:[]));
  const lines=parts.filter((_,i)=>indices.has(i));
  const subtotal=lines.reduce((sum,p)=>sum+p[2],0);
  return {lines,subtotal,allowance,total:subtotal+allowance};
}

// Worked example only. The fixed observation plan is ten swings per visit.
// The work measured here is resolving missing observations in a new test window.
// The gate's reliability and any credit for a repair are separate questions.
export function inspectGate(log,{day,clicks,inspector,checker,worker,recorded=10}) {
  if(!Number.isSafeInteger(day)||day<1||!Number.isInteger(clicks)||clicks<0||clicks>10||recorded!==10)
    return {error:"Record all ten swings. An incomplete check stays open."};
  if(!people.includes(inspector)||!people.includes(checker)||!people.includes(worker)||
     new Set([worker,inspector,checker]).size!==3)
    return {error:"Use a different neighbor for each role in this example."};
  if(log.some(r=>r.day>=day))return {error:"This visit is already on file. Reusing that reading adds 0 XP."};
  const prior=log.filter(r=>r.inspector===inspector).length;
  const r=claim({...defaults,who:inspector,witness:checker,work:"Inspect the gate",
    domain:"Informational",repeat:prior===0?1:prior===1 ? .75 : .25,before:10,after:0,
    unit:"Unknown swing outcomes in this visit",effort:1/6,minutes:10});
  if(r.error)return r;
  return {day,clicks,inspector,checker,held:clicks===10,xp:r.xp,frequency:r.F};
}

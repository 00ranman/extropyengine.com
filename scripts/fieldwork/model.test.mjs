import {test} from "node:test";
import assert from "node:assert/strict";
import {parts,hardware,cabling,builds,estimate,claim,defaults,leak,floorTime,slam,verify,water,pathToGateway,planLink,stackHistory,people} from "../../public/fieldwork/model.mjs";
import {guide,house,chapters} from "./guides.mjs";
import {definitions} from "./definitions.mjs";
import {demos} from "./demos.mjs";
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} vs ${b}`);

test("Maxwell is a reproducible reference budget",()=>{
  assert.equal(parts.length,13);
  assert.equal(hardware,189504);
  assert.equal(hardware+cabling,195504);
  assert.match(parts[11][0],/DAE AS200U-75P/);
  assert.match(parts[12][0],/ESP32/);
  assert.equal(parts[11][2]+parts[12][2],8599);
  for(const s of [house(),guide(0)]){
    assert.doesNotMatch(s,/flume|2,098\.05/i);
    assert.match(s,/4 bedrooms and 2 bathrooms/);
    assert.match(s,/Nothing has been purchased or installed/);
    assert.match(s,/\$1,895\.04/);assert.match(s,/\$1,955\.04/);
    assert.equal((s.match(/id="builds"/g)||[]).length,1);
  }
});
test("alternative builds change cost and components without double counting",()=>{
  const rows=builds.map(([,sel,a])=>estimate(sel,a));
  assert.deepEqual(rows.map(r=>r.total),[195504,132307,58809,8599]);
  assert.deepEqual(rows.map(r=>r.lines.length),[13,10,6,2]);
  assert.equal(rows[0].subtotal,hardware);
  assert.doesNotMatch(JSON.stringify(rows[1].lines),/Reolink|PoE/);
  assert.deepEqual(rows[3].lines,parts.slice(11));
  assert.equal(estimate([4,4],1200).total,9799);
  assert.equal(estimate([4],-100),null);
  for(let i=0;i<32;i++){
    const sel=[0,1,2,3,4].filter(x=>i&(1<<x));
    const r=estimate(sel,0);assert.equal(r.subtotal,new Set(r.lines).size?[...new Set(r.lines)].reduce((v,p)=>v+p[2],0):0);
  }
});
test("the comic has nine panels and every field guide links to all others",()=>{
  assert.equal((guide(0).match(/class="sheet"/g)||[]).length,9);
  for(const [path] of chapters)for(const page of [house(),...chapters.map((_,i)=>guide(i))]){
    assert.ok(page.includes('href="/'+path+'/"'));
    assert.doesNotMatch(page,/muse\.ai|<iframe/);
  }
});
test("claim needs a named measure, positive movement and independent signer",()=>{
  for(const c of [{unit:" "},{before:""},{after:""},{after:40},{after:50},{witness:"  MARA "},{witness:""},{effort:""},{minutes:"-1"}]){
    assert.ok(claim({...defaults,...c}).error,JSON.stringify(c));
  }
  assert.ok(claim({...defaults,direction:"up",after:45}).xp>0);
});
test("cap, zero mint at instant close and simultaneous till burn",()=>{
  [0,60,300,600,5400].forEach((t,i)=>near(slam(t),[0,.06,.3,.3,.3][i]));
  near(claim(defaults).xp,.0945);
  near(claim({...defaults,minutes:0}).xp,0);
  for(const minutes of [0,1,5,90]){
    const r=claim({...defaults,sale:true,minutes});
    assert.equal(r.held,0);near(r.ep,(r.xp+.15)*.8);
  }
});
test("each contribution ages from its own date",()=>{
  near(leak(1,10),.99);near(leak(1,floorTime),.5);near(leak(1,730),.99**73);
  const r=stackHistory(7,3,.1);assert.equal(r.marks.length,3);
  near(r.history[7],[1,2,3].reduce((s,d)=>s+leak(.1,7-d),0));
});
test("different neighbor checks real completion and a seal cannot replay",()=>{
  assert.equal(people.length,6);
  const j={worker:people[0]};assert.ok(!verify(j,people[1],1,true));
  j.done=true;assert.ok(!verify(j,j.worker,1,true));assert.ok(!verify(j,people[1],1,false));
  assert.ok(!j.done);j.done=true;assert.ok(verify(j,people[1],1,true));assert.ok(!verify(j,people[2],90,true));
  assert.equal(j.checker,people[1]);
});
test("a path is required for a route",()=>{
  assert.deepEqual(pathToGateway([[0,1],[1,2],[2,3]],3),[3,2,1,0]);
  assert.deepEqual(pathToGateway([[1,2],[2,3]],3),[]);
  assert.deepEqual(pathToGateway([[1,2],[2,3],[3,0]],3),[3,0]);
  assert.equal(planLink(300,false,false).choice,"Route blocked");
});
test("separate the shop reading from its projection",()=>{
  const w=water(1.8,12);near(w.actual,21.6);near(w.projected,540);near(w.avoided,518.4);
  near(water(1.8,300).avoided,0);
  assert.doesNotMatch(demos[3][3],/\$|costs per hour/);
});
test("all four definition and demo routes are preserved",()=>{
  assert.equal(definitions.length,4);assert.equal(demos.length,4);
  const faq=definitions[0][4].find(o=>o["@type"]==="FAQPage");
  assert.equal(faq.mainEntity.length,5);
  for(const q of faq.mainEntity)assert.ok(definitions[0][3].includes(q.name));
  assert.ok(definitions[1][4].some(x=>x["@type"]==="DefinedTerm"));
  assert.ok(definitions[3][4].some(x=>x["@type"]==="Person"));
});

import {inspectGate} from "../../public/fieldwork/model.mjs";

const visit = {day:1,clicks:9,worker:people[0],inspector:people[1],checker:people[2]};
test("a failed gate and a passing gate can both yield completed inspections",()=>{
  const failed=inspectGate([],visit),pass=inspectGate([],{...visit,clicks:10});
  assert.equal(failed.held,false);assert.equal(pass.held,true);
  near(failed.xp,.004);near(pass.xp,failed.xp);
  assert.equal(inspectGate([], {...visit,clicks:0}).held,false);
});
test("inspect again after a pass, keep the earlier evidence and reject a replay",()=>{
  const log=[inspectGate([],{...visit,clicks:10})];
  assert.match(inspectGate(log,visit).error,/0 XP/);
  log.push(inspectGate(log,{...visit,day:8,clicks:10}));
  log.push(inspectGate(log,{...visit,day:15}));
  assert.deepEqual(log.map(r=>r.held),[true,true,false]);
  assert.deepEqual(log.map(r=>r.frequency),[1,.75,.25]);
  near(log[1].xp,.003);near(log[2].xp,.001);
  const other=inspectGate(log,{...visit,day:16,inspector:people[3]});
  near(other.xp,.004);
});
test("ten fresh observations and distinct roles are required in the example",()=>{
  for(const bad of [{day:0},{clicks:11},{clicks:-1},{clicks:2.5},{recorded:9},
    {inspector:visit.worker},{checker:visit.worker},{checker:visit.inspector},{checker:""}]){
    const result=inspectGate([],{...visit,...bad});
    assert.ok(result.error);assert.equal(result.xp,undefined);
  }
});

import {draft,calculate,nextWeek,recordVisit,live} from "../../public/notebook/engine.mjs";
test("a record cannot advance time, a new week cannot reuse the sample",()=>{
  const log=[],s=draft();
  assert.equal(nextWeek(log,s),false);
  assert.ok(recordVisit(log,s));
  assert.equal(recordVisit(log,s),false);
  assert.equal(calculate(log,s).day,1);
  assert.equal(log.length,1);
  near(log[0].xp,.004);
  assert.equal(live("before",calculate(log,s),s,log),"R01 · 10/10 then");
  assert.ok(nextWeek(log,s));
  assert.equal(nextWeek(log,s),false);
  assert.deepEqual([s.day,s.clicks,s.complete,s.signed,s.copy],[8,null,false,false,false]);
  assert.equal(calculate(log,s).xp,0);
  assert.equal(recordVisit(log,s),false);
  // Even a signed blank or a marked copy of a perfect run is ineligible.
  s.complete=s.signed=true;
  assert.equal(recordVisit(log,s),false);
  s.clicks=10;s.copy=true;
  assert.equal(recordVisit(log,s),false);
  s.copy=false;
  assert.ok(recordVisit(log,s));
  near(log[1].xp,.003);
  assert.ok(nextWeek(log,s));
  s.clicks=0;s.complete=true;
  assert.equal(recordVisit(log,s),false);
  s.signed=true;
  assert.ok(recordVisit(log,s));
  near(log[2].xp,.001);
  assert.deepEqual(log.map(r=>[r.day,r.clicks]),[[1,10],[8,10],[15,0]]);
});

// Exercise the generated HTML in isolation. All browser requests resolve against the local build.
const {chromium}=require('playwright'), assert=require("node:assert/strict");
const path=require("node:path"),fs=require("node:fs");
(async()=>{
const root=path.resolve(process.argv[2]||".output/public");
const executablePath=process.env.CHROME_PATH||["/usr/bin/google-chrome","/usr/bin/google-chrome-stable","/usr/bin/chromium"].find(p=>fs.existsSync(p));
const browser=await chromium.launch({executablePath});
try{
const page=await browser.newPage({reducedMotion:'reduce'}),errors=[];
page.setDefaultTimeout(6500);
page.on("pageerror",x=>errors.push(x.message));
await page.route('**/*',async r=>{
const requested=new URL(r.request().url());
const file=path.resolve(root,"."+requested.pathname+(requested.pathname.endsWith("/")?"index.html":""));
if(requested.origin!="http://localhost"||!file.startsWith(root+"/")||!fs.existsSync(file)){await r.abort();return}
await r.fulfill({path:file,contentType:({js:"text/javascript",mjs:"text/javascript",css:"text/css",html:"text/html",webp:"image/webp"})[file.split(".").pop()]})
});
const visit=p=>page.goto("http://localhost/"+p+"/"),click=s=>page.locator(s).first().click(),expect=async(s,r)=>assert.match(await page.locator(s).first().innerText(),r);
const routes=fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith("/index.html")&&/^(house|demo|extropy|coordination-protocol|entropy-reduction|randall-gossett)\//.test(f)).map(f=>f.slice(0,-11));
assert.equal(routes.length,14);
for(const w of [1280,375,320]){
await page.setViewportSize({width:w,height:w>900?910:820});
for(const p of routes){
 await visit(p);

 if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))errors.push("overflow "+w+p);
 assert.equal(await page.locator("footer nav[aria-label='Profiles'] a").count(),9);
 if(p.startsWith("house"))assert.equal(await page.locator("main img").evaluateAll(imgs=>imgs.every(i=>i.naturalWidth>0)),true);
 if(p.startsWith("house/"))assert.equal(await page.locator(".cards>a").count(),4);
 if(p==="house/blueprint"){
 for(let i=1;i<=9;i++){if(i>1)await click("#next");await page.waitForSelector("#page-"+i,{state:"visible"});
 if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))errors.push("overflow comic "+i+" "+w);

 }
 }
}
}
await page.setViewportSize({width:390,height:820});
for(const p of ['house','house/blueprint']){
 await visit(p);if(p.includes('/'))await click('.cover a');
 for(const [i,amt,n] of [[0,"1,955.04",13],[1,"1,323.07",10],[2,"588.09",6],[3,"85.99",2]]){
 await click("#builds button[data-i='"+i+"']");await expect("#buildPrice",new RegExp(amt));
 assert.equal(await page.locator("#list tbody tr:visible").count(),n);
 }
 const [download]=await Promise.all([page.waitForEvent("download"),click("#csv")]);assert.match(fs.readFileSync(await download.path(),"utf8"),/85\.99/);
 await click("#customize summary");await page.fill("#allowance","12");await expect("#buildPrice",/97.99/);
 await click("#systems input");await expect("#buildPrice",/546.99/);
 if(p.includes('/')){await page.keyboard.press("Tab");await click("#prev");await click("#washer button:nth-child(4)");await expect("#washResult",/no reading/);await click(".numbers a:nth-child(3)");}
 await click("#proof input");await expect("#proofResult",/Open/);
}
await visit("house/mesh");await click("#cut");await expect("#path",/Disconnected/);await click("#ring");await expect("#path",/4 → 1/);await click("#presets button:last-child");await expect("#linkQuote",/Longer wireless/);await page.selectOption("#sight","no");await page.selectOption("#dig","no");await expect("#linkQuote",/Route blocked/);
await visit("house/business");await click("#sizes button:last-child");await click("#sensors button:last-child");await expect("#reading",/Box/);await click("#autoNight");await expect("#autoNight",/Pause/);await click("#autoNight");
await visit("house/stack");await click("#scale button:last-child");await expect("#scaleNote",/Town/);await click("#stopWork");await expect("#stackStats",/0.000/);await click("#steady");await expect("#stackStats",/180 daily/);
await visit("house/together");await click("#layers button:last-child");await expect("#layer",/sealed claim.*Check again after the next shift/s);await click("#chainTests input");await expect("#layer",/baseline/);
await visit("demo/sealed-reading");for(let i=0;i<6;i++)await click("#nightNext");await expect("#nightStep",/518.4/);
await visit("demo/run-a-claim");await click("button[type=submit]");await expect("#verdict",/0.0945 XP/);await click("[name=sale]");await expect("#verdict",/held: 0/);
for(const id of ["empty","flat","self"]){await click("#"+id);await expect("#verdict",/Refused/)}
await visit("demo/run-a-pocket");await click("[data-action=assign]");await click("[data-action=done]");assert.equal(await page.locator('[data-action=pass]').count(),5);await click("[data-action=pass]");await click("#end");await expect("#dayCount",/90 of 90 · 1 sealed/);
// Gate history is cumulative. A clean run always permits another inspection.
await visit("demo/run-a-claim");
assert.ok(await page.locator("#nextWeek").isDisabled());
await page.locator("#nine").dblclick();
await expect("#inspectionResult",/Needs repair/);await expect("#visits",/0\.004 inspection XP/);
assert.equal(await page.locator("#visits li").count(),1);
assert.ok(await page.locator("#ten").isDisabled());
await page.locator("#nextWeek").dblclick();
await expect("#inspectionResult",/Day 8/);
assert.equal(await page.locator("#visits li").count(),1);
assert.ok(await page.locator("#nextWeek").isDisabled());
await click("#copyReading");await expect("#inspectionResult",/adds 0 XP/);
await click("#ten");await click("#nextWeek");await click("#ten");await expect("#inspectionResult",/Still passes/);
await expect("#visits",/Day 15/);
await click("#copyReading");await expect("#inspectionResult",/adds 0 XP/);
assert.equal(await page.locator("#visits li").count(),3);
await click("#nextWeek");await click("#nine");await expect("#inspectionResult",/Reopen/);
await click("#resetVisits");assert.equal(await page.locator("#visits li").count(),0);
await expect("#inspectionResult",/Day 1 /);
assert.ok(await page.locator("#nextWeek").isDisabled());

await visit("demo/run-a-pocket");
await click("[data-action=assign]");await click("[data-action=done]");
assert.equal(await page.locator("#inspector option").count(),5);
assert.equal(await page.locator("#checker option").count(),4);
await click("#nine");await expect("#dayCount",/0 sealed jobs on file .*1 separate inspection mark$/);await expect("#stacks",/Gate inspection · 9\/10/);
assert.ok(await page.locator("#ten").isDisabled());
await click("#visitDay");await click("[data-action=done]");await click("#ten");
await expect("#dayCount",/1 sealed/);
await click("#visitDay");await click("#ten");await expect("#inspectionResult",/Still passes/);
await click("#visitDay");await click("#nine");await expect("#board",/needs attention/);
await expect("#dayCount",/1 sealed .*4 separate inspection marks/);
await click("#copyReading");assert.equal(await page.locator("#visits li").count(),4);
await click("[data-action=adjust]");await expect("#board",/Latch adjusted/);
await click("#visitDay");await click("#ten");await expect("#dayCount",/1 sealed .*5 separate inspection marks/);
assert.doesNotMatch(await page.locator("#board").innerText(),/needs attention/);
await click("#reset");assert.equal(await page.locator("#visits li").count(),0);
console.log("Verified separate inspection credit, a later pass, reopening, replay rejection and reset");

for (const route of ["","about/","how-it-runs/","dollar/","pockets/","faq/","math/","key/","glossary/","open-problems/","start/"]){
  const html=fs.readFileSync(path.join(root,route,"index.html"),"utf8");
  if(route==="dollar/")assert.match(html,/Would you let the dog out next Sunday/);
  assert.doesNotMatch(html,/post, do, confirm|both sides tap done|you tap done|You confirm\. That closes a loop|Confirmation closes the loop/i,route);
}
await page.goto("http://localhost/");
await page.waitForLoadState("networkidle");
const gate=page.locator(".ee-paper");
for(const [action,result] of [
  ["Test the gate 10 times",/Open · 9\/10/i],
  ["Adjust the latch and retest",/Verified · 10\/10/i],
  ["Check again next week",/Still ten/],
  ["Try it after a storm",/Reopened · 9\/10/i],
  ["Adjust the latch and retest",/Verified · 10\/10/i]
]){
  await gate.getByRole("button",{name:action,exact:true}).click();
  await gate.locator("[role=status]").filter({hasText:result}).waitFor({state:"visible"});
}
await gate.locator("summary").click();
await expect(".ee-paper details",/After a storm/);
await gate.getByRole("button",{name:"Reset",exact:true}).click();
await expect(".ee-paper",/Awaiting check/i);
console.log("Verified the homepage gate after pass, storm, recovery and reset");

// A matching URL alone is insufficient. Each article has to replace the hub on screen.
for(const [slug,label,title] of [
  ["node","Clone a node","Two boxes today"],
  ["loop","The loop","Not a mempool"],
  ["identity","Identity","Key on the box"],
  ["governance","Governance","Voice is not a wallet"],
  ["truth","Truth engine","Append, don’t overwrite"]
]){
  const article=page.getByRole("heading",{level:1,name:title,exact:true});
  const html=fs.readFileSync(path.join(root,"web3",slug,"index.html"),"utf8");
  assert.ok(html.includes(title)&&!html.includes("The thing they advertised"),slug+" static HTML");
  await visit("web3");
  await page.waitForLoadState("networkidle");
  await page.getByRole("link",{name:label,exact:true}).first().click();
  await article.waitFor({state:"visible"});
  assert.equal(new URL(page.url()).pathname.replace(/\/$/,""),"/web3/"+slug);
  await visit("web3/"+slug);
  await article.waitFor({state:"visible"});
}
console.log("Verified five Web3 articles from the overview and by direct link");

for (const width of [390,1440]) {
  await page.setViewportSize({width,height:880});
  for (const [slug,destination,heading] of [
    ["loop","/demo/run-a-claim/#inspection","Did it latch this time?"],
    ["truth","/math/#inspection","One gate, two kinds of work"]
  ]) {
    await visit("web3/"+slug);
    await page.waitForLoadState("networkidle");
    const action=page.locator('a[href="'+destination+'"]');
    assert.ok(await action.evaluate(a=>a.getClientRects().length===1 && a.getBoundingClientRect().height>=44),slug+" target");
    await action.click();
    await page.locator("#inspection").getByRole("heading",{name:heading,exact:true}).waitFor({state:"visible"});
    assert.equal(new URL(page.url()).hash,"#inspection");
  }
}
console.log("Verified inspection links from Loop and Truth on phone and desktop");

await require("./notebook.cjs")(page);
console.log("Rendered",routes.length,"pages at 3 sizes, tested all 9 panels, parts/CSV, guides and demos",errors);assert.deepEqual(errors,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e.stack);process.exitCode=1})

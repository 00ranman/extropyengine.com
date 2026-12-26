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
await r.fulfill({path:file,contentType:({mjs:"text/javascript",css:"text/css",html:"text/html",webp:"image/webp"})[file.split(".").pop()]})
});
const visit=p=>page.goto("http://localhost/"+p+"/"),click=s=>page.locator(s).first().click(),expect=async(s,r)=>assert.match(await page.locator(s).first().innerText(),r,s);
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
await visit("house/together");await click("#layers button:last-child");await expect("#layer",/sealed claim/);await click("#chainTests input");await expect("#layer",/baseline/);
await visit("demo/sealed-reading");for(let i=0;i<6;i++)await click("#nightNext");await expect("#nightStep",/518.4/);
await visit("demo/run-a-claim");await click("button[type=submit]");await expect("#verdict",/0.0945 XP/);await click("[name=sale]");await expect("#verdict",/held: 0/);
for(const id of ["empty","flat","self"]){await click("#"+id);await expect("#verdict",/Refused/)}
await visit("demo/run-a-pocket");await click("[data-action=assign]");await click("[data-action=done]");assert.equal(await page.locator('[data-action=pass]').count(),5);await click("[data-action=pass]");await click("#end");await expect("#dayCount",/90 of 90 · 1 sealed/);
console.log("Rendered",routes.length,"pages at 3 sizes, tested all 9 panels, parts/CSV, guides and demos",errors);assert.deepEqual(errors,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e.stack);process.exitCode=1})

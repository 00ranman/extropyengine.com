import {readFileSync,writeFileSync,mkdirSync,cpSync,existsSync} from "node:fs";
import {join} from "node:path";
import {createHash} from "node:crypto";
import {guide,house,chapters} from "./guides.mjs";
import {demos} from "./demos.mjs";
import {definitions} from "./definitions.mjs";
const dest=process.argv[2]||".output/public";
const origin="https://extropyengine.com";
const escape=s=>s.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");
const socials=[["YouTube","https://www.youtube.com/@Lladnaros"],["X / Twitter","https://x.com/lladnaros"],["Threads","https://www.threads.net/@decentframework"],["Instagram","https://www.instagram.com/decentframework"],["Facebook","https://www.facebook.com/Lladnaros"],["TikTok","https://www.tiktok.com/@lladnaros"],["Reddit","https://www.reddit.com/user/Few-Bluebird9443/"],["GitHub","https://github.com/00ranman"],["Academia","https://rgossett1.academia.edu/"]];
const footer=`<footer class="fw-foot"><div><a href="/">Extropy Engine</a> · Randall Gossett</div><nav><a href="/dollar">The dollar</a><a href="/music">Music</a><a href="/math">Math</a><a href="/pockets">Pockets</a><a href="/house/">Field guides</a><a href="/demo/">Demos</a><a href="/notebook/">Engine map</a></nav><nav aria-label="Profiles">${socials.map(([t,u])=>`<a href="${u}">${t}</a>`).join("")}</nav></footer>`;
const top=`<a class="skip" href="#main">Skip to content</a><header class="brand"><div><a href="/" class="logo"><span>✳</span> Extropy Engine</a><nav aria-label="Main"><a href="/house/">Field guides</a><a href="/demo/">Demos</a><a href="/math">Math</a><a href="/pockets">Pockets</a><a href="/dollar">The dollar</a><a href="/music">Music</a></nav></div></header>`;
const back=`<div class="exit"><a href="/dollar">The dollar ↗</a><a href="/music">The music ↗</a></div>`;
const written=[];
function write(path,title,desc,content,{data=[],script="",image="house",style=""}={}){
  const dir=join(dest,path);mkdirSync(dir,{recursive:true});
  const url=origin+"/"+path+"/",name=escape(title)+" | Extropy Engine";
  writeFileSync(join(dir,"index.html"),`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name}</title><meta name="description" content="${escape(desc)}"><link rel="canonical" href="${url}">
<meta property="og:url" content="${url}"><meta property="og:title" content="${name}"><meta property="og:description" content="${escape(desc)}"><meta property="og:image" content="${origin}/fieldwork/${image}.webp"><meta name="theme-color" content="#101c31">
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/fieldwork/field.css?v=${assetVersion}">
${data.map(o=>`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org",...o}).replaceAll("<","\\u003c")}</script>`).join("\n")}
${script?`<script type="module" src="/fieldwork/${script}.mjs?v=${assetVersion}"></script>`:""}</head>
<body class="${style}">${top}<main id="main">${content}${back}</main>${footer}</body></html>\n`);
  written.push(path);
}
const source="public/fieldwork";
// Update the entire module graph together for returning visitors.
const assets=["field.css","model.mjs","guide.mjs","demo.mjs"];
const version=createHash("sha256");
for(const file of assets)version.update(readFileSync(join(source,file)));
const assetVersion=version.digest("hex").slice(0,12);
if(dest!=="public"){
  const dir=join(dest,"fieldwork");
  cpSync(source,dir,{recursive:true});
  // Keep the map, its linked experiments and the inspection model on the same release.
  const notebook=join(dest,"notebook");
  cpSync("public/notebook",notebook,{recursive:true});
  const textFiles=["index.html","style.css","app.mjs","field.mjs","engine.mjs","atlas.mjs","book.mjs",
    "blind-spot/index.html","blind-spot/style.css","blind-spot/app.mjs","blind-spot/optics.mjs","blind-spot/model.mjs","blind-spot/timing.mjs"];
  const hash=createHash("sha256").update(assetVersion);
  for(const file of textFiles)hash.update(readFileSync(join(notebook,file)));
  const tag=hash.digest("hex").slice(0,12);
  for(const file of textFiles){
    const path=join(notebook,file);
    const code=readFileSync(path,"utf8");
    const marked=code.replace(/((?:src=|href=|from )["']\.\.?\/(?:fieldwork\/)?[\w-]+\.(?:mjs|css))(?=["'])/g,"$1?v="+tag);
    if(marked!==code)writeFileSync(path,marked);
  }
  for(const file of ["guide.mjs","demo.mjs"]){
    const code=readFileSync(join(source,file),"utf8");
    writeFileSync(join(dir,file),code.replace('"./model.mjs"',`"./model.mjs?v=${assetVersion}"`));
  }
}
write("house","The House That Measures Itself","A build plan for a four-bedroom, two-bathroom house in Maxwell, Texas. Explore local sensors, test example readings and check the hardware budget.",house(),{script:"guide"});
chapters.forEach(([path,title,sub,image,intro],i)=>write(path,i===0?title+": "+sub:i===1?sub+" | "+title:title,intro,guide(i),{script:"guide",image,style:i===0?"comic-mode":""}));
for(const [path,title,desc,content] of demos){
  write(path,title,desc,`<section class="intro"><a class="eyebrow" href="/demo/">Interactive demos</a><h1>${title}</h1><p>${desc}</p><p class="note">Simulation only. All readings and balances are examples. Nothing is posted.</p></section>${content}<p class="endlinks"><a href="/demo/">All three demos</a> · <a href="/math">The math</a> · <a href="/coordination-protocol/">Coordination protocol</a> · <a href="/house/">House plan</a></p>`,{script:path.endsWith("reading")?"guide":path==="demo"?"":"demo",image:path.endsWith("reading")?"shop":"mesh",style:"narrow"});
}
for(const [path,title,desc,content,data] of definitions){
  write(path,title,desc,`<article class="intro prose"><p class="eyebrow">${path==="randall-gossett"?"The author":"Definitions"}</p><h1>${title}</h1>${content}</article>`,{data,style:"narrow"});
}
for(const path of ["smart-contracts/index.html","start-a-pocket.html","404.html"]){
  const file=join(dest,path);
  if(!existsSync(file))continue;
  let source=readFileSync(file,"utf8");
  if(!source.includes("fw-foot") && (!source.includes("<footer") || path==="start-a-pocket.html")){
    const style='<style>.fw-foot{background:#101c31;color:#fff9e9;padding:2rem 5%;font:14px/1.7 system-ui,sans-serif;max-width:100%;margin:2rem 0 0}.fw-foot nav{display:flex;gap:10px 19px;flex-wrap:wrap;margin-top:1em}.fw-foot a{color:#ffda68;text-decoration:underline}@media print{.fw-foot{display:none}}</style>';
    const patched=source.includes("</footer>")?source.replace("</footer>",style+footer.replace("<footer ","<div ").replace("</footer>","</div>")+"</footer>"):source.replace(/<\/body>/i,style+footer+"</body>");
    writeFileSync(file,patched);
  }
}
console.log("Published static field routes to "+dest+": "+written.join(", "));

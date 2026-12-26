import {defaults,domains,people} from "../../public/fieldwork/model.mjs";
import {btn,night,slider} from "./guides.mjs";
const demoList=[["run-a-claim","Run a Claim","Test a measurement, try a bad signature and inspect the mint line by line."],["run-a-pocket","Run a Pocket","Give six neighbors ninety days. Check the work before it earns a mark."],["sealed-reading","The Sealed Reading","Step through an overnight leak and check the gallon arithmetic yourself."]];
const hf="https://huggingface.co";
export const demoCards=`<div class="cards">${demoList.map(([slug,name,intro],i)=>`<a href="/demo/${slug}/"><span class="num">0${i+1}</span><span><b>${name}</b><small>${intro}</small></span><span>↗</span></a>`).join("")}</div>`;
const input=(label,n,type="text")=>`<label>${label}<input name="${n}" type="${type}" value="${defaults[n]}" ${type==="number"?'step="any"':""}></label>`;
const sel=(label,n,items)=>`<label>${label}<select name="${n}">${items.map(([v,t])=>`<option value="${v}" ${v===defaults[n]?"selected":""}>${t}</option>`).join("")}</select></label>`;
const claim=`<section class="panel"><form id="claim" novalidate><h2>The claim</h2><div class="fields">${input("Claimant","who")}${input("Witness","witness")}</div>${input("The work, in one line","work")}
<div class="fields">${sel("Domain","domain",domains.map(d=>[d,d]))}${sel("Action class","rarity",[["1","Common · 1"],["1.5","Uncommon · 1.5"],["2","Rare · 2"]])}${sel("Repeats","repeat",[["1","First · 1"],["0.75","Second · 0.75"],["0.25","Many · 0.25"]])}</div>
<div class="fields">${input("Measure before","before","number")}${input("Measure after","after","number")}${sel("Better means","direction",[["down","The number goes down"],["up","The number goes up"]])}</div>
${input("The measure is","unit")}<div class="fields">${input("Effort, hours","effort","number")}${input("Time the loop stayed open, minutes","minutes","number")}</div>
<label class="check"><input name="sale" type="checkbox"> This claim closes in a sale at a till.</label>
<p class="note">A witness tick is a signature only. It cannot close a claim by itself. This demo requires a second signer. The readings decide the outcome.</p>
<div class="controls"><button type="submit" class="primary">Run this claim</button>${btn("honest","Restore example")}${btn("clear","Clear the form")}</div></form>
<div id="verdict" aria-live="polite"></div><div id="aging" hidden>${slider("age","Days since the seal",0,730,0)}<p id="keep" role="status"></p></div></section>
<section class="panel"><h2>Break this.</h2><div class="controls">${btn("empty","Blank measure")}${btn("flat","No movement")}${btn("self","Self-witness")}${btn("instant","Instant close")}</div><p>Try changing the elapsed time from five minutes to ninety. The last factor stays at 0.3. Waiting longer earns nothing extra.</p></section>
<section class="panel"><h2>Read the arithmetic.</h2><p>XP = R × F × ΔS × (w · E) × log(1/Tₛ)</p><p>Tₛ is the slam window. log(1/Tₛ) = λ · min(Δt, 300s), with λ = 0.001 per second. F means Frequency of Decay. Script ℱ means falsifiability.</p>
<p>This example maps improvement to ΔS by dividing by 100. The selected domain gets the effort hours. All other effort entries are zero. The eight demo weights in menu order are 0.8, 1, 0.7, 0.9, 1, 0.8, 0.9 and 0.6.</p>
<p>Standing after the seal follows a different clock. Multiply by 0.99<sup>days / 10</sup>. Half-life is about 1.9 years. XP is global, non-transferable and has no cash-out.</p></section>`;
const pocket=`<section class="panel"><h2>One street. Six neighbors.</h2><p>Each job names a test and two example award amounts. Assign someone, let them mark it done, then have a different neighbor check the measure. A failed check sends the job back. These are illustrative marks, separate from the mint calculator.</p>
<div class="controls">${btn("day","Next day")}${btn("week","Next week")}${btn("end","Run to day 90","primary")}${btn("reset","Start over")}</div>
<div id="dayCount" class="receipt" role="status"></div><h3>The job board</h3><div id="board"></div></section>
<section class="panel"><h2>The stacks</h2><p>XP is global. CT stays on this street. Each record ages separately here, with an illustrative idle clock starting when the job seals.</p><div id="stacks" class="stacks">${people.map(name=>`<div><h3>${name}</h3></div>`).join("")}</div><details><summary>Read the record</summary><ol id="log"></ol></details></section>`;
export const demos=[
 ["demo","Run it yourself","Three demos. No accounts. Try to make a claim pass when it shouldn’t.",`${demoCards}<section class="panel"><h2>Check a second implementation.</h2><p>The <a href="${hf}/spaces/00ranman/extropy-engine-demo">Hugging Face calculator</a> takes all eight effort inputs. Its <a href="${hf}/datasets/00ranman/extropy-contributions">ten published examples</a> use a reduced three-component vector. Compare like inputs when checking results.</p></section>`],
 ...demoList.map(([slug,t,d],i)=>["demo/"+slug,t,d,[claim,pocket,night()][i]])];

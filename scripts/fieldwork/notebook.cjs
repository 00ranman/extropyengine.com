// Uses the same isolated Playwright route as the other Hostinger pages.
const assert=require('node:assert/strict')
module.exports=async function testNotebook(page){
 const click=q=>page.locator(q).first().click()
 const enter=async id=>{
  await click('#pins [data-go="'+id+'"]')
  await page.waitForURL('**/#'+id)
 }
 const check=async(q,pattern)=>assert.match(await page.locator(q).first().innerText(),pattern)
 const reachable=async q=>assert.ok(await page.locator(q).evaluate(el=>{
   const {left,right,top,bottom}=el.getBoundingClientRect()
   return left>=0&&right<=innerWidth&&top>=0&&bottom<=innerHeight&&
     el.contains(document.elementFromPoint((left+right)/2,(top+bottom)/2))
 }),q+' out of view or covered at '+JSON.stringify(page.viewportSize()))
 const landing=async()=>{
  await page.goto('http://localhost/notebook/')
  await page.waitForSelector('.node[data-go=dag]',{state:'visible'})
  await check('.welcome',/Start at Your node and follow the arrows/i)
  for(const q of ['.first-step','#change button','#library','.tools [data-act=help]'])await reachable(q)
  const sizes=await page.locator('.node small').evaluateAll(nodes=>nodes.map(n=>parseFloat(getComputedStyle(n).fontSize)))
  assert.equal(sizes.length,13)
  assert.ok(Math.min(...sizes)>=10.9,'Category labels at '+JSON.stringify(page.viewportSize())+' measured '+Math.min(...sizes))
 }
 const gate=async()=>{
  await check('#output',/Preview.*0\.0040 XP/i)
  assert.ok(await page.locator('#lastVisit').isHidden())
  await reachable('[data-act=append]')
  await check('#crumbs .up b',/Engine map/i)
  assert.ok(await page.locator('#crumbs .up b').evaluate(n=>n.scrollWidth<=n.clientWidth+1),'Clipped Engine map breadcrumb')
 }
 const noOverflow=async()=>{
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&
     [...document.querySelectorAll('aside:not([hidden]), header')].every(n=>n.scrollWidth<=n.clientWidth+1)))
 }
 for(const width of [1280,390,320]){
  await page.setViewportSize({width,height:870})
  await landing()
  for(const selector of ['meta[property="og:image"]','meta[name="twitter:image"]'])
   assert.equal(await page.locator(selector).getAttribute('content'),'https://extropyengine.com/notebook/engine-map.png')
  assert.deepEqual(await page.evaluate(async()=>{
   const image=new Image()
   image.src='./engine-map.png'
   await image.decode()
   return [image.naturalWidth,image.naturalHeight]
  }),[1200,630])
  await noOverflow()
  await enter('signal')
  await check('aside h2',/SignalFlow/)
  await click('#crumbs .up')
  await enter('dag')
  assert.equal(await page.locator('.node').count(),7)
  await check('aside h2',/Causal DAG/)
  await gate()
  await noOverflow()
  await click('aside [data-gate=complete]')
  await check('#output',/0 XP/)
  assert.ok(await page.locator('[data-act=append]').isDisabled())
  await click('aside [data-gate=complete]')
  await page.locator('[data-sim=clicks]').press('ArrowLeft')
  await check('#output',/0\.0040 XP/)
  await click('[data-act=append]')
  await check('#lastVisit',/Recorded.*9\/10.*0\.0040 XP/)
  await check('#history',/9\/10/)
  await check('#output',/0\.0030 XP/)
  await click('[data-gate=copy]')
  await check('#output',/no new evidence/)
  await click('#change [data-go=world]')
  await enter('protocols')
  await enter('acknowledgment')
  await check('aside h2',/Acknowledgment/)
  await check('#output',/7 of 12 replied/)
  await click('aside [data-go=concert]')
  await click('[data-act=begin]')
  const tour=[['tempo','Tempo'],['acknowledgment','Acknowledgment'],['delay','Delay'],
   ['budget','Break-even'],['vote','Voting rules'],['evidence','Evidence']]
  for(const [id,title] of tour){
   await page.waitForURL('**/#'+id)
   assert.equal(await page.locator('aside h2').innerText(),title)
   await click('aside .primary.block')
  }
  await page.waitForURL('**/#concert')
  await click('#crumbs .up')
  await enter('music')
  await enter('tempo')
  await check('#output',/57\.8 min/)
  await page.locator('[data-param=bpm]').press('ArrowRight')
  await check('#output',/57\.43 min/)
  await noOverflow()
  await click('#library')
  await click('dialog [data-go=blank]')
  await click('[data-act=pen]')
  const rect=await page.locator('canvas').boundingBox()
  await page.mouse.move(rect.x+rect.width*.52,rect.y+rect.height*.45)
  await page.mouse.down()
  await page.mouse.move(rect.x+rect.width*.68,rect.y+rect.height*.62,{steps:5})
  await page.mouse.up()
  await click('[data-act=undo]');await click('[data-act=redo]')
  await click('[data-act=add]')
  await page.locator('canvas').click({position:{x:rect.width*.68,y:rect.height*.62}})
  await page.fill('#newtitle','My page '+width)
  await click('#newpage button')
  await page.fill('#body','Local test '+width)
  await click('[data-act=inside]')
  await page.locator('canvas').click({position:{x:120,y:85}})
  await page.fill('#newtitle','Inside')
  await click('#newpage button')
  await click('#crumbs .up')
  await page.reload()
  await page.waitForSelector('#body')
  assert.equal(await page.inputValue('#body'),'Local test '+width)
  await check('aside',/Inside/)
  await noOverflow()
  await page.evaluate(()=>localStorage.removeItem('extropy-notebook-1'))
  await page.goto('about:blank')
 }
 for(const [width,height] of [[844,390],[667,375],[390,844],[320,568]]){
  await page.setViewportSize({width,height})
  await landing()
  await noOverflow()
  await click('.maphead [data-go=reading]')
  await gate()
  await noOverflow()
  await page.goto('about:blank')
 }
 console.log('Notebook verified at 1280, 390 and 320 px, plus 844x390, 667x375, 390x844 and 320x568. Tour, lesson IDs, labels, navigation, PNG, DAG, preview, record, refusals, repeat, tempo, ink, undo, redo, nesting and reload.')
}

// Scene coordinates are always relative to a 3:2 sheet. Every inner sheet
// gets its own origin so deeper levels don't lose floating point precision.
import {home,atlas} from './atlas.mjs?v=d394903eaa85'
import {wires} from './engine.mjs?v=d394903eaa85'
import {eraseAt} from './book.mjs?v=d394903eaa85'
export const fresh=()=>({x:.5,y:.5,z:1})
export const compact=matchMedia('(max-width:760px),(max-height:510px)')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x))
export function createField(ui){
 const stage=document.querySelector('#stage'),canvas=document.querySelector('canvas'),outer=document.querySelector('#outer'),layer=document.querySelector('#pins')
 const ctx=canvas.getContext('2d'),cache=new Map(),pointers=new Map()
 let ratio=1.5,width=1,height=1,bw=1,scale=1,cam=fresh(),moving=false,gesture,stroke,pan,freeze=0,eraser=false,tempInk
 const pos=({x,y},c=cam)=>[width/2+(x-c.x)*bw*c.z,height/2+(y-c.y)*bw*c.z/ratio]
 const coord=([x,y])=>[cam.x+(x-width/2)/(bw*cam.z),cam.y+(y-height/2)*ratio/(bw*cam.z)]
 const page=()=>ui.page(),pins=()=>ui.pins()
 function sheet(name){
  if(!cache.has(name)){
   const im=new Image()
   im.onload=()=>paint()
   im.onerror=()=>{ui.tell('Illustration unavailable. The links and experiments still work.');paint()}
   cache.set(name,im);im.src='./'+name+'.webp'
  }
  return cache.get(name)
 }
 function resize(){
  width=canvas.clientWidth||1;height=canvas.clientHeight||1
  scale=Math.min(2,devicePixelRatio||1)
  canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale)
  ctx.setTransform(scale,0,0,scale,0,0)
  const board=ui.layout()
  ratio=board?board.w/board.h:1.5
  // Let the two phone columns use spare width on short screens. The pins,
  // wires and ink share the same normalized coordinates in both directions.
  if(board?.narrow)ratio=clamp((width-4)/Math.max(1,height-4),ratio,ratio*1.65)
  const room=compact.matches?4:page().lab||page().id==='concert'?105:132
  bw=Math.max(75,Math.min(width-room,(height-(compact.matches?4:65))*ratio))
  if(board&&!compact.matches)bw=Math.min(bw,1340)
  paint()
 }
 function image(p,c){
  if(!p.art)return
  const [name,count,idx]=p.art,im=sheet(name)
  if(!im.naturalWidth)return
  const sw=im.naturalWidth/count,sh=im.naturalHeight/count
  const [x,y]=pos({x:0,y:0},c),w=bw*c.z,h=w/ratio
  const crop=count===1?1:count===2?7:4
  ctx.drawImage(im,sw*(idx%count)+crop,sh*Math.floor(idx/count)+crop,sw-2*crop,sh-2*crop,x,y,w,h)
  // Feather the original painted edges into the surrounding paper.
  ctx.save()
  ctx.globalCompositeOperation='destination-out'
  const fade=p.id===home?.045:.08
  for(const g of [ctx.createLinearGradient(x,0,x+w,0),ctx.createLinearGradient(0,y,0,y+h)]){
   for(const [a,b] of [[0,1],[fade,0],[1-fade,0],[1,1]])g.addColorStop(a,'rgba(0,0,0,'+b+')')
   ctx.fillStyle=g;ctx.fillRect(x-1,y-1,w+2,h+2)
  }
  ctx.restore()
 }
 function ink(s,c){
  const points=s.points
  ctx.lineWidth=Math.max(.45,s.width*bw*c.z)
  ctx.lineJoin=ctx.lineCap='round';ctx.strokeStyle=ctx.fillStyle=s.color
  ctx.beginPath()
  for(let i=0;i<points.length;i++){
   const [x,y]=pos({x:points[i][0],y:points[i][1]},c)
   if(i===0){ctx.moveTo(x,y);if(points.length===1){ctx.arc(x,y,ctx.lineWidth/2,0,Math.PI*2);ctx.fill();return}}
   else ctx.lineTo(x,y)
  }
  ctx.stroke()
 }
 function draw(p,c){
  const board=ui.layout()
  if(board&&page()===p){
   const [x,y]=pos({x:0,y:0},c),u=bw*c.z/board.w
   ctx.save();ctx.translate(x,y);ctx.scale(u,bw*c.z/(ratio*board.h));wires(ctx,board,p.id,ui.model());ctx.restore()
  }else image(p,c)
  for(const s of ui.strokes(p.id))ink(s,c)
  if(stroke&&p===page())ink(stroke,c)
 }
 function paint(){
  ctx.clearRect(0,0,width,height)
  const p=page()
  draw(p,cam)
  document.querySelector('#loading').hidden=!p.art||sheet(p.art[0]).complete
  const board=ui.layout()
  if(board){
   const unit=bw*cam.z/board.w,vertical=bw*cam.z/(ratio*board.h)
   layer.style.setProperty('--unit',unit+'px')
   layer.style.setProperty('--unit-y',vertical+'px')
   outer.classList.toggle('tight',Math.min(unit,vertical)<.48)
  }
  const small=bw*cam.z<645
  outer.classList.toggle('compact',small)
  document.querySelector('#percent').textContent=Math.round(cam.z*100)+'%'
  for(const el of layer.children){
   const [x,y]=pos({x:+el.dataset.x,y:+el.dataset.y})
   el.style.left=x+'px';el.style.top=y+'px'
   el.hidden=x<0||x>width||y<0||y>height
  }
 }
 // Expand the selected detail as an iris. The destination keeps its own
 // scale for both the illustration and any ink added by the reader.
 function dive(point,to,done,reverse=false){
  if(moving)return
  if(!point||reduced.matches){done();return}
  const dest=ui.get(to)
  if(dest?.art)sheet(dest.art[0])
  const start=performance.now(),original={...cam},surface=page()
  moving=true;layer.style.visibility='hidden'
  const wide=reverse?dest:surface,detail=reverse?surface:dest
  const begin=reverse?fresh():original
  function frame(now){
   let t=clamp((now-start)/560,0,1)
   const f=(1-Math.cos(Math.PI*(reverse?1-t:t)))/2
   const c={x:begin.x+(point.x-begin.x)*f,y:begin.y+(point.y-begin.y)*f,z:begin.z*(1+f*2.7)}
   const [x,y]=pos(point,c)
   ctx.clearRect(0,0,width,height)
   draw(wide,c)
   const r=Math.max(0,(f-.13)/.87)
   if(r){
    ctx.save();ctx.beginPath();ctx.arc(x,y,Math.hypot(width,height)*.7*r,0,Math.PI*2);ctx.clip()
    ctx.fillStyle='#fbf5e5';ctx.fillRect(0,0,width,height)
    draw(detail,{x:.5,y:.5,z:.25+.75*r});ctx.restore()
   }
   if(t<1)requestAnimationFrame(frame)
   else{moving=false;layer.style.visibility='';done()}
  }
  requestAnimationFrame(frame)
 }
 function zoom(f,x=width/2,y=height/2,enter=true){
  if(moving||stroke||eraser)return
  const z=cam.z*f, [a,b]=coord([x,y])
  if(enter&&ui.mode()==='hand'&&performance.now()>freeze){
   if(z<.69&&page().parent&&cam.z>=.62){ui.go(page().parent);return}
   const target=near(a,b,ui.layout()?.09:.118)
   if(f>1&&z>2.08&&target&&target.id!==page().id){ui.go(target.id);return}
  }
  cam.z=clamp(z,.01,8192)
  cam.x=a-(x-width/2)/(bw*cam.z);cam.y=b-(y-height/2)*ratio/(bw*cam.z)
  if(z>8192)ui.tell('Use Add a page to keep going inside this detail.')
  paint()
 }
 function near(a,b,reach){
  let match
  for(const p of pins()){
   const dy=(b-p.y)/ratio
   const dist=Math.hypot(a-p.x,dy)
   if(dist<reach&&(!p.private||dist*bw*cam.z<55)){
    match=p;reach=dist
   }
  }
  return match
 }
 function fit(all=false){
  cam=fresh()
  if(all){
   let a=0,b=0,c=1,d=1
   function add(x,y){a=Math.min(x,a);b=Math.min(y,b);c=Math.max(x,c);d=Math.max(y,d)}
   for(const s of ui.strokes(page().id))for(const p of s.points)add(...p)
   for(const p of pins())add(p.x,p.y)
   cam={x:(a+c)/2,y:(b+d)/2,z:Math.min(1/(c-a),1/(d-b))*.94}
  }
  paint()
 }
 const local=e=>{const rc=canvas.getBoundingClientRect();return [e.clientX-rc.left,e.clientY-rc.top]}
 const between=()=>{
  const [[a,b],[c,d]]=[...pointers.values()]
  return [(a+c)/2,(b+d)/2,Math.hypot(c-a,d-b)||1]
 }
 const shift=(x,y)=>{cam.x-=x/(bw*cam.z);cam.y-=y*ratio/(bw*cam.z)}
 function erase(point){
  const list=ui.strokes(page().id)
  if(eraseAt(list,...point,12/(bw*cam.z))){eraser=true;paint()}
 }
 function finish(){
  if(stroke){ui.strokes(page().id,true).push(stroke);stroke=null;ui.commitInk(tempInk)}
  if(eraser){eraser=false;ui.commitInk(tempInk)}
  tempInk=null;paint()
 }
 stage.addEventListener('pointerdown',e=>{
  if(moving||e.button>0)return
  const capture=e.target.closest('button')||canvas;capture.setPointerCapture(e.pointerId)
  const pt=local(e);pointers.set(e.pointerId,pt)
  if(pointers.size>1){
   if(eraser)ui.restoreInk(tempInk)
   eraser=false;stroke=null;pan=null;gesture=between();paint();return
  }
  const point=coord(pt)
  if(['pen','eraser'].includes(ui.mode()))tempInk=ui.strokes(page().id).slice()
  if(ui.mode()==='pen')stroke={color:ui.color(),width:ui.thickness()/(bw*cam.z),points:[point]}
  else if(ui.mode()==='eraser')erase(point)
  else pan={start:pt,moved:false,pin:capture!==canvas}
  paint()
 })
 stage.addEventListener('pointermove',e=>{
  if(moving)return
  if(!pointers.has(e.pointerId)){
   if(ui.mode()==='hand')canvas.style.cursor=near(...coord(local(e)),.115)?'zoom-in':'grab'
   else canvas.style.cursor='crosshair'
   return
  }
  const old=pointers.get(e.pointerId),pt=local(e);pointers.set(e.pointerId,pt)
  if(gesture&&pointers.size>1){
   const [x,y,d]=between()
   shift(x-gesture[0],y-gesture[1]);zoom(d/gesture[2],x,y);gesture=[x,y,d]
  }else if(stroke){
   stroke.points.push(coord(pt));paint()
  }else if(ui.mode()==='eraser'&&tempInk)erase(coord(pt))
  else if(pan){
   if(Math.hypot(pt[0]-pan.start[0],pt[1]-pan.start[1])>4)pan.moved=true
   if(pan.moved){shift(pt[0]-old[0],pt[1]-old[1]);paint()}
  }
 })
 function release(e){
  if(!pointers.has(e.pointerId))return
  pointers.delete(e.pointerId)
  if(pointers.size)return
  const click=!gesture&&pan&&!pan.pin&&!pan.moved&&e.type==='pointerup'
  if(gesture||pan?.moved)blockPin=performance.now()+280
  gesture=null;pan=null
  finish()
  if(!click||moving)return
  const [x,y]=coord(local(e)),target=near(x,y,.115)
  if(ui.mode()==='add'||ui.mode()==='move')ui.add(x,y)
  else if(target)ui.go(target.id)
 }
 let blockPin=0
 stage.addEventListener('click',e=>{if(e.detail&&performance.now()<blockPin)e.stopPropagation()},true)
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(ev,release)
 canvas.addEventListener('dblclick',e=>{if(!moving&&ui.mode()==='hand')zoom(1.8,...local(e))})
 document.querySelector('#stage').addEventListener('wheel',e=>{
  e.preventDefault()
  if(performance.now()<freeze||moving)return
  zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?18:1)*(e.ctrlKey?.01:.0019),-.53,.53)),...local(e))
 },{passive:false})
 new ResizeObserver(resize).observe(canvas)
 return {paint,fit,dive,zoom,busy:()=>moving,focus:()=>({...cam}),show(c){
  cam=c||fresh();gesture=pan=stroke=null;pointers.clear();eraser=false;freeze=performance.now()+260;resize()
 },move(x,y){shift(x,y);paint()}}
}

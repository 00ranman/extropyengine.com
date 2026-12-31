import {atlas, defaults, normalize} from './atlas.mjs?v=d394903eaa85'

export const blank='blank'
export const bookPage={id:blank,title:'Blank notebook'}
export const colors=['#133f38','#b43421','#164e94','#bb6a04','#4e2966']
export const key='extropy-notebook-1'
export const empty=()=>({version:1,pages:{},ink:{},values:defaults()})
export const publicPage=id=>Object.hasOwn(atlas,id)
export const validId=id=>typeof id==='string'&&/^n[a-z0-9-]{6,64}$/.test(id)
function ensure(condition){if(!condition)throw Error('Invalid notebook file')}
export function parseFile(text){
 const inp=JSON.parse(text),data=empty()
 ensure(inp?.version===1&&inp.pages&&inp.ink&&inp.values)
 data.values=normalize(Object.fromEntries(Object.keys(defaults()).map(k=>[k,inp.values[k]])))
 const exists=id=>typeof id==='string'&&(publicPage(id)||id===blank||validId(id)&&Object.hasOwn(inp.pages,id))
 const coord=n=>Number.isFinite(n)&&Math.abs(n)<=1e5
 for(const [id,p] of Object.entries(inp.pages)){
  ensure(validId(id)&&exists(p.parent)&&coord(p.x)&&coord(p.y)&&typeof p.title==='string'&&p.title.length<=90&&typeof p.body==='string'&&p.body.length<=30000)
  ensure(Array.isArray(p.links)&&p.links.every(exists))
  data.pages[id]={id,title:p.title,body:p.body,x:p.x,y:p.y,parent:p.parent,links:[...new Set(p.links)]}
 }
 // Every nested page has to lead back to a real root, even in an imported file.
 const checked=new Set()
 for(let id of Object.keys(data.pages)){
  const seen=new Set()
  while(validId(id)&&!checked.has(id)){
   ensure(!seen.has(id));seen.add(id);id=data.pages[id].parent
  }
  for(const entry of seen)checked.add(entry)
 }
 for(const [id,strokes] of Object.entries(inp.ink)){
  ensure(exists(id)&&Array.isArray(strokes))
  data.ink[id]=strokes.map(({color,width,points})=>{
   ensure(colors.includes(color)&&Number.isFinite(width)&&width>0&&width<500&&Array.isArray(points)&&points.length&&points.every(p=>Array.isArray(p)&&p.length===2&&p.every(coord)))
   return {color,width,points}
  })
 }
 return data
}
export function eraseAt(strokes,x,y,margin){
 for(let j=strokes.length-1;j>=0;j--){
  const {points,width}=strokes[j]
  for(let i=0;i<points.length;i++){
   const [u,v]=points[i],next=points[i+1]||points[i],dx=next[0]-u,dy=next[1]-v
   const t=Math.max(0,Math.min(1,((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy||1)))
   if(Math.hypot(x-u-t*dx,y-v-t*dy)<=margin+width/2){strokes.splice(j,1);return true}
  }
 }
 return false
}
export function removeTree(data,id){
 const remove=new Set([id]),branches=new Map()
 for(const page of Object.values(data.pages)){
  if(!branches.has(page.parent))branches.set(page.parent,[])
  branches.get(page.parent).push(page.id)
 }
 for(const k of remove){
  for(const child of branches.get(k)||[])remove.add(child)
  delete data.ink[k];delete data.pages[k]
 }
 for(const page of Object.values(data.pages))page.links=page.links.filter(k=>!remove.has(k))
}
export function makeId(){
 return 'n'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2))
}

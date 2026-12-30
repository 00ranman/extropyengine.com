// Dimensionless optical response. Sample and detector compress intensity identically.
export const C=3
export const H=(x,a=C)=>x/(1+a*x)
export const F=(x,t)=>t*x/(1+C*(1-t)*x)
export function pair(x,t,u,inside,tricky){
  // A: compressing sample, linear detector. B: clear sample, compressing detector.
  const a=inside?H(x)*t*u:H(x*t*u)
  const filtered=tricky?F(F(x,t),u):x*t*u
  return [a,H(filtered)]
}
export function divided(x,share){
 const a=share*C
 return [H(x), H(H(x,a),C-a)]
}
export const pulse=(n=192)=>Array.from({length:n},(_,j)=>{
  const x=j/(n-1),g=(m,b)=>Math.exp(-(((x-m)/b)**2))
  return .027+.19*g(.165,.067)+.58*g(.307,.055)+.97*g(.457,.057)+.39*g(.566,.036)+.69*g(.686,.05)+.25*g(.81,.048)+.02*Math.sin(22*x)**2
}).map(v=>Math.min(1,v))
export function waveform(shape,n=192){
  if(shape==='pulse')return pulse(n)
  const pts=Array.from({length:18},()=>.02+.95*Math.random())
  return Array.from({length:n},(_,j)=>{
    const x=j/(n-1)
    if(shape==='sine')return .51-.47*Math.cos(8*Math.PI*x)
    const a=x*(pts.length-1),i=Math.min(pts.length-2,Math.floor(a)),t=(1-Math.cos(Math.PI*(a-i)))/2
    return pts[i]*(1-t)+pts[i+1]*t
  })
}
export const tol=1e-12
export const clean=x=>Math.abs(x)<tol?0:x
export function run(values,settings){
 const {t,u,inside,tricky}=settings
 const waveA=[],waveB=[]
 let gap=0,peak=0,index=0
 values.forEach((x,i)=>{
  const [a,b]=settings.share==null?pair(x,t,u,inside,tricky):divided(x,settings.share)
  if(x>peak){peak=x;index=i}
  waveA.push(a);waveB.push(b);gap=Math.max(gap,Math.abs(a-b))
 })
 return {waveA,waveB,peak,index,gap:clean(gap),a:waveA[index],b:waveB[index]}
}
// One million distinct source levels. For the stack test, sweep 1000 sources × 1000 dial pairs.
export function probeChunk(start,end,stack){
 let max=0,swaps=0,merged=0
 for(let i=start;i<end;i++){
  if(stack){
   const x=(i%1000+1)/1000,j=Math.floor(i/1000),t=(j+.5)/1000,u=((347*j+49)%1000+.5)/1000
   const ab=F(F(x,t),u)
   max=Math.max(max,Math.abs(H(x)*t*u-H(ab)))
   swaps=Math.max(swaps,Math.abs(ab-F(F(x,u),t)))
   merged=Math.max(merged,Math.abs(ab-F(x,t*u)))
  } else {
   const x=(i+1)/1e6
   const a=H(x,3), b=H(H(x,0),3)
   max=Math.max(max,Math.abs(a-b))
  }
 }
 return {max,swaps,merged}
}

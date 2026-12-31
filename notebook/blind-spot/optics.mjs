// Optical bench illustration. The oscilloscope and peak values use the actual model output.
const TAU=Math.PI*2
const cA=[103,248,233],cB=[255,169,96]
const rgba=(c,a)=>'rgba('+c.join(',')+','+a+')'
const arc=(ctx,x,y,rx,ry,fill,edge,w=1)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);if(fill){ctx.fillStyle=fill;ctx.fill()}if(edge){ctx.strokeStyle=edge;ctx.lineWidth=w;ctx.stroke()}}
const stroke=(ctx,x,y,u,v,col,w=1)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()}
const ramp=(c,x,y,u,v,colors)=>{let g=c.createLinearGradient(x,y,u,v);colors.forEach((k,i)=>Array.isArray(k)?g.addColorStop(k[0],k[1]):g.addColorStop(i/(colors.length-1),k));return g}
function bloom(c,x,y,rx,ry,t,a){
 c.save();c.translate(x,y);c.scale(rx,ry)
 const g=c.createRadialGradient(0,0,0,0,0,1)
 ;[[0,a],[.1,a*.8],[.28,a*.41],[.54,a*.15],[1,0]].forEach(([p,v])=>g.addColorStop(p,rgba(t,v)))
 c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function setup(canvas){
 const r=canvas.getBoundingClientRect(),ratio=Math.min(2.25,window.devicePixelRatio||1)
 const w=Math.max(1,Math.round(r.width*ratio)),h=Math.max(1,Math.round(r.height*ratio))
 if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
 const c=canvas.getContext('2d')
 c.setTransform(ratio,0,0,ratio,0,0)
 c.clearRect(0,0,r.width,r.height)
 return [c,r.width,r.height]
}
function barrel(c,x1,x2,r,pal,skin,glint=true){
 const face=skin?['#101824','#41505f','#7b8897','#cedae6','#77899a','#405164','#2a394c','#131e2e','#0d1621','#394655','#1d2939']:['#03070b','#1c2c3a','#3c4a5b','#647183','#24303e','#1b2631','#141c28','#080d15','#070d16','#18222e','#0a111c']
 const paint=ramp(c,0,-r,0,r,face)
 arc(c,x1,0,r*.33,r,paint,'#050a11')
 c.fillStyle=paint;c.fillRect(x1,-r,x2-x1,2*r)
 arc(c,x2,0,r*.33,r,skin?'#273444':'#0d141f','#516171',1.1)
 if(glint)arc(c,x2-.75,0,r*.33,r,null,ramp(c,0,-r,0,r,['#9fadb4',rgba(pal,.47),'#0f1620','#526475']),1.2)
}
function unit(c,x,y,flip,pal){
 c.save();c.translate(x,y);if(flip)c.scale(-1,1)
 barrel(c,3,32,30,pal,0);barrel(c,11,23,31,pal,1);barrel(c,26,38,31,pal,0)
 barrel(c,35,91,40,pal,0)
 for(let i=35;i<89;i+=4.2){
  arc(c,i,0,13,40,null,'#0007',2.1);arc(c,i+1,0,13,40,null,'#becfe550',.9)
 }
 barrel(c,90,111,41,pal,1)
 barrel(c,104,109,41.5,pal,0,false)
 arc(c,107,0,13.5,41,null,rgba(pal,.92),3.2)
 barrel(c,111,127,37,pal,0)
 if(flip){barrel(c,125,143,42,pal,1);barrel(c,142,149,44,pal,0)}
 else{barrel(c,123,138,31,pal,1);barrel(c,138,148,28,pal,0)}
 const R=flip?39:24
 arc(c,149,0,R*.34,R,'#101925','#566675',1.5);arc(c,150,0,R*.29,R*.9,'#030711','#111e2b',3)
 arc(c,151,0,R*.21,R*.75,ramp(c,151,-R,151,R,[rgba(pal,.3),'#0d1622',rgba(pal,.24)]),rgba(pal,.62),1.2)
 if(flip) for(let i=-2;i<=2;i++)stroke(c,144,7*i,157,7*i,rgba(pal,.57),1)
 c.globalCompositeOperation='lighter';bloom(c,154,0,45,60,pal,.37);bloom(c,156,0,20,33,pal,.72)
 arc(c,157,0,4,flip?11:7,'#f6fff8')
 c.restore()
}
function lens(c,x,y,pal,compression){
 c.save();c.translate(x,y)
 const W=24,H=56
 const gloss=ramp(c,-18,-44,30,47,[[0,'#cfe6fa90'],[.1,'#a4d6f32b'],[.34,rgba(pal,.32)],[.52,'#050c22b3'],[.78,rgba(pal,.15)],[1,'#a1c9d1bb']])
 const bevel=ramp(c,-28,-15,35,0,['#223d4c','#aaddef','#324254','#111a23','#768f9f'])
 arc(c,-9,0,W,H,'#0a1424',bevel,2.2)
 for(let p=-7;p<=6;p+=1.5)arc(c,p,0,W,H,'#07172a22',rgba(pal,.175),1.3)
 arc(c,7,0,W,H,gloss,bevel,2.2);arc(c,7,0,W-3,H-3,null,rgba(pal,.40),1.1)
 c.beginPath();c.ellipse(6,0,20,51,0,3.32,4.7);c.lineWidth=3.2;c.strokeStyle='#effffeab';c.stroke()
 c.beginPath();c.ellipse(8,0,20,52,0,.5,1.46);c.lineWidth=1.7;c.strokeStyle='#effffeab';c.stroke()
 c.globalCompositeOperation='lighter'
 bloom(c,-7,0,39,55,pal,compression?.54:.29);bloom(c,4,0,15,51,pal,.27)
 c.restore()
}
function plate(c,x,y,tint,t,fake){
 c.save();c.translate(x,y);c.transform(1,.32,0,1,0,0)
 const pad=ramp(c,-14,-50,12,50,['#94b2cb','#3a4a59','#10161e','#526d83'])
 c.fillStyle=pad;c.fillRect(-15,-48,30,96);c.fillStyle='#050c14';c.fillRect(-12,-45,24,90)
 c.fillStyle=rgba(tint,.1+t*.37);c.fillRect(-10,-43,20,86)
 stroke(c,-11,-45,-11,44,'#e0eaff90',1.4);stroke(c,9,-43,9,43,'#faffff8a',.8)
 c.restore();c.save();c.globalCompositeOperation='lighter';bloom(c,x,0+y,18,41,tint,.4)
 if(fake){bloom(c,x,0+y,8,42,tint,.19)}
 c.restore()
}
function beam(c,start,end,y,tint,bright){
 if(bright<=0||end<=start)return
 c.save();c.translate(start,y);let L=end-start
 c.globalCompositeOperation='lighter'
 for(let k=0;k<3;k++){
  const n=[27,10,3][k],a=[.066,.16,.42][k]*bright
  c.fillStyle=ramp(c,0,-n,0,n,[rgba(tint,0),rgba(tint,a),rgba(tint,0)])
  c.fillRect(0,-n,L,n*2)
 }
 stroke(c,0,0,L,0,rgba(tint,.92*bright),2.5)
 stroke(c,0,0,L,0,rgba([233,253,255],Math.min(1,bright*.92)),1.1)
 c.restore()
}
const dust=Array.from({length:280},(_,i)=>[(Math.sin(i*169.73)+1)*.5,Math.sin(i*373.52+.123)*Math.cos(i*1331.91),Math.sin(i*14.9)**2])
function flare(c,x,y,tint,a){
 if(a<.015)return
 c.save();c.globalCompositeOperation='lighter';bloom(c,x,y,78,12,tint,.9*a);bloom(c,x,y,39,39,tint,.48*a);bloom(c,x,y,5,32,tint,.4*a);arc(c,x,y,4*a,3*a,'white');c.restore()
}
function bench(el,{drawPlates,inside,t,u,tricky,two,share},mix,input){
 const [c,w,h]=setup(el)
 c.save();c.scale(w/900,h/369)
 c.fillStyle=ramp(c,0,0,0,369,['#0c131e','#080f18','#080e17','#0a101a']);c.fillRect(0,0,900,369)
 for(let i=12;i<900;i+=15)for(let j=13;j<369;j+=15){c.fillStyle='#738caa2e';c.fillRect(i,j,1.2,1.2)}
 for(let i=0;i<2;i++){
  let y=i?280.44:132.84,col=i?cB:cA
  bloom(c,458,y,510,93,col,.075)
  stroke(c,78,y+62,850,y+62,'#41516b38')
  for(let m=100;m<=830;m+=10)stroke(c,m,y+62,m,y+(m%50===0?54:59),'#73849848',1.3)
  unit(c,90,y,false,col);unit(c,847,y,true,col)
  const f=drawPlates?mix:-1,midX=332+(605-332)*f
  const gates=drawPlates?(two?[[midX-28,t],[midX+28,u]]:[[midX,t]]):[]
  lens(c,468,y,col,i===0||share>.5)
  for(const [x,a] of gates)plate(c,x,y,col,a,i&&tricky)
  let v=1,prev=246
  const parts=[...gates,[468,-1],[690,-2]].sort((a,b)=>a[0]-b[0])
  for(const [x,a] of parts){
    beam(c,prev,x,y,col,Math.sqrt(v)*(.82+.18*input))
    flare(c,x,y,col,(a===-1?.72:a===-2?1:.39)*Math.sqrt(v))
    if(a===-1)v=v/(1+3*(i?(share||0):1)*v)
    if(a>=0)v=i&&tricky?a*v/(1+3*(1-a)*v):a*v
    prev=x
  }
  flare(c,246,y,col,.78)
  for(const [pos,offset,str] of dust){
   const x=241+pos*453
   if(gates.some(([at,trans])=>x>at&&trans===0))continue
   c.fillStyle=rgba(col,.04+.29*str);c.fillRect(x,y+offset*47,str*1.8+.2,str*1.8+.2)
  }
 }
 c.restore()
}
function path(c,s,x,y,w,h){
 c.beginPath()
 for(let i=0;i<s.length;i++){
 const a=x+i*w/(s.length-1),b=y+(1-s[i])*h
 if(i)c.lineTo(a,b);else c.moveTo(a,b)
 }
}
function wave(el,s,head){
 const [c,w,h]=setup(el),pad=9
 for(let m=1;m<28;m++){const major=m%4===0;stroke(c,w*m/28,0,w*m/28,h,major?'#8b9ab82c':'#778aa017',1)}
 for(let m=1;m<8;m++)stroke(c,0,h*m/8,w,h*m/8,m===4?'#9faec733':'#8b9ab81b')
 path(c,s,0,pad,w,h-pad*2)
 c.lineTo(w,h);c.lineTo(0,h);c.closePath()
 c.fillStyle=ramp(c,0,0,0,h,['#d6e6ff4f','#7a9ed02e','#455b820a']);c.fill()
 path(c,s,0,pad,w,h-pad*2)
 c.shadowBlur=9;c.shadowColor='#b8d6fc';c.lineWidth=2;c.strokeStyle='#e5f0ff';c.lineJoin='round';c.stroke();c.shadowBlur=0
 const v=pad+(1-s[Math.round(head*(s.length-1))])*(h-2*pad)
 stroke(c,head*w,0,head*w,h,'#d4eca282');arc(c,head*w,v,4.1,4.1,'#e1ff9e','#272c1e')
}
function spark(el,data,tint){
 const [c,w,h]=setup(el),v=data.map(y=>4*y)
 path(c,v,0,4,w,h-7)
 c.strokeStyle=rgba(tint,1);c.lineWidth=1.8;c.lineJoin='round';c.stroke();c.lineTo(w,h);c.lineTo(0,h);c.fillStyle=ramp(c,0,0,0,h,[rgba(tint,.23),rgba(tint,.015)]);c.fill()
}
export function view(el){
 let data,st,current=0,dirty=true,last=-100,head=.45,transition=0,origin=0
 const rm=window.matchMedia('(prefers-reduced-motion: reduce)')
 function draw(tm){
  if(!data||!st)return
  let mix=+st.inside
  if(!rm.matches&&current!==mix&&tm<transition+300){
    let r=Math.min(1,Math.max(0,(tm-transition)/300));current=origin+(mix-origin)*(1-(1-r)**3);dirty=true
  }else if(current!==mix){current=mix;dirty=true}
  if(dirty){
   bench(el.rig,st,current,data.peak)
   spark(el.la,data.waveA,cA);spark(el.lb,data.waveB,cB)
  }
  if((!rm.matches&&tm-last>32)||dirty){
   last=tm;head=rm.matches?data.index/(data.waveA.length-1):(tm/5500+.22)%1
   wave(el.wave,st.values,head)
  }
  dirty=false
 }
 function loop(t){draw(t);requestAnimationFrame(loop)}
 new ResizeObserver(()=>dirty=true).observe(el.rig)
 requestAnimationFrame(loop)
 return (r,s)=>{if(st&&st.inside!==s.inside){transition=performance.now();origin=current}data=r;st=s;dirty=true}
}
export function dataPlot(el,data,index){
 const [c,w,h]=setup(el),y=v=>h-10-(v-1)*(h-26)/1.6,x=i=>12+(w-24)*i/(data.length-1)
 c.setLineDash([4,4]);stroke(c,12,y(2),w-12,y(2),'#8e99ad');c.setLineDash([])
 c.font='13px Mono,monospace';c.fillStyle='#aeb7d0';c.fillText('2',12,y(2)-6)
 c.beginPath();data.forEach((v,i)=>{if(i===0)c.moveTo(x(i),y(v[3]));else c.lineTo(x(i),y(v[3]))});c.strokeStyle='#6befe4';c.lineWidth=2;c.stroke()
 stroke(c,x(index),6,x(index),h-5,'#ffb077');arc(c,x(index),y(data[index][3]),4,4,'#ffb077','#fff')
}

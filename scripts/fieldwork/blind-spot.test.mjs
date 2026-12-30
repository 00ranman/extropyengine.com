import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { F, waveform, pair, run, probeChunk, tol } from '../../public/notebook/blind-spot/model.mjs'
import { timing } from '../../public/notebook/blind-spot/timing.mjs'

test('matched filters commute, combine and conceal the difference only in the expected slot', () => {
  for(let i=0;i<=100;i++)for(let j=0;j<=100;j++)for(let k=0;k<=10;k++){
    const x=i/100, t=j/100, u=k/10
    const linear=pair(x,t,u,true,false), inside=pair(x,t,u,true,true), outside=pair(x,t,u,false,true)
    assert.ok(Math.abs(inside[0]-inside[1])<tol)
    assert.ok(Math.abs(F(F(x,t),u)-F(x,t*u))<tol)
    assert.ok(Math.abs(F(F(x,t),u)-F(F(x,u),t))<tol)
    assert.ok(Math.abs(outside[1]-linear[0])<tol)
    assert.ok(Math.abs(outside[0]-linear[1])<tol)
    if(x>0 && t*u>0 && t*u<1)assert.ok(linear[1]>linear[0] && outside[0]>outside[1])
  }
  const e=run([1,.4],{inside:false,tricky:true,t:.5,u:.5})
  assert.equal(e.a,1/7)
  assert.equal(e.b,1/16)
})

test('both million-probe runs match to the displayed tolerance', () => {
  for(const stack of [true,false]){
    const errors=probeChunk(0,1000000,stack)
    assert.ok(Object.values(errors).every(v=>v<tol))
  }
})

test('each waveform keeps the same final readings at all 1001 internal positions', () => {
  for(const shape of ['sine','random','pulse']){
    const signal=waveform(shape)
    assert.ok(signal.every(x=>x>=0 && x<=1))
    for(let i=0;i<=1000;i++)assert.equal(run(signal,{share:i/1000}).gap,0)
  }
})

test('all 201 timing positions match the downloadable data, including the original window', () => {
  const csv=readFileSync(new URL('../../public/notebook/blind-spot/timing.csv',import.meta.url),'utf8')
  const rows=csv.trim().split('\n').slice(1).map(line=>line.split(',').slice(0,4).map(Number))
  assert.equal(timing.length,201)
  assert.deepEqual(timing,rows)
  assert.deepEqual(timing[100].slice(0,3),[0,245,196])
  assert.equal(timing[100][3].toFixed(3),'2.422')
})

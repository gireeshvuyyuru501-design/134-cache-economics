const score=require('./engine.js'), assert=require('node:assert/strict')
const s={},normal=[1000,940,.02],stress=[1000,600,.02]
assert.ok(score(normal,s)[2]<=3)
const result=score(stress)[2]
assert.ok(Math.abs(result-6)<0.02,String(result))
assert.throws(()=>score([]))
assert.throws(()=>score(normal.map(()=>NaN)))
for(let i=0;i<4;i++)assert.ok(score(stress,s).every(x=>x===null||Number.isFinite(x)))

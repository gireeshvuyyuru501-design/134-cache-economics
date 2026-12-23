const fs=require('fs'),assert=require('assert'),nodes={},doc={getElementById:id=>nodes[id]??={},querySelectorAll:()=>fs.readFileSync('sample.csv','utf8').split('\n')[1].split(',').map(x=>({valueAsNumber:+x}))}
let tick
const code=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function('document','score','setInterval','clearInterval',code)(doc,require('./engine.js'),fn=>{tick=fn;return 1},()=>{})
assert.equal(nodes.count.textContent,'40 RETAINED')
nodes.shock.onclick()
assert.match(nodes.message.textContent,/Review/)
nodes.reset.onclick()
nodes.entry.onsubmit({preventDefault(){}})
assert.equal(nodes.count.textContent,'1 RETAINED')
nodes.file.onchange({target:{files:[{text:async()=>fs.readFileSync('sample.csv','utf8')}]}}).then(()=>{
assert.equal(nodes.count.textContent,'12 RETAINED')
nodes.run.onclick()
for(let i=0;i<100;i++)tick()
nodes.run.onclick()
assert.equal(nodes.count.textContent,'112 RETAINED')
})

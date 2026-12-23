// Cache Economics — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  if(b>a)throw Error('Hits exceed requests');
  return [a?100*b/a:null,b*c,Math.max(0,.9*a-b)*c]
}
if(typeof module!=='undefined')module.exports=score

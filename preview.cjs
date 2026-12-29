// Run from the site directory with Node. Only the explicit website assets are embedded.
const fs = require('node:fs');
const read = file => fs.readFileSync('dist/' + file,'utf8');
const encode = file => fs.readFileSync('dist/assets/' + file).toString('base64');
const icon = 'data:image/svg+xml;base64,'+encode('mark.svg');
const assets = [
  "const illustration='data:image/png;base64,"+encode('field.png')+"';",
  "const chartURL=URL.createObjectURL(new Blob([Uint8Array.from(atob('"+encode('range-time.png')+"'), c=>c.charCodeAt(0))],{type:'image/png'}));"
].join('\n');
const app = read('site.js').replaceAll('assets/mark.svg',icon)
 .replaceAll('assets/field.png','${illustration}').replaceAll('assets/range-time.png','${chartURL}');
const files=["assets/paper/exchange.png","assets/paper/sequence.png","assets/paper/sweep.png","assets/paper/cable.png","assets/paper/positions.png",...["assets/week/timing.png","assets/week/range.png","assets/week/complex.png","assets/week/double.png"],"assets/paper/bench.png","assets/paper/rail.png","assets/paper/position.png","assets/paper/alignment.png","assets/paper/pipeline.png","assets/paper/rate.png","assets/paper/posture.png","assets/paper/wave.png","assets/paper/fusion.png","assets/paper/quality.png","assets/movement.png"];
const images=Object.fromEntries(files.map(path=>[path.split('/').pop().split('.')[0],encode(path.slice(7))]));
const study=read('studies.js').replace(/^const figurl=.*$/m,()=> 'const embedded='+JSON.stringify(images)+';\nconst figurl=k=>embedded[k]; for(const k of Object.keys(embedded))embedded[k]=URL.createObjectURL(new Blob([Uint8Array.from(atob(embedded[k]), c=>c.charCodeAt(0))],{type:"image/png"}));');
const code=assets+'\n'+read('journal.js')+'\n'+study+'\n'+read('weekly.js')+'\n'+read('related.js')+'\n'+read('feasibility.js')+'\n'+app;
const hash=require('node:crypto').createHash('sha256').update(code.replaceAll('\r\n','\n')).digest('base64');
const html=read('index.html').replace("img-src 'self' data:; script-src 'self'", "img-src data: blob:; script-src 'sha256-"+hash+"'")
 .replace('assets/mark.svg',icon)
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
 .replace(/<script defer[^\n]+\n/g,'')
 .replace('</body>',()=>'<script>'+code+'</script></body>');
if(/(?:src="https?:|(?:src|href)="assets\/)/i.test(html))throw Error('Unexpected external asset');
fs.writeFileSync('preview.html',html);
console.log('Wrote preview.html ('+fs.statSync('preview.html').size+' bytes)');

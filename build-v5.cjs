// Run from repository root with Node. Generate both standalone editions from index.html.
const fs=require('node:fs'), read=f=>fs.readFileSync(f,'utf8');
global.window=global;
require('./industry-v5.js');
const rows=industryV5.flatMap(g=>g.rows);
if(rows.length!==1400||new Set(rows.map(r=>r.en)).size!==1400||rows.some(r=>!r.cn||/@/.test(r.cn+r.en)))throw Error('Invalid V5 bank');
const html=read('index.html').replace(/<script src="\.\/([^"?]+)(?:\?[^"]*)?"><\/script>/g,(_,file)=>'<script>\n'+read(file)+'\n</script>');
if(html.includes('<script src='))throw Error('External dependency');
for(const name of ['standalone.html','独立单文件网页版.html'])fs.writeFileSync(name,html);

const {chromium}=require('playwright'),assert=require('assert');
(async()=>{let b=await chromium.launch({channel:'msedge',headless:true,args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
try{for(let file of ['standalone.html','index.html']){
const p=await b.newPage({viewport:{width:320,height:680}});p.setDefaultTimeout(4500);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(()=>{
window.events5=[];
speechSynthesis.speak=u=>{window.events5.push(u.text);u.onstart?.();u.onboundary?.({charIndex:u.text.indexOf(' ')+1,name:'word'});setTimeout(()=>u.onend?.(),150)};
speechSynthesis.cancel=()=>{};
});
await p.goto(require('url').pathToFileURL(process.cwd()+'/'+file).href);
await p.click('#launch5');
const data=await p.evaluate(()=>{
const rows=industryV5.flatMap(g=>g.rows),bad=[];
let count=0;
for(let j=0;j<94;j++){
for(let b of document.querySelectorAll('#rows5 button')){
b.click();let box=document.querySelector('#usWords'),r=rows[count++];
if(!usSheet.open||!box.children.length||box.textContent.includes('待核对')||usSheet.scrollWidth>usSheet.clientWidth+1||r.en!==usText.textContent||/@/.test(r.cn+r.en))bad.push(r.en);
usClose.click();
}
next5.click()
}
return {count,unique:new Set(rows.map(r=>r.en)).size,bad:bad.slice(0,4)}
});console.log(file,data,errors.slice(0,2));assert.deepEqual(data,{count:1400,unique:1400,bad:[]});
await p.fill('#search5','电机过载');await p.click('#quiz5');await p.click('#exercise5 button');await p.getByText('跟读对比',{exact:true}).click();
await p.click('#record5');await p.waitForTimeout(650);console.log(await p.innerText('#note5'));await p.click('#record5');await p.waitForSelector('#mine5:not([hidden])');await p.click('#compare5');await p.waitForTimeout(320);console.log(await p.innerText('#note5'));
await p.selectOption('#gap5','2');await p.evaluate(()=>events5.length=0);await p.click('#loop5');await p.waitForTimeout(4800);assert.equal(await p.evaluate(()=>events5.length),3);await p.selectOption('#times5','-1');await p.click('#loop5');await p.waitForTimeout(50);assert.equal(await p.locator('#usWords .active5').count(),1);await p.click('#stop5');const stopped=await p.evaluate(()=>events5.length);await p.waitForTimeout(2350);assert.equal(await p.evaluate(()=>events5.length),stopped);await p.click('#usClose');await p.waitForTimeout(70);assert(await p.evaluate(()=>!mine5.hasAttribute('src')));assert.deepEqual(errors,[]);console.log('pass');
}}finally{await b.close()}})()

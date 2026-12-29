const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 for(const file of ['index.html','standalone.html']){
  const page=await browser.newPage({viewport:{width:320,height:670}});
  page.setDefaultTimeout(5000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
   speechSynthesis.speak=()=>{};
   Object.defineProperty(window,'LanguageModel',{value:{availability:async()=>window.ready?'available':'unavailable',create:async()=>({prompt:async()=> 'Can you explain that again?',destroy(){}})}});
   Object.defineProperty(window,'SpeechRecognition',{value:class{start(){this.onresult({results:[[{transcript:answer6.textContent}]]})}abort(){}}});
  });
  await page.goto(require('url').pathToFileURL(process.cwd()+'/'+file).href);
  await page.click('#launch6');
  const data=await page.evaluate(()=>{
   const seen=new Set(),bad=[];
   for(let role=0;role<2;role++){
    role6.value=String(role);role6.onchange();
    for(let i=0;i<30;i++){
     const a=answer6.textContent;seen.add(a);
     input6.value=a;send6.click();
     if(!feedback6.textContent.includes('100%')||coach6.scrollWidth>coach6.clientWidth+1)bad.push(a);
     practice6.click();if(usWords.textContent.includes('待核对'))bad.push(a);usClose.click();next6.click();
    }
   }
   return {seen:seen.size,bad};
  });
  console.log(file,data);assert.deepEqual(data,{seen:60,bad:[]});
  await page.selectOption('#role6','0');await page.click('#mic6');assert.match(await page.innerText('#feedback6'),/100%/);
  await page.fill('#input6','A carton got stuck');await page.click('#send6');assert.match(await page.innerText('#feedback6'),/infeed/);
  await page.check('#free6');await page.fill('#input6','A carton got stuck at the infeed.');await page.click('#send6');
  assert.match(await page.innerText('#thread6'),/every size/);
  await page.click('#close6');await page.evaluate(()=>window.ready=true);await page.click('#launch6');await page.fill('#input6','There is a jam');await page.click('#send6');assert.match(await page.innerText('#thread6'),/explain/);
  const pitch=await page.evaluate(async()=>{
   const hz=16000,n=hz*2,b=new ArrayBuffer(44+2*n),d=new DataView(b);
   for(const [k,v] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])for(let j=0;j<v.length;j++)d.setUint8(k+j,v.charCodeAt(j));
   for(const [k,v] of [[4,36+2*n],[16,16],[20,65537],[24,hz],[28,hz*2],[32,1048578],[40,n*2]])d.setUint32(k,v,true);
   for(let i=0;i<n;i++)d.setInt16(44+i*2,i>7000&&i<16000?0:15000*Math.sin(2*Math.PI*(i<26000?125:200)*i/hz),true);
   const a=new Blob([b],{type:'audio/wav'});mine5.src=URL.createObjectURL(a);await evaluate6(a,mine5.src);return sound6.textContent
  });
  console.log(pitch);assert.match(pitch,/1 次长停顿 · 尾音上扬/);assert.deepEqual(errors,[]);await page.close();
 }
 }finally{await browser.close()}
})();

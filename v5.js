// V5.0 — 公用跟读面板，录音仅在当前弹窗中保留。
window.v5Studio = (()=>{
const $=id=>document.getElementById(id),sheet=$('usSheet'),bank=$('bank5'),audio=$('mine5');
let phrase='',parts=[],run=0,timer,pulse,rec,stream,url,request=0,openWord;
const note=s=>$('note5').textContent=s;
function mark(i){
  $('usWords').querySelectorAll('button').forEach((b,j)=>b.classList.toggle('active5',i===j));
  $('progress5').value=i<0?0:(i+1)/parts.length;
}
function release(){
  request++;
  if(rec?.state==='recording')rec.stop();
  stream?.getTracks().forEach(t=>t.stop());stream=null;rec=null;
  $('record5').textContent='● 录音';
}
function stop(){
  run++;clearTimeout(timer);clearInterval(pulse);audio.pause();learnStopSpeech();release();mark(-1);note('已停止');
}
function discard(){
  $('sound6').textContent='';
  if(url)URL.revokeObjectURL(url);url=null;audio.removeAttribute('src');audio.load();audio.hidden=true;
  $('compare5').disabled=true;
}
function speak(rate,loops=1,compare=false,word=-1){
  stop();const ticket=run;
  function next(){
    if(ticket!==run)return;
    const text=word<0?phrase:parts[word].raw;
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){note('当前浏览器不支持朗读');return}
    const u=new SpeechSynthesisUtterance(text);
    u.lang='en-US';u.rate=rate;
    try{u.voice=voiceForAccent('en-US').voice||null}catch{}
    const left=loops===-1?'连续':loops+' 遍';
    note('准备播放');
    u.onstart=()=>{
      if(ticket!==run)return;
      mark(word<0?0:word);note('示范 · '+left+' · 估算进度');
      let k=0;clearInterval(pulse);
      if(word<0)pulse=setInterval(()=>{if(ticket===run&&k<parts.length-1)mark(++k)},390/rate);
    };
    u.onboundary=e=>{
      if(ticket!==run||word>=0||e.name==='sentence'||!Number.isInteger(e.charIndex))return;
      clearInterval(pulse);let k=0;
      while(parts[k+1]&&parts[k+1].pos<=e.charIndex)k++;
      mark(k);note('示范 · '+left+' · 逐词同步');
    };
    u.onerror=()=>{if(ticket===run){stop();note('播放中断，请重试或检查系统美式语音')}};
    u.onend=()=>{
      if(ticket!==run)return;
      clearInterval(pulse);mark(-1);
      if(compare){note('我的录音');audio.currentTime=0;audio.play().catch(()=>note('请点录音播放键试听'));return}
      if(loops===1){note('本轮完成');return}
      if(loops>1)loops--;
      note('轮到你跟读 · '+$('gap5').value+' 秒');
      timer=setTimeout(next,Number($('gap5').value)*1000);
    };
    try{speechSynthesis.resume();speechSynthesis.speak(u)}catch{stop();note('无法播放示范音')}
  }
  next();
}
$('record5').onclick=async()=>{
  if(rec||stream){clearTimeout(timer);release();note('正在保存录音');return}
  stop();const id=request;
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){note('请用支持录音的浏览器通过 HTTPS 打开');return}
  note('请允许使用麦克风');
  try{
    const input=await navigator.mediaDevices.getUserMedia({audio:true});
    if(id!==request||!sheet.open){input.getTracks().forEach(t=>t.stop());return}
    discard();stream=input;const r=rec=new MediaRecorder(input),chunks=[];
    r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    r.onstop=()=>{
      input.getTracks().forEach(t=>t.stop());
      if(!sheet.open||id+1!==request&&id!==request)return;
      if(rec===r)release();
      clearTimeout(timer);
      if(!chunks.length){note('未录到声音，请重试');return}
      discard();const blob=new Blob(chunks,{type:r.mimeType||chunks[0].type});url=URL.createObjectURL(blob);
      audio.src=url;window.evaluate6(blob,url);audio.hidden=false;$('compare5').disabled=false;note('录音就绪 · 可对比试听');
    };
    r.onerror=()=>{if(rec===r){stop();note('录音失败')}};
    r.start();$('record5').textContent='■ 结束录音';note('录音中 · 最长 60 秒');
    timer=setTimeout(()=>{if(rec===r)release()},60000);
  }catch{if(id===request){release();note('无法录音，请检查麦克风权限和设备')}}
};
audio.onended=()=>note('试听完成');
$('loop5').onclick=()=>speak(Number($('speed5').value),Number($('times5').value));
$('compare5').onclick=()=>speak(1,1,true);
$('stop5').onclick=stop;
sheet.addEventListener('close',()=>{if(!sheet.open){stop();discard()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&sheet.open)stop()});
window.addEventListener('pagehide',()=>{if(sheet.open){stop();discard()}});
function start(text,words,rate){
  stop();discard();phrase=text;parts=words;
  $('usSlow').onclick=()=>speak(.7);$('usFull').onclick=()=>speak(1);
  $('usWords').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>speak(.7,1,false,i));
  speak(rate);
}
const groups=window.industryV5,all=groups.flatMap(g=>g.rows);
let list=all,page=0,answered=false,results={};
try{results=JSON.parse(localStorage.getItem('industry5'))||{}}catch{}
const select=$('group5');
groups.forEach((g,i)=>select.add(new Option(g.name+' · '+g.rows.length,i)));
function button(label,fn){
  const b=document.createElement('button');b.className='usBtn';b.textContent=label;b.onclick=fn;return b;
}
function draw(){
  const root=$('rows5');root.replaceChildren();
  const batch=list.slice(page*15,page*15+15);
  $('count5').textContent=list.length+' 条 · 已答对 '+list.filter(r=>results[r.id]===1).length+' · 第 '+(page+1)+' / '+Math.max(1,Math.ceil(list.length/15))+' 页';
  $('prev5').disabled=!page;$('next5').disabled=(page+1)*15>=list.length;$('quiz5').disabled=!list.length;
  for(const row of batch){
    const b=button((results[row.id]===1?'✓ ':'')+row.en,()=>openWord(row.en));
    const sub=document.createElement('small');sub.textContent=row.cn;b.append(sub);root.append(b);
  }
  root.scrollTop=0;
}
function filter(){
  const q=$('search5').value.trim().toLowerCase();
  list=(select.value==='all'?all:groups[+select.value].rows).filter(r=>(r.en+' '+r.cn).toLowerCase().includes(q)&&(!$('wrong5').checked||results[r.id]===0));
  page=0;$('exercise5').hidden=true;learnStopSpeech();draw();
}
function quiz(){
  if(!list.length)return;
  const poolRows=list.filter(r=>results[r.id]!==1);
  const available=poolRows.length?poolRows:list;
  const row=available[Math.floor(Math.random()*available.length)];
  answered=false;const box=$('exercise5');box.hidden=false;box.replaceChildren();
  const msg=document.createElement('p');msg.textContent='听英语，选出对应的中文';box.append(msg);
  const choices=[row],pool=groups[+row.id.split('-')[0]].rows.filter(r=>+r.id.split('-')[1]%5===+row.id.split('-')[1]%5&&r!==row);
  while(choices.length<4)choices.splice(Math.floor(Math.random()*(choices.length+1)),0,pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  for(const c of choices)box.append(button(c.cn,()=>{
    if(answered)return;
    answered=true;results[row.id]=Number(c===row);
    try{localStorage.setItem('industry5',JSON.stringify(results))}catch{}
    msg.textContent=(c===row?'✓ 正确 · ':'答案 · ')+row.en+' — '+row.cn;
    box.append(button('跟读对比',()=>openWord(row.en)),button('下一题',()=>{filter();quiz()}));
    draw();
  }));
  box.append(button('重听',()=>learnSpeak(row.en)),button('返回题库',filter));learnSpeak(row.en);
}
$('quiz5').onclick=quiz;$('search5').oninput=filter;select.onchange=filter;$('wrong5').onchange=filter;
$('prev5').onclick=()=>{page--;draw()};$('next5').onclick=()=>{page++;draw()};
document.addEventListener('click',e=>{if(e.target.closest('#launch5')){filter();bank.showModal()}});
$('leave5').onclick=()=>bank.close();bank.onclose=()=>learnStopSpeech();
return {start,open(text){openWord(text)},connect(fn){openWord=fn}};
})();

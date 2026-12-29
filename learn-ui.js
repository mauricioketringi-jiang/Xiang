/* 基础学习 V3：自适应大数、sticky 跳转、完整工业点读与学完即练 */
'use strict';
const LEARN_RATE_KEY='voice_reflex_learn_rate_v2';
const LEARN_DATA=window.LEARN_DATA||{base:[],extra:[],pairs:[],large:[],terms:[],rules:[],industrial:[]};
let learnRate=1;
try{const stored=Number(localStorage.getItem(LEARN_RATE_KEY));if(stored===.7||stored===1)learnRate=stored;}catch(e){}
let learnSpeechSeq=0;
const LR_PAGE_SIZE=12;
const lrShown={21:LR_PAGE_SIZE,22:LR_PAGE_SIZE,23:LR_PAGE_SIZE};
function learnStopSpeech(){
  ++learnSpeechSeq;
  try{window.speechSynthesis?.cancel();}catch(e){}
}
function learnSpeak(text){
  const content=String(text||'').trim();
  if(!content)return;
  const Speech=window.SpeechSynthesisUtterance;
  let synth=null;
  try{synth=window.speechSynthesis;}catch(e){}
  if(typeof Speech!=='function'||!synth){toast('浏览器暂不支持语音播放，可先阅读发音要领。');return;}
  try{
    learnStopSpeech();
    const utterance=new Speech(content);
    utterance.lang='en-US';utterance.rate=learnRate;utterance.pitch=1;utterance.volume=1;
    try{const config=voiceForAccent('en-US');if(config&&config.voice)utterance.voice=config.voice;}catch(e){}
    utterance.onerror=()=>toast('语音播放失败，请重试或检查静音开关');
    if(synth.paused)synth.resume();
    synth.speak(utterance);
  }catch(e){toast('设备阻止语音播放，请手动再点一次');}
}
function learnRateBar(){
  return `<div class="lr-speed" role="group" aria-label="点读速度">
    <span>点读速度</span><button type="button" class="${learnRate===.7?'active':''}" data-lr-rate=".7" aria-pressed="${learnRate===.7}">🐢 0.7x 慢速</button><button type="button" class="${learnRate===1?'active':''}" data-lr-rate="1" aria-pressed="${learnRate===1}">1.0x 常速</button></div>`;
}
function lrCard(n,word,ipa,hint,audio,example,opts={}){
  const speech=esc(audio||word);
  const isLarge=opts.large===true;
  const label=String(n);
  const longNum=isLarge&&label.length>=6;
  const extra=example&&(isLarge||example!==(audio||word))
    ?`<button type="button" class="lr-example-btn" data-lr-speak="${esc(example)}">🔊 例读：${esc(example)}</button>`:'';
  const num=`<strong class="lr-num${longNum?' lr-large-num':''}" aria-label="${esc(label)}">${esc(label)}</strong>`;
  const detail=`<span class="lr-word"><strong>${esc(word)}</strong><small class="lr-ipa">${esc(ipa)}</small><small class="lr-hint">${esc(hint)}</small></span>`;
  const play='<span class="lr-play">🔊 点读</span>';
  return `<div class="lr-row"><button type="button" class="lr-card${longNum?' lr-large-card':''}" data-lr-speak="${speech}" aria-label="点读 ${esc(word)}">
    ${num}${detail}${play}</button>${extra}</div>`;
}
function lrPairs(){
  return LEARN_DATA.pairs.map(p=>{
    const [a,aw,ai,b,bw,bi]=p;
    return `<div class="lr-twin">
      <button type="button" class="lr-twin-side lr-teen" data-lr-speak="${esc(aw)}">
        <span class="lr-mini-tag">TEEN · 后段重音</span><strong>${esc(a)} · ${esc(aw)}</strong><small>${esc(ai)}</small><span class="lr-play">🔊 点读</span>
      </button>
      <button type="button" class="lr-twin-side lr-ty" data-lr-speak="${esc(bw)}">
        <span class="lr-mini-tag">TY · 前段重音</span><strong>${esc(b)} · ${esc(bw)}</strong><small>${esc(bi)}</small><span class="lr-play">🔊 点读</span>
      </button></div>`;
  }).join('');
}
function lrPractice(lessons){
  return `<div class="lr-practice"><span>🎯 学完即练</span><div class="lr-practice-links">${lessons.map(([id,title])=>`<button type="button" data-lr-course="${esc(id)}">${esc(title)} →</button>`).join('')}</div></div>`;
}
function lrSection(id,heading,subtitle,body,lessonLinks=[]){
  return `<section class="card lr-section" id="${id}"><h2>${heading}</h2><p class="lr-desc">${subtitle}</p>${body}${lessonLinks.length?lrPractice(lessonLinks):''}</section>`;
}
function lrIndustrialCard(item){
  const phrase=item.level===23;
  const primary=`<div class="lr-ind-main"><strong class="lr-ind-en">${esc(item.en)}</strong>
   ${phrase?'':`<span class="lr-ind-ipa">${esc(item.ipa)}</span>`}
   <span class="lr-ind-meaning">${esc(item.zh)}</span>
   ${phrase?`<span class="lr-ind-key">核心拆解：${esc(item.key||'现场高频表达')}</span>`:''}</div>`;
  const example=phrase?'':`<button class="lr-ind-example" type="button" data-lr-speak="${esc(item.example)}">🔊 现场例句：${esc(item.example)}</button>`;
  return `<article class="lr-ind-card"><div class="lr-ind-main-row">${primary}
  <button class="lr-ind-play" type="button" data-lr-speak="${esc(item.en)}" aria-label="点读 ${esc(item.en)}">🔊 点读</button></div>${example}</article>`;
}
function lrIndustrialGroup(level){
  const list=LEARN_DATA.industrial.filter(item=>item.level===level);
  const n=Math.min(lrShown[level]||LR_PAGE_SIZE,list.length);
  return `<div class="lr-ind-group" data-lr-level="${level}">
    <div class="lr-ind-group-head"><strong>${level===21?'⚡ 第 21 关 · 电工电气':level===22?'🤖 第 22 关 · 自动化控制':'🔧 第 23 关 · 工程短句'}</strong><small>已显示 ${n}/${list.length} 条</small></div>
    <div class="lr-ind-list">${list.slice(0,n).map(lrIndustrialCard).join('')}</div>
    ${n<list.length?`<button class="lr-more" type="button" data-lr-more="${level}">显示更多（剩余 ${list.length-n} 条） ↓</button>`:''}
  </div>`;
}
function lrIndustrialModules(){
  return lrSection('lr-industrial','05 · 电工电气与自动化核心词',
    '原第 21–22 关全 76 条：英文、IPA、中文与现场例句均可点读。分组分批显示，全部可展开。',
    `${lrIndustrialGroup(21)}${lrIndustrialGroup(22)}<p class="lr-note">IPA 沿用原题库，尚待人工逐条复核；点读由 iPhone 美音语音合成。</p>`,
    [['word:电工与电气工程核心词','去练第 21 关'],['word:自动化与智能控制核心词','去练第 22 关']])+ 
  lrSection('lr-phrases','06 · 高频工程短句与句型',
    '原第 23 关全部 40 句，配有中文释义和关键词提示，点按钮直接播放整句。',
    `${lrIndustrialGroup(23)}`,[['word:高频工程短句、词组与句型','去练第 23 关']]);
}
function lrTable(){
  return lrSection('lr-base','01 · 基础个位数（0–9）','从 zero / oh 开始；整张卡片均可点读。',
    `<div class="lr-list">${LEARN_DATA.base.map(item=>lrCard(...item)).join('')}</div>`,[['num:1','去练第 01 关']])+ 
  lrSection('lr-teen','02 · Teen / Ty 并排辨音','11、12、20 先熟悉；13/30 至 19/90 重点听重音与长短。',
    `<div class="lr-list">${LEARN_DATA.extra.map(item=>lrCard(...item)).join('')}</div>
    <div class="lr-tip"><strong>Teen</strong> 通常后音节重读 /iːn/；<strong>Ty</strong> 通常前音节重读，尾音短促。自然美音中的部分 t 会成为闪音 [ɾ]，语境也可能改变重音。</div>
    <div class="lr-pairs">${lrPairs()}</div>`,[['num:4','去练第 04 关']])+ 
  lrSection('lr-place','03 · 大数单位（百到十亿）','三个数字一组，千、百万、十亿逐段识别；长数字固定单行显示。',
    `<div class="lr-list">${LEARN_DATA.large.map(item=>lrCard(...item,{large:true})).join('')}</div>`,[['num:8','去练第 08 关'],['num:9','去练第 09 关']])+ 
  lrSection('lr-ord','04 · 序数词、分数与量纲基础','点读 first / fifth / percent 等高频词，工程单位读法见第 15 关。',
    `<div class="lr-list">${LEARN_DATA.terms.map(item=>lrCard(...item)).join('')}</div>`,[['num:15','去练第 15 关'],['num:16','去练第 16 关']])+ 
  lrIndustrialModules();
}
function lrRules(){
  const maps=[[['num:4','去练第 04 关']],[['num:8','去练第 08 关'],['num:9','去练第 09 关']],[['num:10','去练第 10 关'],['num:15','去练第 15 关']],[]];
  return LEARN_DATA.rules.map((rule,i)=>lrSection('lr-rule-'+i,
    `规律 ${i+1} · ${esc(rule.title.split('｜').slice(1).join('｜'))}`,
    `<span class="lr-rule-tag">${esc(rule.tag)}</span>`,
    `<div class="lr-rule-content">${rule.body.map(x=>`<p>${esc(x)}</p>`).join('')}</div>
    <div class="lr-rule-examples">${rule.examples.map(([speech,label])=>`<button type="button" class="lr-chip" data-lr-speak="${esc(speech)}"><span>🔊 ${esc(speech)}</span><small>${esc(label)}</small></button>`).join('')}</div>`,maps[i])).join('');
}
function renderLearn(){
  const root=$('learnBody');if(!root)return;
  const n=LEARN_DATA.base.length+LEARN_DATA.extra.length+LEARN_DATA.pairs.length*2+LEARN_DATA.large.length+LEARN_DATA.terms.length;
  root.innerHTML=`<div class="lr-head"><div class="lr-kicker">📖 零基础 · 先听会，再闯关</div>
      <h2>声音反射训练 · V6.0</h2><button class="usBtn" id="launch6">现场对话 · AI 口语陪练 ›</button><button class="usBtn primary" id="launch5">工业英语 · 1,400 题 ›</button> <button id="usMode" type="button">美式发音可视化 · 开启</button><p>听到声音就直接反射数字，不必先翻译成中文。</p></div>
    <div class="lr-sticky" id="lrSticky">${learnRateBar()}
      <nav class="lr-jump" aria-label="学习页快速定位">
       <button type="button" data-lr-jump="lr-base">0–9</button><button type="button" data-lr-jump="lr-teen">Teen/Ty</button>
       <button type="button" data-lr-jump="lr-place">大数</button><button type="button" data-lr-jump="lr-ord">序数/分数</button>
       <button type="button" data-lr-jump="lr-industrial">工业词句</button><button type="button" data-lr-jump="lr-rules">听音规律</button>
      </nav></div>
    <div class="lr-block-title">A · 数字单词与标准读音全景表 <small>数字 ${n} 项 · 工业词句 ${LEARN_DATA.industrial.length} 项</small></div>
    ${lrTable()}
    <div class="lr-block-title" id="lr-rules">B · 英语数字听音规律与反射指南</div>
    ${lrRules()}
    <div class="card lr-section lr-finish"><h2>听懂后立即练习</h2>
      <p class="lr-desc">先从第 01 关开始，再挑战 Teen / Ty、大数与工程数字。</p>
      ${lrPractice([['num:1','去练第 01 关']])}</div>`;
}
function initLearnUI(){
  const root=$('learnBody');if(!root)return;
  root.addEventListener('click',event=>{
    const b=event.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-lr-rate')){
      const newRate=Number(b.dataset.lrRate);
      if(newRate!==.7&&newRate!==1)return;
      learnRate=newRate;
      try{localStorage.setItem(LEARN_RATE_KEY,String(learnRate));}catch(e){}
      root.querySelectorAll('[data-lr-rate]').forEach(button=>{
        const active=Number(button.dataset.lrRate)===learnRate;
        button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
      });
      return;
    }
    if(b.hasAttribute('data-lr-speak')){if(document.getElementById('usMode')?.getAttribute('aria-pressed')==='true')return;learnSpeak(b.dataset.lrSpeak);return;}
    if(b.hasAttribute('data-lr-jump')){
      const target=document.getElementById(b.dataset.lrJump);
      if(target){try{target.scrollIntoView({behavior:'smooth',block:'start'});}catch(e){target.scrollIntoView();}}
      return;
    }
    if(b.hasAttribute('data-lr-more')){
      const level=Number(b.dataset.lrMore);
      if(![21,22,23].includes(level))return;
      lrShown[level]+=LR_PAGE_SIZE;
      const group=root.querySelector('.lr-ind-group[data-lr-level="'+level+'"]');
      if(group)group.outerHTML=lrIndustrialGroup(level);
      return;
    }
    if(b.hasAttribute('data-lr-course')){
      learnStopSpeech();
      const id=b.dataset.lrCourse;
      if(allLessons().some(x=>x.id===id))startSession(id);
      else toast('未找到对应关卡');
    }
  });
  renderLearn();
}
initLearnUI();

;
(()=>{
/* CMUdict subset
Copyright (C) 1993-2015 Carnegie Mellon University. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:

1. Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
   The contents of this file are deemed to be source code.

2. Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in
   the documentation and/or other materials provided with the
   distribution.

This work was supported in part by funding from the Defense Advanced
Research Projects Agency, the Office of Naval Research and the National
Science Foundation of the United States of America, and by member
companies of the Carnegie Mellon Sphinx Speech Consortium. We acknowledge
the contributions of many volunteers to the expansion and improvement of
this dictionary.

THIS SOFTWARE IS PROVIDED BY CARNEGIE MELLON UNIVERSITY ``AS IS'' AND
ANY EXPRESSED OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL CARNEGIE MELLON UNIVERSITY
NOR ITS EMPLOYEES BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

*/
const phones={"version":"V ER1 ZH AH0 N","base":"B EY1 S","zero":"Z IH1 R OW0","oh":"OW1","z":"Z IY1","ro":"R OW1","o":"OW1","one":"W AH1 N","w":"D AH1 B AH0 L Y UW0","n":"EH1 N","two":"T UW1","tu":"T UW1","three":"TH R IY1","four":"F AO1 R","f":"EH1 F","r":"AA1 R","five":"F AY1 V","v":"V IY1","six":"S IH1 K S","s":"EH1 S","seven":"S EH1 V AH0 N","eight":"EY1 T","e":"IY1","t":"T IY1","nine":"N AY1 N","na":"N AA1","extra":"EH1 K S T R AH0","ten":"T EH1 N","eleven":"IH0 L EH1 V AH0 N","l":"EH1 L","twelve":"T W EH1 L V","twenty":"T W EH1 N T IY0","pairs":"P EH1 R Z","thirteen":"TH ER1 T IY1 N","ti":"T IY1","thirty":"TH ER1 D IY2","fourteen":"F AO1 R T IY1 N","forty":"F AO1 R T IY0","fifteen":"F IH0 F T IY1 N","fifty":"F IH1 F T IY0","sixteen":"S IH0 K S T IY1 N","sixty":"S IH1 K S T IY0","seventeen":"S EH1 V AH0 N T IY1 N","seventy":"S EH1 V AH0 N T IY0","eighteen":"EY0 T IY1 N","eighty":"EY1 T IY0","nineteen":"N AY1 N T IY1 N","ninety":"N AY1 N T IY0","large":"L AA1 R JH","hundred":"HH AH1 N D R AH0 D","h":"EY1 CH","d":"D IY1","thousand":"TH AW1 Z AH0 N D","a":"AH0","million":"M IH1 L Y AH0 N","m":"EH1 M","billion":"B IH1 L Y AH0 N","b":"B IY1","terms":"T ER1 M Z","st":"S T R IY1 T","first":"F ER1 S T","second":"S EH1 K AH0 N D","k":"K EY1","third":"TH ER1 D","th":"T IY1 EY1 CH","fifth":"F IH1 F TH","twelfth":"T W EH1 L F TH","twentieth":"T W EH1 N T IY0 AH0 TH","half":"HH AE1 F","quarter":"K W AO1 R T ER0","point":"P OY1 N T","p":"P IY1","percent":"P ER0 S EH1 N T","rules":"R UW1 L Z","title":"T AY1 T AH0 L","tag":"T AE1 G","body":"B AA1 D IY0","examples":"IH0 G Z AE1 M P AH0 L Z","double":"D AH1 B AH0 L","triple":"T R IH1 P AH0 L","to":"T UW1","and":"AH0 N D","industrial":"IH2 N D AH1 S T R IY0 AH0 L","id":"IH1 D","level":"L EH1 V AH0 L","en":"EH1 N","voltage":"V OW1 L T AH0 JH","example":"IH0 G Z AE1 M P AH0 L","measure":"M EH1 ZH ER0","the":"DH AH0","check":"CH EH1 K","true":"T R UW1","current":"K ER1 AH0 N T","motor":"M OW1 T ER0","resistance":"R IH0 Z IH1 S T AH0 N S","circuit":"S ER1 K AH0 T","breaker":"B R EY1 K ER0","turn":"T ER1 N","off":"AO1 F","coil":"K OY1 L","relay":"R IY1 L EY2","il":"IH1 L","replace":"R IY2 P L EY1 S","faulty":"F AO1 L T IY0","alarm":"AH0 L AA1 R M","variable":"V EH1 R IY0 AH0 B AH0 L","frequency":"F R IY1 K W AH0 N S IY0","drive":"D R AY1 V","dr":"D R AY1 V","parameters":"P ER0 AE1 M AH0 T ER0 Z","transformer":"T R AE0 N S F AO1 R M ER0","output":"AW1 T P UH2 T","grounding":"G R AW1 N D IH0 NG","verify":"V EH1 R AH0 F AY2","connection":"K AH0 N EH1 K SH AH0 N","protective":"P R AH0 T EH1 K T IH0 V","short":"SH AO1 R T","find":"F AY1 N D","overload":"OW1 V ER0 L OW2 D","has":"HH AE1 Z","an":"AE1 N","phase":"F EY1 Z","i":"AY1","supply":"S AH0 P L AY1","power":"P AW1 ER0","volt":"V OW1 L T","terminal":"T ER1 M AH0 N AH0 L","tighten":"T AY1 T AH0 N","screw":"S K R UW1","wiring":"W AY1 R IH0 NG","inspect":"IH2 N S P EH1 K T","valve":"V AE1 L V","so":"S OW1","test":"T EH1 S T","fuse":"F Y UW1 Z","control":"K AH0 N T R OW1 L","drop":"D R AA1 P","rated":"R EY1 T IH0 D","insulation":"IH2 N S AH0 L EY1 SH AH0 N","cable":"K EY1 B AH0 L","ground":"G R AW1 N D","fault":"F AO1 L T","factor":"F AE1 K T ER0","alternating":"AO1 L T ER0 N EY2 T IH0 NG","this":"DH IH1 S","uses":"Y UW1 S AH0 Z","direct":"D ER0 EH1 K T","sensor":"S EH1 N S ER0","starter":"S T AA1 R T ER0","thermal":"TH ER1 M AH0 L","reset":"R IY0 S EH1 T","block":"B L AA1 K","label":"L EY1 B AH0 L","cabinet":"K AE1 B AH0 N AH0 T","open":"OW1 P AH0 N","safely":"S EY1 F L IY0","electrical":"IH0 L EH1 K T R IH0 K AH0 L","schematic":"S K IH0 M AE1 T IH0 K","read":"R EH1 D","shielded":"SH IY1 L D IH0 D","use":"Y UW1 S","protection":"P R AH0 T EH1 K SH AH0 N","earth":"ER1 TH","pr":"P IY1 AA1 R","connect":"K AH0 N EH1 K T","input":"IH1 N P UH2 T","emergency":"IH0 M ER1 JH AH0 N S IY0","stop":"S T AA1 P","safety":"S EY1 F T IY0","status":"S T AE1 T AH0 S","servo":"S ER1 V OW0","enable":"EH0 N EY1 B AH0 L","ko":"K OW1","signal":"S IH1 G N AH0 L","photoelectric":"F OW2 T OW0 IH0 L EH1 K T R IH0 K","clean":"K L IY1 N","proximity":"P R AA0 K S IH1 M AH0 T IY0","switch":"S W IH1 CH","adjust":"AH0 JH AH1 S T","torque":"T AO1 R K","monitor":"M AA1 N AH0 T ER0","homing":"HH OW1 M IH0 NG","start":"S T AA1 R T","sequence":"S IY1 K W AH0 N S","jogging":"JH AA1 G IH0 NG","at":"AE1 T","low":"L OW1","speed":"S P IY1 D","axis":"AE1 K S AH0 S","move":"M UW1 V","slowly":"S L OW1 L IY0","electronic":"IH2 L EH2 K T R AA1 N IH0 K","cam":"K AE1 M","debugging":"D IY0 B AH1 G IH0 NG","we":"W IY1","are":"AA1 R","program":"P R OW1 G R AE2 M","commissioning":"K AH0 M IH1 SH AH0 N IH0 NG","machine":"M AH0 SH IY1 N","press":"P R EH1 S","parameter":"P ER0 AE1 M AH0 T ER0","set":"S EH1 T","synchronization":"S IH2 NG K R AH0 N AH0 Z EY1 SH AH0 N","packaging":"P AE1 K IH0 JH IH0 NG","in":"IH0 N","conveyor":"K AH0 N V EY1 ER0","cylinder":"S IH1 L AH0 N D ER0","retract":"R IY0 T R AE1 K T","programmable":"P R OW1 G R AE2 M AH0 B AH0 L","logic":"L AA1 JH IH0 K","controller":"K AH0 N T R OW1 L ER0","human":"HH Y UW1 M AH0 N","interface":"IH1 N T ER0 F EY2 S","um":"AH1 M","page":"P EY1 JH","on":"AA1 N","motion":"M OW1 SH AH0 N","positioning":"P AH0 Z IH1 SH AH0 N IH0 NG","accuracy":"AE1 K Y ER0 AH0 S IY0","acceleration":"AE2 K S EH2 L ER0 EY1 SH AH0 N","reduce":"R AH0 D UW1 S","deceleration":"D IH0 S EH2 L ER0 EY1 SH AH0 N","increase":"IH2 N K R IY1 S","limit":"L IH1 M AH0 T","home":"HH OW1 M","position":"P AH0 Z IH1 SH AH0 N","return":"R IH0 T ER1 N","feedback":"F IY1 D B AE2 K","cycle":"S AY1 K AH0 L","time":"T AY1 M","interlock":"IH2 N T ER0 L AA1 K","vacuum":"V AE1 K Y UW0 M","generator":"JH EH1 N ER0 EY2 T ER0","pneumatic":"N UW0 M AE1 T IH0 K","pulse":"P AH1 L S","train":"T R EY1 N","ls":"EH1 L EH1 S","communication":"K AH0 M Y UW2 N AH0 K EY1 SH AH0 N","protocol":"P R OW1 T AH0 K AA2 L","un":"AH1 N","fi":"F AY1","resolution":"R EH2 Z AH0 L UW1 SH AH0 N","u":"Y UW1","key":"K IY1","is":"IH1 Z","overheating":"OW1 V ER0 HH IY2 T IH0 NG","it":"IH1 T","manual":"M AE1 N Y UW0 AH0 L","mode":"M OW1 D","belt":"B EH1 L T","tension":"T EH1 N SH AH0 N","out":"AW1 T","of":"AH1 V","tolerance":"T AA1 L ER0 AH0 N S","waiting":"W EY1 T IH0 NG","for":"F AO1 R","complete":"K AH0 M P L IY1 T","what":"W AH1 T","let's":"L EH1 T S","alignment":"AH0 L AY1 N M AH0 N T","not":"N AA1 T","running":"R AH1 N IH0 NG","enabled":"EH0 N EY1 B AH0 L D","please":"P L IY1 Z","automatic":"AO2 T AH0 M AE1 T IH0 K","extended":"IH0 K S T EH1 N D AH0 D","air":"EH1 R","pressure":"P R EH1 SH ER0","door":"D AO1 R","state":"S T EY1 T","missing":"M IH1 S IH0 NG","decrease":"D IH0 K R IY1 S","feed":"F IY1 D","rate":"R EY1 T","product":"P R AA1 D AH0 K T","jammed":"JH AE1 M D","md":"EH2 M D IY1","too":"T UW1","main":"M EY1 N","confirm":"K AH0 N F ER1 M","ready":"R EH1 D IY0","run":"R AH1 N","di":"D IY1","need":"N IY1 D","timing":"T AY1 M IH0 NG","can":"K AE1 N","you":"Y UW1","repeat":"R IH0 P IY1 T","code":"K OW1 D","j":"JH EY1","part":"P AA1 R T","active":"AE1 K T IH0 V","reverse":"R IH0 V ER1 S","minimum":"M IH1 N AH0 M AH0 M","min":"M IH1 N","category":"K AE1 T AH0 G AO2 R IY0","teen":"T IY1 N","ty":"T AY1","answer":"AE1 N S ER0","meaning":"M IY1 N IH0 NG","number":"N AH1 M B ER0","side":"S AY1 D","scenarios":"S IH0 N EH1 R IY0 OW0 Z","unit":"Y UW1 N AH0 T","price":"P R AY1 S","dollars":"D AA1 L ER0 Z","quoted":"K W OW1 T IH0 D","new":"N UW1","offer":"AO1 F ER0","per":"P ER1","give":"G IH1 V","discount":"D IH0 S K AW1 N T","order":"AO1 R D ER0","call":"K AO1 L","extension":"IH0 K S T EH1 N SH AH0 N","after":"AE1 F T ER0","lunch":"L AH1 N CH","my":"M AY1","mobile":"M OW1 B AH0 L","ends":"EH1 N D Z","with":"W IH1 DH","dial":"D AY1 AH0 L","instead":"IH2 N S T EH1 D","delivery":"D IH0 L IH1 V ER0 IY0","address":"AE1 D R EH2 S","king":"K IH1 NG","street":"S T R IY1 T","warehouse":"W EH1 R HH AW2 S","river":"R IH1 V ER0","road":"R OW1 D","our":"AW1 ER0","office":"AO1 F IH0 S","seventeenth":"S EH1 V AH0 N T IY1 N TH","floor":"F L AO1 R","production":"P R AH0 D AH1 K SH AH0 N","meeting":"M IY1 T IH0 NG","begins":"B IH0 G IH1 N Z","let":"L EH1 T","us":"AH1 S","reschedule":"R IY0 S K EH1 JH UW0 L","review":"R IY2 V Y UW1","supplier":"S AH0 P L AY1 ER0","afternoon":"AE2 F T ER0 N UW1 N","flight":"F L AY1 T","departs":"D IH0 P AA1 R T S","enter":"EH1 N T ER0","ba":"B IY2 EY1","gate":"G EY1 T","changed":"CH EY1 N JH D","departure":"D IH0 P AA1 R CH ER0","delay":"D IH0 L EY1","minutes":"M IH1 N AH0 T S","tightening":"T AY1 T AH0 N IH0 NG","must":"M AH1 S T","be":"B IY1","newton":"N UW1 T AH0 N","meters":"M IY1 T ER0 Z","minute":"M IH1 N AH0 T","seconds":"S EH1 K AH0 N D Z","decimal":"D EH1 S AH0 M AH0 L","shaft":"SH AE1 F T","diameter":"D AY0 AE1 M AH0 T ER0","millimeters":"M IH1 L AH0 M IY2 T ER0 Z","volts":"V OW1 L T S","c":"S IY1","customer":"K AH1 S T AH0 M ER0","needs":"N IY1 D Z","parts":"P AA1 R T S","by":"B AY1","friday":"F R AY1 D IY0","have":"HH AE1 V","only":"OW1 N L IY0","units":"Y UW1 N AH0 T S","stock":"S T AA1 K","shipment":"SH IH1 P M AH0 N T","should":"SH UH1 D","contain":"K AH0 N T EY1 N","pieces":"P IY1 S AH0 Z","sorry":"S AA1 R IY0","mean":"M IY1 N","tol":"T AO1 L","drawing":"D R AO1 IH0 NG","plus":"P L AH1 S","or":"AO1 R","minus":"M AY1 N AH0 S","bore":"B AO1 R","bracket":"B R AE1 K IH0 T","guide":"G AY1 D","rail":"R EY1 L","allowable":"AH0 L AW1 AH0 B AH0 L","deviation":"D IY2 V IY0 EY1 SH AH0 N","sheet":"SH IY1 T","machining":"M AH0 SH IY1 N IH0 NG","plate":"P L EY1 T","nameplate":"N EY1 M P L EY2 T","says":"S EH1 Z","hertz":"HH EH1 R T S","kilowatts":"K IH1 L AH0 W AA2 T S","revolutions":"R EH2 V AH0 L UW1 SH AH0 N Z","temperature":"T EH1 M P R AH0 CH ER0","degrees":"D IH0 G R IY1 Z","celsius":"S EH1 L S IY0 AH0 S","shows":"SH OW1 Z","error":"EH1 R ER0","bearing":"B EH1 R IH0 NG","reports":"R IH0 P AO1 R T S","winding":"W AY1 N D IH0 NG","clamp":"K L AE1 M P","displays":"D IH0 S P L EY1 Z","heat":"HH IY1 T","sink":"S IH1 NG K","request":"R IH0 K W EH1 S T","resolve":"R IY0 Z AA1 L V","result":"R IH0 Z AH1 L T","reject":"R IH0 JH EH1 K T","function":"F AH1 NG K SH AH0 N","snapshot":"S N AE1 P SH AA2 T","then":"DH EH1 N","promise":"P R AA1 M AH0 S","transaction":"T R AE0 N Z AE1 K SH AH0 N","put":"P UH1 T","get":"G EH1 T","null":"N AH1 L","el":"EH1 L","if":"IH1 F","safari":"S AH0 F AA1 R IY0","persist":"P ER0 S IH1 S T","date":"D EY1 T","now":"N AW1","false":"F AO1 L S","try":"T R AY1","window":"W IH1 N D OW0","store":"S T AO1 R","catch":"K AE1 CH","toast":"T OW1 S T","iphone":"AY1 F OW2 N","else":"EH1 L S","raw":"R AA1","await":"AH0 W EY1 T","restored":"R IH0 S T AO1 R D","parse":"P AA1 R S","refresh":"R IH0 F R EH1 SH","message":"M EH1 S AH0 JH","add":"AE1 D","visible":"V IH1 Z AH0 B AH0 L","remove":"R IY0 M UW1 V","filename":"F AY1 L N EY2 M","content":"K AA1 N T EH0 N T","type":"T AY1 P","application":"AE2 P L AH0 K EY1 SH AH0 N","blob":"B L AA1 B","url":"Y UW2 AA2 R EH1 L","anchor":"AE1 NG K ER0","document":"D AA1 K Y AH0 M EH0 N T","download":"D AW1 N L OW2 D","click":"K L IH1 K","string":"S T R IH1 NG","stage":"S T EY1 JH","strict":"S T R IH1 K T","grading":"G R EY1 D IH0 NG","foreground":"F AO1 R G R AW2 N D","training":"T R EY1 N IH0 NG","clock":"K L AA1 K","passed":"P AE1 S T","stars":"S T AA1 R Z","math":"M AE1 TH","max":"M AE1 K S","milliseconds":"M IH1 L IH0 S EH2 K AH0 N D Z","push":"P UH1 SH","length":"L EH1 NG K TH","join":"JH OY1 N","hidden":"HH IH1 D AH0 N","end":"EH1 N D","duration":"D UH1 R EY1 SH AH0 N","object":"AA1 B JH EH0 K T","day":"D EY1","entry":"EH1 N T R IY0","ms":"M IH1 Z","days":"D EY1 Z","completed":"K AH0 M P L IY1 T AH0 D","rows":"R OW1 Z","array":"ER0 EY1","answers":"AE1 N S ER0 Z","map":"M AE1 P","row":"R OW1","index":"IH1 N D EH0 K S","sort":"S AO1 R T","correct":"K ER0 EH1 K T","elapsed":"IH0 L AE1 P S T","slice":"S L AY1 S","ones":"W AH1 N Z","teens":"T IY1 N Z","tens":"T EH1 N Z","below":"B IH0 L OW1","british":"B R IH1 T IH0 SH","throw":"TH R OW1","groups":"G R UW1 P S","items":"AY1 T AH0 M Z","scale":"S K EY1 L","x":"EH1 K S","digits":"D IH1 JH AH0 T S","while":"W AY1 L","count":"K AW1 N T","pick":"P IH1 K","y":"W AY1","last":"L AE1 S T","style":"S T AY1 L","natural":"N AE1 CH ER0 AH0 L","o'clock":"AH0 K L AA1 K","past":"P AE1 S T","question":"K W EH1 S CH AH0 N","kind":"K AY1 N D","numeric":"N UW0 M EH1 R IH0 K","locale":"L OW0 K AE1 L","words":"W ER1 D Z","text":"T EH1 K S T","case":"K EY1 S","rand":"R AE1 N D","straight":"S T R EY1 T","mm":"M","fraction":"F R AE1 K SH AH0 N","from":"F R AH1 M","phone":"F OW1 N","prefix":"P R IY1 F IH0 K S","ca":"K AH1","ek":"EH1 K","split":"S P L IH1 T","codes":"K OW1 D Z","ax":"AE1 K S","ae":"EY1","retain":"R IH0 T EY1 N","all":"AO1 L","original":"ER0 IH1 JH AH0 N AH0 L","fractions":"F R AE1 K SH AH0 N Z","independent":"IH2 N D IH0 P EH1 N D AH0 N T","samples":"S AE1 M P AH0 L Z","sample":"S AE1 M P AH0 L","quarters":"K W AO1 R T ER0 Z","eighth":"EY1 T TH","metrics":"M EH1 T R IH0 K S","inch":"IH1 N CH","kilograms":"K IH1 L AH0 G R AE2 M Z","fahrenheit":"F EH1 R AH0 N HH AY2 T","item":"AY1 T AH0 M","fourth":"F AO1 R TH","sixth":"S IH1 K S TH","seventh":"S EH1 V AH0 N TH","ninth":"N AY1 N TH","tenth":"T EH1 N TH","eleventh":"IH0 L EH1 V AH0 N TH","thirteenth":"TH ER1 T IY1 N TH","fourteenth":"F AO1 R T IY1 N TH","fifteenth":"F IH0 F T IY1 N TH","sixteenth":"S IH0 K S T IY1 N TH","eighteenth":"EY0 T IY1 N TH","nineteenth":"N AY1 N T IY1 N TH","thirtieth":"TH ER1 T IY0 AH0 TH","months":"M AH1 N TH S","january":"JH AE1 N Y UW0 EH2 R IY0","february":"F EH1 B Y AH0 W EH2 R IY0","march":"M AA1 R CH","april":"EY1 P R AH0 L","may":"M EY1","june":"JH UW1 N","july":"JH UW2 L AY1","august":"AA1 G AH0 S T","september":"S EH0 P T EH1 M B ER0","october":"AA0 K T OW1 B ER0","november":"N OW0 V EH1 M B ER0","december":"D IH0 S EH1 M B ER0","place":"P L EY1 S","inspection":"IH2 N S P EH1 K SH AH0 N","month":"M AH1 N TH","includes":"IH2 N K L UW1 D Z","spoken":"S P OW1 K AH0 N","source":"S AO1 R S","wrong":"R AO1 NG","right":"R AY1 T","pattern":"P AE1 T ER0 N","no":"N OW1","correction":"K ER0 EH1 K SH AH0 N","quantity":"K W AA1 N T AH0 T IY0","actually":"AE1 K CH UW2 AH0 L IY0","make":"M EY1 K","that":"DH AE1 T","total":"T OW1 T AH0 L","leaves":"L IY1 V Z","but":"B AH1 T","it's":"IH1 T S","delayed":"D IH0 L EY1 D","op":"AA1 P","technician":"T EH0 K N IH1 SH AH0 N","receives":"R AH0 S IY1 V Z","more":"M AO1 R","how":"HH AW1","many":"M EH1 N IY0","there":"DH EH1 R","left":"L EH1 F T","default":"D IH0 F AO1 L T","vs":"V IY1 EH1 S","year":"Y IH1 R","existing":"IH0 G Z IH1 S T IH0 NG","lessons":"L EH1 S AH0 N Z","remain":"R IH0 M EY1 N","unchanged":"AH0 N CH EY1 N JH D","additional":"AH0 D IH1 SH AH0 N AH0 L","specialist":"S P EH1 SH AH0 L AH0 S T","data":"D EY1 T AH0","special":"S P EH1 SH AH0 L","minimal":"M IH1 N AH0 M AH0 L","scene":"S IY1 N","q":"K Y UW1","pool":"P UW1 L","queue":"K Y UW1","round":"R AW1 N D","shuffle":"SH AH1 F AH0 L","weighted":"W EY1 T IH0 D","pair":"P EH1 R","shift":"SH IH1 F T","variants":"V EH1 R IY0 AH0 N T S","filter":"F IH1 L T ER0","options":"AA1 P SH AH0 N Z","deck":"D EH1 K","pop":"P AA1 P","value":"V AE1 L Y UW0","trim":"T R IH1 M","g":"JH IY1","match":"M AE1 CH","given":"G IH1 V AH0 N","some":"S AH1 M","stages":"S T EY1 JH AH0 Z","ids":"AY1 D IY1 Z","phonetic":"F AH0 N EH1 T IH0 K","word":"W ER1 D","values":"V AE1 L Y UW0 Z","group":"G R UW1 P","choices":"CH OY1 S AH0 Z","settings":"S EH1 T IH0 NG Z","vocabulary":"V OW0 K AE1 B Y AH0 L EH2 R IY0","sets":"S EH1 T S","through":"TH R UW1","separately":"S EH1 P ER0 AH0 T L IY0","shuffled":"SH AH1 F AH0 L D","decks":"D EH1 K S","never":"N EH1 V ER0","leave":"L IY1 V","slot":"S L AA1 T","empty":"EH1 M P T IY0","break":"B R EY1 K","used":"Y UW1 Z D","next":"N EH1 K S T","retry":"R IY0 T R AY1","candidate":"K AE1 N D AH0 D EY0 T","name":"N EY1 M","toggle":"T AA1 G AH0 L","tab":"T AE1 B","dataset":"D EY1 T AH0 S EH2 T","counts":"K AW1 N T S","lesson":"L EH1 S AH0 N","mixed":"M IH1 K S T","random":"R AE1 N D AH0 M","session":"S EH1 SH AH0 N","weak":"W IY1 K","free":"F R IY1","target":"T AA1 R G AH0 T","scaled":"S K EY1 L D","solo":"S OW1 L OW2","undefined":"AH2 N D IH0 F AY1 N D","component":"K AH0 M P OW1 N AH0 N T","preserving":"P R AH0 Z ER1 V IH0 NG","hundreds":"HH AH1 N D R AH0 D Z","thousands":"TH AW1 Z AH0 N D Z","mod":"M AO1 D","powers":"P AW1 ER0 Z","keep":"K IY1 P","exemplar":"IH0 G Z EH1 M P L AA0 R","reversible":"R IH0 V ER1 S AH0 B AH0 L","whole":"HH OW1 L","decimals":"D EH1 S AH0 M AH0 L Z","clone":"K L OW1 N","twin":"T W IH1 N","delete":"D IH0 L IY1 T","assign":"AH0 S AY1 N","fallback":"F AO1 L B AE2 K","entries":"EH1 N T R IY0 Z","errors":"EH1 R ER0 Z","slow":"S L OW1","burst":"B ER1 S T","submissions":"S AH0 B M IH1 SH AH0 N Z","already":"AO0 L R EH1 D IY0","recorded":"R AH0 K AO1 R D IH0 D","resuming":"R IH0 Z UW1 M IH0 NG","submit":"S AH0 B M IH1 T","them":"DH EH1 M","twice":"T W AY1 S","legacy":"L EH1 G AH0 S IY0","practice":"P R AE1 K T AH0 S","rounds":"R AW1 N D Z","cannot":"K AE1 N AA0 T","represented":"R EH2 P R IH0 Z EH1 N T IH0 D","flow":"F L OW1","listening":"L IH1 S AH0 N IH0 NG","speaking":"S P IY1 K IH0 NG","any":"EH1 N IY0","within":"W IH0 DH IH1 N","spell":"S P EH1 L","spelling":"S P EH1 L IH0 NG","transition":"T R AE0 N Z IH1 SH AH0 N","won":"W AH1 N","ate":"EY1 T","accent":"AH0 K S EH1 N T","countries":"K AH1 N T R IY0 Z","uk":"Y UW2 K EY1","au":"OW1","noise":"N OY1 Z","environments":"IH0 N V AY1 R AH0 N M AH0 N T S","telephone":"T EH1 L AH0 F OW2 N","cafe":"K AH0 F EY1","factory":"F AE1 K T ER0 IY0","female":"F IY1 M EY2 L","voice":"V OY1 S","names":"N EY1 M Z","samantha":"S AH0 M AE1 N TH AH0","ava":"EY1 V AH0","allison":"AE1 L AH0 S AH0 N","joelle":"JH OW0 EH1 L","google":"G UW1 G AH0 L","english":"IH1 NG G L IH0 SH","selected":"S AH0 L EH1 K T IH0 D","reflex":"R IY1 F L EH0 K S","negative":"N EH1 G AH0 T IH0 V","acceptance":"AE0 K S EH1 P T AH0 N S","action":"AE1 K SH AH0 N","actual":"AE1 K CH AH0 W AH0 L","again":"AH0 G EH1 N","analog":"AE1 N AH0 L AO2 G","assembly":"AH0 S EH1 M B L IY0","backup":"B AE1 K AH2 P","bar":"B AA1 R","baud":"B AO1 D","bit":"B IH1 T","both":"B OW1 TH","box":"B AA1 K S","brake":"B R EY1 K","braking":"B R EY1 K IH0 NG","bus":"B AH1 S","button":"B AH1 T AH0 N","buzzer":"B AH1 Z ER0","byte":"B AY1 T","calibration":"K AE2 L AH0 B R EY1 SH AH0 N","capacitor":"K AH0 P AE1 S AH0 T ER0","carrier":"K AE1 R IY0 ER0","caused":"K AA1 Z D","cell":"S EH1 L","checklist":"CH EH1 K L IH2 S T","clearly":"K L IH1 R L IY0","command":"K AH0 M AE1 N D","compare":"K AH0 M P EH1 R","condition":"K AH0 N D IH1 SH AH0 N","conflict":"K AA1 N F L IH0 K T","connector":"K AH0 N EH1 K T ER0","contact":"K AA1 N T AE2 K T","contract":"K AA1 N T R AE2 K T","converter":"K AH0 N V ER1 T ER0","cooling":"K UW1 L IH0 NG","could":"K UH1 D","counter":"K AW1 N T ER0","coupling":"K AH1 P L IH0 NG","cup":"K AH1 P","device":"D IH0 V AY1 S","devices":"D IH0 V AY1 S AH0 Z","diagram":"D AY1 AH0 G R AE2 M","did":"D IH1 D","digital":"D IH1 JH AH0 T AH0 L","diode":"D AY1 OW2 D","direction":"D ER0 EH1 K SH AH0 N","display":"D IH0 S P L EY1","does":"D AH1 Z","down":"D AW1 N","duct":"D AH1 K T","during":"D UH1 R IH0 NG","estimate":"EH1 S T AH0 M AH0 T","event":"IH0 V EH1 N T","failure":"F EY1 L Y ER0","fan":"F AE1 N","file":"F AY1 L","final":"F AY1 N AH0 L","firmware":"F ER1 M W EH2 R","flag":"F L AE1 G","following":"F AA1 L OW0 IH0 NG","gateway":"G EY1 T W EY2","gauge":"G EY1 JH","gear":"G IH1 R","gearbox":"G IH1 R B AA2 K S","gland":"G L AE1 N D","go":"G OW1","gripper":"G R IH1 P ER2","guard":"G AA1 R D","handover":"HH AE1 N D OW0 V ER0","happen":"HH AE1 P AH0 N","harness":"HH AA1 R N AH0 S","history":"HH IH1 S T ER0 IY0","holder":"HH OW1 L D ER0","hose":"HH OW1 Z","imbalance":"IH0 M B AE1 L AH0 N S","indicator":"IH1 N D AH0 K EY2 T ER0","initial":"IH2 N IH1 SH AH0 L","installation":"IH2 N S T AH0 L EY1 SH AH0 N","interval":"IH1 N T ER0 V AH0 L","investigating":"IH2 N V EH1 S T AH0 G EY2 T IH0 NG","isolation":"AY2 S AH0 L EY1 SH AH0 N","issue":"IH1 SH UW0","jam":"JH AE1 M","jerk":"JH ER1 K","junction":"JH AH1 NG K SH AH0 N","leak":"L IY1 K","light":"L AY1 T","line":"L AY1 N","linear":"L IH1 N IY0 ER0","link":"L IH1 NG K","list":"L IH1 S T","load":"L OW1 D","log":"L AO1 G","loss":"L AO1 S","maintenance":"M EY1 N T AH0 N AH0 N S","marked":"M AA1 R K T","mask":"M AE1 S K","master":"M AE1 S T ER0","material":"M AH0 T IH1 R IY0 AH0 L","maximum":"M AE1 K S AH0 M AH0 M","me":"M IY1","mechanical":"M AH0 K AE1 N IH0 K AH0 L","memory":"M EH1 M ER0 IY0","meter":"M IY1 T ER0","mismatch":"M IH0 S M AE1 CH","model":"M AA1 D AH0 L","mounted":"M AW1 N T AH0 D","mounting":"M AW1 N T IH0 NG","network":"N EH1 T W ER2 K","neutral":"N UW1 T R AH0 L","node":"N OW1 D","occur":"AH0 K ER1","offset":"AO0 F S EH1 T","operator":"AA1 P ER0 EY2 T ER0","package":"P AE1 K AH0 JH","packet":"P AE1 K AH0 T","packing":"P AE1 K IH0 NG","panel":"P AE1 N AH0 L","paper":"P EY1 P ER0","parity":"P EH1 R AH0 T IY0","peak":"P IY1 K","performance":"P ER0 F AO1 R M AH0 N S","period":"P IH1 R IY0 AH0 D","picture":"P IH1 K CH ER0","plan":"P L AE1 N","polling":"P OW1 L IH0 NG","port":"P AO1 R T","prepared":"P R IY0 P EH1 R D","priority":"P R AY0 AO1 R AH0 T IY0","procedure":"P R AH0 S IY1 JH ER0","profile":"P R OW1 F AY2 L","project":"P R AA1 JH EH0 K T","protector":"P R AH0 T EH1 K T ER0","purchase":"P ER1 CH AH0 S","quality":"K W AA1 L AH0 T IY0","quotation":"K W OW0 T EY1 SH AH0 N","ramp":"R AE1 M P","range":"R EY1 N JH","rating":"R EY1 T IH0 NG","ratio":"R EY1 SH IY0 OW2","received":"R AH0 S IY1 V D","recipe":"R EH1 S AH0 P IY0","record":"R AH0 K AO1 R D","recording":"R AH0 K AO1 R D IH0 NG","rectifier":"R EH1 K T AH0 F AY2 ER0","reference":"R EH1 F ER0 AH0 N S","register":"R EH1 JH IH0 S T ER0","regulator":"R EH1 G Y AH0 L EY2 T ER0","repair":"R IH0 P EH1 R","replaced":"R IY2 P L EY1 S T","replacement":"R IH0 P L EY1 S M AH0 N T","report":"R IY0 P AO1 R T","resistor":"R IH0 Z IH1 S T ER0","response":"R IH0 S P AA1 N S","rise":"R AY1 Z","roller":"R OW1 L ER0","rotary":"R OW1 T ER0 IY0","rotation":"R OW0 T EY1 SH AH0 N","scan":"S K AE1 N","schedule":"S K EH1 JH UH0 L","screen":"S K R IY1 N","see":"S IY1","selection":"S AH0 L EH1 K SH AH0 N","send":"S EH1 N D","serial":"S IH1 R IY2 AH0 L","service":"S ER1 V AH0 S","setting":"S EH1 T IH0 NG","settling":"S EH1 T AH0 L IH0 NG","shield":"SH IY1 L D","shipping":"SH IH1 P IH0 NG","shortage":"SH AO1 R T AH0 JH","show":"SH OW1","shown":"SH OW1 N","site":"S AY1 T","size":"S AY1 Z","slave":"S L EY1 V","slip":"S L IH1 P","socket":"S AA1 K AH0 T","software":"S AO1 F T W EH2 R","solid":"S AA1 L AH0 D","spare":"S P EH1 R","specification":"S P EH2 S IH0 F IH0 K EY1 SH AH0 N","spike":"S P AY1 K","standard":"S T AE1 N D ER0 D","starting":"S T AA1 R T IH0 NG","station":"S T EY1 SH AH0 N","step":"S T EH1 P","still":"S T IH1 L","strip":"S T R IH1 P","suction":"S AH1 K SH AH0 N","support":"S AH0 P AO1 R T","surge":"S ER1 JH","take":"T EY1 K","task":"T AE1 S K","ticket":"T IH1 K AH0 T","timeout":"T AY1 M AW2 T","timer":"T AY1 M ER0","tower":"T AW1 ER0","tracking":"T R AE1 K IH0 NG","travel":"T R AE1 V AH0 L","tray":"T R EY1","updated":"AH0 P D EY1 T IH0 D","warranty":"W AO1 R AH0 N T IY0","watchdog":"W AA1 CH D AO2 G","weight":"W EY1 T","when":"W EH1 N","where":"W EH1 R","who":"HH UW1","wire":"W AY1 ER0","write":"R AY1 T","yesterday":"Y EH1 S T ER0 D EY2","along":"AH0 L AO1 NG","always":"AO1 L W EY2 Z","am":"AE1 M","as":"AE1 Z","back":"B AE1 K","before":"B IH0 F AO1 R","carton":"K AA1 R T AH0 N","cartons":"K AA1 R T AH0 N Z","change":"CH EY1 N JH","copy":"K AA1 P IY0","crack":"K R AE1 K","cylinders":"S IH1 L AH0 N D ER0 Z","difference":"D IH1 F ER0 AH0 N S","different":"D IH1 F ER0 AH0 N T","dimensions":"D IH0 M EH1 N SH AH0 N Z","do":"D UW1","dropping":"D R AA1 P IH0 NG","drops":"D R AA1 P S","edge":"EH1 JH","entire":"IH0 N T AY1 ER0","every":"EH1 V ER0 IY0","expect":"IH0 K S P EH1 K T","extend":"IH0 K S T EH1 N D","fall":"F AO1 L","falls":"F AO1 L Z","far":"F AA1 R","finish":"F IH1 N IH0 SH","fully":"F UH1 L IY0","gets":"G EH1 T S","got":"G AA1 T","halfway":"HH AE1 F W EY1","happens":"HH AE1 P AH0 N Z","help":"HH EH1 L P","high":"HH AY1","higher":"HH AY1 ER0","hour":"AW1 ER0","hours":"AW1 ER0 Z","include":"IH2 N K L UW1 D","keeps":"K IY1 P S","latest":"L EY1 T AH0 S T","loaded":"L OW1 D IH0 D","long":"L AO1 NG","lose":"L UW1 Z","mark":"M AA1 R K","meet":"M IY1 T","moving":"M UW1 V IH0 NG","once":"W AH1 N S","online":"AO1 N L AY2 N","packer":"P AE1 K ER0","packs":"P AE1 K S","ran":"R AE1 N","reached":"R IY1 CH T","same":"S EY1 M","say":"S EY1","smaller":"S M AO1 L ER0","speeds":"S P IY1 D Z","started":"S T AA1 R T IH0 D","startup":"S T AA1 R T AH2 P","stay":"S T EY1","stayed":"S T EY1 D","stops":"S T AA1 P S","stuck":"S T AH1 K","tell":"T EH1 L","transfer":"T R AE0 N S F ER1","troubleshoot":"T R AH1 B AH0 L SH UW2 T","update":"AH0 P D EY1 T","using":"Y UW1 Z IH0 NG","video":"V IH1 D IY0 OW0","want":"W AA1 N T","was":"W AA1 Z","well":"W EH1 L","which":"W IH1 CH","why":"W AY1","will":"W IH1 L","without":"W IH0 TH AW1 T","worse":"W ER1 S","yes":"Y EH1 S"};
const ipa={AA:'ɑ',AE:'æ',AH:'ʌ',AO:'ɔ',AW:'aʊ',AY:'aɪ',CH:'tʃ',DH:'ð',EH:'ɛ',ER:'ɝ',EY:'eɪ',IH:'ɪ',IY:'i',JH:'dʒ',NG:'ŋ',OW:'oʊ',OY:'ɔɪ',R:'ɹ',SH:'ʃ',TH:'θ',UH:'ʊ',UW:'u',Y:'j',ZH:'ʒ',G:'ɡ'};
const manual={infeed:'ˈɪn·ˌfid',selector:'sə·ˈlɛk·tɚ',subnet:'ˈsʌb·ˌnɛt',voltage:'ˈvoʊl·tɪdʒ',reset:'ɹiˈsɛt',alarm:'əˈlɑɹm',contactor:'ˈkɑn·tæk·tɚ',inverter:'ɪn·ˈvɝ·tɚ',vfd:'ˌviˌɛfˈdi',earthing:'ˈɝ·θɪŋ',solenoid:'ˈsoʊ·lə·ˌnɔɪd',encoder:'ɛn·ˈkoʊ·dɚ',plc:'ˌpiˌɛlˈsi',hmi:'ˌeɪtʃˌɛmˈaɪ',fieldbus:'ˈfild·bʌs',amps:'æmps',read:'ɹid',use:'juz',thirteen:'ˌθɝˈtin',fourteen:'ˌfɔɹˈtin',fifteen:'ˌfɪfˈtin',sixteen:'ˌsɪksˈtin',seventeen:'ˌsɛ·vən·ˈtin',eighteen:'ˌeɪˈtin',nineteen:'ˌnaɪnˈtin',thirty:'ˈθɝ·ti',forty:'ˈfɔɹ·ti',fifty:'ˈfɪf·ti',sixty:'ˈsɪk·sti',seventy:'ˈsɛ·vən·ti',eighty:'ˈeɪ·ti',ninety:'ˈnaɪn·ti',twenty:'ˈtwɛn·ti',a:'eɪ',the:'ði',and:'ænd',can:'kæn'};
function transcribe(w){
  if(w==='automation')return 'ˌɔ·tə·ˈmeɪ·ʃən';
  if(Object.hasOwn(manual,w))return manual[w].replace(/([^·])([ˌˈ])/g,'$1·$2');
  if(!Object.hasOwn(phones,w))return '待核对';
  const seq=phones[w].split(' '), multi=seq.filter(p=>/\d/.test(p)).length>1;
  let prev=-1;
  const result=seq.map(p=>({AH0:'ə',ER0:'ɚ',IY0:'i'})[p]||ipa[p.replace(/\d/,'')]||p.toLowerCase());
  seq.forEach((p,i)=>{
    if(!/\d/.test(p))return;
    let start=prev<0?0:Math.max(prev+1,i-1);
    if(prev>=0&&seq[start]==='NG')start=i;
    if(prev>=0&&start>prev+1&&/^(?:[BDFGKPT] R|[BFGKP] L|S [KPT])$/.test(seq.slice(start-1,i).join(' ')))start--;
    if(prev>=0&&start===prev+1&&seq[start]==='R'&&start<i&&seq[prev].startsWith('ER'))start=i;
    if(prev>=0)result[start]='·'+result[start];
    if(multi&&!p.endsWith('0'))result[start]=(p.endsWith('1')?'ˈ':'ˌ')+result[start];
    prev=i;
  });
  return result.join('').replace(/([ˈˌ])·/g,'·$1');
}
const weak={a:'ə',an:'ən',the:'ðə',of:'əv',to:'tə',for:'fɚ',and:'ən',can:'kən',you:'jə',are:'ɚ',is:'ɪz',at:'ət',in:'ɪn',we:'wi',or:'ɚ',from:'fɹəm',was:'wəz',your:'jɚ',as:'əz',it:'ɪt',have:'həv'};
const vowel=/^[ˈˌ]?[æɑʌəɚɝɛɪiɔoʊuae]/;
const el=id=>document.getElementById(id),sheet=el('usSheet');
let enabled=false;
try{enabled=localStorage.getItem('usVisual')==='1'}catch{}
function sync(){const b=el('usMode');if(b){b.setAttribute('aria-pressed',String(enabled));b.textContent='美式发音可视化 · '+(enabled?'已开，点词句查看':'开启')}}
function play(text,rate){
  const old=learnRate;
  try{learnRate=rate;learnSpeak(text)}finally{learnRate=old}
}
function show(text,rate=1){
  text=text.replace(/\b24-volt\b/gi,'twenty-four volt');
  const words=Array.from(text.matchAll(/[A-Za-z]+(?:['’][A-Za-z]+)*/g),m=>({raw:m[0],w:m[0].toLowerCase().replace('’',"'"),pos:m.index}));
  if(!words.length)return;
  const last=words.length-1;
  words.forEach((x,i)=>{
    const next=words[i+1];
    x.light=i<last&&Object.hasOwn(weak,x.w)&&!(x.raw==='A'&&/^[A-Z]$|^zero$/i.test(next.w));
    x.sound=x.light?weak[x.w]:transcribe(x.w);
    if(x.light&&vowel.test(transcribe(next.w))){
      if(x.w==='the')x.sound='ði';
      if(x.w==='to')x.sound='tu';
    }
  });
  const rise=/^(can|could|will|would|do|does|did|is|are|have|has|should|may)\b/i.test(text.trim())&&last>0;
  el('usText').textContent=text;
  const box=el('usWords');box.replaceChildren();
  const links=[];
  words.forEach((x,i)=>{
    const next=words[i+1],b=document.createElement('button');
    b.className=i===last?'focus':x.light?'':'strong';
    b.textContent=x.raw;
    const s=document.createElement('small'),e=document.createElement('em');
    s.textContent='/'+x.sound+'/';
    e.textContent=i===last?(last?'主重读':'单读')+(rise?' ↗':' ↘'):x.light?'弱读':'重读';
    b.append(s,e);b.onclick=()=>play(x.raw,.7);box.append(b);
    if(next&&/^[\s-]+$/.test(text.slice(x.pos+x.raw.length,next.pos))&&/[pbtdkɡfvθðszʃʒhmnŋlɹ]$/.test(x.sound)&&vowel.test(next.sound)){
      const link=document.createElement('b');link.textContent='‿';box.append(link);links.push(x.raw+'‿'+next.raw)
    }
  });
  el('usContour').textContent=(rise?'↗ 句尾升调':last?'↘ 句尾降调':'↘ 单读降调')+(links.length?'　'+links.join('、'):'');
  el('usSlow').onclick=()=>play(text,.7);el('usFull').onclick=()=>play(text,1);
  sheet.showModal();sheet.scrollTop=0;window.v5Studio.start(text,words,rate);
}
window.v5Studio.connect(show);
el('usClose').onclick=()=>sheet.close();sheet.onclose=()=>{if(!sheet.open)learnStopSpeech()};
document.addEventListener('click',event=>{
  if(event.target.closest('#usMode')){
    enabled=!enabled;sync();try{localStorage.setItem('usVisual',enabled?'1':'0')}catch{}
  }
  const target=event.target.closest('[data-lr-speak]');
  if(enabled&&target)show(target.dataset.lrSpeak,learnRate);
  const review=event.target.closest('[data-us-review]');
  if(review){window.speechSynthesis?.cancel();show(review.dataset.usReview)}
});
new MutationObserver(sync).observe(el('learnBody'),{childList:true});sync();
})();

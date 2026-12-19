'use strict';
const $=q=>document.querySelector(q);
const icons={
 search:'<circle cx="10.6" cy="10.6" r="7.5"/><path d="m16 16 5 5"/>',
 mark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z"/>',
 globe:'<circle cx="12" cy="12" r="9.25"/><ellipse cx="12" cy="12" rx="4.2" ry="9"/><path d="M3 12h18"/>',
 drop:'<path d="m6 9 6 6 6-6"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 sound:'<path d="M3 9v6h4l5 4V5L7 9ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4q0-2-2-2H4Q2 2 2 4v10q0 2 2 2h1"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 work:'<rect x="2" y="7" height="14" width="20" rx="2"/><path d="M8 7V5q0-2 2-2h4q2 0 2 2v2M2 12q10 4 20 0M12 13v3"/>',
 fire:'<path d="M12 22a8 8 0 0 0 8-8c0-4-2-6-4-8 0 3-1 4-2 4 0-4-2-7-5-8 2 6-5 7-5 13 0 4 4 7 8 7Z"/><path d="M9 21q-2-4 3-8c0 3 5 4 3 8"/>',
 quiz:'<path d="m3 17-1 5 5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0ZM14 6l4 4"/>',
 shuffle:'<path d="M3 7h2c5 0 8 10 13 10h3l-3-3m0 6 3-3M3 17h2q2 0 4-3M15 8l2-1h4l-3-3m0 6 3-3"/>'
};
function ico(name,n=21){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'}
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
function get(k,d){try{return JSON.parse(localStorage.getItem('atlas.'+k))??d}catch{return d}}
function put(k,v){try{localStorage.setItem('atlas.'+k,JSON.stringify(v))}catch{notify(t('仅本次浏览有效','Saved for this visit only','الحفظ للجلسة الحالية فقط'))}}
const langs=['中文','English','العربية'], codes=['zh-Hans','en','ar'];
let L=Number(get('lang',0));if(!langs[L])L=0;
const t=(...values)=>values[L], pick=a=>a[L], keys=Object.keys(subjects);
const groups={
 home:['首页','Home','الرئيسية'],life:['生活与文化','Life & Culture','الحياة والثقافة'],work:['行业词典','Industry Dictionary','قاموس المهن'],
 quiz:['词汇练习','Practice','تدريبات'],saved:['我的收藏','Saved','المفضلة'],find:['搜索结果','Search results','نتائج البحث']
};
const labels={daily:'richang yongyu 句子 محادثة تحية حياه يومية جمل تعارف conversations greetings shopping تسوق',interview:'mianshi wenda 工作 面试 الانترفيو انترفيو الانترفيوهات مقابلة عمل المقابلة الشغل وظيفة مقابلات اسئلة interview jobs',customs:'zhongguo xisu jieri 节日 传统 文化 عادات تقاليد أعياد ثقافة الصين festivals traditions Chinese culture',shared:'zhongai wenhua 文化 中国 埃及 共同 الثقافة المشتركة الصين مصر مصري صيني بين similarities traditions',sayings:'zhongai yanyu أمثال شعبية مصرية صينية مثل مصري proverb',idioms:'changyong تعبير اصطلاحي امثال صينية chengyu idiom',building:'بناء انشاء انشاءات التشييد المقاولات 建设 jianzhu',plastic:'بلاستيك اللدائن suliao',textiles:'غزل نسيج خيوط اقمشة fangzhi textile fabric',cars:'صناعة سيارات سيارة السيارات auto car qiche',trade:'تجاري تجارية بيع تجارة شركات التجارة الدولية business maoyi',travel:'سياحي السياحية سياحة سفر tourist travel luyou'};
const norm=s=>s.toLowerCase().replace(/u:|v(?=[1-5])/g,'u').normalize('NFD').replace(/[\p{M}ـ]/gu,'').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}0-9]+/gu,' ').trim();
const flat=s=>norm(s).replace(/(^| )ال(?=[ء-ي]{3})/g,'$1').replace(/([a-z])[1-5]/g,'$1').replace(/\s/g,'');
const entries=keys.flatMap((k,i)=>raw[k].trim().split('\n').map((line,j)=>{
 const [zh,py,en,ar,cz,ce,ca,aliases='']=line.split('|');
 const main=[zh,py,en,ar,aliases],group=i<6?'life':'work';
 return {k,group,zh,py,en,ar,cz,ce,ca,id:k+'-'+j,fields:[...main,py.toLowerCase().normalize('NFD').replace(/u\u0308/g,'v')].map(flat),index:norm([...main,py.replaceAll('ü','v'),cz,ce,ca,...subjects[k],labels[k],...groups[group],group==='work'?'gongzuo 工作 مصنع المصانع الشغل العمل الوظائف الصناعة work jobs industry':'Chinese language everyday culture'].join(' '))};
}));
const byId=new Map(entries.map(e=>[e.id,e]));
let fav=new Set(get('saved',[]).filter(id=>byId.has(id))),page='home',filter='all',query='',limit=18,quiz=null,currentList=[],menu='',timer,topic='all';
const normTopic=Object.fromEntries(keys.map(k=>[k,[...subjects[k],...labels[k].split(' ')].map(flat)]));
function results(q,p='find',f='all'){
 let src=p==='saved'?[...fav].reverse().map(id=>byId.get(id)):entries.filter(e=>p==='find'||p===e.group);
 if(f!=='all')src=src.filter(e=>e.k===f||e.group===f);
 const v=flat(q),parts=norm(q).split(' ').map(w=>w.replace(/^[ا]ل(?=.{3})/u,''));
 if(!v)return q.trim()?[]:src;
 return src.map(e=>{
 let rank=e.fields.some(x=>x===v)?1:e.fields.some(x=>x.startsWith(v))?2:e.fields.some(x=>x.includes(v))?3:normTopic[e.k].some(x=>x.includes(v))?4:parts.every(w=>e.index.includes(w))?5:0;
 return [e,rank]
 }).filter(a=>a[1]).sort((a,b)=>a[1]-b[1]).map(a=>a[0])
}
function notify(s){const el=$('#status');el.textContent=s;el.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('show'),2600)}
function logo(){return `<a class="brand" href="#home" dir="ltr" aria-label="汉语图鉴 Hanyu Atlas"><img src="assets/logo.svg" width="44" height="44" alt=""><span><strong lang="zh-Hans">汉语图鉴</strong><small>HANYU ATLAS</small></span></a>`}
function nav(){
 const item=p=>`<a href="#${p}" ${page===p?'aria-current="page"':''}>${pick(groups[p])}</a>`;
 $('#top').innerHTML=`<div class="headwrap">${logo()}<nav id="links">${['home','life','work','quiz'].map(item).join('')}</nav>
 <div class="tools"><a class="savedlink" href="#saved" title="${pick(groups.saved)}" aria-label="${pick(groups.saved)}" ${page==='saved'?'aria-current="page"':''}>${ico('mark')}<span>${pick(groups.saved)}</span></a><i></i>
 <div class="lang"><button id="language" data-do="language" aria-label="${t('切换语言','Change language','تغيير اللغة')}" aria-expanded="false" aria-controls="options">${ico('globe')} ${langs[L]} ${ico('drop',15)}</button>
 <div id="options" hidden>${langs.map((s,i)=>`<button data-lang="${i}" lang="${codes[i]}">${s} ${L===i?ico('check',16):''}</button>`).join('')}</div></div>
 <button aria-label="${t('菜单','Menu','القائمة')}" id="hamb" aria-expanded="false" aria-controls="links" data-do="menu">${ico('menu',25)}</button></div></div>`;
 $('#footer').innerHTML=`<div class="wrap">${logo()}<span>${t('中文 · English · العربية','Chinese · English · Arabic','الصينية · الإنجليزية · العربية')}</span><button data-do="about">${t('关于与参考资料','About & sources','عن الموقع والمصادر')}</button></div>`
}
function search(landing=false){
 const hint=landing?t('搜索汉字、拼音、英文或阿拉伯文…','Search Chinese, Pinyin, English or Arabic…','ابحث بالصينية أو البينيين أو الإنجليزية أو العربية…'):t('搜索词语、句子或主题…','Search words, phrases or topics…','ابحث عن كلمة أو جملة أو موضوع…');
 return `<div class="finder"><form role="search" id="search"><label for="q">${ico('search',24)}</label><input id="q" dir="auto" aria-label="${hint}" placeholder="${hint}" autocomplete="off" maxlength="120" spellcheck="false" type="search" value="${esc(query)}">
 <button id="clear" type="button" aria-label="${t('清空','Clear','مسح')}" data-do="clear" ${query?'':'hidden'}>${ico('close')}</button><button class="submit">${t('搜索','Search','بحث')}</button></form>${landing?'<div id="suggest" hidden></div>':''}</div>`
}
function mark(id){const on=fav.has(id),title=on?t('取消收藏','Remove bookmark','إزالة من المفضلة'):t('收藏','Save','حفظ');return `<button class="icon save" title="${title}" aria-pressed="${on}" aria-label="${title}" data-save="${id}">${ico('mark',20)}</button>`}
function sound(id){let label=t('听发音','Listen','اسمع النطق');return `<button class="icon hear" title="${label}" aria-label="${label}" data-voice="${id}">${ico('sound',21)}</button>`}
function decoration(){return '<svg aria-hidden="true" width="78" height="16" viewBox="0 0 78 16" fill="none" stroke="currentColor"><path d="M0 8h53l6-6 6 6-6 6-6-6m6 0 6-6 6 6-6 6-6-6h17"/></svg>'}
function card(p){
 const name=groups[p],total=entries.filter(e=>e.group===p).length;
 return `<a href="#${p}" class="feature ${p}"><div class="photo"></div>
 <div class="featuretext"><span class="categoryIcon">${ico(p==='life'?'book':'work',25)}</span><strong>${pick(name)}</strong><span class="sub" dir="ltr" lang="${L?'zh-Hans':'en'}">${L?name[0]:name[1]}</span></div>
 <div class="count">${total} ${t('个词条','entries','مدخل')}</div></a>`
}
function home(){
 const today=new Date(),d=Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000),all=entries.filter(e=>e.cz&&e.k!=='interview');
 const word=all[d%all.length];
 return `<section class="hero"><div class="intro"><h1>${t('探索汉语之美','Explore Chinese','اكتشف اللغة الصينية')}<span aria-hidden="true" class="seal" lang="zh-Hans">汉语</span></h1>
 <p>${t('Discover Chinese through daily life, culture and work','从日常生活、文化和工作中学习中文','تعلّم الصينية من الحياة اليومية والثقافة والعمل')}</p>
 ${search(true)}<div class="popular"><span>${ico('fire',17)}${t('热门搜索','Popular','الأكثر بحثًا')}</span>${['你好','面试','春节','成语','汽车'].map(s=>`<a lang="zh-Hans" href="#find/${encodeURIComponent(s)}">${s}</a>`).join('')}</div>
 </div></section><div class="wrap landing">
 <h2 class="ornament">${decoration()}${t('探索分类','Explore categories','تصفّح الأقسام')}${decoration()}</h2>
 <div class="features">${card('life')}${card('work')}</div>
 <section class="today"><div><span class="eyebrow">${t('每日一词','Word of the day','كلمة اليوم')}</span><div class="todayhead"><button lang="zh-Hans" data-open="${word.id}">${word.zh}</button>${sound(word.id)}${mark(word.id)}</div><span class="pinyin">${word.py}</span></div><div class="todaymeaning"><p lang="en">${word.en}</p><p lang="ar" dir="rtl">${word.ar}</p></div>
 <a class="primary" href="#quiz">${ico('quiz',18)} ${t('开始练习','Start practicing','ابدأ التدريب')}</a></section>
 </div>`
}
function entry(e){
 return `<article class="entry"><div class="entrytop"><span>${pick(subjects[e.k])}</span><div>${sound(e.id)}${mark(e.id)}</div></div>
 <button class="word" lang="zh-Hans" dir="ltr" data-open="${e.id}">${e.zh}</button>
 <div dir="ltr" class="pinyin">${e.py}</div><div class="translation"><p lang="en" dir="ltr">${e.en}</p><p lang="ar" dir="rtl">${e.ar}</p></div>
 ${e.cz?`<span class="exampletag">${detailLabel(e)}</span>`:''}</article>`
}
function detailLabel(e){return e.k==='interview'?t('参考回答','Sample answer','إجابة مقترحة'):e.k==='sayings'?t('含义对照','Compare meanings','مقارنة المعنى'):['customs','shared'].includes(e.k)?t('文化笔记','Cultural note','ملاحظة ثقافية'):t('例句','Example','مثال')}
function heading(p){
 return `<div class="banner ${p}"><h1>${pick(groups[p])}</h1><p lang="${L?'zh-Hans':'en'}">${groups[p][L?0:1]}</p></div>`
}
function collection(){
 return `${heading(page)}<section class="wrap collection">${search()}<div class="tabs" id="tabs"></div><div id="stats"></div><div class="grid" id="results"></div><div id="more"></div></section>`
}
function display(){
 currentList=results(query,page,filter);
 let categories=page==='life'?keys.slice(0,6):page==='work'?keys.slice(6):['life','work'];
 $('#tabs').innerHTML=['all',...categories].map(k=>`<button aria-pressed="${filter===k}" data-filter="${k}">${k==='all'?t('全部','All','الكل'):pick(subjects[k]||groups[k])}</button>`).join('');
 const n=currentList.length,empty=page==='saved'&&!fav.size;
 $('#stats').innerHTML=`<span role="status">${t('共 '+n+' 个词条',n+' entr'+(n===1?'y':'ies'),n+' نتيجة')}</span>${n?`<button data-do="random">${ico('shuffle',17)} ${t('随机学习','Random entry','مدخل عشوائي')}</button>`:''}`;
 $('#results').innerHTML=n?currentList.slice(0,limit).map(entry).join(''):`<div class="empty">${ico(empty?'mark':'search',40)}<h2>${empty?t('还没有收藏','No saved entries yet','مفيش كلمات محفوظة لسه'):t('没有找到匹配的词条','No matching entries','مفيش نتائج مطابقة')}</h2>
 <p>${empty?t('点击词条上的书签，把它保存在此浏览器中。','Use the bookmark on an entry to save it in this browser.','اضغط علامة الحفظ على أي مدخل عشان تراجعه هنا من نفس المتصفح.'):t('换一个关键词，或试试不带声调的拼音。','Try a shorter phrase or Pinyin without tones.','جرّب كلمة أقصر أو اكتب النطق من غير علامات.')}</p>
 ${empty?`<a class="primary" href="#life">${pick(groups.life)}</a>`:`<button class="primary" data-do="reset">${t('重置筛选','Clear filters','مسح عوامل التصفية')}</button>`}</div>`;
 $('#more').innerHTML=n>limit?`<button class="secondary" data-do="more">${t('加载更多','Load more','عرض المزيد')} · ${n-limit}</button>`:''
}
function suggestions(){
 const list=$('#suggest');if(!list)return;
 list.hidden=!query.trim();if(list.hidden)return;
 const r=results(query),n=r.length;
 list.innerHTML=r.slice(0,4).map(e=>`<button data-open="${e.id}"><strong lang="zh-Hans">${e.zh}</strong><span dir="ltr">${e.py}</span><span dir="auto">${L===2?e.ar:e.en}</span></button>`).join('')+(n?`<a href="#find/${encodeURIComponent(query.trim())}">${t('查看所有结果','View all results','كل النتائج')} (${n})</a>`:`<p>${t('未找到词条，请换个关键词。','No matches. Try a different word.','مفيش نتائج. جرّب كلمة تانية.')}</p>`)
}
function openDialog(body){
 const modal=$('#modal');
 modal.innerHTML=`<button class="icon exit" aria-label="${t('关闭','Close','إغلاق')}" data-do="close">${ico('close',24)}</button>${body}`;if(!modal.open)modal.showModal();modal.scrollTop=0
}
function details(id){
 const e=byId.get(id);if(!e)return;
 const alternatives=entries.filter(other=>other.k===e.k&&other!==e),a=alternatives.filter(o=>entries.indexOf(o)>entries.indexOf(e)).concat(alternatives).slice(0,2);
 openDialog(`<div class="meta">${pick(subjects[e.k])}</div><h2 dir="ltr" lang="zh-Hans" id="detailtitle">${e.zh}</h2><p class="pinyin" dir="ltr">${e.py}</p>
 <div class="actions">${sound(id)}${mark(id)}<button class="icon" title="${t('复制中文','Copy Chinese','نسخ النص الصيني')}" aria-label="${t('复制中文','Copy Chinese','نسخ النص الصيني')}" data-copy="${id}">${ico('copy',19)}</button></div>
 <div class="gloss"><p lang="en" dir="ltr">${e.en}</p><p lang="ar" dir="rtl">${e.ar}</p></div>
 ${e.cz?`<section class="note"><div class="eyebrow">${detailLabel(e)}</div><div class="spoken"><p lang="zh-Hans" dir="ltr">${e.cz}</p>${sound(e.id+'-note')}</div><p lang="en" dir="ltr">${e.ce}</p><p lang="ar" dir="rtl">${e.ca}</p></section>`:''}
 <p class="related-label">${t('相关词条','Related entries','مداخل مرتبطة')}</p><div class="related">${a.map(o=>`<button lang="zh-Hans" data-open="${o.id}">${o.zh}</button>`).join('')}</div><div id="dialogStatus" role="status"></div>`)
}
function about(){
 openDialog(`<h2 id="detailtitle">汉语图鉴</h2><p>${t('面向汉语学习者的中、英、阿三语词典。中埃谚语按相近含义配对，实际用法可能不同。收藏和语言偏好保存在当前浏览器中。朗读需要设备支持普通话。','A Chinese, English and Arabic dictionary for learners. The proverbs are matched by meaning and may differ in use. Saved entries and language preferences stay in this browser. Audio requires a Mandarin voice on your device.','قاموس بالصينية والإنجليزية والعربية. الأمثال متقاربة في المعنى وقد تختلف في الاستخدام. اللغة والمفضلة بتتحفظ في المتصفح الحالي. النطق بيعتمد على توفر صوت الماندرين على جهازك.')}</p>
 <h3>${t('参考资料','Further reading','مصادر للقراءة')}</h3><div class="sources">
 <a href="https://ich.unesco.org/en/RL/spring-festival-social-practices-of-the-chinese-people-in-celebration-of-the-traditional-new-year-02126" target="_blank" rel="noopener">UNESCO · 春节 / Spring Festival</a>
 <a href="https://ich.unesco.org/en/RL/traditional-tea-processing-techniques-and-associated-social-practices-in-china-01884" target="_blank" rel="noopener">UNESCO · 中国茶文化 / Tea culture</a>
 <a href="https://dict.idioms.moe.edu.tw/" target="_blank" rel="noopener">教育部《成語典》 · Dictionary of idioms</a>
 <a href="https://www.zskchq.com/news_view_862.html" target="_blank" rel="noopener">纱线大全 · Textile terms</a>
 <a href="assets/OFL.txt" target="_blank" rel="noopener">Noto CJK · SIL Open Font License</a></div>`)
}
function message(s){if($('#modal').open&&$('#dialogStatus'))$('#dialogStatus').textContent=s;else notify(s)}
function speak(key){
 const e=byId.get(key.replace('-note','')),str=key.endsWith('-note')?e.cz:e.zh;
 const failed=()=>message(t('无法朗读，请在设备上启用普通话语音。','Enable a Mandarin voice on your device to hear this entry.','فعّل صوت اللغة الصينية الماندرين على جهازك لسماع النطق.'));
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return failed();
 const engine=window.speechSynthesis;engine.cancel();
 const utter=new SpeechSynthesisUtterance(str),voices=engine.getVoices();
 const voice=voices.find(v=>/^(zh[-_]CN|cmn[-_]CN|zh[-_]Hans)/i.test(v.lang))||voices.find(v=>/^zh[-_](TW|SG)/i.test(v.lang));
 if(!voice&&voices.length)return failed(); if(voice)utter.voice=voice;
 utter.lang=voice?.lang||'zh-CN';utter.rate=.83;
 utter.onerror=ev=>{if(!['canceled','interrupted'].includes(ev.error))failed()};
 utter.onstart=()=>document.querySelectorAll('[data-voice="'+key+'"]').forEach(b=>b.classList.add('playing'));
 utter.onend=()=>document.querySelectorAll('.playing').forEach(b=>b.classList.remove('playing'));
 document.querySelectorAll('.playing').forEach(b=>b.classList.remove('playing'));
 if($('#dialogStatus'))$('#dialogStatus').textContent='';engine.speak(utter)
}
function shuffle(array){
 const a=[...array];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
function startQuiz(){
 let pool=topic==='saved'?entries.filter(e=>fav.has(e.id)):entries.filter(e=>topic==='all'||e.k===topic);
 if(!pool.length){topic='all';pool=entries}
 const tasks=shuffle(pool).slice(0,10).map(e=>{
 let others=entries.filter(o=>o.k===e.k&&o!==e&&o.ar!==e.ar&&o.en!==e.en);
 return {e,options:shuffle([e,...shuffle(others).slice(0,3)])}
 });
 quiz={tasks,i:0,answer:null,missed:[]};renderQuiz()
}
function renderQuiz(){
 const el=$('#quizbox');
 if(!quiz){
 el.innerHTML=`<span class="largeicon">${ico('quiz',32)}</span><h2>${t('选择练习主题','Choose a practice topic','اختر موضوع التدريب')}</h2><p>${t('看中文，选出正确的英阿释义。每轮最多十题。','Match the Chinese with its English and Arabic meaning. Up to ten questions per round.','اختار المعنى الإنجليزي والعربي الصحيح لكل مدخل صيني. بحد أقصى ١٠ أسئلة في الجولة.')}</p>
 <div class="choice"><select id="topic" aria-label="${t('练习主题','Practice topic','موضوع التدريب')}">${['all',...keys,...(fav.size?['saved']:[])].map(k=>`<option value="${k}" ${topic===k?'selected':''}>${k==='all'?t('全部主题','All topics','كل الموضوعات'):pick(subjects[k]||groups[k])}</option>`).join('')}</select>${ico('drop',19)}</div>
 <button class="primary" data-do="start">${t('开始练习','Start practice','ابدأ التدريب')}</button>`;return}
 const {i,tasks,answer,missed}=quiz,n=tasks.length;
 if(i>=n){
 el.innerHTML=`<h2>${t('本轮得分','Your score','نتيجة الجولة')}</h2><div class="score" dir="ltr">${n-missed.length} / ${n}</div>${missed.length?`<p>${t('点击复习错题','Review your missed entries','راجع الإجابات اللي أخطأت فيها')}</p><div class="related">${missed.map(e=>`<button data-open="${e.id}">${e.zh}</button>`).join('')}</div>`:`<p>${t('全部答对了！','All correct!','كل الإجابات صح!')}</p>`}
 <div class="qactions"><button class="secondary" data-do="restart">${t('更换主题','Change topic','تغيير الموضوع')}</button><button class="primary" data-do="start">${t('再来一轮','Play again','جولة جديدة')}</button></div>`;return}
 const {e,options}=tasks[i];
 el.innerHTML=`<div class="progress"><span>${pick(subjects[e.k])}</span><b dir="ltr">${i+1} / ${n}</b></div><progress value="${i+1}" max="${n}"></progress>
 <h2 class="prompt" lang="zh-Hans">${e.zh} ${sound(e.id)}</h2><div class="pinyin" dir="ltr">${e.py}</div>
 <div class="answers">${options.map(o=>`<button data-answer="${o.id}" ${answer?'disabled':''} class="${answer?(o===e?'right':o.id===answer?'wrong':''):''}"><span lang="en" dir="ltr">${o.en}</span><span lang="ar" dir="rtl">${o.ar}</span></button>`).join('')}</div>
 ${answer?`<p class="feedback" role="status">${answer===e.id?t('答对了！','Correct!','إجابة صحيحة!'):t('正确答案是 ','Correct answer · ','الإجابة الصح هي ')+esc(L===2?e.ar:e.en)}</p>`:''}
 <div class="qactions"><button class="secondary" data-do="restart">${t('更换主题','Change topic','تغيير الموضوع')}</button>${answer?`<button class="primary" data-do="next">${i===n-1?t('查看得分','See score','عرض النتيجة'):t('下一题','Next question','السؤال التالي')}</button>`:''}</div>`
}
function closeMenus(){
 $('#options').hidden=true;$('#language').setAttribute('aria-expanded','false');
 $('#links').classList.remove('open');$('#hamb').setAttribute('aria-expanded','false');menu=''
}
function paint(){
 document.documentElement.lang=codes[L];document.documentElement.dir=L===2?'rtl':'ltr';
 document.title=(page==='home'?'':pick(groups[page])+' · ')+'汉语图鉴 · Hanyu Atlas';
 nav();
 $('#main').innerHTML=page==='home'?home():page==='quiz'?heading('quiz')+'<section class="practice"><div id="quizbox"></div></section>':collection();
 if(page==='quiz')renderQuiz();else if(page!=='home')display();else if(query)suggestions();
}
function route(){
 const [p,value]=location.hash.slice(1).split('/');
 page=Object.hasOwn(groups,p)?p:'home';query='';
 if(page==='find'&&value)try{query=decodeURIComponent(value).slice(0,120)}catch{}
 filter='all';limit=18;quiz=null;menu='';$('#modal').close();paint();window.scrollTo(0,0)
}
function updateList(){limit=18;$('#clear').hidden=!query;if(page==='home')suggestions();else{display();if(page==='find')history.replaceState(null,'','#find/'+encodeURIComponent(query))}}
document.addEventListener('input',e=>{
 if(e.target.id==='q'){query=e.target.value;updateList()}
});
document.addEventListener('change',e=>{if(e.target.id==='topic')topic=e.target.value});
document.addEventListener('submit',e=>{
 if(e.target.id!=='search')return;e.preventDefault();query=$('#q').value.trim();
 if(page==='home'){
 if(query)location.hash='find/'+encodeURIComponent(query);
 else{$('#q').focus();notify(t('请输入搜索内容','Enter a search term','اكتب كلمة للبحث'))}
 }else{
 if(page==='find')history.replaceState(null,'','#find/'+encodeURIComponent(query));updateList();$('#q').blur();$('#stats').scrollIntoView({block:'nearest'})
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('#modal').open){if($('#suggest'))$('#suggest').hidden=true;closeMenus()}
});
document.addEventListener('click',async ev=>{
 const el=ev.target.closest('button,a'),data=el?.dataset||{},action=data.do;
 if(ev.target===$('#modal') && ev.target.getBoundingClientRect){const r=ev.target.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)ev.target.close()}
 if($('#suggest')&&!ev.target.closest('.finder'))$('#suggest').hidden=true;
 if(ev.target.id==='q'&&page==='home')suggestions();
 const was=menu;closeMenus();
 if(!el)return;
 if(el.matches('a[href^="#"]')&&el.hash===location.hash){ev.preventDefault();route();return}
 if(action==='language'&&was!=='language'){$('#options').hidden=false;$('#language').setAttribute('aria-expanded','true');menu=action}
 if(action==='menu'&&was!=='menu'){$('#links').classList.add('open');$('#hamb').setAttribute('aria-expanded','true');menu=action}
 if(data.lang!==undefined){L=Number(data.lang);put('lang',L);paint()}
 if(data.filter){filter=data.filter;limit=18;display()}
 if(data.open)details(data.open);
 if(data.save){
 const id=data.save,on=fav.has(id);if(on)fav.delete(id);else fav.add(id);put('saved',[...fav]);
 document.querySelectorAll('[data-save="'+id+'"]').forEach(btn=>btn.outerHTML=mark(id));
 if(page==='saved')display();
 message(on?t('已取消收藏','Removed from saved','اتحذفت من المفضلة'):t('已收藏','Saved','اتحفظت في المفضلة'))
 }
 if(data.voice)speak(data.voice);
 if(data.copy){
 const str=byId.get(data.copy).zh;
 try{await navigator.clipboard.writeText(str);message(t('已复制','Copied','تم النسخ'))}
 catch{let range=document.createRange();range.selectNodeContents($('#detailtitle'));let sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);message(t('已选中，请复制','Text selected. Use Copy.','النص متحدد. استخدم أمر النسخ.'))}
 }
 if(action==='clear'||action==='reset'){if(action==='reset')filter='all';query='';$('#q').value='';if(page==='find')history.replaceState(null,'','#find');updateList();$('#q').focus()}
 if(action==='more'){let prev=limit;limit+=18;display();document.querySelectorAll('.entry .word')[prev]?.focus({preventScroll:true})}
 if(action==='close')$('#modal').close();
 if(action==='random')details(currentList[Math.floor(Math.random()*currentList.length)].id);
 if(action==='about')about();
 if(action==='start')startQuiz();
 if(action==='restart'){quiz=null;renderQuiz()}
 if(data.answer&&quiz&&!quiz.answer){quiz.answer=data.answer;const e=quiz.tasks[quiz.i].e;if(quiz.answer!==e.id)quiz.missed.push(e);renderQuiz();$('#quizbox [data-do="next"]').focus({preventScroll:true})}
 if(action==='next'){quiz.i++;quiz.answer=null;renderQuiz();$('#quizbox').scrollIntoView({block:'nearest'})}
});
$('#modal').addEventListener('close',()=>{if(window.speechSynthesis)window.speechSynthesis.cancel()});
window.addEventListener('hashchange',route);route();

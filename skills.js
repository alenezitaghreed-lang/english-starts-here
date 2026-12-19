/* English Starts Here — skills: phonics, vocabulary (SRS), grammar, reading, listening, speaking, writing, spelling */
VIEWS.skills=m=>{
 const T=[['phonics','الحروف والنطق','Alphabet & Phonics','🔤'],['vocab','المفردات','Vocabulary','📚'],['grammar','القواعد','Grammar','🧱'],['reading','القراءة','Reading','📖'],['listening','الاستماع','Listening','🎧'],['speaking','التحدث','Speak with Confidence','🎙️'],['writing','الكتابة','Writing','✍️'],['spelling','الإملاء','Spelling & Dictation','🔡']];
 const sp=skillProfile();const map={phonics:'phonics',vocab:'vocab',grammar:'grammar',reading:'reading',listening:'listening',writing:'writing',spelling:'spelling'};
 m.innerHTML=`<h2>المهارات اللغوية</h2><p class="mute">اختاري المهارة التي تريدين التدرب عليها. تظهر نسبة إتقانكِ الحالية من نتائجكِ الفعلية.</p>
 <div class="grid">${T.map(([k,a,e,ic])=>{const p=sp[map[k]];return `<button class="tile" data-go="${k}"><span class="ic">${ic}</span><h3>${a}</h3><p class="en" style="text-align:right">${e}</p>${p!=null?`${barHtml(p)}<small class="mute en">${p}%</small>`:''}</button>`}).join('')}</div>`;
};
/* ---------- PHONICS ---------- */
VIEWS.phonics=(m,arg)=>{
 if(arg&&arg.length===1){letterView(m,arg);return}
 if(arg&&arg.startsWith('act:')){phonicsAct(m,arg.slice(4));return}
 if(arg&&arg.startsWith('pair:')){pairView(m,arg.slice(5));return}
 m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="skills">→ المهارات</button></div><h2>الحروف والنطق <span class="en mute" style="font-size:1rem">Alphabet & Phonics</span></h2>
 <p class="mute">اضغطي على أي حرف لتتعرفي على شكله واسمه وصوته وكلمات تبدأ به. يُقدَّم صوت الحرف من خلال كلمة مفتاحية تبدأ به (وليس اسم الحرف)، لأن المتصفح لا ينطق الأصوات المنفردة بدقة.</p>
 <div class="letters">${D.letters.map(l=>`<button data-go="phonics" data-arg="${l.L}" aria-label="الحرف ${l.L}">${l.L}<small>${l.L.toLowerCase()}</small></button>`).join('')}</div>
 <h3 class="sec">أنشطة صوتية</h3><div class="grid">${[['hear','اختيار الحرف المسموع','🔊'],['case','مطابقة الحروف الكبيرة والصغيرة','🔠'],['begin','صوت بداية الكلمة','⏮️'],['end','صوت نهاية الكلمة','⏭️'],['blend','دمج الأصوات لتكوين كلمة','🧩'],['cvc','قراءة الكلمات الثلاثية CVC','📗'],['digraph','الأصوات المركبة sh ch th','🔗'],['similar','التمييز بين الأصوات المتشابهة','👂']].map(([k,t,ic])=>`<button class="tile" data-go="phonics" data-arg="act:${k}"><span class="ic">${ic}</span><h3>${t}</h3></button>`).join('')}</div>
 <h3 class="sec">صعوبات شائعة لدى المتعلمات العربيات</h3><div class="grid">${D.pairs.map(p=>`<button class="tile" data-go="phonics" data-arg="pair:${p.id}"><span class="ic en" style="font-size:1rem;font-weight:700">${esc(p.id)}</span><h3 class="en">${esc(p.items[0].join(' / '))}</h3><p>${esc(p.tip.split('.')[0])}.</p></button>`).join('')}</div>`;
};
function letterView(m,L){
 const l=D.letters.find(x=>x.L===L);const i=D.letters.indexOf(l);
 m.innerHTML=`<div class="qbox"><div class="row"><button class="btn ghost sm" data-go="phonics">→ كل الحروف</button><span class="sp"></span>${i>0?`<button class="btn ghost sm" data-go="phonics" data-arg="${D.letters[i-1].L}">السابق</button>`:''}${i<25?`<button class="btn ghost sm" data-go="phonics" data-arg="${D.letters[i+1].L}">التالي</button>`:''}</div>
 <div class="card sec" style="text-align:center"><div class="en" style="font:700 6rem/1 Poppins,sans-serif">${l.L}<span style="color:var(--rose-d)">${l.L.toLowerCase()}</span></div>
 <p>اسم الحرف: <b class="en">${esc(l.name)}</b> ${sayBtn(l.L,'الاسم')} · الصوت: <b class="en">${esc(l.ipa)}</b> ${sayBtn(l.say,'كلمة الصوت')}</p><p>${esc(l.sound)}</p>
 <p class="note-box" style="text-align:start">✍️ طريقة الكتابة: ${esc(l.write)}</p></div>
 <div class="grid sec">${l.words.map(w=>`<div class="card" style="text-align:center"><div style="font-size:3.4rem">${esc(w.pic)}</div><b class="en" style="font-size:1.3rem">${esc(w.w)}</b><div>${sayBtn(w.w)}</div></div>`).join('')}</div>
 <div class="card sec"><h3>تدريب قصير</h3><div data-q></div></div></div>`;
 const w=l.words[Math.random()*3|0];const others=pick(D.letters.filter(x=>x.L!==L).flatMap(x=>x.words),3);
 renderQ($('[data-q]',m),{type:'pic',skill:'phonics',q:`Which picture starts with the sound of "${L.toLowerCase()}"? (أي صورة تبدأ بصوت الحرف؟)`,opts:shuffle([w.pic,...others.map(o=>o.pic)]),a:w.pic,why:`${w.w} تبدأ بالحرف ${L}.`},{ctx:'phonics'});
}
function pairView(m,id){
 const p=D.pairs.find(x=>x.id===id);
 const qs=shuffle(p.items).map(([a,b])=>{const t=Math.random()<.5?a:b;return{type:'listen',skill:'phonics',q:'Which word do you hear? (أي كلمة تسمعين؟)',say:t,opts:[a,b],a:t,why:`سمعتِ ${t}. ${p.tip.split('.')[0]}.`,rule:p.id}});
 m.innerHTML=`<div class="qbox"><div class="row"><button class="btn ghost sm" data-go="phonics">→ الحروف والنطق</button></div><h2 class="en" style="margin-top:10px">${esc(p.id)}</h2><p class="note-box">${esc(p.tip)}</p>
 <div class="card sec"><h3>استمعي وقارني</h3>${p.items.map(([a,b])=>`<div class="row" style="margin:6px 0">${sayBtn(a,esc(a))}<span class="mute">↔</span>${sayBtn(b,esc(b))}</div>`).join('')}</div><div class="sec" data-z></div></div>`;
 $('[data-z]',m).innerHTML='<button class="btn rose">ابدئي تدريب التمييز</button>';
 $('[data-z] button',m).onclick=()=>runQuiz($('[data-z]',m),qs,{title:p.id,ctx:'phonics',onEnd:r=>actEnd($('[data-z]',m),r,'PH-'+p.id,'Sound pair '+p.id,'phonics')});
}
function actEnd(el,r,id,name,skill,type='Lesson Quiz'){
 record({type,id,name,skill,score:r.score,max:r.max,secs:r.secs,skills:r.skills,wrong:r.wrong});if(pct(r.score,r.max)>=80)confetti();
 el.innerHTML=`<div class="card pop" style="text-align:center"><div class="en" style="font:700 2.6rem Poppins,sans-serif">${r.score}/${r.max}</div><p>${pct(r.score,r.max)>=80?'Excellent! أداء رائع 🌟':'Keep going! كل محاولة تقربكِ من الإتقان'}</p><div class="row" style="justify-content:center"><button class="btn" data-again>إعادة بأسئلة جديدة</button><button class="btn ghost" data-back>رجوع</button></div></div>`;el.append(sendBox());
 $('[data-again]',el).onclick=()=>render();$('[data-back]',el).onclick=()=>history.length&&go(VIEW==='phonics'?'phonics':VIEW,null);
}
function phonicsAct(m,k){
 const L=D.letters;let qs=[],title='';
 const allW=L.flatMap(l=>l.words.map(w=>({...w,L:l.L})));
 if(k==='hear'){title='اختيار الحرف المسموع';qs=pick(allW,8).map(w=>({type:'listen',skill:'phonics',q:'Listen. What is the first letter? (ما الحرف الأول في الكلمة المسموعة؟)',say:w.w,opts:shuffle([w.w[0].toUpperCase(),...pick(L.filter(x=>x.L!==w.w[0].toUpperCase()),3).map(x=>x.L)]),a:w.w[0].toUpperCase(),why:`الكلمة ${w.w} تبدأ بالحرف ${w.w[0].toUpperCase()}.`}))}
 else if(k==='case'){title='مطابقة الحروف';qs=[0,1,2,3,4].map(()=>{const ls=pick(L,4);return{type:'match',skill:'phonics',q:'Match capital and small letters.',a:ls.map(l=>[l.L,l.L.toLowerCase()]),why:'لكل حرف شكلان: كبير وصغير.'}})}
 else if(k==='begin'){title='صوت بداية الكلمة';qs=pick(allW,8).map(w=>({type:'pic',skill:'phonics',q:`Which picture begins with "${w.w[0]}"?`,opts:shuffle([w.pic,...pick(allW.filter(x=>x.w[0]!==w.w[0]),3).map(x=>x.pic)]),a:w.pic,why:`${w.w} تبدأ بصوت ${w.w[0]}.`}))}
 else if(k==='end'){title='صوت نهاية الكلمة';const cv=Object.values(D.cvc).flat();qs=pick(cv,8).map(w=>({type:'listen',skill:'phonics',q:'Listen. What is the LAST sound? (ما آخر صوت؟)',say:w,opts:shuffle([...new Set([w.at(-1),...pick('bdgkmnpst'.split('').filter(c=>c!==w.at(-1)),3)])]),a:w.at(-1),why:`الكلمة ${w} تنتهي بالحرف ${w.at(-1)}.`}))}
 else if(k==='blend'){title='دمج الأصوات';const cv=Object.values(D.cvc).flat();qs=pick(cv,8).map(w=>({type:'write',skill:'phonics',q:`Blend the sounds: ${w.split('').join(' - ')}  → write the word`,say:w.split('').join('. ')+'. '+w,a:w,why:`${w.split('').join(' + ')} = ${w}`}))}
 else if(k==='cvc'){title='قراءة الكلمات الثلاثية';const cv=Object.values(D.cvc).flat();qs=pick(cv,8).map(w=>{const sameV=cv.filter(x=>x!==w&&(x[0]===w[0]||x[2]===w[2]));return{type:'listen',skill:'phonics',q:'Listen and choose the word you hear.',say:w,opts:shuffle([w,...pick(sameV.length>=3?sameV:cv.filter(x=>x!==w),3)]),a:w,why:`الكلمة هي ${w}: ${w.split('').join(' - ')}.`}})}
 else if(k==='digraph'){title='الأصوات المركبة';const dw=D.digraphs.flatMap(d=>d.words.map(w=>({w,d:d.d})));qs=pick(dw,8).map(x=>({type:'listen',skill:'phonics',q:'Listen. Which sound is in the word?',say:x.w,opts:shuffle([x.d,...pick(D.digraphs.filter(d=>d.d!==x.d&&!x.w.includes(d.d)),3).map(d=>d.d)]),a:x.d,why:`الكلمة ${x.w} فيها الصوت المركب ${x.d}.`}))}
 else if(k==='similar'){title='الأصوات المتشابهة';qs=pick(D.pairs.flatMap(p=>p.items.map(i=>({i,p}))),10).map(({i,p})=>{const t=i[Math.random()*2|0];return{type:'listen',skill:'phonics',q:'Which word do you hear?',say:t,opts:shuffle([...i]),a:t,why:`سمعتِ ${t}. ${p.tip.split('.')[0]}.`,rule:p.id}})}
 m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="phonics">→ الحروف والنطق</button></div><h2 style="margin-top:10px">${title}</h2><div data-z></div>`;
 runQuiz($('[data-z]',m),qs,{title,ctx:'phonics',onEnd:r=>actEnd($('[data-z]',m),r,'PH-'+k,'Phonics: '+k,'phonics')});
}
/* ---------- VOCABULARY + spaced repetition ---------- */
const SRS=[1,3,7,14,30];
function srsSeen(w){if(!S.words[w])S.words[w]={box:0,due:todayStr(),wrong:0,fav:false};save()}
function srsGrade(w,ok){srsSeen(w);const s=S.words[w];if(ok){s.box=Math.min(5,s.box+1);s.due=addDays(todayStr(),SRS[s.box-1])}else{s.box=0;s.wrong++;s.due=addDays(todayStr(),1)}save()}
function dueWords(){const t=todayStr();return Object.entries(S.words).filter(([w,s])=>s.due<=t&&s.box<5||s.wrong>=2&&s.box<2&&s.due<=t).sort((a,b)=>b[1].wrong-a[1].wrong).map(([w])=>D.words.find(x=>x.w===w)).filter(Boolean)}
VIEWS.vocab=(m,arg)=>{
 if(arg==='review'){flashDeck(m,dueWords(),'مراجعة اليوم');return}
 if(arg==='fav'){flashDeck(m,D.words.filter(w=>S.words[w.w]?.fav),'مفضلاتي');return}
 if(arg&&arg.startsWith('quiz:')){vocabQuiz(m,arg.slice(5));return}
 if(arg&&arg.startsWith('list:')){const t=D.topics.find(x=>x.id===arg.slice(5));vocabList(m,t);return}
 if(arg){const t=D.topics.find(x=>x.id===arg);if(t){flashDeck(m,t.words.map(w=>({...w,topic:t.id})),t.ar+' · '+t.en,t);return}}
 const due=dueWords().length,mast=Object.values(S.words).filter(s=>s.box>=3).length,fav=Object.values(S.words).filter(s=>s.fav).length;
 m.innerHTML=`<h2>بنك الكلمات <span class="en mute" style="font-size:1rem">Vocabulary · ${D.words.length} words</span></h2>
 <div class="kpis"><div class="kpi"><b class="en">${Object.keys(S.words).length}</b><span>كلمة تعرفتِ عليها</span></div><div class="kpi"><b class="en">${mast}</b><span>كلمة متقنة</span></div><div class="kpi"><b class="en">${due}</b><span>كلمة للمراجعة اليوم</span></div><div class="kpi"><b class="en">${fav}</b><span>في مفضلاتي</span></div></div>
 <div class="row sec"><button class="btn rose" data-go="vocab" data-arg="review" ${due?'':'disabled'}>مراجعة اليوم (${due})</button><button class="btn ghost" data-go="vocab" data-arg="fav" ${fav?'':'disabled'}>مفضلاتي</button></div>
 <p class="mute" style="font-size:.88rem">المراجعة المتباعدة: تعود الكلمة بعد يوم، ثم 3 أيام، ثم 7، ثم 14، ثم 30 يومًا. الكلمات التي تخطئين فيها تعود أسرع.</p>
 <div class="grid sec">${D.topics.map(t=>{const k=t.words.filter(w=>S.words[w.w]?.box>=3).length;return `<div class="tile"><div class="row"><span class="ic">${esc(t.pic)}</span><div><h3>${esc(t.ar)}</h3><p class="en" style="text-align:right">${esc(t.en)}</p></div></div>${barHtml(k/t.words.length*100)}<small class="mute">${k}/${t.words.length} متقنة</small><div class="row"><button class="btn sm" data-go="vocab" data-arg="${t.id}">البطاقات</button><button class="btn sm ghost" data-go="vocab" data-arg="list:${t.id}">القائمة</button><button class="btn sm ghost" data-go="vocab" data-arg="quiz:${t.id}">اختبار</button></div></div>`}).join('')}</div>`;
};
function vocabList(m,t){m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="vocab">→ بنك الكلمات</button></div><h2 style="margin-top:10px">${esc(t.ar)} · <span class="en">${esc(t.en)}</span></h2>
 <div class="grid w">${t.words.map(w=>`<div class="wcard"><span class="pic">${esc(w.pic)}</span><div style="flex:1"><b class="en">${esc(w.w)}</b> · ${esc(w.ar)} <span class="chip g en">${esc(w.pos)}</span><div class="en mute" style="font-size:.88rem;text-align:left">${esc(w.ex)}</div></div>${sayBtn(w.w)}</div>`).join('')}</div>`}
function flashDeck(m,words,title,topic){
 if(!words.length){m.innerHTML=`<div class="card"><h3>لا توجد كلمات هنا الآن</h3><p>أحسنتِ! عودي لاحقًا.</p><button class="btn" data-go="vocab">بنك الكلمات</button></div>`;return}
 let i=0;
 const draw=()=>{const w=words[i];srsSeen(w.w);const s=S.words[w.w];
  m.innerHTML=`<div class="qbox"><div class="row"><button class="btn ghost sm" data-go="vocab">→ بنك الكلمات</button><span class="sp"></span><span class="chip">${esc(title)}</span><span class="chip g en">${i+1}/${words.length}</span></div>${barHtml((i+1)/words.length*100)}
  <div class="flip sec" id="fc" role="button" tabindex="0" aria-label="اقلبي البطاقة"><div class="in">
   <div class="f"><div class="pic">${esc(w.pic)}</div><div class="w en">${esc(w.w)}</div><span class="chip g en">${esc(w.pos)}</span><small class="mute">اضغطي لقلب البطاقة</small></div>
   <div class="b"><div style="font-size:2rem;font-weight:800">${esc(w.ar)}</div><div class="en" style="font-size:1.15rem">${esc(w.ex)}</div><div>${esc(w.exAr)}</div>${w.tip?`<div style="color:#D9A6AE">💡 ${esc(w.tip)}</div>`:''}</div></div></div>
  <div class="row sec" style="justify-content:center">${sayBtn(w.w,'نطق الكلمة')}${sayBtn(w.ex,'نطق الجملة')}<button class="say" id="fav" aria-pressed="${!!s.fav}">${s.fav?'★ في مفضلاتي':'☆ حفظ في مفضلاتي'}</button></div>
  <div class="row sec" style="justify-content:center"><button class="btn ghost" id="need">أحتاج إلى مراجعتها</button><button class="btn" id="know">أتقنتها ✓</button></div>
  <div class="row" style="margin-top:12px"><button class="btn ghost sm" id="pv" ${i?'':'disabled'}>السابق</button><span class="sp"></span><span class="mute" style="font-size:.85rem">${s.box?`المراجعة التالية: <span class="en">${s.due}</span>`:'كلمة جديدة'}</span><span class="sp"></span><button class="btn ghost sm" id="nx">التالي</button></div></div>`;
  const fc=$('#fc');const flip=()=>fc.classList.toggle('on');fc.onclick=flip;fc.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};
  $('#fav').onclick=()=>{s.fav=!s.fav;save();draw()};
  const nxt=()=>{if(i<words.length-1){i++;draw()}else{checkBadges();m.innerHTML=`<div class="card qbox pop" style="text-align:center"><h2>أنهيتِ المجموعة 🎉</h2><div class="row" style="justify-content:center"><button class="btn" data-go="vocab">بنك الكلمات</button>${topic?`<button class="btn ghost" data-go="vocab" data-arg="quiz:${topic.id}">اختبري نفسكِ</button>`:''}</div></div>`}};
  $('#know').onclick=()=>{srsGrade(w.w,true);beep('ok');nxt()};$('#need').onclick=()=>{srsGrade(w.w,false);beep('tap');nxt()};
  $('#nx').onclick=nxt;$('#pv').onclick=()=>{i--;draw()};
 };draw();
}
function vocabQuiz(m,tid){
 const t=D.topics.find(x=>x.id===tid);const ws=pick(t.words,10);
 const qs=ws.map((w,k)=>{const o=pick(t.words.filter(x=>x.w!==w.w),3);return k%3===0?{type:'pic',skill:'vocab',q:`Choose the picture: ${w.w}`,opts:shuffle([w.pic,...o.map(x=>x.pic)]),a:w.pic,why:`${w.w} = ${w.ar}`,_w:w.w}:k%3===1?{type:'mc',skill:'vocab',q:`What does "${w.w}" mean?`,opts:shuffle([w.ar,...o.map(x=>x.ar)]),a:w.ar,why:`${w.ex} — ${w.exAr}`,_w:w.w}:{type:'listen',skill:'vocab',q:'Listen and choose the word.',say:w.w,opts:shuffle([w.w,...o.map(x=>x.w)]),a:w.w,why:`${w.w} = ${w.ar}`,_w:w.w}});
 m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="vocab">→ بنك الكلمات</button></div><h2 style="margin-top:10px">اختبار: ${esc(t.ar)}</h2><div data-z></div>`;
 runQuiz($('[data-z]',m),qs,{title:t.en,ctx:'vocab',onEnd:r=>{r.answers.forEach(a=>srsGrade(a.q._w,a.ok));actEnd($('[data-z]',m),r,'V-'+t.id,'Vocabulary: '+t.en,'vocab')}});
}
/* ---------- GRAMMAR (Learn – See – Practice – Check) ---------- */
VIEWS.grammar=(m,id)=>{
 const G=D.lessons.filter(l=>(l.lvl===3&&l.n<12)||(l.lvl===4&&l.n<10));
 if(!id){m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="skills">→ المهارات</button></div><h2 style="margin-top:10px">القواعد <span class="en mute" style="font-size:1rem">Grammar</span></h2><p class="mute">كل قاعدة تُقدَّم في أربع خطوات: <b class="en">Learn – See – Practice – Check</b>، بشرح عربي مبسط وألوان توضح أجزاء الجملة.</p>${LEGEND}
  <div class="grid sec">${G.map(l=>`<button class="tile" data-go="grammar" data-arg="${l.id}"><span class="chip g en">${l.id}</span><h3 class="en" style="text-align:right">${esc(l.title)}</h3><p>${esc(l.titleAr)}</p>${S.grammarDone?.[l.id]?'<span class="chip ok">تم التحقق ✓</span>':''}</button>`).join('')}</div>`;return}
 const l=D.lessons.find(x=>x.id===id);let st=0;const names=['Learn','See','Practice','Check'];
 const draw=()=>{m.innerHTML=`<div class="qbox"><div class="row"><button class="btn ghost sm" data-go="grammar">→ القواعد</button><span class="sp"></span><button class="btn ghost sm" data-go="lesson" data-arg="${l.id}">الدرس الكامل</button></div><h2 class="en" style="margin-top:10px" dir="ltr" align="right">${esc(l.title)}</h2><div class="steps">${names.map((n,i)=>`<span class="${i===st?'on':i<st?'done':''} en">${n}</span>`).join('')}</div><div class="sec" id="gb"></div></div>`;const gb=$('#gb');
  const nxt=lbl=>{const r=document.createElement('div');r.className='row';r.style.marginTop='14px';r.innerHTML=`<span class="sp"></span><button class="btn">${lbl}</button>`;gb.append(r);$('button',r).onclick=()=>{st++;draw()}};
  if(st===0){gb.innerHTML=`<div class="card"><h3>Learn · تعلّمي</h3><div class="explain">${esc(l.explain)}</div></div>`;nxt('See · شاهدي')}
  else if(st===1){gb.innerHTML=`<div class="card"><h3>See · شاهدي</h3>${LEGEND}<div style="margin-top:10px">${l.examples.map(x=>`<div class="ex"><div class="t"><span class="en" style="font-size:1.2rem">${partsHtml(x)}</span><span>${esc(x.ar)}</span></div>${sayBtn(x.en)}</div>`).join('')}</div>${(l.mistakes||[]).map(x=>`<div class="ex" style="display:block">❌ <span class="en" style="text-decoration:line-through">${esc(x.wrong)}</span><br>✅ <b class="en">${esc(x.right)}</b><div class="mute">${esc(x.why)}</div></div>`).join('')}</div>`;nxt('Practice · تدربي')}
  else if(st===2){const qs=[...l.guided,...l.independent];gb.innerHTML='<div data-z></div>';runQuiz($('[data-z]',gb),qs,{title:'Practice',ctx:l.id,onEnd:()=>{gb.innerHTML='<div class="card"><p>أنهيتِ التدريب! الآن تحققي من فهمكِ.</p></div>';nxt('Check · تحققي')}})}
  else{const qs=shuffle(l.quiz2).slice(0,5);gb.innerHTML='<div data-z></div>';runQuiz($('[data-z]',gb),qs,{title:'Check',ctx:l.id,onEnd:r=>{S.grammarDone=S.grammarDone||{};S.grammarDone[l.id]=true;save();actEnd($('[data-z]',gb),r,'G-'+l.id,'Grammar check: '+l.title,'grammar')}})}
 };draw();
};
/* ---------- READING ---------- */
VIEWS.reading=(m,id)=>{
 if(!id){m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="skills">→ المهارات</button></div><h2 style="margin-top:10px">مكتبة القراءة <span class="en mute" style="font-size:1rem">Reading Library</span></h2><p class="mute">30 نصًا أصليًا متدرجًا. اضغطي على أي كلمة لمعرفة معناها، وأظهري الترجمة أو أخفيها، ثم أجيبي وحددي الدليل من النص (Find the Evidence).</p>
  ${[1,2,3,4,5].map(lv=>`<h3 class="sec">المستوى ${lv}</h3><div class="grid">${D.reading.filter(r=>r.lvl===lv).map(r=>`<button class="tile" data-go="reading" data-arg="${r.id}"><div class="row"><span class="ic">${esc(r.pic)}</span><div><h3 class="en" style="text-align:right">${esc(r.title)}</h3><p>${esc(r.titleAr)}</p></div></div><div class="row"><span class="chip en">${esc(r.strategy)}</span>${S.readDone[r.id]?`<span class="chip ok">${S.readDone[r.id]}</span>`:''}</div></button>`).join('')}</div>`).join('')}`;return}
 const r=D.reading.find(x=>x.id===id);let showTr=false,mode='read',qi=0,score=0,evOk=0;const t0=Date.now();
 const text=()=>r.text.map((s,i)=>`<p><span class="s" data-s="${i}">${s.split(/(\s+)/).map(t=>/\S/.test(t)?`<span class="w">${esc(t)}</span>`:t).join('')}</span>${showTr?`<span class="tr">${esc(r.ar[i])}</span>`:''}</p>`).join('');
 m.innerHTML=`<div class="qbox"><div class="row"><button class="btn ghost sm" data-go="reading">→ المكتبة</button><span class="sp"></span><span class="chip g">المستوى ${r.lvl}</span><span class="chip en">${esc(r.strategy)}</span></div>
 <div class="card sec"><div class="row"><span style="font-size:3rem">${esc(r.pic)}</span><div><h2 class="en" style="margin:0">${esc(r.title)}</h2><div class="mute">${esc(r.titleAr)}</div></div></div>
  <p><b>قبل القراءة:</b> ${qText(r.pre)}</p><p class="note-box"><b class="en">${esc(r.strategy)}:</b> ${esc(r.strategyAr)}</p>
  <div class="row">${r.vocab.map(v=>`<span class="chip g"><span class="en">${esc(v.w)}</span> = ${esc(v.ar)}</span>`).join('')}</div></div>
 <div class="card sec"><div class="row" style="margin-bottom:10px">${audioBar(r.text.join(' '))}<span class="sp"></span><button class="btn sm ghost" id="trb">إظهار الترجمة</button></div>
  <div class="reader en" id="rd" style="text-align:left"></div><p class="mute" id="gl" style="min-height:1.6em">اضغطي على أي كلمة لمعرفة معناها.</p></div>
 <div class="sec" id="rq"><button class="btn rose" id="startq">ابدئي أسئلة الفهم</button></div></div>`;
 const rd=$('#rd');const paint=()=>{rd.innerHTML=text()};paint();
 $('#trb').onclick=()=>{showTr=!showTr;$('#trb').textContent=showTr?'إخفاء الترجمة':'إظهار الترجمة';paint()};
 rd.onclick=e=>{const s=e.target.closest('[data-s]');if(mode==='ev'&&s){evPick(+s.dataset.s);return}const w=e.target.closest('.w');if(w){const k=w.textContent.toLowerCase().replace(/[^a-z']/g,'');$('#gl').innerHTML=`<b class="en">${esc(k)}</b> = ${esc(r.gloss[k]||r.gloss[k.replace(/'s$/,'')]||'—')} ${sayBtn(k)}`;speak(k)}};
 let evPick=()=>{};
 const ask=()=>{const box=$('#rq');if(qi>=r.qs.length){
   S.readDone[r.id]=`${score}/${r.qs.length}`;save();checkBadges();record({type:'Lesson Quiz',id:r.id,name:'Reading: '+r.title,skill:'reading',score,max:r.qs.length,secs:(Date.now()-t0)/1000});if(score===r.qs.length)confetti();
   box.innerHTML=`<div class="card pop" style="text-align:center"><div class="en" style="font:700 2.4rem Poppins,sans-serif">${score}/${r.qs.length}</div><p>الأدلة الصحيحة من النص: ${evOk}/${r.qs.length}</p><div class="row" style="justify-content:center"><button class="btn" data-go="reading">نص آخر</button><button class="btn ghost" data-go="reading" data-arg="${r.id}">إعادة القراءة</button></div></div>`;box.append(sendBox());return}
  const q=r.qs[qi];box.innerHTML=`<div class="card"><div class="row"><span class="chip g en">${qi+1}/${r.qs.length}</span><span class="chip">أسئلة الفهم</span></div><div data-q style="margin-top:8px"></div><div id="evb"></div><div class="row" style="margin-top:12px"><span class="sp"></span><button class="btn hid" id="nq">التالي</button></div></div>`;
  renderQ($('[data-q]',box),q,{ctx:r.id,onDone:ok=>{if(ok)score++;mode='ev';$$('.s',rd).forEach(s=>s.classList.remove('pick','ev'));
   $('#evb').innerHTML=`<div class="note-box" style="margin-top:12px"><b class="en">Find the Evidence</b> — اضغطي في النص أعلاه على الجملة التي تدعم الإجابة.</div>`;rd.scrollIntoView({behavior:'smooth',block:'center'});
   evPick=i=>{mode='read';const good=i===q.ev;if(good)evOk++;beep(good?'ok':'bad');$(`[data-s="${i}"]`,rd).classList.add('pick');$(`[data-s="${q.ev}"]`,rd).classList.add('ev');
    $('#evb').innerHTML=`<div class="fb ${good?'ok':'bad'}"><b>${good?'أحسنتِ! هذا هو الدليل الصحيح.':'الدليل الصحيح مظلل باللون الأخضر.'}</b><div class="note en">"${esc(r.text[q.ev])}"</div><div class="note">${esc(q.why)}</div></div>`;$('#nq').classList.remove('hid');$('#nq').scrollIntoView({behavior:'smooth',block:'center'})}}});
  $('#nq').onclick=()=>{qi++;$$('.s',rd).forEach(s=>s.classList.remove('pick','ev'));ask()}};
 $('#startq').onclick=ask;
};
/* ---------- LISTENING ---------- */
function speakLines(lines,slow){stopSpeak();let k=0;const nx=()=>{if(k>=lines.length)return;const l=lines[k++];
 try{const u=new SpeechSynthesisUtterance(l.t);u.lang=SET.accent;const vs=VOICES.filter(v=>v.lang.replace('_','-')===SET.accent);const v=vs.length>1&&l.sp==='B'?vs[1]:voiceFor(SET.accent);if(v)u.voice=v;u.pitch=l.sp==='B'?1.25:0.95;u.rate=SET.rate*(slow?.6:1);u.onend=()=>setTimeout(nx,350);u.onerror=nx;speechSynthesis.speak(u)}catch(e){}};nx()}
VIEWS.listening=(m,id)=>{
 const TY={sounds:'أصوات الحروف',words:'كلمات منفردة',phrases:'عبارات قصيرة',sentences:'جمل بسيطة',dialogues:'محادثات يومية',stories:'قصص قصيرة'};
 if(!id){m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="skills">→ المهارات</button></div><h2 style="margin-top:10px">الاستماع <span class="en mute" style="font-size:1rem">Listening</span></h2><p class="mute">30 نشاطًا متدرجًا. يمكنكِ الاستماع بسرعة طبيعية أو بطيئة، واختيار النطق الأمريكي أو البريطاني (حسب الأصوات المتوفرة في جهازكِ). يظهر النص بعد المحاولة.</p>${TTS_OK?'':'<p class="fb bad">المتصفح الحالي لا يدعم النطق الصوتي؛ افتحي المنصة في Chrome أو Safari أو Edge.</p>'}
  ${Object.entries(TY).map(([k,t])=>`<h3 class="sec">${t}</h3><div class="grid">${D.listening.filter(a=>a.type===k).map(a=>`<button class="tile" data-go="listening" data-arg="${a.id}"><span class="chip g en">${a.id} · L${a.lvl}</span><h3 class="en" style="text-align:right">${esc(a.title)}</h3><p>${esc(a.titleAr)}</p>${S.listenDone[a.id]?`<span class="chip ok">${S.listenDone[a.id]}</span>`:''}</button>`).join('')}</div>`).join('')}`;return}
 const a=D.listening.find(x=>x.id===id);const dlg=Array.isArray(a.script);const plain=dlg?a.script.map(l=>l.t).join(' '):a.script;
 m.innerHTML=`<div class="qbox"><div class="row"><button class="btn ghost sm" data-go="listening">→ الاستماع</button><span class="sp"></span><span class="chip g">${TY[a.type]}</span></div>
 <div class="card sec"><h2 class="en" style="margin:0">${esc(a.title)}</h2><p class="mute">${esc(a.titleAr)}</p><p><b>${esc(a.task)}</b></p>
 <div class="row">${dlg?`<button class="say" id="pl">${ICON.play}<span>تشغيل</span></button><button class="say" id="ps">${ICON.slow}<span>بطيء</span></button><button class="say" data-stop="1">${ICON.stop}<span>إيقاف</span></button><select class="inp" style="width:auto;min-height:44px;font-size:.9rem" data-accent><option value="en-US"${SET.accent==='en-US'?' selected':''}>أمريكي</option><option value="en-GB"${SET.accent==='en-GB'?' selected':''}>بريطاني</option></select>`:audioBar(plain)}</div>
 <p class="mute" style="font-size:.85rem">يمكنكِ إعادة الاستماع في أي وقت أثناء الإجابة.</p><div id="tx"></div></div><div class="sec" data-z></div></div>`;
 if(dlg){$('#pl').onclick=()=>speakLines(a.script);$('#ps').onclick=()=>speakLines(a.script,true)}
 const t0=Date.now();
 runQuiz($('[data-z]',m),a.qs,{title:'استمعي وأجيبي',ctx:a.id,onEnd:r=>{S.listenDone[a.id]=`${r.score}/${r.max}`;save();checkBadges();
  $('#tx').innerHTML=`<div class="note-box"><b>النص المسموع:</b>${dlg?a.script.map(l=>`<div class="en" style="text-align:left"><b>${esc(l.sp)}:</b> ${esc(l.t)}</div>`).join(''):`<div class="en" style="text-align:left">${esc(a.script)}</div>`}</div>`;
  actEnd($('[data-z]',m),{...r,secs:(Date.now()-t0)/1000},a.id,'Listening: '+a.title,'listening')}});
};
/* ---------- SPEAKING ---------- */
VIEWS.speaking=(m,id)=>{
 if(!id){m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="skills">→ المهارات</button></div><h2 style="margin-top:10px">Speak with Confidence <span class="mute" style="font-size:1rem">ركن المحادثة</span></h2>
  <p class="mute">لكل موقف نماذج صوتية. اتبعي الخطوات: <b class="en">Listen → Repeat → Record → Compare → Try Again</b>. لا تُخزَّن تسجيلاتكِ في أي قاعدة بيانات، ولا نعطي درجة نطق آلية.</p>
  <div class="grid sec">${D.speaking.map(s=>`<button class="tile" data-go="speaking" data-arg="${s.id}"><div class="row"><span class="ic">${esc(s.pic)}</span><div><h3 class="en" style="text-align:right">${esc(s.title)}</h3><p>${esc(s.titleAr)}</p></div></div>${S.speakDone[s.id]?'<span class="chip ok">تدربتِ ✓</span>':''}</button>`).join('')}</div>`;return}
 const s=D.speaking.find(x=>x.id===id);
 m.innerHTML=`<div class="qbox"><div class="row"><button class="btn ghost sm" data-go="speaking">→ المواقف</button></div>
 <div class="card sec"><div class="row"><span style="font-size:3rem">${esc(s.pic)}</span><div><h2 class="en" style="margin:0">${esc(s.title)}</h2><div class="mute">${esc(s.titleAr)}</div></div></div><p><b>${esc(s.task)}</b></p>
  <div class="steps"><span class="en">1 Listen</span><span class="en">2 Repeat</span><span class="en">3 Record</span><span class="en">4 Compare</span><span class="en">5 Try Again</span></div></div>
 <div class="sec" style="display:grid;gap:12px">${s.lines.map((l,i)=>`<div class="card" data-line="${i}"><div class="row"><span class="chip g en">${i+1}</span><div style="flex:1"><div class="en" style="font-size:1.15rem;font-weight:600;text-align:left">${esc(l.en)}</div><div class="mute">${esc(l.ar)}</div></div></div>
  <div class="row" style="margin-top:10px">${sayBtn(l.en,'استمعي')}<button class="say" data-say="${esc(l.en)}" data-slow="1">${ICON.slow}<span>بطيء</span></button><button class="say" data-rec="${i}">${ICON.mic}<span>سجّلي</span></button><button class="say hid" data-mine="${i}">${ICON.play}<span>صوتي</span></button><button class="say hid" data-cmp="${i}">قارني</button><button class="say" data-asr="${i}">التحقق من كلماتي</button></div><div data-out="${i}"></div></div>`).join('')}</div>
 <div class="card sec"><h3>قوالب مساعدة</h3>${s.frames.map(f=>`<div class="ex"><span class="en">${esc(f)}</span></div>`).join('')}</div>
 <div class="card sec"><h3>تقويمي الذاتي</h3>${['نطقت الكلمات بوضوح.','استخدمت جملة كاملة.','تحدثت بثقة.','أحتاج إلى إعادة المحاولة.'].map((t,i)=>`<label class="row" style="margin:8px 0"><input type="checkbox" data-self="${i}" style="width:22px;height:22px"> ${t}</label>`).join('')}<button class="btn" id="spd">أنهيت التدريب</button></div>
 <p class="mute" style="font-size:.85rem">«التحقق من كلماتي» يستخدم خدمة تحويل الكلام إلى نص التابعة لمنصة Claude (عند توفرها في متصفحكِ وبعد موافقتكِ)، وتعرض الكلمات التي تم التعرف عليها فقط — دون درجة نطق. التسجيل يبقى على جهازكِ ويُحذف عند مغادرة الصفحة.</p></div>`;
 const recs={};let mr=null;
 $$('[data-rec]',m).forEach(b=>b.onclick=async()=>{const i=b.dataset.rec;
  if(mr&&mr.state==='recording'){mr.stop();return}
  try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const ch=[];mr=new MediaRecorder(st);mr.ondataavailable=e=>ch.push(e.data);
   mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());if(recs[i])URL.revokeObjectURL(recs[i]);recs[i]=URL.createObjectURL(new Blob(ch,{type:mr.mimeType}));b.innerHTML=`${ICON.mic}<span>سجّلي مجددًا</span>`;$(`[data-mine="${i}"]`,m).classList.remove('hid');$(`[data-cmp="${i}"]`,m).classList.remove('hid')};
   mr.start();b.innerHTML=`${ICON.stop}<span>إيقاف التسجيل</span>`;setTimeout(()=>{if(mr.state==='recording')mr.stop()},15000)}
  catch(e){$(`[data-out="${i}"]`,m).innerHTML=`<div class="fb bad">التسجيل الصوتي غير متاح في هذا العرض أو لم يُسمح باستخدام الميكروفون. يمكنكِ التدرب بالاستماع والتكرار بصوت عالٍ، أو تجربة «التحقق من كلماتي».</div>`}});
 const playMine=i=>new Promise(r=>{const au=new Audio(recs[i]);au.onended=r;au.onerror=r;au.play().catch(r)});
 $$('[data-mine]',m).forEach(b=>b.onclick=()=>playMine(b.dataset.mine));
 $$('[data-cmp]',m).forEach(b=>b.onclick=async()=>{const i=b.dataset.cmp;await speak(s.lines[i].en);await new Promise(r=>setTimeout(r,400));await playMine(i)});
 let DIC=null,dicTried=false;
 $$('[data-asr]',m).forEach(b=>b.onclick=()=>{const i=+b.dataset.asr,out=$(`[data-out="${i}"]`,m);
  const startIt=d=>{let txt='';d.onFinal&&d.onFinal(({text})=>{txt+=' '+text;showMatch(out,s.lines[i].en,txt)});d.onPartial&&d.onPartial(({text})=>{out.innerHTML=`<p class="mute en">${esc(txt+' '+text)}</p>`});
   d.onState&&d.onState(({state})=>{b.querySelector('span')?b.querySelector('span').textContent=state==='listening'?'جارٍ الاستماع… اضغطي للإيقاف':'التحقق من كلماتي':0;b.textContent=state==='listening'?'جارٍ الاستماع… اضغطي للإيقاف':'التحقق من كلماتي'});
   d.start().catch(e=>{out.innerHTML=`<div class="fb bad">${e.code==='not_granted'?'لم تتم الموافقة على التعرف على الكلام.':'التعرف على الكلام غير متاح الآن.'}</div>`})};
  if(DIC){if(b.textContent.includes('جارٍ')){DIC.stop();return}startIt(DIC);return}
  if(dicTried){out.innerHTML='<div class="fb bad">التعرف على الكلام غير متاح في هذا المتصفح أو الحساب. استخدمي التسجيل والمقارنة بأذنكِ.</div>';return}
  dicTried=true;out.innerHTML='<p class="mute">جارٍ تجهيز التعرف على الكلام… اضغطي الزر مرة أخرى عند جاهزيته.</p>';
  browserDictation().then(d=>{DIC=d;out.innerHTML=d?'<p class="chip ok">جاهز — اضغطي «التحقق من كلماتي» ثم تحدثي.</p>':'<div class="fb bad">التعرف على الكلام غير متاح في هذا المتصفح أو الحساب. استخدمي التسجيل والمقارنة بأذنكِ.</div>'}).catch(()=>{out.innerHTML='<div class="fb bad">التعرف على الكلام غير متاح.</div>'})});
 $('#spd').onclick=()=>{S.speakDone[s.id]=todayStr();save();checkBadges();toast('أحسنتِ! سُجّل تدريبكِ على هذا الموقف ✓','ok')};
};
/* Speech recognition: the browser's own service (in Chrome it sends the audio to Google). Asked once, never stored by us. */
async function browserDictation(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;
 if(LS.get('esh_asr_ok',false)!==true){
  const yes=confirm('التحقق من الكلمات يستخدم خدمة التعرف على الكلام في متصفحكِ.\nفي متصفح Chrome يُرسَل صوتكِ إلى خدمة Google لتحويله إلى نص فقط، ولا تحفظه المنصة ولا يصل للمعلمة.\n\nهل توافقين على الاستخدام؟');
  if(!yes)return null;LS.set('esh_asr_ok',true)}
 let fin=()=>{},par=()=>{},sta=()=>{},rec=null;
 return{onFinal:f=>fin=f,onPartial:f=>par=f,onState:f=>sta=f,
  start(){return new Promise((res,rej)=>{try{rec=new SR();rec.lang=SET.acc||'en-US';rec.interimResults=true;rec.continuous=false;
   rec.onresult=e=>{let p='';for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)fin({text:r[0].transcript});else p+=r[0].transcript}if(p)par({text:p})};
   rec.onerror=e=>{sta({state:'idle',reason:e.error});if(e.error==='not-allowed')rej({code:'not_granted'})};
   rec.onend=()=>sta({state:'idle',reason:'stopped'});rec.onstart=()=>{sta({state:'listening'});res()};rec.start()}catch(e){rej({code:'unavailable'})}})},
  async stop(){try{rec&&rec.stop()}catch(e){}}}
}
function showMatch(out,target,said){const T=norm(target).split(' '),H=new Set(norm(said).split(' '));const hit=T.filter(w=>H.has(w)).length;
 out.innerHTML=`<div class="fb" style="background:var(--soft)"><div>ما تم التعرف عليه: <span class="en">${esc(said.trim())}</span></div><div class="en" style="text-align:left;font-size:1.1rem;margin-top:6px">${T.map(w=>`<span style="color:${H.has(w)?'var(--ok)':'var(--bad)'};font-weight:700">${esc(w)}</span>`).join(' ')}</div><div class="mute">تعرّفنا على ${hit} من ${T.length} كلمات. الكلمات الحمراء: استمعي للنموذج وأعيدي نطقها. (هذا ليس تقييمًا للنطق.)</div></div>`}
/* ---------- WRITING ---------- */
VIEWS.writing=(m,id)=>{
 const W=D.writing;
 if(!id){m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="skills">→ المهارات</button></div><h2 style="margin-top:10px">الكتابة <span class="en mute" style="font-size:1rem">Writing</span></h2>
  <div class="card"><h3 class="en">Picture → Word → Phrase → Sentence → Paragraph</h3><p>صورة ← كلمة ← عبارة ← جملة ← فقرة. ابدئي بسلّم الكتابة ثم انتقلي إلى المهام.</p><button class="btn rose" data-go="writing" data-arg="ladder">سلّم الكتابة</button></div>
  <h3 class="sec">مهام الكتابة المتدرجة</h3><div class="grid">${W.tasks.map(t=>`<button class="tile" data-go="writing" data-arg="${t.id}"><span class="chip g en">${t.id}</span><h3 class="en" style="text-align:right">${esc(t.title)}</h3><p>${esc(t.titleAr)}</p>${S.writeDone[t.id]?'<span class="chip ok">أُنجزت ✓</span>':''}</button>`).join('')}</div>
  <div class="card sec"><h3>قوالب مساعدة</h3><div class="grid w">${W.templates.map(t=>`<div class="ex"><span class="en">${esc(t)}</span></div>`).join('')}</div></div>`;return}
 if(id==='ladder'){let i=0,k=0;const parts=['pic','word','phrase','sentence','paragraph'],lab=['Picture صورة','Word كلمة','Phrase عبارة','Sentence جملة','Paragraph فقرة'];
  const draw=()=>{const L=W.ladder[i];m.innerHTML=`<div class="qbox"><div class="row"><button class="btn ghost sm" data-go="writing">→ الكتابة</button><span class="sp"></span><span class="chip g en">${i+1}/${W.ladder.length}</span></div>
   <div class="card sec">${parts.slice(0,k+1).map((p,j)=>`<div class="ex" style="${j===k?'outline:2px solid var(--gold)':''}"><span class="chip">${lab[j]}</span><div class="t">${p==='pic'?`<span style="font-size:3.5rem">${esc(L.pic)}</span>`:`<span class="en" style="text-align:left;font-size:${1.4-j*.1}rem">${esc(L[p])}</span>`}</div>${p!=='pic'?sayBtn(L[p]):''}</div>`).join('')}
   ${k===3?`<p class="mute">${esc(L.ar)}</p>`:''}${k===4?`<label>جربي كتابة فقرتكِ الخاصة عن الصورة:<textarea class="inp en" id="lw" style="text-align:left"></textarea></label><p class="mute" id="lwc">0 كلمة</p>`:''}</div>
   <div class="row sec">${k<4?`<button class="btn" id="lk">الخطوة التالية: ${lab[k+1]}</button>`:`<button class="btn" id="li">${i<W.ladder.length-1?'صورة جديدة':'إنهاء'}</button>`}</div></div>`;
   const lk=$('#lk');if(lk)lk.onclick=()=>{k++;draw()};const lw=$('#lw');if(lw)lw.oninput=()=>$('#lwc').textContent=(lw.value.trim()?lw.value.trim().split(/\s+/).length:0)+' كلمة';
   const li=$('#li');if(li)li.onclick=()=>{if(i<W.ladder.length-1){i++;k=0;draw()}else go('writing')}};draw();return}
 const t=W.tasks.find(x=>x.id===id);const t0=Date.now();
 m.innerHTML=`<div class="qbox"><div class="row"><button class="btn ghost sm" data-go="writing">→ الكتابة</button></div><h2 class="en" style="margin-top:10px">${esc(t.title)}</h2><p class="mute">${esc(t.titleAr)}</p><p class="note-box">${esc(t.prompt)}</p><div id="wb" class="sec"></div></div>`;
 const wb=$('#wb');
 if(t.items&&t.items.length){runQuiz(wb,t.items,{title:t.title,ctx:t.id,onEnd:r=>{S.writeDone[t.id]=todayStr();save();checkBadges();actEnd(wb,r,t.id,'Writing: '+t.title,'writing')}});return}
 wb.innerHTML=`<div class="card">${t.pic?`<div style="font-size:4rem;text-align:center">${esc(t.pic)}</div>`:''}
  ${t.bank?`<p><b>بنك الكلمات</b> (اضغطي لإضافة الكلمة):</p><div class="row">${t.bank.map(w=>`<button class="tok" data-ins="${esc(w)}">${esc(w)}</button>`).join('')}</div>`:''}
  <details style="margin:10px 0"><summary>قوالب مساعدة</summary>${W.templates.map(x=>`<div class="en mute" style="text-align:left">${esc(x)}</div>`).join('')}</details>
  <textarea class="inp en" id="wt" style="text-align:left" placeholder="Write here…"></textarea><p class="mute" id="wc"></p>${checklist()}
  <div class="row"><button class="btn" id="wdone">أنهيت الكتابة — اعرضي النموذج</button></div><div id="wm"></div></div>`;
 const wt=$('#wt'),dk='esh_w_'+t.id;try{wt.value=localStorage.getItem(dk)||''}catch(e){}
 const cnt=()=>{const v=wt.value.trim();const words=v?v.split(/\s+/).length:0,sents=(v.match(/[.!?](\s|$)/g)||[]).length;$('#wc').textContent=`${words} كلمة · ${sents} جملة${t.minS?` · المطلوب ${t.minS}–${t.maxS} جمل`:''}`;try{localStorage.setItem(dk,wt.value)}catch(e){}};wt.oninput=cnt;cnt();
 $$('[data-ins]',wb).forEach(b=>b.onclick=()=>{const p=wt.selectionStart??wt.value.length;const ins=(p&&!/\s$/.test(wt.value.slice(0,p))?' ':'')+b.dataset.ins+' ';wt.value=wt.value.slice(0,p)+ins+wt.value.slice(p);wt.focus();cnt()});
 $('#wdone').onclick=()=>{if(wt.value.trim().split(/\s+/).length<5){toast('اكتبي محاولتكِ أولًا (5 كلمات على الأقل)');return}
  S.writeDone[t.id]=todayStr();save();checkBadges();$('#wm').innerHTML=`<div class="fb ok"><b>نموذج إجابة</b><div class="en note" style="text-align:left">${esc(t.model||'')}</div><div class="note">قارني كتابتكِ بالنموذج وراجعي قائمة التحقق. لا نصحح الكتابة الحرة آليًا بدرجات؛ يمكن للمعلمة مراجعتها.</div></div>`};
};
/* ---------- SPELLING & DICTATION ---------- */
function misspell(w){const vs='aeiou',out=new Set();const sw=(s,i,c)=>s.slice(0,i)+c+s.slice(i+1);
 for(let i=0;i<w.length&&out.size<6;i++){if(vs.includes(w[i]))out.add(sw(w,i,vs[(vs.indexOf(w[i])+1)%5]));if(i<w.length-1&&w[i]!==w[i+1])out.add(w.slice(0,i)+w[i+1]+w[i]+w.slice(i+2));if(w[i]===w[i+1])out.add(w.slice(0,i)+w.slice(i+1))}
 out.add(w.slice(0,-1));out.delete(w);return pick([...out].filter(x=>x.length>1),3)}
VIEWS.spelling=(m,k)=>{
 const A=[['scramble','ترتيب الحروف المبعثرة','🔀'],['missing','اكتشاف الحرف الناقص','❓'],['listen','استمعي واكتبي الكلمة','🎧'],['choose','اختيار التهجئة الصحيحة','✅'],['seen','الإملاء المنظور','👁️'],['heard','الإملاء المسموع','👂'],['sent','إملاء الجمل القصيرة','📝'],['redo','إعادة كلماتي الخاطئة','🔁']];
 if(!k){m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="skills">→ المهارات</button></div><h2 style="margin-top:10px">الإملاء <span class="en mute" style="font-size:1rem">Spelling & Dictation</span></h2><p class="mute">عند الخطأ نُظهر الحرف الخاطئ والتهجئة الصحيحة، وتعود الكلمة إلى دفتر أخطائكِ لإعادة المحاولة.</p><div class="grid">${A.map(([a,t,ic])=>`<button class="tile" data-go="spelling" data-arg="${a}"><span class="ic">${ic}</span><h3>${t}</h3></button>`).join('')}</div>`;return}
 const W=D.spelling.words,title=A.find(x=>x[0]===k)[1];let qs=[];
 if(k==='scramble')qs=pick(W,8).map(w=>({type:'order',skill:'spelling',q:`Put the letters in order ${w.pic} (رتبي الحروف لتكوين الكلمة)`,a:w.w.split(''),why:`الكلمة: ${w.w}. ${w.hint||''}`}));
 else if(k==='missing')qs=pick(W,8).map(w=>{const i=1+Math.floor(Math.random()*(w.w.length-1));return{type:'fill',skill:'spelling',q:`${w.pic}  ${w.w.slice(0,i)}___${w.w.slice(i+1)}  (اكتبي الحرف الناقص)`,a:w.w[i],why:`الكلمة: ${w.w}. ${w.hint||''}`,say:w.w}});
 else if(k==='listen'||k==='heard')qs=pick(W,8).map(w=>({type:'write',skill:'spelling',q:k==='listen'?`Listen and write the word ${w.pic}`:'Dictation: listen and write the word. (إملاء مسموع)',say:w.w,a:w.w,why:`التهجئة: ${w.w.split('').join('-')}. ${w.hint||''}`}));
 else if(k==='choose')qs=pick(W.filter(w=>w.w.length>3),8).map(w=>({type:'mc',skill:'spelling',q:`Choose the correct spelling ${w.pic}`,opts:shuffle([w.w,...misspell(w.w)]),a:w.w,why:`الصحيح: ${w.w}. ${w.hint||''}`}));
 else if(k==='sent')qs=pick(D.spelling.sentences,6).map(s=>({type:'write',skill:'spelling',q:'Listen and write the sentence. (إملاء جملة)',say:s,a:s,why:`الجملة: ${s}`}));
 else if(k==='redo'){qs=S.mistakes.filter(x=>x.skill==='spelling'&&x.wins<2).slice(0,10).map(x=>x.q);if(!qs.length){m.innerHTML='<div class="card"><p>لا توجد كلمات خاطئة للمراجعة — رائع! 🌟</p><button class="btn" data-go="spelling">رجوع</button></div>';return}}
 m.innerHTML=`<div class="row"><button class="btn ghost sm" data-go="spelling">→ الإملاء</button></div><h2 style="margin-top:10px">${title}</h2><div data-z></div>`;const z=$('[data-z]',m);
 if(k==='seen'){const ws=pick(W,6);let i=0,score=0;const t0=Date.now();const one=()=>{if(i>=ws.length){actEnd(z,{score,max:ws.length,secs:(Date.now()-t0)/1000,skills:{spelling:{c:score,t:ws.length}},wrong:[]},'SP-seen','Visual dictation','spelling');return}
   const w=ws[i];z.innerHTML=`<div class="card qbox" style="text-align:center"><p>انظري إلى الكلمة جيدًا… ستختفي بعد 4 ثوانٍ</p><div style="font-size:3rem">${esc(w.pic)}</div><div class="en" style="font:700 2.6rem Poppins,sans-serif">${esc(w.w)}</div></div>`;
   setTimeout(()=>{z.innerHTML='<div class="card qbox"><div data-q></div><div class="row" style="margin-top:12px"><span class="sp"></span><button class="btn hid" data-x>التالي</button></div></div>';renderQ($('[data-q]',z),{type:'write',skill:'spelling',q:`Write the word you saw ${w.pic}`,a:w.w,why:`التهجئة: ${w.w.split('').join('-')}`},{ctx:'spelling',onDone:ok=>{if(ok)score++;$('[data-x]',z).classList.remove('hid')}});$('[data-x]',z).onclick=()=>{i++;one()}},4000)};one();return}
 runQuiz(z,qs,{title,ctx:'spelling',onEnd:r=>actEnd(z,r,'SP-'+k,'Spelling: '+k,'spelling')});
};

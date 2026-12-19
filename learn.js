/* English Starts Here — home, placement/post tests, learning path, lessons, plan, challenge, mistakes, achievements, certificates, portfolio, feedback */
const HERO_ART=`<svg class="art" viewBox="0 0 520 420" role="img" aria-label="رسم لكتب مكدسة وقبعة تخرج ومسار من الدرجات نحو نجمة">
<defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22406E"/><stop offset="1" stop-color="#172B4D"/></linearGradient>
<linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E7BFC5"/><stop offset="1" stop-color="#C98A95"/></linearGradient>
<linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DCC08D"/><stop offset="1" stop-color="#A9844A"/></linearGradient>
<linearGradient id="gi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EDE5D8"/></linearGradient></defs>
<circle cx="300" cy="190" r="170" fill="url(#g1)"/><circle cx="300" cy="190" r="120" fill="#1E3760"/>
<g opacity=".9"><circle cx="110" cy="70" r="3" fill="#C5A46D"/><circle cx="470" cy="90" r="2.5" fill="#D9A6AE"/><circle cx="430" cy="300" r="3" fill="#C5A46D"/><circle cx="150" cy="330" r="2" fill="#FAF7F2"/></g>
<!-- steps -->
<g><path d="M60 380h90v-26H60z" fill="#C98A95"/><path d="M60 354h90l12-10H72z" fill="#E7BFC5"/>
<path d="M130 350h90v-50h-90z" fill="#A9844A"/><path d="M130 300h90l12-10h-90z" fill="#DCC08D"/>
<path d="M200 296h90v-74h-90z" fill="#C98A95"/><path d="M200 222h90l12-10h-90z" fill="#E7BFC5"/></g>
<!-- books -->
<ellipse cx="380" cy="372" rx="120" ry="12" fill="#0E1C33" opacity=".5"/>
<g><path d="M280 330h200v34H280z" fill="url(#gr)"/><path d="M280 330h200l-10-10H290z" fill="#F1D3D7"/><path d="M466 334h10v26h-10z" fill="url(#gi)"/>
<path d="M300 296h170v34H300z" fill="url(#gg)"/><path d="M300 296h170l-10-10H310z" fill="#EAD5AE"/><path d="M456 300h10v26h-10z" fill="url(#gi)"/>
<path d="M290 262h180v34H290z" fill="#FAF7F2"/><path d="M290 262h180l-10-10H300z" fill="#FFFFFF"/><path d="M290 270h180v4H290z" fill="#D9A6AE"/>
<text x="380" y="288" text-anchor="middle" font-family="Poppins,Arial" font-size="15" font-weight="700" fill="#172B4D">ENGLISH</text></g>
<!-- cap -->
<g><path d="M380 196l-90 34 90 34 90-34z" fill="#0F1F3A"/><path d="M380 196l90 34-90 34z" fill="#172B4D" opacity=".6"/>
<path d="M330 246v22c0 14 100 14 100 0v-22l-50 18z" fill="#22406E"/><path d="M455 236v36" stroke="#C5A46D" stroke-width="3"/><circle cx="455" cy="276" r="7" fill="#C5A46D"/></g>
<!-- star -->
<g transform="translate(250 120)"><path d="M0-34l10 22 24 3-18 16 5 24L0 19l-21 12 5-24-18-16 24-3z" fill="url(#gg)"/><path d="M0-34l10 22 24 3-18 16L0 19z" fill="#EAD5AE" opacity=".6"/></g>
<g font-family="Poppins,Arial" font-weight="700"><text x="120" y="150" font-size="38" fill="#D9A6AE" opacity=".9">A</text><text x="440" y="160" font-size="30" fill="#C5A46D">b</text><text x="170" y="250" font-size="26" fill="#FAF7F2" opacity=".7">c</text></g>
</svg>`;
VIEWS.home=m=>{
 const nl=nextLesson(),pre=!!S.pre;
 const T=[['journey','ابدئي رحلتكِ','Start your journey','🧭'],['placement','اكتشفي مستواكِ','Find your level','🎯'],['continue','متابعة التعلم','Continue learning','▶️'],['path','مساري التعليمي','My learning path','🗺️'],['skills','المهارات اللغوية','Language skills','🧩'],['challenge','تحدي اليوم','Today\'s challenge','🔥'],['games','الألعاب التعليمية','Play & Learn','🎮'],['vocab','بنك الكلمات','Word bank','📚'],['mistakes','مراجعة أخطائي','Review my mistakes','📝'],['achievements','إنجازاتي','My achievements','🏅'],['certificates','شهاداتي','My certificates','🎓']];
 m.innerHTML=`<section class="hero" style="margin-inline:calc(-1*max(4vw,16px));padding-inline:max(4vw,16px)"><div class="in">
 <div><div class="tag en">Small Steps, Big Progress.</div><h1 class="en" style="direction:ltr;text-align:right">Welcome to English Starts Here!</h1>
 <p><b>مرحبًا بكِ في رحلتكِ لتعلم اللغة الإنجليزية.</b><br>كل كلمة تتعلمينها اليوم تقرّبكِ من هدفكِ.<br>تعلمي بطريقتكِ، وتقدمي بخطواتكِ، واستمتعي بإنجازاتكِ.</p>
 <div class="row"><button class="btn rose" data-h="journey">${pre?'متابعة رحلتي':'ابدئي رحلتكِ'}</button>${nl?`<button class="btn ghost" data-go="lesson" data-arg="${nl.id}">الدرس المقترح: <span class="en">${esc(nl.title)}</span></button>`:''}</div>
 <div class="credit">برنامج تأسيسي علاجي رقمي لتنمية مهارات اللغة الإنجليزية لدى طالبات المرحلة الثانوية<br>إعداد وتنفيذ: أ. تغريد هادي المفلح · <span class="en">English Teacher: Taghreed Hadi Al-Muflih</span></div></div>
 ${HERO_ART}</div></section>
 <section class="sec"><div class="row" style="margin-bottom:12px"><h2 style="margin:0">لوحتكِ</h2><span class="sp"></span><span class="chip g">${S.pre?`مستواكِ: ${band(S.pre.pct).ar}`:'لم تختبري مستواكِ بعد'}</span></div>
 <div class="card" style="margin-bottom:16px"><div class="row"><b>نسبة إنجاز البرنامج</b><span class="sp"></span><b class="en">${progressPct()}%</b></div>${barHtml(progressPct())}
 <p class="mute" style="margin:8px 0 0">${D.lessons.filter(l=>lessonState(l.id).done).length} من 60 درسًا مكتملًا · ${Object.values(S.words).filter(w=>w.box>=3).length} كلمة متقنة · ${S.days.length} يوم تعلم</p></div>
 <div class="grid">${T.map(([k,a,e,ic])=>`<button class="tile" data-h="${k}"><span class="ic">${ic}</span><h3>${a}</h3><p class="en" style="text-align:right">${e}</p></button>`).join('')}</div></section>
 ${S.post&&!S.feedback?`<section class="sec card"><h3>شاركينا رأيكِ</h3><p>أنهيتِ الاختبار البعدي. ساعدينا في تطوير المنصة باستبانة قصيرة.</p><button class="btn gold" data-go="feedback">فتح الاستبانة</button></section>`:''}`;
 $$('[data-h]',m).forEach(b=>b.onclick=()=>{const k=b.dataset.h;
  if(k==='journey')go(S.pre?(nl?'lesson':'path'):'test',S.pre?(nl&&nl.id):'pre');
  else if(k==='placement')go('test','pre');else if(k==='continue')nl?go('lesson',nl.id):go('path');else go(k)});
};
/* ---------- placement & post test ---------- */
VIEWS.test=(m,which='pre')=>{
 const T=D.tests[which],prev=S[which];
 const title=which==='pre'?'اختبار تحديد المستوى':'الاختبار البعدي';
 if(which==='post'&&!S.pre){m.innerHTML=`<div class="card"><h2>${title}</h2><p>ابدئي أولًا باختبار تحديد المستوى، ثم يمكنكِ أداء الاختبار البعدي بعد إنهاء رحلتكِ.</p><button class="btn" data-go="test" data-arg="pre">اختبار تحديد المستوى</button></div>`;return}
 m.innerHTML=`<div class="card qbox"><span class="chip">${which==='pre'?'Pre-test':'Post-test'}</span><h2 style="margin-top:8px">${title}</h2>
 <p>40 سؤالًا متدرجًا في: الحروف والأصوات (5)، المفردات (7)، القواعد (7)، القراءة (6)، الاستماع (5)، الإملاء (5)، تكوين الجمل (5).</p>
 <ul><li>سؤال واحد في كل مرة مع شريط تقدم.</li><li>لن تظهر الإجابات الصحيحة أثناء الاختبار — أجيبي بما تعرفين، ولا بأس إن لم تعرفي.</li><li>تحتاجين إلى سماعة أو مكبر صوت لأسئلة الاستماع.</li><li>المدة التقريبية: 25 دقيقة.</li></ul>
 ${prev?`<p class="note-box">أديتِ هذا الاختبار بتاريخ <span class="en">${prev.date}</span> ونتيجتكِ <b class="en">${prev.score}/40</b>. إعادة الاختبار تُسجَّل محاولة جديدة.</p><button class="btn ghost" id="showPrev">عرض نتيجتي السابقة</button> `:''}
 <button class="btn" id="startT">ابدئي الاختبار</button></div>`;
 if(prev)$('#showPrev').onclick=()=>testResult(m,which,prev);
 $('#startT').onclick=()=>{
  const qs=T.questions.map(q=>q);
  runQuiz(m,qs,{reveal:false,title,ctx:which,track:false,onEnd:r=>{
   const skills={};for(const[k,v]of Object.entries(r.skills))skills[k]=pct(v.c,v.t);
   const res={score:r.score,pct:pct(r.score,40),skills,date:todayStr(),secs:Math.round(r.secs),attempt:(prev?.attempt||0)+1};
   if(which==='pre'&&!S.startBand)S.startBand=band(res.pct).ar;
   S[which]=res;save();
   record({type:which==='pre'?'Pre-test':'Post-test',id:which.toUpperCase(),name:title,skill:'all',score:r.score,max:40,secs:r.secs,attempt:res.attempt,skills,wrong:r.wrong});
   if(which==='post')award('posttest',200,'إكمال الاختبار النهائي');else award('pretest',20,'إكمال اختبار تحديد المستوى');
   confetti();testResult(m,which,res)}});
 };
};
function skillBars(sk,cmp){return Object.keys(SKILLS).filter(k=>sk[k]!=null).map(k=>`<div class="hbar"><span>${SKILLS[k]}</span>${barHtml(sk[k])}<b class="en">${sk[k]}%</b></div>${cmp&&cmp[k]!=null?`<div class="hbar mute" style="margin-top:-6px;font-size:.82rem"><span>القبلي</span>${barHtml(cmp[k])}<span class="en">${cmp[k]}%</span></div>`:''}`).join('')}
function testResult(m,which,r){
 const b=band(r.pct),sk=r.skills;const str=Object.keys(sk).filter(k=>sk[k]>=70),need=Object.keys(sk).filter(k=>sk[k]<70);
 const T=D.tests[which];const cmp=which==='post'&&S.pre?S.pre:null;
 m.innerHTML=`<div class="qbox"><div class="card pop" style="text-align:center"><span class="chip g">${which==='pre'?'نتيجة اختبار تحديد المستوى':'نتيجة الاختبار البعدي'}</span>
 <div style="font:700 3.4rem Poppins,sans-serif;margin-top:8px" class="en">${r.score}<span style="font-size:1.6rem;color:var(--mute)"> / 40</span></div>
 <div style="font-size:1.3rem"><b class="en">${r.pct}%</b> · المستوى المقترح: <b>${b.ar}</b> <span class="en mute">(${b.en})</span></div>
 ${cmp?`<p style="font-size:1.15rem">مقدار التحسن: <b class="en" style="color:${r.pct-cmp.pct>=0?'var(--ok)':'var(--bad)'}">${r.pct-cmp.pct>=0?'+':''}${r.pct-cmp.pct}</b> نقطة مئوية (البعدي ${r.pct}% − القبلي ${cmp.pct}%)</p>`:''}
 <p class="mute" style="font-size:.85rem">التصنيف تقديري خاص بالبرنامج ولا يمثل شهادة رسمية لمستويات CEFR.</p></div>
 <div data-sendslot></div><div class="card sec"><h3>تحليل المهارات</h3>${skillBars(sk,cmp?.skills)}</div>
 <div class="grid w sec"><div class="card"><h3>نقاط القوة 🌟</h3>${str.length?`<ul>${str.map(k=>`<li>${SKILLS[k]} (${sk[k]}%)</li>`).join('')}</ul>`:'<p class="mute">ستظهر نقاط قوتكِ مع تقدمكِ.</p>'}</div>
 <div class="card"><h3>مهارات نطوّرها معًا 🌱</h3>${need.length?`<ul>${need.map(k=>`<li>${SKILLS[k]} (${sk[k]}%)</li>`).join('')}</ul>`:'<p class="mute">رائع! أداؤكِ متوازن في جميع المهارات.</p>'}</div></div>
 ${which==='pre'?`<div class="card sec"><h3>خطة تعلمكِ الشخصية</h3><p>ستبدئين من <b>المستوى ${b.lvl}: <span class="en">${LEVELS[b.lvl-1].en}</span></b> — ${LEVELS[b.lvl-1].ar}. وأُعدّت لكِ خطة أسبوعية تركز على: ${need.slice(0,3).map(k=>SKILLS[k]).join('، ')||'الإثراء والتوسع'}.</p><div class="row"><button class="btn rose" data-go="path">ابدئي من مستواكِ</button><button class="btn ghost" data-go="plan">عرض خطتي الأسبوعية</button></div></div>`:
 `<div class="card sec"><div class="row"><button class="btn gold" data-go="certificates">شهاداتي</button><button class="btn ghost" data-go="feedback">استبانة الرضا</button><button class="btn ghost" data-go="portfolio">ملف إنجازي</button></div></div>`}
 <div class="card sec"><h3>مهمتان قصيرتان (تقييم ذاتي أو تقييم المعلمة)</h3><p class="mute">هاتان المهمتان لا تدخلان في الدرجة من 40، ولا تُحفظ كتابتكِ أو صوتكِ في قاعدة البيانات.</p>
  <div class="grid w"><div class="card" style="box-shadow:none"><span class="chip">Speaking</span><p class="en" style="text-align:left;font-weight:600">${esc(T.speaking.prompt)}</p><p>${esc(T.speaking.ar)}</p><ul class="en" style="text-align:left;direction:ltr">${T.speaking.guide.map(g=>`<li>${esc(g)}</li>`).join('')}</ul><button class="btn sm" data-go="speaking">افتحي ركن التحدث للتدريب والتسجيل</button></div>
  <div class="card" style="box-shadow:none"><span class="chip">Writing</span><p class="en" style="text-align:left;font-weight:600">${esc(T.writing.prompt)}</p><p>${esc(T.writing.ar)}</p><ul class="en" style="text-align:left;direction:ltr">${T.writing.guide.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>
   <textarea class="inp en" id="tw" style="text-align:left" placeholder="Write here…"></textarea><p class="mute" id="twc">0 كلمة · الحد الأدنى ${T.writing.minWords||30}</p>
   ${checklist()}</div></div></div></div>`;
 $('[data-sendslot]',m).replaceWith(sendBox());const tw=$('#tw');const dk='esh_tw_'+which;try{tw.value=localStorage.getItem(dk)||''}catch(e){}
 const cnt=()=>{$('#twc').textContent=`${tw.value.trim()?tw.value.trim().split(/\s+/).length:0} كلمة · الحد الأدنى ${T.writing.minWords||30}`;try{localStorage.setItem(dk,tw.value)}catch(e){}};tw.oninput=cnt;cnt();
}
function checklist(){return `<div style="margin-top:10px"><b>قائمة التحقق الذاتي</b>${['بدأت كل جملة بحرف كبير.','أنهيت كل جملة بعلامة ترقيم.','استخدمت جملًا كاملة (فاعل + فعل).','ربطت الأفكار بـ and / but / because.','راجعت تهجئة الكلمات.'].map((t,i)=>`<label class="row" style="margin:6px 0"><input type="checkbox" style="width:20px;height:20px"> ${t}</label>`).join('')}</div>`}
/* ---------- learning path ---------- */
VIEWS.path=m=>{
 const cur=nextLesson();
 m.innerHTML=`<div class="row" style="margin-bottom:6px"><h2 style="margin:0">مساري التعليمي</h2><span class="sp"></span>${S.pre?`<span class="chip g">بدأتِ من: ${band(S.pre.pct).ar}</span>`:`<button class="btn sm rose" data-go="test" data-arg="pre">اكتشفي مستواكِ أولًا</button>`}</div>
 <p class="mute">خمسة مستويات و60 درسًا متدرجًا من <span class="en">Pre-A1</span> إلى <span class="en">A2</span>. مدة كل درس 10–15 دقيقة، والإتقان عند 80% فأكثر.</p>
 ${LEVELS.map(L=>{const ls=D.lessons.filter(l=>l.lvl===L.n);const mc=ls.filter(l=>lessonState(l.id).mastered).length;
  return `<section class="lvl"><div class="lvl-h"><div class="num">${L.n}</div><div style="flex:1"><h3 style="margin:0" class="en" dir="ltr" align="right">Level ${L.n} – ${L.en}</h3><div class="mute">${L.ar} · ${mc}/12 متقن</div>${barHtml(mc/12*100)}</div></div>
  <div class="trail">${ls.map(l=>{const st=lessonState(l.id),u=unlocked(l);return `<button class="node ${st.mastered?'done':''} ${cur&&cur.id===l.id?'cur':''} ${u?'':'lock'}" ${u?`data-go="lesson" data-arg="${l.id}"`:'disabled aria-disabled="true"'}><span class="n">${l.n}${u?'':' 🔒'}</span><b class="en">${esc(l.title)}</b><small>${esc(l.titleAr)}</small>${st.done?`<span class="stars" aria-label="${st.stars} نجوم">${'★'.repeat(st.stars)}${'☆'.repeat(3-st.stars)}</span>`:''}</button>`}).join('')}</div></section>`}).join('')}`;
};
/* ---------- lesson runner ---------- */
const STEPS=['الهدف','الشرح','أمثلة','تدريب موجّه','تدريب مستقل','لعبة','اختبار','بطاقة الخروج'];
function partsHtml(x){return x.parts?x.parts.map(([t,r])=>`<span class="r-${r}">${esc(t)}</span>`).join(' '):esc(x.en)}
const LEGEND=`<div class="legend"><span class="r-s">Subject الفاعل</span><span class="r-v">Verb الفعل</span><span class="r-o">Object المفعول/التكملة</span><span class="r-a">Helper كلمة مساعدة</span></div>`;
VIEWS.lesson=(m,id)=>{
 const l=D.lessons.find(x=>x.id===id);if(!l){go('path');return}
 if(!unlocked(l)){m.innerHTML=`<div class="card"><h2>هذا الدرس مغلق حاليًا 🔒</h2><p>أكملي الدرس السابق أولًا لفتحه.</p><button class="btn" data-go="path">مساري</button></div>`;return}
 S.last=l.id;save();const st=lessonState(l.id);
 let step=0;const t0=Date.now();
 const idx=D.lessons.indexOf(l),prevL=D.lessons[idx-1],nextL=D.lessons[idx+1];
 const shell=body=>{m.innerHTML=`<div class="qbox"><div class="row" style="margin-bottom:8px"><button class="btn ghost sm" data-go="path">→ المسار</button><span class="sp"></span><span class="chip g en">Level ${l.lvl} · Lesson ${l.n}</span></div>
  <h2 style="margin:0" class="en" dir="ltr" align="right">${esc(l.title)}</h2><p class="mute" style="margin:0 0 10px">${esc(l.titleAr)}</p>
  <div class="steps">${STEPS.map((s,i)=>`<span class="${i===step?'on':i<step?'done':''}">${s}</span>`).join('')}</div><div id="lb" style="margin-top:14px"></div>
  <div class="row noprint" style="margin-top:18px">${prevL&&unlocked(prevL)?`<button class="btn ghost sm" data-go="lesson" data-arg="${prevL.id}">الدرس السابق</button>`:''}<span class="sp"></span>${nextL&&unlocked(nextL)?`<button class="btn ghost sm" data-go="lesson" data-arg="${nextL.id}">الدرس التالي</button>`:''}</div></div>`;
  const lb=$('#lb');body(lb)};
 const nav=(lb,label='التالي')=>{const r=document.createElement('div');r.className='row';r.style.marginTop='16px';r.innerHTML=`${step>0?'<button class="btn ghost" data-b>السابق</button>':''}<span class="sp"></span><button class="btn" data-n>${label}</button>`;lb.append(r);
  $('[data-n]',r).onclick=()=>{step++;draw()};const bb=$('[data-b]',r);if(bb)bb.onclick=()=>{step--;draw()}};
 const practice=(lb,qs,title)=>{let i=0;const one=()=>{if(i>=qs.length){lb.innerHTML=`<div class="card"><p>أحسنتِ! أنهيتِ ${title}.</p></div>`;nav(lb);return}
  lb.innerHTML=`<div class="card"><div class="row"><span class="chip">${title}</span><span class="chip g en">${i+1}/${qs.length}</span></div><div data-q style="margin-top:10px"></div><div class="row" style="margin-top:12px"><span class="sp"></span><button class="btn hid" data-x>متابعة</button></div></div>`;
  renderQ($('[data-q]',lb),qs[i],{ctx:l.id,onDone:()=>$('[data-x]',lb).classList.remove('hid')});$('[data-x]',lb).onclick=()=>{i++;one()}};one()};
 const draw=()=>shell(lb=>{
  if(step===0){lb.innerHTML=`<div class="card"><h3>🎯 هدف التعلم</h3><p style="font-size:1.1rem">${esc(l.goal)}</p><h3>✨ تهيئة</h3><p style="font-size:1.1rem">${esc(l.warm)}</p><p class="mute">المدة المقترحة: 10–15 دقيقة · ${st.attempts?`محاولات سابقة: ${st.attempts} · أفضل نتيجة: ${st.best}/5`:'محاولتكِ الأولى'}</p></div>`;nav(lb,'ابدئي الدرس')}
  else if(step===1){lb.innerHTML=`<div class="card"><h3>📘 الشرح</h3><div class="explain">${esc(l.explain)}</div>${l.mistakes?`<h3 style="margin-top:18px">أخطاء شائعة</h3>${l.mistakes.map(x=>`<div class="ex" style="display:block"><div>❌ <span class="en" style="text-decoration:line-through">${esc(x.wrong)}</span></div><div>✅ <b class="en">${esc(x.right)}</b></div><div class="mute">${esc(x.why)}</div></div>`).join('')}`:''}</div>`;nav(lb)}
  else if(step===2){lb.innerHTML=`<div class="card"><div class="row"><h3 style="margin:0">👀 أمثلة</h3><span class="sp"></span>${l.examples.some(x=>x.parts)?LEGEND:''}</div><div style="margin-top:12px">${l.examples.map(x=>`<div class="ex"><span class="pic">${esc(x.pic||'')}</span><div class="t"><span class="en">${partsHtml(x)}</span><span>${esc(x.ar)}</span></div>${sayBtn(x.say||x.en)}</div>`).join('')}</div>${l.passage?`<h3>نص الدرس</h3><div class="ex" style="display:block"><p class="en" style="text-align:left;font-size:1.1rem;margin:0 0 8px">${esc(l.passage)}</p>${audioBar(l.passage)}</div>`:''}</div>`;nav(lb)}
  else if(step===3)practice(lb,l.guided,'تدريب موجّه');
  else if(step===4)practice(lb,l.independent,'تدريب مستقل');
  else if(step===5){lb.innerHTML='<div class="card"><h3>🎮 لعبة سريعة: طابقي الكلمة بمعناها</h3><div data-g></div></div>';
   const q={type:'match',skill:'vocab',q:'Match the words with their meanings.',a:pick(l.pairs,4),why:'أحسنتِ في ربط الكلمات بمعانيها.'};
   renderQ($('[data-g]',lb),q,{ctx:l.id,onDone:()=>nav(lb)})}
  else if(step===6){const useAlt=st.attempts%2===1;const qs=shuffle(useAlt?l.quiz2:l.quiz);
   lb.innerHTML=`${l.passage?`<div class="card" style="margin-bottom:12px"><p class="en" style="text-align:left;margin:0">${esc(l.passage)}</p></div>`:''}<div data-z></div>`;
   runQuiz($('[data-z]',lb),qs,{title:'اختبار الدرس',ctx:l.id,onCorrect:(q)=>award(`q:${l.id}:${useAlt?2:1}:${(useAlt?l.quiz2:l.quiz).indexOf(q)}`,5),onEnd:r=>quizEnd(lb,r)})}
  else if(step===7){lb.innerHTML=`<div class="card"><h3>🎫 بطاقة الخروج</h3><p class="en" style="text-align:left;font-weight:600">${esc(l.exit.q)}</p><textarea class="inp en" id="ex" style="text-align:left;min-height:90px" placeholder="Write your answer…"></textarea><div class="row" style="margin-top:10px"><button class="btn" id="exb">أرسلت إجابتي — اعرضي النموذج</button></div><div id="exm"></div></div>`;
   $('#exb').onclick=()=>{if(!$('#ex').value.trim()){toast('اكتبي إجابتكِ أولًا');return}$('#exm').innerHTML=`<div class="fb ok"><b>إجابة نموذجية</b><span class="en">${esc(l.exit.model)}</span><div class="note">قارني إجابتكِ بالنموذج. لا يوجد تصحيح آلي للكتابة الحرة.</div></div><div class="row" style="margin-top:12px">${nextL&&unlocked(nextL)?`<button class="btn rose" data-go="lesson" data-arg="${nextL.id}">الدرس التالي</button>`:''}<button class="btn ghost" data-go="path">العودة للمسار</button></div>`}}
 });
 const quizEnd=(lb,r)=>{
  st.attempts++;const p=pct(r.score,r.max),ok=p>=80;st.best=Math.max(st.best,r.score);
  const stars=p===100?3:p>=80?2:p>=60?1:0;if(stars>st.stars){S.stars+=stars-st.stars;st.stars=stars}
  if(!st.done){st.done=true;award('lesson:'+l.id,20,'إكمال الدرس')}
  const wasM=st.mastered;if(ok)st.mastered=true;save();
  record({type:l.n===12?(l.lvl===5?'Lesson Quiz':'Weekly Quiz'):'Lesson Quiz',id:l.id,name:l.title,skill:l.skill,score:r.score,max:r.max,secs:(Date.now()-t0)/1000,attempt:st.attempts,skills:r.skills,wrong:r.wrong});
  if(ok&&!wasM){const lv=D.lessons.filter(x=>x.lvl===l.lvl);if(lv.every(x=>lessonState(x.id).mastered)){award('level:'+l.lvl,100,`إكمال المستوى ${l.lvl}`);setTimeout(()=>toast(`🎉 أكملتِ المستوى ${l.lvl}! يمكنكِ طباعة شهادة المستوى من صفحة شهاداتي.`,'ok',6000),1500)}}
  checkBadges();if(ok)confetti();
  lb.innerHTML=`<div class="card pop" style="text-align:center"><div style="font:700 3rem Poppins,sans-serif" class="en">${r.score}/${r.max}</div><div class="stars" style="font-size:1.8rem">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
   <h3>${ok?'Excellent! أتقنتِ الدرس 🎉':'Nice try! اقتربتِ من الإتقان'}</h3><p class="mute">الإتقان عند 80% (4 من 5) فأكثر.</p></div>
   ${ok?'':`<div class="card sec"><h3>شرح أبسط 💡</h3><p class="explain">${esc(l.simple)}</p><p>تدربي قليلًا ثم أعيدي المحاولة — ستأتيكِ أسئلة مختلفة.</p><div data-extra></div></div>`}`;
  const r2=document.createElement('div');r2.className='row';r2.style.marginTop='14px';
  r2.innerHTML=ok?`<span class="sp"></span><button class="btn" data-n>بطاقة الخروج</button>`:`<button class="btn ghost" data-retry>إعادة الاختبار الآن</button><span class="sp"></span><button class="btn" data-n>بطاقة الخروج</button>`;lb.append(r2);lb.append(sendBox());
  $('[data-n]',r2).onclick=()=>{step=7;draw()};const rt=$('[data-retry]',r2);if(rt)rt.onclick=()=>{step=6;draw()};
  if(!ok){const ex=$('[data-extra]',lb);const extra=shuffle([...l.guided,...l.independent]).slice(0,3);let i=0;const one=()=>{if(i>=extra.length){ex.innerHTML='<p class="chip ok">أنهيتِ التدريب الإضافي — جاهزة لإعادة المحاولة!</p>';return}ex.innerHTML='<div data-q></div><button class="btn sm hid" data-x style="margin-top:8px">التالي</button>';renderQ($('[data-q]',ex),extra[i],{ctx:l.id,onDone:()=>$('[data-x]',ex).classList.remove('hid')});$('[data-x]',ex).onclick=()=>{i++;one()}};one()}
 };
 draw();
};
/* ---------- badges ---------- */
const BADGES=[['first','First Step','أول خطوة: أكملتِ أول درس'],['words','Word Explorer','أتقنتِ 50 كلمة'],['grammar','Grammar Star','أتقنتِ دروس المستوى الثالث'],['reading','Reading Champion','أنهيتِ 10 نصوص قراءة'],['listening','Listening Hero','أنهيتِ 10 أنشطة استماع'],['speaking','Confident Speaker','تدربتِ على 5 مواقف تحدث'],['writing','Creative Writer','أنجزتِ 5 مهام كتابة'],['spelling','Spelling Expert','40 إجابة إملائية صحيحة'],['achiever','English Achiever','أتممتِ البرنامج بنجاح']];
const CH_BADGES=[3,7,14,21,30];
function badgeSvg(i,on){const c=['#D9A6AE','#C5A46D','#172B4D','#3F8F6B','#B5707C','#9A7A3F','#22406E','#C98A95','#C5A46D'][i%9];return `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M26 50l-8 26 14-6 8 10 4-26z" fill="#B5707C"/><path d="M54 50l8 26-14-6-8 10-4-26z" fill="#9A7A3F"/><circle cx="40" cy="34" r="28" fill="${c}"/><circle cx="40" cy="34" r="21" fill="none" stroke="#FAF7F2" stroke-width="2" stroke-dasharray="3 3"/><path d="M40 20l4.2 8.6 9.4 1.3-6.8 6.6 1.6 9.4L40 41.5l-8.4 4.4 1.6-9.4-6.8-6.6 9.4-1.3z" fill="#FAF7F2"/></svg>`}
function checkBadges(){
 const has=k=>S.badges[k];const give=(k,name)=>{if(has(k))return;S.badges[k]=todayStr();save();toast(`🏅 شارة جديدة: ${name}`,'ok',5000);confetti()};
 if(D.lessons.some(l=>lessonState(l.id).done))give('first','First Step');
 if(Object.values(S.words).filter(w=>w.box>=3).length>=50)give('words','Word Explorer');
 if(D.lessons.filter(l=>l.lvl===3).every(l=>lessonState(l.id).mastered))give('grammar','Grammar Star');
 if(Object.keys(S.readDone).length>=10)give('reading','Reading Champion');
 if(Object.keys(S.listenDone).length>=10)give('listening','Listening Hero');
 if(Object.keys(S.speakDone).length>=5)give('speaking','Confident Speaker');
 if(Object.keys(S.writeDone).length>=5)give('writing','Creative Writer');
 if((S.skill.spelling?.c||0)>=40)give('spelling','Spelling Expert');
 if(certEligible())give('achiever','English Achiever');
 const cd=Object.keys(S.challenge).length;CH_BADGES.forEach(n=>{if(cd>=n)give('ch'+n,`${n}-Day Challenge`)});
}
VIEWS.achievements=m=>{
 checkBadges();const cd=Object.keys(S.challenge).length;
 m.innerHTML=`<h2>إنجازاتي</h2><div class="kpis"><div class="kpi"><b class="en">${S.xp}</b><span>نقطة</span></div><div class="kpi"><b class="en">${S.stars}</b><span>نجمة</span></div><div class="kpi"><b class="en">${S.streak}</b><span>أيام متتالية</span></div><div class="kpi"><b class="en">${S.days.length}</b><span>إجمالي أيام التعلم</span></div><div class="kpi"><b class="en">${Object.keys(S.badges).length}</b><span>شارة</span></div><div class="kpi"><b class="en">${Math.round(S.time/60)}</b><span>دقيقة تعلم</span></div></div>
 <h3 class="sec">الشارات الرقمية</h3><div class="grid">${BADGES.map(([k,n,d],i)=>`<div class="badge ${S.badges[k]?'':'off'}">${badgeSvg(i)}<b class="en">${n}</b><small class="mute">${d}</small>${S.badges[k]?`<span class="chip ok en">${S.badges[k]}</span>`:''}</div>`).join('')}</div>
 <h3 class="sec">شارات تحدي 30 يومًا (${cd}/30)</h3><div class="grid">${CH_BADGES.map((n,i)=>`<div class="badge ${S.badges['ch'+n]?'':'off'}">${badgeSvg(i+3)}<b class="en">${n}-Day Challenge</b><small class="mute">أكملتِ ${n} يومًا</small></div>`).join('')}</div>
 <div class="card sec"><h3>نظام النقاط</h3><div class="tw"><table><tbody>${[['إكمال الدرس',20],['الإجابة الصحيحة (مرة واحدة لكل سؤال)',5],['إكمال التحدي اليومي',30],['إتقان مهارة',50],['إكمال مستوى',100],['إكمال الاختبار النهائي',200]].map(([a,b])=>`<tr><td>${a}</td><td class="en">${b}</td></tr>`).join('')}</tbody></table></div><p class="mute" style="font-size:.88rem">كل إنجاز يُكافأ مرة واحدة فقط. لا يوجد ترتيب علني بين الطالبات — المنافسة مع نفسكِ.</p></div>`;
};
/* ---------- smart plan ---------- */
function skillProfile(){
 const out={};for(const k of ['phonics','vocab','grammar','reading','listening','spelling','sentence','writing']){
  const pre=S.pre?.skills?.[k];const a=S.skill[k];const act=a&&a.t>=5?pct(a.c,a.t):null;
  out[k]=act!=null&&pre!=null?Math.round(pre*.4+act*.6):act!=null?act:pre!=null?pre:null}
 return out}
const DEST={phonics:'phonics',vocab:'vocab',grammar:'grammar',reading:'reading',listening:'listening',spelling:'spelling',sentence:'writing',writing:'writing',speaking:'speaking'};
function catOf(p){return p==null?['لم تُقيَّم بعد','g','ابدئي بنشاط في هذه المهارة']:p<50?['دروس تأسيسية مكثفة','','ابدئي بالدروس التأسيسية وكرري التدريب']:p<70?['تدريبات علاجية إضافية','','تدربي يوميًا 10 دقائق']:p<80?['مراجعة مركزة','g','راجعي الأخطاء والنقاط الدقيقة']:['انتقال وإثراء','ok','انتقلي للمستوى التالي وجربي الأنشطة الإثرائية']}
VIEWS.plan=m=>{
 const sp=skillProfile();const order=Object.entries(sp).sort((a,b)=>(a[1]??-1)-(b[1]??-1)).map(x=>x[0]);const weak=order.slice(0,3);
 const nl=nextLesson();
 const days=[['الأحد',['vocab','phonics'],'المفردات والنطق'],['الإثنين',['grammar','writing'],'القواعد والكتابة'],['الثلاثاء',['reading'],'القراءة والفهم'],['الأربعاء',['listening','speaking'],'الاستماع والتحدث'],['الخميس',['review'],'مراجعة واختبار أسبوعي'],['الجمعة',['mistakes'],'مراجعة اختيارية'],['السبت',['games'],'ألعاب تعليمية']];
 const lab={review:'مراجعة الأخطاء + اختبار الدرس',mistakes:'دفتر أخطائي',games:'الألعاب'},dst={review:'mistakes',mistakes:'mistakes',games:'games'};
 m.innerHTML=`<h2>خطتي العلاجية الذكية <span class="en mute" style="font-size:1rem">My Learning Plan</span></h2>
 <p class="mute">تُحدَّث الخطة تلقائيًا من نتيجة اختبار تحديد المستوى ونتائج أنشطتكِ الفعلية.</p>
 ${!S.pre?`<div class="note-box">لم تؤدي اختبار تحديد المستوى بعد. <button class="btn sm rose" data-go="test" data-arg="pre">اكتشفي مستواكِ</button></div>`:''}
 <div class="card sec"><h3>مستوى كل مهارة</h3><div class="tw"><table class="stack"><thead><tr><th>المهارة</th><th>النسبة</th><th>التوجيه</th><th>الإجراء</th><th></th></tr></thead><tbody>
 ${Object.entries(sp).map(([k,p])=>{const c=catOf(p);return `<tr><td>${SKILLS[k]}</td><td class="en">${p==null?'—':p+'%'}</td><td><span class="chip ${c[1]}">${c[0]}</span></td><td>${c[2]}</td><td><button class="btn sm ghost" data-go="${DEST[k]}">ابدئي</button></td></tr>`}).join('')}</tbody></table></div></div>
 <div class="card sec"><h3>جدولي الأسبوعي</h3><div class="tw"><table class="stack"><thead><tr><th>اليوم</th><th>التركيز</th><th>أنشطة مقترحة لكِ</th></tr></thead><tbody>
 ${days.map(([d,ks,t])=>`<tr><td><b>${d}</b></td><td>${t}</td><td><div class="row">${ks.map(k=>`<button class="btn sm ${weak.includes(k)?'rose':'ghost'}" data-go="${dst[k]||DEST[k]}">${lab[k]||SKILLS[k]}${weak.includes(k)?' · أولوية':''}</button>`).join('')}${nl&&d!=='السبت'&&d!=='الجمعة'?`<button class="btn sm ghost" data-go="lesson" data-arg="${nl.id}">درس اليوم</button>`:''}</div></td></tr>`).join('')}</tbody></table></div>
 <p class="mute" style="font-size:.88rem">المهارات ذات الأولوية لكِ الآن: ${weak.map(k=>SKILLS[k]).join('، ')}.</p></div>`;
};
/* ---------- 30-day challenge ---------- */
function challengeDay(d){
 const W=D.words,words=W.slice((d-1)*5,(d-1)*5+5),prevW=d>1?pick(W.slice(0,(d-1)*5),3):[];
 const gl=D.lessons.filter(l=>l.lvl===3||l.lvl===4)[(d-1)%24];const sp=D.speaking[(d-1)%D.speaking.length];
 const rd=D.reading[(d-1)%D.reading.length];const rq=rd.qs[0];
 const lsent=D.games.builder[(d-1)%D.games.builder.length];
 const pool=D.lessons.filter(l=>l.lvl<=Math.min(5,1+Math.floor((d-1)/6))).flatMap(l=>l.quiz);
 const seed=d*7;const quiz=[0,1,2].map(i=>pool[(seed*13+i*31)%pool.length]);
 return {words,prevW,gl,sp,rd,rq,lsent,quiz};
}
VIEWS.challenge=(m,arg)=>{
 const done=S.challenge,n=Object.keys(done).length,next=n+1;
 if(arg){runChallenge(m,+arg);return}
 m.innerHTML=`<h2>تحدي 30 يومًا <span class="en mute" style="font-size:1rem">30-Day English Challenge</span></h2><p class="mute">كل يوم نحو 15 دقيقة: 5 كلمات جديدة، مراجعة، قاعدة، استماع، جملة للتحدث، جملة للكتابة، سؤال قراءة، واختبار قصير.</p>
 <div class="card"><div class="row"><b>أكملتِ ${n} من 30 يومًا</b><span class="sp"></span>${next<=30?`<button class="btn rose" data-go="challenge" data-arg="${next}">ابدئي اليوم ${next}</button>`:'<span class="chip ok">أتممتِ التحدي! 🎉</span>'}</div>${barHtml(n/30*100)}</div>
 <div class="cal sec">${Array.from({length:30},(_,i)=>i+1).map(d=>`<button class="${done[d]?'d':''} ${d===next?'c':''}" ${d<=next?`data-go="challenge" data-arg="${d}"`:'disabled'} aria-label="اليوم ${d}">${d}</button>`).join('')}</div>
 <p class="mute sec" style="font-size:.88rem">الشارات عند 3 و7 و14 و21 و30 يومًا. لا تُحذف إنجازاتكِ إذا انقطعتِ — تابعي من حيث توقفتِ.</p>`;
};
function runChallenge(m,d){
 const c=challengeDay(d);let st=0;const t0=Date.now();let score=0,max=0;
 const steps=[
  el=>{el.innerHTML=`<h3>1. خمس كلمات جديدة</h3>${c.words.map(w=>`<div class="ex"><span class="pic">${esc(w.pic)}</span><div class="t"><span class="en">${esc(w.w)}</span><span>${esc(w.ar)} · <span class="en mute">${esc(w.ex)}</span></span></div>${sayBtn(w.w)}</div>`).join('')}`;c.words.forEach(w=>srsSeen(w.w))},
  el=>{if(!c.prevW.length){el.innerHTML='<h3>2. مراجعة</h3><p>اليوم الأول — لا توجد كلمات سابقة بعد. انتقلي للخطوة التالية.</p>';return}
   const w=c.prevW[0],opts=shuffle([w.ar,...pick(D.words.filter(x=>x.ar!==w.ar),3).map(x=>x.ar)]);el.innerHTML='<h3>2. مراجعة كلمة سابقة</h3><div data-q></div>';max++;
   renderQ($('[data-q]',el),{type:'mc',skill:'vocab',q:`What does "${w.w}" mean?`,opts,a:w.ar,why:`${w.w} تعني ${w.ar}. ${w.ex}`},{ctx:'challenge',onDone:ok=>{if(ok)score++}})},
  el=>{const g=c.gl;max++;el.innerHTML=`<h3>3. قاعدة اليوم: <span class="en">${esc(g.title)}</span></h3><p class="explain">${esc(g.explain.split('\n').slice(0,3).join('\n'))}</p><div data-q></div>`;renderQ($('[data-q]',el),g.guided[0],{ctx:'challenge',onDone:ok=>{if(ok)score++}})},
  el=>{const s=c.lsent,ws=s.replace(/[.?!]/g,'').split(' ');const tgt=ws.reduce((a,b)=>b.length>a.length?b:a,'');max++;
   el.innerHTML='<h3>4. استماع قصير</h3><div data-q></div>';renderQ($('[data-q]',el),{type:'fill',skill:'listening',q:'Listen and complete: '+s.replace(tgt,'___'),say:s,a:tgt,why:`الجملة: ${s}`},{ctx:'challenge',onDone:ok=>{if(ok)score++}})},
  el=>{const ln=c.sp.lines[0];el.innerHTML=`<h3>5. جملة للتحدث</h3><p>استمعي ثم كرري الجملة بصوت واضح ثلاث مرات.</p><div class="ex"><div class="t"><span class="en">${esc(ln.en)}</span><span>${esc(ln.ar)}</span></div>${sayBtn(ln.en)}</div><button class="btn sm ghost" data-go="speaking" data-arg="${c.sp.id}">سجّلي صوتكِ في ركن التحدث</button>`},
  el=>{const w=c.words[0];el.innerHTML=`<h3>6. جملة للكتابة</h3><p>اكتبي جملة كاملة تستخدمين فيها الكلمة <b class="en">${esc(w.w)}</b>.</p><input class="inp en" style="text-align:left" placeholder="Write a sentence…" id="cw"><p class="mute" id="cwm"></p>`;
   $('#cw').oninput=e=>{const v=e.target.value;$('#cwm').innerHTML=v.toLowerCase().includes(w.w.toLowerCase())?`✓ استخدمتِ الكلمة. نموذج: <span class="en">${esc(w.ex)}</span>`:''}},
  el=>{const r=c.rd;max++;el.innerHTML=`<h3>7. سؤال قراءة: <span class="en">${esc(r.title)}</span></h3><p class="en" style="text-align:left;font-size:1.1rem">${esc(r.text.join(' '))}</p><div data-q></div>`;renderQ($('[data-q]',el),c.rq,{ctx:'challenge',onDone:ok=>{if(ok)score++}})},
  el=>{el.innerHTML='<h3>8. اختبار قصير</h3><div data-z></div>';const z=$('[data-z]',el);let i=0;const one=()=>{if(i>=c.quiz.length){z.innerHTML='<p class="chip ok">أنهيتِ الاختبار القصير!</p>';return}max++;z.innerHTML='<div data-q></div><button class="btn sm hid" data-x>التالي</button>';renderQ($('[data-q]',z),c.quiz[i],{ctx:'challenge',onDone:ok=>{if(ok)score++;$('[data-x]',z).classList.remove('hid')}});$('[data-x]',z).onclick=()=>{i++;one()}};one()}
 ];
 const draw=()=>{m.innerHTML=`<div class="qbox"><div class="row"><button class="btn ghost sm" data-go="challenge">→ التقويم</button><span class="sp"></span><span class="chip g">اليوم ${d} · ${st+1}/8</span></div>${barHtml(st/8*100)}<div class="card" style="margin-top:12px" id="cs"></div><div class="row" style="margin-top:12px">${st>0?'<button class="btn ghost" id="cb">السابق</button>':''}<span class="sp"></span><button class="btn" id="cn">${st<7?'التالي':'إنهاء اليوم'}</button></div></div>`;
  steps[st]($('#cs'));const cb=$('#cb');if(cb)cb.onclick=()=>{st--;draw()};
  $('#cn').onclick=()=>{if(st<7){st++;draw();return}
   const first=!S.challenge[d];S.challenge[d]=todayStr();save();award('challenge:'+d,30,'إكمال التحدي اليومي');
   record({type:'Daily Challenge',id:'D'+d,name:'30-Day Challenge Day '+d,skill:'mixed',score,max,secs:(Date.now()-t0)/1000,attempt:first?1:2});checkBadges();confetti();
   m.innerHTML=`<div class="card qbox pop" style="text-align:center"><h2>أحسنتِ! أكملتِ اليوم ${d} 🎉</h2><p class="en" style="font-size:1.4rem">${score}/${max}</p><button class="btn" data-go="challenge">العودة للتقويم</button></div>`;m.firstElementChild.after(sendBox())}};
 draw();
}
/* ---------- mistakes notebook ---------- */
VIEWS.mistakes=(m,f='all')=>{
 const act=S.mistakes.filter(x=>x.wins<2),done=S.mistakes.filter(x=>x.wins>=2);
 const sks=[...new Set(act.map(x=>x.skill))];const list=f==='all'?act:act.filter(x=>x.skill===f);
 m.innerHTML=`<h2>دفتر أخطائي <span class="en mute" style="font-size:1rem">My Mistakes</span></h2><p class="mute">تُسجَّل الأخطاء تلقائيًا. عندما تجيبين عن العنصر إجابة صحيحة في محاولتين مستقلتين ينتقل إلى قائمة العناصر المتقنة.</p>
 <div class="row"><button class="btn sm ${f==='all'?'':'ghost'}" data-go="mistakes" data-arg="all">الكل (${act.length})</button>${sks.map(k=>`<button class="btn sm ${f===k?'':'ghost'}" data-go="mistakes" data-arg="${k}">${SKILLS[k]||k} (${act.filter(x=>x.skill===k).length})</button>`).join('')}<span class="sp"></span><span class="chip ok">متقنة: ${done.length}</span></div>
 <div class="sec" style="display:grid;gap:12px">${list.length?list.slice(0,60).map(x=>{const i=S.mistakes.indexOf(x);return `<div class="card"><div class="row"><span class="chip">${SKILLS[x.skill]||x.skill}</span>${x.q.rule?`<span class="chip g">${esc(x.q.rule)}</span>`:''}<span class="sp"></span><span class="mute en" style="font-size:.8rem">${x.date}</span>${x.wins?`<span class="chip ok">محاولة صحيحة 1/2</span>`:''}</div>
  <p style="font-weight:700;margin:10px 0 6px">${qText(x.q.q||'')}</p><div>إجابتكِ: <span class="en" style="color:var(--bad)">${esc(x.given)}</span></div><div>الصحيح: <b class="en" style="color:var(--ok)">${esc(correctText(x.q))}</b></div>
  ${x.q.why?`<div class="mute" style="margin-top:6px">السبب: ${esc(x.q.why)}</div>`:''}${x.q.ex?`<div class="mute">مثال إضافي: <span class="en">${esc(x.q.ex)}</span></div>`:''}
  <div class="row" style="margin-top:10px"><button class="btn sm" data-retry="${i}">إعادة المحاولة</button><button class="btn sm ghost" data-sim="${i}">تدريب مشابه</button></div></div>`}).join(''):`<div class="card"><p>لا توجد أخطاء هنا — أحسنتِ! 🌟</p></div>`}</div>
 ${done.length?`<details class="card sec"><summary><b>العناصر المتقنة (${done.length})</b></summary><ul>${done.slice(0,100).map(x=>`<li>${qText(x.q.q||'')} — <span class="en">${esc(correctText(x.q))}</span></li>`).join('')}</ul></details>`:''}`;
 $$('[data-retry]',m).forEach(b=>b.onclick=()=>{const x=S.mistakes[+b.dataset.retry];const md=modal('<h3>إعادة المحاولة</h3><div data-q></div><div class="row" style="margin-top:12px"><span class="sp"></span><button class="btn ghost" data-close>إغلاق</button></div>');
  renderQ($('[data-q]',md),x.q,{ctx:x.ctx,track:true,onDone:ok=>{if(ok){x.wins++;save();if(x.wins>=2)toast('ممتاز! انتقل هذا العنصر إلى قائمة المتقنة ✓','ok')}else{x.wins=0;save()}md.addEventListener('click',e=>{if(e.target.closest('[data-close]'))VIEWS.mistakes(m,f)})}})});
 $$('[data-sim]',m).forEach(b=>b.onclick=()=>{const x=S.mistakes[+b.dataset.sim];const pool=D.lessons.flatMap(l=>[...l.guided,...l.independent,...l.quiz2]).filter(q=>q.skill===x.skill&&q.q!==x.q.q&&(!x.q.rule||q.rule===x.q.rule));const pool2=pool.length?pool:D.lessons.flatMap(l=>l.quiz2).filter(q=>q.skill===x.skill);
  const md=modal('<h3>تدريب مشابه</h3><div data-q></div><div class="row" style="margin-top:12px"><span class="sp"></span><button class="btn ghost" data-close>إغلاق</button></div>');renderQ($('[data-q]',md),pool2[Math.random()*pool2.length|0],{ctx:'similar'})});
};
/* ---------- certificates ---------- */
function certEligible(){return D.lessons.every(l=>lessonState(l.id).done)&&S.post&&S.post.pct>=80}
VIEWS.certificates=m=>{
 const ok=certEligible(),doneN=D.lessons.filter(l=>lessonState(l.id).done).length;
 const lvls=LEVELS.filter(L=>D.lessons.filter(l=>l.lvl===L.n).every(l=>lessonState(l.id).mastered));
 m.innerHTML=`<h2>شهاداتي</h2>
 <div class="card"><h3>شهادة إتمام البرنامج</h3><p>تُمنح عند إكمال جميع الدروس الستين وتحقيق 80% فأكثر في الاختبار النهائي (البعدي).</p>
  <div class="hbar"><span>الدروس المكتملة</span>${barHtml(doneN/60*100)}<b class="en">${doneN}/60</b></div><div class="hbar"><span>الاختبار النهائي</span>${barHtml(S.post?.pct||0)}<b class="en">${S.post?S.post.pct+'%':'—'}</b></div>
  ${ok?`<button class="btn gold" data-c="program">عرض شهادتي وطباعتها</button>`:`<p class="chip">واصلي — أنتِ في الطريق!</p>`}</div>
 <div class="card sec"><h3>شهادات المستويات</h3>${lvls.length?`<div class="row">${lvls.map(L=>`<button class="btn sm ghost" data-c="${L.n}">المستوى ${L.n}: <span class="en">${L.en}</span></button>`).join('')}</div>`:'<p class="mute">تظهر هنا شهادة كل مستوى تتقنين جميع دروسه.</p>'}</div>
 <div id="cv" class="sec"></div>`;
 $$('[data-c]',m).forEach(b=>b.onclick=()=>showCert($('#cv'),b.dataset.c));
};
function showCert(el,which){
 const L=which==='program'?null:LEVELS[+which-1];
 const body=L?`For successfully completing <b>Level ${L.n} – ${esc(L.en)}</b> of the English Starts Here learning program and demonstrating commitment to developing her English language skills.`:'For successfully completing the English Starts Here learning program and demonstrating commitment to developing her English language skills.';
 el.innerHTML=`<div class="card noprint"><label>اكتبي اسمكِ كما تريدينه على الشهادة (يُحفظ على جهازكِ فقط ولا يُرسل لأي قاعدة بيانات)<input class="inp" id="cn" value="${esc(S.certName||S.profile.code||'')}" maxlength="60"></label>
  <div class="row" style="margin-top:10px"><button class="btn" id="cp">حفظ PDF</button><button class="btn ghost" id="ci">حفظ كصورة</button><button class="btn ghost" id="cpr">طباعة</button></div><p class="mute" id="cmsg" style="font-size:.88rem"></p></div>
 <div class="cert sec" id="cert"><svg viewBox="0 0 40 40" style="width:3.6em;margin:0 auto"><rect width="40" height="40" rx="12" fill="#172B4D"/><path d="M9 27l11-14 11 14" fill="none" stroke="#D9A6AE" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="11" r="3.4" fill="#C5A46D"/></svg>
  <h2>Certificate of Achievement</h2><div style="font:600 1.3em Poppins,sans-serif;color:#9A7A3F">English Starts Here</div><div style="font-family:Poppins,sans-serif">This certificate is proudly presented to</div>
  <div><span class="nm" id="cnm">${esc(S.certName||S.profile.code||' ')}</span></div><p style="font-family:Poppins,sans-serif;max-width:80%;margin:0 auto">${body}</p>
  <div style="font-family:Poppins,sans-serif;font-size:.9em">Date: ${new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</div>
  <div class="sig"><div><div style="font-family:Poppins,sans-serif;font-size:.85em">English Teacher</div><b style="font-family:Poppins,sans-serif">Taghreed Hadi Al-Muflih</b></div><div><div style="font-family:Poppins,sans-serif;font-size:.85em">School Principal</div><b>نوف رواف العنزي</b></div></div>
  <div style="font-size:.8em;margin-top:.6em">الثانوية العاشرة للبنات بعرعر · الإدارة العامة للتعليم بمنطقة الحدود الشمالية</div></div><div id="cimg" class="sec"></div>`;
 $('#cn').oninput=e=>{S.certName=e.target.value;save();$('#cnm').textContent=e.target.value||' '};
 $('#cp').onclick=()=>exportPDF($('#cert'),'certificate-english-starts-here.pdf','l',$('#cmsg'));
 $('#ci').onclick=()=>exportImage($('#cert'),$('#cimg'),$('#cmsg'));
 $('#cpr').onclick=()=>tryPrint($('#cmsg'));
 el.scrollIntoView({behavior:'smooth'});
}
/* ---------- export helpers (html2canvas + jsPDF, saved through the downloads capability) ---------- */
function loadScript(src){return new Promise((res,rej)=>{if($(`script[src="${src}"]`))return res();const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('load '+src));document.head.append(s)})}
async function snap(node){await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');return window.html2canvas(node,{scale:2,backgroundColor:'#ffffff',useCORS:true})}
async function saveFile(name,blob,msg){
 try{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.rel='noopener';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);
  if(msg)msg.textContent='تم تنزيل الملف ✓ (تجدينه في مجلد التنزيلات)';return true}
 catch(e){if(msg)msg.textContent='تعذّر حفظ الملف: '+(e.message||'');return false}
}
async function exportPDF(node,name,orient,msg){
 try{if(msg)msg.textContent='جارٍ تجهيز ملف PDF…';const c=await snap(node);await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  const {jsPDF}=window.jspdf;const pdf=new jsPDF({orientation:orient,unit:'mm',format:'a4'});const W=pdf.internal.pageSize.getWidth(),H=pdf.internal.pageSize.getHeight();
  const ratio=c.height/c.width;let w=W-16,h=w*ratio;
  if(h<=H-16){pdf.addImage(c.toDataURL('image/jpeg',.92),'JPEG',8,8,w,h)}else{const pageHpx=Math.floor(c.width*(H-16)/w);for(let y=0,p=0;y<c.height;y+=pageHpx,p++){const s=document.createElement('canvas');s.width=c.width;s.height=Math.min(pageHpx,c.height-y);s.getContext('2d').drawImage(c,0,-y);if(p)pdf.addPage();pdf.addImage(s.toDataURL('image/jpeg',.92),'JPEG',8,8,w,s.height*w/c.width)}}
  await saveFile(name,pdf.output('blob'),msg)}catch(e){if(msg)msg.textContent='تعذّر إنشاء PDF: '+e.message}
}
async function exportImage(node,out,msg){try{if(msg)msg.textContent='جارٍ إنشاء الصورة…';const c=await snap(node);out.innerHTML=`<img src="${c.toDataURL('image/png')}" alt="الشهادة" style="width:100%;border-radius:12px;box-shadow:var(--shadow)"><p class="mute">اضغطي مطولًا (أو بالزر الأيمن) على الصورة لحفظها.</p>`;if(msg)msg.textContent=''}catch(e){if(msg)msg.textContent='تعذّر إنشاء الصورة: '+e.message}}
function tryPrint(msg){try{window.print()}catch(e){}if(msg)msg.textContent='إذا لم تظهر نافذة الطباعة (بعض طرق العرض تمنعها)، استخدمي «حفظ PDF» ثم اطبعي الملف.'}
/* ---------- portfolio ---------- */
VIEWS.portfolio=m=>{
 const sp=skillProfile();const strong=Object.keys(sp).filter(k=>sp[k]!=null&&sp[k]>=70),need=Object.keys(sp).filter(k=>sp[k]!=null&&sp[k]<70);
 const done=D.lessons.filter(l=>lessonState(l.id).done).length,mast=D.lessons.filter(l=>lessonState(l.id).mastered).length;
 const quizzes=D.lessons.filter(l=>lessonState(l.id).attempts).map(l=>[l,lessonState(l.id)]);
 const nl=nextLesson();
 m.innerHTML=`<div class="row noprint"><h2 style="margin:0">ملف الإنجاز الفردي</h2><span class="sp"></span><button class="btn" id="pp">حفظ PDF (A4)</button><button class="btn ghost" id="ppr">طباعة</button></div><p class="mute noprint" id="pmsg"></p>
 <div class="report sec" id="rep"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:3px solid #C5A46D;padding-bottom:10px"><div><h2 style="margin:0">ملف الإنجاز الفردي</h2><div style="font-family:Poppins,sans-serif;color:#9A7A3F">English Starts Here — Student Portfolio</div></div><div style="text-align:left;font-size:.9rem">الثانوية العاشرة للبنات بعرعر<br>المعلمة: أ. تغريد هادي المفلح<br>التاريخ: <span class="en">${todayStr()}</span></div></div>
 <table style="margin-top:14px"><tbody><tr><th>اسم الطالبة</th><td>${esc(S.profile.code)}</td><th>الصف / الشعبة</th><td>${esc(S.profile.grade)} / ${esc(S.profile.cls)}</td></tr>
 <tr><th>المستوى عند البداية</th><td>${S.pre?`${band(S.pre.pct).ar} (${S.pre.pct}%)`:'—'}</td><th>المستوى الحالي</th><td>المستوى ${curLevel()}: <span class="en">${LEVELS[curLevel()-1].en}</span></td></tr>
 <tr><th>الدروس المكتملة</th><td>${done}/60 (متقن: ${mast})</td><th>الكلمات المتقنة</th><td>${Object.values(S.words).filter(w=>w.box>=3).length}</td></tr>
 <tr><th>أيام التعلم</th><td>${S.days.length}</td><th>النقاط / النجوم</th><td>${S.xp} / ${S.stars}</td></tr></tbody></table>
 <h3 style="margin-top:18px">نتائج الاختبارات</h3><table><thead><tr><th>الاختبار</th><th>الدرجة</th><th>النسبة</th><th>التاريخ</th></tr></thead><tbody>
 <tr><td>القبلي</td><td>${S.pre?S.pre.score+'/40':'—'}</td><td>${S.pre?S.pre.pct+'%':'—'}</td><td class="en">${S.pre?.date||'—'}</td></tr><tr><td>البعدي</td><td>${S.post?S.post.score+'/40':'—'}</td><td>${S.post?S.post.pct+'%':'—'}</td><td class="en">${S.post?.date||'—'}</td></tr>
 ${S.pre&&S.post?`<tr><td><b>مقدار التحسن</b></td><td colspan="3"><b>${S.post.pct-S.pre.pct>=0?'+':''}${S.post.pct-S.pre.pct}</b> نقطة مئوية</td></tr>`:''}</tbody></table>
 ${quizzes.length?`<details open><summary><b>اختبارات الدروس (${quizzes.length})</b></summary><table><thead><tr><th>الدرس</th><th>أفضل نتيجة</th><th>المحاولات</th><th>الإتقان</th></tr></thead><tbody>${quizzes.map(([l,s])=>`<tr><td class="en">${esc(l.id)} ${esc(l.title)}</td><td>${s.best}/5</td><td>${s.attempts}</td><td>${s.mastered?'متقن':'قيد التعلم'}</td></tr>`).join('')}</tbody></table></details>`:''}
 <h3 style="margin-top:18px">نسبة إتقان المهارات</h3>${Object.entries(sp).map(([k,p])=>`<div class="hbar"><span>${SKILLS[k]}</span><div class="bar"><span style="width:${p||0}%"></span></div><b class="en">${p==null?'—':p+'%'}</b></div>`).join('')}
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:12px"><div><h3>نقاط القوة</h3><ul>${strong.map(k=>`<li>${SKILLS[k]}</li>`).join('')||'<li>تُحدَّد مع تقدم التعلم</li>'}</ul></div><div><h3>مهارات تحتاج إلى تعزيز</h3><ul>${need.map(k=>`<li>${SKILLS[k]}</li>`).join('')||'<li>لا يوجد حاليًا</li>'}</ul></div></div>
 <h3>التوصيات التعليمية</h3><ul>${need.slice(0,3).map(k=>`<li>${SKILLS[k]}: ${catOf(sp[k])[0]} — ${catOf(sp[k])[2]}.</li>`).join('')||'<li>الاستمرار في الأنشطة الإثرائية والقراءة الحرة.</li>'}</ul>
 <h3>الشارات المكتسبة</h3><p>${Object.keys(S.badges).map(k=>{const b=BADGES.find(x=>x[0]===k);return b?b[1]:k.replace('ch','')+'-Day Challenge'}).map(esc).join(' · ')||'—'}</p>
 <h3>الخطة القادمة</h3><p>${nl?`الدرس التالي: <span class="en">${esc(nl.id)} ${esc(nl.title)}</span>.`:'أتممتِ جميع الدروس.'} ${S.post?'':'أداء الاختبار البعدي بعد إكمال الدروس.'}</p></div>`;
 $('#pp').onclick=()=>exportPDF($('#rep'),`portfolio-${S.profile.code.replace(/\s+/g,'-')}.pdf`,'p',$('#pmsg'));$('#ppr').onclick=()=>tryPrint($('#pmsg'));
};
/* ---------- student feedback survey ---------- */
const FB_ITEMS=['كانت المنصة سهلة الاستخدام.','ساعدتني الأنشطة على تعلم كلمات جديدة.','أصبحت أفهم القواعد بصورة أفضل.','تحسنت قدرتي على قراءة النصوص.','تحسنت قدرتي على الاستماع.','أصبحت أكثر ثقة عند التحدث.','تحسنت قدرتي على كتابة الجمل.','ساعدتني الألعاب على التعلم.','شجعتني المكافآت على الاستمرار.','أرغب في الاستمرار باستخدام المنصة.'];
VIEWS.feedback=m=>{
 const scale=['لا أوافق بشدة','لا أوافق','محايدة','أوافق','أوافق بشدة'];
 m.innerHTML=`<div class="qbox"><h2>استبانة رضا الطالبات</h2>${S.feedback?'<p class="chip ok">شكرًا لكِ! أرسلتِ الاستبانة من قبل، ويمكنكِ إرسالها مجددًا إن رغبتِ.</p>':''}<p class="mute">إجاباتكِ تساعد المعلمة على تطوير المنصة. تُحفظ مرتبطة برمزكِ فقط.</p>
 <form id="fbf" class="card">${FB_ITEMS.map((t,i)=>`<fieldset style="border:0;padding:0;margin:0 0 16px"><legend style="font-weight:700;margin-bottom:6px">${i+1}. ${t}</legend><div class="row">${scale.map((s,v)=>`<label class="chip" style="cursor:pointer;padding:8px 12px"><input type="radio" name="q${i}" value="${v+1}" required> ${s}</label>`).join('')}</div></fieldset>`).join('')}
 <label>ما أكثر نشاط أعجبكِ؟<textarea class="inp" id="o1" style="min-height:80px" maxlength="500"></textarea></label>
 <label style="display:block;margin-top:10px">ما اقتراحاتكِ لتطوير المنصة؟<textarea class="inp" id="o2" style="min-height:80px" maxlength="500"></textarea></label>
 <p class="mute" style="font-size:.85rem">لا تكتبي اسمكِ أو أي معلومات شخصية في الإجابات المفتوحة.</p>
 <button class="btn" style="margin-top:10px">إرسال الاستبانة</button><p id="fbm"></p></form></div>`;
 $('#fbf').onsubmit=async e=>{e.preventDefault();const f=e.target;const row={Feedback_ID:uid(),Student_Code:S.profile.code,Grade:S.profile.grade,Class:S.profile.cls,Date:todayStr(),Time:new Date().toTimeString().slice(0,8),Most_Liked:$('#o1').value.trim(),Suggestions:$('#o2').value.trim()};
  FB_ITEMS.forEach((_,i)=>row['Q'+(i+1)]=+f['q'+i].value);
  const msg=$('#fbm');const offline=()=>{S.fbQueue.push(row);save();renderStats();msg.className='fb ok';msg.textContent='حُفظت إجاباتكِ على جهازكِ. '+(DB?'ستُرسل تلقائيًا عند عودة الاتصال، أو أرسليها برمز النتائج:':'أرسليها للمعلمة مع رمز نتائجكِ:');msg.after(sendBox());$('#fbf > button.btn').disabled=true};
  if(!DB){offline();return}
  msg.textContent='جارٍ الإرسال…';$('#fbf > button.btn').disabled=true;try{await api({action:'feedback',row});S.feedback=true;save();msg.className='fb ok';msg.textContent='تم حفظ إجاباتكِ لدى المعلمة بنجاح. شكرًا لكِ! 💐'}catch(err){offline()}};
};

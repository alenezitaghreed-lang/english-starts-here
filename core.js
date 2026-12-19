/* English Starts Here — core: state, storage, results sync, audio, question engine, router */
document.documentElement.dir='rtl';document.documentElement.lang='ar';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const en=t=>`<span class="en">${esc(t)}</span>`;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const todayStr=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const addDays=(s,n)=>{const[y,m,d]=s.split('-').map(Number);return todayStr(new Date(y,m-1,d+n))};
const dayDiff=(a,b)=>{const p=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};return Math.round((p(b)-p(a))/864e5)};
const uid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)).replace(/-/g,'').slice(0,20);
const norm=s=>String(s??'').toLowerCase().replace(/[’‘`]/g,"'").replace(/[.!?,;:"]+/g,' ').replace(/\s+/g,' ').trim();
const pct=(a,b)=>b?Math.round(a/b*100):0;
const ICON={
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 010 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
 slow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 16c0-4 3-7 7-7s7 3 7 7H4z"/><path d="M18 14h2l1-2M7 16v2M15 16v2"/></svg>',
 stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z"/></svg>',
};
/* ---------- data ---------- */
const D={};
async function loadData(){
 const files=['vocab_a','vocab_b','lessons_1_2','lessons_3_4','lessons_5','tests','reading','skills'];
 const res=await Promise.all(files.map(f=>fetch('data/'+f+'.json').then(r=>{if(!r.ok)throw new Error(f);return r.json()})));
 const [va,vb,l12,l34,l5,tests,reading,skills]=res;
 D.topics=[...va,...vb];D.words=D.topics.flatMap(t=>t.words.map(w=>({...w,topic:t.id})));
 D.lessons=[...l12,...l34,...l5].sort((a,b)=>a.lvl-b.lvl||a.n-b.n);
 D.tests=tests;D.reading=reading;Object.assign(D,skills);
}
const LEVELS=[
 {n:1,en:'My First Steps',ar:'خطواتي الأولى'},{n:2,en:'Building My Vocabulary',ar:'بناء حصيلتي اللغوية'},
 {n:3,en:'Building Sentences',ar:'بناء الجمل'},{n:4,en:'Everyday English',ar:'الإنجليزية في حياتي اليومية'},
 {n:5,en:'Confident Learner',ar:'متعلمة واثقة'}];
const BANDS=[{min:0,ar:'البداية',en:'Starting Out',lvl:1},{min:25,ar:'بناء الأساس',en:'Building Foundations',lvl:2},{min:50,ar:'تطوير المهارات',en:'Developing Skills',lvl:3},{min:70,ar:'التقدم',en:'Progressing',lvl:4},{min:85,ar:'الإتقان',en:'Mastery',lvl:5}];
const band=p=>[...BANDS].reverse().find(b=>p>=b.min);
const SKILLS={phonics:'الحروف والأصوات',vocab:'المفردات',grammar:'القواعد',reading:'القراءة',listening:'الاستماع',spelling:'الإملاء',sentence:'تكوين الجمل',writing:'الكتابة',speaking:'التحدث'};
/* ---------- settings (per device) ---------- */
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const SET=Object.assign({fs:1,snd:true,dark:null,accent:'en-US',rate:1,timer:false},LS.get('esh_settings',{}));
function applySettings(){
 document.documentElement.style.setProperty('--fs',SET.fs);
 if(SET.dark===true)document.documentElement.dataset.theme='dark';else if(SET.dark===false)document.documentElement.dataset.theme='light';else delete document.documentElement.dataset.theme;
 const dk=SET.dark===true||(SET.dark==null&&matchMedia('(prefers-color-scheme: dark)').matches);
 document.documentElement.dataset.theme=dk?'dark':'light';
 $('#darkBtn').setAttribute('aria-pressed',dk);$('#sndBtn').setAttribute('aria-pressed',SET.snd);
 LS.set('esh_settings',SET);
}
/* ---------- learner state ---------- */
let S=null;
const blank=p=>({v:1,profile:p,created:todayStr(),xp:0,stars:0,awards:{},badges:{},days:[],streak:0,lastDay:null,pre:null,post:null,
 lessons:{},words:{},mistakes:[],mastered:[],skill:{},challenge:{},readDone:{},listenDone:{},speakDone:{},writeDone:{},
 games:{},queue:[],sent:[],handed:[],fbQueue:[],time:0,last:null,feedback:false,certName:''});
const key=c=>'esh_learner_'+c;
/* student name: Arabic/English letters, digits, spaces; diacritics and tatweel removed so the same name always matches */
const cleanName=v=>String(v||'').normalize('NFC').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[^\u0621-\u064A\u0660-\u0669\u06A9\u06AF\u06CC0-9A-Za-z' -]/g,' ').replace(/\s+/g,' ').trim().slice(0,40);
function save(){if(S)LS.set(key(S.profile.code),S)}
function login(p){S=Object.assign(blank(p),LS.get(key(p.code),{}));S.profile=p;LS.set('esh_current',p.code);touchDay();save()}
function logout(){S=null;LS.set('esh_current',null);go('login')}
function touchDay(){
 const t=todayStr();if(S.lastDay===t)return;
 S.streak=S.lastDay&&dayDiff(S.lastDay,t)===1?S.streak+1:1;S.lastDay=t;if(!S.days.includes(t))S.days.push(t);save();
}
setInterval(()=>{if(S&&document.visibilityState==='visible'){S.time+=30;save()}},30000);
function award(k,pts,msg){if(!S||S.awards[k])return 0;S.awards[k]=pts;S.xp+=pts;save();renderStats();if(msg)toast(`+${pts} نقطة · ${msg}`,'ok');return pts}
function skillHit(sk,ok){if(!sk)return;const s=S.skill[sk]||(S.skill[sk]={c:0,t:0});s.t++;if(ok)s.c++;
 if(s.t>=10&&s.c/s.t>=.8&&award('skill:'+sk,50))toast(`أتقنتِ مهارة ${SKILLS[sk]||sk}! +50 نقطة · Skill mastered!`,'ok')}
function lessonState(id){return S.lessons[id]||(S.lessons[id]={best:0,attempts:0,done:false,mastered:false,stars:0})}
function curLevel(){
 const start=S.pre?band(S.pre.pct).lvl:1;let lv=start;
 for(const L of LEVELS){if(L.n<start)continue;const ls=D.lessons.filter(x=>x.lvl===L.n);if(ls.every(x=>lessonState(x.id).mastered))lv=Math.min(5,L.n+1);else{lv=L.n;break}}
 return lv;
}
function unlocked(l){
 const start=S.pre?band(S.pre.pct).lvl:1;if(l.lvl<start)return true;if(l.n===1&&l.lvl<=start)return true;
 if(l.n===1){const prev=D.lessons.filter(x=>x.lvl===l.lvl-1);return prev.every(x=>lessonState(x.id).done)}
 const p=D.lessons.find(x=>x.lvl===l.lvl&&x.n===l.n-1);return lessonState(p.id).done;
}
function nextLesson(){
 if(S.last){const l=D.lessons.find(x=>x.id===S.last);if(l&&!lessonState(l.id).mastered&&unlocked(l))return l}
 return D.lessons.find(l=>unlocked(l)&&!lessonState(l.id).mastered)||null;
}
function progressPct(){return pct(D.lessons.filter(l=>lessonState(l.id).mastered).length,D.lessons.length)}
/* ---------- mistakes notebook ---------- */
function logMistake(q,given,ctx){
 const id=(ctx||'')+'|'+(typeof q.q==='string'?q.q:'')+'|'+JSON.stringify(q.a);
 let m=S.mistakes.find(x=>x.id===id);
 if(!m){m={id,q,given:fmtAns(given),ctx,skill:q.skill||'vocab',date:todayStr(),wins:0};S.mistakes.unshift(m)}else{m.given=fmtAns(given);m.wins=0;m.date=todayStr()}
 if(S.mistakes.length>300)S.mistakes.length=300;save();
}
function fmtAns(a){if(Array.isArray(a))return a.map(x=>Array.isArray(x)?x.join(' = '):x).join(Array.isArray(a[0])?' · ':' ');return String(a??'')}
/* ---------- results: local queue + central db ---------- */
/* Saving goes to the teacher's Google Sheet through her Apps Script web app (address in config.js). */
const CFG=window.ESH_CONFIG||{};
const SHEETS=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(String(CFG.sheetsUrl||'').trim())?String(CFG.sheetsUrl).trim():(CFG.testUrl||'');
let DB=SHEETS?{sheets:true}:null,DBstate=SHEETS?'ready':'off',IS_TEACHER=false,TKEY='';
async function api(payload,ms=25000){
 if(!SHEETS)throw Object.assign(new Error('no_backend'),{code:'no_backend'});
 const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),ms);
 try{let r;try{r=await fetch(SHEETS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:ctl.signal,redirect:'follow',cache:'no-store'})}
   catch(e){throw Object.assign(new Error('network'),{code:'network'})}
  let j=null;try{j=await r.json()}catch(e){}
  if(!j)throw Object.assign(new Error('bad_response'),{code:'bad_response'});
  if(!j.ok)throw Object.assign(new Error(j.error||'server_error'),{code:j.error||'server_error'});
  return j}finally{clearTimeout(t)}
}
function record(o){
 if(!S)return;
 const now=new Date();
 const row={Attempt_ID:uid(),Student_Code:S.profile.code,Grade:S.profile.grade,Class:S.profile.cls,
  Date:todayStr(now),Time:now.toTimeString().slice(0,8),Assessment_Type:o.type,Current_Level:curLevel(),
  Lesson_ID:o.id||'',Lesson_Name:o.name||'',Skill:o.skill||'mixed',Score:o.score,Maximum_Score:o.max,
  Percentage:pct(o.score,o.max),Correct_Answers:o.score,Incorrect_Answers:Math.max(0,o.max-o.score),
  Attempt_Number:o.attempt||1,Completion_Status:o.complete===false?'Incomplete':'Completed',
  Mastery_Status:pct(o.score,o.max)>=80?'Mastered':'Not yet',Learning_Duration:Math.round(o.secs||0),XP_Points:S.xp,
  Skill_Breakdown:o.skills?JSON.stringify(o.skills):'',Wrong_Items:o.wrong?o.wrong.slice(0,10).join(' | ').slice(0,900):''};
 S.queue.push(row);save();flush();return row;
}
let flushing=false;
async function flush(manual){
 if(!S||flushing)return;
 if(!S.queue.length&&!S.fbQueue.length){if(manual)toast('لا توجد نتائج غير مرسلة — كل نتائجكِ محفوظة لدى المعلمة.','ok');return}
 if(!DB){if(manual)toast('الحفظ المباشر غير مفعّل بعد. انسخي «رمز نتائجي» وأرسليه للمعلمة.','bad',6000);renderStats();return}
 flushing=true;refreshSend();let ok=0,fail=null;
 try{
  for(let g=0;g<40&&S.queue.length;g++){
   const batch=S.queue.slice(0,40);const j=await api({action:'save',rows:batch});
   const saved=j.saved||[],done=new Set([...saved,...(j.dup||[])]);
   if(!done.size)throw Object.assign(new Error((j.bad||[]).length?'rejected':'not_saved'),{code:(j.bad||[]).length?'rejected':'not_saved'});
   S.queue=S.queue.filter(r=>!done.has(r.Attempt_ID));S.sent.push(...saved);if(S.sent.length>2000)S.sent=S.sent.slice(-2000);ok+=saved.length;save()}
  while(S.fbQueue.length){await api({action:'feedback',row:S.fbQueue[0]});S.fbQueue.shift();S.feedback=true;save()}
 }catch(e){fail=e}
 flushing=false;renderStats();refreshSend();
 if(ok&&!fail)toast(`تم حفظ ${ok>1?ok+' نتائج':'النتيجة'} لدى المعلمة بنجاح ✓`,'ok');
 if(fail&&(manual||ok||fail.code!=='network'))toast(fail.code==='network'?'تعذّر الاتصال الآن. نتائجكِ محفوظة على جهازكِ وستُرسل تلقائيًا عند عودة الاتصال.':fail.code==='rejected'?'سجل المعلمة لم يقبل النتيجة بعد (يحتاج تحديثًا من المعلمة). نتائجكِ محفوظة على جهازكِ وستُرسل لاحقًا.':fail.code==='busy'?'سجل المعلمة مشغول الآن؛ سنعيد المحاولة لاحقًا. نتائجكِ محفوظة على جهازكِ.':'تعذّر الحفظ في سجل المعلمة ('+fail.code+'). نتائجكِ محفوظة على جهازكِ ويمكنكِ إرسال «رمز نتائجي».','bad',7000);
 if(fail&&!flush._t)flush._t=setTimeout(()=>{flush._t=null;flush()},60000);
}
window.addEventListener('online',()=>flush());
/* results code: compact, compressed when the browser supports it; teacher pastes it in her dashboard */
const RK=['Attempt_ID','Date','Time','Assessment_Type','Current_Level','Lesson_ID','Lesson_Name','Skill','Score','Maximum_Score','Percentage','Correct_Answers','Incorrect_Answers','Attempt_Number','Completion_Status','Mastery_Status','Learning_Duration','XP_Points','Skill_Breakdown','Wrong_Items'];
const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s)};
const unb64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function pipeBytes(u8,stream){return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(stream)).arrayBuffer())}
async function makeCode(rows,fbs){
 const p={v:2,s:S.profile.code,g:S.profile.grade,c:S.profile.cls,r:rows.map(r=>RK.map(k=>k==='Wrong_Items'?String(r[k]||'').slice(0,300):r[k])),f:fbs||[]};
 const raw=new TextEncoder().encode(JSON.stringify(p));
 if(window.CompressionStream){try{return 'ESH2:'+b64(await pipeBytes(raw,new CompressionStream('deflate-raw')))}catch(e){}}
 return 'ESH1:'+b64(raw);
}
async function readCode(t){
 t=t.trim();let p;
 if(t.startsWith('ESH2:'))p=JSON.parse(new TextDecoder().decode(await pipeBytes(unb64(t.slice(5)),new DecompressionStream('deflate-raw'))));
 else if(t.startsWith('ESH1:'))p=JSON.parse(new TextDecoder().decode(unb64(t.slice(5))));
 else{const a=JSON.parse(decodeURIComponent(escape(atob(t))));return{rows:Array.isArray(a)?a:[],fbs:[]}}
 const rows=(p.r||[]).map(a=>{const o={Student_Code:p.s,Grade:p.g,Class:p.c};RK.forEach((k,i)=>o[k]=a[i]??'');return o});
 return{rows,fbs:(p.f||[]).map(f=>({...f,Student_Code:p.s,Grade:p.g,Class:p.c}))};
}
const SENDBOXES=new Set();
function sendBox(){const d=document.createElement('div');d.className='card sec';SENDBOXES.add(d);drawSend(d);return d}
function refreshSend(){for(const d of SENDBOXES){if(!d.isConnected)SENDBOXES.delete(d);else drawSend(d)}}
function drawSend(d){
 if(!S)return;const n=S.queue.length,fn=S.fbQueue.length;
 if(DBstate==='ready'&&!n&&!fn){d.innerHTML='<span class="chip ok">✓ وصلت نتيجتكِ للمعلمة تلقائيًا</span>';return}
 if(DBstate==='ready'&&flushing){d.innerHTML='<span class="chip g">جارٍ حفظ نتيجتكِ لدى المعلمة…</span>';return}
 if(!n&&!fn){d.innerHTML='<span class="chip ok">✓ لا توجد نتائج جديدة — أرسلتِ رمز نتائجكِ للمعلمة</span>';return}
 d.innerHTML=`<h3 style="margin-bottom:4px">📨 أرسلي نتيجتكِ للمعلمة</h3><p style="margin:0 0 10px">لديكِ <b class="en">${n}</b> نتيجة${fn?' واستبانة':''} لم تصل للمعلمة بعد. اضغطي الزر لنسخ رمز النتائج، ثم الصقيه في رسالة للمعلمة (واتساب أو مدرستي).</p>
  <div class="row"><button class="btn gold" data-copy>نسخ رمز نتائجي</button>${DBstate==='ready'?'<button class="btn ghost sm" data-retry>إعادة محاولة الحفظ المباشر</button>':''}</div><div data-out></div>`;
 $('[data-retry]',d)?.addEventListener('click',()=>flush(true));
 $('[data-copy]',d).onclick=async()=>{const rows=[...S.queue],fbs=[...S.fbQueue];const out=$('[data-out]',d);
  let code;try{code=await makeCode(rows,fbs)}catch(e){out.innerHTML='<p class="fb bad">تعذّر إنشاء الرمز.</p>';return}
  const text=`نتائج الطالبة ${S.profile.code} — English Starts Here\n${code}`;let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch(e){}
  out.innerHTML=`<div class="fb ${ok?'ok':''}" style="${ok?'':'background:var(--soft)'}"><b>${ok?'تم نسخ الرمز ✓ الصقيه الآن في رسالة للمعلمة.':'انسخي النص التالي كاملًا وأرسليه للمعلمة:'}</b>
   <textarea class="inp en" readonly style="font-size:.75rem;min-height:${ok?60:110}px;margin-top:8px">${esc(text)}</textarea>
   <div class="row" style="margin-top:8px"><button class="btn sm" data-done>أرسلتُ الرمز للمعلمة ✓</button><span class="mute" style="font-size:.85rem">اضغطي هنا بعد الإرسال فقط.</span></div></div>`;
  const ta=$('textarea',out);if(!ok){ta.focus();ta.select()}ta.onclick=()=>ta.select();
  $('[data-done]',out).onclick=()=>{const ids=new Set(rows.map(r=>r.Attempt_ID));S.handed=[...S.handed,...rows].slice(-500);S.queue=S.queue.filter(r=>!ids.has(r.Attempt_ID));
   const fids=new Set(fbs.map(f=>f.Feedback_ID));S.fbQueue=S.fbQueue.filter(f=>!fids.has(f.Feedback_ID));if(fbs.length)S.feedback=true;save();renderStats();toast('شكرًا! سجّلنا أنكِ أرسلتِ الرمز. إذا فقدته المعلمة تجدين «رمز جميع نتائجي» في الإعدادات.','ok',6000);refreshSend()}};
}
/* ---------- sound effects ---------- */
let AC=null;
function beep(kind){if(!SET.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const seq={ok:[[660,.08],[880,.12]],bad:[[220,.18]],win:[[523,.1],[659,.1],[784,.1],[1046,.22]],tap:[[500,.03]]}[kind]||[];let t=AC.currentTime;
 for(const[f,d]of seq){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d}}catch(e){}}
/* ---------- speech (Web Speech API) ---------- */
const TTS_OK='speechSynthesis' in window;
let VOICES=[];function loadVoices(){try{VOICES=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang))}catch(e){}}
if(TTS_OK){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
function voiceFor(acc){return VOICES.find(v=>v.lang.replace('_','-')===acc&&/natural|google|samantha|daniel|serena|libby|aria|jenny|sonia/i.test(v.name))||VOICES.find(v=>v.lang.replace('_','-')===acc)||VOICES.find(v=>v.lang.startsWith('en'))}
function speak(text,opt={}){
 if(!TTS_OK){toast('المتصفح لا يدعم النطق الصوتي. جربي Chrome أو Safari أو Edge.','bad');return Promise.resolve()}
 return new Promise(res=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=opt.accent||SET.accent;const v=voiceFor(u.lang);if(v)u.voice=v;
  u.rate=(opt.rate||SET.rate)*(opt.slow?0.6:1);u.onend=res;u.onerror=res;speechSynthesis.speak(u)}catch(e){res()}});
}
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}}
function sayBtn(text,label='',cls=''){return `<button class="say ${cls}" data-say="${esc(text)}" aria-label="استمعي">${ICON.play}${label?`<span>${label}</span>`:''}</button>`}
function audioBar(text){return `<div class="row">${sayBtn(text,'استماع')}<button class="say" data-say="${esc(text)}" data-slow="1">${ICON.slow}<span>بطيء</span></button><button class="say" data-stop="1">${ICON.stop}<span>إيقاف</span></button>
 <select class="inp" style="width:auto;min-height:44px;font-size:.9rem" data-accent aria-label="اللهجة"><option value="en-US"${SET.accent==='en-US'?' selected':''}>أمريكي</option><option value="en-GB"${SET.accent==='en-GB'?' selected':''}>بريطاني</option></select></div>`}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-say],[data-stop]');if(!b)return;e.preventDefault();
 if(b.dataset.stop){stopSpeak();return}speak(b.dataset.say,{slow:!!b.dataset.slow});
});
document.addEventListener('change',e=>{if(e.target.matches('[data-accent]')){SET.accent=e.target.value;applySettings();if(!VOICES.some(v=>v.lang.replace('_','-')===SET.accent))toast('هذا النطق غير متوفر في جهازكِ، سيُستخدم أقرب صوت إنجليزي متاح.','bad')}});
/* ---------- UI helpers ---------- */
let toastT;
function toast(msg,kind='',ms=3800){$('.toast')?.remove();const t=document.createElement('div');t.className='toast '+kind;t.setAttribute('role','status');t.textContent=msg;document.body.append(t);clearTimeout(toastT);toastT=setTimeout(()=>t.remove(),ms)}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('div');c.className='confetti';const col=['#C5A46D','#D9A6AE','#172B4D','#3F8F6B','#FAF7F2'];
 c.innerHTML=Array.from({length:70},(_,i)=>`<i style="left:${Math.random()*100}%;background:${col[i%5]};animation-delay:${Math.random()*.6}s;animation-duration:${2+Math.random()*1.5}s"></i>`).join('');document.body.append(c);setTimeout(()=>c.remove(),4000);beep('win')}
const PRAISE=[['Excellent!','ممتاز!'],['Well done!','أحسنتِ!'],['Great job!','عمل رائع!'],['Brilliant!','رائعة!'],['Keep it up!','استمري هكذا!'],['You got it!','إجابة صحيحة!']];
const ENCOURAGE=[['Nice try!','محاولة جميلة!'],['Almost there!','اقتربتِ كثيرًا!'],['Keep going!','واصلي، أنتِ تتعلمين!'],['Learn and grow!','كل خطأ خطوة نحو الإتقان!']];
function modal(html){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="card pop" role="dialog" aria-modal="true">${html}</div>`;m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-close]'))m.remove()});document.body.append(m);return m}
function barHtml(p){return `<div class="bar"><span style="width:${Math.max(0,Math.min(100,p))}%"></span></div>`}
/* ---------- question engine ---------- */
/* renderQ(el,q,{reveal,onDone(ok,given),ctx}) — reveal=false hides correct answer (placement tests) */
function isRight(q,g){
 const A=Array.isArray(q.a)?q.a:[q.a];
 switch(q.type){
  case 'order':return norm(g.join(' '))===norm(q.a.join(' '));
  case 'match':return g.every(([l,r])=>q.a.some(p=>p[0]===l&&p[1]===r));
  case 'fill':case 'write':return A.some(a=>norm(a)===norm(g));
  default:return g===q.a;
 }
}
function correctText(q){if(q.type==='order')return q.a.join(' ');if(q.type==='match')return q.a.map(p=>p.join(' = ')).join(' · ');return Array.isArray(q.a)?q.a[0]:q.a}
function hasAr(s){return /[\u0600-\u06FF]/.test(s)}
function qText(s){s=String(s??'');const m=s.match(/^([^\u0600-\u06FF]*?)\s*\(([^()]*[\u0600-\u06FF][^()]*)\)\s*$/);if(m&&m[1].trim())return `${en(m[1])}<span class="mute" style="display:block;font-size:.9em;font-weight:500">${esc(m[2])}</span>`;return hasAr(s)?esc(s):en(s)}
function renderQ(el,q,o={}){
 const reveal=o.reveal!==false;let done=false;
 const finish=g=>{if(done)return;done=true;const ok=isRight(q,g);
  if(!ok&&reveal!==false&&S)logMistake(q,g,o.ctx);if(S&&o.track!==false)skillHit(q.skill,ok);
  if(reveal){beep(ok?'ok':'bad');const P=ok?PRAISE[Math.random()*PRAISE.length|0]:ENCOURAGE[Math.random()*ENCOURAGE.length|0];
   const fb=document.createElement('div');fb.className='fb pop '+(ok?'ok':'bad');
   fb.innerHTML=`<b>${en(P[0])} · ${esc(P[1])}</b>${ok?'':`<div class="note">الإجابة الصحيحة: ${en(correctText(q))}</div>`}${q.why?`<div class="note">${esc(q.why)}</div>`:''}${!ok&&q.ex?`<div class="note">مثال: ${en(q.ex)}</div>`:''}`;
   el.append(fb)}else beep('tap');
  o.onDone&&o.onDone(ok,g)};
 const say=q.say?`<div style="margin:6px 0 14px">${audioBar(q.say)}</div>`:'';
 el.innerHTML=`<div class="qtext">${qText(q.q||'')}</div>${say}<div class="qa"></div>`;
 const qa=$('.qa',el);
 const mark=(btns,g)=>{if(!reveal){btns.forEach(b=>b.classList.toggle('sel',b.dataset.v===g));return}btns.forEach(b=>{if(b.dataset.v===q.a)b.classList.add('ok');else if(b.dataset.v===g)b.classList.add('bad');b.disabled=true})};
 if(['mc','tf','pic','listen'].includes(q.type)){
  const opts=q.type==='tf'?q.opts:shuffle(q.opts);
  qa.innerHTML=`<div class="opts">${opts.map(v=>`<button class="opt ${q.type==='pic'?'pic':''}" data-v="${esc(v)}">${q.type==='pic'?esc(v):qText(v)}</button>`).join('')}</div>`;
  const bs=$$('.opt',qa);bs.forEach(b=>b.onclick=()=>{if(done)return;mark(bs,b.dataset.v);finish(b.dataset.v)});
 }else if(q.type==='fill'||q.type==='write'){
  qa.innerHTML=`<form class="row"><input class="inp en" style="flex:1;text-align:left" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="إجابتكِ" placeholder="Type here…"><button class="btn">تحقق</button></form>`;
  const f=$('form',qa),i=$('input',qa);setTimeout(()=>i.focus({preventScroll:true}),50);
  f.onsubmit=e=>{e.preventDefault();if(done||!i.value.trim())return;i.disabled=true;$('button',f).disabled=true;
   const ok=isRight(q,i.value);if(reveal){i.style.borderColor=ok?'var(--ok)':'var(--bad)';if(!ok&&q.type==='write'&&!Array.isArray(q.a)||(!ok&&Array.isArray(q.a)&&q.a.length===1))qa.append(spellDiff(i.value,correctText(q)))}finish(i.value.trim())};
 }else if(q.type==='order'){
  const toks=shuffle(q.a.map((t,i)=>({t,i})));let ans=[];
  qa.innerHTML=`<div class="tokens en" data-ans aria-label="جملتكِ"></div><div class="tokens en" data-pool style="border-style:solid"></div><div class="row"><button class="btn ghost sm" data-clr>مسح</button><button class="btn" data-chk>تحقق</button></div>`;
  const A=$('[data-ans]',qa),P=$('[data-pool]',qa);
  const draw=()=>{A.innerHTML=ans.map((x,k)=>`<button class="tok" data-k="${k}">${esc(x.t)}</button>`).join('');P.innerHTML=toks.map(x=>`<button class="tok ${ans.includes(x)?'used':''}" data-i="${x.i}">${esc(x.t)}</button>`).join('');
   $$('[data-i]',P).forEach(b=>b.onclick=()=>{if(done)return;const x=toks.find(t=>t.i==b.dataset.i);if(!ans.includes(x)){ans.push(x);beep('tap');draw()}});
   $$('[data-k]',A).forEach(b=>b.onclick=()=>{if(done)return;ans.splice(+b.dataset.k,1);draw()})};draw();
  $('[data-clr]',qa).onclick=()=>{if(!done){ans=[];draw()}};
  $('[data-chk]',qa).onclick=()=>{if(done||ans.length<toks.length){if(!done)toast('رتبي جميع الكلمات أولًا');return}$('[data-chk]',qa).disabled=true;finish(ans.map(x=>x.t))};
 }else if(q.type==='match'){
  const L=q.a.map(p=>p[0]),R=shuffle(q.a.map(p=>p[1]));let sel=null;const made=[];
  qa.innerHTML=`<p class="mute" style="margin-top:0">اضغطي على كلمة من اليمين ثم ما يطابقها من اليسار.</p><div class="match"><div class="opts" style="grid-template-columns:1fr">${L.map(v=>`<button class="opt" data-l="${esc(v)}">${qText(v)}</button>`).join('')}</div><div class="opts" style="grid-template-columns:1fr">${R.map(v=>`<button class="opt" data-r="${esc(v)}">${qText(v)}</button>`).join('')}</div></div>`;
  const pal=['#D9A6AE','#C5A46D','#9CC3FF','#8FDBB5','#E8B4F0','#F5C98B'];
  const paint=()=>{$$('[data-l],[data-r]',qa).forEach(b=>{b.style.borderColor='';b.classList.remove('sel')});made.forEach(([l,r],k)=>{$(`[data-l="${CSS.escape(l)}"]`,qa).style.borderColor=pal[k];$(`[data-r="${CSS.escape(r)}"]`,qa).style.borderColor=pal[k]});if(sel)$(`[data-l="${CSS.escape(sel)}"]`,qa).classList.add('sel')};
  $$('[data-l]',qa).forEach(b=>b.onclick=()=>{if(done)return;sel=b.dataset.l;const k=made.findIndex(m=>m[0]===sel);if(k>-1)made.splice(k,1);paint()});
  $$('[data-r]',qa).forEach(b=>b.onclick=()=>{if(done||!sel)return;const r=b.dataset.r;const k=made.findIndex(m=>m[1]===r);if(k>-1)made.splice(k,1);made.push([sel,r]);sel=null;beep('tap');paint();
   if(made.length===L.length){if(reveal)made.forEach(([l,r])=>{const ok=q.a.some(p=>p[0]===l&&p[1]===r);$(`[data-l="${CSS.escape(l)}"]`,qa).classList.add(ok?'ok':'bad');$(`[data-r="${CSS.escape(r)}"]`,qa).classList.add(ok?'ok':'bad')});finish(made.slice())}});
 }
}
function spellDiff(g,c){const d=document.createElement('div');d.className='fb';d.style.background='var(--soft)';
 const G=g.trim();let h='';for(let i=0;i<Math.max(G.length,c.length);i++){const a=G[i]||'',b=c[i]||'';h+=a.toLowerCase()===b.toLowerCase()?esc(a):`<span style="color:var(--bad);text-decoration:underline;font-weight:700">${esc(a||'_')}</span>`}
 d.innerHTML=`<div>كتابتكِ: <span class="en" style="font-size:1.2rem">${h}</span></div><div>التهجئة الصحيحة: <b class="en" style="font-size:1.2rem;color:var(--ok)">${esc(c)}</b></div>`;return d}
/* run a sequence of questions. o:{title,reveal,ctx,onEnd(result),intro} result:{score,max,skills,wrong,secs,answers} */
function runQuiz(el,qs,o={}){
 let i=0,score=0;const t0=Date.now(),skills={},wrong=[],answers=[];
 const step=()=>{
  if(i>=qs.length){o.onEnd&&o.onEnd({score,max:qs.length,skills,wrong,answers,secs:(Date.now()-t0)/1000});return}
  const q=qs[i];
  el.innerHTML=`<div class="qbox"><div class="qhead"><span class="chip g en">${i+1} / ${qs.length}</span>${barHtml(i/qs.length*100)}${o.title?`<span class="chip">${esc(o.title)}</span>`:''}</div><div class="card"><div data-q></div><div class="row" style="margin-top:16px"><span class="sp"></span><button class="btn hid" data-next>${i+1<qs.length?'التالي':'عرض النتيجة'}</button></div></div></div>`;
  const nx=$('[data-next]',el);
  renderQ($('[data-q]',el),q,{reveal:o.reveal,ctx:o.ctx,track:o.track,onDone:(ok,g)=>{
   const sk=q.skill||'mixed';skills[sk]=skills[sk]||{c:0,t:0};skills[sk].t++;
   if(ok){score++;skills[sk].c++;o.onCorrect&&o.onCorrect(q,i)}else wrong.push((typeof q.q==='string'?q.q:'').slice(0,80));
   answers.push({q,g,ok});nx.classList.remove('hid');if(!o.reveal&&o.reveal!==undefined){setTimeout(()=>{i++;step()},350);nx.classList.add('hid')}else nx.focus({preventScroll:true})}});
  nx.onclick=()=>{i++;step();el.scrollIntoView({block:'start',behavior:'smooth'})};
 };step();
}
/* ---------- router ---------- */
let VIEW='home',ARG=null;const VIEWS={};
const TABS=[['home','الرئيسية'],['path','مساري'],['skills','المهارات'],['vocab','بنك الكلمات'],['games','الألعاب'],['challenge','تحدي 30 يومًا'],['plan','خطتي'],['mistakes','أخطائي'],['achievements','إنجازاتي'],['portfolio','ملفي']];
function renderTabs(){const T2=[['teacher','لوحة المعلمة'],['impact','تقرير الأثر']];const t=S?[...TABS,...(IS_TEACHER?T2:[])]:(IS_TEACHER?T2:[]);
 $('#tabs').innerHTML=t.length?t.map(([k,l])=>`<button data-go="${k}" class="${VIEW===k?'on':''}">${l}</button>`).join(''):''}
function go(v,arg){stopSpeak();VIEW=v;ARG=arg;render();window.scrollTo({top:0})}
function render(){
 if(!S&&VIEW!=='login'&&VIEW!=='tlogin'&&!(IS_TEACHER&&(VIEW==='teacher'||VIEW==='impact'))){VIEW='login'}
 renderTabs();renderStats();const m=$('#main');
 try{(VIEWS[VIEW]||VIEWS.home)(m,ARG)}catch(e){console.error(e);m.innerHTML=`<div class="card"><h2>حدث خطأ غير متوقع</h2><p class="mute">${esc(e.message)}</p><button class="btn" data-go="home">العودة للرئيسية</button></div>`}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;e.preventDefault();go(b.dataset.go,b.dataset.arg)});
function renderStats(){
 const el=$('#stats');if(!el)return;if(!S){el.innerHTML='';return}
 const nl=nextLesson();const q=S.queue.length;
 const sync=DBstate==='ready'?(q?`<span class="st">⏳ <i>${q}</i> نتيجة بانتظار الإرسال</span>`:`<span class="st">✓ متصلة بسجل المعلمة</span>`):DBstate==='checking'?'<span class="st">… جارٍ الاتصال</span>':(q||S.fbQueue.length?`<button class="st next" data-go="settings" style="background:#C5A46D">📨 أرسلي نتائجكِ للمعلمة · <i style="color:#172B4D">${q}</i></button>`:`<span class="st" title="النتائج محفوظة على الجهاز">◌ حفظ على الجهاز</span>`);
 el.innerHTML=`<span class="st">الطالبة <i>${esc(S.profile.code)}</i></span><span class="st">المستوى <i class="en">${curLevel()}</i></span><span class="st">النقاط <i class="en">${S.xp}</i></span><span class="st">النجوم <i class="en">${S.stars}</i></span><span class="st">أيام متتالية <i class="en">${S.streak}</i></span><span class="st">الإنجاز <i class="en">${progressPct()}%</i></span>${nl?`<button class="st next" data-go="lesson" data-arg="${nl.id}">التالي: <span class="en">${esc(nl.title)}</span></button>`:''}${sync}`;
}
/* ---------- header buttons ---------- */
$('#homeBtn').onclick=()=>go(S?'home':'login');
$('#fontUp').onclick=()=>{SET.fs=Math.min(1.4,+(SET.fs+.1).toFixed(2));applySettings()};
$('#fontDn').onclick=()=>{SET.fs=Math.max(.9,+(SET.fs-.1).toFixed(2));applySettings()};
$('#sndBtn').onclick=()=>{SET.snd=!SET.snd;applySettings();beep('ok')};
$('#darkBtn').onclick=()=>{const dk=document.documentElement.dataset.theme==='dark';SET.dark=!dk;applySettings()};
$('#setBtn').onclick=()=>go(S?'settings':'login');
/* ---------- login ---------- */
VIEWS.login=m=>{
 m.innerHTML=`<div style="max-width:520px;margin:20px auto">
 <div class="card pop"><div style="text-align:center;border-bottom:2px solid var(--gold);padding-bottom:12px;margin-bottom:14px"><div class="en" style="font-weight:700;color:var(--navy-t,var(--ink));font-size:1.15rem">English Starts Here</div><div style="font-size:.95rem;margin-top:4px">إعداد وتنفيذ معلمة اللغة الإنجليزية</div><div style="font-weight:800;font-size:1.2rem;color:var(--gold-d,#9A7A3F)">أ. تغريد هادي المفلح</div><div class="mute" style="font-size:.85rem">الثانوية العاشرة للبنات بعرعر</div></div><h1 style="font-size:1.9rem">مرحبًا بكِ 👋</h1><p class="mute">اكتبي اسمكِ الثلاثي وصفكِ وشعبتكِ. لا نطلب رقم الهوية أو الجوال أو البريد أو أي معلومات شخصية.</p>
 <form id="lf" style="display:grid;gap:12px">
  <label>اسمكِ الثلاثي<input class="inp" id="lc" required placeholder="مثال: نورة محمد العنزي" maxlength="40" autocomplete="off"></label><small class="mute" style="margin-top:-6px">اكتبيه بالطريقة نفسها في كل مرة ليرتبط تقدمكِ ونتائجكِ.</small>
  <label>الصف الدراسي<select class="inp" id="lg" required><option value="">اختاري</option><option>أول ثانوي</option><option>ثاني ثانوي</option><option>ثالث ثانوي</option></select></label>
  <label>الشعبة<select class="inp" id="ls" required><option value="">اختاري</option>${[1,2,3,4,5,6,7,8].map(n=>`<option>${n}</option>`).join('')}</select></label>
  <button class="btn">دخول · Start</button>
 </form>
 <p class="note-box" style="margin-top:16px">يُحفظ تقدمكِ على هذا الجهاز وهذا المتصفح. تُرسَل نتائج الأنشطة المكتملة فقط (الاسم والصف والشعبة والدرجات) إلى سجل المعلمة الخاص، ولا تظهر لأي طالبة أخرى.</p></div></div>`;
 const c=LS.get('esh_current',null);if(c){const st=LS.get(key(c),null);if(st){$('#lc').value=c;$('#lg').value=st.profile.grade;$('#ls').value=st.profile.cls}}
 $('#lf').onsubmit=e=>{e.preventDefault();const code=cleanName($('#lc').value);if(code.split(' ').length<2||code.length<5){toast('اكتبي اسمكِ واسم العائلة على الأقل، مثل: نورة العنزي','bad');return}
  login({code,grade:$('#lg').value,cls:$('#ls').value});go('home')};
};
/* ---------- settings ---------- */
VIEWS.settings=m=>{
 const q=S.queue.length;
 m.innerHTML=`<h2>الإعدادات والمزامنة</h2>
 <div class="grid w">
 <div class="card" id="sendCard"><h3>حفظ النتائج لدى المعلمة</h3>
  <p class="mute">${DB?'تُحفظ نتائجكِ تلقائيًا في سجل المعلمة عند اتصال الجهاز بالإنترنت.':'الحفظ التلقائي غير مفعّل بعد، لذلك تصل نتائجكِ للمعلمة عبر «رمز النتائج».'}</p>
  <p>بانتظار الإرسال: <b class="en">${q}</b> · حُفظت مباشرة: <b class="en">${S.sent.length}</b> · أُرسلت برمز: <b class="en">${S.handed.length}</b></p>
  <div data-send></div>
  ${S.handed.length?`<details style="margin-top:10px"><summary>المعلمة لم يصلها رمزي؟</summary><p class="mute">انسخي رمز جميع نتائجكِ السابقة وأعيدي إرساله. لن تتكرر النتائج عند المعلمة.</p><button class="btn sm ghost" id="cpyAll">نسخ رمز جميع نتائجي</button><textarea class="inp en hid" id="allCode" readonly style="font-size:.75rem;min-height:90px;margin-top:8px"></textarea></details>`:''}
 </div>
 <div class="card"><h3>الصوت والعرض</h3>
  <label>النطق المفضل<select class="inp" id="acc"><option value="en-US">أمريكي American</option><option value="en-GB">بريطاني British</option></select></label>
  <label style="display:block;margin-top:10px">سرعة النطق<select class="inp" id="rate"><option value="0.75">بطيئة</option><option value="1">طبيعية</option></select></label>
  <label class="row" style="margin-top:12px"><input type="checkbox" id="tmr" style="width:22px;height:22px"> تفعيل المؤقت في الألعاب (الافتراضي: بدون مؤقت)</label>
  <p class="mute" style="font-size:.88rem">${TTS_OK?`أصوات إنجليزية متاحة في جهازكِ: ${VOICES.length||'جارٍ التحميل'}`:'المتصفح لا يدعم النطق الصوتي.'}</p>
 </div>
 <div class="card"><h3>حسابي</h3><p>الاسم: <b>${esc(S.profile.code)}</b> · ${esc(S.profile.grade)} · الشعبة ${esc(S.profile.cls)}</p>
  <button class="btn ghost" id="out">تسجيل الخروج</button>
  <p class="mute" style="font-size:.88rem">تسجيل الخروج لا يحذف تقدمكِ من هذا الجهاز.</p></div>
 </div>`;
 $('#acc').value=SET.accent;$('#rate').value=String(SET.rate);$('#tmr').checked=SET.timer;
 $('#acc').onchange=e=>{SET.accent=e.target.value;applySettings()};$('#rate').onchange=e=>{SET.rate=+e.target.value;applySettings()};$('#tmr').onchange=e=>{SET.timer=e.target.checked;applySettings()};
 $('#out').onclick=logout;const sb=sendBox();sb.className='';$('[data-send]',m).replaceWith(sb);
 const ca=$('#cpyAll');if(ca)ca.onclick=async()=>{const t=`نتائج الطالبة ${S.profile.code} — English Starts Here\n`+await makeCode([...S.handed,...S.queue],S.fbQueue);const ta=$('#allCode');ta.value=t;ta.classList.remove('hid');try{await navigator.clipboard.writeText(t);toast('تم نسخ رمز جميع نتائجكِ ✓','ok')}catch(e){ta.select();toast('انسخي النص الظاهر يدويًا','bad')}};
};
/* ---------- boot ---------- */
(async()=>{
 applySettings();
 try{await loadData()}catch(e){$('#main').innerHTML=`<div class="card"><h2>تعذّر تحميل المحتوى</h2><p>${esc(e.message)}</p></div>`;return}
 const c=LS.get('esh_current',null);if(c&&LS.get(key(c),null)){S=Object.assign(blank({}),LS.get(key(c)));touchDay()}
 if(location.hash==='#teacher'&&window.teacherRoute)teacherRoute();else go(S?'home':'login');
 flush();
 matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(SET.dark==null)applySettings()});
})();

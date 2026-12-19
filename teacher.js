/* English Starts Here — Teacher dashboard. Opened only via #teacher; data comes from the Google Sheet after the server checks the teacher's key (the key is never in this code). */
const TSTYLE=document.createElement('style');TSTYLE.textContent=`:root{--s1:#2F5E9E;--s2:#C0587A}:root[data-theme=dark]{--s1:#5A8DD6;--s2:#D2738F}
.vb{display:flex;align-items:flex-end;gap:6px;height:180px;border-bottom:1px solid var(--line);padding-top:16px;overflow-x:auto}.vb .c{flex:1 0 34px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px;font-size:.75rem}
.vb .c i{display:block;width:70%;max-width:36px;background:var(--s1);border-radius:4px 4px 0 0}.vb .c span{color:var(--mute);white-space:nowrap}
.pp{display:grid;grid-template-columns:minmax(80px,9em) 1fr;gap:10px;align-items:center;margin:10px 0;font-size:.9rem}.pp .bs{display:grid;gap:2px}.pp .b{height:12px;border-radius:0 4px 4px 0;min-width:2px}
.lg{display:flex;gap:14px;font-size:.85rem;flex-wrap:wrap}.lg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-inline-end:5px;vertical-align:middle}
.hbar .bar>span.s1{background:var(--s1)}`;document.head.append(TSTYLE);
let TD={rows:[],fb:[],roster:[],loaded:false,err:null},TF={code:'',grade:'',cls:'',skill:'',level:'',from:'',to:'',mast:''};
async function tLoad(){
 TD.err=null;try{const j=await api({action:'read',key:TKEY},60000);
  const seen=new Set();TD.rows=(j.rows||[]).filter(r=>r&&r.Attempt_ID&&!seen.has(r.Attempt_ID)&&seen.add(r.Attempt_ID)).map(r=>({...r,Percentage:+r.Percentage||0,Score:+r.Score||0,Maximum_Score:+r.Maximum_Score||0,Current_Level:r.Current_Level,Grade:String(r.Grade??''),Class:String(r.Class??''),Date:String(r.Date||'').slice(0,10),Time:String(r.Time||'')}));
  TD.fb=j.fb||[];TD.roster=j.roster||[];TD.loaded=true}
 catch(e){TD.err=e.code==='bad_key'?'كلمة السر غير صحيحة.':e.code==='network'?'تعذّر الاتصال بجدول Google.':(e.code||e.message);if(e.code==='bad_key'){IS_TEACHER=false;TKEY='';try{sessionStorage.removeItem('esh_tkey')}catch(_){}}}
}
VIEWS.tlogin=m=>{
 if(!DB){m.innerHTML='<div class="card" style="max-width:560px;margin:20px auto"><h2>لوحة المعلمة</h2><p>لم يُربط الموقع بجدول Google بعد. ضعي رابط تطبيق Apps Script في ملف <b class="en">config.js</b> ثم أعيدي رفع الموقع.</p></div>';return}
 m.innerHTML=`<div style="max-width:480px;margin:20px auto"><div class="card"><h2>دخول المعلمة</h2><p class="mute">اكتبي كلمة السر التي عيّنتِها من قائمة «English Starts Here» داخل جدول Google. لا تُحفظ كلمة السر في الموقع، وتُنسى عند إغلاق المتصفح.</p>
 <form id="tlf" style="display:grid;gap:12px"><label>كلمة سر المعلمة<input class="inp" type="password" id="tk" required autocomplete="current-password"></label><button class="btn">دخول</button><p id="tlm" class="mute"></p></form></div></div>`;
 $('#tlf').onsubmit=async e=>{e.preventDefault();const btn=$('#tlf button');btn.disabled=true;$('#tlm').textContent='جارٍ التحقق وتحميل النتائج…';
  TKEY=$('#tk').value;IS_TEACHER=true;TD.loaded=false;await tLoad();btn.disabled=false;
  if(TD.loaded){try{sessionStorage.setItem('esh_tkey',TKEY)}catch(_){}go('teacher')}else{IS_TEACHER=false;$('#tlm').textContent=TD.err;TD.err=null}};
};
(function(){const k=(()=>{try{return sessionStorage.getItem('esh_tkey')}catch(e){return null}})();if(k&&DB){TKEY=k;IS_TEACHER=true}
 window.teacherRoute=()=>{history.replaceState(null,'',location.pathname+location.search);go(IS_TEACHER?'teacher':'tlogin')};
 window.addEventListener('hashchange',()=>{if(location.hash==='#teacher')teacherRoute()})})();
const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null;
function latest(rows,type){const m={};rows.filter(r=>r.Assessment_Type===type).forEach(r=>{const k=r.Student_Code,p=m[k];if(!p||(r.Date+r.Time)>(p.Date+p.Time))m[k]=r});return m}
function isoWeek(ds){const[y,mo,d]=ds.split('-').map(Number);const dt=new Date(Date.UTC(y,mo-1,d));const day=dt.getUTCDay()||7;dt.setUTCDate(dt.getUTCDate()+4-day);const y0=new Date(Date.UTC(dt.getUTCFullYear(),0,1));return dt.getUTCFullYear()+'-W'+String(Math.ceil(((dt-y0)/864e5+1)/7)).padStart(2,'0')}
function tFiltered(){return TD.rows.filter(r=>(!TF.code||r.Student_Code===TF.code)&&(!TF.grade||r.Grade===TF.grade)&&(!TF.cls||String(r.Class)===TF.cls)&&(!TF.skill||r.Skill===TF.skill||(r.Skill_Breakdown||'').includes('"'+TF.skill+'"'))&&(!TF.level||String(r.Current_Level)===TF.level)&&(!TF.from||r.Date>=TF.from)&&(!TF.to||r.Date<=TF.to)&&(!TF.mast||r.Mastery_Status===TF.mast))}
function tMetrics(rows){
 const codes=[...new Set(rows.map(r=>r.Student_Code))];const wk=addDays(todayStr(),-7);
 const pre=latest(rows,'Pre-test'),post=latest(rows,'Post-test');const paired=codes.filter(c=>pre[c]&&post[c]);
 const lq=rows.filter(r=>r.Assessment_Type==='Lesson Quiz'||r.Assessment_Type==='Weekly Quiz');
 const byStu={};lq.forEach(r=>{(byStu[r.Student_Code]=byStu[r.Student_Code]||[]).push(r.Percentage)});
 const struggling=Object.entries(byStu).filter(([c,a])=>a.length>=3&&avg(a)<60).map(x=>x[0]);
 const lessonsDone={};lq.filter(r=>/^L\d-\d\d$/.test(r.Lesson_ID)).forEach(r=>{(lessonsDone[r.Student_Code]=lessonsDone[r.Student_Code]||{})[r.Lesson_ID]=(lessonsDone[r.Student_Code][r.Lesson_ID]||false)||r.Mastery_Status==='Mastered'});
 const compl=codes.map(c=>Object.keys(lessonsDone[c]||{}).length/60*100),mastLess=codes.map(c=>{const o=lessonsDone[c]||{};const k=Object.keys(o);return k.length?Object.values(o).filter(Boolean).length/k.length*100:null}).filter(x=>x!=null);
 const skillAgg={};rows.forEach(r=>{let b=null;try{b=r.Skill_Breakdown?JSON.parse(r.Skill_Breakdown):null}catch(e){}
  if(b)Object.entries(b).forEach(([k,v])=>{const p=typeof v==='number'?v:pct(v.c,v.t);(skillAgg[k]=skillAgg[k]||[]).push(p)});else if(r.Skill&&SKILLS[r.Skill])(skillAgg[r.Skill]=skillAgg[r.Skill]||[]).push(r.Percentage)});
 const skillAvg=Object.fromEntries(Object.entries(skillAgg).map(([k,a])=>[k,avg(a)]));
 const mist={};rows.forEach(r=>(r.Wrong_Items||'').split(' | ').filter(Boolean).forEach(w=>{mist[w]=(mist[w]||0)+1}));
 const lvl={};codes.forEach(c=>{const rs=rows.filter(r=>r.Student_Code===c);const l=rs.reduce((a,r)=>(r.Date+r.Time)>(a.Date+a.Time)?r:a).Current_Level;lvl[l]=(lvl[l]||0)+1});
 return{codes,active:[...new Set(rows.filter(r=>r.Date>=wk).map(r=>r.Student_Code))],pre,post,paired,struggling,
  completed:Object.keys(post),notStarted:TD.roster.filter(c=>!TD.rows.some(r=>r.Student_Code===c)),
  preAvg:avg(Object.values(pre).map(r=>r.Percentage)),postAvg:avg(Object.values(post).map(r=>r.Percentage)),
  impAvg:paired.length?avg(paired.map(c=>post[c].Percentage-pre[c].Percentage)):null,
  mastery:avg(mastLess),completion:avg(compl),skillAvg,mist:Object.entries(mist).sort((a,b)=>b[1]-a[1]).slice(0,10),
  time:rows.reduce((s,r)=>s+(+r.Learning_Duration||0),0),lvl};
}
function pairedSkills(M){const out={};for(const k of ['phonics','vocab','grammar','reading','listening','spelling','sentence']){const a=[],b=[];M.paired.forEach(c=>{try{const p=JSON.parse(M.pre[c].Skill_Breakdown||'{}'),q=JSON.parse(M.post[c].Skill_Breakdown||'{}');if(p[k]!=null&&q[k]!=null){a.push(p[k]);b.push(q[k])}}catch(e){}});if(a.length)out[k]=[avg(a),avg(b),a.length]}return out}
function ppChart(ps){const ks=Object.keys(ps);if(!ks.length)return '<p class="mute">لا توجد طالبات لديهن اختبار قبلي وبعدي مكتملان بعد.</p>';
 return `<div class="lg"><span><i style="background:var(--s1)"></i>القبلي</span><span><i style="background:var(--s2)"></i>البعدي</span></div>${ks.map(k=>{const[a,b,n]=ps[k];return `<div class="pp"><span>${SKILLS[k]}</span><div class="bs"><div class="b" style="width:${a}%;background:var(--s1)" title="القبلي: ${a}% (ن=${n})"></div><div class="b" style="width:${b}%;background:var(--s2)" title="البعدي: ${b}% (ن=${n})"></div><small class="mute en">${a}% → ${b}% (${b-a>=0?'+':''}${b-a})</small></div></div>`}).join('')}`}
function hbars(obj,lab=k=>k,suffix='%'){const e=Object.entries(obj).filter(x=>x[1]!=null);if(!e.length)return '<p class="mute">لا توجد بيانات بعد.</p>';const mx=suffix==='%'?100:Math.max(...e.map(x=>x[1]));return e.map(([k,v])=>`<div class="hbar" title="${esc(lab(k))}: ${v}${suffix}"><span>${esc(lab(k))}</span><div class="bar"><span class="s1" style="width:${v/mx*100}%"></span></div><b class="en">${v}${suffix}</b></div>`).join('')}
function weekly(rows){const w={};rows.forEach(r=>{const k=isoWeek(r.Date);(w[k]=w[k]||[]).push(r.Percentage)});const ks=Object.keys(w).sort().slice(-12);if(!ks.length)return '<p class="mute">لا توجد بيانات بعد.</p>';
 return `<div class="vb">${ks.map(k=>{const a=avg(w[k]);return `<div class="c" title="${k}: متوسط ${a}% · ${w[k].length} محاولة"><b class="en">${a}%</b><i style="height:${a}%"></i><span class="en">${k.slice(5)}</span></div>`}).join('')}</div><p class="mute" style="font-size:.82rem">متوسط النسبة المئوية لجميع المحاولات في كل أسبوع (آخر 12 أسبوعًا).</p>`}
function trend(rows,code){const rs=rows.filter(r=>r.Student_Code===code).sort((a,b)=>(a.Date+a.Time)<(b.Date+b.Time)?-1:1);if(rs.length<2)return '<p class="mute">تحتاج الطالبة إلى محاولتين على الأقل لعرض التطور.</p>';
 const W=640,H=200,P=28;const x=i=>P+i*(W-2*P)/(rs.length-1),y=p=>H-P-p*(H-2*P)/100;
 return `<div class="tw"><svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:420px;height:auto" role="img" aria-label="تطور نتائج الطالبة"><g stroke="var(--line)">${[0,50,100].map(v=>`<line x1="${P}" x2="${W-P}" y1="${y(v)}" y2="${y(v)}"/>`).join('')}</g><g fill="var(--mute)" font-size="11">${[0,50,100].map(v=>`<text x="2" y="${y(v)+4}">${v}%</text>`).join('')}</g>
 <polyline fill="none" stroke="var(--s1)" stroke-width="2" points="${rs.map((r,i)=>x(i)+','+y(r.Percentage)).join(' ')}"/>${rs.map((r,i)=>`<circle cx="${x(i)}" cy="${y(r.Percentage)}" r="${r.Assessment_Type.includes('test')?6:4}" fill="${r.Assessment_Type.includes('test')?'var(--s2)':'var(--s1)'}" stroke="var(--card)" stroke-width="2"><title>${esc(r.Date)} · ${esc(r.Assessment_Type)} · ${esc(r.Lesson_Name)} · ${r.Percentage}%</title></circle>`).join('')}</svg></div><div class="lg"><span><i style="background:var(--s1)"></i>الأنشطة والدروس</span><span><i style="background:var(--s2)"></i>الاختبار القبلي/البعدي</span></div>`}
const COLS=['Student_Code','Grade','Class','Date','Time','Attempt_ID','Assessment_Type','Current_Level','Lesson_ID','Lesson_Name','Skill','Score','Maximum_Score','Percentage','Correct_Answers','Incorrect_Answers','Attempt_Number','Completion_Status','Mastery_Status','Learning_Duration','XP_Points'];
const csvOf=(rows,cols)=>'\ufeff'+[cols.join(','),...rows.map(r=>cols.map(c=>{const v=String(r[c]??'');return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(','))].join('\n');
VIEWS.teacher=async m=>{
 if(!IS_TEACHER){VIEWS.tlogin(m);return}
 if(!TD.loaded&&!TD.err){m.innerHTML='<div class="card"><p>جارٍ تحميل النتائج الفعلية من قاعدة البيانات…</p></div>';await tLoad();if(VIEW!=='teacher')return}
 if(TD.err){m.innerHTML=`<div class="card"><h2>تعذّر تحميل النتائج</h2><p class="mute">${esc(TD.err)}</p><button class="btn" id="rl">إعادة المحاولة</button></div>`;$('#rl').onclick=async()=>{TD.loaded=false;TD.err=null;VIEWS.teacher(m)};return}
 const rows=tFiltered(),M=tMetrics(rows),ps=pairedSkills(M);
 const opt=(arr,cur)=>arr.map(v=>`<option value="${esc(v)}"${String(cur)===String(v)?' selected':''}>${esc(v)}</option>`).join('');
 const uniq=k=>[...new Set(TD.rows.map(r=>String(r[k])))].sort();
 const cls={};rows.forEach(r=>{const k=r.Grade+' / '+r.Class;(cls[k]=cls[k]||[]).push(r.Percentage)});
 const lvlComp={};[1,2,3,4,5].forEach(l=>{const c=M.codes.map(code=>new Set(rows.filter(r=>r.Student_Code===code&&(r.Lesson_ID||'').startsWith('L'+l+'-')).map(r=>r.Lesson_ID)).size/12*100);lvlComp['المستوى '+l]=c.length?avg(c):null});
 m.innerHTML=`<div class="row"><h2 style="margin:0">لوحة متابعة المعلمة</h2><span class="sp"></span><button class="btn sm ghost" id="tr">تحديث البيانات</button><button class="btn sm ghost" id="tcsv">تصدير CSV</button><button class="btn sm ghost" id="txls">تصدير Excel</button><button class="btn sm" data-go="impact">تقرير قياس الأثر</button></div>
 <p class="mute">تُفتح هذه الصفحة بكلمة سر المعلمة فقط. البيانات حقيقية من جدول Google (${TD.rows.length} محاولة محفوظة) ولا يمكن للطالبات قراءتها. <button class="btn ghost sm" id="tout">خروج المعلمة</button></p><p class="mute" id="tmsg"></p>
 <div class="card"><div class="row" style="align-items:flex-end">
  <label>رمز الطالبة<select class="inp" id="f_code"><option value="">الكل</option>${opt(uniq('Student_Code'),TF.code)}</select></label>
  <label>الصف<select class="inp" id="f_grade"><option value="">الكل</option>${opt(uniq('Grade'),TF.grade)}</select></label>
  <label>الشعبة<select class="inp" id="f_cls"><option value="">الكل</option>${opt(uniq('Class'),TF.cls)}</select></label>
  <label>المهارة<select class="inp" id="f_skill"><option value="">الكل</option>${Object.entries(SKILLS).map(([k,v])=>`<option value="${k}"${TF.skill===k?' selected':''}>${v}</option>`).join('')}</select></label>
  <label>المستوى<select class="inp" id="f_level"><option value="">الكل</option>${opt([1,2,3,4,5],TF.level)}</select></label>
  <label>من<input type="date" class="inp" id="f_from" value="${TF.from}"></label><label>إلى<input type="date" class="inp" id="f_to" value="${TF.to}"></label>
  <label>الإتقان<select class="inp" id="f_mast"><option value="">الكل</option>${opt(['Mastered','Not yet'],TF.mast)}</select></label>
  <button class="btn sm ghost" id="fclr">مسح التصفية</button></div></div>
 ${!TD.rows.length?`<div class="card sec"><h3>لا توجد نتائج محفوظة بعد</h3><p>ستظهر الإحصاءات والرسوم هنا تلقائيًا عندما تبدأ الطالبات بإكمال الأنشطة. لا تُعرض أي بيانات تجريبية.</p></div>`:''}
 <div class="kpis sec">${[[M.codes.length,'طالبات مسجلات (لهن نتائج)'],[M.active.length,'نشطات آخر 7 أيام'],[M.completed.length,'أكملن البرنامج (اختبار بعدي)'],[M.struggling.length,'يحتجن دعمًا (متوسط < 60%)'],[TD.roster.length?M.notStarted.length:'—','لم يبدأن (من قائمة الرموز)'],[M.preAvg!=null?M.preAvg+'%':'—','متوسط القبلي'],[M.postAvg!=null?M.postAvg+'%':'—','متوسط البعدي'],[M.impAvg!=null?(M.impAvg>=0?'+':'')+M.impAvg:'—','متوسط التحسن (نقطة مئوية، ن='+M.paired.length+')'],[M.mastery!=null?M.mastery+'%':'—','نسبة الإتقان (الدروس)'],[M.completion!=null?M.completion+'%':'—','معدل إكمال الدروس'],[Math.round(M.time/60),'إجمالي دقائق التعلم المسجلة']].map(([v,l])=>`<div class="kpi"><b class="en">${esc(v)}</b><span>${l}</span></div>`).join('')}</div>
 <div class="grid w sec">
  <div class="card"><h3>مقارنة القبلي والبعدي حسب المهارة</h3>${ppChart(ps)}</div>
  <div class="card"><h3>تقدم الطالبات أسبوعيًا</h3>${weekly(rows)}</div>
  <div class="card"><h3>نسب إتقان المهارات</h3>${hbars(Object.fromEntries(Object.entries(M.skillAvg).sort((a,b)=>a[1]-b[1])),k=>SKILLS[k]||k)}<p class="mute" style="font-size:.82rem">مرتبة من الأكثر احتياجًا للدعم.</p></div>
  <div class="card"><h3>توزيع المستويات الحالية</h3>${hbars(Object.fromEntries(Object.entries(M.lvl).map(([k,v])=>['المستوى '+k,v])),k=>k,' طالبة')}</div>
  <div class="card"><h3>معدل إنجاز الدروس حسب المستوى</h3>${hbars(lvlComp)}</div>
  <div class="card"><h3>مقارنة أداء الشعب</h3>${hbars(Object.fromEntries(Object.entries(cls).map(([k,a])=>[k,avg(a)])))}</div>
 </div>
 <div class="card sec"><h3>تطور كل طالبة</h3><select class="inp" id="tst" style="max-width:260px"><option value="">اختاري رمز الطالبة</option>${opt(M.codes.sort(),'')}</select><div id="ttr" style="margin-top:10px"></div></div>
 <div class="grid w sec"><div class="card"><h3>أكثر الأخطاء شيوعًا</h3>${M.mist.length?`<ol>${M.mist.map(([q,n])=>`<li><span class="en">${esc(q)}</span> <span class="chip">${n}</span></li>`).join('')}</ol>`:'<p class="mute">لا توجد بيانات بعد.</p>'}</div>
  <div class="card"><h3>طالبات يحتجن إلى دعم</h3>${M.struggling.length?`<div class="row">${M.struggling.map(c=>`<span class="chip en">${esc(c)}</span>`).join('')}</div>`:'<p class="mute">لا يوجد حاليًا.</p>'}${TD.roster.length?`<h3 style="margin-top:14px">لم يبدأن بعد</h3><div class="row">${M.notStarted.map(c=>`<span class="chip g en">${esc(c)}</span>`).join('')||'<span class="mute">الجميع بدأن</span>'}</div>`:''}</div></div>
 <div class="card sec"><h3>سجل المحاولات (${rows.length})</h3><div class="tw" style="max-height:420px;overflow:auto"><table class="stack"><thead><tr>${['الرمز','الصف/الشعبة','التاريخ','النوع','الدرس','المهارة','الدرجة','%','الإتقان','المدة(د)'].map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>
 ${rows.slice().sort((a,b)=>(b.Date+b.Time)>(a.Date+a.Time)?1:-1).slice(0,300).map(r=>`<tr><td class="en">${esc(r.Student_Code)}</td><td>${esc(r.Grade)} / ${esc(r.Class)}</td><td class="en">${esc(r.Date)} ${esc(r.Time)}</td><td class="en">${esc(r.Assessment_Type)}</td><td class="en">${esc(r.Lesson_Name)}</td><td>${esc(SKILLS[r.Skill]||r.Skill)}</td><td class="en">${r.Score}/${r.Maximum_Score}</td><td class="en">${r.Percentage}%</td><td>${r.Mastery_Status==='Mastered'?'متقن':'لم يتقن بعد'}</td><td class="en">${Math.round((+r.Learning_Duration||0)/60)}</td></tr>`).join('')}</tbody></table></div>${rows.length>300?'<p class="mute">يُعرض أحدث 300 محاولة؛ صدّري CSV للسجل الكامل.</p>':''}</div>
 <div class="grid w sec"><div class="card"><h3>قائمة رموز الطالبات المسجلة</h3><p class="mute">أدخلي رموز طالباتكِ (رمز في كل سطر) لحساب «لم يبدأن بعد».</p><textarea class="inp en" id="ros" style="text-align:left;min-height:110px">${esc(TD.roster.join('\n'))}</textarea><button class="btn sm" id="rsv">حفظ القائمة</button></div>
  <div class="card"><h3>استيراد رموز النتائج من الطالبات</h3><p class="mute">الصقي هنا رسائل الطالبات كما وصلتكِ (رسالة واحدة أو عدة رسائل معًا). نستخرج الرموز تلقائيًا، ولا تتكرر النتائج إذا أُرسل الرمز نفسه مرتين.</p><textarea class="inp en" id="imp" style="text-align:left;min-height:130px" placeholder="نتائج الطالبة S001 — English Starts Here&#10;ESH2:..."></textarea><div class="row" style="margin-top:8px"><button class="btn sm" id="ims">استيراد</button><span class="mute" id="imr"></span></div><div id="imsum"></div></div></div>
 <div class="card sec"><h3>استبانة رضا الطالبات (${TD.fb.length} استجابة)</h3>${TD.fb.length?hbars(Object.fromEntries(FB_ITEMS.map((t,i)=>[t,+(TD.fb.reduce((s,f)=>s+(+f['Q'+(i+1)]||0),0)/TD.fb.length).toFixed(2)])),k=>k,' / 5')+`<details><summary>الإجابات المفتوحة</summary><ul>${TD.fb.filter(f=>f.Most_Liked||f.Suggestions).map(f=>`<li><b class="en">${esc(f.Student_Code)}</b>: ${esc(f.Most_Liked)}${f.Suggestions?' — اقتراح: '+esc(f.Suggestions):''}</li>`).join('')}</ul></details><button class="btn sm ghost" id="fcsv">تصدير الاستبانة CSV</button>`:'<p class="mute">لا توجد استجابات بعد.</p>'}</div>`;
 ['code','grade','cls','skill','level','from','to','mast'].forEach(k=>{$('#f_'+k).onchange=e=>{TF[k]=e.target.value;VIEWS.teacher(m)}});
 $('#fclr').onclick=()=>{Object.keys(TF).forEach(k=>TF[k]='');VIEWS.teacher(m)};
 $('#tr').onclick=async()=>{TD.loaded=false;await VIEWS.teacher(m)};
 $('#tst').onchange=e=>{$('#ttr').innerHTML=e.target.value?trend(rows,e.target.value):''};
 $('#tcsv').onclick=()=>saveFile(`english-learning-progress-${todayStr()}.csv`,new Blob([csvOf(rows,COLS)],{type:'text/csv'}),$('#tmsg'));
 $('#txls').onclick=async()=>{try{await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');const ws=XLSX.utils.json_to_sheet(rows.map(r=>Object.fromEntries(COLS.map(c=>[c,r[c]]))));const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'English Learning Progress');const out=XLSX.write(wb,{type:'array',bookType:'xlsx'});await saveFile(`English Learning Progress ${todayStr()}.xlsx`,new Blob([out]),$('#tmsg'))}catch(e){$('#tmsg').textContent='تعذّر إنشاء ملف Excel: '+e.message}};
 const fc=$('#fcsv');if(fc)fc.onclick=()=>saveFile(`student-feedback-${todayStr()}.csv`,new Blob([csvOf(TD.fb,['Student_Code','Grade','Class','Date','Time',...FB_ITEMS.map((_,i)=>'Q'+(i+1)),'Most_Liked','Suggestions'])]),$('#tmsg'));
 $('#tout').onclick=()=>{IS_TEACHER=false;TKEY='';TD={rows:[],fb:[],roster:[],loaded:false,err:null};try{sessionStorage.removeItem('esh_tkey')}catch(_){}go(S?'home':'login')};
 $('#rsv').onclick=async()=>{const codes=[...new Set($('#ros').value.split(/\s+/).map(s=>s.trim().toUpperCase()).filter(Boolean))];try{await api({action:'roster',key:TKEY,codes});TD.roster=codes;toast('تم حفظ قائمة الرموز ✓','ok');VIEWS.teacher(m)}catch(e){toast('تعذّر الحفظ: '+(e.code||e.message),'bad')}};
 $('#ims').onclick=async()=>{const txt=$('#imp').value;const codes=txt.match(/ESH[12]:[A-Za-z0-9+/=]+/g)||[];if(!codes.length&&txt.trim().length>40)codes.push(txt.trim());
  if(!codes.length){toast('لم نجد رمز نتائج في النص الملصق','bad');return}
  const btn=$('#ims'),st=$('#imr');btn.disabled=true;let rowsN=0,fbN=0,bad=0;const who={},seenA=new Set(),seenF=new Set();
  for(let k=0;k<codes.length;k++){st.textContent=`جارٍ استيراد الرمز ${k+1} من ${codes.length}…`;let d;try{d=await readCode(codes[k])}catch(e){bad++;continue}
   try{const rows=[],fbs=[];
    for(const r of d.rows){if(!r||!r.Attempt_ID||!r.Student_Code)continue;const code=String(r.Student_Code).replace(/[^A-Za-z0-9-]/g,'').slice(0,20);
     const clean=Object.fromEntries([...COLS,'Skill_Breakdown','Wrong_Items'].map(c=>[c,r[c]??'']));clean.Student_Code=code;rows.push(clean);
     if(!seenA.has(r.Attempt_ID)){seenA.add(r.Attempt_ID);who[code]=(who[code]||0)+1;rowsN++}}
    for(const f of d.fbs){if(!f||!f.Feedback_ID)continue;const code=String(f.Student_Code).replace(/[^A-Za-z0-9-]/g,'').slice(0,20);
     const clean={Feedback_ID:f.Feedback_ID,Student_Code:code,Grade:f.Grade||'',Class:f.Class||'',Date:f.Date||'',Time:f.Time||'',Most_Liked:String(f.Most_Liked||'').slice(0,500),Suggestions:String(f.Suggestions||'').slice(0,500)};FB_ITEMS.forEach((_,i)=>clean['Q'+(i+1)]=+f['Q'+(i+1)]||0);fbs.push(clean);
     if(!seenF.has(f.Feedback_ID)){seenF.add(f.Feedback_ID);fbN++}}
    for(let i=0;i<rows.length;i+=40)await api({action:'import',key:TKEY,rows:rows.slice(i,i+40),fbs:[]},60000);
    if(fbs.length)await api({action:'import',key:TKEY,rows:[],fbs},60000)}
   catch(e){btn.disabled=false;st.textContent='';toast('تعذّر الحفظ: '+(e.code||e.message),'bad');return}}
  btn.disabled=false;st.textContent='';$('#imp').value='';
  $('#imsum').innerHTML=`<div class="fb ok"><b>تم استيراد ${rowsN} محاولة${fbN?` و${fbN} استبانة`:''} من ${Object.keys(who).length} طالبة ✓</b><div class="note">${Object.entries(who).map(([c,n])=>`<span class="en">${esc(c)}</span>: ${n}`).join(' · ')}</div>${bad?`<div class="note" style="color:var(--bad)">${bad} رمز غير صالح أو ناقص — اطلبي من الطالبة إعادة نسخه كاملًا.</div>`:''}</div>`;
  TD.loaded=false;setTimeout(()=>VIEWS.teacher(m),2500)};
};
/* ---------- Impact measurement report ---------- */
VIEWS.impact=async m=>{
 if(!IS_TEACHER){go('home');return}
 if(!TD.loaded){m.innerHTML='<div class="card"><p>جارٍ تحميل البيانات…</p></div>';await tLoad()}
 const M=tMetrics(TD.rows),ps=pairedSkills(M);const dates=TD.rows.map(r=>r.Date).sort();
 const incomplete=M.codes.filter(c=>!(M.pre[c]&&M.post[c]));
 const imp=Object.entries(ps).map(([k,[a,b]])=>[k,b-a]).sort((x,y)=>y[1]-x[1]);
 const empty=!M.paired.length;
 m.innerHTML=`<div class="row noprint"><button class="btn ghost sm" data-go="teacher">→ لوحة المعلمة</button><span class="sp"></span><button class="btn" id="ip">حفظ PDF</button><button class="btn ghost" id="ipr">طباعة</button></div><p class="mute noprint" id="imsg"></p>
 <div class="report sec" id="irep"><div style="border-bottom:3px solid #C5A46D;padding-bottom:10px"><h2 style="margin:0">تقرير قياس الأثر</h2><div style="font-family:Poppins,sans-serif;color:#9A7A3F">Impact Measurement Report — English Starts Here</div></div>
 <table style="margin-top:12px"><tbody><tr><th>اسم البرنامج</th><td>English Starts Here — الإنجليزية تبدأ من هنا</td></tr><tr><th>المدرسة</th><td>الثانوية العاشرة للبنات بعرعر — الإدارة العامة للتعليم بمنطقة الحدود الشمالية</td></tr><tr><th>المعلمة</th><td>أ. تغريد هادي المفلح</td></tr><tr><th>مديرة المدرسة</th><td>أ. نوف رواف العنزي</td></tr><tr><th>الفئة المستهدفة</th><td>طالبات المرحلة الثانوية اللاتي يحتجن إلى تنمية المهارات اللغوية الأساسية</td></tr>
 <tr><th>مدة التنفيذ</th><td>${dates.length?`<span class="en">${dates[0]}</span> — <span class="en">${dates.at(-1)}</span>`:'—'}</td></tr><tr><th>عدد المستفيدات</th><td>${M.codes.length}</td></tr></tbody></table>
 <h3>أهداف البرنامج</h3><ul><li>تأسيس مهارات الحروف والأصوات والمفردات الأساسية.</li><li>بناء الجمل وفهم القواعد الأساسية من مستوى Pre-A1 إلى A2.</li><li>تنمية مهارات القراءة والاستماع والتحدث والكتابة بالتعلم الذاتي المتدرج.</li><li>قياس أثر التعلم بالمقارنة بين الاختبارين القبلي والبعدي.</li></ul>
 <h3>أدوات القياس</h3><ul><li>اختبار قبلي تشخيصي (40 سؤالًا في 7 مهارات) واختبار بعدي مكافئ.</li><li>اختبارات الدروس (5 أسئلة، الإتقان عند 80%) والمراجعات الأسبوعية والتحدي اليومي والألعاب.</li><li>استبانة رضا الطالبات (مقياس خماسي).</li></ul>
 ${empty?`<div class="note-box" style="margin-top:14px"><b>لا توجد بعد نتائج مكتملة للمقارنة.</b> يُبنى التقرير فقط على الطالبات اللاتي لديهن اختبار قبلي وبعدي مكتملان. عدد الحالات الناقصة حاليًا: ${incomplete.length}.</div>`:`
 <h3>نتائج الاختبارين (الطالبات ذوات النتيجتين المكتملتين: ${M.paired.length})</h3>
 <table><thead><tr><th>المؤشر</th><th>القبلي</th><th>البعدي</th><th>التحسن</th></tr></thead><tbody><tr><td>متوسط النسبة</td><td>${avg(M.paired.map(c=>M.pre[c].Percentage))}%</td><td>${avg(M.paired.map(c=>M.post[c].Percentage))}%</td><td><b>${M.impAvg>=0?'+':''}${M.impAvg}</b> نقطة مئوية</td></tr>
 <tr><td>طالبات حققن 80% فأكثر</td><td>${M.paired.filter(c=>M.pre[c].Percentage>=80).length}</td><td>${M.paired.filter(c=>M.post[c].Percentage>=80).length}</td><td></td></tr><tr><td>طالبات تحسنت نتيجتهن</td><td colspan="3">${M.paired.filter(c=>M.post[c].Percentage>M.pre[c].Percentage).length} من ${M.paired.length}</td></tr></tbody></table>
 <p style="font-size:.88rem">الحالات الناقصة (اختبار واحد فقط أو لا اختبار): <b>${incomplete.length}</b> — مستبعدة من المقارنة.</p>
 <h3>مقارنة المهارات</h3>${ppChart(ps)}
 <h3>نسبة الإتقان</h3><p>متوسط نسبة إتقان الدروس: <b>${M.mastery??'—'}%</b> · معدل إكمال الدروس: <b>${M.completion??'—'}%</b></p>
 <h3>أبرز جوانب التحسن</h3><ul>${imp.filter(x=>x[1]>0).slice(0,3).map(([k,v])=>`<li>${SKILLS[k]}: +${v} نقطة مئوية</li>`).join('')||'<li>لم يظهر تحسن موجب بعد.</li>'}</ul>
 <h3>مهارات تحتاج إلى استمرار الدعم</h3><ul>${Object.entries(ps).filter(([k,[a,b]])=>b<70).sort((x,y)=>x[1][1]-y[1][1]).map(([k,[a,b]])=>`<li>${SKILLS[k]}: ${b}% في البعدي</li>`).join('')||'<li>جميع المهارات فوق 70% في البعدي.</li>'}</ul>
 <h3>التوصيات</h3><ul>${Object.entries(ps).filter(([k,[a,b]])=>b<70).slice(0,3).map(([k])=>`<li>تكثيف أنشطة ${SKILLS[k]} في الخطة الأسبوعية والحصص العلاجية.</li>`).join('')}<li>متابعة الطالبات ذوات المتوسط الأقل من 60% (${M.struggling.length}) بخطط فردية.</li><li>تشجيع الاستمرار في تحدي 30 يومًا والمراجعة المتباعدة للمفردات.</li></ul>
 <h3>خطة التحسين المستقبلية</h3><ul><li>إعادة تطبيق البرنامج على الطالبات ذوات الحالات الناقصة لاستكمال القياس.</li><li>إضافة نصوص قراءة وأنشطة استماع إثرائية للمستوى الخامس.</li><li>مراجعة الأسئلة الأكثر خطأً وتطوير شرحها.</li></ul>`}
 <p style="font-size:.8rem;color:#5E6B80;margin-top:16px">أُعد التقرير آليًا من النتائج الفعلية المحفوظة بتاريخ <span class="en">${todayStr()}</span>. التصنيف تقديري خاص بالبرنامج ولا يمثل شهادة رسمية لمستويات CEFR.</p></div>`;
 $('#ip').onclick=()=>exportPDF($('#irep'),`impact-report-${todayStr()}.pdf`,'p',$('#imsg'));$('#ipr').onclick=()=>tryPrint($('#imsg'));
};

'use strict';
const words={
'en-US':{title:'Learner Portal',intro:'Your course materials are available after MAIC activates your enrollment following confirmation from your designated agent.',login:'Sign in',register:'Create an account',email:'Email',password:'Password',first:'First name',middle:'Middle name',last:'Last name',dob:'Date of birth',country:'Country of residence',phone:'Phone number',education:'Highest qualification',submit:'Create account',passwordHelp:'Use 8 or more characters, including at least one special character (e.g. !, @, #).',registered:'If the details are eligible, your account is ready. Sign in with your email and password. If you already have an account, use its original password or contact MAIC.',credentials:'The email or password is incorrect.',profile:'Check your details, date of birth, country and password length.',unavailable:'The service is temporarily unavailable. Please try again.',rate:'Too many attempts. Please try again in 15 minutes.',back:'Back to sign in',logout:'Sign out',materials:'Activated course materials',empty:'No course materials have been activated for your account yet.',open:'Open course PDF',pages:'pages',request:'Request a course',send:'Save course request',requested:'Your request is saved. Contact your designated agent; saving a request does not confirm payment or activate access.',agent:'Your designated agent',activation:'The agent confirms receipt of payment. MAIC separately reviews the confirmation and activates the selected course. Payment is made to the agent, not through this page.',privacy:'Your profile supports course registration and administration. Do not enter payment-card details here.',pending:'Requested courses awaiting activation',english:'PDF language: English',contact:'Contact MAIC for account assistance',choose:'Choose a course',home:'Return to MAIC'},
ar:{title:'بوابة المتعلّم',intro:'تتاح المادة العلمية بعد تفعيل اشتراكك من إدارة مايك عقب تأكيد الوكيل المخصص لك',login:'تسجيل الدخول',register:'إنشاء حساب',email:'البريد الإلكتروني',password:'كلمة المرور',first:'الاسم الأول',middle:'الاسم الأوسط',last:'اسم العائلة',dob:'تاريخ الميلاد',country:'بلد الإقامة',phone:'رقم الهاتف',education:'أعلى مؤهل دراسي',submit:'إنشاء الحساب',passwordHelp:'استخدم ٨ أحرف على الأقل، تتضمن رمزًا خاصًا واحدًا على الأقل مثل ! أو @ أو #.',registered:'إذا كانت البيانات مستوفية للشروط، فحسابك جاهز لتسجيل الدخول. إذا كان لديك حساب سابق، فاستخدم كلمة مروره الأصلية أو تواصل مع مايك',credentials:'البريد الإلكتروني أو كلمة المرور غير صحيحة',profile:'تحقق من البيانات وتاريخ الميلاد والبلد وطول كلمة المرور',unavailable:'الخدمة غير متاحة مؤقتاً، يرجى المحاولة لاحقاً',rate:'محاولات كثيرة، يرجى المحاولة بعد ١٥ دقيقة',back:'العودة إلى تسجيل الدخول',logout:'تسجيل الخروج',materials:'المواد العلمية للدورات المفعّلة',empty:'لم تُفعّل أي مادة علمية لحسابك حتى الآن',open:'فتح المادة العلمية بصيغة PDF',pages:'صفحة',request:'طلب الاشتراك في دورة',send:'حفظ طلب الاشتراك',requested:'حُفظ طلبك. تواصل مع الوكيل المخصص لك؛ حفظ الطلب لا يؤكد الدفع ولا يفعّل الوصول',agent:'الوكيل المخصص لك',activation:'يؤكد الوكيل استلام الدفع، ثم تراجع إدارة مايك التأكيد وتفعّل الدورة المحددة بصورة مستقلة. يتم الدفع لدى الوكيل، وليس عبر هذه الصفحة',privacy:'تُستخدم بيانات الحساب للتسجيل وإدارة الاشتراك. لا تُدخل بيانات بطاقتك المصرفية هنا',pending:'طلبات الدورات التي تنتظر التفعيل',english:'لغة ملف PDF: الإنجليزية',contact:'تواصل مع مايك للمساعدة في حسابك',choose:'اختر الدورة',home:'العودة إلى موقع مايك'},
ku:{title:'دەروازەی فێرخواز',intro:'ماددەی کۆرسەکە دوای پشتڕاستکردنەوەی بریکار و چالاککردنی بەشداری لەلایەن بەڕێوەبەرایەتی MAIC بەردەست دەبێت',login:'چوونەژوورەوە',register:'دروستکردنی هەژمار',email:'ئیمەیڵ',password:'وشەی نهێنی',first:'ناوی یەکەم',middle:'ناوی ناوەڕاست',last:'ناوی خێزان',dob:'بەرواری لەدایکبوون',country:'وڵاتی نیشتەجێبوون',phone:'ژمارەی تەلەفۆن',education:'بەرزترین بڕوانامە',submit:'دروستکردنی هەژمار',passwordHelp:'لانیکەم ٨ کاراکتەر و یەک نیشانەی تایبەت وەک ! یان @ بەکاربهێنە.',registered:'ئەگەر زانیارییەکان گونجاو بن، هەژمارەکەت ئامادەیە. بە ئیمەیڵ و وشەی نهێنی بچۆ ژوورەوە. بۆ هەژماری پێشوو وشەی نهێنیی ڕەسەن بەکاربهێنە یان پەیوەندی بە MAIC بکە',credentials:'ئیمەیڵ یان وشەی نهێنی هەڵەیە',profile:'زانیاری، بەرواری لەدایکبوون، وڵات و درێژی وشەی نهێنی بپشکنە',unavailable:'خزمەتگوزاری کاتێکی کورت بەردەست نییە، دواتر هەوڵ بدەوە',rate:'هەوڵی زۆر دراوە، دوای ١٥ خولەک هەوڵ بدەوە',back:'گەڕانەوە بۆ چوونەژوورەوە',logout:'چوونەدەرەوە',materials:'ماددەی کۆرسە چالاککراوەکان',empty:'هێشتا هیچ ماددەیەکی کۆرس بۆ هەژمارەکەت چالاک نەکراوە',open:'کردنەوەی ماددەی کۆرس بە PDF',pages:'لاپەڕە',request:'داواکردنی کۆرس',send:'پاشەکەوتکردنی داواکاری',requested:'داواکارییەکەت پاشەکەوت کرا. پەیوەندی بە بریکارەکەت بکە؛ ئەمە پشتڕاستکردنەوەی پارەدان یان چالاککردن نییە',agent:'بریکاری تەرخانکراو بۆ تۆ',activation:'بریکار وەرگرتنی پارە پشتڕاست دەکاتەوە، پاشان MAIC داواکارییەکە هەڵدەسەنگێنێت و کۆرسەکە چالاک دەکات. پارە لای بریکار دەدرێت، نەک لەم پەڕەیە',privacy:'زانیارییەکان بۆ تۆمارکردن و بەڕێوەبردنی بەشدارییە. زانیاری کارتی بانکی لێرە مەنووسە',pending:'داواکارییە چاوەڕوانەکان',english:'زمانی PDF: ئینگلیزی',contact:'بۆ یارمەتی هەژمار پەیوەندی بە MAIC بکە',choose:'کۆرسێک هەڵبژێرە',home:'گەڕانەوە بۆ MAIC'}
};
Object.assign(words,globalThis.MAIC_PORTAL_TRANSLATIONS||{});
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang='en-US';try{const v=localStorage.getItem('maic_lang');if(words[v])lang=v;}catch{}
const supported=new Set(languageOptions.map(row=>row[0]));if(!supported.has(lang))lang='en-US';
const languageSelect=document.querySelector('#language');languageSelect.innerHTML=languageOptions.map(([id,name])=>`<option value="${E(id)}">${E(name)}</option>`).join('');
let mode=new URLSearchParams(location.search).get('mode')==='register'?'register':'login',current=null,courses=[],enabledExamCourses=new Set();const target=new URL(location.href).searchParams.get('course')||'';
const accountCopy = {
  ar: ['تأكيد كلمة المرور','تذكّرني لمدة ٣٠ يوماً','يجب أن تتطابق كلمتا المرور.','تحقّق من بريدك الإلكتروني لتأكيد حسابك الجديد.','تم تأكيد الحساب. يمكنك تسجيل الدخول الآن.','انتهت صلاحية الرابط أو سبق استخدامه. سجّل الدخول أو أعد طلب التسجيل.'],
  ku: ['دووبارەکردنەوەی وشەی نهێنی','بۆ ٣٠ ڕۆژ بیرم بهێڵەوە','وشە نهێنییەکان دەبێت وەک یەک بن.','بۆ پشتڕاستکردنەوەی هەژمارەکەت ئیمەیڵەکەت بپشکنە.','هەژمارەکەت پشتڕاست کرایەوە.','بەستەرەکە بەسەرچووە یان بەکارهاتووە.'],
  'en-US': ['Confirm password','Remember me for 30 days','Passwords must match.','Check your email to confirm your new account.','Account confirmed. You can now sign in.','This link has expired or has already been used. Sign in or register again.']
};
const copy = () => accountCopy[lang] || accountCopy['en-US'];
const t=k=>words[lang][k];
const takeExamText=()=>lang==='ar'?'أدِّ الاختبار':lang==='ku'?'تاقیکردنەوەکە ئەنجام بدە':'Take the Exam';
function renderExamAction(c){
 // Only show a button when this authenticated learner is explicitly eligible.
 if(!enabledExamCourses.has(c.id))return '';
 return `<a class="button" href="./exam.html?course=${encodeURIComponent(c.id)}">${E(takeExamText())}</a>`;
}

async function call(url,data){const res=await fetch(url,{method:data?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:data?{'Content-Type':'application/json'}:{},body:data?JSON.stringify(data):undefined});const b=await res.json();if(!res.ok){const e=new Error(b.error||'unavailable');e.status=res.status;throw e;}return b;}
const label=(k,name,type='text',required=true,autocomplete='')=>`<label>${E(t(k))}<input name="${name}" type="${type}" ${required?'required':''} ${autocomplete?`autocomplete="${autocomplete}"`:''} ${autocomplete==='new-password'?'minlength="8" maxlength="200" pattern=".*[\\p{P}\\p{S}].*" aria-describedby="password-help"':''}></label>`;
const agentInstructions={"en":"Contact your designated agent to activate your courses or for more information.","ar":"لتفعيل دوراتك أو للحصول على مزيد من المعلومات، تواصل مع وكيلك المعتمد.","ku":"بۆ چالاککردنی خولەکانت یان زانیاریی زیاتر، پەیوەندی بە نوێنەرەکەتەوە بکە.","fr":"Contactez votre agent pour activer vos cours ou obtenir plus d’informations.","es":"Contacta con tu agente para activar tus cursos u obtener más información.","de":"Wenden Sie sich an Ihre Ansprechperson, um Ihre Kurse zu aktivieren oder mehr zu erfahren.","pt":"Contacte o seu agente para ativar os cursos ou obter mais informações.","it":"Contatta il tuo referente per attivare i corsi o per ulteriori informazioni.","zh":"请联系您的代理以激活课程或获取更多信息。","hi":"अपने पाठ्यक्रम सक्रिय करने या अधिक जानकारी के लिए अपने प्रतिनिधि से संपर्क करें।","pl":"Skontaktuj się z przedstawicielem, aby aktywować kursy lub uzyskać więcej informacji.","nl":"Neem contact op met uw vertegenwoordiger om cursussen te activeren of voor meer informatie.","ko":"과정 활성화 또는 자세한 정보는 담당자에게 문의하세요.","bg":"Свържете се с вашия представител за активиране на курсовете или за повече информация.","ro":"Contactați reprezentantul pentru activarea cursurilor sau pentru mai multe informații.","id":"Hubungi agen Anda untuk mengaktifkan kursus atau mendapatkan informasi lebih lanjut.","sr":"Обратите се свом представнику за активацију курсева или више информација.","tr":"Kurslarınızı etkinleştirmek veya bilgi almak için temsilcinizle iletişime geçin.","el":"Επικοινωνήστε με τον εκπρόσωπό σας για ενεργοποίηση μαθημάτων ή περισσότερες πληροφορίες.","th":"ติดต่อผู้แทนเพื่อเปิดใช้งานหลักสูตรหรือขอข้อมูลเพิ่มเติม","vi":"Liên hệ đại diện để kích hoạt khóa học hoặc biết thêm thông tin.","cs":"Pro aktivaci kurzů nebo další informace kontaktujte svého zástupce.","ja":"コースの有効化や詳細については担当者にお問い合わせください。","uk":"Зверніться до свого представника для активації курсів або отримання додаткової інформації."};
function agentInstruction(){return agentInstructions[lang.split('-')[0]] || agentInstructions.en;}
function coursePicker(){
 const available=courses.filter(c=>c.status==='published');
 const name=c=>lang==='ar'?c.ar:c.en;
 const selected=available.find(c=>c.id===target);
 return `<details class="course-picker"><summary>${E(selected?name(selected):t('choose'))}</summary><fieldset><legend>${E(t('choose'))}</legend>${available.map(c=>`<label><input type="radio" name="courseId" value="${E(c.id)}" ${c===selected?'checked':''}><span>${E(name(c))}</span></label>`).join('')}</fieldset></details>`;
}
document.addEventListener('change',event=>{
 const input=event.target;
 if(input.name!=='courseId'||!input.checked)return;
 const picker=input.closest('.course-picker');
 const summary=picker.querySelector('summary');
 summary.textContent=input.parentElement.textContent.trim();
 picker.open=false;
 input.form.querySelector('[type="submit"]').disabled=false;
 summary.focus();
});
function render(){document.title='MAIC | '+t('title');document.documentElement.lang=lang;document.documentElement.dir=['ar','ku'].includes(lang)?'rtl':'ltr';document.querySelector('#language').value=lang;let body='';
 if(!current){body=`<div class="panel"><h1>${E(t('title'))}</h1><p>${E(t('intro'))}</p><form id="account"><div class="grid" style="margin-top:24px">`;
 if(mode==='register')body+=label('first','firstName','text',true,'given-name')+label('last','lastName','text',true,'family-name')+label('dob','dob','date',true,'bday')+`<label>${E(t('country'))}<select name="country" required><option value="">—</option>${MAIC_COUNTRIES.map(c=>`<option value="${c.code}">${E(new Intl.DisplayNames([lang==='ku'?'ku':lang],{type:'region'}).of(c.code))}</option>`).join('')}</select></label>`+label('phone','phone','tel',true,'tel')+label('education','education');
 body+=label('email','email','email',true,'email')+label('password','password','password',true,mode==='register'?'new-password':'current-password')+(mode==='register'?'<label>'+E(copy()[0])+'<input required type="password" autocomplete="new-password" name="confirmPassword"></label>':'<label class="remember"><input type="checkbox" name="remember" '+(rememberLoginChecked()?'checked':'')+'> '+E(copy()[1])+'</label>')+`</div>${mode==='register' ?`<p class="muted" id="password-help">${E(t('passwordHelp'))}</p>`:''}<div class="actions ${mode==='register'?'signup-actions':''}"><button>${E(t(mode==='register'?'submit':'login'))}</button></div></form><p class="account-switch"><button class="text-link" type="button" data-mode="${mode==='register'?'login':'register'}">${E(t(mode==='register'?'back':'register'))}</button></p><p id="status" role="status"></p><p><a href="mailto:info@maic-edu.org">${E(t('contact'))}</a></p></div>`;
 }else{
 body=`<div class="panel"><div class="profile-heading"><h1>${E(current.student.name)}</h1><div class="profile-tools"><a class="button secondary" href="./certificates.html">${E(lang==='ar'?'شهاداتي':lang==='ku'?'بڕوانامەکانم':'My Certificates')}</a><button id="logout" class="secondary">${E(t('logout'))}</button></div></div><p class="muted">${E(current.student.email)}</p><h2>${E(t('materials'))}</h2>${current.courses.length?current.courses.map(c=>`<article class="course"><h3>${E(lang==='ar'?c.ar:c.en)}</h3><small>${E(t('english'))} · ${c.pages} ${E(t('pages'))}</small><br><a class="button" href="/api/learner/material?course=${encodeURIComponent(c.id)}" target="_blank" rel="noopener">${E(t('open'))}</a> ${renderExamAction(c)}</article>`).join(''):`<p>${E(t('empty'))}</p>`}</div><div class="panel"><h2>${E(t('request'))}</h2><form id="request">${coursePicker()}<div class="actions"><button type="submit" ${courses.some(c=>c.id===target && c.status==='published')?'':'disabled'}>${E(t('send'))}</button></div></form><p id="status" role="status"></p>${current.agent?`<h2>${E(t('agent'))}</h2><p>${E(current.agent.name)}<br><a href="mailto:${E(current.agent.email)}">${E(current.agent.email)}</a><br><a href="tel:${E(current.agent.phone)}" dir="ltr">${E(current.agent.phone)}</a></p><p class="muted">${E(agentInstruction())}</p>`:''}<h2>${E(t('pending'))}</h2>${current.requests.filter(r=>!current.courses.some(c=>c.id===r.course_id)).map(r=>{const c=courses.find(c=>c.id===r.course_id);return `<p>${E(c?(lang==='ar'?c.ar:c.en):r.course_id)}</p>`;}).join('')}</div>`;
 }
 document.querySelector('#portal').innerHTML=body;
}
function message(s,ok=false){const el=document.querySelector('#status');if(el){el.textContent=s;el.className=ok?'ok':'error';}}
async function refresh(){try{current=await call('/api/learner/session');}catch(e){current=null;if(e.status!==401){render();message(t('unavailable'));return;}}enabledExamCourses=new Set();if(current){try{const d=await call('/api/learner/exam-access');enabledExamCourses=new Set(Array.isArray(d.courses)?d.courses:[]);}catch{enabledExamCourses=new Set();}}render();}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-mode]');if(b){mode=b.dataset.mode;render();}if(e.target.closest('#logout')){try{await call('/api/learner/logout',{});current=null;enabledExamCourses=new Set();render();}catch{message(t('unavailable'));}}});
function rememberLoginChecked() {
 // Explicitly opting out is respected; new learners default to a persistent 30-day session.
 try { return localStorage.getItem('maic_remember_preference') !== 'off'; }
 catch { return true; }
}
function saveRememberLogin(enabled) {
 try {
  localStorage.setItem('maic_remember_preference', enabled ? 'on' : 'off');
  localStorage.removeItem('maic_remember_until'); // Retire the previous misleading UI-only expiry marker.
 } catch {}
}
function matchPasswords(form) {
 const confirmation=form.elements.confirmPassword;
 if(!confirmation) return true;
 const matches=form.elements.password.value===confirmation.value;
 confirmation.setCustomValidity(matches?'':copy()[2]);
 return matches;
}
document.addEventListener('input',e=>{if(e.target.form?.id==='account') matchPasswords(e.target.form);});
document.addEventListener('submit',async e=>{if(!['account','request'].includes(e.target.id))return;e.preventDefault();const form=e.target,button=form.querySelector('button');button.disabled=true;message('');try{if(!matchPasswords(form)){form.reportValidity();return;}const data=Object.fromEntries(new FormData(form));if(form.id==='request'){await call('/api/learner/request',data);await refresh();message(t('requested'),true);}else if(mode==='register'){await call('/api/learner/register',data);mode='login';render();message(copy()[3],true);}else{await call('/api/learner/login',data);saveRememberLogin(data.remember==='on');await refresh();}}catch(err){message(t(err.message in words[lang]?err.message:'unavailable'));}finally{button.disabled=false;}});
document.querySelector('#language').addEventListener('change',e=>{lang=e.target.value;try{localStorage.setItem('maic_lang',lang);}catch{}render();});
window.addEventListener('storage',e=>{if(e.key==='maic_lang'&&supported.has(e.newValue)){lang=e.newValue;render();}});
(async()=>{render();try{const d=await call('/api/content');courses=(d.document||d.content||d).courses||MAIC_COURSE_CATALOG;}catch{courses=MAIC_COURSE_CATALOG;}await refresh();
 const token=location.hash.match(/^#confirm=([a-f0-9]{64})$/)?.[1];
 if(token){
   try{await call('/api/learner/confirm',{token});history.replaceState(null,'',location.pathname);message(copy()[4],true);}
   catch(err){message(err.status===400?copy()[5]:t('unavailable'));}
 }
})();

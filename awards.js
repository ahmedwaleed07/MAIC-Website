'use strict';
/* MAIC Global Excellence Awards: public information only; nominations remain closed. */
(() => {
 const categories = [
  ['Innovation & Creativity','الابتكار والإبداع','Original solutions that create value.','حلول أصيلة تصنع قيمة ملموسة.'],
  ['Leadership & Management','القيادة والإدارة','Inspiring teams and improving organizations.','إلهام الفرق وتطوير أداء المؤسسات.'],
  ['Technology & Digital Transformation','التكنولوجيا والتحول الرقمي','Technology that advances how people work.','تكنولوجيا تطور أساليب العمل.'],
  ['Education & Knowledge Sharing','التعليم ونشر المعرفة','Empowering others through meaningful learning.','تمكين الآخرين عبر التعلم الفعال.'],
  ['Entrepreneurship & Business Excellence','ريادة الأعمال والتميز المؤسسي','Responsible enterprise and lasting value.','مشاريع مسؤولة وقيمة مستدامة.'],
  ['Community Impact & Humanitarian Service','الأثر المجتمعي والعمل الإنساني','Contributions that improve lives.','مساهمات تحسّن حياة الناس.']
 ];
 const steps = [
  ['Nominate','الترشيح','Submit achievements and evidence when nominations open.','إرسال الإنجازات والأدلة عند فتح الترشيحات.'],
  ['Review','المراجعة','Check eligibility and documentation.','التحقق من الأهلية والوثائق.'],
  ['Evaluate','التقييم','Assess impact, originality and integrity.','تقييم الأثر والأصالة والنزاهة.'],
  ['Recognize','التكريم','Honor selected achievements.','تكريم الإنجازات المختارة.']
 ];
 const fields = [
  ['Full name','الاسم الكامل'],['Contact email','البريد الإلكتروني'],
  ['Country','الدولة'],['Organization / title','المؤسسة / المسمى المهني'],
  ['Award category','فئة الجائزة'],['Nomination type (self or someone else)','نوع الترشيح (ذاتي أو للغير)']
 ];
 const criteria = [
  ['Impact','الأثر'],['Originality and innovation','الأصالة والابتكار'],
  ['Quality and supporting evidence','جودة الإنجاز والأدلة'],['Integrity and sustainability','النزاهة والاستدامة']
 ];
 const faqs = [
  ['Are nominations open?','هل باب الترشيح مفتوح؟','No. The nomination period and eligibility rules will be announced after the program is finalized.','لا. سيُعلن عن فترة الترشيح وشروط الأهلية بعد اعتماد البرنامج.'],
  ['Is this an academic degree?','هل هذه درجة أكاديمية؟','No. It is a professional recognition initiative based on documented achievements, not a degree, academic credit, accreditation or professional license.','لا. إنها مبادرة تكريم مهني تستند إلى الإنجازات الموثقة، وليست درجة أكاديمية أو ساعات دراسية معتمدة أو اعتماداً أو ترخيصاً مهنياً.'],
  ['How will nominations be evaluated?','كيف ستُقيّم الترشيحات؟','The proposed process includes eligibility and evidence review, an assessment of impact, originality, quality and integrity, and a documented selection process. Final rules will be announced before nominations open.','تتضمن الآلية المقترحة التحقق من الأهلية والأدلة، وتقييم الأثر والأصالة والجودة والنزاهة، وعملية اختيار موثقة. سيُعلن عن القواعد النهائية قبل فتح الترشيحات.'],
  ['Do I need to submit documents now?','هل يتعين إرسال وثائق الآن؟','No. This page is informational only and does not accept, transmit or store nomination information. Do not send personal documents at this stage.','لا. هذه الصفحة تعريفية فقط، ولا تستقبل بيانات الترشيح ولا ترسلها ولا تخزنها. يرجى عدم إرسال وثائق شخصية في هذه المرحلة.']
 ];
 function render(lang){
  const ar=lang==='ar', l=(en,arabic)=>ar?arabic:en, pair=a=>a[ar?1:0], desc=a=>a[ar?3:2];
  const cardHtml=categories.map((c,i)=>`<article class="maic-awards-card"><span class="maic-awards-num">${String(i+1).padStart(2,'0')}</span><h3>${pair(c)}</h3><p>${desc(c)}</p></article>`).join('');
  const stepsHtml=steps.map(c=>`<div class="maic-awards-step"><h3>${pair(c)}</h3><p>${desc(c)}</p></div>`).join('');
  const fieldHtml=fields.map(c=>`<label class="maic-awards-field"><span>${pair(c)}</span><input type="text" disabled autocomplete="off"></label>`).join('');
  const criterionHtml=criteria.map(c=>`<li>${pair(c)}</li>`).join('');
  const faqHtml=faqs.map(c=>`<details><summary>${pair(c)}</summary><p>${desc(c)}</p></details>`).join('');
  return `<div class="maic-awards" lang="${ar?'ar':'en'}" dir="${ar?'rtl':'ltr'}">
   <div class="maic-awards-statusbar">${l('COMING SOON — NOMINATIONS NOT OPEN','قريباً — الترشيحات غير مفتوحة')}</div>
   <section class="maic-awards-hero"><div class="maic-awards-wrap maic-awards-herogrid">
    <div><p class="maic-awards-eyebrow">${l('A new recognition initiative','مبادرة تكريم جديدة')}</p>
     <h1>${l('MAIC Global Excellence Awards','جوائز MAIC للتميز العالمي')}</h1>
     <p class="maic-awards-lead">${l('Recognizing achievement. Celebrating impact. Honoring the people whose work creates measurable progress in their profession and society.','نكرّم الإنجاز ونحتفي بالأثر. تقديرٌ للأشخاص الذين يحققون تقدماً ملموساً في مجالات عملهم ومجتمعاتهم.')}</p>
     <button type="button" class="maic-awards-cta" data-awards-scroll>${l('Explore award categories','استكشف فئات الجوائز')}</button>
     <p class="maic-awards-coming">${l('Coming soon','قريباً')}</p></div>
    <div class="maic-awards-heroart"><img src="/assets/maic-official-crest.png" alt="${l('Official MAIC crest','شعار MAIC الرسمي')}" width="691" height="648"></div>
   </div></section>
   <section class="maic-awards-section" id="maic-awards-categories" tabindex="-1"><div class="maic-awards-wrap">
     <h2>${l('Six paths to excellence','ستة مجالات للتميز')}</h2>
     <p class="maic-awards-intro">${l('Recognitions are based on documented achievements, not academic degrees or purchased titles.','تُمنح الجوائز على أساس الإنجازات الموثقة، ولا تمثل درجات أكاديمية أو ألقاباً تُشترى.')}</p>
     <div class="maic-awards-grid">${cardHtml}</div>
   </div></section>
   <section class="maic-awards-section maic-awards-dark"><div class="maic-awards-wrap">
     <h2>${l('From nomination to recognition','من الترشيح إلى التكريم')}</h2>
     <p class="maic-awards-intro">${l('An evidence-led review process designed to reward credible achievements and meaningful impact.','عملية تقييم تستند إلى الأدلة وتهدف إلى تقدير الإنجازات الموثوقة والأثر الحقيقي.')}</p>
     <div class="maic-awards-stepgrid">${stepsHtml}</div>
   </div></section>
   <section class="maic-awards-section"><div class="maic-awards-wrap">
     <h2>${l('Eligibility and evaluation','الأهلية والتقييم')}</h2>
     <p>${l('The initiative is intended to recognize documented professional and community achievements in the six award categories. Final eligibility rules and a nomination schedule will be announced before submissions open.','تهدف المبادرة إلى تكريم الإنجازات المهنية والمجتمعية الموثقة ضمن فئات الجوائز الست. سيُعلن عن شروط الأهلية النهائية وجدول الترشيحات قبل فتح باب التقديم.')}</p>
     <p>${l('Proposed evaluation areas include:','تشمل محاور التقييم المقترحة:')}</p><ul class="maic-awards-criteria">${criterionHtml}</ul>
   </div></section>
   <section class="maic-awards-section maic-awards-panel-section"><div class="maic-awards-wrap">
     <h2>${l('Nomination preview','معاينة استمارة الترشيح')}</h2>
     <p>${l('This preview illustrates the proposed nomination information. It does not accept, send or store information.','هذه معاينة للبيانات المقترحة في استمارة الترشيح. لا تستقبل المعلومات ولا ترسلها ولا تحفظها.')}</p>
     <fieldset disabled class="maic-awards-formbox"><legend class="maic-awards-sr">${l('Nomination form not available','استمارة الترشيح غير متاحة')}</legend>
       <div class="maic-awards-formgrid">${fieldHtml}
        <label class="maic-awards-field maic-awards-full"><span>${l('Summary of achievements (up to 500 words)','ملخص الإنجازات (حتى 500 كلمة)')}</span><textarea disabled rows="4"></textarea></label>
        <label class="maic-awards-field maic-awards-full"><span>${l('Evidence links and measurable outcomes','روابط الأدلة والنتائج القابلة للقياس')}</span><textarea disabled rows="3"></textarea></label>
        <div class="maic-awards-full maic-awards-notice">${l('Nominees will confirm accuracy and consent to the review of their information. Nominations are not open yet.','يؤكد المرشح صحة البيانات ويوافق على مراجعتها. باب الترشيحات غير مفتوح حالياً.')}</div>
        <button class="maic-awards-full maic-awards-disabled" type="button" disabled>${l('Nominations coming soon','الترشيحات قريباً')}</button>
       </div>
     </fieldset>
   </div></section>
   <section class="maic-awards-section"><div class="maic-awards-wrap">
     <h2>${l('Recognition with integrity','تكريم قائم على النزاهة')}</h2>
     <p>${l('The planned recognition is a MAIC Certificate of Recognition with a unique verification ID and QR code, subject to final program setup and approval. This is a professional recognition award, not an academic degree, academic credit, accreditation or professional license.','التكريم المقترح هو شهادة تقدير من MAIC برقم تحقق ورمز QR فريد بعد اعتماد البرنامج واستكمال إعداده. هذه جائزة تكريم مهني وليست درجة أكاديمية أو ساعات دراسية معتمدة أو اعتماداً أو ترخيصاً مهنياً.')}</p>
   </div></section>
   <section class="maic-awards-section maic-awards-panel-section"><div class="maic-awards-wrap">
     <h2>${l('Frequently asked questions','الأسئلة الشائعة')}</h2><div class="maic-awards-faq">${faqHtml}</div>
     <h2 class="maic-awards-privacy-title">${l('Privacy','الخصوصية')}</h2>
     <p>${l('No nomination data is collected on this page. Privacy and consent terms will be available before the application process opens.','لا يتم جمع أي بيانات للترشيح في هذه الصفحة. ستُتاح شروط الخصوصية والموافقة قبل فتح باب التقديم.')}</p>
   </div></section>
  </div>`;
 }
 window.maicAwardsRender=render;
 document.addEventListener('click',e=>{
  const button=e.target.closest('[data-awards-scroll]');
  if(!button)return;
  const section=document.getElementById('maic-awards-categories');
  if(section){section.focus({preventScroll:true});section.scrollIntoView({block:'start'});}
 });
})();

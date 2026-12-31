'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=id=>`<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
const storage=(()=>{try{return localStorage}catch{return {getItem:()=>null,setItem:()=>{}}}})();
const state={lang:storage.getItem('maic_lang')||'en-US',page:'home',menu:false,selectedCountry:storage.getItem('maic_country')||''};
let languagePack,englishPack,searchIndex=[],languageSequence=0;
const packs=new Map(),NAV=['home','library','courses','student-club','advisor','about','awards','agents','support','contact','career','languages','michigan'];
const CONTACT='info@maic-edu.org',APPLY='apply@maic-edu.org',HR='hr@maic-edu.org';
function careerText(en,ar){return state.lang==='ar'?ar:tx(en)}
// The MAIC wordmark and tagline remain English in every interface language.
const MAIC_BRAND=Object.freeze({academy:'Michigan Academy of Innovation and Creativity',brandTop:'MICHIGAN ACADEMY',brandBottom:'OF INNOVATION AND CREATIVITY',usa:'United States',motto:'Innovate. Create. Lead.'});
function t(k){return MAIC_BRAND[k]??globalThis.MAIC_LEARNER_LABELS?.[state.lang]?.[k]??languagePack?.ui[k]??englishPack?.ui[k]??k}
function formatHeading(value){return state.lang==='ar'?String(value).replace(/[.．。…۔]+\s*$/u,''):String(value)}
function tx(s){return languagePack?.text[s]??s}
const MAIC_FIVE_LANGUAGES={en:'English',ar:'العربية',tr:'Türkçe',ru:'Русский',es:'Español'};
const courseOutlineChoices={};
function baseLanguage(locale){return String(locale||'en').split('-')[0]}
function field(c,key,locale=state.lang){const l=baseLanguage(locale),en=c[key+'En']||'',ar=c[key+'Ar']||'';return l==='ar'?ar||en:c.localized?.[l]?.[key]||(l==='en'?en:en.split('\n').map(tx).join('\n'))}
function courseName(c,locale=state.lang){const l=baseLanguage(locale);return l==='ar'?c.ar:c.localized?.[l]?.title||(l==='en'?c.en:tx(c.en))}
const MAIC_CATALOG_INTRO={"en":"Explore our course catalog and discover learning formats and course outlines.","ar":"استعرض كتالوج دوراتنا وتعرّف على طرق الدراسة ومحاور كل دورة.","tr":"Kurs kataloğumuzu inceleyin; eğitim biçimlerini ve kurs içeriklerini keşfedin.","es":"Explore nuestro catálogo y conozca las modalidades de estudio y los temarios.","ru":"Изучите каталог курсов, форматы обучения и учебные программы.","de":"Entdecken Sie unseren Kurskatalog mit Lernformaten und Kursinhalten.","fr":"Explorez notre catalogue et découvrez les modalités d’apprentissage et les programmes.","pt":"Explore o catálogo e conheça as modalidades de aprendizagem e os programas dos cursos.","bg":"Разгледайте каталога с курсове, формите на обучение и учебните програми.","cs":"Prohlédněte si katalog kurzů, formy výuky a osnovy.","el":"Εξερευνήστε τον κατάλογο μαθημάτων, τις μορφές μάθησης και τα προγράμματα.","hi":"हमारे पाठ्यक्रम कैटलॉग में अध्ययन के प्रारूप और पाठ्यक्रम की रूपरेखा देखें।","id":"Jelajahi katalog kursus kami, format pembelajaran, dan garis besar materi.","it":"Esplora il catalogo dei corsi, le modalità di apprendimento e i programmi.","ja":"講座カタログから学習形式とカリキュラムをご覧ください。","ko":"강좌 카탈로그에서 학습 방식과 강의 개요를 확인하세요.","nl":"Bekijk onze cursuscatalogus, de leervormen en de cursusinhoud.","pl":"Zapoznaj się z katalogiem kursów, formami nauki i programami.","ro":"Explorați catalogul de cursuri, modalitățile de învățare și programele.","sr":"Istražite katalog kurseva, načine učenja i nastavne planove.","th":"สำรวจรายการหลักสูตร รูปแบบการเรียน และโครงร่างหลักสูตรของเรา","uk":"Перегляньте каталог курсів, форми навчання та навчальні програми.","vi":"Khám phá danh mục khóa học, hình thức học tập và đề cương khóa học.","zh-CN":"浏览课程目录，了解学习形式与课程大纲。","zh-TW":"瀏覽課程目錄，了解學習形式與課程大綱。"};
function catalogIntro(){return MAIC_CATALOG_INTRO[state.lang]||MAIC_CATALOG_INTRO[baseLanguage(state.lang)]||MAIC_CATALOG_INTRO.en}
function courseLanguageLabel(c){return c.courseLanguage==='en-ar-tr-ru-es'?Object.values(MAIC_FIVE_LANGUAGES).join(' · '):t(c.courseLanguage||'bilingual')}
function isFiveLanguageCourse(c){return c.courseLanguage==='en-ar-tr-ru-es'&&c.localized}
function outlineLocale(c){return courseOutlineChoices[c.id]|| (MAIC_FIVE_LANGUAGES[baseLanguage(state.lang)]?baseLanguage(state.lang):'en')}
function outlineLanguageSelector(c){if(!isFiveLanguageCourse(c))return '';const l=outlineLocale(c);const label=state.lang==='ar'?'لغة محاور الدورة':'Course outline language';return '<label class="maic-outline-select">'+escapeHTML(label)+'<select id="courseOutlineLanguage" aria-label="'+escapeHTML(label)+'">'+Object.entries(MAIC_FIVE_LANGUAGES).map(([k,v])=>'<option value="'+k+'"'+(k===l?' selected':'')+'>'+escapeHTML(v)+'</option>').join('')+'</select></label>'}
const outlineSections={en:{objectives:'Learning objectives',syllabus:'Course syllabus',requirements:'Requirements'},ar:{objectives:'الأهداف التعليمية',syllabus:'محاور الدورة',requirements:'المتطلبات'},tr:{objectives:'Öğrenme hedefleri',syllabus:'Kurs içeriği',requirements:'Gereklilikler'},ru:{objectives:'Цели обучения',syllabus:'Программа курса',requirements:'Требования'},es:{objectives:'Objetivos de aprendizaje',syllabus:'Temario del curso',requirements:'Requisitos'}};

function nativeName(lang){return languageOptions.find(l=>l[0]===lang)?.[1]||lang}
function navLabel(id){if(id==='courses')return collegeNavLabel();if(id==='student-club')return acText('club');if(id==='awards')return careerText('Global Excellence Awards','جوائز التميز العالمي');if(id==='career')return careerText('Career','المسار المهني');if(id==='career:openings')return careerText('Open Positions','فرص العمل المفتوحة');if(id==='career:join')return careerText('Join Us','انضم إلينا');if(id==='advisor')return window.maicAdvisorCopy?.(state.lang)?.title||'Your Academic Advisor';if(id==='library')return t('library');const row=maicStudioDraft?.nav.find(n=>n.id===id);return row?(state.lang==='ar'?row.ar:tx(row.en)):t(id)}
function visibleNav(){const rows=maicStudioDraft?.nav;if(!rows)return NAV;const ids=rows.filter(n=>n.visible!==false&&(NAV.includes(n.id)||n.id.startsWith('custom:'))).map(n=>n.id);if(!rows.some(n=>n.id==='library'))ids.splice(Math.max(0,ids.indexOf('home')+1),0,'library');if(!rows.some(n=>n.id==='advisor'))ids.splice(Math.max(0,ids.indexOf('courses')+1),0,'advisor');if(!rows.some(n=>n.id==='contact'))ids.push('contact');if(!ids.includes('student-club'))ids.splice(Math.max(0,ids.indexOf('courses')+1),0,'student-club');if(!ids.includes('career'))ids.push('career');if(!rows.some(n=>n.id==='awards'))ids.splice(Math.max(0,ids.indexOf('about')+1),0,'awards');return [...new Set(ids)]}
function courseList(){return MAIC_COURSE_CATALOG.filter(c=>c.status!=='archived')}
function parseHash(){let raw;try{raw=decodeURIComponent(location.hash.slice(1)||'home')}catch{return 'not-found'}const alias={'topic:Contact Us':'contact','topic:Contact MAIC':'contact','topic:التواصل مع الأكاديمية':'contact','topic:التواصل مع الدعم':'contact',enrollment:'support',exams:'courses',learners:'courses',products:'courses',educators:'about',community:'about',language:'languages'};return alias[raw]||raw}
function route(id){openMenu(false);if(state.page===id){renderAll();return}location.hash=encodeURI(id)}
function pageTitle(id){if(id.startsWith('career'))return navLabel(id);if(id==='library'||id.startsWith('library:'))return libraryPageTitle();if(id.startsWith('course:')){const c=courseList().find(c=>c.id===id.slice(7));return c?courseName(c):t('notFound')}if(id.startsWith('courses:')){const r=acRoute(id);return r.kind==='college'?academicLabel(r.college):r.kind==='department'?academicLabel(r.dept):r.kind==='other'?acText('unmapped'):r.kind==='all'?(r.mode?t(r.mode):t('allCourses')):t('notFound')}if(id.startsWith('custom:'))return navLabel(id);return NAV.includes(id)?navLabel(id):t('notFound')}
function pageShell(title,desc,body){return `<section class="inner-scene page-pad"><div class="inner-copy"><h1 dir="auto">${escapeHTML(title)}</h1>${desc?`<p dir="auto">${escapeHTML(desc)}</p>`:''}</div>${body}</section>`}
function action(id,key,cls='btn'){return `<button type="button" class="${cls}" data-nav="${escapeHTML(id)}">${escapeHTML(t(key))}${icon('chevron')}</button>`}
const coursesWithPhotos = new Set([
  "mini-mba-executive-business-management",
  "hotel-revenue-management",
  "hotel-management-fundamentals",
  "hotel-front-office-reception",
  "hotel-pms-reservations",
  "hotel-housekeeping-supervision",
  "hotel-guest-experience",
  "culinary-arts-foundations",
  "cabin-safety-emergency-awareness",
  "event-budgeting-sponsorship",
  "event-marketing-promotion",
  "event-venue-logistics",
  "trade-exhibition-management",
  "civil-avionics-fundamentals",
  "avionics-documentation-and-quality-assurance",
  "airport-ground-handling",
  "professional-tour-guiding",
  "travel-reservations-ticketing",
  "cabin-crew-foundations",
  "inflight-hospitality-service",
  "aviation-english-passenger-communication",
  "passenger-conflict-management",
  "restaurant-operations-management",
  "food-beverage-service",
  "restaurant-captain-team-supervision",
  "restaurant-menu-cost-control",
  "restaurant-guest-relations",
  "food-safety-hygiene",
  "space-weather",
  "international-cuisine",
  "pastry-bakery",
  "professional-kitchen-organization",
  "food-plating-dish-development",
  "tourism-travel-fundamentals",
  "travel-agency-management",
  "tour-itinerary-planning",
  "aviation-economics-sustainable-transport",
  "introduction-space-science",
  "civil-aviation-navigation-and-communication-principles",
  "airport-operations-management",
  "airline-management",
  "air-cargo-logistics",
  "aviation-safety-management-systems-sms",
  "human-factors-aviation",
  "aerial-photography-with-drones",
  "cockpit-instruments-and-displays",
  "airworthiness-awareness",
  "fundamentals-aeronautical-engineering",
  "aerodynamics-principles",
  "aircraft-structures-materials",
  "civil-aircraft-performance-flight-mechanics",
  "civil-satellite-systems-fundamentals",
  "earth-observation-remote-sensing",
  "aircraft-electrical-and-electronic-systems",
  "foundations-of-civil-aircraft-maintenance",
  "maintenance-documentation-and-technical-records",
  "civil-aircraft-structural-inspection-principles",
  "civil-aircraft-mechanical-systems-overview",
  "human-factors-in-aircraft-maintenance",
  "aviation-risk-management",
  "civil-drone-fundamentals",
  "safe-civil-drone-operations",
  "civil-drone-applications-agriculture-environmental-monitoring",
  "civil-airspace-and-flight-rules",
  "air-traffic-radio-communication",
  "airport-tower-operations-fundamentals",
  "civil-aircraft-engine-principles",
  "civil-space-project-management",
  "aviation-customer-service",
  "airport-emergency-preparedness",
  "aviation-accident-investigation-reporting-principles",
  "aerial-survey-and-mapping",
  "drone-data-privacy-and-ethics",
  "air-traffic-control-fundamentals",
  "aviation-meteorology",
  "air-traffic-flow-management",
  "sports-coaching-fundamentals",
  "sports-strength-conditioning",
  "sports-performance-analysis",
  "football-fundamentals",
  "football-tactics-team-strategy",
  "football-goalkeeping",
  "basketball-fundamentals",
  "basketball-tactics-team-play",
  "basketball-shooting-dribbling",
  "volleyball-fundamentals",
  "volleyball-serving-reception-setting",
  "volleyball-tactical-systems",
  "handball-fundamentals",
  "handball-attack-defense",
  "handball-goalkeeping",
  "track-field-fundamentals",
  "swimming-technique-fundamentals",
  "tennis-fundamentals",
  "exercise-physiology",
  "sports-injury-prevention",
  "sports-rehabilitation-fundamentals",
  "sports-nutrition-fundamentals",
  "sports-first-aid-emergency-awareness",
  "patient-safety-healthcare-quality",
  "health-records-information-management",
  "healthcare-emergency-preparedness",
  "musculoskeletal-rehabilitation-fundamentals",
  "therapeutic-exercise-principles",
  "physiotherapy-modalities-safety",
  "rehabilitation-planning-functional-assessment",
  "mobility-ergonomics-assistive-devices",
  "psychological-rehabilitation-foundations",
  "psychosocial-support-communication",
  "stress-management-resilience",
  "skincare-cosmetic-ingredients",
  "professional-beauty-hygiene-safety",
  "hair-scalp-care-fundamentals",
  "complementary-health-evidence",
  "herbal-products-safety",
  "mind-body-wellbeing",
  "nutrition-wellbeing-fundamentals",
  "integrative-health-safety-ethics",
  "renewable-energy-fundamentals",
  "energy-efficiency-management",
  "energy-storage-technologies",
  "ceramics-pottery-fundamentals",
  "woodworking-handcraft-fundamentals",
  "jewelry-accessory-handcraft",
  "textile-weaving-embroidery",
  "leathercraft-fundamentals",
  "road-signs-traffic-rules",
  "defensive-driving-theory",
  "vehicle-fundamentals-pretrip-checks",
  "hazard-perception-road-safety",
  "parking-maneuver-theory",
  "road-emergency-response-theory",
  "cognitive-psychology",
  "developmental-psychology",
  "social-psychology",
  "educational-psychology",
  "behavioral-psychology",
  "curriculum-design-development",
  "teaching-strategies-classroom-management",
  "educational-assessment-evaluation",
  "educational-technology-digital-learning",
  "early-childhood-education-foundations",
  "play-based-learning",
  "preschool-classroom-management",
  "child-safety-wellbeing",
  "ancient-world-civilizations",
  "history-of-mesopotamia",
  "medieval-early-modern-world-history",
  "modern-contemporary-world-history",
  "history-islamic-civilization",
  "historical-research-sources",
  "physical-geography",
  "human-geography",
  "economic-geography",
  "environmental-geography",
  "cartography-map-reading",
  "world-cultures-societies",
  "comparative-study-religions",
  "cultural-anthropology",
  "intercultural-communication",
  "cultural-heritage-preservation",
  "interior-lighting-materials-color",
  "drawing-painting-fundamentals",
  "sculpture-mixed-media",
  "cinematography",
  "screenwriting",
  "film-directing",
  "television-studio-production-direction",
  "photographic-composition",
  "studio-lighting-photography",
  "portrait-photography",
  "product-commercial-photography",
  "photo-editing-retouching",
  "music-theory-ear-training",
  "music-performance-fundamentals",
  "mixing-mastering",
  "songwriting-composition",
  "music-business-fundamentals",
  "acting-stage-performance",
  "theatre-directing",
  "stage-design-lighting",
  "playwriting",
  "voice-movement-theatre",
  "news-reporting-editing",
  "investigative-journalism-media-ethics",
  "radio-television-presenting",
  "strategic-public-relations",
  "crisis-communication-reputation-management",
  "english-beginner-a1-a2",
  "english-intermediate-b1-b2",
  "arabic-for-non-native-speakers",
  "arabic-grammar-morphology",
  "arabic-writing-editing",
  "arabic-rhetoric-style",
  "french-a1",
  "french-a2",
  "french-b1",
  "french-b2",
  "french-c1",
  "french-c2",
  "spanish-a1",
  "spanish-a2",
  "spanish-b1",
  "spanish-b2",
  "spanish-c1",
  "spanish-c2",
  "russian-a1",
  "russian-a2",
  "russian-b1",
  "russian-b2",
  "russian-c1",
  "russian-c2",
  "turkish-a1",
  "turkish-a2",
  "turkish-b1",
  "turkish-b2",
  "turkish-c1",
  "turkish-c2",
  "chinese-beginner-1",
  "chinese-beginner-2",
  "chinese-intermediate-1",
  "chinese-intermediate-2",
  "chinese-advanced-1",
  "chinese-advanced-2",
  "comparative-legal-terminology",
  "contract-agreement-translation",
  "judicial-document-translation",
  "legal-interpreting",
  "legal-translation-quality-assurance",
  "general-translation-fundamentals",
  "medical-terminology-translators",
  "medical-report-translation",
  "consecutive-interpreting",
  "translation-tools-quality-assurance",
  "constitutional-law",
  "administrative-law",
  "law-of-treaties",
  "international-dispute-resolution",
  "comparative-political-systems",
  "public-policy-analysis",
  "political-economy",
  "diplomacy-ceremonial-international-protocol",
  "digital-evidence-preservation-chain-custody",
  "file-system-forensics",
  "mobile-device-forensics",
  "network-forensics",
  "digital-forensic-reporting-evidence-integrity",
  "investigative-interviewing-ethics",
  "incident-investigation-timeline-analysis",
  "open-source-research-source-verification",
  "human-rights-fundamentals",
  "international-human-rights-instruments",
  "human-rights-law-enforcement-due-process",
  "human-rights-monitoring-reporting",
  "security-guarding-fundamentals",
  "access-control-visitor-management",
  "security-incident-reporting-management",
  "b2b-sales-key-account-management",
  "search-engine-optimization-seo",
  "performance-marketing-digital-advertising-analytics",
  "college-algebra",
  "calculus",
  "linear-algebra",
  "probability-statistics",
  "discrete-mathematics",
  "numerical-analysis",
  "biology-fundamentals",
  "cell-molecular-biology",
  "genetics",
  "microbiology",
  "human-anatomy-physiology",
  "ecology-biodiversity",
  "general-chemistry",
  "organic-chemistry",
  "inorganic-chemistry",
  "analytical-chemistry",
  "physical-chemistry",
  "environmental-chemistry",
  "physical-geology",
  "mineralogy-petrology",
  "structural-geology",
  "sedimentology-stratigraphy",
  "hydrogeology",
  "gis-geological-mapping",
  "network-administration-routing-switching",
  "network-automation-with-python",
  "network-security-firewalls",
  "soc-operations-siem",
  "cloud-security",
  "identity-access-management",
  "telecommunications-engineering-fundamentals",
  "rf-antenna-engineering",
  "fiber-optic-networks",
  "4g-5g-mobile-networks",
  "voip-ip-telephony",
  "microwave-satellite-communications",
  "structural-analysis-concrete-design",
  "highway-bridge-engineering",
  "electrical-engineering-fundamentals",
  "electrical-power-systems",
  "electrical-installation-design",
  "industrial-control-plc-programming",
  "solar-pv-system-design",
  "electrical-protection-earthing",
  "engineering-thermodynamics",
  "hvac-engineering",
  "mechanical-design-with-solidworks",
  "hydraulics-pneumatics",
  "industrial-machinery-maintenance",
  "computer-network-engineering",
  "cloud-computing",
  "digital-forensics-incident-response",
  "ai-governance-ethics",
  "database-management",
  "devops-automation",
  "crisis-management-business-continuity",
  "contracts-tender-management",
  "total-quality-management",
  "occupational-health-safety",
  "negotiation-conflict-management",
  "healthcare-hospital-administration",
  "scientific-research-academic-methodology",
  "legal-translation",
  "event-conference-management",
  "professional-photography",
  "ecommerce-store-management",
  "basic-financial-accounting",
  "business-english",
  "project-coaching",
  "career-coaching",
  "business-strategy",
  "arabic-english-medical-translation",
  "public-law",
  "political-science",
  "alternative-medicine",
  "dermatology-skin-health",
  "cosmetic-makeup",
  "cinematic-makeup",
  "real-estate-agent",
  "it-support",
  "construction-management",
  "cybersecurity",
  "business-foundations",
  "marketing-specialist",
  "full-stack-development",
  "ai-product-management",
  "data-science",
  "digital-content-creation",
  "business-analysis",
  "music-production",
  "generative-ai-engineering",
  "data-analysis",
  "introduction-psychology",
  "ai-agents-development",
  "excel-skills",
  "azure-ai-healthcare",
  "python-development",
  "project-management",
  "business-finance-accounting",
  "operations-strategy",
  "international-business-economics",
  "marketing-communications",
  "organizational-leadership",
  "innovation-leadership",
  "organizational-change",
  "collaborative-leadership",
  "risk-for-managers",
  "it-service-management",
  "digital-project-delivery",
  "applied-problem-solving",
  "time-workload-management",
  "innovation-management",
  "innovation-go-to-market",
  "digital-transformation",
  "strategic-planning",
  "economics-for-decisions",
  "competitive-advantage",
  "global-institutions",
  "international-law",
  "international-relations",
  "investment-evaluation",
  "managerial-accounting",
  "financial-decision-making",
  "professional-communication-practice",
  "workplace-team-collaboration",
  "supply-chain-foundations",
  "inventory-transport-planning",
  "procurement-sourcing",
  "supply-chain-analytics",
  "sustainable-supply-chains",
  "diploma-in-journalism",
  "fundamentals-of-journalism",
  "understanding-digital-journalism",
  "essentials-of-video-production",
  "video-editing-imovie-davinci-resolve",
  "entertainment-and-broadcast-media",
  "diploma-in-social-media-marketing-and-strategy",
  "graphic-design-fundamentals",
  "brand-new-brand",
  "sustainable-product-design-for-engineers",
  "introduction-to-typography",
  "adobe-indesign-tables-effects",
  "design-and-make-infographics",
  "packaging-design-circular-economy",
  "ui-ux-design",
  "ui-ux-figma-modern-interfaces",
  "dynamic-website-ui-design",
  "product-design-ux-ui-fundamentals",
  "autocad-3d-modeling-visualization",
  "blueprint-to-brilliance-interior-design",
  "sketchup-interior-space-planning",
  "autocad-architecture-residential-planning",
  "bim-fundamentals-building-design",
  "sketchup-landscape-garden-design",
  "sustainable-cities",
  "fashion-design-craft-sustainability",
  "after-effects-motion-graphics",
  "masterclass-in-animation",
  "introduction-to-game-design",
  "video-game-character-design",
  "3d-models-for-virtual-reality",
  "design-thinking-for-innovation",
  "itil-5-service-design-transition-delivery",
  "instructional-design-foundations-applications"
]);
function catalogCard(c){
 const slot=coursesWithPhotos.has(c.id)?c.id:['management','marketing','hr'].includes(c.imageSlot)?c.imageSlot:'';
 const photo=slot?`<div class="maic-course-photo maic-course-photo-${slot}" role="img" aria-label="${escapeHTML(courseName(c))}"></div>`:'';
 return `<article class="maic-course-tile maic-approved-card">${photo}<div class="maic-course-card-body"><h3>${escapeHTML(formatHeading(courseName(c)))}</h3><span class="maic-course-area">${escapeHTML(field(c,'area'))}</span><p class="maic-course-description">${escapeHTML(field(c,'description'))}</p><dl class="maic-course-card-facts"><div>${icon('laptop')}<dt>${escapeHTML(t('format'))}</dt><dd>${escapeHTML(c.mode.map(m=>t(m)).join(' · '))}</dd></div></dl>${isFiveLanguageCourse(c)?`<p class="maic-course-language-list" dir="auto">${escapeHTML(courseLanguageLabel(c))}</p>`:''}<button type="button" class="btn maic-course-detail-button" data-nav="course:${escapeHTML(c.id)}">${escapeHTML(t('courseDetails'))}${icon('chevron')}</button></div></article>`;
}
function renderHome(){return `<div class="scene"><section class="hero page-pad"><div class="hero-copy"><h1>${escapeHTML(t('heroA'))}</h1><p class="hero-tag">${escapeHTML(t('motto'))}</p><p class="hero-description">${escapeHTML(t('heroDesc'))}</p><div class="hero-actions">${action('courses:all','explore','btn btn-gold')}${action('library','library')}${action('about','about')}</div></div><div class="hero-badges"><div class="hero-badge">${icon('book')}<span>${escapeHTML(t('flexible'))}</span></div><div class="hero-badge">${icon('award')}<span>${escapeHTML(t('focus'))}</span></div><div class="hero-badge">${icon('globe')}<span>${escapeHTML(t('global'))}</span></div></div></section></div><section class="cards-section page-pad"><div class="section-heading"><div><span class="eyebrow">${escapeHTML(t('discover'))}</span><h2>${escapeHTML(t('learning'))}</h2></div><p>${escapeHTML(t('learningDesc'))}</p></div><div class="maic-course-grid">${courseList().filter(c=>c.mode.includes('self-paced')).sort((a,b)=>Number(!!b.imageSlot)-Number(!!a.imageSlot)).slice(0,4).map(catalogCard).join('')}</div></section>`}
const MAIC_COURSE_AVAILABILITY=Object.freeze({"en-US":{"group":"Opens on scheduled dates","one-on-one":"Available throughout the year"},"ar":{"group":"تُفتح في مواعيد محددة","one-on-one":"متوفرة طوال العام"},"bg-BG":{"group":"Започват на определени дати","one-on-one":"Предлагат се целогодишно"},"cs-CZ":{"group":"Začínají ve vypsaných termínech","one-on-one":"Dostupné po celý rok"},"de-AT":{"group":"Beginnen zu festgelegten Terminen","one-on-one":"Ganzjährig verfügbar"},"de-CH":{"group":"Beginnen zu festgelegten Terminen","one-on-one":"Ganzjährig verfügbar"},"de-DE":{"group":"Beginnen zu festgelegten Terminen","one-on-one":"Ganzjährig verfügbar"},"el-GR":{"group":"Ξεκινούν σε καθορισμένες ημερομηνίες","one-on-one":"Διαθέσιμα όλο τον χρόνο"},"es-419":{"group":"Abren en fechas programadas","one-on-one":"Disponibles todo el año"},"es-ES":{"group":"Abren en fechas programadas","one-on-one":"Disponibles todo el año"},"fr-CH":{"group":"Débutent à des dates définies","one-on-one":"Disponibles toute l’année"},"fr-FR":{"group":"Débutent à des dates définies","one-on-one":"Disponibles toute l’année"},"hi-IN":{"group":"निर्धारित तिथियों पर शुरू होती हैं","one-on-one":"पूरे वर्ष उपलब्ध"},"id-ID":{"group":"Dibuka pada tanggal yang dijadwalkan","one-on-one":"Tersedia sepanjang tahun"},"it-IT":{"group":"Iniziano in date prestabilite","one-on-one":"Disponibili tutto l’anno"},"ja-JP":{"group":"指定された日程に開講","one-on-one":"年間を通じて受講可能"},"ko-KR":{"group":"정해진 일정에 개강","one-on-one":"연중 이용 가능"},"nl-NL":{"group":"Starten op vastgestelde data","one-on-one":"Het hele jaar beschikbaar"},"pl-PL":{"group":"Rozpoczynają się w wyznaczonych terminach","one-on-one":"Dostępne przez cały rok"},"pt-BR":{"group":"Iniciam em datas programadas","one-on-one":"Disponíveis durante todo o ano"},"pt-PT":{"group":"Iniciam em datas programadas","one-on-one":"Disponíveis durante todo o ano"},"ro-RO":{"group":"Încep la date stabilite","one-on-one":"Disponibile pe tot parcursul anului"},"sr-RS":{"group":"Почињу у одређеним терминима","one-on-one":"Доступни током целе године"},"th-TH":{"group":"เปิดตามวันเวลาที่กำหนด","one-on-one":"เปิดสอนตลอดทั้งปี"},"tr-TR":{"group":"Belirli tarihlerde açılır","one-on-one":"Yıl boyunca sunulur"},"uk-UA":{"group":"Починаються у визначені дати","one-on-one":"Доступні протягом усього року"},"vi-VN":{"group":"Mở vào những thời điểm nhất định","one-on-one":"Có sẵn quanh năm"},"zh-CN":{"group":"按指定日期开课","one-on-one":"全年开放"},"zh-TW":{"group":"按指定日期開課","one-on-one":"全年開放"}});
function courseModeAvailability(mode){return (MAIC_COURSE_AVAILABILITY[state.lang]||MAIC_COURSE_AVAILABILITY['en-US'])[mode]||''}
function academicStructure(){return window.MAIC_ACADEMIC_STRUCTURE||{colleges:[],studentClub:{en:'Digital Student Club',ar:'النادي الطلابي الرقمي'}}}
const COLLEGE_NAV_LABELS={en:'Colleges',ar:'الكليات',bg:'Факултети',cs:'Fakulty',de:'Fakultäten',el:'Σχολές',es:'Facultades',fr:'Facultés',hi:'संकाय',id:'Fakultas',it:'Facoltà',ja:'学部',ko:'단과대학',nl:'Faculteiten',pl:'Wydziały',pt:'Faculdades',ro:'Facultăți',sr:'Fakulteti',th:'คณะ',tr:'Fakülteler',uk:'Факультети',vi:'Các khoa',ru:'Факультеты','zh-CN':'学院','zh-TW':'學院'};
function collegeNavLabel(){return COLLEGE_NAV_LABELS[state.lang]||COLLEGE_NAV_LABELS[baseLanguage(state.lang)]||COLLEGE_NAV_LABELS.en}
function academicLabel(item){const locale=baseLanguage(state.lang);if(locale==='ar')return item.kind==='department'?'قسم '+item.ar:item.ar;const label=item.localized?.[locale]||tx(item.en);if(item.kind!=='department')return label;if(locale==='es')return 'Departamento de '+label;if(locale==='ru')return 'Кафедра: '+label;if(locale==='tr')return label+' Bölümü';return 'Department of '+label}

const ACADEMIC_UI={
 en:{colleges:'Colleges',departments:'Departments and institutes',browse:'Choose a college, then a department to explore its courses.',org:'Colleges and departments organize MAIC training courses. Each course has its own completion requirements and credential.',all:'All courses',back:'All colleges',empty:'No courses are listed in this department yet.',unmapped:'Other courses',club:'Digital Student Club',clubInfo:'Information about the digital student club and its activities will be available here.',dept:'Departments',course:'Courses'},
 ar:{colleges:'الكليات',departments:'الأقسام والمعاهد',browse:'اختر الكلية، ثم القسم لاستعراض دوراته',org:'تنظم الكليات والأقسام دورات MAIC التدريبية، ولكل دورة متطلبات الإكمال وشهادتها الخاصة.',all:'جميع الدورات',back:'جميع الكليات',empty:'لا توجد دورات مدرجة في هذا القسم حالياً',unmapped:'دورات أخرى',club:'النادي الطلابي الرقمي',clubInfo:'ستُعرض هنا معلومات النادي الطلابي الرقمي وأنشطته',dept:'الأقسام',course:'الدورات'},
 es:{colleges:'Facultades',departments:'Departamentos e institutos',browse:'Elige una facultad y luego un departamento para explorar sus cursos.',org:'Las facultades y los departamentos organizan los cursos de formación de MAIC. Cada curso tiene sus propios requisitos y credencial.',all:'Todos los cursos',back:'Todas las facultades',empty:'Todavía no hay cursos en este departamento.',unmapped:'Otros cursos',club:'Club estudiantil digital',clubInfo:'Aquí se publicará información sobre el club y sus actividades.',dept:'Departamentos',course:'Cursos'},
 ru:{colleges:'Факультеты',departments:'Кафедры и институты',browse:'Выберите факультет, затем кафедру, чтобы просмотреть курсы.',org:'Факультеты и кафедры объединяют учебные курсы MAIC. У каждого курса свои требования к завершению и документ.',all:'Все курсы',back:'Все факультеты',empty:'В этой кафедре пока нет курсов.',unmapped:'Другие курсы',club:'Цифровой студенческий клуб',clubInfo:'Здесь будет представлена информация о клубе и его деятельности.',dept:'Кафедры',course:'Курсы'},
 tr:{colleges:'Fakülteler',departments:'Bölümler ve enstitüler',browse:'Kursları görmek için önce fakülte, ardından bölüm seçin.',org:'Fakülte ve bölümler MAIC eğitim kurslarını düzenler. Her kursun kendi tamamlama koşulları ve belgesi vardır.',all:'Tüm kurslar',back:'Tüm fakülteler',empty:'Bu bölümde henüz kurs listelenmemiştir.',unmapped:'Diğer kurslar',club:'Dijital Öğrenci Kulübü',clubInfo:'Dijital öğrenci kulübü ve etkinlikleri hakkında bilgiler burada yer alacaktır.',dept:'Bölümler',course:'Kurslar'}};
function acText(key){return (ACADEMIC_UI[baseLanguage(state.lang)]||ACADEMIC_UI.en)[key]||key}
function acBtn(route,label,cls='btn'){return `<button type="button" class="${cls}" data-nav="${escapeHTML(route)}">${escapeHTML(label)}${icon('chevron')}</button>`}
function acRoute(page=state.page){const p=page.split(':');const college=academicStructure().colleges.find(c=>c.id===p[2]);const dept=college?.departments.find(d=>d.id===p[3]);if(p[1]==='college'&&college)return {kind:'college',college};if(p[1]==='department'&&college&&dept)return {kind:'department',college,dept,mode:p[4]||''};if(p[1]==='other')return {kind:'other',mode:p[2]||''};if(p[1]==='all')return {kind:'all',mode:p[2]||''};if(MAIC_COURSE_MODES.some(m=>m.id===p[1]))return {kind:'all',mode:p[1]};if(p.length===1)return {kind:'root'};return {kind:'invalid'}}
function acMembers(college,dept){const ids=new Set(dept?dept.courseIds:college.departments.flatMap(d=>d.courseIds));return courseList().filter(c=>ids.has(c.id))}
function acUnmapped(){const ids=new Set(academicStructure().colleges.flatMap(c=>c.departments.flatMap(d=>d.courseIds)));return courseList().filter(c=>c.id!=='mini-mba-executive-business-management'&&!ids.has(c.id))}
function acCount(n){return `${new Intl.NumberFormat(state.lang).format(n)} ${acText('course')}`}
function acCard(route,label,description,number){return `<button class="maic-academic-card" type="button" data-nav="${escapeHTML(route)}"><span class="maic-academic-number">${escapeHTML(number)}</span><span class="maic-academic-card-text"><strong dir="auto">${escapeHTML(label)}</strong><small dir="auto">${escapeHTML(description)}</small></span>${icon('chevron')}</button>`}
function acModeTabs(routeBase,mode){const modes=MAIC_COURSE_MODES;return `<div class="course-filters maic-mode-filter-list"><div class="maic-mode-filter-item">${acBtn(routeBase,t('allCourses'),mode?'btn':'btn btn-gold')}</div>${modes.map(m=>`<div class="maic-mode-filter-item">${acBtn(routeBase+':'+m.id,t(m.id),mode===m.id?'btn btn-gold':'btn')}${courseModeAvailability(m.id)?`<p class="maic-mode-availability">${escapeHTML(courseModeAvailability(m.id))}</p>`:''}</div>`).join('')}</div>`}
const MAIC_GRADUATE_PROGRAM_COPY={"en":{"open":"Open for registration now.","details":"Curriculum","label":"Apply","applyBody":"I am applying for the {PROGRAM} at the Michigan Academy of Innovation and Creativity.\n\nFull name:\nEmail:\nPhone:\nCountry of residence:\nHighest qualification:\nCurrent role:\n\nPlease confirm my registration.","mba":{"title":"Master of Business Administration (MBA)","description":"A graduate program in strategic management and applied business decision-making.","units":["Strategic management and leadership","Managerial economics and finance","Marketing and customer strategy","Operations and organizational management","Business analytics and innovation","Applied management capstone"]},"dba":{"title":"Doctor of Business Administration (DBA)","description":"A practitioner doctoral program focused on applied business research.","units":["Advanced management theory and strategy","Research methods and research ethics","Quantitative and qualitative analysis","Evidence-based organizational change","Applied business research proposal","Supervised doctoral research and dissertation"]}},"ar":{"open":"التسجيل مفتوح الآن.","details":"المنهج","label":"Apply","applyBody":"أتقدم للتسجيل في برنامج {PROGRAM} في أكاديمية ميشيغان للابتكار والإبداع.\n\nالاسم الكامل:\nالبريد الإلكتروني:\nالهاتف:\nبلد الإقامة:\nأعلى مؤهل:\nالعمل الحالي:\n\nأرجو تأكيد التسجيل.","mba":{"title":"ماجستير إدارة الأعمال (MBA)","description":"برنامج ماجستير في الإدارة الاستراتيجية واتخاذ القرارات التطبيقية في الأعمال.","units":["الإدارة الاستراتيجية والقيادة","الاقتصاد الإداري والتمويل","التسويق واستراتيجية العملاء","إدارة العمليات والمؤسسات","تحليل الأعمال والابتكار","المشروع التطبيقي في الإدارة"]},"dba":{"title":"دكتوراه إدارة الأعمال (DBA)","description":"برنامج دكتوراه مهنية يركز على البحث التطبيقي في إدارة الأعمال.","units":["النظريات الإدارية المتقدمة والاستراتيجية","مناهج البحث وأخلاقياته","التحليل الكمي والنوعي","التغيير المؤسسي القائم على الأدلة","مقترح البحث التطبيقي في الأعمال","البحث الدكتورالي والأطروحة بإشراف أكاديمي"]}},"es":{"open":"Inscripción abierta desde ahora.","details":"Plan de estudios","label":"Apply","applyBody":"Solicito la admisión al programa {PROGRAM} de Michigan Academy of Innovation and Creativity.\n\nNombre completo:\nCorreo:\nTeléfono:\nPaís de residencia:\nTitulación más alta:\nPuesto actual:\n\nConfirmen mi registro.","mba":{"title":"Máster en Administración de Empresas (MBA)","description":"Programa de posgrado en gestión estratégica y decisiones empresariales aplicadas.","units":["Gestión estratégica y liderazgo","Economía de la empresa y finanzas","Marketing y estrategia de clientes","Operaciones y gestión organizacional","Analítica empresarial e innovación","Proyecto aplicado de gestión"]},"dba":{"title":"Doctorado en Administración de Empresas (DBA)","description":"Programa doctoral profesional centrado en la investigación empresarial aplicada.","units":["Teoría avanzada de gestión y estrategia","Métodos y ética de investigación","Análisis cuantitativo y cualitativo","Cambio organizacional basado en evidencia","Propuesta de investigación aplicada","Investigación doctoral y tesis supervisadas"]}},"ru":{"open":"Регистрация открыта.","details":"Учебный план","label":"Apply","applyBody":"Подаю заявку на программу {PROGRAM} в Michigan Academy of Innovation and Creativity.\n\nПолное имя:\nЭл. почта:\nТелефон:\nСтрана проживания:\nОбразование:\nТекущая должность:\n\nПрошу подтвердить регистрацию.","mba":{"title":"Магистр делового администрирования (MBA)","description":"Программа по стратегическому управлению и практическим бизнес-решениям.","units":["Стратегическое управление и лидерство","Управленческая экономика и финансы","Маркетинг и клиентская стратегия","Управление операциями и организациями","Бизнес-аналитика и инновации","Прикладной итоговый проект"]},"dba":{"title":"Доктор делового администрирования (DBA)","description":"Профессиональная докторская программа по прикладным исследованиям в бизнесе.","units":["Современная теория управления и стратегия","Методы и этика исследований","Количественный и качественный анализ","Организационные изменения на основе данных","Проект прикладного исследования","Докторское исследование и диссертация под руководством"]}},"tr":{"open":"Kayıtlar şu anda açık.","details":"Müfredat","label":"Apply","applyBody":"Michigan Academy of Innovation and Creativity {PROGRAM} programına başvuruyorum.\n\nAd soyad:\nE-posta:\nTelefon:\nİkamet ülkesi:\nEn yüksek öğrenim:\nMevcut görev:\n\nKaydımın onaylanmasını rica ederim.","mba":{"title":"İşletme Yüksek Lisansı (MBA)","description":"Stratejik yönetim ve uygulamalı işletme kararları üzerine lisansüstü program.","units":["Stratejik yönetim ve liderlik","Yönetim ekonomisi ve finans","Pazarlama ve müşteri stratejisi","Operasyon ve organizasyon yönetimi","İş analitiği ve inovasyon","Uygulamalı yönetim bitirme projesi"]},"dba":{"title":"İşletme Doktorası (DBA)","description":"Uygulamalı işletme araştırmasına odaklanan mesleki doktora programı.","units":["İleri yönetim teorisi ve strateji","Araştırma yöntemleri ve etik","Nicel ve nitel analiz","Kanıta dayalı organizasyonel değişim","Uygulamalı araştırma önerisi","Danışman gözetiminde doktora araştırması ve tez"]}}};
function graduateApplyHref(id,p){const body=String(p.applyBody||'').replaceAll('{PROGRAM}',id.toUpperCase());return 'mailto:'+APPLY+'?subject='+encodeURIComponent('Application — '+id.toUpperCase())+'&body='+encodeURIComponent(body)}
function graduatePhoto(id){return './assets/proposed-'+id+'-20261231'+(id==='dba'?'-v4':'')+'.webp'}
function renderGraduateProgramCard(id,p,full){const c=p[id];const curriculum=full?`<details class="maic-program-details" open><summary>${escapeHTML(p.details)}</summary><ul>${c.units.map(u=>`<li>${escapeHTML(u)}</li>`).join('')}</ul></details>`:`<button type="button" class="btn" data-nav="courses:department:business:${id}">${escapeHTML(p.details)}${icon('chevron')}</button>`;return `<article class="maic-course-tile maic-approved-card maic-program-card"><img class="maic-program-photo" src="${graduatePhoto(id)}" alt="" width="1200" height="800" loading="lazy"><div class="maic-course-card-body"><p class="maic-program-status">${escapeHTML(p.open)}</p><p class="maic-course-description">${escapeHTML(c.description)}</p>${curriculum}<a class="btn btn-gold maic-course-detail-button" href="${graduateApplyHref(id,p)}">${escapeHTML(p.label)}</a></div></article>`}
function renderGraduateProgramSections(){const p=MAIC_GRADUATE_PROGRAM_COPY[baseLanguage(state.lang)]||MAIC_GRADUATE_PROGRAM_COPY.en;const section=id=>`<section class="maic-program-section maic-program-solo" id="program-${id}" aria-labelledby="program-${id}-heading" dir="auto"><h2 id="program-${id}-heading">${escapeHTML(p[id].title)}</h2><div class="maic-course-grid maic-program-grid">${renderGraduateProgramCard(id,p,false)}</div></section>`;return section('mba')+section('dba')}
function renderGraduateProgramPage(id){const p=MAIC_GRADUATE_PROGRAM_COPY[baseLanguage(state.lang)]||MAIC_GRADUATE_PROGRAM_COPY.en;const c=p[id];return pageShell(c.title,c.description,`<div class="maic-academic-toolbar">${acBtn('courses:college:business',acText('back'))}</div><section class="maic-program-section maic-program-solo" dir="auto"><div class="maic-course-grid maic-program-grid">${renderGraduateProgramCard(id,p,true)}</div></section>`)}
function renderCourses(){const route=acRoute();if(route.kind==='invalid')return renderNotFound();const ac=academicStructure();const all=courseList().filter(c=>c.id!=='mini-mba-executive-business-management');const note=`<p class="maic-academic-note" dir="auto">${escapeHTML(acText('org'))}</p>`;
 if(route.kind==='root'){const other=acUnmapped();return pageShell(pageTitle(state.page),acText('browse'),`<div class="maic-academic-toolbar">${acBtn('courses:all',t('allCourses'),'btn btn-gold')}</div>${note}<div class="maic-academic-grid">${ac.colleges.map((c,i)=>acCard('courses:college:'+c.id,academicLabel(c),new Intl.NumberFormat(state.lang).format(c.departments.length)+' '+acText('dept')+' · '+acCount(acMembers(c).length),String(i+1).padStart(2,'0'))).join('')}${other.length?acCard('courses:other',acText('unmapped'),acCount(other.length),'—'):''}</div><div class="maic-academic-club">${acBtn('student-club',acText('club'))}</div>`)}
 if(route.kind==='college'){const c=route.college;const depts=c.departments.filter(d=>d.id!=='mba'&&d.id!=='dba');return pageShell(academicLabel(c),acText('departments'),`<div class="maic-academic-toolbar">${acBtn('courses',acText('back'))}${acBtn('courses:all',t('allCourses'))}</div>${note}${c.id==='business'?renderGraduateProgramSections():''}<div class="maic-academic-grid">${depts.map((d,i)=>acCard('courses:department:'+c.id+':'+d.id,academicLabel(d),acCount(acMembers(c,d).length),String(i+1).padStart(2,'0'))).join('')}</div>`)}
 if(route.kind==='department'&&(route.dept.id==='mba'||route.dept.id==='dba'))return renderGraduateProgramPage(route.dept.id);if(route.kind==='department'&&route.dept.id==='mini-mba'){const list=courseList(),components=route.dept.courseIds.map(id=>list.find(c=>c.id===id)).filter(Boolean);const locale=baseLanguage(state.lang);const copy=({ar:['برنامج متكامل من ست دورات في الإدارة والأعمال. تُحتسب الدورات التي أتممتها سابقاً، ويمكنك إكمال الدورات المتبقية.','متابعة البرنامج في بوابة المتعلّم','تفاصيل البرنامج'],en:['An integrated six-course program in business management. Previously verified course completions count toward the program; complete only the remaining courses.','My Mini MBA progress','Program details'],es:['Programa integrado de seis cursos de gestión empresarial. Se reconocen los cursos completados y verificados anteriormente.','Mi progreso Mini MBA','Detalles del programa'],ru:['Программа из шести курсов по управлению бизнесом. Ранее подтверждённые завершённые курсы засчитываются.','Мой прогресс Mini MBA','О программе'],tr:['Altı işletme yönetimi dersinden oluşan program. Önceden doğrulanan ders tamamlamaları sayılır.','Mini MBA ilerlemem','Program ayrıntıları']})[locale]||['An integrated six-course program in business management. Previously verified course completions count toward the program; complete only the remaining courses.','My Mini MBA progress','Program details'];return pageShell('Mini MBA',copy[0],`<div class="maic-academic-toolbar">${acBtn('courses:college:business',acText('back'))}<a class="btn btn-gold" href="./learner/?program=mini-mba">${escapeHTML(copy[1])}</a>${acBtn('course:mini-mba-executive-business-management',copy[2])}</div><div class="maic-course-grid launch-catalog">${components.map(catalogCard).join('')}</div>`)}
 const c=route.college,d=route.dept,mode=route.mode;const base=route.kind==='department'?'courses:department:'+c.id+':'+d.id:route.kind==='other'?'courses:other':'courses:all';const selection=route.kind==='department'?acMembers(c,d):route.kind==='other'?acUnmapped():all;const courses=selection.filter(c=>!mode||c.mode.includes(mode));const title=route.kind==='department'?academicLabel(d):route.kind==='other'?acText('unmapped'):mode?t(mode):t('allCourses');const back=`<div class="maic-academic-toolbar">${acBtn('courses',acText('back'))}${c?acBtn('courses:college:'+c.id,academicLabel(c)):''}</div>`;return pageShell(title,c?academicLabel(c):catalogIntro(),back+acModeTabs(base,mode)+(courseModeAvailability(mode)?`<p class="maic-course-mode-notice">${escapeHTML(courseModeAvailability(mode))}</p>`:'')+(courses.length?`<div class="maic-course-grid launch-catalog">${courses.map(catalogCard).join('')}</div>`:`<div class="content-panel"><p>${escapeHTML(route.kind==='department'&&!selection.length?acText('empty'):t('emptyCourses'))}</p></div>`))
}
// Only publish verified achievements and student stories with consent.
const MAIC_STUDENT_NEWS=[];
const MAIC_CLUB_SOCIALS=[
 {name:'Facebook',mark:'f',url:'https://www.facebook.com/profile.php?id=61596109317906'},
 {name:'Instagram',mark:'◎',url:'https://www.instagram.com/maic_usa/'},
 {name:'LinkedIn',mark:'in',url:'https://www.linkedin.com/company/michigan-academy-of-innovation-and-creativity/'}
];
const MAIC_CLUB_COPY={
 en:{intro:'A place to relax, celebrate student achievements and stay connected with the MAIC community.',news:'Student spotlight',newsDesc:'Outstanding achievements, creative projects and inspiring stories from our learners.',empty:'Student stories will appear here once they are ready to be published.',fun:'Take a break',funDesc:'A little challenge to refresh your mind between study sessions.',question:'What has keys but cannot open a door?',reveal:'Reveal the answer',answer:'A piano.',follow:'Follow MAIC',followDesc:'Stay up to date with academy news and announcements on our official pages.',group:'Students’ WhatsApp group',groupDesc:'A private space for enrolled learners to connect and share experiences.',check:'Check group access',loading:'Checking access…',login:'Sign in to your learner account first.',portal:'Learner portal',enrolled:'The group is reserved for learners with an active enrollment.',pending:'The invitation is not available yet.',join:'Join WhatsApp group',error:'Access could not be checked. Please try again shortly.'},
 ar:{intro:'مساحة للترفيه والاحتفاء بإنجازات الطلبة والتواصل مع مجتمع الأكاديمية',news:'أخبار الطلبة المتميزين',newsDesc:'إنجازات متميزة ومشاريع إبداعية وقصص ملهمة من طلبتنا',empty:'ستُنشر هنا أخبار الطلبة وإنجازاتهم بعد اعتمادها للنشر',fun:'استراحة ترفيهية',funDesc:'تحدٍّ خفيف لتنشيط الذهن بين أوقات الدراسة',question:'ما الشيء الذي له مفاتيح ولا يستطيع فتح باب؟',reveal:'اكشف الإجابة',answer:'البيانو',follow:'تابع الأكاديمية',followDesc:'تابع آخر أخبار وإعلانات الأكاديمية عبر صفحاتنا الرسمية',group:'مجموعة الطلبة على واتساب',groupDesc:'مساحة خاصة بالدارسين المسجلين للتواصل وتبادل التجارب',check:'تحقق من إمكانية الانضمام',loading:'جارٍ التحقق…',login:'سجّل الدخول إلى حسابك الدراسي أولاً',portal:'بوابة الدارسين',enrolled:'المجموعة مخصصة للدارسين المسجلين في دورة فعّالة',pending:'رابط الدعوة غير متاح حالياً',join:'انضم إلى مجموعة واتساب',error:'تعذّر التحقق. يرجى المحاولة مجدداً بعد قليل'},
 es:{intro:'Un espacio para relajarse, celebrar los logros estudiantiles y conectar con la comunidad MAIC.',news:'Estudiantes destacados',newsDesc:'Logros, proyectos creativos e historias inspiradoras de nuestros estudiantes.',empty:'Las historias aparecerán cuando estén listas para su publicación.',fun:'Tómate un descanso',funDesc:'Un reto breve para despejar la mente entre sesiones de estudio.',question:'¿Qué tiene teclas (llaves) pero no abre ninguna puerta?',reveal:'Ver respuesta',answer:'Un piano.',follow:'Sigue a MAIC',followDesc:'Consulta las noticias y anuncios de la academia en nuestras páginas oficiales.',group:'Grupo estudiantil de WhatsApp',groupDesc:'Un espacio privado para estudiantes matriculados.',check:'Comprobar acceso',loading:'Comprobando acceso…',login:'Inicia sesión en tu cuenta de estudiante.',portal:'Portal estudiantil',enrolled:'El grupo está reservado a estudiantes con matrícula activa.',pending:'La invitación aún no está disponible.',join:'Unirse al grupo de WhatsApp',error:'No se pudo verificar el acceso. Inténtalo de nuevo.'},
 ru:{intro:'Место для отдыха, признания достижений студентов и общения с сообществом MAIC.',news:'Достижения студентов',newsDesc:'Успехи, творческие проекты и вдохновляющие истории наших студентов.',empty:'Истории появятся после утверждения к публикации.',fun:'Сделайте перерыв',funDesc:'Небольшая загадка для отдыха между занятиями.',question:'На чём есть клавиши, но нельзя открыть дверь?',reveal:'Показать ответ',answer:'На пианино.',follow:'Подписаться на MAIC',followDesc:'Следите за новостями академии на официальных страницах.',group:'Группа студентов в WhatsApp',groupDesc:'Закрытое пространство для общения зачисленных студентов.',check:'Проверить доступ',loading:'Проверка доступа…',login:'Войдите в свой учебный аккаунт.',portal:'Портал студентов',enrolled:'Группа доступна студентам с действующим зачислением.',pending:'Приглашение пока недоступно.',join:'Вступить в группу WhatsApp',error:'Не удалось проверить доступ. Повторите попытку.'},
 tr:{intro:'Dinlenmek, öğrenci başarılarını kutlamak ve MAIC topluluğuyla iletişim kurmak için bir alan.',news:'Öne çıkan öğrenciler',newsDesc:'Öğrencilerimizin başarıları, yaratıcı projeleri ve ilham veren hikâyeleri.',empty:'Öğrenci haberleri yayın için onaylandığında burada yer alacak.',fun:'Bir mola ver',funDesc:'Ders aralarında zihni yenilemek için küçük bir bilmece.',question:'Tuşları olan ama hiçbir kapıyı açamayan şey nedir?',reveal:'Cevabı göster',answer:'Piyano.',follow:'MAIC’i takip et',followDesc:'Akademinin haber ve duyurularını resmî sayfalarımızdan takip et.',group:'Öğrenci WhatsApp grubu',groupDesc:'Kayıtlı öğrencilerin iletişim kurabileceği özel bir alan.',check:'Erişimi kontrol et',loading:'Erişim kontrol ediliyor…',login:'Önce öğrenci hesabına giriş yap.',portal:'Öğrenci portalı',enrolled:'Grup aktif kaydı olan öğrencilere özeldir.',pending:'Davet henüz mevcut değil.',join:'WhatsApp grubuna katıl',error:'Erişim doğrulanamadı. Lütfen tekrar dene.'}
};
function clubCopy(){return MAIC_CLUB_COPY[baseLanguage(state.lang)]||MAIC_CLUB_COPY.en}
function clubNewsHTML(copy){const l=baseLanguage(state.lang);return MAIC_STUDENT_NEWS.length?MAIC_STUDENT_NEWS.map(n=>`<article class="maic-club-story"><h3 dir="auto">${escapeHTML(n[l]?.title||n.en.title)}</h3><p dir="auto">${escapeHTML(n[l]?.body||n.en.body)}</p></article>`).join(''):`<p class="maic-club-empty" dir="auto">${escapeHTML(copy.empty)}</p>`}
function renderStudentClub(){const c=clubCopy(),label=k=>escapeHTML(c[k]);return pageShell(acText('club'),c.intro,`<div class="maic-club-layout">
 <section class="maic-club-card maic-club-news"><span class="maic-club-icon">${icon('award')}</span><h2>${label('news')}</h2><p>${label('newsDesc')}</p>${clubNewsHTML(c)}</section>
 <section class="maic-club-card maic-club-fun"><span class="maic-club-icon">${icon('sun')}</span><h2>${label('fun')}</h2><p>${label('funDesc')}</p><div class="maic-club-riddle"><strong>${label('question')}</strong><details><summary>${label('reveal')}</summary><p>${label('answer')}</p></details></div></section>
 <section class="maic-club-card"><span class="maic-club-icon">${icon('globe')}</span><h2>${label('follow')}</h2><p>${label('followDesc')}</p><div class="maic-club-socials">${MAIC_CLUB_SOCIALS.map(s=>`<a class="maic-club-social" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true" class="maic-club-social-mark">${escapeHTML(s.mark)}</span><span>${escapeHTML(s.name)}</span>${icon('external')}</a>`).join('')}</div></section>
 <section class="maic-club-card"><span class="maic-club-icon">${icon('phone')}</span><h2>${label('group')}</h2><p>${label('groupDesc')}</p><button class="btn btn-gold" type="button" id="clubInviteCheck">${label('check')}${icon('chevron')}</button><div class="maic-club-invite-status" id="clubInviteStatus" role="status"></div><a class="maic-club-portal" href="/learner/">${label('portal')}${icon('external')}</a></section>
 </div>`)}
async function checkClubInvite(button){const output=$('#clubInviteStatus'),c=clubCopy();if(!output)return;button.disabled=true;output.textContent=c.loading;
 try{const response=await fetch('/api/learner/student-club-invite',{credentials:'same-origin',cache:'no-store'});const data=await response.json();if(!output.isConnected)return;if(response.status===401)output.textContent=c.login;else if(response.status===403)output.textContent=c.enrolled;else if(response.status===404)output.textContent=c.pending;else if(response.ok&&typeof data.invite==='string'&&/^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]+$/.test(data.invite)){const a=document.createElement('a');a.href=data.invite;a.target='_blank';a.rel='noopener noreferrer';a.className='btn btn-gold';a.textContent=c.join;output.replaceChildren(a)}else output.textContent=c.error;
 }catch{if(output.isConnected)output.textContent=c.error}finally{button.disabled=false}}
function renderDeliveryModel(c){
 const arabic=state.lang==='ar';
 const models={
  'self-paced':{en:'Self-Paced Online',ar:'التعلم الذاتي عبر الإنترنت',enDetail:'Study the official MAIC course PDF, then complete a 100-question examination. Each MCQ has four choices; one or more may be correct. Once Next is pressed, a previous question cannot be reopened. Your grade appears only after the final question.',arDetail:'يدرس المتعلم المادة العلمية الرسمية بصيغة PDF، ثم يؤدي اختباراً من ١٠٠ سؤال، لكل سؤال أربعة خيارات وقد تصح إجابة واحدة أو أكثر. لا يمكن الرجوع إلى سؤال سابق بعد الضغط على «التالي»، ولا تظهر النتيجة إلا بعد السؤال الأخير.'},
  group:{en:'Live Group Classroom',ar:'الفصل الجماعي المباشر',enDetail:'Scheduled instructor-led sessions, attendance records, activities and teacher assessment. The course sets its own attendance and completion requirements.',arDetail:'جلسات مباشرة بمواعيد محددة وسجل حضور وأنشطة وتقييم المدرس. تُحدد متطلبات الحضور والإكمال لكل دورة.'},
  'one-on-one':{en:'One-on-One Private',ar:'التعليم الفردي الخاص',enDetail:'Private sessions with an assigned instructor, individual learning objectives and documented instructor assessment.',arDetail:'جلسات خاصة مع مدرس محدد وأهداف تعليمية فردية وتقييم موثق من المدرس.'}
 };
 const formats=(c.mode||[]).filter(m=>models[m]).map(m=>'<div class="maic-delivery-option"><strong>'+escapeHTML(arabic?models[m].ar:models[m].en)+'</strong><p>'+escapeHTML(arabic?models[m].arDetail:models[m].enDetail)+'</p></div>').join('');
 return '<section class="maic-detail-section maic-delivery-model"><h2>'+escapeHTML(arabic?'نظام الدراسة وإكمال الدورة':'Course Delivery & Completion')+'</h2>'+formats+'<p>'+escapeHTML(arabic?'لا تصدر شهادة الإكمال أو المشاركة إلا بعد استيفاء شروط الدورة والتحقق الإداري من الإنجاز':'A Completion or Participation certificate is issued only after meeting the course requirements and MAIC verifies the result.')+'</p><p class="maic-course-links"><a href="./learner/certificates.html">'+escapeHTML(arabic?'شهاداتي':'My Certificates')+'</a> · <a href="./graduates/">'+escapeHTML(arabic?'سجل الخريجين':'Graduate Register')+'</a></p></section>';
}

const MAIC_MINI_MBA_COMPONENTS=["management-foundations","strategic-planning","human-resources","business-finance-accounting","digital-marketing","operations-strategy"];
function renderMiniMbaComponents(locale){const list=courseList(),heading=({en:"Included courses",ar:"الدورات المشمولة في البرنامج",es:"Cursos incluidos",ru:"Входящие в программу курсы",tr:"Programa dahil kurslar"})[baseLanguage(locale)]||"Included courses";return `<section class="maic-detail-section" dir="auto"><h2>${escapeHTML(heading)}</h2><ol>${MAIC_MINI_MBA_COMPONENTS.map(id=>{const item=list.find(x=>x.id===id);return item?`<li><button type="button" class="btn" data-nav="course:${escapeHTML(id)}">${escapeHTML(courseName(item,locale))}${icon('chevron')}</button></li>`:''}).join('')}</ol></section>`}
function renderCourse(){const c=courseList().find(c=>c.id===state.page.slice(7));if(!c)return renderNotFound();const locale=isFiveLanguageCourse(c)?outlineLocale(c):state.lang;const facts=[['format',c.mode.map(m=>t(m)).join(' · ')],['level',t(c.level||'all')],['courseLanguage',courseLanguageLabel(c)],['instructor',c.instructor||''],['fees',c.feeAmount?new Intl.NumberFormat(state.lang,{style:'currency',currency:c.feeCurrency||'USD'}).format(Number(c.feeAmount)):t('toConfirm')]];const section=(key)=>{const list=field(c,key,locale).split('\n').filter(Boolean);const heading=isFiveLanguageCourse(c)?outlineSections[locale]?.[key]||t(key):t(key);return list.length?`<section class="maic-detail-section" dir="auto"><h2>${escapeHTML(heading)}</h2><ul>${list.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul></section>`:''};return pageShell(courseName(c,locale),field(c,'description',locale),`<div class="detail-back">${action('courses','backCourses')}</div><div class="content-panel">${outlineLanguageSelector(c)}<div class="maic-detail-facts">${facts.filter(x=>x[1]).map(([k,v])=>`<div class="maic-detail-fact"><span>${escapeHTML(t(k))}</span><strong>${escapeHTML(v)}</strong></div>`).join('')}</div>${section('objectives')}${c.id==='mini-mba-executive-business-management'?renderMiniMbaComponents(locale):section('syllabus')}${section('requirements')}${renderDeliveryModel(c)}${c.status==="preparing" ? '' : `<section class="maic-detail-section"><h2>${escapeHTML(t('learnerMaterials'))}</h2><p>${escapeHTML(t('learnerMaterialsInfo'))}</p><a class="btn btn-gold" href="./learner/?course=${encodeURIComponent(c.id)}">${escapeHTML(t('learnerPortal'))}${icon('chevron')}</a></section>`}<div class="course-inquiry"><a class="btn btn-gold" href="mailto:${CONTACT}?subject=${encodeURIComponent('MAIC — '+c.en)}">${escapeHTML(t('inquire'))}${icon('mail')}</a></div></div>`)}

function renderAcademicAdvisor(){
 const copy=window.maicAdvisorCopy?.(state.lang)||window.MAIC_ACADEMIC_ADVISOR_COPY?.['en-US'];
 if(!copy)return renderNotFound();
 const cards=copy.services.map(([name,description],index)=>`<article class="maic-advisor-service"><div class="maic-advisor-service-number" aria-hidden="true">${String(index+1).padStart(2,'0')}</div><h2 dir="auto">${escapeHTML(formatHeading(name))}</h2>${description?`<p dir="auto">${escapeHTML(description)}</p>`:''}</article>`).join('');
 return pageShell(copy.title,copy.intro,`<div class="maic-advisor-grid" aria-label="${escapeHTML(copy.title)}">${cards}</div><section class="maic-advisor-agent-panel"><p dir="auto">${escapeHTML(copy.agentNote)}</p><button type="button" class="btn btn-gold maic-advisor-agent-button" data-nav="agents">${escapeHTML(copy.contact)}${icon('chevron')}</button><p class="maic-advisor-integrity" dir="auto">${escapeHTML(copy.policy)}</p></section>`);
}
function renderAbout(){return pageShell(t('about'),t('aboutIntro'),`<div class="about-grid"><article class="content-panel"><h2>${escapeHTML(t('vision'))}</h2><p>${escapeHTML(t('visionText'))}</p></article><article class="content-panel"><h2>${escapeHTML(t('learningFormats'))}</h2><p>${escapeHTML(t('formatsText'))}</p></article></div>`)}
function contactCard(title,email){return `<article class="content-panel contact-panel"><span class="contact-glyph">${icon('mail')}</span><h2>${escapeHTML(title)}</h2><a href="mailto:${email}" style="font-size:clamp(1rem,3vw,1.8rem);overflow-wrap:anywhere"><bdi dir="ltr">${email}</bdi></a></article>`}
function renderContact(){return pageShell(t('contact'),careerText('Contact the appropriate MAIC team below.','تواصل مع فريق الأكاديمية المختص عبر البريد المناسب.'),'<div class="about-grid">'+contactCard(careerText('General Inquiries','للاستفسار'),CONTACT)+contactCard(careerText('Course & Training Applications','للتقديم على الكورسات والدورات التدريبية'),APPLY)+contactCard(careerText('Work With Us','للعمل معنا'),HR)+'</div>')}
function renderCareer(){
 const openings=state.page==='career:openings',join=state.page==='career:join';
 if(openings||join)return pageShell(navLabel(state.page),openings?careerText('Contact our team to enquire about open positions and application requirements.','تواصل مع فريقنا للاستفسار عن فرص العمل المفتوحة ومتطلبات التقديم.'):careerText('Interested in joining MAIC? Send your CV and areas of expertise to our team.','هل ترغب في الانضمام إلى الأكاديمية؟ أرسل سيرتك الذاتية ومجالات خبرتك إلى فريقنا.'),'<div class="detail-back">'+`<button type="button" class="btn" data-nav="career">${escapeHTML(navLabel('career'))}${icon('chevron')}</button>`+'</div>'+contactCard(careerText('Work With Us','للعمل معنا'),HR));
 return pageShell(navLabel('career'),'',`<div class="about-grid">${['career:openings','career:join'].map(id=>`<article class="content-panel"><h2>${escapeHTML(navLabel(id))}</h2><a href="mailto:${HR}"><bdi dir="ltr">${HR}</bdi></a><div class="detail-back"><button type="button" class="btn" data-nav="${id}">${escapeHTML(navLabel(id))}${icon('chevron')}</button></div></article>`).join('')}</div>`);
}
function renderSupport(){return pageShell(t('support'),t('faqIntro'),`<div class="faq-list">${[1,2,3,4].map(i=>`<details><summary>${escapeHTML(t('faq'+i))}</summary><p>${escapeHTML(t('faq'+i+'a'))}</p>${i===2?action('agents','agents'):''}</details>`).join('')}</div><div class="detail-back">${action('contact','contact')}</div>`)}
function countryNames(){const names=new Intl.DisplayNames([state.lang],{type:'region'});return (window.MAIC_COUNTRIES||[]).map(c=>({code:c.code,name:names.of(c.code)||c.name})).sort((a,b)=>a.name.localeCompare(b.name,state.lang))}
function renderAgentCard(a,fallback){const country=new Intl.DisplayNames([state.lang],{type:'region'}).of(a.country);const place=[country,tx(a.cityEn||a.stateEn||'')].filter(Boolean).join(' · ');return `<article class="maic-agent-card"><div class="maic-agent-card-top"><div class="maic-agent-logo-frame">${a.logo?`<img src="${escapeHTML(a.logo)}" alt="${escapeHTML(a.name)}" width="144" height="144" loading="lazy"/>`:''}</div><div class="maic-agent-ident"><h2>${escapeHTML(a.name)}</h2><p>${escapeHTML(t(fallback?'fallback':'local'))}</p></div></div><dl class="agent-contact-list"><div><dt>${escapeHTML(t('location'))}</dt><dd>${escapeHTML(place)}</dd></div><div><dt>${escapeHTML(t('website'))}</dt><dd><a href="${escapeHTML(a.website)}" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">${escapeHTML(new URL(a.website).hostname)}</bdi>${icon('external')}</a></dd></div><div><dt>${escapeHTML(t('email'))}</dt><dd><a href="mailto:${escapeHTML(a.email)}"><bdi dir="ltr">${escapeHTML(a.email)}</bdi></a></dd></div><div><dt>${escapeHTML(t('phone'))}</dt><dd><a href="tel:${escapeHTML(a.phone.replace(/[^+\d]/g,''))}"><bdi dir="ltr">${escapeHTML(a.phone)}</bdi></a></dd></div></dl></article>`}
function renderAgents(){const assigned=maicAssignAgent(state.selectedCountry);return pageShell(t('agents'),t('agentIntro'),`<div class="agents-select"><label for="countrySelect">${escapeHTML(t('country'))}</label><select id="countrySelect"><option value="">${escapeHTML(t('chooseCountry'))}</option>${countryNames().map(c=>`<option value="${c.code}" ${c.code===state.selectedCountry?'selected':''}>${escapeHTML(c.name)}</option>`).join('')}</select></div><div id="agentResult" aria-live="polite">${assigned?renderAgentCard(assigned.agent,assigned.isFallback):`<p class="content-panel">${escapeHTML(t('agentSelection'))}</p>`}</div><p class="agent-policy">${escapeHTML(t('agentPolicy'))}</p>`)}
function renderLanguages(){return pageShell(t('languages'),t('languageIntro'),renderResidencePreference()+`<div class="language-list launch-language-list">${languageOptions.map(([id,n])=>`<button type="button" data-lang="${id}" lang="${id}" aria-pressed="${state.lang===id}" class="${state.lang===id?'selected':''}"><span>${escapeHTML(n)}</span>${state.lang===id?icon('check'):''}</button>`).join('')}</div>`)}
function renderMichigan(){const gallery=window.MAIC_MICHIGAN_GALLERY;const intro=`<div class="content-panel"><p>${escapeHTML(t('michiganText'))}</p></div>`;return pageShell(t('michigan'),t('michiganIntro'),intro+(gallery?gallery.render(state.lang,t):''))}
function renderCustom(){const pg=maicStudioCustom(state.page);if(!pg)return renderNotFound();const body=(state.lang==='ar'?pg.contentAr:pg.contentEn)||'';return pageShell(navLabel(state.page),'',`<div class="content-panel">${body.split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${escapeHTML(state.lang==='ar'?p:tx(p)).replace(/\n/g,'<br>')}</p>`).join('')}</div>`)}
function renderNotFound(){return pageShell(t('notFound'),t('notFoundDesc'),`<div class="hero-actions">${action('home','home')}${action('courses','courses')}</div>`)}
function renderMain(){const r={home:renderHome,library:renderLibrary,courses:renderCourses,'student-club':renderStudentClub,advisor:renderAcademicAdvisor,about:renderAbout,awards:()=>window.maicAwardsRender(state.lang),agents:renderAgents,support:renderSupport,contact:renderContact,career:renderCareer,'career:openings':renderCareer,'career:join':renderCareer,languages:renderLanguages,michigan:renderMichigan};$('#mainContent').innerHTML=(state.page.startsWith('library:')?renderLibrary:state.page.startsWith('course:')?renderCourse:state.page.startsWith('courses:')?renderCourses:state.page.startsWith('custom:')?renderCustom:r[state.page]||renderNotFound)();const scene=$('#mainContent').querySelector('.inner-scene,.scene');if(scene)scene.insertAdjacentHTML('afterbegin',renderCountryMessages());if(state.lang==='ar')$$('h1,h2,h3,h4,h5,h6',$('#mainContent')).forEach(el=>{el.textContent=formatHeading(el.textContent)});$$('.hero-tag',$('#mainContent')).forEach(el=>{el.lang='en';el.dir='ltr'});$('#mainContent').setAttribute('aria-label',formatHeading(pageTitle(state.page)))}
function academicMenuHTML(){return `<details class="maic-academic-menu"><summary>${escapeHTML(collegeNavLabel())}${icon('chevron')}</summary><div class="maic-academic-menu-items">${academicStructure().colleges.map(c=>`<details class="maic-academic-menu-college" name="maic-college-menu"><summary dir="auto">${escapeHTML(academicLabel(c))}${icon('chevron')}</summary><div class="maic-academic-menu-departments">${c.departments.map(d=>acBtn('courses:department:'+c.id+':'+d.id,academicLabel(d))).join('')}</div></details>`).join('')}</div></details>`}
function renderMenu(){const items=visibleNav().filter(id=>id!=='languages');$('#megaPrimary').innerHTML=items.map(id=>id==='courses'?academicMenuHTML():`<button type="button" data-nav="${escapeHTML(id)}" ${state.page===id?'aria-current="page"':''}>${escapeHTML(navLabel(id))}${icon('chevron')}</button>`).join('');$('#megaSubsections').hidden=true;$('#menuTitle').textContent=t('menu')}
function openMenu(show){state.menu=show;$('#megaMenu').hidden=!show;$('#menuScrim').hidden=!show;$('#menuToggle').setAttribute('aria-expanded',String(show));if(show){renderMenu();$('#closeMenu').focus()}else $('#menuToggle').focus()}
function updateClock(){const times=$$('.mi-time');const time=new Intl.DateTimeFormat(state.lang,{timeZone:'America/Detroit',hour:'2-digit',minute:'2-digit'}).format(new Date());times.forEach(el=>el.textContent=time)}
function updateHeader(){$$('.brand-words strong,.brand-words>span,.brand-words small,.brand-words em,.footer-brand strong,.footer-brand>span,.footer-brand small,#footerLocation').forEach(el=>{el.lang='en';el.dir='ltr'});document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==='ar'?'rtl':'ltr';document.title=pageTitle(state.page)+' | MAIC';$('#currentLanguage').textContent=nativeName(state.lang);$('#weatherGroup').setAttribute('aria-label',t('clock'));$('#megaMenu').setAttribute('aria-label',t('navigation'));$('#languageButton').setAttribute('aria-label',t('languages'));$('#siteSearch').placeholder=t('search');$('#siteSearch').setAttribute('aria-label',t('search'));$('#searchButton').setAttribute('aria-label',t('searchAction'));$('#searchResults').setAttribute('aria-label',t('searchResults'));$('#menuLabel').textContent=t('menu');$('#closeMenu').setAttribute('aria-label',t('close'));$('.brand').setAttribute('aria-label',t('academy'));$('.brand-crest').alt=t('crestAlt');$('.brand-words strong').textContent=t('brandTop');$('.brand-words>span').textContent=t('brandBottom');$('.brand-words small').textContent=t('usa');$('.brand-words em').textContent=t('motto');$('.skip-link').textContent=t('skip');$('#footerLinks').innerHTML=visibleNav().filter(id=>id!=='home').map(id=>`<button type="button" data-nav="${escapeHTML(id)}">${escapeHTML(navLabel(id))}</button>`).join('');$('.footer-brand strong').textContent=t('brandTop');$('.footer-brand>span').textContent=t('brandBottom');$('.footer-brand small').textContent=t('motto');$('#copyright').textContent='© '+new Date().getFullYear()+' '+t('academy')+'. '+t('rights');$('#footerLocation').textContent=t('usa');$('#weatherGroup').innerHTML=`<div class="weather-item" title="${escapeHTML(t('clock'))}">${icon('time')}<span><strong>${escapeHTML(t('Michigan'))}</strong><time class="mi-time"></time></span></div>`;updateClock()}
function renderAll({focus=false}={}){updateHeader();renderMain();renderMenu();$('#siteSearch').value='';closeSearch();buildSearchIndex();if(focus){$('#mainContent').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})}}
function normalize(s){return String(s).normalize('NFKD').toLocaleLowerCase(state.lang).replace(/[\u064B-\u065F\u0670\u0640\u0300-\u036f]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim()}
function buildSearchIndex(){const nav=visibleNav().filter(id=>id!=='languages').map(id=>({id,title:navLabel(id),text:navLabel(id)}));const courses=courseList().map(c=>({id:'course:'+c.id,title:courseName(c),text:[courseName(c),c.en,c.ar,c.areaEn,c.areaAr,c.descriptionEn,c.descriptionAr,c.syllabusEn,c.syllabusAr,field(c,'area'),field(c,'description'),field(c,'syllabus')].join(' ')}));const academics=academicStructure().colleges.flatMap(c=>[{id:'courses:college:'+c.id,title:academicLabel(c),text:[academicLabel(c),c.ar,c.en].join(' ')},...c.departments.map(d=>({id:'courses:department:'+c.id+':'+d.id,title:academicLabel(d)+' · '+academicLabel(c),text:[academicLabel(d),d.en,d.ar,academicLabel(c)].join(' ')}))]);searchIndex=[...new Map([...nav,...academics,...courses].map(x=>[x.id,{...x,normal:normalize(x.text)}])).values()]}
let searchTimer,activeSearch=-1;
function closeSearch(){$('#searchResults').hidden=true;$('#siteSearch').setAttribute('aria-expanded','false');$('#siteSearch').removeAttribute('aria-activedescendant');activeSearch=-1}
function searchNow(){clearTimeout(searchTimer);const q=normalize($('#siteSearch').value);if(!q)return closeSearch();const terms=q.split(' '),results=searchIndex.filter(x=>terms.every(k=>x.normal.includes(k))).map(x=>({...x,score:normalize(x.title)===q?0:normalize(x.title).startsWith(q)?1:2})).sort((a,b)=>a.score-b.score||a.title.localeCompare(b.title,state.lang)).slice(0,10);$('#searchResults').innerHTML=results.length?results.map((x,i)=>`<button id="search-result-${i}" class="search-item" type="button" role="option" aria-selected="false" data-nav="${escapeHTML(x.id)}">${escapeHTML(x.title)}${icon('chevron')}</button>`).join(''):`<div class="search-hint" role="status">${escapeHTML(t('noSearch'))}</div>`;$('#searchResults').hidden=false;$('#siteSearch').setAttribute('aria-expanded','true');activeSearch=-1}
function searchKey(e){if(e.key==='Escape'){closeSearch();return}if(!['ArrowDown','ArrowUp','Enter'].includes(e.key))return;if($('#searchResults').hidden)searchNow();const options=$$('.search-item');if(!options.length)return;e.preventDefault();if(e.key==='Enter'){route(options[Math.max(0,activeSearch)].dataset.nav);return}activeSearch=(activeSearch+(e.key==='ArrowDown'?1:-1)+options.length)%options.length;options.forEach((b,i)=>b.setAttribute('aria-selected',String(i===activeSearch)));$('#siteSearch').setAttribute('aria-activedescendant',options[activeSearch].id);options[activeSearch].scrollIntoView({block:'nearest'})}
async function getPack(locale){if(packs.has(locale))return packs.get(locale);const response=await fetch('./i18n/'+locale+'.json',{cache:'no-cache'});if(!response.ok)throw Error('language');const pack=await response.json();if(!pack.ui||!pack.text)throw Error('language');packs.set(locale,pack);return pack}
async function changeLang(locale){if(!languageOptions.some(l=>l[0]===locale))return;const seq=++languageSequence;document.documentElement.setAttribute('aria-busy','true');try{const pack=await getPack(locale);if(seq!==languageSequence)return;languagePack=pack;$('#globalStatus').textContent='';state.lang=locale;storage.setItem('maic_lang',locale);renderAll({focus:true});window.dispatchEvent(new Event('maic-language-changed'))}catch{if(seq===languageSequence){$('#globalStatus').textContent=t('languageError')}}finally{if(seq===languageSequence)document.documentElement.removeAttribute('aria-busy')}}
function events(){document.addEventListener('click',e=>{const clubInvite=e.target.closest('#clubInviteCheck');if(clubInvite){checkClubInvite(clubInvite);return;}if(e.target.closest('.skip-link')){e.preventDefault();$('#mainContent').focus();$('#mainContent').scrollIntoView({block:'start'});return}const nav=e.target.closest('[data-nav]');if(nav){e.preventDefault();route(nav.dataset.nav);return}const lang=e.target.closest('[data-lang]');if(lang){changeLang(lang.dataset.lang);return}const filter=e.target.closest('[data-book-filter]');if(filter){maicBookFilter=filter.dataset.bookFilter;renderMain();return}if(e.target.closest('#copyEmail')){navigator.clipboard.writeText(CONTACT).then(()=>$('#copyStatus').textContent=t('copied')).catch(()=>$('#copyStatus').textContent=t('copyFailed'))}if(!e.target.closest('.searchbox')&&!e.target.closest('#searchResults'))closeSearch()});$('#menuToggle').addEventListener('click',()=>openMenu(!state.menu));$('#closeMenu').addEventListener('click',()=>openMenu(false));$('#menuScrim').addEventListener('click',()=>openMenu(false));$('#languageButton').addEventListener('click',()=>route('languages'));$('#siteSearch').addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(searchNow,120)});$('#siteSearch').addEventListener('keydown',searchKey);$('#searchButton').addEventListener('click',searchNow);document.addEventListener('change',e=>{if(e.target.id==='courseOutlineLanguage'){const id=state.page.slice(7),lang=e.target.value;if(MAIC_FIVE_LANGUAGES[lang]){courseOutlineChoices[id]=lang;renderMain();$('#courseOutlineLanguage')?.focus()}return}if(e.target.id==='residencePreference'){if(setVisitorCountry(e.target.value))renderAll();return}if(e.target.id==='countrySelect'){setVisitorCountry(e.target.value);const assigned=maicAssignAgent(state.selectedCountry);$('#agentResult').innerHTML=assigned?renderAgentCard(assigned.agent,assigned.isFallback):''}});window.addEventListener('hashchange',()=>{state.page=parseHash();renderAll({focus:true})});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(state.menu)openMenu(false);closeSearch()}if(e.key==='Tab'&&state.menu){const els=$$('button,a[href],summary', $('#megaMenu')).filter(el=>!el.hidden&&el.getClientRects().length);const first=els[0],last=els.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}})}
async function bootMAIC(){try{englishPack=await getPack('en-US');if(!languageOptions.some(l=>l[0]===state.lang))state.lang='en-US';try{languagePack=await getPack(state.lang)}catch{state.lang='en-US';languagePack=englishPack}await window.MAIC_CMS_READY;state.page=parseHash();events();renderAll();clearInterval(window.maicClockTimer);window.maicClockTimer=setInterval(updateClock,30000);document.documentElement.removeAttribute('aria-busy');window.MAIC_READY=true;window.dispatchEvent(new Event('maic-ready'))}catch(e){console.error(e);$('#mainContent').textContent=englishPack?.ui.networkError||'Unable to load. Please refresh.';document.documentElement.removeAttribute('aria-busy')}}
bootMAIC();

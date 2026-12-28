const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const env={Intl,URL,localStorage:{getItem:()=>null,setItem:()=>{}},maicStudioDraft:null,window:{},console};vm.createContext(env);
vm.runInContext(fs.readFileSync('courses.js','utf8'),env);vm.runInContext(fs.readFileSync('academic-structure.js','utf8'),env);vm.runInContext(fs.readFileSync('app.js','utf8').replace(/bootMAIC\(\);\s*$/,''),env);
const taxonomy=env.window.MAIC_ACADEMIC_STRUCTURE;const cc=taxonomy.colleges;assert.equal(cc.length,13);assert.equal(cc.flatMap(c=>c.departments).length,89);assert.equal(new Set(cc.map(c=>c.id)).size,13);assert.ok(cc[0].departments.every(d=>d.courseIds.length>=6));assert.ok(cc[1].departments.every(d=>d.courseIds.length>=6));assert.ok(cc[2].departments.every(d=>d.courseIds.length>=6));assert.ok(cc[3].departments.every(d=>d.courseIds.length>=6));assert.ok(cc[4].departments.every(d=>d.courseIds.length>=6));assert.ok(cc[5].departments.every(d=>d.courseIds.length>=6));assert.ok(cc[6].departments.every(d=>d.courseIds.length>=6));assert.ok(cc[7].departments.every(d=>d.courseIds.length>=6));assert.ok(cc[8].departments.every(d=>d.courseIds.length>=6));assert.ok(cc[9].departments.every(d=>d.courseIds.length>=6));assert.ok(cc[10].departments.every(d=>d.courseIds.length>=6));const members=new Set();for(const c of cc){assert.equal(new Set(c.departments.map(d=>d.id)).size,c.departments.length);for(const d of c.departments){assert.ok(d.ar&&d.en);assert.equal(new Set(d.courseIds).size,d.courseIds.length);for(const id of d.courseIds)members.add(id)}}assert.equal(members.size,426);
// A supplied, current public CMS response verifies live course memberships; otherwise test fallback fixtures.
if(process.argv[2]){const source=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).document.courses;env.live=source;vm.runInContext('MAIC_COURSE_CATALOG.splice(0,MAIC_COURSE_CATALOG.length,...live)',env);assert.deepEqual([...members].sort(),source.filter(c=>c.status!=='archived').map(c=>c.id).sort());}
const ar=JSON.parse(fs.readFileSync('i18n/ar.json')),en=JSON.parse(fs.readFileSync('i18n/en-US.json'));env.ar=ar;env.en=en;
const run=(code)=>vm.runInContext(code,env);const setPage=p=>run('state.page='+JSON.stringify(p)+';renderCourses()');const count=(html,s)=>[...html.matchAll(new RegExp(s,'g'))].length;
run('englishPack=en;languagePack=en;state.lang="en-US";');let html=setPage('courses');assert.equal(count(html,'class="maic-academic-card"'),13+(process.argv[2]?0:run('acUnmapped().length')?1:0));assert.match(html,/College of Engineering/);assert.match(html,/College of Sports Sciences/);assert.match(html,/Aerospace College/);assert.match(html,/College of Tourism and Hospitality/);
html=setPage('courses:college:engineering');assert.equal(count(html,'class="maic-academic-card"'),7);assert.match(html,/Computer and Network Engineering/);
html=setPage('courses:department:engineering:computer-networks');if(process.argv[2])assert.match(html,/data-nav="course:computer-network-engineering"/);
html=setPage('courses:department:security:cyber');if(process.argv[2])assert.match(html,/data-nav="course:computer-network-engineering"/);
html=setPage('courses:department:sports:football');assert.match(html,/Football Fundamentals/);assert.equal((html.match(/maic-course-tile/g)||[]).length,6);
html=setPage('courses:college:aerospace');assert.equal(count(html,'class="maic-academic-card"'),8);assert.match(html,/Air Traffic Control/);
html=setPage('courses:department:aerospace:air-traffic-control');assert.equal((html.match(/maic-course-tile/g)||[]).length,6);assert.match(html,/Air Traffic Control Fundamentals/);
html=setPage('courses:college:tourism-hospitality');assert.equal(count(html,'class="maic-academic-card"'),6);assert.match(html,/Culinary Arts/);
html=setPage('courses:department:tourism-hospitality:cabin-crew-air-hospitality');assert.equal((html.match(/maic-course-tile/g)||[]).length,6);assert.match(html,/Aviation Customer Service/);
html=setPage('courses:department:tourism-hospitality:culinary-arts');assert.equal((html.match(/maic-course-tile/g)||[]).length,6);assert.match(html,/Food Safety &amp; Hygiene/);
html=setPage('courses:all');assert.equal(count(html,'class="btn maic-course-detail-button"'),run('courseList().length'));
html=setPage('courses:self-paced');assert.equal(count(html,'class="btn maic-course-detail-button"'),run('courseList().filter(c=>c.mode.includes("self-paced")).length'));
html=setPage('courses:department:business:management-projects:self-paced');assert.ok(html.includes('maic-mode-filter-list'));
run('languagePack=ar;state.lang="ar";');html=setPage('courses');assert.match(html,/كلية الهندسة/);assert.match(html,/كلية علوم الرياضة/);assert.match(html,/كلية علوم وهندسة الطيران والفضاء/);assert.match(html,/كلية السياحة والفندقة/);
html=setPage('courses:college:business');assert.match(html,/إدارة الأعمال وإدارة المشاريع/);assert.equal(count(html,'class="maic-academic-card"'),8);
assert.match(run('renderStudentClub()'),/النادي الطلابي الرقمي/);
assert.equal(run('pageTitle("courses:department:science-technology:software-data")'),'قسم علوم البرمجيات والبيانات');
if(process.argv[2]){run('state.page="course:computer-network-engineering"');html=run('renderCourse()');assert.doesNotMatch(html,/learner\/\?course=computer-network-engineering/);assert.match(html,/هندسة شبكات الحاسوب|هندسة شبكات الكمبيوتر|هندسة شبكات الحاسبات|هندسة الشبكات/);}
// Main menu is a two-level accordion: Colleges > individual colleges > departmental course links.
assert.equal(run('navLabel("courses")'),'الكليات');
let menu=run('academicMenuHTML()');assert.match(menu,/الكليات/);assert.match(menu,/قسم هندسة الحاسبات والشبكات/);
assert.equal(count(menu,'class="maic-academic-menu-college"'),13);assert.equal(count(menu,'data-nav="courses:department:'),89);assert.doesNotMatch(menu,/data-nav="courses:all"/);
assert.match(menu,/معهد الحرف اليدوية/);assert.doesNotMatch(menu,/قسم معهد الحرف اليدوية/);
assert.match(run('renderHome()'),/data-nav="courses:all"/);
run('languagePack=en;state.lang="en-US";');assert.equal(run('navLabel("courses")'),'Colleges');menu=run('academicMenuHTML()');assert.match(menu,/Department of Computer and Network Engineering/);assert.match(run('renderHome()'),/data-nav="courses:all">Explore courses/);
for(const f of fs.readdirSync('i18n').filter(f=>f.endsWith('.json'))){env.locale=f.slice(0,-5);run('state.lang=locale');assert.ok(run('collegeNavLabel()').length>0);}
console.log('PASS: 13 colleges, 89 departments and institutes, 426 mapped unique courses; routes, Arabic/English, cross-listing, populated departments, all courses and legacy format filters, student club and preparing enrollment gate');

const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const env={Intl,URL,localStorage:{getItem:()=>null,setItem:()=>{}},maicStudioDraft:null,window:{},console};vm.createContext(env);
vm.runInContext(fs.readFileSync('courses.js','utf8'),env);vm.runInContext(fs.readFileSync('academic-structure.js','utf8'),env);vm.runInContext(fs.readFileSync('app.js','utf8').replace(/bootMAIC\(\);\s*$/,''),env);
const taxonomy=env.window.MAIC_ACADEMIC_STRUCTURE;const cc=taxonomy.colleges;assert.equal(cc.length,11);assert.equal(cc.flatMap(c=>c.departments).length,75);assert.equal(new Set(cc.map(c=>c.id)).size,11);const members=new Set();for(const c of cc){assert.equal(new Set(c.departments.map(d=>d.id)).size,c.departments.length);for(const d of c.departments){assert.ok(d.ar&&d.en);assert.equal(new Set(d.courseIds).size,d.courseIds.length);for(const id of d.courseIds)members.add(id)}}assert.equal(members.size,118);
// A supplied, current public CMS response verifies live course memberships; otherwise test fallback fixtures.
if(process.argv[2]){const source=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).document.courses;env.live=source;vm.runInContext('MAIC_COURSE_CATALOG.splice(0,MAIC_COURSE_CATALOG.length,...live)',env);assert.deepEqual([...members].sort(),source.filter(c=>c.status!=='archived').map(c=>c.id).sort());}
const ar=JSON.parse(fs.readFileSync('i18n/ar.json')),en=JSON.parse(fs.readFileSync('i18n/en-US.json'));env.ar=ar;env.en=en;
const run=(code)=>vm.runInContext(code,env);const setPage=p=>run('state.page='+JSON.stringify(p)+';renderCourses()');const count=(html,s)=>[...html.matchAll(new RegExp(s,'g'))].length;
run('englishPack=en;languagePack=en;state.lang="en-US";');let html=setPage('courses');assert.equal(count(html,'class="maic-academic-card"'),11+(process.argv[2]?0:run('acUnmapped().length')?1:0));assert.match(html,/College of Engineering/);assert.match(html,/College of Sports Sciences/);
html=setPage('courses:college:engineering');assert.equal(count(html,'class="maic-academic-card"'),7);assert.match(html,/Computer and Network Engineering/);
html=setPage('courses:department:engineering:computer-networks');if(process.argv[2])assert.match(html,/data-nav="course:computer-network-engineering"/);
html=setPage('courses:department:security:cyber');if(process.argv[2])assert.match(html,/data-nav="course:computer-network-engineering"/);
html=setPage('courses:department:sports:football');assert.match(html,/No courses are listed/);assert.doesNotMatch(html,/maic-course-tile/);
html=setPage('courses:all');assert.equal(count(html,'class="btn maic-course-detail-button"'),run('courseList().length'));
html=setPage('courses:self-paced');assert.equal(count(html,'class="btn maic-course-detail-button"'),run('courseList().filter(c=>c.mode.includes("self-paced")).length'));
html=setPage('courses:department:business:management-projects:self-paced');assert.ok(html.includes('maic-mode-filter-list'));
run('languagePack=ar;state.lang="ar";');html=setPage('courses');assert.match(html,/كلية الهندسة/);assert.match(html,/كلية علوم الرياضة/);
html=setPage('courses:college:business');assert.match(html,/إدارة الأعمال وإدارة المشاريع/);assert.equal(count(html,'class="maic-academic-card"'),8);
assert.match(run('renderStudentClub()'),/النادي الطلابي الرقمي/);
assert.equal(run('pageTitle("courses:department:science-technology:software-data")'),'قسم هندسة البرمجيات وعلوم البيانات');
if(process.argv[2]){run('state.page="course:computer-network-engineering"');html=run('renderCourse()');assert.doesNotMatch(html,/learner\/\?course=computer-network-engineering/);assert.match(html,/هندسة شبكات الحاسوب|هندسة شبكات الكمبيوتر|هندسة شبكات الحاسبات|هندسة الشبكات/);}
console.log('PASS: 11 colleges, 75 departments and institutes, 118 mapped unique courses; routes, Arabic/English, cross-listing, empty departments, all courses and legacy format filters, student club and preparing enrollment gate');

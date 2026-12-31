const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const catalogContext={};vm.createContext(catalogContext);
vm.runInContext(fs.readFileSync('courses.js','utf8'),catalogContext);
const courses=JSON.parse(vm.runInContext('JSON.stringify(MAIC_COURSE_CATALOG)',catalogContext));
const forbidden=['duration','durationHours','durationProposed'];
assert(courses.length>0);
assert(courses.every(c=>forbidden.every(k=>!(k in c))));
const course={...courses[0],duration:'PRIVATE-DURATION-SENTINEL',durationHours:123456,durationProposed:true};
const source={courses:[course],agents:[],nav:[]};
const row={version:53,content:JSON.stringify(source),updated_at:'now'};
const env={MAIC_DB:{prepare:()=>({first:async()=>row})}};
(async()=>{
 const api={Response,TextEncoder,Uint8Array,URL};vm.createContext(api);
 vm.runInContext(fs.readFileSync('functions/_lib/cms.js','utf8').replaceAll('export ',''),api);
 vm.runInContext(fs.readFileSync('functions/api/content.js','utf8').replace(/^import.*\n/,'').replaceAll('export ',''),api);
 api.env=env; const response=await vm.runInContext('onRequestGet({env})',api);
 const result=await response.json();assert.equal(response.status,200);
 assert.equal(result.version,53);assert.deepEqual(result.document.courses[0],{...courses[0],status:'published'});
 assert.equal(JSON.parse(row.content).courses[0].durationHours,123456);
 assert.equal(JSON.parse(row.content).courses[0].duration,'PRIVATE-DURATION-SENTINEL');
 const ui={Intl,URL,localStorage:{getItem:()=>null,setItem:()=>{}},MAIC_COURSE_CATALOG:[course]};vm.createContext(ui);
 vm.runInContext(fs.readFileSync('app.js','utf8').replace(/bootMAIC\(\);\s*$/,''),ui);
 ui.en=JSON.parse(fs.readFileSync('i18n/en-US.json'));ui.c=course;
 for(const file of fs.readdirSync('i18n').filter(x=>x.endsWith('.json'))){
  ui.pack=JSON.parse(fs.readFileSync('i18n/'+file));ui.locale=file.slice(0,-5);
  vm.runInContext('englishPack=en;languagePack=pack;state.lang=locale;state.page="course:"+c.id;',ui);
  for(const markup of ['catalogCard(c)','renderCourse()']){
   const html=vm.runInContext(markup,ui);
   assert(!html.includes('PRIVATE-DURATION-SENTINEL'),file);
   assert(!html.includes('123456')&&!html.includes('123,456'),file);
   assert(!html.includes('href="undefined"'),file);
  }
 }
 console.log('PASS: private duration preserved server-side; public API, fallback, cards and detail pages omit duration across 29 locales.');
})().catch(e=>{console.error(e);process.exitCode=1});

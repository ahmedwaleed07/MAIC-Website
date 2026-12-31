import {json,session,validOrigin,body,catalog,limited} from '../../_lib/learning.js';
const PROGRAM='mini-mba-executive-business-management';
const IDS=["management-foundations","strategic-planning","human-resources","business-finance-accounting","digital-marketing","operations-strategy"];
const marks=IDS.map(()=>'?').join(',');
const verifiedSql="SELECT DISTINCT l.course_id FROM learning_completions l WHERE l.student_id=? AND l.status='verified' AND l.course_id IN ("+marks+") AND NOT EXISTS (SELECT 1 FROM learning_certificates c WHERE c.completion_id=l.id AND c.status='revoked')";
async function state(env,student){
 const db=env.MAIC_DB;
 const verified=(await db.prepare(verifiedSql).bind(student.id,...IDS).all()).results.map(x=>x.course_id);
 const active=(await db.prepare("SELECT course_id FROM learning_enrollments WHERE student_id=? AND status='active' AND course_id IN ("+marks+")").bind(student.id,...IDS).all()).results.map(x=>x.course_id);
 const requested=(await db.prepare("SELECT course_id FROM learning_requests WHERE student_id=? AND course_id IN ("+marks+")").bind(student.id,...IDS).all()).results.map(x=>x.course_id);
 const program=await db.prepare("SELECT status FROM learning_completions WHERE student_id=? AND course_id=? ORDER BY created_at DESC LIMIT 1").bind(student.id,PROGRAM).first();
 const issued=await db.prepare("SELECT id FROM learning_certificates WHERE student_id=? AND course_id=? AND certificate_type='completion' AND status='issued' LIMIT 1").bind(student.id,PROGRAM).first();
 return {required:IDS,verified,active,requested,eligible:verified.length===IDS.length,programStatus:program?.status||null,certificateIssued:!!issued};
}
export async function onRequestGet({request,env}){try{const student=await session(request,env);if(!student)return json({error:'login_required'},401);return json(await state(env,student));}catch{return json({error:'unavailable'},503);}}
export async function onRequestPost({request,env}){
 if(!validOrigin(request))return json({error:'origin'},403);
 try{
  const student=await session(request,env);if(!student)return json({error:'login_required'},401);
  if(await limited(request,env.MAIC_DB,'mini-mba',12))return json({error:'rate_limited'},429);
  const data=await body(request),p=await state(env,student),db=env.MAIC_DB,now=new Date().toISOString();
  if(data.action==='request-remaining'){
   const doc=await catalog(db);const missing=IDS.filter(id=>!p.verified.includes(id)&&!p.active.includes(id)&&!p.requested.includes(id));
   if(missing.some(id=>!doc.courses.some(c=>c.id===id&&c.status==='published')))return json({error:'course'},409);
   if(missing.length)await db.batch(missing.map(id=>db.prepare("INSERT INTO learning_requests VALUES(?,?,?) ON CONFLICT(student_id,course_id) DO NOTHING").bind(student.id,id,now)));
   return json(await state(env,student),202);
  }
  if(data.action==='request-certificate'){
   if(!p.eligible)return json({error:'incomplete'},409);
   if(!p.programStatus){
    const eligibleCount="SELECT COUNT(*) FROM ("+verifiedSql+")";
    await db.prepare("INSERT INTO learning_completions(id,student_id,course_id,mode,status,evidence_ref,completed_at,created_at) SELECT ?,?,?,'self-paced','completed',?,?,? WHERE ("+eligibleCount+")=6 AND NOT EXISTS (SELECT 1 FROM learning_completions WHERE student_id=? AND course_id=?)").bind(crypto.randomUUID(),student.id,PROGRAM,'mini-mba:verified-components:'+IDS.join(','),now,now,student.id,...IDS,student.id,PROGRAM).run();
   }
   const result=await state(env,student);if(!result.programStatus)return json({error:'incomplete'},409);
   return json(result,202);
  }
  return json({error:'invalid_action'},400);
 }catch{return json({error:'unavailable'},503);}
}

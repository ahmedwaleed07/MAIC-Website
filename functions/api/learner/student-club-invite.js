import {json,session} from '../../_lib/learning.js';

// The invite is configured as a server-side secret, never bundled in public assets.
export async function onRequestGet({request,env}){
 const reply=(data,status=200)=>json(data,status,{'Cache-Control':'private, no-store','Vary':'Cookie'});
 try{
  if(!env.MAIC_DB)return reply({error:'unavailable'},503);
  const learner=await session(request,env);
  if(!learner)return reply({error:'login_required'},401);
  const enrolled=await env.MAIC_DB.prepare("SELECT 1 AS enrolled FROM learning_enrollments WHERE student_id=? AND status='active' LIMIT 1").bind(learner.id).first();
  if(!enrolled)return reply({error:'enrollment_required'},403);
  const invite=String(env.MAIC_STUDENT_CLUB_WHATSAPP_INVITE||'').trim();
  if(!/^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]+$/.test(invite))return reply({error:'invite_not_configured'},404);
  return reply({invite});
 }catch{return reply({error:'unavailable'},503);}
}

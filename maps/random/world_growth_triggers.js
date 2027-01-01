// WORLD growth: one serialized scheduler for the young trees on this map.
const g_WorldGrowthProfiles=Engine.ReadJSONFile("simulation/data/world/tree-growth.json").profiles;
// R28 compiles each map script as a separate strict function. Share only prototype methods.
Trigger.prototype.WorldGrowthGetProfile=function(name){
 return g_WorldGrowthProfiles[name];
};
Trigger.prototype.WorldGrowthInit=function(){
 if(this.worldGrowthQueue)return;
 const tm=Engine.QueryInterface(SYSTEM_ENTITY,IID_TemplateManager),rm=Engine.QueryInterface(SYSTEM_ENTITY,IID_RangeManager),now=Engine.QueryInterface(SYSTEM_ENTITY,IID_Timer).GetTime();
 this.worldGrowthQueue=[];
 for(const id of rm.GetEntitiesByPlayer(0).sort((a,b)=>a-b)){
  const name=tm.GetCurrentTemplateName(id),p=g_WorldGrowthProfiles[name];
  if(p)this.worldGrowthQueue.push({id,name,due:now+p.ms+id%30000});
 }
 this.worldGrowthQueue.sort((a,b)=>a.due-b.due||a.id-b.id);
};
Trigger.prototype.WorldGrowthTick=function(){
 const q=this.worldGrowthQueue;if(!q?.length)return;
 const now=Engine.QueryInterface(SYSTEM_ENTITY,IID_Timer).GetTime(),tm=Engine.QueryInterface(SYSTEM_ENTITY,IID_TemplateManager);
 let processed=0;
 while(q.length&&q[0].due<=now&&processed++<24){
  const item=q.shift(),p=g_WorldGrowthProfiles[item.name],position=Engine.QueryInterface(item.id,IID_Position);
  if(!p||!position?.IsInWorld()||tm.GetCurrentTemplateName(item.id)!==item.name)continue;
  const old=Engine.QueryInterface(item.id,IID_ResourceSupply);
  if(old&&old.GetNumGatherers()>0){q.push({...item,due:now+15000});q.sort((a,b)=>a.due-b.due||a.id-b.id);continue;}
  const deficit=old?Math.max(0,old.GetMaxAmount()-old.GetCurrentAmount()):0;
  const id=ChangeEntityTemplate(item.id,p.next);
  if(id===INVALID_ENTITY){q.push({...item,due:now+30000});q.sort((a,b)=>a.due-b.due||a.id-b.id);continue;}
  const supply=Engine.QueryInterface(id,IID_ResourceSupply);
  if(supply&&deficit)supply.SetAmount(Math.max(1,supply.GetMaxAmount()-deficit));
  const next=g_WorldGrowthProfiles[p.next];if(next)q.push({id,name:p.next,due:now+next.ms});
  else {
   if(this.WorldEcologyMature)this.WorldEcologyMature(id,p.next,now);
   if(this.WorldLivingNatureMature)this.WorldLivingNatureMature(id,p.next,now);
  }
  q.sort((a,b)=>a.due-b.due||a.id-b.id);
 }
};
{
 const t=Engine.QueryInterface(SYSTEM_ENTITY,IID_Trigger);
 t.RegisterTrigger("OnInitGame","WorldGrowthInit",{enabled:true});
 t.RegisterTrigger("OnInterval","WorldGrowthTick",{enabled:true,delay:5000,interval:5000});
}

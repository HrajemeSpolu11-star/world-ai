// Shared ecology survey, not an additional per-frame or per-entity timer.
const g_WorldLivingNature=Engine.ReadJSONFile("simulation/data/world/living-nature.json");
const g_WorldGrassAdult={};
const g_WorldGrassYoung={};
for(const species of g_WorldLivingNature.grass.species)
{
 const base="gaia/plant/world_grass_"+species;
 g_WorldGrassAdult[base+"_adult"]=base+"_young";
 g_WorldGrassYoung[base+"_young"]=base+"_adult";
}
Trigger.prototype.WorldLivingNatureInit=function(ids,now)
{
 if(this.worldLivingNature)
  return;
 const config=g_WorldLivingNature;
 this.worldLivingNature={grass:{},grassCursor:0,deerCursor:0,deerBaseline:ids.filter(id=>this.WorldEcologyName(id)===config.deer.template).length,nextGrass:now+config.grass.spreadMs,nextDeer:now+config.deer.spreadMs};
 for(const id of ids)
  this.WorldLivingNatureMature(id,this.WorldEcologyName(id),now);
};
Trigger.prototype.WorldLivingNatureMature=function(id,name,now)
{
 const state=this.worldLivingNature,config=g_WorldLivingNature.grass;
 if(state&&g_WorldGrassAdult[name])
  state.grass[id]={name,due:now+config.adultMs+id%config.adultJitterMs};
};
Trigger.prototype.WorldLivingGrassAge=function(now)
{
 const state=this.worldLivingNature,config=g_WorldLivingNature.grass;
 let attempted=0;
 for(const key of Object.keys(state.grass).sort((a,b)=>+a-+b))
 {
  const id=+key,entry=state.grass[key];
  if(!this.WorldEcologyLive(id,entry.name,0))
  {
   delete state.grass[key];
   continue;
  }
  if(entry.due>now||attempted>=config.maxChecks)
   continue;
  ++attempted;
  const young=g_WorldGrassAdult[entry.name];
  if(!young||!this.worldGrowthQueue||!this.WorldGrowthGetProfile(young))
   continue;
  const child=ChangeEntityTemplate(id,young);
  if(child===INVALID_ENTITY)
  {
   entry.due=now+30000;
   continue;
  }
  delete state.grass[key];
  this.WorldEcologyQueueGrowth(child,young,now);
 }
};
Trigger.prototype.WorldLivingGrassSpread=function(ids,names,now)
{
 const state=this.worldLivingNature,config=g_WorldLivingNature.grass;
 if(now<state.nextGrass)
  return;
 state.nextGrass=now+config.spreadMs;
 const population=names.filter(name=>g_WorldGrassAdult[name]||g_WorldGrassYoung[name]).length;
 if(population>=config.max)
  return;
 const parents=ids.filter((id,i)=>g_WorldGrassAdult[names[i]]);
 if(!parents.length)
  return;
 for(let i=0;i<Math.min(config.maxChecks,parents.length);i++)
 {
  const parent=parents[state.grassCursor++%parents.length],young=g_WorldGrassAdult[this.WorldEcologyName(parent)];
  if(!young)
   continue;
  const child=this.WorldEcologySpawn(parent,young,state.grassCursor);
  if(child!==INVALID_ENTITY)
  {
   this.WorldEcologyQueueGrowth(child,young,now);
   break;
  }
 }
};
Trigger.prototype.WorldLivingDeerSpread=function(ids,names,now)
{
 const state=this.worldLivingNature,config=g_WorldLivingNature.deer;
 if(now<state.nextDeer)
  return;
 state.nextDeer=now+config.spreadMs;
 const population=ids.filter((id,i)=>names[i]===config.template);
 if(population.length>=state.deerBaseline+config.maxExtra||population.length<2)
  return;
 const healthy=id=>this.WorldEcologyLive(id,config.template,0)&&Engine.QueryInterface(id,IID_Health)?.GetHitpoints()>=config.minHealth;
 const parents=population.filter(healthy);
 if(parents.length<2)
  return;
 const rm=Engine.QueryInterface(SYSTEM_ENTITY,IID_RangeManager);
 for(let i=0;i<Math.min(config.maxChecks,parents.length);i++)
 {
  const parent=parents[state.deerCursor++%parents.length],pos=Engine.QueryInterface(parent,IID_Position).GetPosition2D();
  const partners=rm.ExecuteQueryAroundPos(pos,0,config.pairRange,[0],IID_Health,false);
  if(!partners.some(id=>id!==parent&&healthy(id)))
   continue;
  if(this.WorldEcologySpawn(parent,config.template,state.deerCursor)!==INVALID_ENTITY)
   break;
 }
};
Trigger.prototype.WorldLivingNatureSurvey=function(ids,names,now)
{
 if(!this.worldLivingNature)
  return;
 this.WorldLivingGrassAge(now);
 this.WorldLivingGrassSpread(ids,names,now);
 this.WorldLivingDeerSpread(ids,names,now);
};

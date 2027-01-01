// WORLD ecology: deterministic simulation-time state, no per-entity timers.
const g_WorldEcology = Engine.ReadJSONFile("simulation/data/world/ecology.json");
const g_WorldEcologyParents = {};
const g_WorldEcologyCaches = {};
for (const [species, profile] of Object.entries(g_WorldEcology.trees))
{
 for (const name of profile.parents)
  g_WorldEcologyParents[name] = species;
 g_WorldEcologyCaches[profile.cache] = species;
}
function WorldEcologyCount(names)
{
 let trees = 0, bushes = 0;
 for (const name of names)
 {
  if (g_WorldEcologyParents[name] || /^gaia\/tree\/world_(oak|pine|apple)_(seed|sapling|small|medium)$/.test(name))
   ++trees;
  else if (g_WorldEcology.berries[name] || /^gaia\/fruit\/world_berry_0[1-5]_young$/.test(name))
   ++bushes;
 }
 return {trees, bushes};
}
function WorldEcologyStock(state, player, species)
{
 return state.stock[player]?.[species] || 0;
}
function WorldEcologyCredit(state, player, species, delta)
{
 if (!Number.isInteger(player) || player <= 0 || !g_WorldEcology.trees[species] || !Number.isInteger(delta))
  return false;
 const next = WorldEcologyStock(state, player, species) + delta;
 if (next < 0 || !Number.isSafeInteger(next))
  return false;
 if (!state.stock[player])
  state.stock[player] = {};
 state.stock[player][species] = next;
 return true;
}
function WorldEcologyTime()
{
 return Engine.QueryInterface(SYSTEM_ENTITY, IID_Timer).GetTime();
}
function WorldEcologyName(id)
{
 return Engine.QueryInterface(SYSTEM_ENTITY, IID_TemplateManager).GetCurrentTemplateName(id);
}
function WorldEcologyLive(id, name, owner)
{
 const position = Engine.QueryInterface(id, IID_Position);
 const ownership = Engine.QueryInterface(id, IID_Ownership);
 return !!position?.IsInWorld() && !!ownership && ownership.GetOwner() === owner && WorldEcologyName(id) === name;
}
function WorldEcologyNotice(player, message)
{
 Engine.QueryInterface(SYSTEM_ENTITY, IID_GuiInterface)?.PushNotification({
  "players": [player], "message": message, "translateMessage": false
 });
}
// Explicit cross-script interface; local helpers remain private to this script.
Trigger.prototype.WorldEcologyName = WorldEcologyName;
Trigger.prototype.WorldEcologyLive = WorldEcologyLive;
Trigger.prototype.WorldEcologyInit = function()
{
 if (this.worldEcology)
  return;
 const rm = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
 const ids = rm.GetEntitiesByPlayer(0).sort((a,b) => a-b);
 const baseline = WorldEcologyCount(ids.map(WorldEcologyName));
 const now = WorldEcologyTime();
 this.worldEcology = {schema: 1, baseline, stock: {}, caches: {}, mature: {}, stumps: {}, planting: {}, cursors: {}, plantingCursor: 0, nextSpread: now + g_WorldEcology.spreadMs, spreadSerial: 0};
 for (const id of ids)
 {
  const species = g_WorldEcologyCaches[WorldEcologyName(id)];
  if (species)
   this.worldEcology.caches[id] = {species, due: now + g_WorldEcology.starterCacheLifetimeMs};
 }
 if (this.WorldLivingNatureInit)
  this.WorldLivingNatureInit(ids,now);
};
Trigger.prototype.WorldEcologyQueueGrowth = function(id, name, now)
{
 const profile = this.WorldGrowthGetProfile(name);
 if (!profile || !this.worldGrowthQueue)
  return false;
 if (!this.worldGrowthQueue.some(item => item.id === id))
 {
  this.worldGrowthQueue.push({id, name, due: now + profile.ms});
  this.worldGrowthQueue.sort((a,b) => a.due-b.due || a.id-b.id);
 }
 return true;
};
Trigger.prototype.WorldEcologyMature = function(id, name, now)
{
 if (this.worldEcology && g_WorldEcologyParents[name])
  this.worldEcology.mature[id] = {name, due: now + g_WorldEcology.adultLifetimeMs + id % g_WorldEcology.adultLifetimeJitterMs};
};
Trigger.prototype.WorldEcologyCollect = function(data)
{
 const state = this.worldEcology;
 if (!state)
  return;
 const record = state.caches[data.treasure];
 if (!record || g_WorldEcologyCaches[WorldEcologyName(data.treasure)] !== record.species)
  return;
 if (!WorldEcologyCredit(state, data.player, record.species, 1))
  return;
 delete state.caches[data.treasure];
 WorldEcologyNotice(data.player, "Semeno: " + g_WorldEcology.trees[record.species].name + " (" + WorldEcologyStock(state, data.player, record.species) + ")");
};
Trigger.prototype.WorldEcologyBuilt = function(data)
{
 const state = this.worldEcology;
 if (!state)
  return;
 const name = WorldEcologyName(data.building);
 const species = g_WorldEcology.planting[name];
 const player = Engine.QueryInterface(data.building, IID_Ownership)?.GetOwner();
 if (species && Number.isInteger(player) && player > 0)
  state.planting[data.building] = {name, species, player, notified: false, due: WorldEcologyTime() + g_WorldEcology.plantingWaitMs};
};
Trigger.prototype.WorldEcologyPlant = function(now)
{
 const state = this.worldEcology;
 let attempted = 0;
 const keys = Object.keys(state.planting).sort((a,b) => +a-+b);
 if (!keys.length)
  return;
 const start = (state.plantingCursor || 0) % keys.length;
 const limit = Math.min(keys.length, g_WorldEcology.maxPlantingChecksPerTick);
 let checked = 0;
 for (; checked < limit; ++checked)
 {
  const key = keys[(start+checked)%keys.length];
  const id = +key, record = state.planting[key];
  if (!WorldEcologyLive(id, record.name, record.player))
  {
   delete state.planting[key];
   continue;
  }
  if (record.due <= now)
  {
   Engine.DestroyEntity(id);
   delete state.planting[key];
   WorldEcologyNotice(record.player, "Nevyužitá výsadba zanikla; semeno nebylo spotřebováno.");
   continue;
  }
  if (!WorldEcologyStock(state, record.player, record.species))
  {
   if (!record.notified)
   {
    WorldEcologyNotice(record.player, "Výsadba čeká na semeno: " + g_WorldEcology.trees[record.species].name);
    record.notified = true;
   }
   continue;
  }
  if (attempted++ >= g_WorldEcology.maxPlantingsPerTick)
   break;
  const position = Engine.QueryInterface(id, IID_Position);
  const pm = Engine.QueryInterface(SYSTEM_ENTITY, IID_PlayerManager);
  const rm = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
  const owners = Array.from({length: pm.GetNumPlayers()}, (_,i) => i);
  if (rm.ExecuteQueryAroundPos(position.GetPosition2D(),0,2,owners,IID_Position,false).some(other => other !== id))
   continue;
  const seed = g_WorldEcology.trees[record.species].seed;
  if (!this.worldGrowthQueue || !this.WorldGrowthGetProfile(seed))
   continue;
  const planted = ChangeEntityTemplate(id, seed);
  if (planted === INVALID_ENTITY)
   continue;
  Engine.QueryInterface(planted, IID_Ownership).SetOwner(0);
  WorldEcologyCredit(state, record.player, record.species, -1);
  this.WorldEcologyQueueGrowth(planted, seed, now);
  delete state.planting[key];
  WorldEcologyNotice(record.player, "Vysazeno: " + g_WorldEcology.trees[record.species].name + ". Zbývá semen: " + WorldEcologyStock(state, record.player, record.species));
 }
 state.plantingCursor = (start + checked) % keys.length;
};
Trigger.prototype.WorldEcologySpawn = function(parent, name, serial)
{
 const position = Engine.QueryInterface(parent, IID_Position);
 const rm = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
 const territory = Engine.QueryInterface(SYSTEM_ENTITY, IID_TerritoryManager);
 const pm = Engine.QueryInterface(SYSTEM_ENTITY, IID_PlayerManager);
 if (!position?.IsInWorld() || !territory || !pm || !rm)
  return INVALID_ENTITY;
 const origin = position.GetPosition2D();
 const owners = Array.from({length: pm.GetNumPlayers()}, (_,i) => i);
 const offsets = [[12,0],[0,12],[-12,0],[0,-12],[10,10],[-10,10],[-10,-10],[10,-10]];
 for (let i=0;i<4;++i)
 {
  const offset = offsets[(parent + serial + i) % offsets.length];
  const x = origin.x + offset[0], z = origin.y + offset[1];
  if (x < 6 || z < 6 || territory.GetOwner(x,z) !== 0)
   continue;
  if (rm.ExecuteQueryAroundPos({x, y:z}, 0, g_WorldEcology.seedRadius, owners, IID_Position, false).length)
   continue;
  const id = Engine.AddEntity(name);
  if (id === INVALID_ENTITY)
   return INVALID_ENTITY;
  const target = Engine.QueryInterface(id, IID_Position);
  const obstruction = Engine.QueryInterface(id, IID_Obstruction);
  const owner = Engine.QueryInterface(id, IID_Ownership);
  if (!target || !obstruction || !owner)
  {
   Engine.DestroyEntity(id);
   return INVALID_ENTITY;
  }
  target.JumpTo(x,z);
  if (obstruction.CheckFoundation("building-land", false) !== "success")
  {
   target.MoveOutOfWorld();
   Engine.DestroyEntity(id);
   continue;
  }
  owner.SetOwner(0);
  return id;
 }
 return INVALID_ENTITY;
};
Trigger.prototype.WorldEcologySpread = function(now)
{
 const state = this.worldEcology;
 if (now < state.nextSpread)
  return;
 state.nextSpread = now + g_WorldEcology.spreadMs;
 const ids = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager).GetEntitiesByPlayer(0).sort((a,b) => a-b);
 const names = ids.map(WorldEcologyName), count = WorldEcologyCount(names);
 if (this.WorldLivingNatureSurvey)
  this.WorldLivingNatureSurvey(ids,names,now);
 const serial = state.spreadSerial++;
 const mode = serial % 3; // tree seed, collectible seed, berry
 const speciesOrder = Object.keys(g_WorldEcology.trees);
 const speciesWanted = speciesOrder[Math.floor(serial/3)%speciesOrder.length];
 const parents = ids.filter((id,i) => mode === 2 ? !!g_WorldEcology.berries[names[i]] : g_WorldEcologyParents[names[i]] === speciesWanted);
 if (!parents.length)
  return;
 const cursorKey = mode === 2 ? "berry" : mode + ":" + speciesWanted;
 if (!state.cursors)
  state.cursors = {};
 if (!Number.isInteger(state.cursors[cursorKey]))
  state.cursors[cursorKey] = 0;
 const treeAllowed = count.trees < state.baseline.trees + g_WorldEcology.maxExtraTrees;
 const berryAllowed = count.bushes < state.baseline.bushes + g_WorldEcology.maxExtraBushes;
 const cacheAllowed = Object.keys(state.caches).length < g_WorldEcology.maxCaches;
 for (let i=0;i<Math.min(parents.length,g_WorldEcology.maxCandidateParents);++i)
 {
  const index = state.cursors[cursorKey]++ % parents.length, parent = parents[index], name = WorldEcologyName(parent);
  const species = g_WorldEcologyParents[name];
  let next;
  if (mode === 0 && treeAllowed && species)
   next = g_WorldEcology.trees[species].seed;
  if (mode === 1 && cacheAllowed && species)
   next = g_WorldEcology.trees[species].cache;
  if (mode === 2 && berryAllowed)
   next = g_WorldEcology.berries[name];
  if (!next)
   continue;
  const child = this.WorldEcologySpawn(parent,next,serial);
  if (child === INVALID_ENTITY)
   continue;
  if (mode === 1)
   state.caches[child] = {species, due: now + g_WorldEcology.cacheLifetimeMs};
  else
   this.WorldEcologyQueueGrowth(child,next,now);
  break;
 }
};
Trigger.prototype.WorldEcologyLifecycle = function(now)
{
 const state = this.worldEcology;
 const groups = [[state.caches, "cache"], [state.mature, "mature"], [state.stumps, "stump"]];
 let processed = 0;
 for (const [group, kind] of groups)
  for (const key of Object.keys(group).sort((a,b) => +a-+b))
  {
   const id = +key, record = group[key];
   const name = kind === "cache" ? g_WorldEcology.trees[record.species].cache : record.name;
   if (!WorldEcologyLive(id,name,0))
   {
    delete group[key];
    continue;
   }
   if (record.due > now || processed >= g_WorldEcology.maxLifecyclePerTick)
    continue;
   ++processed;
   if (kind === "mature")
   {
    if (Engine.QueryInterface(id,IID_ResourceSupply)?.GetNumGatherers() > 0)
    {
     record.due = now + 15000;
     continue;
    }
    const stump = ChangeEntityTemplate(id,"gaia/tree/world_stump");
    if (stump === INVALID_ENTITY)
    {
     record.due = now + 30000;
     continue;
    }
    state.stumps[stump] = {name:"gaia/tree/world_stump",due:now+g_WorldEcology.stumpLifetimeMs};
   }
   else
    Engine.DestroyEntity(id);
   delete group[key];
  }
};
Trigger.prototype.WorldEcologyTick = function()
{
 if (!this.worldEcology)
  return;
 const now = WorldEcologyTime();
 this.WorldEcologyLifecycle(now);
 this.WorldEcologyPlant(now);
 this.WorldEcologySpread(now);
};
{
 const trigger = Engine.QueryInterface(SYSTEM_ENTITY,IID_Trigger);
 trigger.RegisterTrigger("OnInitGame","WorldEcologyInit",{enabled:true});
 trigger.RegisterTrigger("OnTreasureCollected","WorldEcologyCollect",{enabled:true});
 trigger.RegisterTrigger("OnStructureBuilt","WorldEcologyBuilt",{enabled:true});
 trigger.RegisterTrigger("OnInterval","WorldEcologyTick",{enabled:true,delay:g_WorldEcology.intervalMs,interval:g_WorldEcology.intervalMs});
}

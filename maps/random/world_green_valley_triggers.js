// WORLD solo bootstrap; only loaded by Green Valley, never other maps.
// This adapter uses the original stockpile until the typed inventory replaces it.
Trigger.prototype.WorldInitFounders = function()
{
    if (this.worldFoundersInitialized)
        return;
    const players = Engine.QueryInterface(SYSTEM_ENTITY, IID_PlayerManager);
    const range = Engine.QueryInterface(SYSTEM_ENTITY, IID_RangeManager);
    const founders = [];
    for (let owner = 1; owner < players.GetNumPlayers(); ++owner)
    {
        const player = QueryPlayerIDInterface(owner);
        if (!player || !player.IsActive())
            continue;
        const entities = range.GetEntitiesByPlayer(owner).filter(entity =>
            Engine.QueryInterface(entity, IID_Identity)?.HasClass("WorldFounder"));
        if (entities.length !== 1)
            throw new Error("WORLD expected exactly one founder for player " + owner);
        founders.push({owner, entity: entities[0]});
    }
    // Validate all founders before resetting starting stockpiles.
    for (const founder of founders)
    {
        const player = QueryPlayerIDInterface(founder.owner);
        const zero = {};
        for (const type of Object.keys(player.GetResourceCounts()))
            zero[type] = 0;
        player.SetResourceCounts(zero);
    }
    this.worldFounders = founders;
    this.worldFoundersInitialized = true;
    if (founders.length)
        this.RegisterTrigger("OnInterval", "WorldDepositFounders", {"enabled": true, "delay": 250, "interval": 250});
};

Trigger.prototype.WorldDepositFounders = function()
{
    const active = [];
    for (const founder of this.worldFounders || [])
    {
        const ownership = Engine.QueryInterface(founder.entity, IID_Ownership);
        const identity = Engine.QueryInterface(founder.entity, IID_Identity);
        const gatherer = Engine.QueryInterface(founder.entity, IID_ResourceGatherer);
        const player = QueryPlayerIDInterface(founder.owner);
        if (!ownership || ownership.GetOwner() !== founder.owner || !identity?.HasClass("WorldFounder") || !gatherer || !player?.IsActive())
            continue;
        active.push(founder);
        WorldSettleFounderGathering(gatherer, player);
    }
    this.worldFounders = active;
    if (!active.length)
        this.DisableTrigger("OnInterval", "WorldDepositFounders");
};

{
    const trigger = Engine.QueryInterface(SYSTEM_ENTITY, IID_Trigger);
    trigger.RegisterTrigger("OnInitGame", "WorldInitFounders", {"enabled": true});
}

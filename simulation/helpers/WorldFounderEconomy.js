function WorldSettleFounderGathering(gatherer, player) {
    // One authoritative legacy balance only. Replace this adapter, never add a second credit path.
    const carrying=gatherer.GetCarryingStatus();
    const available=player.GetResourceCounts();
    const transfer={};
    for(const item of carrying){
        if(!Object.prototype.hasOwnProperty.call(available,item.type) ||
            Object.prototype.hasOwnProperty.call(transfer,item.type) ||
            !Number.isFinite(item.amount)||item.amount<0||
            !Number.isFinite(available[item.type])||!Number.isFinite(available[item.type]+item.amount))
            throw new Error("Invalid WORLD founder carried resources");
        if(item.amount>0)transfer[item.type]=item.amount;
    }
    if(!Object.keys(transfer).length)return false;
    // R28 AddResources and DropResources are synchronous, deterministic and have no message side effects.
    player.AddResources(transfer);
    gatherer.DropResources();
    return true;
}

if (typeof Engine !== "undefined") Engine.RegisterGlobal("WorldSettleFounderGathering", WorldSettleFounderGathering);
if (typeof module !== "undefined") module.exports = WorldSettleFounderGathering;

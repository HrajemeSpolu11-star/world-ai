function WorldMaterials(catalog) {
    "use strict";
    const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
    const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
    const requireThat=(ok,message)=>{if(!ok)throw new Error(message);};
    const limit=1000000000;
    const cmp=(a,b)=>a<b?-1:a>b?1:0;
    const validID=x=>typeof x==="string"&&/^[a-z][a-z0-9_]*$/.test(x);
    requireThat(catalog.schema===1&&Array.isArray(catalog.forms),"Invalid catalog");
    const forms=new Set(catalog.forms);
    requireThat(forms.size===catalog.forms.length&&catalog.forms.every(validID),"Invalid forms");
    // Additive schema-1 extension: existing top-level scores remain supported.
    const coreDefinitions = Object.fromEntries(["hardness","strength","flexibility"].map(id =>
        [id,{min:0,max:100,default:0,unit:"score",aggregation:"massWeighted"}]));
    const extra = catalog.propertyDefinitions ?? {};
    requireThat(extra && typeof extra==="object"&&!Array.isArray(extra),"Invalid property registry");
    const definitions = {...coreDefinitions};
    for(const id of Object.keys(extra).sort(cmp)){
        const d=extra[id];
        requireThat(validID(id)&&!own(Object.prototype,id)&&!["form","grams","quality","composition","material","origin","properties","tags","label"].includes(id)&&d&&
            int(d.min,-10000,10000)&&int(d.max,d.min,10000)&&int(d.default,d.min,d.max)&&
            typeof d.unit==="string"&&d.unit.length>0&&d.unit.length<=32&&d.aggregation==="massWeighted","Invalid property definition "+id);
        if(own(coreDefinitions,id))
            requireThat(d.min===0&&d.max===100&&d.default===0&&d.unit==="score","Core property contract changed "+id);
        definitions[id]={...d};
    }
    const propertyKeys=Object.keys(definitions);
    requireThat(propertyKeys.length<=128,"Too many material properties");
    const materialValue=(m,key)=>own(m.properties||{},key)?m.properties[key]:
        own(coreDefinitions,key)&&own(m,key)?m[key]:definitions[key].default;
    for(const [id,m] of Object.entries(catalog.materials)){
        requireThat(validID(id)&&int(m.gramsPerResource,1,100000)&&Array.isArray(m.tags)&&m.tags.length&&m.tags.every(validID),"Invalid material "+id);
        requireThat(m.properties===undefined||m.properties&&typeof m.properties==="object"&&!Array.isArray(m.properties),"Invalid material property bag "+id);
        for(const key of Object.keys(m.properties||{}))
            requireThat(own(definitions,key)&&!(own(coreDefinitions,key)&&own(m,key)),"Unknown or duplicate property "+key);
        for(const key of propertyKeys)
            requireThat(int(materialValue(m,key),definitions[key].min,definitions[key].max),"Invalid material property "+id+"/"+key);
    }
    for(const [id,s] of Object.entries(catalog.sources)){
        requireThat(/^gaia\/(?:tree|fruit)\/[a-z0-9_]+$/.test(id)&&own(catalog.materials,s.material)&&forms.has(s.form)&&int(s.quality,0,100),"Invalid source "+id);
    }
    for(const [id,r] of Object.entries(catalog.recipes)){
        requireThat(validID(id)&&forms.has(r.output)&&int(r.yieldPermille,1,1000)&&Array.isArray(r.inputs)&&r.inputs.length>0&&r.inputs.length<=8,"Invalid recipe "+id);
        for(const slot of r.inputs){
            requireThat(forms.has(slot.form)&&validID(slot.tag)&&int(slot.grams,1,1000000)&&Object.values(catalog.materials).some(m=>m.tags.includes(slot.tag)),"Invalid recipe slot "+id);
            requireThat(slot.requirements===undefined||slot.requirements&&typeof slot.requirements==="object"&&!Array.isArray(slot.requirements),"Invalid recipe requirements "+id);
            for(const [key,bounds] of Object.entries(slot.requirements||{})){
                const d=key==="quality"?{min:0,max:100}:own(definitions,key)?definitions[key]:null;
                requireThat(d&&bounds&&typeof bounds==="object"&&!Array.isArray(bounds)&&
                    Object.keys(bounds).length>0&&Object.keys(bounds).every(k=>k==="min"||k==="max")&&
                    int(bounds.min??d.min,d.min,d.max)&&int(bounds.max??d.max,bounds.min??d.min,d.max),"Invalid property requirement "+id+"/"+key);
            }
        }
    }
    function batch(form,parts){
        requireThat(forms.has(form)&&Array.isArray(parts)&&parts.length>0&&parts.length<=4096,"Invalid batch");
        const merged=new Map();
        for(const p of parts){
            requireThat(own(catalog.materials,p.material)&&typeof p.origin==="string"&&p.origin.length>0&&p.origin.length<=128&&int(p.grams,1,limit)&&int(p.quality,0,100),"Invalid batch part");
            const k=JSON.stringify([p.material,p.origin,p.quality]);
            const old=merged.get(k);
            if(old)old.grams+=p.grams;else merged.set(k,{material:p.material,origin:p.origin,quality:p.quality,grams:p.grams});
        }
        const composition=[...merged.entries()].sort((a,b)=>cmp(a[0],b[0])).map(x=>x[1]);
        const grams=composition.reduce((n,p)=>n+p.grams,0);
        requireThat(int(grams,1,limit),"Batch mass out of range");
        return {form,grams,composition};
    }
    function harvest(template,units,origin){
        requireThat(own(catalog.sources,template)&&int(units,1,10000),"Invalid harvest");
        const s=catalog.sources[template];
        return batch(s.form,[{material:s.material,origin,quality:s.quality,grams:units*catalog.materials[s.material].gramsPerResource}]);
    }
    function inspect(b){
        const clean=batch(b.form,b.composition);
        const result={form:clean.form,grams:clean.grams,quality:0};
        for(const key of ["quality",...propertyKeys]){
            const numerator=clean.composition.reduce((n,p)=>n+p.grams*(key==="quality"?p.quality:materialValue(catalog.materials[p.material],key)),0);
            result[key]=Math.floor((numerator+Math.floor(clean.grams/2))/clean.grams);
        }
        return result;
    }
    function split(b,grams){
        const clean=batch(b.form,b.composition);
        requireThat(int(grams,1,clean.grams),"Invalid split mass");
        if(grams===clean.grams)return {taken:clean,remainder:null};
        // Largest remainder allocation, canonical order breaks ties; integer grams conserved.
        const shares=clean.composition.map((p,i)=>{const n=BigInt(p.grams)*BigInt(grams),d=BigInt(clean.grams);return {i,p,amount:Number(n/d),fraction:n%d};});
        let left=grams-shares.reduce((n,s)=>n+s.amount,0);
        const order=[...shares].sort((a,b)=>a.fraction>b.fraction?-1:a.fraction<b.fraction?1:a.i-b.i);
        for(let i=0;i<left;i++)order[i].amount++;
        const taken=[],rest=[];
        for(const s of shares){if(s.amount)taken.push({...s.p,grams:s.amount});if(s.p.grams>s.amount)rest.push({...s.p,grams:s.p.grams-s.amount});}
        return {taken:batch(clean.form,taken),remainder:batch(clean.form,rest)};
    }
    function meetsProperties(b,slot){
        if(!slot.requirements)return true;
        const values=inspect(b);
        return Object.entries(slot.requirements).every(([key,bounds])=>
            (bounds.min===undefined||values[key]>=bounds.min)&&(bounds.max===undefined||values[key]<=bounds.max));
    }
    function craft(recipeID,inputs){
        requireThat(own(catalog.recipes,recipeID),"Unknown recipe");
        const r=catalog.recipes[recipeID];
        requireThat(Array.isArray(inputs)&&inputs.length===r.inputs.length,"Wrong number of recipe inputs");
        requireThat(new Set(inputs).size===inputs.length,"Repeated batch reference");
        const parts=[],remainders=[];
        let inputGrams=0;
        for(let i=0;i<r.inputs.length;i++){
            const slot=r.inputs[i],b=batch(inputs[i].form,inputs[i].composition);
            requireThat(b.form===slot.form&&b.composition.every(p=>catalog.materials[p.material].tags.includes(slot.tag)),"Incompatible recipe input "+i);
            const {taken,remainder}=split(b,slot.grams);
            requireThat(meetsProperties(taken,slot),"Recipe property requirements not met "+i);
            parts.push(...taken.composition);remainders.push(remainder);inputGrams+=taken.grams;
        }
        const intermediate=batch(r.output,parts),outMass=Math.floor(inputGrams*r.yieldPermille/1000);
        requireThat(outMass>0,"Empty output");
        const processed=split(intermediate,outMass);
        return {output:processed.taken,remainders,waste:processed.remainder,consumedGrams:inputGrams};
    }
    function recipesFor(b){
        const clean=batch(b.form,b.composition);
        return Object.keys(catalog.recipes).sort(cmp).flatMap(id=>catalog.recipes[id].inputs.map((slot,index)=>({id,index,slot})).filter(x=>
            x.slot.form===clean.form&&clean.composition.every(p=>catalog.materials[p.material].tags.includes(x.slot.tag))&&
            meetsProperties(x.slot.requirements&&clean.grams>=x.slot.grams?split(clean,x.slot.grams).taken:clean,x.slot))
            .map(x=>({recipe:x.id,slot:x.index,requiredGrams:x.slot.grams,enough:clean.grams>=x.slot.grams})));
    }
    return {batch,harvest,inspect,split,craft,recipesFor};
}

// Standalone deterministic domain helper; no simulation state changes.
if (typeof Engine !== "undefined") Engine.RegisterGlobal("WorldMaterials", WorldMaterials);
if (typeof module !== "undefined") module.exports = WorldMaterials;

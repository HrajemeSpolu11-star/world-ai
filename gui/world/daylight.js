// Presentation clock derived from native simulation time, including saves and pause.
function worldDaylight(ms){
 const cycle=840000, t=((Math.max(0,ms)%cycle)/1000);
 // Day 5 min, dusk 2 min, night 5 min, dawn 2 min.
 const day=[.94,.88,.76,.44,.49,.56,.82,-.91],night=[.12,.16,.28,.13,.18,.29,.12,-.91];
 let phase,amount;
 if(t<300){phase="Den";amount=0;}
 else if(t<420){phase="Soumrak";amount=(t-300)/120;}
 else if(t<720){phase="Noc";amount=1;}
 else{phase="Rozbřesk";amount=1-(t-720)/120;}
 const f=amount*amount*(3-2*amount);
 const light=day.map((x,i)=>x+(night[i]-x)*f);
 // Continuous azimuth in radians; wrap only at a full revolution.
 // Keep the low night light above the horizon (stylized moonlight).
 light[6]=t<300 ? .18+.77*Math.sin(Math.PI*t/300) : .18-.10*f;
 light[7]=-Math.PI+2*Math.PI*t/840;
 return {phase,light,alpha:Math.round(115*f),elapsed:Math.floor(t)};
}
let g_WorldLastLightSecond=-1;
function worldUpdateDaylight(){
 const state=GetSimState(),ms=state?.timeElapsed;
 if(!Number.isFinite(ms))return;
 const sec=Math.floor(ms/1000);if(sec===g_WorldLastLightSecond)return;g_WorldLastLightSecond=sec;
 const d=worldDaylight(ms),label=Engine.GetGUIObjectByName("worldDaylightLabel"),overlay=Engine.GetGUIObjectByName("worldDaylightOverlay");
 let native=false;
 if(typeof Engine.Renderer_SetWorldLighting==="function")
  native=Engine.Renderer_SetWorldLighting(...d.light)===true;
 overlay.hidden=native||!d.alpha;
 if(!overlay.hidden)overlay.sprite="color:12 22 42 "+d.alpha;
 label.hidden=false;
 label.caption=d.phase+"  "+Math.floor(d.elapsed/60)+":"+String(d.elapsed%60).padStart(2,"0");
}

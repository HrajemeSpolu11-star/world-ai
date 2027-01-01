const g_WorldAges=[
  {
    "id": "phase_village",
    "name": "Village Age",
    "cs": "Věk vesnice"
  },
  {
    "id": "phase_town",
    "name": "Town Age",
    "cs": "Věk města"
  },
  {
    "id": "phase_city",
    "name": "City Age",
    "cs": "Věk velkoměsta"
  },
  {
    "id": "phase_kingdom",
    "name": "Kingdom Age",
    "cs": "Věk království"
  },
  {
    "id": "phase_empire",
    "name": "Empire Age",
    "cs": "Věk říše"
  },
  {
    "id": "phase_ascendant",
    "name": "Ascendant Age",
    "cs": "Věk rozkvětu"
  },
  {
    "id": "phase_arcane",
    "name": "Arcane Age",
    "cs": "Magický věk"
  }
];
function worldCurrentAge(state,ages){
 if(!state)return -1;
 for(let i=ages.length-1;i>=0;i--){
  if(state.researchedTechs?.has?.(ages[i].id)||(Array.isArray(state.researchedTechs)&&state.researchedTechs.includes(ages[i].id))||state.phase===ages[i].id.slice(6))return i;
 }
 return -1;
}
function worldUpdateAgeLabel(){const o=Engine.GetGUIObjectByName("worldAgeLabel");const i=worldCurrentAge(g_SimState?.players?.[g_ViewedPlayer],g_WorldAges);o.hidden=i<0;if(i>=0)o.caption=(i+1)+"/7  "+translate(g_WorldAges[i].name);}

var g_WorldLoadingData;
function init(data){g_WorldLoadingData=data;const bar=new ProgressBar();bar.showDescription=false;bar.percentArgs={};Engine.SetCursor("cursor-wait");}
function reallyStartGame(){Engine.SwitchGuiPage("page_session.xml",g_WorldLoadingData);Engine.ResetCursor();}

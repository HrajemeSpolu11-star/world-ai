var g_WorldLoadingData;
function init(data){g_WorldLoadingData=data;new ProgressBar();Engine.SetCursor("cursor-wait");}
function reallyStartGame(){Engine.SwitchGuiPage("page_session.xml",g_WorldLoadingData);Engine.ResetCursor();}

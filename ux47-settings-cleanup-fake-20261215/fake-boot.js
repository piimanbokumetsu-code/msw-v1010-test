(function(){
"use strict";
Promise.resolve(renderSettings()).then(function(){
 var main=document.getElementById("main"),v=document.getElementById("ux47SettingsPrimary"),d=document.getElementById("ux47SettingsMaintenance"),output=document.getElementById("ux47Result");
 var visible=v&&Array.from(v.querySelectorAll(".panel")),hidden=d&&Array.from(d.querySelectorAll(".panel"));
 var ids=["autolock","backup","backupVerified","restore","rx047Export","rx047Import","ptb01Export","ptb01Import","ptb02Verify","resetAll"];
 var allIntact=ids.every(function(id){return !!document.getElementById(id);});
 var ok=!!v&&!!d&&!d.open&&visible.length>=5&&hidden.length===7&&allIntact&&!!main.querySelector(".panel .notice")&&!!d.querySelector("#backup")&&!v.querySelector("#backup")&&!!v.querySelector("#ptb01Export")&&!!v.querySelector("#rx047Export");
 output.className="ux47-check "+(ok?"ok":"error");
 output.textContent=ok?"✓ 画面構成の確認合格：写真なし患者・薬情バックアップを通常表示し、写真付き従来バックアップ・過去の診断・初期化を詳細・保守に収納しました。ボタンの要素もすべて保持しています。":"画面配置に問題があります。チャッピーに知らせてね。";
}).catch(function(e){
 var output=document.getElementById("ux47Result");output.className="ux47-check error";output.textContent="画面の準備に失敗しました。";
});
})();

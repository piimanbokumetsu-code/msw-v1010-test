(function(){
"use strict";
var out=document.getElementById("candidateCheck");
Promise.all(["candidate-index.txt","candidate-sw.txt"].map(function(path){
 return fetch("./"+path,{cache:"no-store"}).then(function(res){
  if(!res.ok)throw new Error(path+" を読み込めない");
  return res.text();
 });
})).then(function(contents){
 var html=contents[0],sw=contents[1];
 var checks=[
  !/ux41-geometry-diagnostic\\.(js|css)/.test(html),
  !/ux41-geometry-diagnostic\\.(js|css)/.test(sw),
  /ux41-fix16-diagnosis-row-stability\\.css/.test(html),
  /ux41-fix16-diagnosis-row-stability\\.css/.test(sw),
  /ux45-topbar-single-row\\.css/.test(html),
  /app\\.js\\?v=/.test(html),
  /20261215-ux46-remove-geometry-diagnostic-v1/.test(sw)
 ];
 var ok=checks.every(Boolean);
 out.className="check "+(ok?"ok":"failed");
 out.textContent=ok?"✓ 候補プログラムの照合に合格：診断用JS/CSSを読み込まず、既存の入力欄レイアウトやアプリ本体の読み込み設定は維持されています。":"候補プログラムの照合に問題があります。チャッピーに「照合失敗」と知らせてください。";
}).catch(function(e){
 out.className="check failed";
 out.textContent="候補プログラムの照合に失敗しました。通信とページを確認してください。詳細："+e.message;
});
})();

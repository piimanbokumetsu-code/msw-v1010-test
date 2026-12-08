(()=>{
'use strict';
const expected='/msw-v1010-test/ux39-speech-local-check-20261208/';
const permitted=location.protocol==='https:'&&location.hostname==='piimanbokumetsu-code.github.io'&&
 (location.pathname===expected||location.pathname===expected+'index.html');
const b=document.getElementById('check'),p=document.getElementById('status');
function show(s,level){p.textContent=s;p.dataset.level=level||'';}
b.addEventListener('click',async()=>{
 if(!permitted){show('専用テストURL以外ではチェックできません。','warning');return;}
 b.disabled=true;show('ブラウザ機能を調べています…');
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){show('結果：このSafariでは音声認識APIが見つかりません。','warning');b.disabled=false;return;}
 let r;
 try{r=new SR();}
 catch(e){show('結果：音声認識の機能にアクセスできません。','warning');b.disabled=false;return;}
 if(!('processLocally' in r)){
  show('結果：端末内処理を強制する設定に未対応です。\n\nこの仕組みでは、Safariが外部サービスを使う可能性を排除できません。','warning');
  b.disabled=false;return;
 }
 try{
  r.processLocally=true;
  if(r.processLocally!==true)throw Error('SettingNotEffective');
 }catch(_){
  show('結果：端末内処理の設定を有効化できません。外部処理の可能性を排除できません。','warning');b.disabled=false;return;
 }
 if(typeof SR.available!=='function'){
  show('結果：端末内処理の指定は可能ですが、日本語の端末内認識が利用できるかは、このAPIでは確認できません。','warning');
  b.disabled=false;return;
 }
 try{
  const result=await SR.available({langs:['ja-JP'],processLocally:true});
  const code=String(result);
  if(code==='available')show('結果：端末内処理の指定が可能で、日本語の端末内認識も利用可能と報告されました。\n\nただし、実患者情報の利用には病院の情報管理上の承認が必要です。','success');
  else if(code==='downloadable'||code==='downloading')
   show('結果：端末内処理の指定に対応していますが、日本語の認識データはまだ利用準備中です（'+code+'）。','warning');
  else if(code==='unavailable')show('結果：端末内処理の指定は可能ですが、日本語の端末内認識は現在利用できません。','warning');
  else show('結果：端末内処理の指定は可能ですが、日本語の利用状況を判定できません（'+code+'）。','warning');
 }catch(e){
  show('結果：端末内処理の設定はありますが、日本語の利用状況を確認するAPIがエラーになりました（'+String(e?.name||'unknown')+'）。','warning');
 }
 b.disabled=false;
});
})();
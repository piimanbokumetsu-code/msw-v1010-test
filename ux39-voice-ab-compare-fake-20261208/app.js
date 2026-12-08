/* UX39: SpeechRecognition A/B comparison, fictional speech only.
 * No patient UI or production DB is loaded. No storage, audio recording,
 * network requests, analytics, user uploads, service worker, or clipboard.
 * The browser's SpeechRecognition engine may use a remote speech service:
 * NEVER use real patient details in this page.
 *
 * Only one recognizer setting differs: continuous (false vs true).
 * Match current production ux27-integration.js: SpeechRecognition/webkit,
 * lang=ja-JP, interimResults=true, maxAlternatives=1, and request local
 * processing when the API exposes processLocally.
 */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const SR=window.SpeechRecognition||window.webkitSpeechRecognition||null;
const BASE='/msw-v1010-test/ux39-voice-ab-compare-fake-20261208/';
const permitted=location.protocol==='https:'&&
 location.hostname==='piimanbokumetsu-code.github.io'&&
 (location.pathname===BASE||location.pathname===BASE+'index.html');
const modes={once:{label:'従来方式',continuous:false},continuous:{label:'連続認識方式',continuous:true}};
const readings={once:null,continuous:null};
let selected='once',active=null;
const num=ms=>ms===null||ms===undefined?'—':(ms/1000).toFixed(1)+'秒';
const fresh=mode=>({
 mode,requestAt:0,firstCandidate:null,firstFinal:null,finished:null,
 finalText:'',interimText:'',revisions:0,lastInterim:'',error:'',ending:'未実施',
 speechStarted:false,speechEnded:false,manual:false,localAvailable:false
});
function safeText(id,value){const el=$(id);if(el)el.textContent=String(value??'');}
function setStatus(value,kind='info'){safeText('liveStatus',value);$('liveStatus').dataset.kind=kind;}
function render(){
 for(const key of Object.keys(modes)){
  const r=readings[key];
  safeText(key+'Final',r?.finalText||'（まだありません）');
  safeText(key+'Interim',r?.interimText||'（まだありません）');
  safeText(key+'FirstCandidate',r?num(r.firstCandidate):'—');
  safeText(key+'FirstFinal',r?num(r.firstFinal):'—');
  safeText(key+'Duration',r?num(r.finished):'—');
  safeText(key+'Revisions',r?r.revisions+'回':'—');
  safeText(key+'Ending',r?.ending||'未実施');
  safeText(key+'Error',r?.error||'—');
 }
 for(const button of document.querySelectorAll('.mode')){
  const current=button.dataset.mode===selected;
  button.setAttribute('aria-pressed',String(current));
  button.disabled=Boolean(active);
 }
 $('start').disabled=Boolean(active)||!SR||!permitted||!window.isSecureContext;
 $('stop').disabled=!active||Boolean(active?.stopRequested);
 $('clear').disabled=Boolean(active);
 safeText('chosen',modes[selected].label);
}
function endNow(reason='停止'){
 if(!active)return;
 const current=active;
 active=null;
 try{current.recognition.abort()}catch(_){}
 current.reading.ending=reason;
 current.reading.finished=performance.now()-current.reading.requestAt;
 render();
}
function begin(){
 if(active||!SR||!permitted||!window.isSecureContext)return;
 let recognizer;
 try{recognizer=new SR()}catch(error){
  setStatus('認識機能を準備できません：'+String(error?.name||'不明'),'error');
  return;
 }
 if('processLocally' in recognizer)recognizer.processLocally=true;
 recognizer.lang='ja-JP';
 recognizer.continuous=modes[selected].continuous;
 recognizer.interimResults=true;
 recognizer.maxAlternatives=1;
 const r=fresh(selected);
 r.localAvailable='processLocally' in recognizer;
 r.requestAt=performance.now();
 readings[selected]=r;
 const session={recognition:recognizer,reading:r,stopRequested:false};
 active=session;
 setStatus('開始準備中。マイクの許可後に架空の例文を読み上げてください。');
 render();
 recognizer.onstart=()=>{
  if(active!==session)return;
  setStatus('認識中。話す途中で約3秒間、無言になってみてください。','active');
 };
 recognizer.onspeechstart=()=>{if(active===session)r.speechStarted=true;};
 recognizer.onspeechend=()=>{if(active===session)r.speechEnded=true;};
 recognizer.onresult=event=>{
  if(active!==session)return;
  let final='',interim='';
  for(let i=0;i<event.results.length;i++){
   const row=event.results[i],text=String(row?.[0]?.transcript||'').trim();
   if(row.isFinal)final+=text;
   else interim+=text;
  }
  // Production does the same full-result recomputation on every event.
  if((final||interim)&&r.firstCandidate===null)r.firstCandidate=performance.now()-r.requestAt;
  if(final&&r.firstFinal===null)r.firstFinal=performance.now()-r.requestAt;
  if(interim&&r.lastInterim&&interim!==r.lastInterim)r.revisions++;
  r.lastInterim=interim;
  r.finalText=final;
  r.interimText=interim;
  setStatus(interim?'途中候補を更新中。確定前は文章が変わる場合があります。':'確定した文字があります。','active');
  render();
 };
 recognizer.onerror=event=>{
  if(active!==session)return;
  r.error=String(event?.error||'不明');
  setStatus('音声認識エラー：'+r.error+'。このテストでは自動で別の認識方式に切り替えません。','error');
  // Wait for onend. Keep candidate text visible without saving anything.
 };
 recognizer.onend=()=>{
  if(active!==session)return;
  r.finished=performance.now()-r.requestAt;
  r.ending=r.error?'エラー終了':session.stopRequested?'停止ボタンで終了':'自動終了';
  active=null;
  setStatus(
   r.error?'認識エラーで終了しました。':
    r.ending==='自動終了'?'Safari側で自動終了しました。もう一方の方式と比べてください。':
    '停止ボタンで終了しました。もう一方の方式と比べてください。',
   r.error?'error':'info'
  );
  render();
 };
 try{recognizer.start();}
 catch(error){
  if(active===session){
   active=null;r.error=String(error?.name||'開始不可');
   r.ending='開始失敗';r.finished=performance.now()-r.requestAt;
   setStatus('音声認識を開始できません：'+r.error,'error');
   render();
  }
 }
}
function stop(){
 if(!active||active.stopRequested)return;
 const session=active;
 session.stopRequested=true;
 setStatus('停止処理中。確定まで少し時間がかかることがあります。');
 render();
 try{session.recognition.stop();}
 catch(error){
  setStatus('停止に失敗したため中断します：'+String(error?.name||''),'error');
  endNow('停止エラー');
 }
}
function clearResults(){
 if(active)return;
 readings.once=null;readings.continuous=null;
 setStatus('表示を消去しました。内容は保存していません。');
 render();
}
for(const b of document.querySelectorAll('.mode')){
 b.addEventListener('click',()=>{
  if(active)return;
  if(!modes[b.dataset.mode])return;
  selected=b.dataset.mode;
  setStatus(modes[selected].label+'を選びました。「認識開始」を押してください。');
  render();
 });
}
$('start').addEventListener('click',begin);
$('stop').addEventListener('click',stop);
$('clear').addEventListener('click',clearResults);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)endNow('画面を離れたため中断');
});
window.addEventListener('pagehide',()=>endNow('画面を離れたため中断'));
if(!permitted){
 setStatus('専用の架空テストURL以外では利用できません。','error');
 safeText('unsupported','専用テストURLと一致しないため停止');
}else if(!window.isSecureContext){
 setStatus('HTTPS接続で開いてください。','error');
 safeText('unsupported','安全な接続が必要です');
}else if(!SR){
 setStatus('このブラウザではWeb Speech音声認識APIを利用できません。','error');
 safeText('unsupported','Safariで音声認識機能を利用できません');
}else{
 setStatus('準備完了。「従来方式」から始めましょう。');
 safeText('unsupported','');
}
render();
})();
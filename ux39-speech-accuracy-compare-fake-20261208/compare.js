(()=>{
'use strict';
const ORIGIN='https://piimanbokumetsu-code.github.io';
const PATH='/msw-v1010-test/ux39-speech-accuracy-compare-fake-20261208/';
const allowed=location.origin===ORIGIN&&(location.pathname===PATH||location.pathname===PATH+'index.html');
const $=id=>document.getElementById(id);
const REF='退院支援について相談しました。介護保険の申請状況を確認し、ケアマネジャーとの連絡を進めます。';
const TERMS=['退院支援','介護保険','申請状況','ケアマネジャー'];
const Speech=window.SpeechRecognition||window.webkitSpeechRecognition||null;
let recognizer=null,stopping=false,lastFinal='',lastInterim='',lastError='';
const status=(message,error=false)=>{$('webStatus').textContent=message;$('webStatus').classList.toggle('error',error);};
const render=()=>{
 $('webFinal').textContent=lastFinal||'（まだありません）';
 $('webInterim').textContent=lastInterim||'（まだありません）';
 $('start').disabled=!allowed||!Speech||Boolean(recognizer);
 $('stop').disabled=!recognizer||stopping;
};
function begin(){
 if(!allowed||!Speech||recognizer)return;
 let r;try{r=new Speech();}catch(_){status('音声認識を開始できません。',true);return;}
 if('processLocally' in r)r.processLocally=true;
 r.lang='ja-JP';r.continuous=true;r.interimResults=true;r.maxAlternatives=1;
 recognizer=r;stopping=false;lastFinal='';lastInterim='';lastError='';render();
 r.onstart=()=>{if(recognizer===r)status('認識中。上の架空文章を読み終えたら「■ 停止」を押してね。');};
 r.onresult=e=>{
  if(recognizer!==r)return;
  let final='',interim='';
  for(let i=0;i<e.results.length;i++){
   const row=e.results[i],s=String(row[0]?.transcript||'').trim();
   if(row.isFinal)final+=s;else interim+=s;
  }
  lastFinal=final;lastInterim=interim;render();
 };
 r.onerror=e=>{
  if(recognizer!==r)return;
  lastError=String(e?.error||'不明');
  status('音声認識エラー：'+lastError+'。',true);
 };
 r.onend=()=>{
  if(recognizer!==r)return;
  recognizer=null;stopping=false;render();
  if(!lastError)status(lastFinal?'音声認識が終了。確定した文章を確認してね。':'音声認識が終了しましたが確定文章がありません。');
 };
 try{r.start();}catch(e){recognizer=null;status('開始できません：'+String(e?.name||'unknown'),true);render();}
}
function stop(){
 if(!recognizer||stopping)return;
 stopping=true;render();status('音声認識を停止しています…');
 try{recognizer.stop()}catch(e){status('停止できませんでした：'+String(e?.name||'unknown'),true);stopping=false;render();}
}
function normalize(s){return String(s||'').normalize('NFKC').replace(/[\s。、，．,.!！?？「」『』（）()・ー]/g,m=>m==='ー'?'ー':'');}
function distance(a,b){
 const x=Array.from(a),y=Array.from(b),prev=Array.from({length:y.length+1},(_,i)=>i);
 for(let i=1;i<=x.length;i++){
  let diagonal=prev[0];prev[0]=i;
  for(let j=1;j<=y.length;j++){
   const up=prev[j];
   prev[j]=Math.min(prev[j]+1,prev[j-1]+1,diagonal+(x[i-1]===y[j-1]?0:1));
   diagonal=up;
  }
 }
 return prev[y.length];
}
function score(raw){
 const got=normalize(raw),ref=normalize(REF);
 const differences=distance(ref,got);
 const similarity=100*(1-differences/Math.max(1,ref.length,got.length));
 const terms=TERMS.filter(x=>got.includes(x));
 return {differences,similarity,terms,missing:TERMS.filter(x=>!got.includes(x))};
}
function compare(){
 const apple=$('appleInput').value.trim();
 if(!lastFinal||!apple){
  $('comparison').textContent='確定したWeb認識文章とApple標準の入力文章の両方が必要だよ。Web認識で途中候補しか残っていない場合は、確定まで試してね。';
  return;
 }
 const w=score(lastFinal),a=score(apple);
 const winner=w.differences<a.differences?'チャッピー版の文字差分が少ない':w.differences>a.differences?'Apple標準の文字差分が少ない':'文字差分は同数';
 $('comparison').textContent=
 '【チャッピー版（連続認識）】\n文字の一致度（目安）：'+w.similarity.toFixed(1)+'％／文字差分：'+w.differences+'／専門用語：'+w.terms.length+'/4\n一致しなかった専門用語：'+(w.missing.join('、')||'なし')+
 '\n\n【Apple標準（オフライン）】\n文字の一致度（目安）：'+a.similarity.toFixed(1)+'％／文字差分：'+a.differences+'／専門用語：'+a.terms.length+'/4\n一致しなかった専門用語：'+(a.missing.join('、')||'なし')+
 '\n\n【比較】'+winner+'\n※文字差分は句読点・空白を除いた編集距離。言い換えなどの意味の正しさは評価しないよ。';
}
if($('reference')?.textContent!==REF){
 allowed=false;
}
$('start').addEventListener('click',begin);
$('stop').addEventListener('click',stop);
$('compare').addEventListener('click',compare);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&recognizer){
  const r=recognizer;recognizer=null;stopping=false;try{r.abort()}catch(_){}
  status('画面を離れたため音声認識を中断。確定した文章はこのページ内に残るよ。');render();
 }
});
if(!allowed)status('架空テスト専用URL以外では利用できません。',true);
else if(!Speech)status('このSafariではWeb音声認識APIが利用できません。',true);
else status('準備完了。まずチャッピー版で架空の文章を読み上げてね。');
render();
})();
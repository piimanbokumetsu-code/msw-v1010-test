/* UX41 FIX01: iPad layout/visualViewport diagnostic with fake data only. */
(function(){
'use strict';
const body=document.body,buttons=[document.getElementById('currentMode'),document.getElementById('fixMode')];
const row=document.getElementById('watchedRow'),sheet=document.querySelector('#tabbody'),inputs=[...document.querySelectorAll('#tabbody input, #tabbody textarea')];
const metrics=document.getElementById('diagMetrics'),ev=document.getElementById('diagEvents'),mode=document.getElementById('diagMode');
const status=document.getElementById('patientSaveStatus');
let counter=0,tmr=0,raf=0;
function measure(tag){
 raf=0;
 const rr=row.getBoundingClientRect();
 const ss=sheet.getBoundingClientRect();
 const vv=window.visualViewport;
 const scale=vv?.scale??1;
 const viewport=vv?.height??window.innerHeight;
 metrics.textContent='主治医・病名行：高さ'+rr.height.toFixed(1)+'px／上端'+rr.top.toFixed(1)+'px｜画面高さ'+viewport.toFixed(0)+'px／倍率'+scale.toFixed(2)+'｜スクロール'+sheet.scrollTop.toFixed(0)+'px';
 ev.textContent='直近：'+tag+'（'+(++counter)+'）';
}
function check(tag){if(raf)cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>measure(tag))}
function switchMode(fix){
 document.activeElement?.blur?.();
 body.classList.toggle('ux41fix-mode',fix);
 buttons[0].setAttribute('aria-pressed',String(!fix));
 buttons[1].setAttribute('aria-pressed',String(fix));
 mode.textContent=fix?'表示：② 修正候補':'表示：① 現行UX41';
 status.textContent='保存済み（模擬）';status.dataset.state='saved';
 check('比較モード変更');
}
buttons[0].addEventListener('click',()=>switchMode(false));
buttons[1].addEventListener('click',()=>switchMode(true));
for(const el of inputs){
 el.addEventListener('focus',()=>check('入力欄フォーカス'));
 el.addEventListener('blur',()=>check('別欄へ移動'));
 el.addEventListener('input',()=>{
   status.textContent='未保存の変更あり（模擬）';status.dataset.state='pending';
   check('文字入力');
   clearTimeout(tmr);
   tmr=setTimeout(()=>{status.textContent='保存済み（模擬）';status.dataset.state='saved';check('模擬保存')},650);
 });
 el.addEventListener('compositionend',()=>check('漢字変換確定'));
}
window.addEventListener('resize',()=>check('画面サイズ変更'),{passive:true});
window.visualViewport?.addEventListener('resize',()=>check('キーボードによる表示領域変更'),{passive:true});
check('初期表示');
})();
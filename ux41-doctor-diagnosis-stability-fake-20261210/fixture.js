/* Fictional UX41 input geometry test; no save, network or persistence. */
(function(){
'use strict';
const doctor=document.getElementById('fixtureDoctor');
const diagnosis=document.getElementById('fixtureDiagnosis');
const status=document.getElementById('patientSaveStatus');
const summary=document.getElementById('testSummary');
const metrics=document.getElementById('testMetrics');
let timer=0,frame=0;
function inspect(){
 frame=0;
 const h=[doctor,diagnosis].map(el=>el.getBoundingClientRect().height);
 const sizes=[doctor,diagnosis].map(el=>parseFloat(getComputedStyle(el).fontSize));
 const ok=h.every(x=>Math.abs(x-38)<=1)&&sizes.every(x=>x>=16);
 summary.textContent=ok?'入力欄の高さ・文字サイズ：設定どおり':'入力欄の高さが想定外です';
 metrics.textContent='主治医 '+h[0].toFixed(1)+'px ／ 病名 '+h[1].toFixed(1)+'px ／ 文字 '+sizes[0].toFixed(0)+'px';
}
function check(){if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(inspect)}
document.querySelectorAll('input').forEach(input=>{
 input.addEventListener('input',()=>{
  status.textContent='未保存の変更あり（模擬）';status.dataset.state='pending';
  clearTimeout(timer);
  timer=setTimeout(()=>{
   status.textContent='保存中…（模擬）';status.dataset.state='saving';check();
   timer=setTimeout(()=>{
    status.textContent='保存済み（模擬表示）';status.dataset.state='saved';check();
   },300);
  },650);
  check();
 });
 input.addEventListener('compositionend',check);
 input.addEventListener('focus',check);
 input.addEventListener('blur',check);
});
window.addEventListener('resize',check,{passive:true});
check();
})();
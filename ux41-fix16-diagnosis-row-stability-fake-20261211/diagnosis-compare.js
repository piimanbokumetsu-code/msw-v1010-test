/* UX41-FIX16 fake-only: CSS toggle and anonymous geometry readings.
 * No user data, persistence, network requests, or changes to form handlers.
 */
(function(){
 'use strict';
 const style=document.getElementById('diagnosisFixStyle');
 const on=document.getElementById('fixDiagnosis'),off=document.getElementById('normalDiagnosis');
 const caption=document.getElementById('ux41ModeLabel');
 const output=document.getElementById('diagnosisGeometry');
 const root=document.getElementById('ux41TargetRow');
 const doctor=root?.querySelector('[data-basic-combo="主治医"]');
 const disease=root?.querySelector('input[data-field="病名"]');
 const diseaseLabel=disease?.closest('.basic-field')?.querySelector('label');
 const doctorLabel=doctor?.querySelector('label');
 if(!style||!on||!off||!caption||!output||!root||!doctor||!disease||!diseaseLabel||!doctorLabel)return;
 let base=null;
 const fmt=n=>Number.isFinite(n)?n.toFixed(1):'?';
 function sample(){
  if(!root.isConnected)return;
  const d=disease.getBoundingClientRect(),l=diseaseLabel.getBoundingClientRect();
  const a=doctor.getBoundingClientRect(),al=doctorLabel.getBoundingClientRect();
  const data={gap:d.top-l.bottom,doctorTop:a.top,diseaseTop:d.top,doctorLabelTop:al.top,doctorFieldH:a.height};
  if(!base)base=data;
  output.textContent='病名の見出し→枠の間隔 '+fmt(data.gap)+'px（差 '+fmt(data.gap-base.gap)+'px）'+
   ' ／ 主治医欄の位置差 '+fmt(data.doctorTop-base.doctorTop)+'px ／ 主治医見出しの位置差 '+fmt(data.doctorLabelTop-base.doctorLabelTop)+'px ／ 病名枠の位置差 '+fmt(data.diseaseTop-base.diseaseTop)+'px';
 }
 function set(fix){
  style.disabled=!fix;
  on.setAttribute('aria-pressed',String(fix));off.setAttribute('aria-pressed',String(!fix));
  caption.textContent=fix?'① 病名の段を安定化（候補）':'② 現在の配置（比較用）';
  base=null;requestAnimationFrame(sample);
 }
 on.addEventListener('click',()=>set(true));
 off.addEventListener('click',()=>set(false));
 ['focus','blur','compositionstart','compositionend','input','change'].forEach(ev=>{
  disease.addEventListener(ev,()=>{sample();requestAnimationFrame(sample)});
 });
 document.querySelector('.basic-information')?.addEventListener('scroll',sample,{passive:true});
 window.visualViewport?.addEventListener('resize',()=>requestAnimationFrame(sample),{passive:true});
 window.visualViewport?.addEventListener('scroll',()=>requestAnimationFrame(sample),{passive:true});
 set(true);
})();

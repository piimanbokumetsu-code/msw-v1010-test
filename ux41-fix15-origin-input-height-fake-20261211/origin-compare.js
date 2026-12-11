/* UX41-FIX15 read-only fictional geometry display and CSS A/B toggle. */
(function(){
 'use strict';
 const link=document.getElementById('inputFixStyle'),on=document.getElementById('fixInput'),off=document.getElementById('normalInput');
 const line=document.getElementById('ux41ModeLabel'),measure=document.getElementById('originMeasure');
 const target=document.querySelector('.basic-r1 input[data-field="入院元"]');
 const label=target?.closest('.basic-field')?.querySelector('label');
 if(!link||!on||!off||!line||!measure||!target||!label)return;
 function sample(){
  const inputRect=target.getBoundingClientRect(),labelRect=label.getBoundingClientRect();
  measure.textContent='入院元ラベルと枠の間隔：'+(inputRect.top-labelRect.bottom).toFixed(1)+'px ／ 入力枠の高さ：'+inputRect.height.toFixed(1)+'px';
 }
 function set(fixed){
  link.disabled=!fixed;on.setAttribute('aria-pressed',String(fixed));off.setAttribute('aria-pressed',String(!fixed));
  line.textContent=fixed?'① 入院元の入力枠を固定（候補）':'② 入院元の入力枠を固定しない（比較）';
  requestAnimationFrame(sample);
 }
 on.addEventListener('click',()=>set(true));
 off.addEventListener('click',()=>set(false));
 ['focus','blur','compositionstart','compositionend','input','change'].forEach(event=>target.addEventListener(event,()=>{sample();requestAnimationFrame(sample);}));
 document.querySelector('.basic-information')?.addEventListener('scroll',sample,{passive:true});
 window.visualViewport?.addEventListener('resize',sample,{passive:true});
 window.visualViewport?.addEventListener('scroll',sample,{passive:true});
 set(true);
})();

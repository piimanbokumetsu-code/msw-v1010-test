/* Fictional-only CSS toggle. No patient information, storage or network. */
(function(){
 'use strict';
 const s=document.getElementById('topAlignmentStyle');
 const top=document.getElementById('alignTop'),bottom=document.getElementById('alignBottom');
 const label=document.getElementById('ux41ModeLabel');
 if(!s||!top||!bottom||!label)return;
 function select(up){
  s.disabled=!up;
  top.setAttribute('aria-pressed',String(up));
  bottom.setAttribute('aria-pressed',String(!up));
  label.textContent=up?'① 上揃え（修正候補）を選択中':'② 下揃え（従来）を選択中';
 }
 top.addEventListener('click',()=>select(true));
 bottom.addEventListener('click',()=>select(false));
 select(true);
})();

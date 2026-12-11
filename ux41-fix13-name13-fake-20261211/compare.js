/* UX41-FIX13 fictional-only 13px font comparison; no patient data or storage. */
(function(){
 'use strict';
 const link=document.getElementById('fontFixStyle');
 const a=document.getElementById('font13Button');
 const b=document.getElementById('fontCurrentButton');
 const label=document.getElementById('ux41ModeLabel');
 if(!link||!a||!b||!label)return;
 function apply(unify){
  link.disabled=!unify;
  a.setAttribute('aria-pressed',String(unify));
  b.setAttribute('aria-pressed',String(!unify));
  label.textContent=unify
   ?'候補：入院元13px／主治医13px／病名13px（高さは元のまま）'
   :'現行：入院元12px／主治医16px／病名13px（比較用）';
 }
 a.addEventListener('click',()=>apply(true));
 b.addEventListener('click',()=>apply(false));
 apply(true);
})();

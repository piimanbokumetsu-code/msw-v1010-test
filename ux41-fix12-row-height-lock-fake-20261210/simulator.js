/* Fiction-only geometry test; no patient data, network or persistence. */
(function(){
 'use strict';
 const row=document.getElementById('ux41TargetRow');
 const input=document.getElementById('ux41Diagnosis');
 const link=document.querySelector('link[href*="row-height-fix.css"]');
 const measure=()=>requestAnimationFrame(()=>input?.dispatchEvent(new Event('change')));
 document.getElementById('ux41SimWhole').onclick=()=>{
  if(link)link.disabled=false;
  row.style.paddingBottom='6px';
  measure();
 };
 document.getElementById('ux41SimGap').onclick=()=>{
  if(link)link.disabled=true;
  measure();
 };
 document.getElementById('ux41SimReset').onclick=()=>{
  row.style.paddingBottom='';
  if(link)link.disabled=false;
  measure();
 };
})();
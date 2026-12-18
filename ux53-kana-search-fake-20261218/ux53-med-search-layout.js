/* UX53: patient medication search presentation only. */
(function(){
 'use strict';
 if(window.__UX53_MED_SEARCH_LAYOUT__)return;
 window.__UX53_MED_SEARCH_LAYOUT__=true;
 function tidy(){
  const page=document.querySelector('#modal #tabbody .patient-med-page');
  const input=page?.querySelector('#patientDrugQuery');
  const label=input?.closest('.patient-med-query-label');
  const panel=input?.closest('section.panel');
  const host=page?.querySelector('#patientDrugResults');
  if(!page||!input||!label||!panel||!host)return;
  panel.classList.add('ux53-med-search');
  for(const child of Array.from(label.childNodes)){
   if(child.nodeType===3&&child.textContent.trim()==='先発品・後発品名、分類・薬効で検索')child.remove();
  }
  input.setAttribute('aria-label','薬剤名・分類・薬効で検索');
  input.placeholder='薬剤を検索';
  // Only remove the idle explanatory sentence. Keep result warnings,
  // no-match messages, and all real prescription confirmation UI.
  if(!input.value.trim()){
   for(const notice of host.querySelectorAll(':scope > p.notice')){
    if(notice.textContent.trim()==='先発品名・後発品名で検索。薬剤マスターに登録済みの銘柄ごとに候補を表示します。')notice.remove();
   }
  }
 }
 const oldDraw=window.drawPatientDrugResults;
 if(typeof oldDraw==='function')window.drawPatientDrugResults=function(...args){
  const result=oldDraw.apply(this,args);try{tidy()}catch(_){}return result;
 };
 const oldRender=window.renderPatientMedications;
 if(typeof oldRender==='function')window.renderPatientMedications=function(...args){
  const result=oldRender.apply(this,args);try{tidy()}catch(_){}return result;
 };
 try{tidy()}catch(_){}
})();
